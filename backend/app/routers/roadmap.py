from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import models
from app.db import get_db
from app.schemas import RoadmapRequest
from app.services.roadmap import generate_roadmap

router = APIRouter(prefix="/roadmap", tags=["roadmap"])


@router.post("/generate")
def create_roadmap(payload: RoadmapRequest, db: Session = Depends(get_db)) -> dict:
    progress = dict(payload.progress)
    if payload.user_id:
        rows = db.query(models.LessonProgress).filter(models.LessonProgress.user_id == payload.user_id).all()
        progress.update({row.lesson_id: row.hours_completed for row in rows})
    return generate_roadmap(payload.hours_per_day, progress, payload.session_limit)
