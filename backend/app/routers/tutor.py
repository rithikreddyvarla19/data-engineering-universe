from fastapi import APIRouter

from app.schemas import TutorRequest, TutorResponse
from app.services.tutor import ask_tutor

router = APIRouter(prefix="/tutor", tags=["tutor"])


@router.post("/ask", response_model=TutorResponse)
def ask(payload: TutorRequest) -> TutorResponse:
    answer, provider, suggested = ask_tutor(
        payload.question,
        payload.current_track,
        payload.weak_areas,
    )
    return TutorResponse(
        answer=answer,
        provider=provider,
        suggested_next_topics=suggested,
    )
