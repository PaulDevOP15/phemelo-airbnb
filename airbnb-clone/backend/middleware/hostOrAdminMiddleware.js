const hostOrAdmin = (req, res, next) => {
  if (
    req.user &&
    (req.user.role === "host" || req.user.role === "admin")
  ) {
    next();
  } else {
    return res.status(403).json({
      message: "Access denied. Hosts and admins only.",
    });
  }
};

module.exports = hostOrAdmin;
