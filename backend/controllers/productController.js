const Product = require("../models/Product");
const StockBatch = require("../models/StockBatch");

// GET all products with their stock batches
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    const batches = await StockBatch.find();

    const result = products.map(product => {
      const productBatches = batches
        .filter(batch => batch.product.toString() === product._id.toString())
        .map(batch => ({
          id: batch._id,
          batchNumber: batch.batchNumber,
          quantity: batch.quantityRemaining,
          expiryDate: batch.expiryDate || ""
        }));

      return {
        ...product.toObject(),
        id: product._id,
        batches: productBatches
      };
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE product
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).json({
      message: "Product created successfully",
      product
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE product
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE product
exports.deleteProduct = async (req, res) => {
  try {
    const batchExists = await StockBatch.exists({
      product: req.params.id
    });

    if (batchExists) {
      return res.status(400).json({
        message: "Cannot delete a product that has stock batches"
      });
    }

    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};