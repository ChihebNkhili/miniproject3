const Event = require("../models/event");
const User = require("../models/user");
const Pole = require("../models/pole");
const { getIO } = require("../config/socket");
const { recommendEvents } = require("../services/recommendationService");
const { notifyUsers, notifyUser } = require("../services/notificationService");
const { incrementStat } = require("./usercontroller");


const canManageEvent = async (user, event) => {
  if (!user) return false;
  if (user.role === "admin") return true;


  const leaderPoles = await Pole.find({ leader: user._id }).select("_id").lean();
  const leaderPoleIds = leaderPoles.map(p => p._id.toString());
  const eventPoleIds = event.poles.map(p => p.toString());

  return eventPoleIds.some(p => leaderPoleIds.includes(p));
};


const listEvents = async (req, res) => {
  const filter = {};
  if (req.query.upcoming === "true") filter.date = { $gte: new Date() };
  if (req.query.pole) filter.poles = req.query.pole;

  const events = await Event.find(filter).sort({ date: 1 }).populate("poles", "name").lean();
  res.json(events);
};


const getEvent = async (req, res) => {
  const event = await Event.findById(req.params.id)
    .populate("attendees", "firstName lastName profileImage")
    .populate("poles", "name leader");

  if (!event) return res.status(404).json({ message: "Event not found" });
  res.json(event);
};


const createEvent = async (req, res) => {
  const { title, description, date, location, tags, capacity, poles } = req.body;

  const validPoles = await Pole.find({ _id: { $in: poles } });
  if (validPoles.length !== poles.length)
    return res.status(400).json({ message: "One or more poles are invalid" });

  const event = await Event.create({
    title,
    description,
    date,
    location,
    tags: tags || [],
    capacity,
    poles,
    createdBy: req.user._id
  });

  const members = await User.find({ verified: true }).select("_id");
  await notifyUsers(
    members.map(m => m._id),
    `New event: ${event.title}`,
    "event",
    { eventId: event._id }
  );

  res.status(201).json(event);
};


const updateEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  if (!(await canManageEvent(req.user, event)))
    return res.status(403).json({ message: "You are not allowed to update this event" });

  const { title, description, date, location, tags, capacity, poles, status } = req.body;

  if (poles) {
    const validPoles = await Pole.find({ _id: { $in: poles } });
    if (validPoles.length !== poles.length)
      return res.status(400).json({ message: "One or more poles are invalid" });
    event.poles = poles;
  }

  if (title) event.title = title;
  if (description) event.description = description;
  if (date) event.date = date;
  if (location) event.location = location;
  if (tags) event.tags = tags;
  if (capacity) event.capacity = capacity;
  if (status) event.status = status;

  await event.save();
  res.json(event);
};


const deleteEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  if (!(await canManageEvent(req.user, event)))
    return res.status(403).json({ message: "You are not allowed to delete this event" });

  await event.deleteOne();
  res.json({ message: "Event deleted" });
};


const registerForEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  if (event.attendees.includes(req.user._id))
    return res.status(400).json({ message: "You are already registered" });

  if (event.attendees.length >= event.capacity)
    return res.status(400).json({ message: "Event is at full capacity" });

  event.attendees.push(req.user._id);
  await event.save();

  await incrementStat(req.user._id, "eventsAttended");
  await notifyUser(req.user._id, `Registered for ${event.title}`, "event", { eventId: event._id });

  try {
    getIO().emit("events:registrationUpdated", {
      eventId: event._id,
      attendees: event.attendees.length,
      capacity: event.capacity
    });
  } catch {}

  res.json(event);
};


const recommendations = async (req, res) => {
  const events = await Event.find({ date: { $gte: new Date() } }).sort({ date: 1 });
  const recs = recommendEvents(req.user, events);
  res.json(recs);
};


const listPoleEvents = async (req, res) => {
  let poles = [];
  if (req.user.role === "admin") {
    poles = req.query.poles ? req.query.poles.split(",") : [];
  } else {
    const ledPoles = await Pole.find({ leader: req.user._id }).select("_id").lean();
    poles = ledPoles.map(p => p._id.toString());
  }

  if (!poles.length) return res.status(400).json({ message: "You do not lead any poles" });

  const events = await Event.find({ poles: { $in: poles } }).sort({ date: 1 }).populate("poles", "name leader");
  res.json(events);
};


const listMyRsvps = async (req, res) => {
  const events = await Event.find({ attendees: req.user._id })
    .sort({ date: 1 })
    .select("title date location status attendees")
    .populate("poles", "name")
    .lean();

  const mapped = events.map(e => ({
    _id: e._id,
    title: e.title,
    date: e.date,
    location: e.location,
    status: e.status,
    attendeesCount: e.attendees?.length || 0,
    poles: e.poles
  }));

  res.json(mapped);
};

module.exports = {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  recommendations,
  listMyRsvps,
  listPoleEvents
};
