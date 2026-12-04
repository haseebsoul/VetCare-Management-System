const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getStockBatches,
  getProductBatches,
  receiveStock
} = require("../controllers/stockController");

// All stock routes require JWT authentication
router.get("/", protect, getStockBatches);
router.get("/product/:productId", protect, getProductBatches);
router.post("/", protect, receiveStock);

module.exports = router;