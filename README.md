# Cross-Platform Google Auth App

This repository demonstrates a React Native application (with React Native for Web) that:

- Runs on **iOS**, **Android**, and **Web (browser)**
- Allows users to sign in with **Google OAuth 2.0**
- Restricts access to users belonging to a specific domain (`@hbplus.fit` in this example)
- Shows a protected dashboard and handles authentication state

## Features

- Google sign‑in button
- Domain validation logic
- Protected routes (stack navigator)
- Logout and loading states
- Basic role handling (admin/user)
- Firebase integration for auth and optional Firestore storage

## Tech Stack

- React Native / Expo
- React Navigation
- Firebase (auth & optional Firestore)
- expo-auth-session for cross‑platform Google login

## Folder Structure

```
Project/
├── app.json
├── package.json
├── README.md
├── App.js
├── firebaseConfig.js
├── src/
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── contexts/
│   │   └── AuthContext.js
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   └── Dashboard.js
│   └── components/
│       └── LoadingOverlay.js
```

## Getting Started

1. **Install dependencies**
   ```bash
   cd Project
   npm install
   # or yarn
   ```

2. **Configure Google / Firebase**
   - Create a Firebase project and enable **Google** authentication.
   - Add **iOS**, **Android** and **Web** apps; copy configuration values into `app.json` and `firebaseConfig.js`.
   - Create OAuth client IDs for each platform and paste them into `AuthContext.js` (`expoClientId`, `iosClientId`, `androidClientId`, `webClientId`).
   - For Expo web, make sure you whitelist `http://localhost:19006` (or your dev URL) in the OAuth consent screen.

3. **Run the app**
   - **Web:** `npm run web` → opens browser
   - **Android:** `npm run android` (requires emulator or device)
   - **iOS:** `npm run ios` (macOS with Xcode)

4. **Usage**
   - Click **Login with Google**
   - Only `@hbplus.fit` addresses will succeed; others see an error message.
   - After login you can access the Dashboard; use the logout button to sign out.

## Authentication Flow

1. User taps **Login with Google** on the Login screen.
2. `expo-auth-session` opens the Google OAuth screen (native or web).
3. On success, the Google ID token is exchanged for a Firebase credential.
4. Firebase returns the authenticated user; the app verifies the email domain.
5. If the domain is allowed, the user is stored in context and their profile is upserted into the Firestore `users` collection.
6. The navigator switches from the Login stack to the protected **Dashboard** screen.

## Domain Restriction Logic

- Allowed domain is configured as `ALLOWED_DOMAIN` in `AuthContext.js` (default: `hbplus.fit`).
- After Firebase sign-in, the user’s email is checked with:
  - `email.endsWith(\`@\${ALLOWED_DOMAIN}\`)`
- If the email does **not** match:
  - Firebase signs the user out.
  - The app shows: **“Access restricted. Please login using your official domain email.”**
- If the email **does** match:
  - The user is granted access and navigated to the Dashboard.
  - An `admin` or `user` role is assigned based on the `ADMIN_EMAILS` list.

## Customization

- Change allowed domain in `AuthContext.js` (constant `ALLOWED_DOMAIN`).
- Add admin emails to `ADMIN_EMAILS` list for role-based access.
- User metadata (email, name, photo, role, last login time) is persisted to Firestore in `AuthContext` under `users/{uid}`.

## Security Notes

- Protected routes prevent manual URL access when not authenticated.
- Token handling is delegated to Firebase; user state is stored in context.

---

Enjoy building your cross‑platform secure app! Feel free to extend or refactor as needed.