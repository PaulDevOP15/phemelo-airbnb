const Booking = require("../models/Booking");
const Accommodation = require("../models/Accommodation");

// Booking controller — guest bookings and admin/host status management

const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("accommodation")
      .populate("user", "firstName lastName email");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getHostBookings = async (req, res) => {
  try {
    const hostListings = await Accommodation.find({
      host: req.user.id,
    }).select("_id");

    const listingIds = hostListings.map((listing) => listing._id);

    const bookings = await Booking.find({
      accommodation: { $in: listingIds },
    })
      .populate("accommodation")
      .populate("user", "firstName lastName email");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "firstName lastName email")
      .populate("accommodation");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const canManageBooking = async (req, booking) => {
  if (req.user.role === "admin") {
    return true;
  }

  if (req.user.role !== "host") {
    return false;
  }

  const accommodation = await Accommodation.findById(booking.accommodation);

  if (!accommodation) {
    return false;
  }

  return (
    accommodation.host &&
    accommodation.host.toString() === req.user.id.toString()
  );
};

const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    const allowedStatuses = ["pending", "confirmed", "cancelled"];

    if (!allowedStatuses.includes(req.body.status)) {
      return res.status(400).json({
        message: "Invalid booking status.",
      });
    }

    const isAuthorized = await canManageBooking(req, booking);

    if (!isAuthorized) {
      return res.status(403).json({
        message: "Not authorized to update this booking.",
      });
    }

    booking.status = req.body.status;

    await booking.save();

    const populatedBooking = await Booking.findById(booking._id)
      .populate("user", "firstName lastName email")
      .populate("accommodation");

    res.status(200).json(populatedBooking);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    await booking.deleteOne();

    res.json({
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getHostBookings,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
};
