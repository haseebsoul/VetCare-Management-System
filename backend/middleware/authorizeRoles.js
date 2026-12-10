// Restrict an authenticated route to the listed organization roles.
const authorizeRoles = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return res.status(403).json({
      message: "You do not have permission to perform this action."
    });
  }

  return next();
};

module.exports = authorizeRoles;
