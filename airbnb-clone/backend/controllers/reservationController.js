const Reservation = require("../models/Reservation");

const createReservation = async (req, res) => {
  try {
    const reservation = await Reservation.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json(reservation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getReservationsByUser = async (req, res) => {
  try {
    const reservations = await Reservation.find({
      user: req.user.id,
    });

    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getReservationsByHost = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate("user", "firstName lastName email")
      .populate("accommodation");

    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);

    if (!reservation) {
      return res.status(404).json({
        message: "Reservation not found",
      });
    }

    res.status(200).json({
      message: "Reservation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createReservation,
  getReservationsByUser,
  getReservationsByHost,
  deleteReservation,
};
