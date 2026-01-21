const bcrypt = require("bcrypt");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");
const User = require("../models/user");
const Event = require("../models/event");
const ForumPost = require("../models/forumPost");
const { enforcePasswordPolicy } = require("../middleware/passwordPolicy");
const { evaluateBadges } = require("../services/badgeService");
const Pole = require("../models/pole");

/* ===================== HELPERS ===================== */

const GLOBAL_ROLES = [
  "admin",
  "human resources",
  "treasurer",
  "general secretary"
];

const uploadToCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "profiles", resource_type: "image" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });

/* ===================== ME ===================== */

const getProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (req.body.about !== undefined) user.about = req.body.about;
  if (req.body.interests !== undefined) user.interests = req.body.interests;

  if (req.file) {
    const result = await uploadToCloudinary(req.file.buffer);
    user.profileImage = result.secure_url;
  }

  await user.save();
  res.json({ message: "Profile updated", user });
};

const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id);

  if (!await bcrypt.compare(currentPassword, user.password))
    return res.status(400).json({ message: "Current password incorrect" });

  if (!enforcePasswordPolicy(newPassword))
    return res.status(400).json({ message: "Password policy failed" });

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  res.json({ message: "Password updated" });
};

/* ===================== ADMIN ===================== */

const listUsers = async (_req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

/**
 * Assign UNIQUE global role
 * admin only
 */

const assignRole = async (req, res) => {
  const { id } = req.params;
  const { role, pole, force = false } = req.body;

  const user = await User.findById(id);
  if (!user) return res.status(404).json({ message: "User not found" });

  // Determine if role is a global role or a pole leader
  const isPoleLeader = pole && typeof pole === "string";

  if (!GLOBAL_ROLES.includes(role) && !isPoleLeader) {
    return res.status(400).json({ message: "Invalid role or missing pole name" });
  }

  // Handle global roles
  if (GLOBAL_ROLES.includes(role)) {
    const existing = await User.findOne({ role });
    if (existing && !force) {
      return res.status(409).json({ message: `${role} already assigned` });
    }
    if (existing && force) {
      existing.role = "member";
      await existing.save();
    }

    user.role = role;
    await user.save();

    return res.json({ message: "Global role assigned", user });
  }

  // Handle pole leader roles (dynamic)
  if (isPoleLeader) {
    // Only one pole leader per pole
    const existingLeader = await User.findOne({ poleLeader: pole });
    if (existingLeader && !force) {
      return res.status(409).json({ message: `Pole ${pole} already has a leader` });
    }
    if (existingLeader && force) {
      existingLeader.poleLeader = null;
      existingLeader.role = "member"; // demote previous leader
      await existingLeader.save();
    }

    user.poleLeader = pole;
    user.role = "moderator"; // automatic moderator
    await user.save();

    return res.json({ message: `Assigned as Chair of ${pole}`, user });
  }
};
const removeGlobalRole = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.role = "member";
  await user.save();

  res.json({ message: "Role removed", user });
};

/**
 * Role availability (frontend dropdowns)
 */
const getRoleAvailability = async (_req, res) => {
  const roles = {};

  for (const r of GLOBAL_ROLES) {
    roles[r] = !(await User.exists({ role: r }));
  }

  res.json(roles);
};

/* ===================== STATS ===================== */

const getSystemStats = async (_req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalEvents = await Event.countDocuments();

    const admins = await User.countDocuments({ role: "admin" });
    const moderators = await User.countDocuments({ role: "moderator" });
    const members = await User.countDocuments({ role: "member" });

    // Stats per pole
    const poles = await Pole.find();
    const poleStats = {};

    for (const pole of poles) {
      const count = await User.countDocuments({ principalPole: pole.name });
      poleStats[pole.name] = count;
    }

    res.json({
      totalUsers,
      totalEvents,
      byRole: { admin: admins, moderator: moderators, member: members },
      byPole: poleStats,
    });
  } catch (err) {
    console.error("Failed to fetch user stats:", err);
    res.status(500).json({ message: "Failed to fetch user stats" });
  }
};

/* ===================== POLES ===================== */

