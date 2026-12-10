const mongoose = require("mongoose");

const Product = require("../models/Product");
const Supplier = require("../models/Supplier");
const StockBatch = require("../models/StockBatch");
const StockTransaction = require("../models/StockTransaction");

exports.getStockBatches = async (req, res) => {
  try {
    const batches = await StockBatch.find({ organization: req.organizationId })
      .populate({ path: "product", match: { organization: req.organizationId }, select: "name category unit" })
      .populate({ path: "supplier", match: { organization: req.organizationId }, select: "name phone" })
      .sort({ createdAt: -1 });

    return res.json(batches.filter(batch => batch.product));
  } catch (error) {
    return res.status(500).json({ message: "Unable to load stock batches." });
  }
};

exports.getProductBatches = async (req, res) => {
  try {
    const { productId } = req.params;
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    const product = await Product.findOne({
      _id: productId,
      organization: req.organizationId
    });

    if (!product) return res.status(404).json({ message: "Product not found." });

    const batches = await StockBatch.find({
      product: productId,
      organization: req.organizationId
    })
      .populate({ path: "product", select: "name category unit" })
      .populate({ path: "supplier", match: { organization: req.organizationId }, select: "name phone" })
      .sort({ createdAt: -1 });

    return res.json(batches);
  } catch (error) {
    return res.status(500).json({ message: "Unable to load product batches." });
  }
};

exports.getStockHistory = async (req, res) => {
  try {
    const transactions = await StockTransaction.find({
      organization: req.organizationId
    })
      .populate({ path: "product", match: { organization: req.organizationId }, select: "name" })
      .populate({ path: "batch", match: { organization: req.organizationId }, select: "batchNumber" })
      .sort({ createdAt: -1 })
      .limit(500);

    return res.json(transactions.filter(item => item.product).map(item => ({
      id: item._id,
      productName: item.product.name,
      batchNumber: item.batch?.batchNumber || "",
      date: item.createdAt.toISOString(),
      type: item.type,
      direction: item.direction,
      quantity: item.quantity,
      note: item.note || ""
    })));
  } catch (error) {
    return res.status(500).json({ message: "Unable to load stock history." });
  }
};

exports.receiveStock = async (req, res) => {
  const {
    productId,
    supplierId,
    batchNumber,
    quantity,
    purchasePrice,
    expiryDate
  } = req.body;

  if (!productId || !batchNumber || quantity === undefined || purchasePrice === undefined) {
    return res.status(400).json({
      message: "Product, batch number, quantity and purchase price are required."
    });
  }
  if (!mongoose.isValidObjectId(productId)) {
    return res.status(400).json({ message: "Invalid product ID." });
  }
  if (supplierId && !mongoose.isValidObjectId(supplierId)) {
    return res.status(400).json({ message: "Invalid supplier ID." });
  }

  const stockQuantity = Number(quantity);
  const stockPrice = Number(purchasePrice);
  if (!Number.isInteger(stockQuantity) || stockQuantity < 1) {
    return res.status(400).json({ message: "Quantity must be a whole number greater than zero." });
  }
  if (!Number.isFinite(stockPrice) || stockPrice < 0) {
    return res.status(400).json({ message: "Purchase price must be a valid non-negative number." });
  }
  if (typeof batchNumber !== "string" || !batchNumber.trim() || batchNumber.trim().length > 100) {
    return res.status(400).json({ message: "Enter a valid batch number." });
  }
  if (expiryDate && Number.isNaN(Date.parse(expiryDate))) {
    return res.status(400).json({ message: "Invalid expiry date." });
  }

  const session = await mongoose.startSession();
  try {
    let savedBatch;

    await session.withTransaction(async () => {
      const product = await Product.findOne({
        _id: productId,
        organization: req.organizationId
      }).session(session);

      if (!product) throw new Error("Product not found in this shop.");

      if (supplierId) {
        const supplier = await Supplier.findOne({
          _id: supplierId,
          organization: req.organizationId
        }).session(session);

        if (!supplier) throw new Error("Supplier not found in this shop.");
      }

      const duplicate = await StockBatch.findOne({
        organization: req.organizationId,
        product: productId,
        batchNumber: batchNumber.trim()
      }).session(session);

      if (duplicate) throw new Error("This batch number already exists for this product.");

      const [batch] = await StockBatch.create([{
        organization: req.organizationId,
        product: productId,
        supplier: supplierId || undefined,
        batchNumber: batchNumber.trim(),
        quantityReceived: stockQuantity,
        quantityRemaining: stockQuantity,
        purchasePrice: stockPrice,
        expiryDate: expiryDate || undefined
      }], { session });

      await StockTransaction.create([{
        organization: req.organizationId,
        product: productId,
        batch: batch._id,
        type: "Purchase",
        direction: "IN",
        quantity: stockQuantity,
        note: "New stock received"
      }], { session });

      savedBatch = batch;
    });

    return res.status(201).json({
      message: "Stock received successfully",
      batch: savedBatch
    });
  } catch (error) {
    return res.status(error.message.includes("not found") ? 404 : 400).json({ message: error.message });
  } finally {
    await session.endSession();
  }
};
