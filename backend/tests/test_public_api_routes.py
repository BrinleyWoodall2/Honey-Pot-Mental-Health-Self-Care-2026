"""Public API and retired-route regression tests for Honey Pot backend."""

import os

import pytest
import requests
from dotenv import load_dotenv


load_dotenv('/app/frontend/.env')
BASE_URL = (os.environ.get('EXPO_BACKEND_URL') or os.environ.get('EXPO_PUBLIC_BACKEND_URL') or '').rstrip('/')


@pytest.fixture(scope='session')
def api_client():
    """Shared HTTP client for backend route checks."""
    if not BASE_URL:
        pytest.skip('Backend base URL env not set in frontend/.env')
    session = requests.Session()
    session.headers.update({'Content-Type': 'application/json'})
    return session


class TestPublicContentRoutes:
    """Public content and health routes."""

    def test_api_root_has_chatbot_false(self, api_client):
        response = api_client.get(f'{BASE_URL}/api/')
        assert response.status_code == 200
        payload = response.json()
        assert payload.get('chatbot') is False
        assert payload.get('storage') == 'device-only'

    def test_exercises_list_is_available(self, api_client):
        response = api_client.get(f'{BASE_URL}/api/exercises')
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert any(item.get('id') == 'breathing-478' for item in data)

    def test_exercise_detail_valid_id(self, api_client):
        response = api_client.get(f'{BASE_URL}/api/exercises/breathing-478')
        assert response.status_code == 200
        item = response.json()
        assert item.get('id') == 'breathing-478'
        assert item.get('duration_sec') == 114

    def test_exercise_detail_invalid_id_404(self, api_client):
        response = api_client.get(f'{BASE_URL}/api/exercises/not-a-real-exercise')
        assert response.status_code == 404
        payload = response.json()
        assert payload.get('detail') == 'Exercise not found'


class TestRetiredAndRemovedRoutes:
    """Removed chat APIs and retired wellness endpoints."""

    @pytest.mark.parametrize(
        'method,path,payload',
        [
            ('get', '/api/chat', None),
            ('post', '/api/chat', {'message': 'hello'}),
            ('get', '/api/chat/stream', None),
            ('get', '/api/chat/history', None),
        ],
    )
    def test_chat_routes_return_404(self, api_client, method, path, payload):
        response = getattr(api_client, method)(f'{BASE_URL}{path}', json=payload)
        assert response.status_code == 404

    @pytest.mark.parametrize(
        'method,path,payload',
        [
            ('get', '/api/moods', None),
            ('post', '/api/moods', {'score': 5}),
            ('get', '/api/moods/streak', None),
            ('get', '/api/journal', None),
            ('post', '/api/journal', {'title': 'TEST_entry'}),
            ('delete', '/api/journal/TEST_id', None),
        ],
    )
    def test_legacy_wellness_routes_return_410(self, api_client, method, path, payload):
        response = getattr(api_client, method)(f'{BASE_URL}{path}', json=payload)
        assert response.status_code == 410
        payload = response.json()
        assert 'retired' in payload.get('detail', '').lower()
