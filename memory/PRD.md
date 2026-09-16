# Honey Pot — Local-first Self-care

## Current request
User supplied `HoneyPot- Mental Health & Self-Care.pdf`, JavaScript reference screens and forest/bear artwork, requested: **“Use all of code and take chat bot out.”** Confirmed full self-care scope: bear setup, focus areas, mood-delta journaling, coping activities, XP/Honey Drops, shop, settings and local backups; cloud sync stays off. Added local-first/native blueprint, 1–10 moods, system-nest author tags, unblend/nest notes and local JSON member imports.

User prefers React Native CLI without Expo. This workspace retains the existing **React Native / Expo Router** foundation; CLI migration was not performed and this was stated before implementation. Installed dependency versions are the source of truth (currently Expo 57). No hosted or local LLM is used; journal prompts are explicit local rules.

### Latest visual refinement (user follow-up)
User requested full supplied screen artwork, consistent readable type and icons, selected parchment journal image, retaining existing coded items for testing, and **black Zen / brown Sage / sandy Sun**, using singular PNG bears. Supplied new artwork: forest selected-bear screen, onboarding bear with honey pot, moonlit sleeping bear (nighttime by clock), wooden Bear Shop.
- Replaced cropped hero banners with full-screen user artwork.
- Extracted exact bear silhouettes from the supplied JPGs to transparent PNG layers in all four poses; recolored only fur, retained golden muzzle/ears and original outlines. Managed object storage hosts originals/derived assets; copies bundled offline.
- Added layered breathing/sway animation with reduced-motion support and a flattened-image loading fallback to avoid exposing the bear-removal background while PNGs load.
- Companions now **Zen, Sage, Sun**. Legacy Rocky/Bolt names/types map to Sage/Sun when local data loads or a backup is restored; no progress reset.
- Native controls retain all live functionality over parchment/wood art. Unified typography scale, 14px helper text, theme-colored Feather icons, textured buttons and lined journal input.
- Local-clock night mode: 8 pm–6 am; manual day/night switch overrides it. Onboarding uses the supplied introduction art.

## Implemented
- Supplied day/night forest bear art, warm parchment/forest theme, cabin/shop banners, bear greeting animation respecting reduced motion. Artwork stored in managed object storage then bundled locally for offline operation.
- Onboarding/edit preferences: Zen (black), Sage (brown), Sun (sandy); optional name; 16 focus areas including plurality; CBT, DBT, ACT, Mindfulness, Somatic, Self-Compassion or rule-selected prompts. Editing never resets progress.
- Clearing dashboard: day/night bear, three deterministic daily affirmations, check-in/reflection actions, XP pot, Honey Drops, streak and quick links.
- Local 1–10 mood check-ins; first daily mood check-in earns 20 XP regardless of mood; subsequent check-ins remain saveable without extra XP.
- Storybook journal: before mood → write → after mood → honest positive/unchanged/negative delta result. Titles, tags, searches, reading and confirmed deletion. 50 XP per uniquely saved journal. Debounced draft autosave and resume. Mood results never imply clinical proof or failure.
- Optional system-nest fields: author, imported member chips, three unblend notes, note for next person; latest nest note shown on clearing.
- Local crisis keyword reminder after saving (never blocks saving); persistent support route, US 988 / text HOME to 741741 / international resources. No monitoring or diagnosis claims.
- 20 coping diversions across five categories plus persistent custom tasks. 10 XP per task per local calendar day, repeat-safe.
- Four offline guided practices with real total durations, per-phase countdown, pause/resume/reset, completion reward, motion accessibility and comfort disclaimers.
- Worry skipping: optional temporary worry, stone size and animation; thought never persisted; daily completion reward.
- Lifetime XP, 1 Honey Drop per 100 XP, calendar-day streaks, six achievements. Gentle mode hides score/streak/milestone displays while keeping accrual.
- Functional Bear Shop: three cosmetic charms, confirmation before spending, balance checks, ownership, equip/unequip reflected on clearing. No real payments or gated care.
- Progress: seven-day mood averages and recent journal delta average, no clinical inference.
- Settings: night mode, actual gentle chime audio, large text, gentle mode, profile editor, prompt flavor, system nest, local daily reminder, secure native emergency contact, support and destructive reset confirmation.
- Explicit JSON v2 full backup with validation + replace confirmation; local JSON file picker and paste restore; native share/save and cross-platform copy. CSV wellness report. Exports clearly marked **unencrypted**; secure emergency contact is excluded. Reminder scheduling disabled upon restore until enabled manually.
- Local member JSON import (PluralKit-style `members` array or array of objects). Only IDs/names retained. Tokens and other properties discarded; no PluralKit API connection.
- Chat tab, quick action, API helpers, remote Claude integration and all chat API routes removed.

