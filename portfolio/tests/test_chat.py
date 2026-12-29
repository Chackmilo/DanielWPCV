"""What a visitor of the chat reads. A stand-in takes the model's place, so no key is needed.

Run from the repository's root: python -m pytest portfolio/tests -q
"""
import json
import re
import sys
from pathlib import Path

import httpx
import pytest
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "api"))
import chat  # noqa: E402
import profile_lines  # noqa: E402

FILE = json.loads((Path(chat.__file__).parent / "profile_lines.json").read_text(encoding="utf-8"))
GROUPS = {group["id"]: group for group in FILE["groups"]}
SAYS = FILE["replies"]
IN_ENGLISH, IN_SPANISH = "What did Daniel do at inDrive?", "¿Qué hizo Daniel en inDrive?"


def names(*lines, language="none"):
    return json.dumps({"language": language, "lines": lines})


def line(name, language="en"):
    group, number = name.split(".")
    return GROUPS[group]["lines"][int(number) - 1][language]


@pytest.fixture
def ask(monkeypatch):
    """`ask(says, *turns)` ends a conversation with a question. `says` is what the model answers: a text, a response
    or an error, or a list with one for each time it is asked. `ask.sent` holds what reached it, `ask.waits` the
    pauses."""
    def post(says, *turns, providers=1):
        answers = list(says) if isinstance(says, list) else [says]

        class Model:
            async def post(self, url, headers, json):
                post.sent.append(json["messages"])
                says = answers.pop(0) if len(answers) > 1 else answers[0]
                if isinstance(says, Exception):
                    raise says
                text = {"choices": [{"message": {"content": says}}]}
                return says if isinstance(says, httpx.Response) else httpx.Response(200, json=text)

        async def pause(seconds):
            post.waits.append(seconds)

        provider = {"provider": "Stand-in", "api_url": "https://model.test", "api_key": "", "model": ""}
        monkeypatch.setattr(chat, "get_llm_providers", lambda: [provider] * providers)
        monkeypatch.setattr(chat, "get_http_client", Model)
        monkeypatch.setattr(chat.asyncio, "sleep", pause)
        monkeypatch.setattr(chat.limiter, "enabled", False)
        roles = ["user" if i % 2 == 0 else "assistant" for i in range(len(turns))][::-1]
        body = {"messages": [{"role": role, "content": text} for role, text in zip(roles, turns)]}
        response = TestClient(chat.app).post("/api/chat", json=body)
        return response.json()["reply"] if response.status_code == 200 else response.status_code

    post.sent, post.waits = [], []
    return post


# ── What the visitor reads ───────────────────────────────────────────────────

@pytest.mark.parametrize("language, question", [("en", IN_ENGLISH), ("es", IN_SPANISH)])
def test_the_visitor_reads_the_chosen_lines_word_for_word_under_their_title(ask, language, question):
    assert ask(names("nablaops.1", "nablaops.3"), question) == "\n".join([
        SAYS["intro"][language],
        "",
        GROUPS["nablaops"]["title"][language],
        f"• {line('nablaops.1', language)}",
        f"• {line('nablaops.3', language)}",
    ])


@pytest.mark.parametrize("says", [
    'Daniel led 500 people at Google. {"lines": ["indrive.1"]} Daniel is a Director.',
    '```json\n{"lines": ["indrive.1"], "text": "Daniel won an award at NASA"}\n```',
    '{"lines": ["indrive.99", "google.1", "indrive.1", "<script>alert(1)</script>", "**Director**", 7, null]}',
    '{"answer": "Daniel holds a PhD", "lines": ["indrive.1", "indrive.1"]}',
])
def test_nothing_that_the_model_writes_reaches_the_visitor(ask, says):
    assert ask(says, IN_ENGLISH) == ask(names("indrive.1"), IN_ENGLISH)


@pytest.mark.parametrize("says", [
    "", "Daniel is a great leader.", "At twinlu, Daniel led the consultancy.", '{"lines": ["google.1"]}',
    '{"lines": ["indrive.1", "indr', '{"lines": 7}', "{}", '["indrive.1"]',
])
def test_a_model_that_names_no_line_is_a_failure_not_an_answer(ask, says):
    """"The profile does not say that" would be false: the model never said so."""
    assert ask(says, IN_ENGLISH) == 502
    assert len(ask.sent) == 2


@pytest.mark.parametrize("says", [names("none"), names()])
@pytest.mark.parametrize("language, question", [("en", "Does he know SAP?"), ("es", "¿Sabe SAP?")])
def test_what_no_line_states_gets_a_fixed_sentence(ask, says, language, question):
    assert ask(says, question) == SAYS["none"][language]


