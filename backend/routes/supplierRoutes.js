const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier
} = require("../controllers/supplierController");

// All supplier routes require a valid JWT
router.get("/", protect, getSuppliers);
router.post("/", protect, createSupplier);
router.put("/:id", protect, updateSupplier);
router.delete("/:id", protect, deleteSupplier);

module.exports = router;