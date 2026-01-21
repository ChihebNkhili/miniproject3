const Pole = require("../models/pole");
const User = require("../models/user");
const Event = require("../models/event");

const notFound = (res, msg) => res.status(404).json({ message: msg });
const badRequest = (res, msg) => res.status(400).json({ message: msg });
const conflict = (res, msg) => res.status(409).json({ message: msg });

/* ===================== CREATE ===================== */

const createPole = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return badRequest(res, "Pole name required");

    const exists = await Pole.findOne({ name });
    if (exists) return conflict(res, "Pole already exists");

    const pole = await Pole.create({ name, description });
    res.status(201).json(pole);
  } catch {
    res.status(500).json({ message: "Failed to create pole" });
  }
};

/* ===================== READ ===================== */

const listPoles = async (_req, res) => {
  const poles = await Pole.find()
    .populate("leader", "firstName lastName username")
    .populate("members", "firstName lastName username");
  res.json(poles);
};

const getAllPoles = async (_req, res) => {
  try {
    const poles = await Pole.find()
      .select("name description leader members")
      .populate("leader", "firstName lastName email profileImage role");
    res.json(poles);
  } catch {
    res.status(500).json({ message: "Failed to fetch poles" });
  }
};

const getPoleById = async (req, res) => {
  try {
    const pole = await Pole.findById(req.params.id)
      .populate("leader", "firstName lastName email profileImage role")
      .populate("members", "firstName lastName email profileImage role approved paid");

    if (!pole) return notFound(res, "Pole not found");
    res.json(pole);
  } catch {
    res.status(500).json({ message: "Failed to fetch pole" });
  }
};

const getUserPoles = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("poles");
    if (!user) return notFound(res, "User not found");
    res.json(user.poles || []);
  } catch {
    res.status(500).json({ message: "Failed to fetch user poles" });
  }
};

const getMyPole = async (req, res) => {
  console.log("🔥 getMyPole HIT");

  try {
    console.log("USER:", req.user?._id);

    const pole = await Pole.findOne({ leader: req.user._id })
      .populate("leader", "firstName lastName email profileImage role")
      .populate("members", "firstName lastName email profileImage role approved paid username");

    if (!pole) {
      return res.status(404).json({ message: "You are not assigned as a pole leader" });
    }

    res.json(pole);
  } catch (err) {
    console.error("getMyPole error:", err);
    res.status(500).json({ message: err.message });
  }
};


/* ===================== LEADER ===================== */

const assignLeader = async (req, res) => {
  try {
    const { poleId, userId, force = false } = req.body;

    const pole = await Pole.findById(poleId);
    if (!pole) return notFound(res, "Pole not found");

    const user = await User.findById(userId);
    if (!user) return notFound(res, "User not found");

    const existingPole = await Pole.findOne({ leader: userId });

    if (existingPole && !force)
      return conflict(res, "User already leads a pole");

    if (pole.leader && !force)
      return conflict(res, "Pole already has a leader");

    if (existingPole && force) {
      existingPole.leader = null;
      await existingPole.save();
    }

    if (pole.leader && force) {
      await User.updateOne({ _id: pole.leader }, { role: "member" });
    }

    pole.leader = user._id;
    await pole.save();

    if (!user.poles.includes(pole._id)) user.poles.push(pole._id);
    user.role = "moderator";
    await user.save();

    res.json({ message: "Leader assigned", pole });
  } catch {
    res.status(500).json({ message: "Failed to assign leader" });
  }
};

const removeLeader = async (req, res) => {
  try {
    const { poleId } = req.body;

    const pole = await Pole.findById(poleId);
    if (!pole || !pole.leader)
      return notFound(res, "No leader to remove");

    await User.updateOne({ _id: pole.leader }, { role: "member" });
    pole.leader = null;
    await pole.save();

    res.json({ message: "Leader removed" });
  } catch {
    res.status(500).json({ message: "Failed to remove leader" });
  }
};

/* ===================== MEMBERS ===================== */

const addMember = async (req, res) => {
  try {
    const { poleId, userId } = req.body;

    const pole = await Pole.findById(poleId);
    if (!pole) return notFound(res, "Pole not found");

    if (pole.members.includes(userId))
      return badRequest(res, "User already member");

    await Pole.updateOne(
      { _id: poleId },
      { $addToSet: { members: userId } }
    );

    await User.updateOne(
      { _id: userId },
      { $addToSet: { poles: poleId } }
    );

    res.json({ message: "Member added" });
  } catch {
    res.status(500).json({ message: "Failed to add member" });
  }
};

const removeMember = async (req, res) => {
  try {
    const { poleId, userId } = req.body;

    const pole = await Pole.findById(poleId);
    if (!pole) return notFound(res, "Pole not found");

    if (pole.leader?.toString() === userId)
      return badRequest(res, "Remove leader via leader endpoint");

    await Pole.updateOne(
      { _id: poleId },
      { $pull: { members: userId } }
    );

    await User.updateOne(
      { _id: userId },
      { $pull: { poles: poleId } }
    );

    res.json({ message: "Member removed" });
  } catch {
    res.status(500).json({ message: "Failed to remove member" });
  }
};

/* ===================== AVAILABILITY ===================== */

const getAvailableLeaders = async (_req, res) => {
  const busy = await Pole.distinct("leader", { leader: { $ne: null } });

  const users = await User.find({
    _id: { $nin: busy },
    approved: true
  }).select("firstName lastName username");

  res.json(users);
};

const getLeaderlessPoles = async (_req, res) => {
  const poles = await Pole.find({ leader: null });
  res.json(poles);
};

/* ===================== ROLES ===================== */

const assignUniqueRole = async (req, res) => {
  try {
    const { userId, role, force = false } = req.body;
    const allowed = ["admin", "human resources", "treasurer", "general secretary"];
    if (!allowed.includes(role)) return badRequest(res, "Invalid role");

    const user = await User.findById(userId);
    if (!user) return notFound(res, "User not found");

    const existing = await User.findOne({ role });
    if (existing && !force)
      return conflict(res, `${role} already assigned`);

    if (existing && force) {
      existing.role = "member";
      await existing.save();
    }

    user.role = role;
    await user.save();

    res.json({ message: `${role} assigned`, user });
  } catch {
    res.status(500).json({ message: "Failed to assign role" });
  }
};

/* ===================== DELETE ===================== */

const deletePole = async (req, res) => {
  try {
    const pole = await Pole.findById(req.params.id);
    if (!pole) return notFound(res, "Pole not found");

    await User.updateMany(
      { poles: pole._id },
      { $pull: { poles: pole._id }, ...(pole.leader && { role: "member" }) }
    );

    await Event.updateMany(
      { poles: pole._id },
      { $pull: { poles: pole._id } }
    );

    await pole.deleteOne();
    res.json({ message: "Pole deleted successfully" });
  } catch {
    res.status(500).json({ message: "Failed to delete pole" });
  }
};

module.exports = {
  createPole,
  listPoles,
  getAllPoles,
  getPoleById,
  getUserPoles,
  getMyPole,
  assignLeader,
  removeLeader,
  addMember,
  removeMember,
  getAvailableLeaders,
  getLeaderlessPoles,
  assignUniqueRole,
  deletePole
};
