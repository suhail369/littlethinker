import type { FirebaseOptions } from 'firebase/app';

/**
 * Firebase web config comes from .env (see .env.example).
 * These values identify the Firebase project; they are not secrets.
 * Access is protected by Google sign-in plus the Firestore security rules in firestore.rules.
 */
const env = import.meta.env;
export const firebaseConfig: FirebaseOptions | null =
  env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_PROJECT_ID && env.VITE_FIREBASE_APP_ID
    ? {
        apiKey: env.VITE_FIREBASE_API_KEY,
        authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || `${env.VITE_FIREBASE_PROJECT_ID}.firebaseapp.com`,
        projectId: env.VITE_FIREBASE_PROJECT_ID,
        appId: env.VITE_FIREBASE_APP_ID,
      }
    : null;

export const cloudConfigured = firebaseConfig !== null;
