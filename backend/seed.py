from sqlalchemy.orm import Session

from app import models
from app.db import create_all, get_session_factory
from app.services.curriculum import get_tracks


def seed() -> None:
    create_all()
    session_factory = get_session_factory()
    db: Session = session_factory()
    try:
        user = db.query(models.User).filter(models.User.email == "learner@example.com").one_or_none()
        if user is None:
            user = models.User(
                email="learner@example.com",
                display_name="Universe Learner",
                daily_hours=3,
            )
            db.add(user)
            db.flush()

        starter_hours = {
            "foundations-001": 8,
            "foundations-002": 6,
            "foundations-003": 4,
            "sql-001": 7,
            "python-001": 5,
            "fundamentals-001": 6,
        }

        tracks_by_lesson = {
            lesson["id"]: track
            for track in get_tracks()
            for lesson in track["lessons"]
        }
        lessons_by_id = {
            lesson["id"]: lesson
            for track in get_tracks()
            for lesson in track["lessons"]
        }

        for lesson_id, hours in starter_hours.items():
            track = tracks_by_lesson[lesson_id]
            lesson = lessons_by_id[lesson_id]
            row = (
                db.query(models.LessonProgress)
                .filter(
                    models.LessonProgress.user_id == user.id,
                    models.LessonProgress.lesson_id == lesson_id,
                )
                .one_or_none()
            )
            if row is None:
                row = models.LessonProgress(
                    user_id=user.id,
                    lesson_id=lesson_id,
                    track_id=track["id"],
                )
                db.add(row)
            row.hours_completed = min(hours, float(lesson["hours"]))
            row.mastery_score = int((row.hours_completed / float(lesson["hours"])) * 100)

        db.commit()
        print(f"Seeded demo user: {user.email} ({user.id})")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
