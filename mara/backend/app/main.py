from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import feedback, sessions, speech
from app.core.config import get_settings

settings = get_settings()

app = FastAPI(title="MARA Speech Coach API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(speech.router)
app.include_router(sessions.router)
app.include_router(feedback.router)


@app.get("/")
async def get_root():
    return {"message": "MARA Speech Coach API"}


@app.get("/health")
async def health_check():
    return {"status": "ok"}
