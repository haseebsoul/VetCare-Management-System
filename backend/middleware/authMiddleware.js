const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Organization = require("../models/Organization");

// Verify the JWT, then resolve the user's current organization from MongoDB.
// Never trust a client-supplied organization ID for data access.
const protect = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization || "";
    const token = authorization.startsWith("Bearer ")
      ? authorization.slice(7)
      : null;

    if (!token) {
      return res.status(401).json({ message: "Not authorized. No token provided." });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: "Authentication is not configured." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("+password");

    if (!user || !user.isActive || !user.organization) {
      return res.status(401).json({ message: "This account is not active or is not assigned to a shop." });
    }

    const organization = await Organization.findOne({
      _id: user.organization,
      status: "active"
    }).select("_id name slug status plan timezone");

    if (!organization) {
      return res.status(403).json({ message: "This shop workspace is unavailable. Contact support." });
    }

    user.password = undefined;
    req.user = user;
    req.organization = organization;
    req.organizationId = organization._id;

    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

module.exports = protect;
