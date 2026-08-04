const express = require("express");
const router = express.Router();

const {
  getGallery,
  addImage,
  deleteImage,
} = require("../controllers/galleryController");

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

// Public
router.get("/", getGallery);

// Admin Upload
router.post(
  "/",
  protect,
  upload.single("image"),
  addImage
);

// Admin Delete
router.delete(
  "/:id",
  protect,
  deleteImage
);

module.exports = router;