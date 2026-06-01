from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import models
from app.db import get_db
from app.schemas import LoginRequest, LoginResponse

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=LoginResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)) -> LoginResponse:
    user = db.query(models.User).filter(models.User.email == payload.email).one_or_none()
    if user is None:
        user = models.User(
            email=payload.email,
            display_name=payload.display_name,
            daily_hours=payload.daily_hours,
        )
        db.add(user)
    else:
        user.display_name = payload.display_name
        user.daily_hours = payload.daily_hours
    db.commit()
    db.refresh(user)
    return LoginResponse(
        user_id=user.id,
        token=f"demo-token:{user.id}",
        display_name=user.display_name,
        daily_hours=user.daily_hours,
    )
