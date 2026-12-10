const mongoose = require("mongoose");

const organizationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    status: {
      type: String,
      enum: ["active", "suspended"],
      default: "active"
    },
    plan: {
      type: String,
      enum: ["free"],
      default: "free"
    },
    timezone: {
      type: String,
      default: "Asia/Karachi"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Organization", organizationSchema);
