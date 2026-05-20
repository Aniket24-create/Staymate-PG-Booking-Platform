/**
 * StayMate - Database Seeder
 * Run this ONCE to populate Firestore with initial PG data.
 * Call seedDatabase() from browser console or a one-time button.
 */

import { collection, addDoc, getDocs, serverTimestamp } from "firebase/firestore";
import { db } from "./config";
import { pgListings, reviews } from "../data/pgData";

export const seedDatabase = async () => {
  try {
    // Check if already seeded
    const existing = await getDocs(collection(db, "pgs"));
    if (!existing.empty) {
      console.log("✅ Database already seeded. Skipping.");
      return { success: true, message: "Already seeded" };
    }

    console.log("🌱 Seeding PG listings...");
    const pgIds = [];

    for (const pg of pgListings) {
      const { id: localId, ...pgData } = pg;
      const ref = await addDoc(collection(db, "pgs"), {
        ...pgData,
        localId,
        createdAt: serverTimestamp(),
      });
      pgIds.push({ localId, firestoreId: ref.id });
      console.log(`  ✓ Added: ${pg.name}`);
    }

    console.log("🌱 Seeding reviews...");
    for (const review of reviews) {
      const matchedPG = pgIds.find((p) => p.localId === review.pgId);
      await addDoc(collection(db, "reviews"), {
        ...review,
        pgId: matchedPG?.firestoreId || String(review.pgId),
        createdAt: serverTimestamp(),
      });
    }

    console.log("✅ Database seeded successfully!");
    return { success: true, pgIds };
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    return { success: false, error: err.message };
  }
};
