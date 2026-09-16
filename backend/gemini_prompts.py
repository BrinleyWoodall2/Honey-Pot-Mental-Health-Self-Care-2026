"""Explicit, stateless Gemini journal prompts. Never accepts journal content."""
import asyncio
import json
import os
import time
import uuid
from collections import deque
from typing import Literal

from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, ConfigDict, Field, StrictBool, field_validator

load_dotenv()
router = APIRouter()
Focus = Literal[
    'Anxiety', 'PTSD / Trauma', 'OCD / Overthinking', 'Autism Support',
    'Emotional Regulation', 'Sleep / Nighttime', 'Perfectionism',
    'Depression / Low Mood', 'Stress / Burnout', 'Social Anxiety',
    'ADHD / Impulsivity', 'Loneliness', 'Negative Self-Talk',
    'Anger Management', 'Motivation / Procrastination', 'Plurality / System Support',
]
MODEL = os.environ.get('GEMINI_PROMPT_MODEL', 'gemini-3.5-flash')
recent_requests: deque[float] = deque(maxlen=12)
SYSTEM = (
    'Write one gentle journal question for an adult self-care app. '
    'Return only the question, in plain English, at most 60 words. '
    'The only input is self-reported mood (1 very low to 10 very good) and optional focus areas. '
    'Do not diagnose, assess risk, promise improvement, provide treatment, or mention scores. '
    'Do not imply a bear or app is a therapist. Avoid trauma recall, reassurance rituals, '
    'forced positivity, identity assumptions, instructions to close eyes or breath holds. '
    'For mood 1–3, offer an optional present-moment comfort/grounding reflection, not intensive analysis. '
    'Respect plurality without inventing identities or encouraging dissociation. '
    'For other moods, invite a small observation, kindness, value or achievable next step. '
    'Keep participation optional and language warm, grounded, and nonclinical.'
)


class PromptRequest(BaseModel):
    model_config = ConfigDict(extra='forbid')
    mood: int = Field(ge=1, le=10, strict=True)
    focus_areas: list[Focus] = Field(default_factory=list, max_length=16)
    consent: StrictBool

    @field_validator('consent')
    @classmethod
    def require_consent(cls, value: bool) -> bool:
        if not value:
            raise ValueError('Explicit consent is required for this request')
        return value


def event(data: dict) -> str:
    return f'data: {json.dumps(data)}\n\n'


@router.post('/journal-prompts')
async def journal_prompt(payload: PromptRequest):
    key = os.environ.get('EMERGENT_LLM_KEY')
    if not key:
        raise HTTPException(503, 'Gemini is not configured. Your offline prompts are still available.')
    now = time.monotonic()
    while recent_requests and now - recent_requests[0] >= 60:
        recent_requests.popleft()
    if len(recent_requests) >= 12:
        raise HTTPException(429, 'Gemini is busy. Please wait a minute or use your offline prompt.', headers={'Retry-After': '60'})
    recent_requests.append(now)

    async def generate():
        # No Mongo writes, persistent session, payload logging or stored history.
        from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone

        try:
            async with asyncio.timeout(35):
                client = LlmChat(api_key=key, session_id=f'prompt-{uuid.uuid4()}', system_message=SYSTEM).with_model('gemini', MODEL).with_params(max_tokens=2048)
                message = json.dumps({'mood': payload.mood, 'focus_areas': list(dict.fromkeys(payload.focus_areas))})
                parts = []
                async for chunk in client.stream_message(UserMessage(text=message)):
                    if isinstance(chunk, TextDelta):
                        parts.append(chunk.content)
                        if sum(map(len, parts)) > 1200:
                            yield event({'error': 'The suggestion was too long. Please use the offline prompt or try again.'})
                            return
                        yield event({'delta': chunk.content})
                    elif isinstance(chunk, StreamDone):
                        break
                text = ''.join(parts).strip()
                if not text or not text.rstrip('"').endswith('?') or len(text.split()) > 80:
                    yield event({'error': 'Gemini did not return a complete, short question. Your offline prompt is still available.'})
                    return
                yield event({'done': True, 'prompt': text, 'model': MODEL})
        except TimeoutError:
            yield event({'error': 'Gemini took too long. No prompt was applied; your writing is safe on your device.'})
        except Exception:
            # Do not expose provider exceptions or include mood/focus data in logs.
            yield event({'error': 'Gemini is unavailable right now. No prompt was applied. Please use your offline prompt.'})

    return StreamingResponse(generate(), media_type='text/event-stream', headers={'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no'})