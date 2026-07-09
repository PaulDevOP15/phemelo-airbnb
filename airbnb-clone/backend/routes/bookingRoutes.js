const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const hostOnly = require("../middleware/hostMiddleware");
const hostOrAdmin = require("../middleware/hostOrAdminMiddleware");

const {
  createBooking,
  getMyBookings,
  getHostBookings,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
} = require("../controllers/bookingController");

router.post("/", protect, createBooking);

router.get("/my-bookings", protect, getMyBookings);

router.get("/host", protect, hostOnly, getHostBookings);

router.get("/", protect, adminOnly, getAllBookings);

router.put("/:id", protect, hostOrAdmin, updateBookingStatus);

router.delete("/:id", protect, deleteBooking);

module.exports = router;
