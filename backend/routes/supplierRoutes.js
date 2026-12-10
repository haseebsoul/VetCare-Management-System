const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/authorizeRoles");
const {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier
} = require("../controllers/supplierController");

router.use(protect);
router.get("/", getSuppliers);
router.post("/", authorizeRoles("owner", "manager"), createSupplier);
router.put("/:id", authorizeRoles("owner", "manager"), updateSupplier);
router.delete("/:id", authorizeRoles("owner", "manager"), deleteSupplier);

module.exports = router;
