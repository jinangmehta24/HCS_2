// Restrict a route to one or more roles, e.g. authorizeRole("warden")
const authorizeRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access Forbidden",
      });
    }
    next();
  };
};

module.exports = authorizeRole;
