from fastapi import APIRouter, HTTPException

from app.services.curriculum import get_track, load_curriculum

router = APIRouter(prefix="/curriculum", tags=["curriculum"])


@router.get("")
def read_curriculum() -> dict:
    return load_curriculum()


@router.get("/tracks")
def read_tracks() -> list[dict]:
    return load_curriculum()["tracks"]


@router.get("/tracks/{track_id}")
def read_track(track_id: str) -> dict:
    track = get_track(track_id)
    if track is None:
        raise HTTPException(status_code=404, detail="Track not found")
    return track


@router.get("/capstones")
def read_capstones() -> list[dict]:
    return load_curriculum()["capstones"]
