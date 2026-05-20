/**
 * Booking Routes
 * POST /api/bookings/create        — student creates booking
 * GET  /api/bookings/my            — student's own bookings
 * GET  /api/bookings/owner         — owner sees bookings for their PGs
 * GET  /api/bookings/:id           — single booking detail
 * PUT  /api/bookings/cancel/:id    — student cancels booking
 * PUT  /api/bookings/status/:id    — owner updates booking status
 */

const express = require("express");
const router  = express.Router();
const { protect, authorize } = require("../middleware/auth");

const {
  createBooking,
  getMyBookings,
  getOwnerBookings,
  getBookingById,
  cancelBooking,
  updateBookingStatus,
} = require("../controllers/bookingController");

router.post("/create",        protect, authorize("student"), createBooking);
router.get ("/my",            protect, authorize("student"), getMyBookings);
router.get ("/owner",         protect, authorize("owner"),   getOwnerBookings);
router.get ("/:id",           protect,                       getBookingById);
router.put ("/cancel/:id",    protect, authorize("student"), cancelBooking);
router.put ("/status/:id",    protect, authorize("owner"),   updateBookingStatus);

module.exports = router;
