const Contact = require("../models/Contact");
const Volunteer = require("../models/Volunteer");
const Donation = require("../models/Donation");

const getDashboard = async (req, res) => {
  try {
    // Totals
    const totalMessages = await Contact.countDocuments();
    const totalVolunteers = await Volunteer.countDocuments();
    const totalDonations = await Donation.countDocuments();

    // Total money raised
    const donationTotal = await Donation.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    const totalAmount =
      donationTotal.length > 0 ? donationTotal[0].total : 0;

    // Today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Today's totals
    const todayMessages = await Contact.countDocuments({
      createdAt: { $gte: today },
    });

    const todayVolunteers = await Volunteer.countDocuments({
      createdAt: { $gte: today },
    });

    const todayDonations = await Donation.countDocuments({
      createdAt: { $gte: today },
    });

    // Recent activity
    const recentMessages = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const recentVolunteers = await Volunteer.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const recentDonations = await Donation.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      totalMessages,
      totalVolunteers,
      totalDonations,
      totalAmount,
      todayMessages,
      todayVolunteers,
      todayDonations,
      recentMessages,
      recentVolunteers,
      recentDonations,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to load dashboard.",
    });
  }
};

module.exports = {
  getDashboard,
};