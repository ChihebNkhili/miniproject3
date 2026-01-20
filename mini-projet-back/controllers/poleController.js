const Pole = require("../models/pole");
const User = require("../models/user");
const Event = require("../models/event");

/* ===================== CREATE POLE ===================== */

const createPole = async (req, res) => {
  const { name, description } = req.body;

  if (!name) return res.status(400).json({ message: "Pole name required" });

  const exists = await Pole.findOne({ name });
  if (exists) return res.status(409).json({ message: "Pole already exists" });

  const pole = await Pole.create({ name, description });
  res.status(201).json(pole);
};

/* ===================== LIST ===================== */

const listPoles = async (_req, res) => {
  const poles = await Pole.find()
    .populate("leader", "firstName lastName username")
    .populate("members", "firstName lastName username");
  res.json(poles);
};

const getPoleById = async (req, res) => {
  const pole = await Pole.findById(req.params.id)
    .populate("leader", "firstName lastName username")
    .populate("members", "firstName lastName username");

  if (!pole) return res.status(404).json({ message: "Pole not found" });
  res.json(pole);
};

/* ===================== LEADER ===================== */

/**
 * Assign pole leader
 * admin only
 */
const assignLeader = async (req, res) => {
  const { poleId, userId, force = false } = req.body;

  const pole = await Pole.findById(poleId);
  if (!pole) return res.status(404).json({ message: "Pole not found" });

  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  // User already leads a pole?
  const existingPole = await Pole.findOne({ leader: userId });
  if (existingPole && !force)
    return res.status(409).json({ message: "User already leads a pole" });

  // Pole already has leader?
  if (pole.leader && !force)
    return res.status(409).json({ message: "Pole already has a leader" });

  // FORCE logic
  if (existingPole && force) {
    existingPole.leader = null;
    await existingPole.save();
  }

  if (pole.leader && force) {
    const oldLeader = await User.findById(pole.leader);
    if (oldLeader) {
      oldLeader.role = "member";
      await oldLeader.save();
    }
  }

  // Assign
  pole.leader = user._id;
  await pole.save();

  // Ensure membership
  if (!user.poles.includes(pole._id)) {
    user.poles.push(pole._id);
  }

  // Promote to moderator (derived role)
  user.role = "moderator";
  await user.save();

  res.json({ message: "Leader assigned", pole });
};

/**
 * Remove leader
 * admin only
 */
const removeLeader = async (req, res) => {
  const { poleId } = req.body;

  const pole = await Pole.findById(poleId);
  if (!pole || !pole.leader)
    return res.status(404).json({ message: "No leader to remove" });

  const user = await User.findById(pole.leader);

  pole.leader = null;
  await pole.save();

  if (user) {
    user.role = "member";
    await user.save();
  }

  res.json({ message: "Leader removed" });
};

/* ===================== MEMBERS ===================== */

const addMember = async (req, res) => {
  const { poleId, userId } = req.body;

  const pole = await Pole.findById(poleId);
  if (!pole) return res.status(404).json({ message: "Pole not found" });

  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (pole.members.includes(user._id))
    return res.status(400).json({ message: "User already member" });

  pole.members.push(user._id);
  await pole.save();

  if (!user.poles.includes(pole._id)) {
    user.poles.push(pole._id);
    await user.save();
  }

  res.json({ message: "Member added" });
};

const removeMember = async (req, res) => {
  const { poleId, userId } = req.body;

  const pole = await Pole.findById(poleId);
  if (!pole) return res.status(404).json({ message: "Pole not found" });

  if (pole.leader?.toString() === userId)
    return res.status(400).json({ message: "Remove leader via leader endpoint" });

  pole.members = pole.members.filter(
    m => m.toString() !== userId
  );
  await pole.save();

  const user = await User.findById(userId);
  if (user) {
    user.poles = user.poles.filter(
      p => p.toString() !== poleId
    );
    await user.save();
  }

  res.json({ message: "Member removed" });
};

/* ===================== AVAILABILITY ===================== */

/**
 * Who can be leader?
 * - not already leading
 */
const getAvailableLeaders = async (_req, res) => {
  const leaders = await Pole.find({ leader: { $ne: null } }).select("leader");
  const busy = leaders.map(p => p.leader.toString());

  const users = await User.find({
    _id: { $nin: busy },
    approved: true
  }).select("firstName lastName username");

  res.json(users);
};

/**
 * Which poles have no leader?
 */
const getLeaderlessPoles = async (_req, res) => {
  const poles = await Pole.find({ leader: null });
  res.json(poles);
};

const assignUniqueRole = async (req, res) => {
  const { userId, role, force = false } = req.body;
  const allowedRoles = ["admin", "human resources", "treasurer", "general secretary"];
  if (!allowedRoles.includes(role)) return res.status(400).json({ message: "Invalid role" });

  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  const existing = await User.findOne({ role });
  if (existing && !force) return res.status(409).json({ message: `${role} already assigned` });

  if (existing && force) {
    existing.role = "member";
    await existing.save();
  }

  user.role = role;
  await user.save();
  res.json({ message: `${role} assigned to user`, user });
};

/* ===================== DELETE ======================*/
const deletePole = async (req, res) => {
  const pole = await Pole.findById(req.params.id);
  if (!pole) return res.status(404).json({ message: "Pole not found" });

  // Remove pole reference from leader
  if (pole.leader) {
    const leader = await User.findById(pole.leader);
    if (leader) {
      leader.poles = leader.poles.filter(p => p.toString() !== pole._id.toString());
      if (leader.role === "moderator") leader.role = "member";
      await leader.save();
    }
  }

  // Remove pole reference from members
  if (pole.members.length > 0) {
    const members = await User.find({ _id: { $in: pole.members } });
    for (const member of members) {
      member.poles = member.poles.filter(p => p.toString() !== pole._id.toString());
      await member.save();
    }
  }

  // Remove pole reference from events
  await Event.updateMany(
    { poles: pole._id },
    { $pull: { poles: pole._id } }
  );

  // Delete the pole
  await pole.deleteOne();

  res.json({ message: "Pole deleted successfully" });
};

/* ===================== EXPORT ===================== */

module.exports = {
  createPole,
  listPoles,
  getPoleById,

  assignLeader,
  removeLeader,

  addMember,
  removeMember,

  getAvailableLeaders,
  getLeaderlessPoles,


  assignUniqueRole,
  deletePole,
};