## Architecture
- Expo Router screens under `frontend/app`; reusable themed RN components in `src/components`.
- `src/store.tsx`: typed central context, serialized write queue, reward and streak logic.
- `src/storage.ts`: native SQLite durable state; AsyncStorage browser preview adapter. No wellness network requests. No authentication/accounts.
- `src/types.ts`, `src/content.ts`: typed data and bundled local content.
- `src/backup.ts`: allowlisted schemas, size limits, duplicate/invalid record rejection, native file sharing and parsing. Only explicit external actions are share/file picker, clipboard and opening support resources.
- `src/reminders.ts`: native local notifications, user-initiated permission, tagged cancellation. Browser reminder controls correctly unavailable.
- `expo-secure-store`: native emergency contact only; no token requested/stored.
- `backend/server.py`: health and public exercise catalog only. `/api/chat*` removed (404). Former `/api/moods*` and `/api/journal*` retired (410) to prevent shared unauthenticated sensitive reads/writes. Old MongoDB collections are **not deleted or silently migrated**. App does not query them.
- Source PDF preserved at `/app/reference/HoneyPot.pdf`; managed artwork provisioning and manifest in `/app/reference`. Existing private environment variables are unchanged and not included in frontend.

## Verification
- TypeScript compile and JS/Python lint pass.
- Phone-size browser smoke: onboarding → clearing → before 3 → journal → after 6 → saved +3 result passed. Bear cropping issue found and corrected; verified new screenshot shows full bear.
- Testing iteration 1: 13 backend assertions passed; partial frontend verified onboarding/mood reward privacy. Found title testID collision and inaccessible crisis dismiss. Title input renamed `journal-title-input`; crisis support changed to a dedicated in-screen view with fixed footer instead of problematic web Modal. Self-test verified dismiss within 390x844 and saved result retained.
- Latest screenshots: full-screen day brown Sage, clock-driven night screen, readable lined journal text, and full-image onboarding checked. Added loading fallback following a cold-load missing-sprite screenshot.
- Full remaining frontend tests pending. Native SQLite, notification permissions/delivery, secure storage and native sharing need physical-device verification; browser tests do not prove those flows.

## P0 — Active
- Complete broad functional verification; fix any findings.

## P1 — Device verification / additional hardening
- Physical iOS/Android verification of SQLite, notification delivery, native share/document picker, secure contact, sound and app lifecycle.
- Recovery/migration strategy for any historical server-stored records: explicit ownership and user action required; no shared cloud auto-download.
- Optional encrypted backup format and app-lock protection require separate implementation; current storage/export does not claim encryption.

## P2 — Not implemented / optional PDF wishlist
- Google Drive `appDataFolder` or Dropbox sync (off; no OAuth/provider configuration).
- PluralKit API/token connection (local member JSON works).
- Local LLM models, native CLI migration, multi-language translations.
- Clinical/adaptive therapy engine, multiple themes beyond day/night, retention policies, PDF reports, weekly automatic external backups, additional outfits/3D pot assets. PDF contains duplicate/incomplete versions and wishlist prose; these are not claimed complete.

## Privacy and safety
No chatbot, external AI inference, analytics, or silent app-level uploads. Native database is not an encrypted vault; device protection recommended. Android OS auto-backup disabled. File exports explicitly user-controlled and unencrypted. Honey Pot supports self-care, not professional treatment or emergency monitoring.