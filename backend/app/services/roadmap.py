from app.services.curriculum import all_lessons, get_tracks, load_curriculum


def _clamp_hours(value: float) -> float:
    return min(12, max(1, round(value * 2) / 2))


def completed_hours(progress: dict[str, float]) -> float:
    total = 0.0
    for lesson in all_lessons():
        total += min(float(progress.get(lesson["id"], 0)), float(lesson["hours"]))
    return total


def track_mastery(track: dict, progress: dict[str, float]) -> int:
    lesson_hours = sum(float(lesson["hours"]) for lesson in track["lessons"])
    complete = sum(
        min(float(progress.get(lesson["id"], 0)), float(lesson["hours"]))
        for lesson in track["lessons"]
    )
    completion_score = (complete / lesson_hours) * 76 if lesson_hours else 0
    lab_signal = min(len(track["labs"]) * 3, 12)
    project_signal = min(len(track["projects"]) * 4, 12)
    return min(100, round(completion_score + lab_signal + project_signal))


def generate_roadmap(
    hours_per_day: float,
    progress: dict[str, float],
    session_limit: int = 35,
) -> dict:
    curriculum = load_curriculum()
    daily_hours = _clamp_hours(hours_per_day)
    lessons = all_lessons()
    total_hours = sum(float(lesson["hours"]) for lesson in lessons)
    complete = completed_hours(progress)
    remaining = max(total_hours - complete, 0)
    projected_days = max(1, int((remaining + daily_hours - 1) // daily_hours))
    projected_weeks = max(1, int((projected_days + 6) // 7))
    sessions = []
    day = 1
    capacity = daily_hours

    for lesson in lessons:
        lesson_remaining = max(
            float(lesson["hours"]) - min(float(progress.get(lesson["id"], 0)), float(lesson["hours"])),
            0,
        )
        while lesson_remaining > 0 and len(sessions) < session_limit:
            hours = min(capacity, lesson_remaining)
            sessions.append(
                {
                    "day": day,
                    "week": int((day + 6) // 7),
                    "track_id": lesson["track_id"],
                    "track_title": lesson["track_title"],
                    "lesson_id": lesson["id"],
                    "lesson_title": lesson["title"],
                    "hours": hours,
                    "type": lesson["type"],
                    "outputs": lesson["outputs"],
                }
            )
            lesson_remaining -= hours
            capacity -= hours
            if capacity <= 0:
                day += 1
                capacity = daily_hours
        if len(sessions) >= session_limit:
            break

    weak_areas = [
        item["title"]
        for item in sorted(
            (
                {"title": track["title"], "score": track_mastery(track, progress)}
                for track in get_tracks()
            ),
            key=lambda row: row["score"],
        )[:5]
    ]

    return {
        "program": curriculum["program"],
        "total_hours": total_hours,
        "completed_hours": complete,
        "remaining_hours": remaining,
        "projected_days": projected_days,
        "projected_weeks": projected_weeks,
        "sessions": sessions,
        "weak_areas": weak_areas,
        "cadence": curriculum["program"]["cadence"],
    }
