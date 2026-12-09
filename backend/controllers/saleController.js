const mongoose = require("mongoose");
const { randomBytes } = require("crypto");

const Product = require("../models/Product");
const StockBatch = require("../models/StockBatch");
const StockTransaction = require("../models/StockTransaction");
const Sale = require("../models/Sale");

const createHttpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// GET all saved sales, newest first
exports.getSales = async (req, res) => {
  try {
    const sales = await Sale.find()
      .sort({ createdAt: -1 })
      .lean();

    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Record one product sale and deduct stock using FIFO batch order.
// The sale, batch deductions, and stock movements are committed atomically.
exports.createSale = async (req, res) => {
  const { productId, quantity, paymentMethod = "Cash" } = req.body;

  if (!productId || quantity === undefined) {
    return res.status(400).json({
      message: "Product and quantity are required"
    });
  }

  if (!mongoose.isValidObjectId(productId)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  const saleQuantity = Number(quantity);

  if (!Number.isSafeInteger(saleQuantity) || saleQuantity < 1) {
    return res.status(400).json({
      message: "Quantity must be a whole number greater than zero"
    });
  }

  const allowedPaymentMethods = ["Cash", "Card", "Other"];

  if (!allowedPaymentMethods.includes(paymentMethod)) {
    return res.status(400).json({
      message: "Payment method must be Cash, Card or Other"
    });
  }

  let session;

  try {
    session = await mongoose.startSession();

    let savedSale;

    await session.withTransaction(async () => {
      const product = await Product.findById(productId).session(session);

      if (!product) {
        throw createHttpError("Product not found", 404);
      }

      if (product.isActive === false) {
        throw createHttpError("This product is inactive and cannot be sold", 400);
      }

      // FIFO: consume the oldest received stock batch first.
      const batches = await StockBatch.find({
        product: productId,
        quantityRemaining: { $gt: 0 }
      })
        .sort({ createdAt: 1, _id: 1 })
        .session(session);

      const availableQuantity = batches.reduce(
        (total, batch) => total + Number(batch.quantityRemaining || 0),
        0
      );

      if (availableQuantity < saleQuantity) {
        throw createHttpError(
          `Insufficient stock. Only ${availableQuantity} unit(s) are available.`,
          409
        );
      }

      const saleNumber = `VC-${Date.now()}-${randomBytes(3).toString("hex").toUpperCase()}`;
      const unitPrice = Number(product.salePrice);
      let remainingQuantity = saleQuantity;

      const saleItems = [];
      const stockMovements = [];

      for (const batch of batches) {
        if (remainingQuantity === 0) break;

        const batchAvailable = Number(batch.quantityRemaining || 0);
        const quantityFromBatch = Math.min(batchAvailable, remainingQuantity);

        if (quantityFromBatch < 1) continue;

        // The quantity guard prevents a stale batch quantity from going below zero.
        const updatedBatch = await StockBatch.findOneAndUpdate(
          {
            _id: batch._id,
            quantityRemaining: { $gte: quantityFromBatch }
          },
          {
            $inc: { quantityRemaining: -quantityFromBatch }
          },
          {
            new: true,
            session,
            runValidators: true
          }
        );

        if (!updatedBatch) {
          throw createHttpError(
            "Stock changed while recording this sale. Refresh the page and try again.",
            409
          );
        }

        const subtotal = Number((quantityFromBatch * unitPrice).toFixed(2));

        // One sale item per consumed batch preserves the FIFO audit trail.
        saleItems.push({
          product: product._id,
          batch: batch._id,
          productName: product.name,
          quantity: quantityFromBatch,
          unitPrice,
          subtotal
        });

        stockMovements.push({
          product: product._id,
          batch: batch._id,
          type: "Sale",
          direction: "OUT",
          quantity: quantityFromBatch,
          note: `Sale ${saleNumber}`
        });

        remainingQuantity -= quantityFromBatch;
      }

      const totalAmount = Number(
        saleItems.reduce((total, item) => total + item.subtotal, 0).toFixed(2)
      );

      const [sale] = await Sale.create(
        [
          {
            saleNumber,
            items: saleItems,
            totalAmount,
            paymentMethod
          }
        ],
        { session }
      );

      await StockTransaction.create(stockMovements, { session });

      savedSale = sale;
    });

    res.status(201).json({
      message: "Sale recorded successfully",
      sale: savedSale
    });
  } catch (error) {
    const statusCode =
      error.statusCode ||
      (error.name === "ValidationError" ? 400 : 500);

    res.status(statusCode).json({
      message: error.message || "Unable to record sale"
    });
  } finally {
    if (session) {
      await session.endSession();
    }
  }
};
