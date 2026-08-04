require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const admin = await Admin.findOne({ username: "sonnet_" });

    if (!admin) {
      console.log("Admin not found.");
      process.exit();
    }

    admin.password = await bcrypt.hash("admin123", 10);

    await admin.save();

    console.log("✅ Password reset successfully!");
    console.log("Username: sonnet_");
    console.log("Password: admin123");

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

resetPassword();