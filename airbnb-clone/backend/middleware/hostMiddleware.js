const hostOnly = (req, res, next) => {
  if (req.user && req.user.role === "host") {
    next();
  } else {
    return res.status(403).json({
      message: "Access denied. Hosts only.",
    });
  }
};

module.exports = hostOnly;
