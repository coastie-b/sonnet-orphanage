const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./models/Admin");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    const hashedPassword = await bcrypt.hash("Sonnet@2026", 10);

    const result = await Admin.updateOne(
      { username: "sonnet_orphanage" },
      {
        $set: {
          password: hashedPassword,
        },
      }
    );

    console.log(result);
    console.log("✅ Password updated successfully!");

    process.exit();
  })
  .catch((err) => {
    console.error(err);
    process.exit();
  });