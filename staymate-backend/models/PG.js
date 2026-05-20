/**
 * PG / Hostel / Flat Listing Model
 * Created by owners. Viewed and booked by students.
 */

const mongoose = require("mongoose");

const pgSchema = new mongoose.Schema(
  {
    // ── Owner Reference ──────────────────────────────────────────────────────
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Owner ID is required"],
    },
    ownerName:  { type: String, default: "" },
    ownerEmail: { type: String, default: "" },
    ownerPhone: { type: String, default: "" },

    // ── Basic Info ───────────────────────────────────────────────────────────
    pgName: {
      type: String,
      required: [true, "PG name is required"],
      trim: true,
      maxlength: [100, "Name too long"],
    },
    type: {
      type: String,
      enum: ["PG", "Hostel", "Flat"],
      default: "PG",
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      maxlength: [1000, "Description too long"],
    },

    // ── Location ─────────────────────────────────────────────────────────────
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },

    // ── Pricing & Availability ───────────────────────────────────────────────
    rent: {
      type: Number,
      required: [true, "Rent is required"],
      min: [500, "Rent must be at least ₹500"],
    },
    availableBeds: {
      type: Number,
      required: [true, "Available beds count is required"],
      min: [0, "Cannot be negative"],
    },

    // ── Room Details ─────────────────────────────────────────────────────────
    roomType: {
      type: String,
      enum: ["Single", "Double", "Triple"],
      default: "Single",
    },
    genderPreference: {
      type: String,
      enum: ["Male", "Female", "Any"],
      default: "Any",
    },
    contactNumber: {
      type: String,
      required: [true, "Contact number is required"],
    },

    // ── Facilities ───────────────────────────────────────────────────────────
    facilities: {
      wifi:     { type: Boolean, default: false },
      ac:       { type: Boolean, default: false },
      food:     { type: Boolean, default: false },
      laundry:  { type: Boolean, default: false },
      parking:  { type: Boolean, default: false },
      security: { type: Boolean, default: false },
    },

    // ── Images ───────────────────────────────────────────────────────────────
    images: [{ type: String }],   // Cloudinary URLs

    // ── Ratings ──────────────────────────────────────────────────────────────
    rating:  { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    popular: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Text index for search
pgSchema.index({ pgName: "text", location: "text", city: "text", description: "text" });

module.exports = mongoose.model("PG", pgSchema);
