from fastapi import APIRouter, Depends

from app.middleware.auth import get_current_user
from app.schemas.models import TranscriptRequest

router = APIRouter(prefix="/api/speech", tags=["speech"])


@router.post("/transcribe")
async def transcribe_audio(
    payload: TranscriptRequest,
    user: dict = Depends(get_current_user),
):
    """Transcribe uploaded audio as a fallback path (self-hosted STT)."""
    # Placeholder — implemented in Phase D.
    return {"session_id": payload.session_id, "transcript": "", "status": "pending"}

