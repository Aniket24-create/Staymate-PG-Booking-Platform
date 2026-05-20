/**
 * StayMate Backend — Express Server
 * Entry point for the REST API.
 */

require("dotenv").config();
require("express-async-errors"); // Auto-catches async errors

const express      = require("express");
const cors         = require("cors");
const connectDB    = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

// ── Import Routes ─────────────────────────────────────────────────────────────
const authRoutes    = require("./routes/authRoutes");
const pgRoutes      = require("./routes/pgRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

// ── Connect to MongoDB Atlas ──────────────────────────────────────────────────
connectDB();

const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────

// CORS — allow requests from React frontend
app.use(cors({
  origin: [
    process.env.CLIENT_URL || "http://localhost:5173",
    "http://localhost:5174",  // Vite fallback port
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Parse JSON and URL-encoded bodies
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ── Health Check ──────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🏠 StayMate API is running",
    version: "1.0.0",
    endpoints: {
      auth:     "/api/auth",
      pgs:      "/api/pg",
      bookings: "/api/bookings",
    },
  });
});

// ── API Routes ────────────────────────────────────────────────────────────────
app.use("/api/auth",     authRoutes);
app.use("/api/pg",       pgRoutes);
app.use("/api/bookings", bookingRoutes);

// ── 404 Handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
});

// ── Global Error Handler (must be last) ──────────────────────────────────────
app.use(errorHandler);

// ── Start Server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 StayMate API running on http://localhost:${PORT}`);
  console.log(`📦 Environment: ${process.env.NODE_ENV || "development"}\n`);
});
