const mongoose = require("mongoose");

const stockTransactionSchema = new mongoose.Schema(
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
    batch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StockBatch",
      required: true
    },
    type: {
      type: String,
      required: true,
      enum: ["Purchase", "Sale", "Adjustment", "Expired", "Return"]
    },
    direction: {
      type: String,
      required: true,
      enum: ["IN", "OUT"]
    },
    quantity: { type: Number, required: true, min: 1 },
    note: { type: String, trim: true, maxlength: 500 }
  },
  { timestamps: true }
);

stockTransactionSchema.index({ organization: 1, product: 1, createdAt: -1 });
stockTransactionSchema.index({ organization: 1, createdAt: -1 });

module.exports = mongoose.model("StockTransaction", stockTransactionSchema);
