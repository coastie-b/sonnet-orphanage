const express = require("express");
const router = express.Router();

const { updateSettings } = require("../controllers/settingsController");
const authMiddleware = require("../middleware/authMiddleware");

router.put("/", authMiddleware, updateSettings);

module.exports = router;