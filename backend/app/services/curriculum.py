import json
from functools import lru_cache
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[3]
CURRICULUM_PATH = ROOT / "src" / "data" / "curriculum.json"


@lru_cache
def load_curriculum() -> dict[str, Any]:
    with CURRICULUM_PATH.open("r", encoding="utf-8") as file:
        return json.load(file)


def get_tracks() -> list[dict[str, Any]]:
    return load_curriculum()["tracks"]


def get_track(track_id: str) -> dict[str, Any] | None:
    return next((track for track in get_tracks() if track["id"] == track_id), None)


def get_lesson(lesson_id: str) -> tuple[dict[str, Any], dict[str, Any]] | None:
    for track in get_tracks():
        for lesson in track["lessons"]:
            if lesson["id"] == lesson_id:
                return track, lesson
    return None


def all_lessons() -> list[dict[str, Any]]:
    lessons: list[dict[str, Any]] = []
    for track in get_tracks():
        for lesson in track["lessons"]:
            lessons.append(
                {
                    **lesson,
                    "track_id": track["id"],
                    "track_title": track["title"],
                }
            )
    return lessons