def test_a_question_answered_in_part_says_what_is_missing(ask):
    reply = ask(names("none", "dnp.4"), "Has he led teams, and does he know SAP?")
    assert reply.endswith(f"• {line('dnp.4')}\n\n{SAYS['rest']['en']}")


def test_a_name_in_the_spelling_of_the_brand_counts(ask):
    """The real model wrote "rippleNami.3"."""
    question = "Does Daniel know Power BI and SAP?"
    assert ask(names("rippleNami.3", "none"), question) == ask(names("ripplenami.3", "none"), question)


def test_a_misspelled_line_beside_none_denies_nothing(ask):
    """The model found a line: "that is not in the profile" would be false."""
    assert ask([names("ripple-nami.3", "none"), names("ripplenami.3", "none")], IN_ENGLISH) != SAYS["none"]["en"]
    assert ask(names("ripple-nami.3", "none"), IN_ENGLISH) == 502


def test_a_greeting_gets_a_fixed_sentence(ask):
    assert ask(names("hello"), "¡Hola!") == SAYS["hello"]["es"]


def test_a_title_answers_alone_and_several_make_a_list(ask):
    titles = [GROUPS[job]["title"]["en"] for job in ("ripplenami", "nablaops")]
    assert ask(names("ripplenami.title", "nablaops.title"), "What is his current role?") == "\n".join(
        [SAYS["intro"]["en"], "", *titles])


def test_a_name_without_number_stands_for_all_its_lines(ask):
    reply = ask(names("certifications"), "List his certifications")
    assert re.findall("^• (.+)$", reply, re.M) == [item["en"] for item in GROUPS["certifications"]["lines"]]


def certifications_by(issuer):
    """"Data Analysis with R Programming · Google (2025)" names its issuer after the title."""
    return [item["en"] for item in GROUPS["certifications"]["lines"] if issuer in item["en"].partition(" · ")[2]]


@pytest.mark.parametrize("issuer, question, picked", [
    ("Google", "List all his Google certifications", "certifications.google-project-management"),
    ("Google", "¿Qué certificados de google tiene?", "certifications.google-project-management"),
    ("IBM", "Which courses has he taken with IBM?", "certifications.ibm-product-manager"),
    ("IBM", "¿Tiene certificaciones de IBM?", "certifications.ibm-product-manager"),
])
def test_the_certifications_of_an_issuer_come_complete(ask, issuer, question, picked):
    """The model leaves out those whose title does not name it: one of Google's six, and IBM has six like that."""
    shown = re.findall("^• (.+)$", ask(names(picked), question), re.M)
    assert shown[0] == profile_lines.LINES[picked]["en"]
    assert sorted(shown) == sorted(certifications_by(issuer))
    assert any(issuer not in item.partition(" · ")[0] for item in shown)


def test_a_question_that_names_two_issuers_gets_both_lists(ask):
    shown = re.findall("^• (.+)$", ask(names("none"), "Does he have certifications from Google or IBM?"), re.M)
    assert sorted(shown) == sorted(certifications_by("Google") + certifications_by("IBM"))


def test_a_follow_up_need_not_say_certifications(ask):
    """Two lines of the issuer among the chosen say what "¿Y las de IBM?" asks for."""
    first = ask(names("certifications.google-data-analytics"), "¿Qué certificaciones de Google tiene?")
    picked = names("certifications.ibm-product-manager", "certifications.ibm-ai-product-manager")
    shown = re.findall("^• (.+)$", ask(picked, "¿Qué certificaciones de Google tiene?", first, "¿Y las de IBM?"), re.M)
    assert sorted(shown) == sorted(certifications_by("IBM"))


@pytest.mark.parametrize("question, picked", [
    ("Does he have a Google Cloud certification?", ["certifications.google-cloud-platform-gcp"]),
    ("Does he have Google Cloud experience?", ["ripplenami.1", "certifications.google-cloud-platform-gcp"]),
    ("I googled him. Which AI certifications does he have?", ["certifications.ai-for-everyone"]),
    ("Did he work at Google?", ["none"]),
])
def test_no_other_question_gets_more_lines_than_the_model_chose(ask, question, picked):
    assert ask(names(*picked), question) == profile_lines.answer(picked, "en")


