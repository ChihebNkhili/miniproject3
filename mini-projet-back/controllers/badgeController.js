const Badge = require("../models/badge"); // Adjust path as necessary

// @desc    Create a new badge
// @route   POST /api/badges
exports.createBadge = async (req, res) => {
  try {
    const newBadge = await Badge.create(req.body);
    res.status(201).json({ success: true, data: newBadge });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get all badges
// @route   GET /api/badges
exports.getBadges = async (req, res) => {
  try {
    const badges = await Badge.find();
    res.status(200).json({ success: true, count: badges.length, data: badges });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single badge by ID
// @route   GET /api/badges/:id
exports.getBadge = async (req, res) => {
  try {
    const badge = await Badge.findById(req.params.id);
    if (!badge) return res.status(404).json({ success: false, message: "Badge not found" });
    
    res.status(200).json({ success: true, data: badge });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update a badge
// @route   PUT /api/badges/:id
exports.updateBadge = async (req, res) => {
  try {
    const badge = await Badge.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    
    if (!badge) return res.status(404).json({ success: false, message: "Badge not found" });
    
    res.status(200).json({ success: true, data: badge });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete a badge
// @route   DELETE /api/badges/:id
exports.deleteBadge = async (req, res) => {
  try {
    const badge = await Badge.findByIdAndDelete(req.params.id);
    if (!badge) return res.status(404).json({ success: false, message: "Badge not found" });
    
    res.status(200).json({ success: true, message: "Badge deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};