const mongoose = require("mongoose");

const saleItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    batch: { type: mongoose.Schema.Types.ObjectId, ref: "StockBatch", required: true },
    productName: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 },
    subtotal: { type: Number, required: true, min: 0 }
  },
  { _id: false }
);

const saleSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true
    },
    saleNumber: { type: String, required: true },
    items: {
      type: [saleItemSchema],
      validate: {
        validator: items => items.length > 0,
        message: "A sale must contain at least one product"
      }
    },
    totalAmount: { type: Number, required: true, min: 0 },
    paymentMethod: { type: String, enum: ["Cash", "Card", "Other"], default: "Cash" },
    notes: { type: String, trim: true, maxlength: 1000 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

saleSchema.index({ organization: 1, saleNumber: 1 }, { unique: true });
saleSchema.index({ organization: 1, createdAt: -1 });

module.exports = mongoose.model("Sale", saleSchema);
