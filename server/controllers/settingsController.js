const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");

const updateSettings = async (req, res) => {
  try {
    const { username, currentPassword, newPassword } = req.body;

    const admin = await Admin.findById(req.admin.id);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    if (username && username !== admin.username) {
      admin.username = username;
    }

    if (newPassword && newPassword.trim() !== "") {
      const match = await bcrypt.compare(
        currentPassword,
        admin.password
      );

      if (!match) {
        return res.status(400).json({
          success: false,
          message: "Current password is incorrect",
        });
      }

      const salt = await bcrypt.genSalt(10);
      admin.password = await bcrypt.hash(newPassword, salt);
    }

    await admin.save();

    res.json({
      success: true,
      message: "Settings updated successfully",
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  updateSettings,
};