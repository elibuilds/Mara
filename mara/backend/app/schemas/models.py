from typing import Optional

from pydantic import BaseModel


class TranscriptRequest(BaseModel):
    session_id: str
    audio_b64: Optional[str] = None
    mime_type: str = "audio/webm"


class FeedbackGenerateRequest(BaseModel):
    session_id: str


class SessionOwnership(BaseModel):
    session_id: str
    user_id: str

