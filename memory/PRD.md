# Honey Pot — Product Requirements

## Vision
Honey Pot is a warm, playful mobile companion for mental wellbeing. A private "pot" where users check in on their mood, journal, run guided calm exercises, and chat with an empathetic AI companion named Honey (Claude Sonnet 5).

## MVP Scope (shipped)
- **Home dashboard**: greeting, daily-check-in streak badge, big mood-log CTA, last check-in, quick actions grid (Breathe / Journal / Talk to Honey / Mood history), gentle tip card.
- **Mood log (modal)**: 5-face picker (Awful → Great), optional note, saves to backend with success haptic.
- **Journal tab**: list of entries with date, title, snippet, tags, delete. FAB opens full-screen entry composer with title, body, tag chips (grateful/anxious/tired/hopeful/reflection).
- **Calm tab (Exercises)**: 2-column grid of 4 guided sessions (4-7-8 Breathing, Box Breathing, 5-4-3-2-1 Grounding, 5-Minute Meditation). Full-screen player with breathing ring, step label, live countdown, Begin/Stop/Again.
- **Honey chat tab**: empty state with 3 suggested starters, chat bubbles, typing indicator, KeyboardAvoidingView. Backed by Claude Sonnet 5 via Emergent LLM key.
- **Design**: warm honey/amber palette from `src/theme.ts`, tactile chunky cards, big rounded corners, generous spacing, haptics on key actions.

## Backend
FastAPI + MongoDB.

Endpoints (all prefixed `/api`):
- `GET /` — health
- `POST /moods` / `GET /moods` / `GET /moods/streak`
- `POST /journal` / `GET /journal` / `DELETE /journal/{id}`
- `GET /exercises` / `GET /exercises/{id}`
- `POST /chat` — empathetic reply (Claude Sonnet 5)
- `POST /chat/stream` — SSE streaming variant
- `GET /chat/history?session_id=default`

## Integrations
- **Claude Sonnet 5** via emergentintegrations universal key (`EMERGENT_LLM_KEY`). Custom Honey system prompt: warm, non-clinical, 2-4 sentences, encourages small grounding actions, crisis-referral safety rail.

## Non-goals (MVP)
- No auth / accounts (single local profile).
- No cloud backup or Google Drive sync.
- No bear companions / XP / shop (see backlog).

## Backlog (from user's expanded spec)
1. Bear companions (Sage / Rocky / Bolt) with per-bear tone.
2. Focus areas (Anxiety / Depression / PTSD / Sleep / ADHD / Perfectionism / …) chosen in onboarding.
3. Mood-driven prompts: mood 1-7 scale, prompts adapt by (mood × focus areas).
4. Therapy style modes: pick your own (CBT/DBT/ACT/Mindfulness/Somatic/Self-Compassion), "HoneyPot chooses", or Adaptive.
5. XP + Honey Drops + streaks + achievements + shop.
6. "Mood before / mood after" journaling tracker with delta insight.
7. Worry-skipping activity.
8. Weekly mood chart with descriptive insights.
9. Backup & Sync: local auto-save, encrypted JSON export, optional Google Drive `appDataFolder` sync, weekly auto-backup, one-tap restore.
10. Wellness Report export (PDF/CSV/JSON).
11. Onboarding wizard: bear pick → focus areas → therapy mode.

## Deployment
User will use the Emergent **Publish** button (top-right) to deploy and generate the APK. GitHub sync is done via the **Save to GitHub** button in the top-right corner.