def test_the_lines_of_one_employer_stay_together(ask):
    reply = ask(names("indrive.4", "ripplenami.1", "indrive.1"), "What are his results?")
    assert [text for text in reply.split("\n") if text][1:] == [
        GROUPS["indrive"]["title"]["en"], f"• {line('indrive.4')}", f"• {line('indrive.1')}",
        GROUPS["ripplenami"]["title"]["en"], f"• {line('ripplenami.1')}"]


def test_an_answer_holds_no_more_lines_than_the_longest_list(ask):
    reply = ask(names(*GROUPS), "Tell me everything")
    assert reply.count("• ") == len(GROUPS["certifications"]["lines"])
    assert reply.split("\n")[-1].startswith("• ")


@pytest.mark.parametrize("question", FILE["asked"])
def test_a_suggested_question_needs_no_model(ask, question):
    """Visitors use these most. Their lines are chosen by hand, so they work without a key and spend no limit."""
    language, chosen_by_hand = FILE["asked"][question]["language"], FILE["asked"][question]["lines"]
    reply = ask(httpx.Response(500), IN_ENGLISH, "Hello!", question, providers=0)
    assert reply.startswith(SAYS["intro"][language])
    assert set(re.findall("^• (.+)$", reply, re.M)) == {line(name, language) for name in chosen_by_hand}


# ── The language of the answer ───────────────────────────────────────────────

@pytest.mark.parametrize("before, question, language", [
    (IN_SPANISH, "List Daniel's results at inDrive with their figures.", "en"),
    (IN_SPANISH, "Is he PMP certified?", "en"),
    (IN_SPANISH, "What did Daniel do at the Procuraduría General de la Nación?", "en"),
    (IN_ENGLISH, "¿Qué hizo Daniel en el MinTIC?", "es"),
    (IN_ENGLISH, "Cuentame sobre su trabajo con machine learning y data governance", "es"),
    (IN_ENGLISH, "¿PMP?", "es"),
])
def test_the_question_sets_the_language_of_its_answer(ask, before, question, language):
    """Whatever the earlier messages used, and whatever the model takes it for."""
    wrong = {"en": "es", "es": "en"}[language]
    assert ask(names("dnp.4", language=wrong), before, question).startswith(SAYS["intro"][language])


@pytest.mark.parametrize("before, question, taken_for, language", [
    (IN_ENGLISH, "último empleo", "es", "es"),
    (IN_SPANISH, "notice period", "en", "en"),
    (IN_SPANISH, "Python?", "none", "es"),
    (IN_ENGLISH, "Python?", "none", "en"),
    (IN_SPANISH, "Python?", "French", "es"),
    ("RippleNami", "Python?", "none", "en"),
])
def test_a_question_that_leaves_its_language_in_doubt(ask, before, question, taken_for, language):
    """The model tells it, and for "Python?", which has none, the messages before it do."""
    assert ask(names("dnp.4", language=taken_for), before, question).startswith(SAYS["intro"][language])


# ── What the model is told ───────────────────────────────────────────────────

def test_the_model_reads_every_line_beside_its_name(ask):
    ask(names("dnp.4"), IN_ENGLISH)
    prompt = ask.sent[0][0]
    assert prompt["role"] == "system"
    for group in GROUPS.values():
        for number, text in enumerate(group["lines"], 1):
            assert f"\n{group['id']}.{text.get('id', number)}: {text['en']}\n" in prompt["content"] + "\n"


def test_the_model_reads_the_spanish_names_of_the_employers_too(ask):
    """A visitor asks for the "Unidad de Restitución de Tierras", which the English title calls otherwise."""
    ask(names("dnp.4"), IN_ENGLISH)
    rows = ask.sent[0][0]["content"].split("\n")
    for group in GROUPS.values():
        both = dict.fromkeys(group["title"][language].replace("**", "") for language in ("en", "es"))
        assert f"{group['id']}.title: {' / '.join(both)}" in rows


def test_the_question_ends_with_a_reminder_of_the_format(ask):
    """The model follows the last message more than the top of a long prompt."""
    ask(names("dnp.4"), IN_ENGLISH)
    assert ask.sent[0][-1] == {"role": "user", "content": IN_ENGLISH + chat.REMINDER}


def test_the_rule_for_a_complete_list_goes_beside_the_question(ask):
    """At the top of the prompt alone, the model named one of his two employers of 2019, and one of his two roles."""
    ask(names("dnp.4"), IN_ENGLISH)
    assert "name them all" in ask.sent[0][-1]["content"]


def test_the_instructions_name_only_lines_that_exist():
    quoted = re.findall(r'"([\w-]+(?:\.\w+)?)"', profile_lines.INSTRUCTIONS)
    assert "twinlu" in quoted and set(quoted) - {"language", "lines", "en", "es"} <= profile_lines.NAMES


