from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, field_validator, Field
from contextlib import asynccontextmanager
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
import httpx
import os
import re
import sys
import json
import logging
import asyncio
from dotenv import load_dotenv
from typing import Any, List, Optional, Dict

# ── Logging ──────────────────────────────────────────────────────────────────
logger = logging.getLogger("nabla_chat")
logger.setLevel(logging.INFO)
if not logger.handlers:
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("[%(asctime)s] %(levelname)s in %(module)s: %(message)s"))
    logger.addHandler(handler)

from pathlib import Path
current_dir = Path(__file__).resolve().parent

# Ensure current_dir is in sys.path so system_prompt can always be resolved
if str(current_dir) not in sys.path:
    sys.path.insert(0, str(current_dir))

# Persona lives in one place, shared with api/test_agent.py to prevent drift.
try:
    from system_prompt import SYSTEM_PROMPT  # Vercel / same directory
except ImportError:
    try:
        from api.system_prompt import SYSTEM_PROMPT  # portfolio/ cwd
    except ImportError:
        from portfolio.api.system_prompt import SYSTEM_PROMPT  # root cwd

# Load env vars (support both .env and .env.local, in current, portfolio, and parent dirs)
candidates = [
    current_dir / ".env",
    current_dir / ".env.local",
    current_dir.parent / ".env",
    current_dir.parent / ".env.local",
    current_dir.parent.parent / ".env",
    current_dir.parent.parent / ".env.local",
]
for p in candidates:
    if p.exists():
        load_dotenv(p)

# ── LLM Provider Configuration ──────────────────────────────────────────────
# The limit covers the model's reasoning too: at 300, a question about several jobs got no answer at all.
# Do not lower the reasoning effort to save tokens: at "low" it gave certifications the wrong year.
MAX_TOKENS = 2000

def get_llm_providers() -> List[Dict[str, Any]]:
    """Resolve active LLM providers in priority order. Groq first, DeepSeek as fallback."""
    providers = []
    groq_api_key = os.environ.get("GROQ_API_KEY")
    if groq_api_key:
        model = os.environ.get("GROQ_MODEL", "openai/gpt-oss-120b")
        providers.append({
            "provider": "Groq",
            "api_url": "https://api.groq.com/openai/v1/chat/completions",
            "api_key": groq_api_key,
            "model": model,
        })

    deepseek_api_key = os.environ.get("DEEPSEEK_API_KEY")
    if deepseek_api_key:
        providers.append({
            "provider": "DeepSeek",
            "api_url": "https://api.deepseek.com/chat/completions",
            "api_key": deepseek_api_key,
            "model": "deepseek-flash",
            # It thinks by default, and that could use up max_tokens before the answer.
            "options": {"thinking": {"type": "disabled"}},
        })

    return providers

def get_llm_config() -> Optional[Dict[str, Any]]:
    """Backwards-compatible helper returning the primary LLM provider."""
    providers = get_llm_providers()
    return providers[0] if providers else None

# Log provider status at startup
configured_providers = get_llm_providers()
if configured_providers:
    summary = ", ".join([f"{p['provider']} ({p['model']})" for p in configured_providers])
    logger.info(f"LLM Providers configured (in priority order): {summary}")
else:
    logger.warning("No LLM API key found (neither GROQ_API_KEY nor DEEPSEEK_API_KEY).")

# ── Rate Limiting ────────────────────────────────────────────────────────────
def get_client_ip(request: Request) -> str:
    """Extract real client IP considering reverse proxy headers (e.g. Vercel)."""
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return get_remote_address(request)

limiter = Limiter(key_func=get_client_ip)
app = FastAPI(
    docs_url=None,      # Disable Swagger UI in production
    redoc_url=None,     # Disable ReDoc in production
)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# ── CORS ─────────────────────────────────────────────────────────────────────
LOCAL_ORIGIN = "http://localhost:5173"
ALLOWED_ORIGIN = os.environ.get("ALLOWED_ORIGIN")
allowed_origins = [ALLOWED_ORIGIN] if ALLOWED_ORIGIN else [LOCAL_ORIGIN]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["POST"],
    allow_headers=["Content-Type", "Accept"],
)

# ── HTTP Client ──────────────────────────────────────────────────────────────
_http_client: Optional[httpx.AsyncClient] = None

