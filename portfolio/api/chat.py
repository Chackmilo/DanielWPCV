from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator, Field
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
import httpx
import os
import sys
import logging
import asyncio
from dotenv import load_dotenv
from typing import Any, List, Optional, Dict, Tuple

# ── Logging ──────────────────────────────────────────────────────────────────
logger = logging.getLogger("nabla_chat")
logger.setLevel(logging.INFO)
if not logger.handlers:
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("[%(asctime)s] %(levelname)s in %(module)s: %(message)s"))
    logger.addHandler(handler)

from pathlib import Path
current_dir = Path(__file__).resolve().parent

# Ensure current_dir is in sys.path so profile_lines can always be resolved
if str(current_dir) not in sys.path:
    sys.path.insert(0, str(current_dir))

from profile_lines import ASKED, REMINDER, SYSTEM_PROMPT, answer, chosen, completed, language_of, recalled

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
MAX_TOKENS = 1500

def get_llm_providers() -> List[Dict[str, Any]]:
    """Resolve active LLM providers in priority order. Groq first, DeepSeek as fallback."""
    providers = []
    groq_api_key = os.environ.get("GROQ_API_KEY")
    if groq_api_key:
        # Groq limits each model apart, so the smaller one answers while the first is busy. It can choose worse
        # lines, never invent one.
        for model in dict.fromkeys([os.environ.get("GROQ_MODEL", "openai/gpt-oss-120b"), "openai/gpt-oss-20b"]):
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

async def ask_model(provider: Dict[str, Any], messages: List[Dict[str, str]]) -> Tuple[List[str], Optional[str]]:
    """What `chosen` finds in the model's answer: no line when it fails. A failure that may pass gets one more try."""
    for attempt in (1, 2):
        wait = 1.0
        try:
            response = await get_http_client().post(
                provider["api_url"],
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {provider['api_key']}"
                },
                json={
                    "model": provider["model"],
                    "messages": messages,
                    "max_tokens": MAX_TOKENS,
                    "temperature": 0,
                    **provider.get("options", {})
                }
            )
            if response.status_code == 200:
                text = response.json()["choices"][0]["message"].get("content")
                lines, language = chosen(text)
                if lines:
                    return lines, language
                logger.warning(f"{provider['model']} named no line of the profile: {(text or '')[:200]!r}")
            else:
                logger.warning(f"{provider['model']} returned {response.status_code} on attempt {attempt}.")
                if response.status_code not in (429, 502, 503, 504):
                    break
                # Groq limits the requests and the tokens per minute, and names the wait.
                wait = float(response.headers.get("retry-after", 1))
        except (httpx.TimeoutException, httpx.NetworkError) as e:
            logger.warning(f"Network error with {provider['model']} on attempt {attempt}: {e}")
        except Exception as e:
            logger.error(f"Unexpected error with {provider['model']}: {e}", exc_info=True)
            break
        if attempt == 2 or wait > 10:
            break
        await asyncio.sleep(wait)
    return [], None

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

# ── Routes ───────────────────────────────────────────────────────────────────
@app.post("/api/chat")
@limiter.limit("15/minute")
async def chat(request: Request, body: ChatRequest):
    # The two exchanges before a question are enough to follow it.
    *earlier, question = body.messages[-5:]
    suggested = ASKED.get(question.content)
    if suggested:
        return {"reply": answer(suggested["lines"], suggested["language"])}

    providers = get_llm_providers()
    if not providers:
        logger.error("Rejecting chat request: No LLM API key configured (GROQ_API_KEY or DEEPSEEK_API_KEY).")
        raise HTTPException(status_code=503, detail="Chat service is temporarily unavailable.")

    # Groq refuses a request above 8,000 tokens, its longest answer included, and a token takes four characters or
    # more. The oldest messages stay out when they do not fit.
    history, room = [], (8000 - MAX_TOKENS) * 4 - len(SYSTEM_PROMPT + question.content + REMINDER)
    for m in reversed(earlier):
        text = m.content if m.role == "user" else recalled(m.content)
        room -= len(text or "")
        if room < 0:
            break
        if text:
            history.insert(0, {"role": m.role, "content": text})
    messages = [{"role": "system", "content": SYSTEM_PROMPT}, *history,
                {"role": "user", "content": question.content + REMINDER}]

    for provider in providers:
        lines, taken_for = await ask_model(provider, messages)
        if lines:
            shown = [language_of(m.content) for m in reversed(body.messages)]
            language = shown[0] or taken_for or next(filter(None, shown), "en")
            return {"reply": answer(completed(lines, question.content), language)}

    raise HTTPException(status_code=502, detail="AI service returned an error. Please try again later.")
