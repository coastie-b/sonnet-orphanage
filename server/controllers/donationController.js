const Donation = require("../models/Donation");

// ===============================
// Submit Donation
// ===============================
const submitDonation = async (req, res) => {
  try {
    const { name, email, phone, amount, message } = req.body;

    if (!name || !email || !phone || !amount) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const donation = await Donation.create({
      name,
      email,
      phone,
      amount,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Donation submitted successfully!",
      data: donation,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ===============================
// Get All Donations
// ===============================
const getDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({
      createdAt: -1,
    });

    const totalAmount = donations.reduce(
      (sum, donation) => sum + donation.amount,
      0
    );

    res.json({
      success: true,
      count: donations.length,
      totalAmount,
      data: donations,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ===============================
// Delete Donation
// ===============================
const deleteDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found.",
      });
    }

    await donation.deleteOne();

    res.json({
      success: true,
      message: "Donation deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  submitDonation,
  getDonations,
  deleteDonation,
};