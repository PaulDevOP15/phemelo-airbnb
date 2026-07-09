const mongoose = require("mongoose");

const accommodationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    guests: {
      type: Number,
      required: true,
      min: 1,
    },

    bedrooms: {
      type: Number,
      required: true,
      min: 1,
    },

    bathrooms: {
      type: Number,
      required: true,
      min: 1,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    rating: {
      type: Number,
      default: 0,
    },

    reviews: {
      type: Number,
      default: 0,
    },

    amenities: [
      {
        type: String,
      },
    ],

    weeklyDiscount: {
      type: Number,
      default: 0,
    },

    cleaningFee: {
      type: Number,
      default: 0,
    },

    serviceFee: {
      type: Number,
      default: 0,
    },

    occupancyTaxes: {
      type: Number,
      default: 0,
    },

    images: [
      {
        type: String,
        trim: true,
      },
    ],

    host: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    listingHost: {
      name: { type: String, trim: true },
      avatar: { type: String, trim: true },
      biography: { type: String, trim: true },
      hostingSinceYear: { type: Number },
      responseRate: { type: Number, min: 0, max: 100 },
      responseTime: { type: String, trim: true },
      identityVerified: { type: Boolean, default: true },
      isSuperhost: { type: Boolean, default: false },
      languages: [{ type: String }],
      reviewCount: { type: Number, min: 0, default: 0 },
    },

    guestReviews: [
      {
        reviewerName: { type: String, required: true, trim: true },
        avatar: { type: String, trim: true },
        rating: { type: Number, required: true, min: 1, max: 5 },
        date: { type: Date, required: true },
        comment: { type: String, required: true, trim: true },
      },
    ],

    reviewCategories: {
      cleanliness: { type: Number, min: 0, max: 5 },
      communication: { type: Number, min: 0, max: 5 },
      checkIn: { type: Number, min: 0, max: 5 },
      accuracy: { type: Number, min: 0, max: 5 },
      location: { type: Number, min: 0, max: 5 },
      value: { type: Number, min: 0, max: 5 },
    },

    houseRules: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  },
);

accommodationSchema.virtual("owner", {
  ref: "User",
  localField: "host",
  foreignField: "_id",
  justOne: true,
});

accommodationSchema.set("toJSON", { virtuals: true });
accommodationSchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Accommodation", accommodationSchema);
