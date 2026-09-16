from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
import json
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY", "")

app = FastAPI(title="Honey Pot API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class MoodCreate(BaseModel):
    mood: str  # emoji or key
    score: int  # 1-5
    note: Optional[str] = ""


class Mood(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    mood: str
    score: int
    note: str = ""
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class JournalCreate(BaseModel):
    title: str
    body: str
    tags: List[str] = []


class Journal(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    body: str
    tags: List[str] = []
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ChatMessageIn(BaseModel):
    text: str
    session_id: Optional[str] = "default"


class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    role: str  # 'user' | 'assistant'
    text: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Honey Pot API", "status": "ok"}


# Moods
@api_router.post("/moods", response_model=Mood)
async def create_mood(payload: MoodCreate):
    obj = Mood(**payload.dict())
    await db.moods.insert_one(obj.dict())
    return obj


@api_router.get("/moods", response_model=List[Mood])
async def list_moods():
    rows = await db.moods.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [Mood(**r) for r in rows]


@api_router.get("/moods/streak")
async def mood_streak():
    rows = await db.moods.find({}, {"_id": 0}).sort("created_at", -1).to_list(365)
    # count consecutive days including today
    from datetime import date, timedelta
    days = set()
    for r in rows:
        try:
            d = datetime.fromisoformat(r["created_at"]).date()
            days.add(d)
        except Exception:
            pass
    streak = 0
    today = datetime.now(timezone.utc).date()
    cursor = today
    while cursor in days:
        streak += 1
        cursor = cursor - timedelta(days=1)
    return {"streak": streak, "total": len(rows)}


# Journal
@api_router.post("/journal", response_model=Journal)
async def create_journal(payload: JournalCreate):
    obj = Journal(**payload.dict())
    await db.journal.insert_one(obj.dict())
    return obj


@api_router.get("/journal", response_model=List[Journal])
async def list_journal():
    rows = await db.journal.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [Journal(**r) for r in rows]


@api_router.delete("/journal/{entry_id}")
async def delete_journal(entry_id: str):
    res = await db.journal.delete_one({"id": entry_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}


# Exercises (static content)
EXERCISES = [
    {
        "id": "breathing-478",
        "title": "4-7-8 Breathing",
        "duration_sec": 120,
        "category": "Breathing",
        "description": "Inhale 4s, hold 7s, exhale 8s. Calms your nervous system.",
        "steps": [
            {"label": "Inhale", "seconds": 4},
            {"label": "Hold", "seconds": 7},
            {"label": "Exhale", "seconds": 8},
        ],
        "color": "#FDBA74",
    },
    {
        "id": "box-breathing",
        "title": "Box Breathing",
        "duration_sec": 120,
        "category": "Breathing",
        "description": "Inhale 4, hold 4, exhale 4, hold 4. A steady square.",
        "steps": [
            {"label": "Inhale", "seconds": 4},
            {"label": "Hold", "seconds": 4},
            {"label": "Exhale", "seconds": 4},
            {"label": "Hold", "seconds": 4},
        ],
        "color": "#F59E0B",
    },
    {
        "id": "grounding-54321",
        "title": "5-4-3-2-1 Grounding",
        "duration_sec": 180,
        "category": "Grounding",
        "description": "Notice 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.",
        "steps": [
            {"label": "5 things you see", "seconds": 45},
            {"label": "4 things you feel", "seconds": 40},
            {"label": "3 things you hear", "seconds": 35},
            {"label": "2 things you smell", "seconds": 30},
            {"label": "1 thing you taste", "seconds": 30},
        ],
        "color": "#FCD34D",
    },
    {
        "id": "meditation-5",
        "title": "5-Minute Meditation",
        "duration_sec": 300,
        "category": "Meditation",
        "description": "A calm, guided pause. Soften your gaze and breathe naturally.",
        "steps": [
            {"label": "Settle in", "seconds": 60},
            {"label": "Follow the breath", "seconds": 180},
            {"label": "Return gently", "seconds": 60},
        ],
        "color": "#FED7AA",
    },
]


@api_router.get("/exercises")
async def list_exercises():
    return EXERCISES


@api_router.get("/exercises/{exercise_id}")
async def get_exercise(exercise_id: str):
    for e in EXERCISES:
        if e["id"] == exercise_id:
            return e
    raise HTTPException(status_code=404, detail="Not found")


# Chat (Claude Sonnet 5 via Emergent LLM key)
SYSTEM_PROMPT = (
    "You are Honey, a warm, empathetic AI companion inside the 'Honey Pot' mental wellness app. "
    "Your role is to listen, validate feelings, and gently guide the user with kind, grounded language. "
    "Rules: keep responses short (2-4 sentences), use warm but not saccharine tone, avoid clinical jargon, "
    "never diagnose, never prescribe medication. If the user mentions self-harm or crisis, "
    "compassionately encourage them to reach out to a local crisis line and a trusted person. "
    "Occasionally suggest one small thing they can do right now (a breath, a stretch, a note in the journal)."
)


@api_router.get("/chat/history")
async def chat_history(session_id: str = "default"):
    rows = await db.chat.find({"session_id": session_id}, {"_id": 0}).sort("created_at", 1).to_list(500)
    return [ChatMessage(**r) for r in rows]


@api_router.post("/chat")
async def chat_send(payload: ChatMessageIn):
    """Non-streaming chat endpoint (returns the full assistant message)."""
    from emergentintegrations.llm.chat import LlmChat, UserMessage

    session_id = payload.session_id or "default"

    # Persist user message
    user_msg = ChatMessage(session_id=session_id, role="user", text=payload.text)
    await db.chat.insert_one(user_msg.dict())

    # Build history for context
    history = await db.chat.find({"session_id": session_id}, {"_id": 0}).sort("created_at", 1).to_list(50)

    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=session_id,
            system_message=SYSTEM_PROMPT,
        ).with_model("anthropic", "claude-sonnet-5")

        # Send last user message
        response = await chat.send_message(UserMessage(text=payload.text))
        assistant_text = response if isinstance(response, str) else str(response)
    except Exception as e:
        logging.exception("LLM error")
        assistant_text = "I'm having a little trouble reaching my thoughts right now. Take a slow breath - I'll be here when you try again."

    assistant_msg = ChatMessage(session_id=session_id, role="assistant", text=assistant_text)
    await db.chat.insert_one(assistant_msg.dict())

    return {"user": user_msg.dict(), "assistant": assistant_msg.dict()}


@api_router.post("/chat/stream")
async def chat_stream(payload: ChatMessageIn):
    from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone

    session_id = payload.session_id or "default"
    user_msg = ChatMessage(session_id=session_id, role="user", text=payload.text)
    await db.chat.insert_one(user_msg.dict())

    async def event_gen():
        collected = []
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=session_id,
                system_message=SYSTEM_PROMPT,
            ).with_model("anthropic", "claude-sonnet-5")

            async for ev in chat.stream_message(UserMessage(text=payload.text)):
                if isinstance(ev, TextDelta):
                    collected.append(ev.content)
                    yield f"data: {json.dumps({'delta': ev.content})}\n\n"
                elif isinstance(ev, StreamDone):
                    break
        except Exception as e:
            logging.exception("LLM stream error")
            fallback = " I'm having trouble right now. Please try again in a moment."
            collected.append(fallback)
            yield f"data: {json.dumps({'delta': fallback})}\n\n"

        assistant_msg = ChatMessage(session_id=session_id, role="assistant", text="".join(collected))
        await db.chat.insert_one(assistant_msg.dict())
        yield f"data: {json.dumps({'done': True, 'id': assistant_msg.id})}\n\n"

    return StreamingResponse(
        event_gen(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
