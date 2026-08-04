const mongoose = require("mongoose");
const Admin = require("./models/Admin");
require("dotenv").config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    const existingAdmin = await Admin.findOne({
      username: "admin",
    });

    if (existingAdmin) {
      console.log("Admin already exists.");
      process.exit();
    }

    await Admin.create({
      username: "admin",
      password:
        "$2b$10$hJby/gNAbm5voZhp9PBe3eXPEH8X5rHBQqubI4qEOM4Wrv8Rh4RLO",
    });

    console.log("✅ Admin created successfully!");

    process.exit();
  })
  .catch((err) => {
    console.log(err);
    process.exit();
  });