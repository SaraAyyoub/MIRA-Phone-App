# MIRA phone app

The phone app of MIRA, a physiotherapy robot. Patients see their exercises, start a session on the robot and view their scores. Therapists manage patients, exercises and notes.

The app is written in TypeScript with Expo (React Native). It runs on Android, iPhone and in a web browser.

## What you need

- [Node.js](https://nodejs.org) (LTS version). The app was tested with Node.js 22.18.
- [Git](https://git-scm.com/downloads)
- For a phone: the free **Expo Go** app from the Play Store or App Store

## 1. Download

```
git clone https://github.com/SaraAyyoub/MIRA-Phone-App.git
cd MIRA-Phone-App
```

## 2. Add the connection values

Copy the template.

Windows:

```
copy .env.example .env
```

Mac or Linux:

```
cp .env.example .env
```

Open `.env` in a text editor and fill in the two supplied values at the end of the file:

```
EXPO_PUBLIC_SUPABASE_URL=...
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
```

## 3. Install

```
npm ci
```

## 4. Run

In a web browser:

```
npx expo start --web
```

The app opens at http://localhost:8081.

On a phone, with the phone and computer on the same Wi-Fi:

```
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iPhone).

Press `Ctrl+C` to stop the app.
