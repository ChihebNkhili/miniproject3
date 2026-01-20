const jwt = require("jsonwebtoken");
const User = require("../models/user");
const Pole = require("../models/pole");

const authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ") ? header.split(" ")[1] : req.cookies?.token;
    if (!token) return res.status(401).json({ message: "Authentication required" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "Invalid token" });

    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

const authorizeRoles = (...allowedRoles) => async (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  let hasAccess = allowedRoles.includes(req.user.role);

  if (!hasAccess && allowedRoles.includes("moderator")) {
    const isLeader = await Pole.exists({ leader: req.user._id });
    hasAccess = Boolean(isLeader);
  }

  if (!hasAccess) return res.status(403).json({ message: "Forbidden" });

  next();
};

module.exports = { authenticate, authorizeRoles };
