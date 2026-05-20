/**
 * Booking Model
 * Created when a student books a PG.
 * Owner can see and update booking status.
 */

const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // ── References ───────────────────────────────────────────────────────────
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    pgId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PG",
      required: [true, "PG ID is required"],
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Owner ID is required"],
    },

    // ── Snapshot (so data persists even if PG is deleted) ────────────────────
    pgName:    { type: String, required: true },
    location:  { type: String, default: "" },
    image:     { type: String, default: "" },
    roomType:  { type: String, default: "Single" },
    price:     { type: Number, required: true },

    // ── Guest Details ────────────────────────────────────────────────────────
    guestName:   { type: String, required: true },
    guestEmail:  { type: String, required: true },
    guestPhone:  { type: String, default: "" },
    guestGender: { type: String, default: "" },

    // ── Dates ────────────────────────────────────────────────────────────────
    checkIn:     { type: Date, required: true },
    checkOut:    { type: Date, required: true },
    bookingDate: { type: Date, default: Date.now },

    // ── Payment ──────────────────────────────────────────────────────────────
    paymentMethod: {
      type: String,
      enum: ["UPI", "Card", "NetBanking", "Cash"],
      default: "UPI",
    },
    totalAmount: { type: Number, required: true },

    // ── Status ───────────────────────────────────────────────────────────────
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Active", "Cancelled", "Completed"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
