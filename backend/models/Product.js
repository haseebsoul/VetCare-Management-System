const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true
    },
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Medicine", "Animal Feed", "Supplement", "Other"]
    },
    type: { type: String, trim: true },
    brand: { type: String, trim: true },
    description: { type: String, trim: true },
    purchasePrice: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true, trim: true },
    minStockLevel: { type: Number, default: 5, min: 0 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

productSchema.index({ organization: 1, name: 1 });
productSchema.index({ organization: 1, category: 1 });

module.exports = mongoose.model("Product", productSchema);
