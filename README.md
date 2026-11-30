# Honey Pot

A private, offline-first mental wellness companion with a bear mascot, honey drop XP, a fronting
tracker, introject notes, journal prompts, dopamine diversions, and an Oceans Symphony sync view.

Everything is stored locally with AsyncStorage. Nothing is uploaded unless you explicitly share it.

## Screens

| Route | What it does |
| --- | --- |
| `app/onboarding.tsx` | Welcome, bear selection and naming, focus areas |
| `app/(tabs)/index.tsx` | Dashboard: pot fill, streak, today's diversions, quick actions |
| `app/(tabs)/fronting.tsx` | Fronting tracker and introject note history |
| `app/(tabs)/journal.tsx` | Therapy-informed prompts, mood scale, entry history, helplines |
| `app/(tabs)/diversions.tsx` | 18 dopamine diversions across 5 categories |
| `app/(tabs)/settings.tsx` | Bear, focus areas, Symphony link, app locker, privacy, data reset |
| `app/quick-front.tsx` | Modal quick log for fronting and introject notes |
| `app/symphony.tsx` | Day movements (wings) and shareable summary / JSON for Oceans Symphony |

## Fronting tracker and introject notes

The fronting tracker captures what you were performing, what it cost (1-10), how much battery was left
(1-10), and what was actually true underneath. The introject note captures the inner voice, how true it
feels, and the reply you want to give back.

Both are stored in `constants/types.ts` shaped records and are folded into the Symphony arcs by
`lib/symphony.ts`. Set your Symphony id in Settings and every entry carries it when you share the day
summary or JSON from the Symphony screen.

## Building for Android and iOS

Install the EAS CLI and log in once:

```bash
npm install -g eas-cli
eas login
eas build:configure
```

Then build:

```bash
npm run apk            # Android APK, internal distribution (preview profile)
npm run ios            # iOS build, internal distribution (preview profile)
```

Production store builds:

```bash
npm run production:android   # Android App Bundle for Play
npm run production:ios       # iOS archive for App Store Connect
npm run submit                # submit the iOS build to App Store Connect
```

`eas.json` already defines the `preview` profile with `buildType: apk` for Android, so `npm run apk`
produces a directly installable `.apk` for testing on a phone.

Identifiers used: Android package `com.honeypot.app`, iOS bundle id `com.honeypot.app`. Change them in
`app.json` before you ship if you need different ones.

## Local checks

```bash
npm run typecheck
npx expo export --platform android
npx expo export --platform ios
```

## Safety note

Honey Pot is educational and reflective. It is not therapy and not a substitute for professional care.
Crisis lines are surfaced in the Journal and Settings screens.
