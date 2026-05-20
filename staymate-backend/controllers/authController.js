/**
 * Auth Controller
 * Handles user registration and login.
 */

const User          = require("../models/User");
const generateToken = require("../utils/generateToken");

// ── Helper: send token response ───────────────────────────────────────────────
const sendTokenResponse = (user, statusCode, res) => {
  const token = generateToken(user._id);

  res.status(statusCode).json({
    success: true,
    token,
    user: {
      _id:   user._id,
      name:  user.name,
      email: user.email,
      role:  user.role,
      phone: user.phone,
    },
  });
};

// ── @route   POST /api/auth/register ─────────────────────────────────────────
// ── @access  Public
const register = async (req, res) => {
  const { name, email, password, role, phone } = req.body;

  // Validate required fields
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: "Name, email and password are required." });
  }

  // Check if email already exists
  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(400).json({ success: false, message: "Email already registered." });
  }

  // Create user (password hashed in model pre-save hook)
  const user = await User.create({
    name,
    email,
    password,
    role:  role  || "student",
    phone: phone || "",
  });

  sendTokenResponse(user, 201, res);
};

// ── @route   POST /api/auth/login ─────────────────────────────────────────────
// ── @access  Public
const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required." });
  }

  // Find user and include password for comparison
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return res.status(401).json({ success: false, message: "Invalid email or password." });
  }

  // Compare password
  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: "Invalid email or password." });
  }

  sendTokenResponse(user, 200, res);
};

// ── @route   GET /api/auth/me ─────────────────────────────────────────────────
// ── @access  Private
const getMe = async (req, res) => {
  const user = await User.findById(req.user._id);
  res.status(200).json({ success: true, user });
};

// ── @route   PUT /api/auth/update-profile ────────────────────────────────────
// ── @access  Private
const updateProfile = async (req, res) => {
  const { name, phone } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { name, phone },
    { new: true, runValidators: true }
  );

  res.status(200).json({ success: true, user });
};

module.exports = { register, login, getMe, updateProfile };
