const express = require("express");
const auth = require("../middleware/auth");

const {
  createReservation,
  getReservationsByUser,
  getReservationsByHost,
  deleteReservation,
} = require("../controllers/reservationController");

const router = express.Router();

// Create Reservation
router.post("/", auth, createReservation);

// Get User Reservations
router.get("/user", auth, getReservationsByUser);

// Get Host Reservations
router.get("/host", auth, getReservationsByHost);

// Delete Reservation
router.delete("/:id", auth, deleteReservation);

module.exports = router;
