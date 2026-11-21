# Study Tracker React Native Mobile App

A mobile app for tracking study sessions across subjects, with weekly goals and progress bars.
Built with Expo SDK 53, Expo Router and TypeScript.
Light theme only. Works in portrait and landscape (`"orientation": "default"` in `app.json`).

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
Expo Go will **not** work for this project. Use a development build.

First time (the emulator must be running):

```bash
npm install
npx expo prebuild
npx expo run:android
```

Next times (the app is already installed on the emulator):

```bash
npx expo start --dev-client
```

Run `npx expo prebuild` and `npx expo run:android` again after changing native config in `app.json` (for example `userInterfaceStyle`) or after adding a native module.

## Release build
The same build that is used for checking the project:

```bash
npm ci
npx expo prebuild --platform android --clean
cd android
./gradlew assembleRelease
```

The APK is created at `android/app/build/outputs/apk/release/app-release.apk`.

On Windows, keep the project path short (for example `C:\dev\...`). Long paths make the native build of `react-native-reanimated` fail.

## Quality checks

```bash
npx expo lint
npx tsc --noEmit
```

Both commands must finish without errors.

## Project structure

```
app/            Expo Router screens (index redirect, root layout, (tabs): subjects and sessions)
components/     Reusable UI: SubjectCard, SessionCard, AddSubjectModal, AddSessionModal and shared form pieces
constants/      Colors and layout values (spacing, font sizes)
hooks/          Data loading hook (reloads on every screen focus)
services/       Load, add and delete logic for subjects and sessions
types/          Subject and StudySession TypeScript interfaces
utils/          storage.ts (provided by the course, unchanged), validation, dates, progress calculation
```

## Data storage
Data is kept **in memory only** (`utils/storage.ts`, provided by the course). Everything disappears when the app is reloaded or restarted. This is expected behavior, not a bug.

## Environment variables
None are needed. See `.env.example`.
