/**
 * StayMate - Firebase Authentication Layer
 * Sign up, Login, Logout, Google Sign-in, Password Reset
 * Supports role: "student" | "owner"
 */

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./config";

const googleProvider = new GoogleAuthProvider();

// ─── Sign Up (with role) ──────────────────────────────────────────────────────
export const signUp = async ({ name, email, password, phone, role = "student" }) => {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: name });

  // Save profile + role to Firestore
  await setDoc(doc(db, "users", cred.user.uid), {
    uid: cred.user.uid,
    name,
    email,
    phone: phone || "",
    role,                      // "student" or "owner"
    createdAt: serverTimestamp(),
  });

  return cred.user;
};

// ─── Login ────────────────────────────────────────────────────────────────────
export const login = async ({ email, password }) => {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
};

// ─── Google Sign-In ───────────────────────────────────────────────────────────
export const loginWithGoogle = async (role = "student") => {
  const cred = await signInWithPopup(auth, googleProvider);
  const user = cred.user;

  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      phone: user.phoneNumber || "",
      role,
      createdAt: serverTimestamp(),
    });
  }

  return user;
};

// ─── Get User Role from Firestore ─────────────────────────────────────────────
export const getUserRole = async (uid) => {
  try {
    const snap = await getDoc(doc(db, "users", uid));
    return snap.exists() ? snap.data().role : "student";
  } catch {
    return "student";
  }
};

// ─── Logout ───────────────────────────────────────────────────────────────────
export const logout = () => signOut(auth);

// ─── Password Reset ───────────────────────────────────────────────────────────
export const resetPassword = (email) => sendPasswordResetEmail(auth, email);

// ─── Auth State Listener ──────────────────────────────────────────────────────
export const onAuthChange = (callback) => onAuthStateChanged(auth, callback);