const getPoleMembers = async (req, res) => {
  try {
    // Find the pole where current user is the leader
    const pole = await Pole.findOne({ leader: req.user._id });
    
    if (!pole) {
      return res.status(404).json({ message: "You are not assigned as a pole leader" });
    }
    
    // Get all members of this pole
    const members = await User.find({ _id: { $in: pole.members } })
      .select("-password -verificationToken -resetToken")
      .populate("poles", "name")
      .lean();
    
    // Also include the leader in the members list if not already included
    const leaderIncluded = members.some(member => member._id.toString() === req.user._id.toString());
    if (!leaderIncluded) {
      const leader = await User.findById(req.user._id)
        .select("-password -verificationToken -resetToken")
        .lean();
      members.unshift(leader);
    }
    
    res.json(members);
  } catch (error) {
    console.error("Failed to fetch pole members:", error);
    res.status(500).json({ message: "Failed to fetch pole members" });
  }
};

/* ===================== APPROVAL / PAYMENT ===================== */

const approveUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.approved = true;
  await user.save();

  res.json({ message: "User approved" });
};

const grantPaid = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.paid = true;
  await user.save();

  res.json({ message: "Paid granted" });
};

const removePaid = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.paid = false;
  await user.save();

  res.json({ message: "Paid removed" });
};

/* ===================== ACTIVITY ===================== */

const getMyActivity = async (req, res) => {
  const events = await Event.find({ attendees: req.user._id })
    .sort({ updatedAt: -1 })
    .limit(10)
    .select("title date location updatedAt");

  res.json(events.map(e => ({
    title: `Registered for ${e.title}`,
    date: e.updatedAt || e.date,
    eventId: e._id,
    location: e.location
  })));
};

/* ===================== FORUM ===================== */

const getMyTopics = async (req, res) => {
  const topics = await ForumPost.find({
    author: req.user._id,
    parentPost: null
  })
    .sort({ createdAt: -1 })
    .populate("author", "firstName lastName profileImage")
    .lean();

  const enriched = await Promise.all(
    topics.map(async t => ({
      ...t,
      repliesCount: await ForumPost.countDocuments({ parentPost: t._id }),
      likesCount: t.likes?.length || 0
    }))
  );

  res.json(enriched);
};

/* ===================== PUBLIC ===================== */

const getProfileByUsername = async (req, res) => {
  const user = await User.findOne({ username: req.params.username })
    .select("-password -verificationToken -resetToken");

  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

const getUserTopics = async (req, res) => {
  const topics = await ForumPost.find({
    author: req.params.id,
    parentPost: null
  })
    .populate("author", "firstName lastName profileImage")
    .sort({ createdAt: -1 })
    .lean();

  const enriched = await Promise.all(
    topics.map(async t => ({
      ...t,
      repliesCount: await ForumPost.countDocuments({ parentPost: t._id }),
      likesCount: t.likes?.length || 0
    }))
  );

  res.json(enriched);
};

const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  // Optional: remove references in other collections
  await Event.updateMany({ attendees: user._id }, { $pull: { attendees: user._id } });
  await ForumPost.deleteMany({ author: user._id });
  await Pole.updateMany({ leader: user._id }, { $unset: { leader: "" } });
  await Pole.updateMany({}, { $pull: { members: user._id } });

  await user.deleteOne();
  res.json({ message: "User deleted successfully" });
};

const incrementStat = async (userId, field) => {
  try {
    await User.findByIdAndUpdate(userId, {
      $inc: { [field]: 1 }
    });
    
    // Optional: Trigger badge evaluation after stat change
    // await evaluateBadges(userId); 
  } catch (error) {
    console.error(`Failed to increment stat ${field} for user ${userId}:`, error);
  }
};



/* ===================== EXPORT ===================== */

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
  listUsers,
  deleteUser,

  assignRole,
  removeGlobalRole,
  getRoleAvailability,

  getSystemStats,
  getPoleMembers,

  approveUser,
  grantPaid,
  removePaid,

  incrementStat,

  getMyActivity,
  getMyTopics,
  getProfileByUsername,
  getUserTopics

};
