const Accommodation = require("../models/Accommodation.js");
const User = require("../models/User.js");
const { HOST_USER_FIELDS } = require("../constants/hostUserFields");
const { ensureHostProfile } = require("../utils/ensureHostProfile");
const {
  buildListingHost,
  generateGuestReviews,
  calculateRatingSummary,
  generateReviewCategories,
  generateHouseRules,
} = require("../utils/generateListingContent");

// Accommodation controller — CRUD and listing content generation

const parseAmenities = (amenitiesValue) => {
  if (!amenitiesValue) {
    return [];
  }

  if (Array.isArray(amenitiesValue)) {
    return amenitiesValue;
  }

  return amenitiesValue
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item !== "");
};

const parseExistingImages = (imagesValue) => {
  if (!imagesValue) {
    return [];
  }

  if (Array.isArray(imagesValue)) {
    return imagesValue;
  }

  try {
    const parsedImages = JSON.parse(imagesValue);

    if (Array.isArray(parsedImages)) {
      return parsedImages;
    }

    return parsedImages ? [parsedImages] : [];
  } catch {
    return imagesValue ? [imagesValue] : [];
  }
};

const buildImagesArray = (req) => {
  const uploadedImages = [];

  if (req.files && req.files.length > 0) {
    uploadedImages.push(
      ...req.files.map((file) => `/uploads/${file.filename}`),
    );
  } else if (req.file) {
    uploadedImages.push(`/uploads/${req.file.filename}`);
  }

  const existingImages = parseExistingImages(
    req.body.existingImages || req.body.images,
  );

  if (existingImages.length > 0 || uploadedImages.length > 0) {
    return [...existingImages, ...uploadedImages].slice(0, 10);
  }

  return [];
};

const canManageAccommodation = (req, accommodation) => {
  if (req.user.role === "admin") {
    return true;
  }

  if (req.user.role !== "host") {
    return false;
  }

  return (
    accommodation.host &&
    accommodation.host.toString() === req.user.id.toString()
  );
};

// Populate owner profile data for API responses
const populateHostOnAccommodation = async (accommodation) => {
  if (!accommodation) {
    return accommodation;
  }

  await accommodation.populate("owner", HOST_USER_FIELDS);

  if (accommodation.owner && accommodation.owner.role === "host") {
    accommodation.owner = await ensureHostProfile(accommodation.owner);
  }

  if (accommodation.owner) {
    accommodation.host = accommodation.owner;
  }

  return accommodation;
};

const populateHostOnAccommodations = async (accommodations) => {
  await Promise.all(
    accommodations.map((accommodation) => populateHostOnAccommodation(accommodation)),
  );

  return accommodations;
};

// Create listing with generated reviews, host info, and house rules
const createAccommodation = async (req, res) => {
  try {
    const images = buildImagesArray(req);

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.role === "host") {
      await ensureHostProfile(user);
    }

    const guestReviews = generateGuestReviews(req.body.title);
    const { rating, reviewCount } = calculateRatingSummary(guestReviews);
    const listingHost = buildListingHost(user, reviewCount);
    const reviewCategories = generateReviewCategories(rating);
    const houseRules = generateHouseRules();

    const accommodation = await Accommodation.create({
      title: req.body.title,
      location: req.body.location,
      description: req.body.description,
      guests: Number(req.body.guests),
      bedrooms: Number(req.body.bedrooms),
      bathrooms: Number(req.body.bathrooms),
      price: Number(req.body.price),
      rating,
      reviews: reviewCount,
      amenities: parseAmenities(req.body.amenities),
      weeklyDiscount: Number(req.body.weeklyDiscount) || 0,
      cleaningFee: Number(req.body.cleaningFee) || 0,
      serviceFee: Number(req.body.serviceFee) || 0,
      occupancyTaxes: Number(req.body.occupancyTaxes) || 0,
      images,
      host: req.user.id,
      listingHost,
      guestReviews,
      reviewCategories,
      houseRules,
    });

    await populateHostOnAccommodation(accommodation);

    res.status(201).json(accommodation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllAccommodations = async (req, res) => {
  try {
    const accommodations = await Accommodation.find();
    await populateHostOnAccommodations(accommodations);

    res.status(200).json(accommodations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getHostAccommodations = async (req, res) => {
  try {
    const accommodations = await Accommodation.find({
      host: req.user.id,
    });

    res.status(200).json(accommodations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAccommodationById = async (req, res) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id);

    if (!accommodation) {
      return res.status(404).json({
        message: "Accommodation not found",
      });
    }

    await populateHostOnAccommodation(accommodation);

    res.status(200).json(accommodation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateAccommodation = async (req, res) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id);

    if (!accommodation) {
      return res.status(404).json({
        message: "Accommodation not found",
      });
    }

    if (!canManageAccommodation(req, accommodation)) {
      return res.status(403).json({
        message: "Not authorized to edit this listing.",
      });
    }

    accommodation.title = req.body.title;
    accommodation.location = req.body.location;
    accommodation.description = req.body.description;

    accommodation.guests = Number(req.body.guests);
    accommodation.bedrooms = Number(req.body.bedrooms);
    accommodation.bathrooms = Number(req.body.bathrooms);

    accommodation.price = Number(req.body.price);
    accommodation.rating = Number(req.body.rating) || 0;

    accommodation.cleaningFee = Number(req.body.cleaningFee) || 0;
    accommodation.serviceFee = Number(req.body.serviceFee) || 0;
    accommodation.occupancyTaxes = Number(req.body.occupancyTaxes) || 0;
    accommodation.weeklyDiscount = Number(req.body.weeklyDiscount) || 0;

    accommodation.amenities = parseAmenities(req.body.amenities);

    const nextImages = buildImagesArray(req);

    if (nextImages.length > 0) {
      accommodation.images = nextImages;
    }

    await accommodation.save();

    res.status(200).json(accommodation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteAccommodation = async (req, res) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id);

    if (!accommodation) {
      return res.status(404).json({
        message: "Accommodation not found",
      });
    }

    if (!canManageAccommodation(req, accommodation)) {
      return res.status(403).json({
        message: "Not authorized to delete this listing.",
      });
    }

    await accommodation.deleteOne();

    res.status(200).json({
      message: "Accommodation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createAccommodation,
  getAllAccommodations,
  getHostAccommodations,
  getAccommodationById,
  updateAccommodation,
  deleteAccommodation,
};
