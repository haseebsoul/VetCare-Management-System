const crypto = require("crypto");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const StockBatch = require("../models/StockBatch");
const StockTransaction = require("../models/StockTransaction");
const Sale = require("../models/Sale");

const toClientSale = sale => ({
  id: sale.saleNumber,
  date: sale.createdAt?.toISOString?.() || "",
  items: sale.items.map(item => ({
    productName: item.productName,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    subtotal: item.subtotal
  })),
  paymentMethod: sale.paymentMethod,
  totalAmount: sale.totalAmount
});

exports.getSales = async (req, res) => {
  try {
    const sales = await Sale.find({ organization: req.organizationId })
      .sort({ createdAt: -1 })
      .limit(500);
    return res.json(sales.map(toClientSale));
  } catch (error) {
    return res.status(500).json({ message: "Unable to load sales for this shop." });
  }
};

// Record a sale using server-calculated prices and FIFO batch deductions.
exports.recordSale = async (req, res) => {
  const productId = req.body.productId;
  const quantity = Number(req.body.quantity);
  const paymentMethod = req.body.paymentMethod || "Cash";

  if (!mongoose.isValidObjectId(productId)) {
    return res.status(400).json({ message: "Choose a valid product." });
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "Quantity must be a whole number greater than zero." });
  }
  if (!["Cash", "Card", "Other"].includes(paymentMethod)) {
    return res.status(400).json({ message: "Choose a valid payment method." });
  }

  const session = await mongoose.startSession();
  let savedSale;

  try {
    await session.withTransaction(async () => {
      const product = await Product.findOne({
        _id: productId,
        organization: req.organizationId,
        isActive: true
      }).session(session);

      if (!product) {
        const error = new Error("Product not found in this shop.");
        error.statusCode = 404;
        throw error;
      }

      const batches = await StockBatch.find({
        organization: req.organizationId,
        product: product._id,
        quantityRemaining: { $gt: 0 },
        $or: [{ expiryDate: null }, { expiryDate: { $gt: new Date() } }]
      })
        .sort({ expiryDate: 1, createdAt: 1 })
        .session(session);

      const available = batches.reduce((sum, batch) => sum + batch.quantityRemaining, 0);
      if (available < quantity) {
        const error = new Error(`Insufficient available stock. Only ${available} units are available.`);
        error.statusCode = 409;
        throw error;
      }

      let remaining = quantity;
      const items = [];
      const movements = [];

      for (const batch of batches) {
        if (remaining <= 0) break;
        const deducted = Math.min(remaining, batch.quantityRemaining);
        batch.quantityRemaining -= deducted;
        await batch.save({ session });

        const subtotal = Number((deducted * product.salePrice).toFixed(2));
        items.push({
          product: product._id,
          batch: batch._id,
          productName: product.name,
          quantity: deducted,
          unitPrice: product.salePrice,
          subtotal
        });
        movements.push({
          organization: req.organizationId,
          product: product._id,
          batch: batch._id,
          type: "Sale",
          direction: "OUT",
          quantity: deducted,
          note: "Stock deducted for a recorded sale"
        });
        remaining -= deducted;
      }

      const totalAmount = Number(items.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2));
      const saleNumber = `VC-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

      const [sale] = await Sale.create([{
        organization: req.organizationId,
        saleNumber,
        items,
        totalAmount,
        paymentMethod,
        createdBy: req.user._id
      }], { session });

      await StockTransaction.insertMany(movements, { session });
      savedSale = sale;
    });

    return res.status(201).json({
      message: "Sale recorded and stock updated.",
      sale: toClientSale(savedSale)
    });
  } catch (error) {
    return res.status(error.statusCode || 400).json({ message: error.message || "Unable to record this sale." });
  } finally {
    await session.endSession();
  }
};
