from fastapi import APIRouter, Depends

from app.middleware.auth import get_current_user
from app.schemas.models import FeedbackGenerateRequest

router = APIRouter(prefix="/api/feedback", tags=["feedback"])


@router.post("/generate")
async def generate_feedback(
    payload: FeedbackGenerateRequest,
    user: dict = Depends(get_current_user),
):
    """Generate coaching feedback for a session."""
    # Placeholder — implemented in Phase E.
    return {"session_id": payload.session_id, "status": "pending"}


@router.get("/{session_id}")
async def get_feedback(
    session_id: str,
    user: dict = Depends(get_current_user),
):
    """Get feedback for a session (ownership validated)."""
    # Placeholder — implemented in Phase C/E.
    return {"session_id": session_id, "feedback": None}

