const Product = require("../models/Product");
const StockBatch = require("../models/StockBatch");

const allowedFields = [
  "name", "category", "type", "brand", "description",
  "purchasePrice", "salePrice", "unit", "minStockLevel", "isActive"
];

const pickProductFields = body => Object.fromEntries(
  allowedFields
    .filter(field => Object.prototype.hasOwnProperty.call(body, field))
    .map(field => [field, body[field]])
);

// Every query is constrained by the organization resolved from the JWT.
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ organization: req.organizationId })
      .sort({ createdAt: -1 });
    const batches = await StockBatch.find({ organization: req.organizationId })
      .select("product batchNumber quantityRemaining expiryDate");

    const result = products.map(product => ({
      ...product.toObject(),
      id: product._id,
      batches: batches
        .filter(batch => batch.product.toString() === product._id.toString())
        .map(batch => ({
          id: batch._id,
          batchNumber: batch.batchNumber,
          quantity: batch.quantityRemaining,
          expiryDate: batch.expiryDate || ""
        }))
    }));

    return res.json(result);
  } catch (error) {
    return res.status(500).json({ message: "Unable to load this shop's products." });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const data = pickProductFields(req.body);
    const product = await Product.create({
      ...data,
      organization: req.organizationId
    });

    return res.status(201).json({
      message: "Product created successfully",
      product
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, organization: req.organizationId },
      { $set: pickProductFields(req.body) },
      { new: true, runValidators: true }
    );

    if (!product) return res.status(404).json({ message: "Product not found." });

    return res.json({ message: "Product updated successfully", product });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const productFilter = { _id: req.params.id, organization: req.organizationId };
    const product = await Product.findOne(productFilter);
    if (!product) return res.status(404).json({ message: "Product not found." });

    const batchExists = await StockBatch.exists({
      product: product._id,
      organization: req.organizationId
    });

    if (batchExists) {
      return res.status(400).json({
        message: "Cannot delete a product that has stock batches."
      });
    }

    await Product.deleteOne(productFilter);
    return res.json({ message: "Product deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete this product." });
  }
};
