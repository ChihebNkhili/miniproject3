// services/notificationService.js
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

// Add new notification types
const sendPoleJoinRequestNotification = async (userId, poleName, requestId) => {
  return notifyUser(
    userId,
    `New join request for ${poleName}`,
    "pole_join_request",
    { requestId, poleName, type: "join_request" }
  );
};

const sendPoleJoinApprovalNotification = async (userId, poleName) => {
  return notifyUser(
    userId,
    `Your request to join ${poleName} has been approved!`,
    "success",
    { poleName, type: "join_approved" }
  );
};

const sendPoleJoinRejectionNotification = async (userId, poleName, reason) => {
  return notifyUser(
    userId,
    `Your request to join ${poleName} has been rejected${reason ? `: ${reason}` : ''}`,
    "alert",
    { poleName, reason, type: "join_rejected" }
  );
};

module.exports = { 
  notifyUser, 
  notifyUsers,
  sendPoleJoinRequestNotification,
  sendPoleJoinApprovalNotification,
  sendPoleJoinRejectionNotification
};