const Gallery = require("../models/Gallery");

// Get all gallery images
const getGallery = async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: images,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to load gallery.",
    });
  }
};

// Upload image
const addImage = async (req, res) => {
  try {
    const { title, category } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image.",
      });
    }

    const gallery = await Gallery.create({
      title,
      category,
      image: req.file.path,
    });

    res.status(201).json({
      success: true,
      message: "Image uploaded successfully.",
      data: gallery,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to upload image.",
    });
  }
};

// Delete image
const deleteImage = async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Image deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete image.",
    });
  }
};

module.exports = {
  getGallery,
  addImage,
  deleteImage,
};