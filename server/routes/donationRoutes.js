const express = require("express");

const {
  submitDonation,
  getDonations,
  deleteDonation,
} = require("../controllers/donationController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Public Route
router.post("/", submitDonation);

// Protected Routes
router.get("/", protect, getDonations);

router.delete("/:id", protect, deleteDonation);

module.exports = router;