const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const hostOnly = require("../middleware/hostMiddleware");

const {
  getDashboardStats,
  getHostDashboardStats,
} = require("../controllers/dashboardController");

router.get("/", protect, adminOnly, getDashboardStats);

router.get("/host", protect, hostOnly, getHostDashboardStats);

module.exports = router;
