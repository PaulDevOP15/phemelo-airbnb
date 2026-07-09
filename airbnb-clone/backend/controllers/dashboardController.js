const Accommodation = require("../models/Accommodation");
const Booking = require("../models/Booking");
const User = require("../models/User");

const getDashboardStats = async (req, res) => {
  try {
    const totalListings = await Accommodation.countDocuments();

    const totalBookings = await Booking.countDocuments();

    const totalUsers = await User.countDocuments();

    const bookings = await Booking.find({
      status: "confirmed",
    });

    const totalRevenue = bookings.reduce(
      (sum, booking) => sum + booking.totalPrice,
      0,
    );

    res.json({
      totalListings,
      totalBookings,
      totalUsers,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getHostDashboardStats = async (req, res) => {
  try {
    const hostListings = await Accommodation.find({
      host: req.user.id,
    }).select("_id");

    const listingIds = hostListings.map((listing) => listing._id);

    const totalListings = hostListings.length;

    const totalBookings = await Booking.countDocuments({
      accommodation: { $in: listingIds },
    });

    const confirmedBookings = await Booking.find({
      accommodation: { $in: listingIds },
      status: "confirmed",
    });

    const totalRevenue = confirmedBookings.reduce(
      (sum, booking) => sum + booking.totalPrice,
      0,
    );

    const pendingBookings = await Booking.countDocuments({
      accommodation: { $in: listingIds },
      status: "pending",
    });

    const confirmedBookingsCount = await Booking.countDocuments({
      accommodation: { $in: listingIds },
      status: "confirmed",
    });

    const cancelledBookings = await Booking.countDocuments({
      accommodation: { $in: listingIds },
      status: "cancelled",
    });

    res.json({
      totalListings,
      totalBookings,
      pendingBookings,
      activeBookings: pendingBookings,
      confirmedBookings: confirmedBookingsCount,
      cancelledBookings,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
  getHostDashboardStats,
};
