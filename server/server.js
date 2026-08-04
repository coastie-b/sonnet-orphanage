const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const contactRoutes = require("./routes/contactRoutes");
const adminRoutes = require("./routes/adminRoutes");
const volunteerRoutes = require("./routes/volunteerRoutes");
const donationRoutes = require("./routes/donationRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const settingsRoutes = require("./routes/settingsRoutes");

const app = express();

/* =========================
   Middleware
========================= */

app.use(cors());
app.use(express.json());

/* =========================
   Home Route
========================= */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Sonnet Orphanage API 🚀",
  });
});

/* =========================
   API Routes
========================= */

app.use("/api/contact", contactRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/volunteers", volunteerRoutes);

app.use("/api/donations", donationRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/gallery", galleryRoutes);

app.use("/api/settings", settingsRoutes);

/* =========================
   MongoDB Connection
========================= */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed");
    console.error(err);
  });