import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Firebase config — values come from Vercel environment variables
// Set these in: Vercel Dashboard → Project → Settings → Environment Variables
const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY            || "AIzaSyDemo-Replace-With-Your-Key",
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN        || "staymate-demo.firebaseapp.com",
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID         || "staymate-demo",
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET     || "staymate-demo.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId:             import.meta.env.VITE_FIREBASE_APP_ID             || "1:123456789:web:abcdef123456",
};

const app = initializeApp(firebaseConfig);
export const db   = getFirestore(app);
export const auth = getAuth(app);
export default app;
