from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class LoginRequest(BaseModel):
    email: EmailStr
    display_name: str = "Learner"
    daily_hours: float = Field(default=3, ge=1, le=12)


class LoginResponse(BaseModel):
    user_id: str
    token: str
    display_name: str
    daily_hours: float


class RoadmapRequest(BaseModel):
    user_id: str | None = None
    hours_per_day: float = Field(default=3, ge=1, le=12)
    session_limit: int = Field(default=35, ge=1, le=120)
    progress: dict[str, float] = Field(default_factory=dict)


class ProgressEventCreate(BaseModel):
    user_id: str
    track_id: str
    lesson_id: str
    event_type: str = "study"
    hours: float = Field(default=1, gt=0, le=24)
    score: int | None = Field(default=None, ge=0, le=100)
    notes: str | None = None


class ProgressEventRead(BaseModel):
    id: str
    user_id: str
    track_id: str
    lesson_id: str
    event_type: str
    hours: float
    score: int | None
    notes: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


class TutorRequest(BaseModel):
    user_id: str | None = None
    question: str = Field(min_length=1, max_length=4000)
    current_track: str | None = None
    weak_areas: list[str] = Field(default_factory=list)


class TutorResponse(BaseModel):
    answer: str
    provider: str
    suggested_next_topics: list[str]
