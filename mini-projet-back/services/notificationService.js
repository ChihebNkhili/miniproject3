const Notification = require("../models/notification");
const { getIO } = require("../config/socket");

const notifyUser = async (userId, message, type = "general", payload = {}) => {
  const notification = await Notification.create({
    user: userId,
    message,
    type,
    payload,
  });

  try {
    getIO().to(userId.toString()).emit("notifications:new", notification);
  } catch {
    // Socket layer might not be ready during tests
  }

  return notification;
};

const notifyUsers = async (userIds, message, type = "general", payload = {}) => {
  return Promise.all(userIds.map((id) => notifyUser(id, message, type, payload)));
};

module.exports = { notifyUser, notifyUsers };

