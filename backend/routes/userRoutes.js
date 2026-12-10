const express = require("express");
const router = express.Router();

const {
  registerShop,
  login,
  getProfile,
  logout,
  getMembers,
  createMember,
  updateMember,
  changePassword
} = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/authorizeRoles");
const rateLimit = require("../middleware/rateLimit");

const registrationLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 });
const loginLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });

router.post("/register", registrationLimit, registerShop);
router.post("/login", loginLimit, login);

router.get("/profile", protect, getProfile);
router.post("/change-password", protect, changePassword);
router.post("/logout", protect, logout);

// The shop owner is the only role that can provision or manage members.
router.get("/members", protect, authorizeRoles("owner"), getMembers);
router.post("/members", protect, authorizeRoles("owner"), createMember);
router.patch("/members/:id", protect, authorizeRoles("owner"), updateMember);

module.exports = router;
