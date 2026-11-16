# Study Tracker React Native Mobile App

A mobile app for tracking study sessions across subjects, with weekly goals and progress bars.
Built with Expo SDK 53, Expo Router and TypeScript.

## Features (planned)
- Subjects with a name, a weekly goal in hours and a color.
- Study sessions linked to a subject, with duration in minutes and optional notes.
- Weekly progress per subject (Monday to Sunday) shown as hours, percentage and a progress bar.
- Deleting a subject also deletes its sessions.
- Works in portrait and landscape. Light theme only.

## Requirements
- Node.js (LTS)
- Android Studio with an Android emulator (or a physical Android device)

## Running the app
Expo Go will **not** work for this project. Use a development build:

```bash
npm install
npx expo prebuild
npx expo run:android
npx expo start --dev-client
```

Run `npx expo prebuild` and `npx expo run:android` again after changing native config in `app.json`.

## Quality checks

```bash
npx expo lint
npx tsc --noEmit
```

## Data storage
Data is kept **in memory only** (`utils/storage.ts`). Everything disappears when the app is reloaded or restarted. This is expected behavior, not a bug.

## Environment variables
None are needed. See `.env.example`.
