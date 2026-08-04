const express = require("express");

const {
  sendContact,
  getContacts,
  deleteContact,
} = require("../controllers/contactController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Public
router.post("/", sendContact);

// Protected
router.get("/", protect, getContacts);

router.delete("/:id", protect, deleteContact);

module.exports = router;