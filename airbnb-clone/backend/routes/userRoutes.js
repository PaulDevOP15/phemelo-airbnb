const express = require("express");

const {
  registerUser,
  loginUser,
  getAllUsers,
  getAllHosts,
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/", protect, adminOnly, getAllUsers);

router.get("/hosts", protect, adminOnly, getAllHosts);

module.exports = router;
