const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/authorizeRoles");
const {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

router.use(protect);
router.get("/", getProducts);
router.post("/", authorizeRoles("owner", "manager"), createProduct);
router.put("/:id", authorizeRoles("owner", "manager"), updateProduct);
router.delete("/:id", authorizeRoles("owner", "manager"), deleteProduct);

module.exports = router;
