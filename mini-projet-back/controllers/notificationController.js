const Notification = require("../models/notification");
const { notifyUsers } = require("../services/notificationService");
const User = require("../models/user");

const getMyNotifications = async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(notifications);
};

const markAsRead = async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { isRead: true },
    { new: true }
  );
  if (!notification) {
    return res.status(404).json({ message: "Notification not found" });
  }
  res.json(notification);
};

const broadcastNotification = async (req, res) => {
  const { message, type, payload } = req.body;
  const users = await User.find().select("_id");
  await notifyUsers(
    users.map((u) => u._id),
    message,
    type,
    payload
  );
  res.json({ message: "Notification broadcasted." });
};

module.exports = { getMyNotifications, markAsRead, broadcastNotification };

