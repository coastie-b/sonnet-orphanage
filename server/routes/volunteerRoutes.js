const express = require("express");

const {
  submitVolunteer,
  getVolunteers,
  deleteVolunteer,
} = require("../controllers/volunteerController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Public route
router.post("/", submitVolunteer);

// Protected routes
router.get("/", protect, getVolunteers);
router.delete("/:id", protect, deleteVolunteer);

module.exports = router;