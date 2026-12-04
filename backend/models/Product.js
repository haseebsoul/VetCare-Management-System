
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Medicine",
        "Animal Feed",
        "Supplement",
        "Other"
      ]
    },

    type: {
      type: String,
      trim: true
    },

    brand: {
      type: String,
      trim: true
    },

    description: {
      type: String,
      trim: true
    },

    purchasePrice: {
      type: Number,
      required: true,
      min: 0
    },

    salePrice: {
      type: Number,
      required: true,
      min: 0
    },

    unit: {
      type: String,
      required: true,
      trim: true
    },

    minStockLevel: {
      type: Number,
      default: 5,
      min: 0
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Search products by name
productSchema.index({ name: 1 });

module.exports = mongoose.model("Product", productSchema);
