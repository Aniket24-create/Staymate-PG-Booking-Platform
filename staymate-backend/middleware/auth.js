/**
 * JWT Authentication Middleware
 * Protects routes by verifying Bearer tokens.
 * Also provides role-based access control.
 */

const jwt  = require("jsonwebtoken");
const User = require("../models/User");

// ── Verify JWT token ──────────────────────────────────────────────────────────
const protect = async (req, res, next) => {
  let token;

  // Check Authorization header for Bearer token
  if (req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized. No token provided.",
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request (exclude password)
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ success: false, message: "User not found." });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Token invalid or expired. Please login again.",
    });
  }
};

// ── Role-based access control ─────────────────────────────────────────────────
// Usage: authorize("owner") or authorize("student", "owner")
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Role '${req.user.role}' is not allowed.`,
      });
    }
    next();
  };
};

module.exports = { protect, authorize };
