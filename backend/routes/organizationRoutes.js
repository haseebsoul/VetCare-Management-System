const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/authorizeRoles");
const {
  getMyOrganization,
  updateMyOrganization
} = require("../controllers/organizationController");

router.use(protect);
router.get("/me", getMyOrganization);
router.patch("/me", authorizeRoles("owner"), updateMyOrganization);

module.exports = router;
