import time
from typing import Optional

import jwt
from fastapi import HTTPException, Security, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.config import get_settings

_settings = get_settings()
_ALGO = "HS256"

bearer_scheme = HTTPBearer(auto_error=False)


def decode_jwt(token: str) -> dict:
    """Decode and verify a Supabase-issued JWT using the app's JWT secret."""
    try:
        payload = jwt.decode(
            token,
            _settings.supabase_jwt_secret,
            algorithms=[_ALGO],
            audience="authenticated",
            options={"verify_aud": bool(_settings.supabase_jwt_secret)},
        )
    except jwt.ExpiredSignatureError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired"
        ) from exc
    except jwt.InvalidTokenError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token"
        ) from exc

    if "exp" in payload and payload["exp"] < time.time():
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired"
        )
    return payload


async def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Security(bearer_scheme),
) -> dict:
    """FastAPI dependency that resolves the current user from the JWT."""
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )
    token = credentials.credentials
    payload: dict = decode_jwt(token)
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Token missing subject"
        )
    return {"user_id": user_id, "email": payload.get("email"), "token": token}


def verify_token(token: str) -> dict:
    """Utility for WebSocket/contexts without FastAPI dependency injection."""
    return decode_jwt(token)

