
const mongoose = require("mongoose");

// Products included in one sale
const saleItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    batch: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "StockBatch",
        required: true
    },

    // Save product name at the time of sale
    productName: {
      type: String,
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    unitPrice: {
      type: Number,
      required: true,
      min: 0
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0
    }
  },
  {
    _id: false
  }
);

const saleSchema = new mongoose.Schema(
  {
    saleNumber: {
      type: String,
      required: true,
      unique: true
    },

    items: {
      type: [saleItemSchema],
      validate: {
        validator: function (items) {
          return items.length > 0;
        },
        message: "A sale must contain at least one product"
      }
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },

    paymentMethod: {
      type: String,
      enum: ["Cash", "Card", "Other"],
      default: "Cash"
    },

    notes: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Sale", saleSchema);
