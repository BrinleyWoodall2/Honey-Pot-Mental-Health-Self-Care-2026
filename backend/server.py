"""Honey Pot public content service. Personal wellness data stays on-device.

Legacy MongoDB collections are deliberately left untouched; private-data routes
are retired instead of exposing shared, unauthenticated records.
"""
from pathlib import Path
from fastapi import APIRouter, FastAPI, HTTPException
from dotenv import load_dotenv
from gemini_prompts import router as gemini_router

load_dotenv(Path(__file__).parent / '.env')
app = FastAPI(title='Honey Pot — Local-first Self-care')
router = APIRouter(prefix='/api')
EXERCISES = [
    {'id': 'breathing-478', 'title': '4-7-8 Breathing', 'duration_sec': 114, 'category': 'Breathing', 'description': 'Six gentle rounds. Skip holds if uncomfortable.', 'repeat': True, 'steps': [{'label': 'Inhale', 'seconds': 4}, {'label': 'Hold gently', 'seconds': 7}, {'label': 'Exhale', 'seconds': 8}]},
    {'id': 'box-breathing', 'title': 'Box Breathing', 'duration_sec': 128, 'category': 'Breathing', 'description': 'A steady square. Breathe at your own pace.', 'repeat': True, 'steps': [{'label': 'Inhale', 'seconds': 4}, {'label': 'Hold gently', 'seconds': 4}, {'label': 'Exhale', 'seconds': 4}, {'label': 'Pause', 'seconds': 4}]},
    {'id': 'grounding-54321', 'title': '5-4-3-2-1 Grounding', 'duration_sec': 180, 'category': 'Grounding', 'description': 'Notice your surroundings. Adapt any sense as needed.', 'repeat': False, 'steps': [{'label': '5 things you see', 'seconds': 45}, {'label': '4 things you feel', 'seconds': 40}, {'label': '3 things you hear', 'seconds': 35}, {'label': '2 things you smell', 'seconds': 30}, {'label': '1 thing you taste', 'seconds': 30}]},
    {'id': 'meditation-5', 'title': '5-Minute Meditation', 'duration_sec': 300, 'category': 'Meditation', 'description': 'Breathe naturally with eyes open or closed.', 'repeat': False, 'steps': [{'label': 'Settle in', 'seconds': 60}, {'label': 'Follow the breath', 'seconds': 180}, {'label': 'Return gently', 'seconds': 60}]},
]


@router.get('/')
async def root():
    return {'status': 'ok', 'message': 'Honey Pot', 'storage': 'device-only', 'chatbot': False}


@router.get('/exercises')
async def list_exercises():
    return EXERCISES


@router.get('/exercises/{exercise_id}')
async def exercise(exercise_id: str):
    for item in EXERCISES:
        if item['id'] == exercise_id:
            return item
    raise HTTPException(404, 'Exercise not found')


@router.api_route('/moods', methods=['GET', 'POST'])
@router.get('/moods/streak')
@router.api_route('/journal', methods=['GET', 'POST'])
@router.delete('/journal/{entry_id}')
async def local_only(entry_id: str = ''):
    raise HTTPException(410, 'Wellness records are now stored only on your device. This shared endpoint is retired.')


router.include_router(gemini_router)
app.include_router(router)