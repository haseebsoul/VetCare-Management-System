const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/authorizeRoles");
const {
  getStockBatches,
  getProductBatches,
  receiveStock,
  getStockHistory
} = require("../controllers/stockController");

router.use(protect);
router.get("/", getStockBatches);
router.get("/history", getStockHistory);
router.get("/product/:productId", getProductBatches);
router.post("/", authorizeRoles("owner", "manager"), receiveStock);

module.exports = router;