def get_http_client() -> httpx.AsyncClient:
    global _http_client
    if _http_client is None or _http_client.is_closed:
        _http_client = httpx.AsyncClient(
            timeout=httpx.Timeout(30.0, connect=10.0),
            limits=httpx.Limits(max_keepalive_connections=5, max_connections=10)
        )
    return _http_client

@asynccontextmanager
async def patient_stream(client: httpx.AsyncClient, *args: Any, **kwargs: Any):
    """The provider's answer. Groq limits the tokens per minute: if it names a short wait, it is asked once more."""
    async with client.stream(*args, **kwargs) as response:
        wait = float(response.headers.get("retry-after", 60))
        if response.status_code != 429 or wait > 10:
            yield response
            return
    await asyncio.sleep(wait)
    async with client.stream(*args, **kwargs) as response:
        yield response

# ── Models ───────────────────────────────────────────────────────────────────
class ChatMessage(BaseModel):
    role: str = Field(..., pattern="^(user|assistant)$")
    content: str = Field(..., min_length=1)

    @field_validator("content", mode="before")
    @classmethod
    def clip_content(cls, v: Any) -> Any:
        # The window sends each earlier answer whole: refusing a long one silenced the rest of the chat.
        return v.strip()[:1000] if isinstance(v, str) else v

class ChatRequest(BaseModel):
    messages: List[ChatMessage] = Field(..., min_length=1, max_length=10)

# ── Rules of the Answer ──────────────────────────────────────────────────────
# They go with the question because the model follows the last messages more than a rule at the top of a long
# prompt. Without them it answered in the greeting's language, gave one employer the results of another and
# made up causes and durations ("11 years working with generative AI").
RULES = (
    "(Answer in {language}, in at most three sentences that restate lines of the context almost word for word. "
    "Put each fact under the employer or project whose line states it. Do not join facts of different lines, "
    "do not say that one thing caused another unless the line does, and add no adjective, purpose, duration or "
    "conclusion of your own. What no line states, say that Daniel's profile does not state.)"
)
RULES_IN_SPANISH = (
    "(Responde en español, en un máximo de tres frases: traduce al español las líneas del contexto que contestan, "
    "completas, sin cambiar lo que dicen y sin dejar partes en inglés. Pon cada dato bajo el empleador o proyecto "
    "cuya línea lo dice. No unas datos de líneas distintas, no digas que una cosa causó otra si la línea no lo dice, "
    "y no añadas adjetivos, propósitos, duraciones ni conclusiones tuyas. Si preguntan algo que ninguna línea dice, "
    "nómbralo y di que el perfil de Daniel no lo indica.)"
)
ENGLISH = re.compile(
    r"\b(?:the|of|is|are|was|has|have|did|does|do|what|which|who|where|when|how|why|his|with|and|at|for|in|to"
    r"|about|list|tell|can)\b", re.I)
SPANISH = re.compile(
    r"[¿¡]|\b(?:el|los|las|una?|qu[eé]|cu[aá]l(?:es)?|cu[aá]nt[oa]s?|cu[aá]ndo|qui[eé]n|c[oó]mo|d[oó]nde|es|fue"
    r"|tiene|hizo|con|en|por|para|sus?|del|sobre)\b", re.I)

def with_rules(question: str) -> str:
    english, spanish = len(ENGLISH.findall(question)), len(SPANISH.findall(question))
    language = "English" if english > spanish else "the language of this message"
    return f"{question}\n\n{RULES_IN_SPANISH if spanish > english else RULES.format(language=language)}"

