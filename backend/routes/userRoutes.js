const express = require("express");
const router = express.Router();

const {
  login,
  getProfile,
  logout
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

// Public login
router.post("/login", login);

// Protected routes
router.get("/profile", protect, getProfile);
router.post("/logout", protect, logout);

module.exports = router;