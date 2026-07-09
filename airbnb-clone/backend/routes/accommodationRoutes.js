const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const hostOnly = require("../middleware/hostMiddleware");
const hostOrAdmin = require("../middleware/hostOrAdminMiddleware");
const upload = require("../middleware/upload");

const {
  createAccommodation,
  getAllAccommodations,
  getHostAccommodations,
  getAccommodationById,
  updateAccommodation,
  deleteAccommodation,
} = require("../controllers/accommodationController");

const handleUpload = (req, res, next) => {
  upload.fields([
    { name: "images", maxCount: 10 },
    { name: "image", maxCount: 1 },
  ])(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    const uploadedFiles = [
      ...(req.files?.images || []),
      ...(req.files?.image || []),
    ];

    req.files = uploadedFiles;

    if (uploadedFiles.length === 1) {
      req.file = uploadedFiles[0];
    }

    next();
  });
};

router.get("/host/mine", protect, hostOnly, getHostAccommodations);

router.get("/", getAllAccommodations);

router.get("/:id", getAccommodationById);

router.post("/", protect, hostOrAdmin, handleUpload, createAccommodation);

router.put("/:id", protect, hostOrAdmin, handleUpload, updateAccommodation);

router.delete("/:id", protect, hostOrAdmin, deleteAccommodation);

module.exports = router;
