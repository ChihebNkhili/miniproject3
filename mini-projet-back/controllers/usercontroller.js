const bcrypt = require("bcrypt");
const User = require("../models/user");
const { enforcePasswordPolicy } = require("../middleware/passwordPolicy");
const { evaluateBadges } = require("../services/badgeService");

const getProfile = async (req, res) => {
  res.json(req.user);
};

const updateProfile = async (req, res) => {
  const { firstName, lastName, department, interests, about, profileImage } = req.body;

  if (firstName) req.user.firstName = firstName;
  if (lastName) req.user.lastName = lastName;
  if (department !== undefined) req.user.department = department;
  if (about !== undefined) req.user.about = about;
  if (profileImage !== undefined) req.user.profileImage = profileImage;
  if (Array.isArray(interests)) req.user.interests = interests;

  await req.user.save();
  res.json(req.user);
};

const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id);

  const match = await bcrypt.compare(currentPassword, user.password);
  if (!match) {
    return res.status(400).json({ message: "Current password is incorrect." });
  }

  if (!enforcePasswordPolicy(newPassword)) {
    return res.status(400).json({ message: "Password does not meet policy requirements." });
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();
  res.json({ message: "Password updated successfully." });
};

const listUsers = async (_req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

const updateRole = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;
  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  user.role = role;
  await user.save();
  res.json(user);
};

const incrementStat = async (userId, stat) => {
  const user = await User.findById(userId);
  if (!user) return;
  const current = user.stats[stat] || 0;
  user.stats[stat] = current + 1;
  await user.save();
  await evaluateBadges(user);
};

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
  listUsers,
  updateRole,
  incrementStat,
};
