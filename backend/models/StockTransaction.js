
const mongoose = require("mongoose");

const stockTransactionSchema = new mongoose.Schema(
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

    type: {
      type: String,
      required: true,
      enum: [
        "Purchase",
        "Sale",
        "Adjustment",
        "Expired",
        "Return"
      ]
    },

    direction: {
      type: String,
      required: true,
      enum: ["IN", "OUT"]
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    note: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

// Retrieve transaction history for a product
stockTransactionSchema.index({ product: 1, createdAt: -1 });

module.exports = mongoose.model(
  "StockTransaction",
  stockTransactionSchema
);