# ── Routes ───────────────────────────────────────────────────────────────────
@app.post("/api/chat")
@limiter.limit("15/minute")
async def chat(request: Request, body: ChatRequest):
    providers = get_llm_providers()
    if not providers:
        logger.error("Rejecting chat request: No LLM API key configured (GROQ_API_KEY or DEEPSEEK_API_KEY).")
        raise HTTPException(status_code=503, detail="Chat service is temporarily unavailable.")

    # Context slicing: only last 10 messages with system prompt
    context = body.messages[-10:]
    formatted_messages = [{"role": "system", "content": SYSTEM_PROMPT}] + [
        {"role": m.role, "content": m.content} for m in context
    ]
    formatted_messages[-1]["content"] = with_rules(formatted_messages[-1]["content"])

    client = get_http_client()
    accept_header = request.headers.get("accept", "")

    # Check if client accepts streaming (SSE)
    if "text/event-stream" in accept_header:
        async def event_generator():
            async with httpx.AsyncClient(
                timeout=httpx.Timeout(30.0, connect=10.0),
                limits=httpx.Limits(max_keepalive_connections=5, max_connections=10)
            ) as stream_client:
                for p_idx, provider in enumerate(providers):
                    try:
                        async with patient_stream(
                            stream_client,
                            "POST",
                            provider["api_url"],
                            headers={
                                "Content-Type": "application/json",
                                "Authorization": f"Bearer {provider['api_key']}"
                            },
                            json={
                                "model": provider["model"],
                                "messages": formatted_messages,
                                "max_tokens": MAX_TOKENS,
                                "temperature": 0.3,
                                "stream": True,
                                **provider.get("options", {})
                            },
                            timeout=30.0
                        ) as response:
                            if response.status_code != 200:
                                logger.warning(
                                    f"Stream request failed on {provider['provider']} with status {response.status_code}."
                                )
                                if p_idx + 1 < len(providers):
                                    logger.info(f"Failing over to fallback provider: {providers[p_idx+1]['provider']}")
                                    continue
                                yield f"data: {json.dumps({'error': 'AI service error'})}\n\n"
                                return

                            answered = False
                            async for line in response.aiter_lines():
                                if not line:
                                    continue
                                if line.startswith("data: "):
                                    data_str = line[6:].strip()
                                    if data_str == "[DONE]":
                                        break
                                    try:
                                        chunk = json.loads(data_str)
                                        delta = chunk.get("choices", [{}])[0].get("delta", {}).get("content", "")
                                        if delta:
                                            answered = True
                                            yield f"data: {json.dumps({'content': delta})}\n\n"
                                    except json.JSONDecodeError:
                                        continue
                            if answered:
                                yield "data: [DONE]\n\n"
                                return
                            logger.warning(f"Upstream {provider['provider']} streamed no content.")
                            if p_idx + 1 < len(providers):
                                continue  # Failover to next provider
                            yield f"data: {json.dumps({'error': 'AI service error'})}\n\n"
                            return
                    except Exception as e:
                        logger.warning(f"Exception during stream with {provider['provider']}: {e}")
                        if p_idx + 1 < len(providers):
                            logger.info(f"Failing over to fallback provider: {providers[p_idx+1]['provider']}")
                            continue
                        yield f"data: {json.dumps({'error': 'Stream error'})}\n\n"
                        return

        return StreamingResponse(
            event_generator(),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
                "X-Accel-Buffering": "no"
            }
        )

    # Standard JSON fallback / direct completions
    last_error_detail = "AI service returned an error. Please try again later."
    for p_idx, provider in enumerate(providers):
        max_attempts = 2
        for attempt in range(1, max_attempts + 1):
            try:
                response = await client.post(
                    provider["api_url"],
                    headers={
                        "Content-Type": "application/json",
                        "Authorization": f"Bearer {provider['api_key']}"
                    },
                    json={
                        "model": provider["model"],
                        "messages": formatted_messages,
                        "max_tokens": MAX_TOKENS,
                        "temperature": 0.3,
                        **provider.get("options", {})
                    }
                )

                if response.status_code in (429, 502, 503, 504) and attempt < max_attempts:
                    logger.warning(
                        f"Upstream {provider['provider']} returned {response.status_code} on attempt {attempt}. Retrying..."
                    )
                    await asyncio.sleep(1.0)
                    continue

                if response.status_code != 200:
                    logger.warning(
                        f"Upstream {provider['provider']} failed with status {response.status_code}."
                    )
                    break  # Failover to next provider

                result = response.json()
                reply = result.get("choices", [{}])[0].get("message", {}).get("content", "")
                if not reply:
                    logger.warning(f"Upstream {provider['provider']} returned empty content.")
                    break  # Failover to next provider

                return {"reply": reply}

            except (httpx.TimeoutException, httpx.NetworkError) as e:
                logger.warning(f"Network error on attempt {attempt} for {provider['provider']}: {e}")
                if attempt < max_attempts:
                    await asyncio.sleep(1.0)
                    continue
                break  # Failover to next provider
            except Exception as e:
                logger.error(f"Unexpected error with {provider['provider']}: {e}", exc_info=True)
                break

    raise HTTPException(status_code=502, detail=last_error_detail)
