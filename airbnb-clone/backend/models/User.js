const mongoose = require("mongoose");
const { generateHostProfile } = require("../utils/generateHostProfile");

const hostProfileSchema = new mongoose.Schema(
  {
    joinedDate: {
      type: Date,
      required: true,
    },
    hostReviews: {
      type: Number,
      required: true,
      min: 0,
    },
    isSuperhost: {
      type: Boolean,
      required: true,
      default: false,
    },
    identityVerified: {
      type: Boolean,
      required: true,
      default: true,
    },
    responseRate: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    responseTime: {
      type: String,
      required: true,
      trim: true,
    },
    languages: {
      type: [String],
      required: true,
      default: [],
    },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      enum: ["user", "host", "admin"],
      default: "user",
    },

    hostProfile: {
      type: hostProfileSchema,
      default: undefined,
    },
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", function assignHostProfileOnce(next) {
  if (this.role === "host" && !this.hostProfile?.joinedDate) {
    this.hostProfile = generateHostProfile(this.createdAt || new Date());
  }

  next();
});

module.exports = mongoose.model("User", userSchema);
