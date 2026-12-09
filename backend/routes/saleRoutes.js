const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  getSales,
  createSale
} = require("../controllers/saleController");

// Sales records and stock deductions require a valid admin JWT.
router.get("/", protect, getSales);
router.post("/", protect, createSale);

module.exports = router;
