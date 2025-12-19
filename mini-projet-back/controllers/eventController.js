const Event = require("../models/event");
const User = require("../models/user");
const { getIO } = require("../config/socket");
const { recommendEvents } = require("../services/recommendationService");
const { notifyUsers, notifyUser } = require("../services/notificationService");
const { incrementStat } = require("./usercontroller");

const listEvents = async (_req, res) => {
  const events = await Event.find().sort({ date: 1 }).lean();
  res.json(events);
};

const getEvent = async (req, res) => {
  const event = await Event.findById(req.params.id).populate("attendees", "firstName lastName profileImage");
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  res.json(event);
};

const createEvent = async (req, res) => {
  const event = await Event.create({ ...req.body, createdBy: req.user._id });
  const members = await User.find({ verified: true }).select("_id");
  await notifyUsers(
    members.map((m) => m._id),
    `New event: ${event.title}`,
    "event",
    { eventId: event._id }
  );
  res.status(201).json(event);
};

const updateEvent = async (req, res) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  res.json(event);
};

const deleteEvent = async (req, res) => {
  const event = await Event.findByIdAndDelete(req.params.id);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  res.json({ message: "Event deleted" });
};

const registerForEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (event.attendees.some((attendee) => attendee.toString() === req.user._id.toString())) {
    return res.status(400).json({ message: "You are already registered." });
  }

  if (event.attendees.length >= event.capacity) {
    return res.status(400).json({ message: "Event is at full capacity." });
  }

  event.attendees.push(req.user._id);
  await event.save();

  await incrementStat(req.user._id, "eventsAttended");
  await notifyUser(req.user._id, `Registered for ${event.title}`, "event", {
    eventId: event._id,
  });

  try {
    getIO().emit("events:registrationUpdated", {
      eventId: event._id,
      attendees: event.attendees.length,
      capacity: event.capacity,
    });
  } catch {
    // socket may not be ready in tests
  }

  res.json(event);
};

const recommendations = async (req, res) => {
  const events = await Event.find({ date: { $gte: new Date() } }).sort({ date: 1 });
  const recs = recommendEvents(req.user, events);
  res.json(recs);
};

module.exports = {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  recommendations,
};

