const mongoose = require("mongoose");

const stockBatchSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Supplier"
    },
    batchNumber: { type: String, required: true, trim: true },
    quantityReceived: { type: Number, required: true, min: 1 },
    quantityRemaining: { type: Number, required: true, min: 0 },
    purchasePrice: { type: Number, required: true, min: 0 },
    expiryDate: { type: Date }
  },
  { timestamps: true }
);

stockBatchSchema.index({ organization: 1, product: 1, batchNumber: 1 }, { unique: true });
stockBatchSchema.index({ organization: 1, expiryDate: 1 });
stockBatchSchema.index({ organization: 1, createdAt: -1 });

module.exports = mongoose.model("StockBatch", stockBatchSchema);
