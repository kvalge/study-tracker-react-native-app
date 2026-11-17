# Study Tracker React Native Mobile App

A mobile app for tracking study sessions across subjects, with weekly goals and progress bars.
Built with Expo SDK 53, Expo Router and TypeScript. Light theme only. Works in portrait and landscape.

## Features
- **Subjects:** name, weekly goal in hours, and a color from a fixed palette. A floating + button opens the form.
- **Sessions:** linked to a subject, with duration in minutes, optional notes, and the date set to now. Newest first.
- **Weekly progress:** hours studied Monday 00:00 through Sunday, shown as "done / goal h", a percentage, and a progress bar in the subject's color. The bar width stays between 0% and 100%; the percentage text can go above 100% when the goal is exceeded.
- **Validation:** empty names and goals or durations that are not a number greater than 0 are rejected with an alert. A decimal comma is accepted (`1,5`). A weekly goal cannot be more than 168 hours, and a session cannot be longer than 1440 minutes.
- **Delete:** each card has a trash icon. Deleting a subject also deletes its sessions, after a confirmation alert.
- **Empty states:** the Subjects list explains how to add the first subject. The Sessions list is motivational. Logging a session is blocked until at least one subject exists.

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

Run `npx expo prebuild` and `npx expo run:android` again after changing native config in `app.json` (for example `userInterfaceStyle`) or after adding a native module.

## Quality checks

```bash
npx expo lint
npx tsc --noEmit
```

## Data storage
Data is kept **in memory only** (`utils/storage.ts`). Everything disappears when the app is reloaded or restarted. This is expected behavior, not a bug.

## Environment variables
None are needed. See `.env.example`.
