"""What api/chat.py sends to the model. A stand-in takes the provider's place, so no key is needed.

Run from the repository's root: python -m pytest portfolio/tests -q
"""
import sys
from pathlib import Path

import httpx
import pytest
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "api"))
import chat  # noqa: E402

IN_ENGLISH = "At RippleNami, Daniel designed a data lakehouse."
IN_SPANISH = "En RippleNami, Daniel diseñó un data lakehouse."
ENGLISH, SPANISH = "(Answer in English,", "(Responde en español,"


PROVIDER = {"provider": "Groq", "api_url": "https://model.test", "api_key": "", "model": ""}


@pytest.fixture
def ask(monkeypatch):
    """Post a conversation that ends in a question; return the messages that reach the model."""
    sent = []

    class Model:
        async def post(self, url, headers, json):
            sent.extend(json["messages"])
            return httpx.Response(200, json={"choices": [{"message": {"content": "ok"}}]})

    monkeypatch.setattr(chat, "get_llm_providers", lambda: [PROVIDER])
    monkeypatch.setattr(chat, "get_http_client", Model)
    monkeypatch.setattr(chat.limiter, "enabled", False)

    def post(*turns):
        roles = ["user" if i % 2 == 0 else "assistant" for i in range(len(turns))][::-1]
        messages = [{"role": role, "content": text} for role, text in zip(roles, turns)]
        response = TestClient(chat.app).post("/api/chat", json={"messages": messages})
        assert response.status_code == 200, response.text
        return sent

    return post


@pytest.mark.parametrize("before, question, rules", [
    (IN_SPANISH, "List Daniel's results at inDrive with their figures.", ENGLISH),
    (IN_SPANISH, "Is he PMP certified?", ENGLISH),
    (IN_SPANISH, "What did Daniel do at the Procuraduría General de la Nación?", ENGLISH),
    (IN_ENGLISH, "¿Qué hizo Daniel en el MinTIC?", SPANISH),
    (IN_ENGLISH, "Cuentame sobre su trabajo con machine learning y data governance", SPANISH),
    (IN_ENGLISH, "¿PMP?", SPANISH),
])
def test_the_question_sets_the_language_of_its_answer(ask, before, question, rules):
    """The model follows the language of the earlier messages, whatever the system prompt says. The rules are in the
    language of the question too: it copied a phrase of the English ones into a Spanish answer."""
    assert ask(before, question)[-1]["content"].startswith(f"{question}\n\n{rules}")


def test_a_question_in_no_clear_language_leaves_it_to_the_model(ask):
    assert "(Answer in the language of this message," in ask(IN_SPANISH, "Python?")[-1]["content"]


def test_the_rules_go_with_the_last_question_alone(ask):
    first = "¿Qué hizo Daniel en inDrive?"
    sent = ask(first, IN_SPANISH, "And at twinlu?")
    assert sent[0]["role"] == "system"
    assert [m["content"] for m in sent[1:-1]] == [first, IN_SPANISH]


def test_a_long_answer_does_not_silence_the_rest_of_the_chat(ask):
    """The window sends each earlier answer whole, and the list of certifications has 1,500 characters."""
    sent = ask("List Daniel's certifications", "x" * 1525, "Which are from 2026?")
    assert sent[2]["content"] == "x" * 1000


@pytest.mark.parametrize("wait, answered", [("0", True), ("45", False)])
def test_a_busy_model_is_asked_again_after_the_wait_it_names(monkeypatch, wait, answered):
    """The provider limits the tokens per minute. A short wait beats an error, a long one does not."""
    stream = 'data: {"choices": [{"delta": {"content": "At inDrive"}}]}\n\ndata: [DONE]\n\n'
    replies = [httpx.Response(429, headers={"retry-after": wait}), httpx.Response(200, text=stream)]
    transport, client = httpx.MockTransport(lambda request: replies.pop(0)), httpx.AsyncClient
    monkeypatch.setattr(chat.httpx, "AsyncClient", lambda **options: client(transport=transport))
    monkeypatch.setattr(chat, "get_llm_providers", lambda: [PROVIDER])
    monkeypatch.setattr(chat.limiter, "enabled", False)
    body = {"messages": [{"role": "user", "content": "What did Daniel do at inDrive?"}]}
    response = TestClient(chat.app).post("/api/chat", json=body, headers={"Accept": "text/event-stream"})
    assert ("At inDrive" in response.text) is answered
    assert ("AI service error" in response.text) is not answered
