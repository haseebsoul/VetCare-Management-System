
const mongoose = require("mongoose");

const stockBatchSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Supplier"
    },

    batchNumber: {
      type: String,
      required: true,
      trim: true
    },

    quantityReceived: {
      type: Number,
      required: true,
      min: 1
    },

    quantityRemaining: {
      type: Number,
      required: true,
      min: 0
    },

    purchasePrice: {
      type: Number,
      required: true,
      min: 0
    },

    expiryDate: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

// Find batches belonging to a product
stockBatchSchema.index({ product: 1 });

// Find batches approaching expiry
stockBatchSchema.index({ expiryDate: 1 });

module.exports = mongoose.model("StockBatch", stockBatchSchema);
