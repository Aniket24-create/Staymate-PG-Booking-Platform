/**
 * Auth Routes
 * POST /api/auth/register
 * POST /api/auth/login
 * GET  /api/auth/me
 * PUT  /api/auth/update-profile
 */

const express = require("express");
const router  = express.Router();
const { register, login, getMe, updateProfile } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

router.post("/register",        register);
router.post("/login",           login);
router.get ("/me",              protect, getMe);
router.put ("/update-profile",  protect, updateProfile);

module.exports = router;