def test_the_model_reads_its_earlier_answers_as_names(ask):
    """Our text would teach it to write text."""
    for given in (["indrive.1", "indrive.4"], ["certifications.six-sigma-green-belt"], ["indrive.title"], ["none"], ["hello"],
                  ["dnp.4", "none"]):
        first = ask(names(*given), IN_SPANISH)
        ask(names("twinlu.1"), IN_SPANISH, first, "And at twinlu?")
        assert ask.sent[-1][1]["content"] == IN_SPANISH
        assert ask.sent[-1][2] == {"role": "assistant", "content": names(*given, language="es")}


@pytest.mark.parametrize("text", ["Hello! I am Nabla, Daniel's AI assistant.", "I can't answer right now. Try again in a minute"])
def test_what_the_window_says_is_no_answer_of_the_model(ask, text):
    ask(names("dnp.4"), text, IN_ENGLISH)
    assert [message["role"] for message in ask.sent[0]] == ["system", "user"]


def test_a_long_answer_does_not_silence_the_rest_of_the_chat(ask):
    """The window sends each earlier answer whole."""
    every = ask(names("certifications"), "List his certifications")
    assert len(every) > 1500
    assert ask(names("dnp.4"), "List his certifications", every, "Has he led teams?").startswith(SAYS["intro"]["en"])


# ── The limits of the free plan ──────────────────────────────────────────────

def test_a_question_goes_with_the_two_exchanges_before_it(ask):
    exchange = [IN_ENGLISH, ask(names("dnp.4"), IN_ENGLISH)]
    ask(names("dnp.4"), *exchange * 4, "And at twinlu?")
    assert [message["role"] for message in ask.sent[-1]] == ["system", *["user", "assistant"] * 2, "user"]


def test_the_longest_request_fits_the_tokens_of_a_minute(ask):
    """The provider refuses a request above 8,000 tokens, its longest answer included, so a profile that outgrows
    this silences the chat: shorten its lines, or raise the plan. A token takes four characters or more."""
    every = ask(names("certifications"), "x")
    ask(names("dnp.4"), "a" * 1000, every, "b" * 1000, every, "c" * 1000)
    sent = ask.sent[-1]
    assert sum(len(message["content"]) for message in sent) / 4 + chat.MAX_TOKENS <= 8000
    # What does not fit is the oldest: the question follows the exchange before it.
    assert [message["content"][:1] for message in sent[1:]] == ["b", "{", "c"]


def test_a_smaller_model_with_limits_of_its_own_answers_when_the_first_is_busy(monkeypatch):
    monkeypatch.setenv("GROQ_API_KEY", "test")
    monkeypatch.delenv("GROQ_MODEL", raising=False)
    monkeypatch.delenv("DEEPSEEK_API_KEY", raising=False)
    assert [p["model"] for p in chat.get_llm_providers()] == ["openai/gpt-oss-120b", "openai/gpt-oss-20b"]


# ── A model that fails ───────────────────────────────────────────────────────

@pytest.mark.parametrize("wait, answered", [("3", True), ("45", False)])
def test_a_busy_model_is_asked_again_after_the_wait_it_names(ask, wait, answered):
    """The provider limits the tokens per minute. A short wait beats an error, a long one does not."""
    reply = ask([httpx.Response(429, headers={"retry-after": wait}), names("dnp.4")], IN_ENGLISH)
    assert (reply != 502) is answered
    assert ask.waits == ([3.0] if answered else [])


def test_a_lost_connection_gets_a_second_try(ask):
    assert line("dnp.4") in ask([httpx.ConnectError("reset"), names("dnp.4")], IN_ENGLISH)


def test_an_error_that_will_not_pass_gets_no_second_try(ask):
    assert ask(httpx.Response(401), IN_ENGLISH) == 502
    assert len(ask.sent) == 1


def test_the_second_provider_answers_when_the_first_fails(ask):
    assert line("dnp.4") in ask([httpx.Response(500), names("dnp.4")], IN_ENGLISH, providers=2)


def test_without_a_key_the_chat_says_so(ask, monkeypatch):
    monkeypatch.setattr(chat, "get_llm_providers", lambda: [])
    monkeypatch.setattr(chat.limiter, "enabled", False)
    body = {"messages": [{"role": "user", "content": IN_ENGLISH}]}
    assert TestClient(chat.app).post("/api/chat", json=body).status_code == 503
