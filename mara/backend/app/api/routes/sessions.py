from fastapi import APIRouter, Depends

from app.middleware.auth import get_current_user

router = APIRouter(prefix="/api/sessions", tags=["sessions"])


@router.get("/{session_id}/transcript")
async def get_session_transcript(
    session_id: str,
    user: dict = Depends(get_current_user),
):
    """Get the full conversation transcript for a session (ownership validated)."""
    # Placeholder — implemented in Phase C.
    return {"session_id": session_id, "conversations": []}

