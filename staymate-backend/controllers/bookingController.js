/**
 * Booking Controller
 * Students create bookings; owners manage them.
 */

const Booking = require("../models/Booking");
const PG      = require("../models/PG");

// ── @route   POST /api/bookings/create ───────────────────────────────────────
// ── @access  Private (student)
const createBooking = async (req, res) => {
  const {
    pgId, roomType, checkIn, checkOut,
    guestName, guestEmail, guestPhone, guestGender,
    paymentMethod,
  } = req.body;

  // Fetch PG to get owner info and price
  const pg = await PG.findById(pgId);
  if (!pg) {
    return res.status(404).json({ success: false, message: "PG not found." });
  }

  // Check availability
  if (pg.availableBeds <= 0) {
    return res.status(400).json({ success: false, message: "No beds available in this PG." });
  }

  // Calculate total (rent + 2 months security deposit)
  const totalAmount = pg.rent * 3;

  const booking = await Booking.create({
    userId:        req.user._id,
    pgId,
    ownerId:       pg.ownerId,
    pgName:        pg.pgName,
    location:      pg.location,
    image:         pg.images?.[0] || "",
    roomType:      roomType || pg.roomType,
    price:         pg.rent,
    guestName:     guestName || req.user.name,
    guestEmail:    guestEmail || req.user.email,
    guestPhone:    guestPhone || "",
    guestGender:   guestGender || "",
    checkIn:       new Date(checkIn),
    checkOut:      new Date(checkOut),
    paymentMethod: paymentMethod || "UPI",
    totalAmount,
    status:        "Pending",
  });

  // Decrement available beds
  await PG.findByIdAndUpdate(pgId, { $inc: { availableBeds: -1 } });

  res.status(201).json({
    success: true,
    message: "Booking created successfully!",
    data: booking,
  });
};

// ── @route   GET /api/bookings/my ─────────────────────────────────────────────
// ── @access  Private (student — own bookings)
const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ userId: req.user._id })
    .populate("pgId", "pgName location images rent")
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: bookings.length, data: bookings });
};

// ── @route   GET /api/bookings/owner ─────────────────────────────────────────
// ── @access  Private (owner — bookings for their PGs)
const getOwnerBookings = async (req, res) => {
  const bookings = await Booking.find({ ownerId: req.user._id })
    .populate("userId", "name email phone")
    .populate("pgId", "pgName location")
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: bookings.length, data: bookings });
};

// ── @route   GET /api/bookings/:id ────────────────────────────────────────────
// ── @access  Private
const getBookingById = async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate("pgId", "pgName location images rent facilities")
    .populate("userId", "name email phone");

  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found." });
  }

  // Only the student or the owner can view this booking
  const isOwner   = booking.ownerId.toString() === req.user._id.toString();
  const isStudent = booking.userId.toString()  === req.user._id.toString();

  if (!isOwner && !isStudent) {
    return res.status(403).json({ success: false, message: "Not authorized." });
  }

  res.status(200).json({ success: true, data: booking });
};

// ── @route   PUT /api/bookings/cancel/:id ────────────────────────────────────
// ── @access  Private (student cancels own booking)
const cancelBooking = async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found." });
  }

  if (booking.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: "Not authorized to cancel this booking." });
  }

  if (booking.status === "Cancelled") {
    return res.status(400).json({ success: false, message: "Booking is already cancelled." });
  }

  booking.status = "Cancelled";
  await booking.save();

  // Restore available bed
  await PG.findByIdAndUpdate(booking.pgId, { $inc: { availableBeds: 1 } });

  res.status(200).json({ success: true, message: "Booking cancelled.", data: booking });
};

// ── @route   PUT /api/bookings/status/:id ────────────────────────────────────
// ── @access  Private (owner updates booking status)
const updateBookingStatus = async (req, res) => {
  const { status } = req.body;
  const allowed = ["Pending", "Confirmed", "Active", "Cancelled", "Completed"];

  if (!allowed.includes(status)) {
    return res.status(400).json({ success: false, message: "Invalid status value." });
  }

  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found." });
  }

  if (booking.ownerId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: "Not authorized." });
  }

  booking.status = status;
  await booking.save();

  res.status(200).json({ success: true, message: `Booking ${status.toLowerCase()}.`, data: booking });
};

module.exports = {
  createBooking,
  getMyBookings,
  getOwnerBookings,
  getBookingById,
  cancelBooking,
  updateBookingStatus,
};
