from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models
from app.db import get_db
from app.schemas import ProgressEventCreate, ProgressEventRead
from app.services.curriculum import get_lesson
from app.services.roadmap import generate_roadmap

router = APIRouter(prefix="/progress", tags=["progress"])


@router.post("/events", response_model=ProgressEventRead)
def create_progress_event(payload: ProgressEventCreate, db: Session = Depends(get_db)) -> models.ProgressEvent:
    lesson_hit = get_lesson(payload.lesson_id)
    if lesson_hit is None:
        raise HTTPException(status_code=404, detail="Lesson not found")

    user = db.get(models.User, payload.user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    _, lesson = lesson_hit
    event = models.ProgressEvent(**payload.model_dump())
    db.add(event)

    progress = (
        db.query(models.LessonProgress)
        .filter(
            models.LessonProgress.user_id == payload.user_id,
            models.LessonProgress.lesson_id == payload.lesson_id,
        )
        .one_or_none()
    )
    if progress is None:
        progress = models.LessonProgress(
            user_id=payload.user_id,
            lesson_id=payload.lesson_id,
            track_id=payload.track_id,
            hours_completed=0,
        )
        db.add(progress)

    progress.hours_completed = min(float(lesson["hours"]), progress.hours_completed + payload.hours)
    progress.mastery_score = min(100, int((progress.hours_completed / float(lesson["hours"])) * 100))
    progress.last_studied_at = datetime.utcnow()
    db.commit()
    db.refresh(event)
    return event


@router.get("/summary/{user_id}")
def read_progress_summary(user_id: str, db: Session = Depends(get_db)) -> dict:
    user = db.get(models.User, user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    rows = db.query(models.LessonProgress).filter(models.LessonProgress.user_id == user_id).all()
    progress = {row.lesson_id: row.hours_completed for row in rows}
    return {
        "user": {
            "id": user.id,
            "email": user.email,
            "display_name": user.display_name,
            "daily_hours": user.daily_hours,
        },
        "progress": progress,
        "roadmap": generate_roadmap(user.daily_hours, progress, session_limit=20),
    }
