from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.db import create_all
from app.routers import auth, curriculum, progress, roadmap, tutor


settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="Adaptive learning, progress tracking, roadmap generation, and AI tutoring for Data Engineering Universe.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    create_all()


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "service": settings.app_name, "environment": settings.environment}


app.include_router(auth.router)
app.include_router(curriculum.router)
app.include_router(roadmap.router)
app.include_router(progress.router)
app.include_router(tutor.router)
