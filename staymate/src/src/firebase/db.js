/**
 * StayMate - Firebase Firestore Database Layer
 * CRUD for PGs, Bookings, Users, Reviews
 * Includes Owner-specific operations
 */

import {
  collection, doc, getDocs, getDoc, addDoc,
  updateDoc, deleteDoc, query, where, orderBy,
  serverTimestamp, onSnapshot,
} from "firebase/firestore";
import { db } from "./config";

export const COLLECTIONS = {
  PGS: "pgs",
  BOOKINGS: "bookings",
  USERS: "users",
  REVIEWS: "reviews",
};

// ─── PG Operations ────────────────────────────────────────────────────────────

export const getAllPGs = async () => {
  try {
    const snap = await getDocs(collection(db, COLLECTIONS.PGS));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) { console.error(err); return []; }
};

export const getPGById = async (id) => {
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.PGS, id));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch (err) { console.error(err); return null; }
};

/** Get all PGs owned by a specific owner */
export const getOwnerPGs = async (ownerId) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.PGS),
      where("ownerId", "==", ownerId),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) { console.error(err); return []; }
};

/** Real-time listener for owner's PGs */
export const listenToOwnerPGs = (ownerId, callback) => {
  const q = query(
    collection(db, COLLECTIONS.PGS),
    where("ownerId", "==", ownerId),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
};

/** Add a new PG listing */
export const addPG = async (pgData) => {
  try {
    const ref = await addDoc(collection(db, COLLECTIONS.PGS), {
      ...pgData,
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (err) { console.error(err); throw err; }
};

/** Update an existing PG listing */
export const updatePG = async (pgId, pgData) => {
  try {
    await updateDoc(doc(db, COLLECTIONS.PGS, pgId), {
      ...pgData,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (err) { console.error(err); throw err; }
};

/** Delete a PG listing */
export const deletePG = async (pgId) => {
  try {
    await deleteDoc(doc(db, COLLECTIONS.PGS, pgId));
    return true;
  } catch (err) { console.error(err); throw err; }
};

// ─── Booking Operations ───────────────────────────────────────────────────────

export const createBooking = async (bookingData) => {
  try {
    const ref = await addDoc(collection(db, COLLECTIONS.BOOKINGS), {
      ...bookingData,
      status: "Pending",
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (err) { console.error(err); throw err; }
};

export const getUserBookings = async (userId) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.BOOKINGS),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) { console.error(err); return []; }
};

/** Get all bookings for a specific owner's PGs */
export const getOwnerBookings = async (ownerId) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.BOOKINGS),
      where("ownerId", "==", ownerId),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) { console.error(err); return []; }
};

/** Real-time listener for owner's bookings */
export const listenToOwnerBookings = (ownerId, callback) => {
  const q = query(
    collection(db, COLLECTIONS.BOOKINGS),
    where("ownerId", "==", ownerId),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
};

export const listenToUserBookings = (userId, callback) => {
  const q = query(
    collection(db, COLLECTIONS.BOOKINGS),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
};

export const cancelBooking = async (bookingId) => {
  try {
    await updateDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId), {
      status: "Cancelled",
      cancelledAt: serverTimestamp(),
    });
    return true;
  } catch (err) { console.error(err); throw err; }
};

/** Owner approves or rejects a booking */
export const updateBookingStatus = async (bookingId, status) => {
  try {
    await updateDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId), {
      status,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (err) { console.error(err); throw err; }
};

// ─── User Profile ─────────────────────────────────────────────────────────────

export const getUserProfile = async (userId) => {
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.USERS, userId));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch (err) { console.error(err); return null; }
};

// ─── Reviews ──────────────────────────────────────────────────────────────────

export const getPGReviews = async (pgId) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.REVIEWS),
      where("pgId", "==", pgId),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) { console.error(err); return []; }
};

export const addReview = async (reviewData) => {
  try {
    const ref = await addDoc(collection(db, COLLECTIONS.REVIEWS), {
      ...reviewData,
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (err) { console.error(err); throw err; }
};
