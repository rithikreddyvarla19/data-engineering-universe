from functools import lru_cache

from openai import OpenAI

from app.core.config import get_settings
from app.services.curriculum import get_track, load_curriculum


@lru_cache
def get_openai_client() -> OpenAI | None:
    settings = get_settings()
    if not settings.openai_api_key:
        return None
    return OpenAI(api_key=settings.openai_api_key)


def deterministic_tutor_answer(question: str, current_track: str | None, weak_areas: list[str]) -> str:
    track = get_track(current_track) if current_track else None
    focus = track["title"] if track else (weak_areas[0] if weak_areas else "Data Engineering Fundamentals")
    return (
        f"Focus: {focus}. "
        "Theory: name the invariant, the data contract, and the failure modes before writing code. "
        "Implementation: create a small reproducible lab with source data, validation, transformation, and serving output. "
        "Architecture: separate ingestion, storage, transformation, orchestration, quality, observability, and governance. "
        "Tradeoffs: evaluate latency, cost, correctness, operability, replayability, and source-system impact. "
        f"Drill: answer this in three passes: plain English, production design, and interview answer. Prompt was: {question}"
    )


def ask_tutor(question: str, current_track: str | None, weak_areas: list[str]) -> tuple[str, str, list[str]]:
    client = get_openai_client()
    curriculum = load_curriculum()
    suggested = weak_areas[:3] or [track["title"] for track in curriculum["tracks"][:3]]

    if client is None:
        return deterministic_tutor_answer(question, current_track, weak_areas), "deterministic", suggested

    track = get_track(current_track) if current_track else None
    track_context = ""
    if track:
        track_context = (
            f"Current track: {track['title']}. Domains: {', '.join(track['domains'][:12])}. "
            f"Labs: {', '.join(track['labs'])}."
        )

    settings = get_settings()
    response = client.responses.create(
        model=settings.openai_model,
        instructions=(
            "You are the AI tutor inside Data Engineering Universe. "
            "Teach for complete mastery, not speed. Every answer must include theory, implementation, "
            "architecture tradeoffs, a lab suggestion, common mistakes, and production best practices. "
            "Be precise, practical, and adapt to weak areas."
        ),
        input=(
            f"{track_context}\nWeak areas: {', '.join(weak_areas) or 'unknown'}.\n"
            f"Learner question: {question}"
        ),
    )
    return response.output_text, "openai", suggested
