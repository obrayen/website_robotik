# RoboticsDocs - React + Firebase (Demo)

This is a demo React (Vite) project scaffold for a Robotics Projects Documentation website.

Features:
- Login/Register with admin verification code (demo uses localStorage + optional Firestore writes)
- Roles: admin / user
- Admin can approve or delete pending projects
- Users can submit projects which go to pending state
- Uses Tailwind CSS for styling

## Important - Firebase setup
This repo contains `src/firebase.js` with placeholder config. Follow these steps:
1. Create a Firebase project at https://console.firebase.google.com/
2. Enable Email/Password authentication in Firebase Authentication.
3. Create a Firestore database (optional for demo) and Firebase Storage (optional).
4. Copy your Firebase SDK config and replace placeholders in `src/firebase.js`.

## Run locally
1. Install Node.js (>=18) and npm.
2. Extract ZIP and open terminal in project folder.
3. Run:
   ```
   npm install
   npx tailwindcss -i ./src/styles.css -o ./src/tailwind-output.css --watch
   npm run dev
   ```
   Or simply:
   ```
   npm install
   npm run dev
   ```
   (Tailwind CLI is configured as a dev dependency; Vite + PostCSS will process styles.)

## Admin verification code (demo)
Use `ADMIN-ROBOT-2025` during registration to create an admin account in this demo.

## Notes
- This is a frontend demo using localStorage to keep things simple. Replace demo storage/auth flows with real Firebase auth and Firestore queries for production.
- If you want, I can convert localStorage parts to real Firestore reads/writes and upload handling to Firebase Storage.
