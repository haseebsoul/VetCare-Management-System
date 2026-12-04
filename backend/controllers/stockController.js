const mongoose = require("mongoose");

const Product = require("../models/Product");
const Supplier = require("../models/Supplier");
const StockBatch = require("../models/StockBatch");
const StockTransaction = require("../models/StockTransaction");

// GET all stock batches
exports.getStockBatches = async (req, res) => {
  try {
    const batches = await StockBatch.find()
      .populate("product", "name category unit")
      .populate("supplier", "name phone")
      .sort({ createdAt: -1 });

    res.json(batches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET batches for one product
exports.getProductBatches = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const batches = await StockBatch.find({ product: productId })
      .populate("product", "name category unit")
      .populate("supplier", "name phone")
      .sort({ createdAt: -1 });

    res.json(batches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// RECEIVE STOCK
exports.receiveStock = async (req, res) => {
  const {
    productId,
    supplierId,
    batchNumber,
    quantity,
    purchasePrice,
    expiryDate
  } = req.body;

  // Validate required fields
  if (
    !productId ||
    !batchNumber ||
    quantity === undefined ||
    purchasePrice === undefined
  ) {
    return res.status(400).json({
      message: "Product, batch number, quantity and purchase price are required"
    });
  }

  // Validate MongoDB IDs
  if (!mongoose.isValidObjectId(productId)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  if (supplierId && !mongoose.isValidObjectId(supplierId)) {
    return res.status(400).json({ message: "Invalid supplier ID" });
  }

  const stockQuantity = Number(quantity);
  const stockPrice = Number(purchasePrice);

  if (!Number.isInteger(stockQuantity) || stockQuantity < 1) {
    return res.status(400).json({
      message: "Quantity must be a whole number greater than zero"
    });
  }

  if (!Number.isFinite(stockPrice) || stockPrice < 0) {
    return res.status(400).json({
      message: "Purchase price must be a valid non-negative number"
    });
  }

  if (typeof batchNumber !== "string" || !batchNumber.trim()) {
    return res.status(400).json({
      message: "Batch number cannot be empty"
    });
  }

  if (
    expiryDate &&
    Number.isNaN(Date.parse(expiryDate))
  ) {
    return res.status(400).json({
      message: "Invalid expiry date"
    });
  }

  const session = await mongoose.startSession();

  try {
    let savedBatch;

    // Save batch and transaction together
    await session.withTransaction(async () => {
      const product = await Product.findById(productId).session(session);

      if (!product) {
        throw new Error("Product not found");
      }

      if (supplierId) {
        const supplier = await Supplier.findById(supplierId).session(session);

        if (!supplier) {
          throw new Error("Supplier not found");
        }
      }

      // Prevent duplicate batch numbers for the same product
      const existingBatch = await StockBatch.findOne({
        product: productId,
        batchNumber: batchNumber.trim()
      }).session(session);

      if (existingBatch) {
        throw new Error("This batch number already exists for this product");
      }

      const [batch] = await StockBatch.create(
        [
          {
            product: productId,
            supplier: supplierId || undefined,
            batchNumber: batchNumber.trim(),
            quantityReceived: stockQuantity,
            quantityRemaining: stockQuantity,
            purchasePrice: stockPrice,
            expiryDate: expiryDate || undefined
          }
        ],
        { session }
      );

      await StockTransaction.create(
        [
          {
            product: productId,
            batch: batch._id,
            type: "Purchase",
            direction: "IN",
            quantity: stockQuantity,
            note: "New stock received"
          }
        ],
        { session }
      );

      savedBatch = batch;
    });

    res.status(201).json({
      message: "Stock received successfully",
      batch: savedBatch
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  } finally {
    await session.endSession();
  }
};