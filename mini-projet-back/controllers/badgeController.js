const Badge = require("../models/badge");

const listBadges = async (_req, res) => {
  const badges = await Badge.find().sort({ createdAt: 1 });
  res.json(badges);
};

module.exports = { listBadges };

