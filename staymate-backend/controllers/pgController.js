/**
 * PG Controller
 * Full CRUD for PG listings.
 * Owners manage their own listings; students can only read.
 */

const PG = require("../models/PG");

// ── @route   GET /api/pg ──────────────────────────────────────────────────────
// ── @access  Public — fetch all PGs with optional filters
const getAllPGs = async (req, res) => {
  const {
    city, gender, minRent, maxRent,
    wifi, ac, food, laundry,
    roomType, search, sort, page = 1, limit = 20,
  } = req.query;

  const filter = {};

  // Text search
  if (search) {
    filter.$text = { $search: search };
  }

  // Filters
  if (city)   filter.city = { $regex: city, $options: "i" };
  if (gender && gender !== "Any") filter.genderPreference = { $in: [gender, "Any"] };
  if (roomType) filter.roomType = roomType;

  // Rent range
  if (minRent || maxRent) {
    filter.rent = {};
    if (minRent) filter.rent.$gte = Number(minRent);
    if (maxRent) filter.rent.$lte = Number(maxRent);
  }

  // Facility filters
  if (wifi    === "true") filter["facilities.wifi"]    = true;
  if (ac      === "true") filter["facilities.ac"]      = true;
  if (food    === "true") filter["facilities.food"]    = true;
  if (laundry === "true") filter["facilities.laundry"] = true;

  // Sort
  let sortOption = { createdAt: -1 }; // default: newest first
  if (sort === "price-low")  sortOption = { rent: 1 };
  if (sort === "price-high") sortOption = { rent: -1 };
  if (sort === "rating")     sortOption = { rating: -1 };
  if (sort === "popular")    sortOption = { popular: -1, rating: -1 };

  // Pagination
  const skip  = (Number(page) - 1) * Number(limit);
  const total = await PG.countDocuments(filter);
  const pgs   = await PG.find(filter).sort(sortOption).skip(skip).limit(Number(limit));

  res.status(200).json({
    success: true,
    count: pgs.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    data: pgs,
  });
};

// ── @route   GET /api/pg/:id ──────────────────────────────────────────────────
// ── @access  Public
const getPGById = async (req, res) => {
  const pg = await PG.findById(req.params.id).populate("ownerId", "name email phone");

  if (!pg) {
    return res.status(404).json({ success: false, message: "PG not found." });
  }

  res.status(200).json({ success: true, data: pg });
};

// ── @route   GET /api/pg/owner/my-listings ────────────────────────────────────
// ── @access  Private (owner only)
const getOwnerPGs = async (req, res) => {
  const pgs = await PG.find({ ownerId: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: pgs.length, data: pgs });
};

// ── @route   POST /api/pg/add ─────────────────────────────────────────────────
// ── @access  Private (owner only)
const addPG = async (req, res) => {
  const {
    pgName, type, description, location, city,
    rent, availableBeds, roomType, genderPreference,
    contactNumber, facilities,
  } = req.body;

  // Handle uploaded images (from Cloudinary via Multer)
  const images = req.files ? req.files.map((f) => f.path) : [];

  // Also accept image URLs sent as JSON (for URL-based upload)
  const imageUrls = req.body.imageUrls
    ? (Array.isArray(req.body.imageUrls) ? req.body.imageUrls : [req.body.imageUrls])
    : [];

  const allImages = [...images, ...imageUrls].filter(Boolean);

  const pg = await PG.create({
    ownerId:          req.user._id,
    ownerName:        req.user.name,
    ownerEmail:       req.user.email,
    ownerPhone:       contactNumber,
    pgName,
    type:             type || "PG",
    description,
    location,
    city,
    rent:             Number(rent),
    availableBeds:    Number(availableBeds),
    roomType:         roomType || "Single",
    genderPreference: genderPreference || "Any",
    contactNumber,
    facilities:       typeof facilities === "string" ? JSON.parse(facilities) : (facilities || {}),
    images:           allImages,
  });

  res.status(201).json({ success: true, message: "PG listed successfully!", data: pg });
};

// ── @route   PUT /api/pg/update/:id ──────────────────────────────────────────
// ── @access  Private (owner only — must own the PG)
const updatePG = async (req, res) => {
  let pg = await PG.findById(req.params.id);

  if (!pg) {
    return res.status(404).json({ success: false, message: "PG not found." });
  }

  // Ensure the logged-in owner owns this PG
  if (pg.ownerId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: "Not authorized to update this listing." });
  }

  // Handle new uploaded images
  const newImages = req.files ? req.files.map((f) => f.path) : [];
  const imageUrls = req.body.imageUrls
    ? (Array.isArray(req.body.imageUrls) ? req.body.imageUrls : [req.body.imageUrls])
    : [];

  const updatedImages = [...newImages, ...imageUrls].filter(Boolean);

  const updateData = { ...req.body };
  if (updatedImages.length > 0) updateData.images = updatedImages;
  if (typeof updateData.facilities === "string") updateData.facilities = JSON.parse(updateData.facilities);
  if (updateData.rent) updateData.rent = Number(updateData.rent);
  if (updateData.availableBeds) updateData.availableBeds = Number(updateData.availableBeds);

  pg = await PG.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, message: "PG updated successfully!", data: pg });
};

// ── @route   DELETE /api/pg/delete/:id ───────────────────────────────────────
// ── @access  Private (owner only)
const deletePG = async (req, res) => {
  const pg = await PG.findById(req.params.id);

  if (!pg) {
    return res.status(404).json({ success: false, message: "PG not found." });
  }

  if (pg.ownerId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: "Not authorized to delete this listing." });
  }

  await pg.deleteOne();

  res.status(200).json({ success: true, message: "PG listing deleted successfully." });
};

module.exports = { getAllPGs, getPGById, getOwnerPGs, addPG, updatePG, deletePG };
