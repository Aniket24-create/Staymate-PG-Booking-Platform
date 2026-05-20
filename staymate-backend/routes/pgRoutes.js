/**
 * PG Routes
 * GET    /api/pg                  — all listings (public, with filters)
 * GET    /api/pg/owner/my         — owner's own listings (private)
 * GET    /api/pg/:id              — single PG (public)
 * POST   /api/pg/add              — add new PG (owner only)
 * PUT    /api/pg/update/:id       — update PG (owner only)
 * DELETE /api/pg/delete/:id       — delete PG (owner only)
 */

const express    = require("express");
const router     = express.Router();
const { protect, authorize } = require("../middleware/auth");
const { upload } = require("../config/cloudinary");

const {
  getAllPGs, getPGById, getOwnerPGs,
  addPG, updatePG, deletePG,
} = require("../controllers/pgController");

// Public routes
router.get("/",          getAllPGs);
router.get("/owner/my",  protect, authorize("owner"), getOwnerPGs);
router.get("/:id",       getPGById);

// Owner-only routes
router.post  ("/add",         protect, authorize("owner"), upload.array("images", 4), addPG);
router.put   ("/update/:id",  protect, authorize("owner"), upload.array("images", 4), updatePG);
router.delete("/delete/:id",  protect, authorize("owner"), deletePG);

module.exports = router;
