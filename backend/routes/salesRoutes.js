const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/authorizeRoles");
const { getSales, recordSale } = require("../controllers/salesController");

router.use(protect);
router.get("/", getSales);
router.post("/", authorizeRoles("owner", "manager", "staff"), recordSale);

module.exports = router;
