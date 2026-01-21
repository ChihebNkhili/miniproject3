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

const sendNotificationToUser = async (req, res) => {
  try {
    const { userId, message, type = "info", payload = {} } = req.body;
    
    // Verify user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    // For moderators, check if they can send to this user
    if (req.user.role === "moderator") {
      // Check if user is in moderator's pole
      const pole = await Pole.findOne({ leader: req.user._id });
      if (!pole || !pole.members.includes(userId)) {
        return res.status(403).json({ message: "You can only send notifications to your pole members" });
      }
    }
    
    // Add sender info to payload
    const enhancedPayload = {
      ...payload,
      sender: `${req.user.firstName} ${req.user.lastName}`,
      senderRole: req.user.role,
      timestamp: new Date().toISOString()
    };
    
    const notification = await notifyUser(userId, message, type, enhancedPayload);
    
    res.json({ message: "Notification sent successfully", notification });
  } catch (error) {
    console.error("Failed to send notification:", error);
    res.status(500).json({ message: "Failed to send notification" });
  }
};

const sendBulkNotifications = async (req, res) => {
  try {
    const { userIds, message, type = "info", payload = {} } = req.body;
    
    // For moderators, verify all users are in their pole
    if (req.user.role === "moderator") {
      const pole = await Pole.findOne({ leader: req.user._id });
      if (!pole) {
        return res.status(404).json({ message: "No pole found for this moderator" });
      }
      
      // Check if all userIds are in the pole
      const invalidUsers = userIds.filter(userId => !pole.members.includes(userId));
      if (invalidUsers.length > 0) {
        return res.status(403).json({ 
          message: "You can only send notifications to your pole members",
          invalidUsers 
        });
      }
    }
    
    // Add sender info to payload
    const enhancedPayload = {
      ...payload,
      sender: `${req.user.firstName} ${req.user.lastName}`,
      senderRole: req.user.role,
      timestamp: new Date().toISOString()
    };
    
    const results = await notifyUsers(userIds, message, type, enhancedPayload);
    
    res.json({ 
      message: `Notifications sent to ${results.length} users`,
      count: results.length 
    });
  } catch (error) {
    console.error("Failed to send bulk notifications:", error);
    res.status(500).json({ message: "Failed to send notifications" });
  }
};

// Add to notificationController.js

const sendToPoleMembers = async (req, res) => {
  try {
    const { message, type = "info", payload = {} } = req.body;
    
    // Find the pole where current user is the leader
    const pole = await Pole.findOne({ leader: req.user._id });
    
    if (!pole) {
      return res.status(404).json({ message: "You are not assigned as a pole leader" });
    }
    
    // Get all member IDs including the leader
    const memberIds = [...pole.members];
    if (!memberIds.includes(req.user._id)) {
      memberIds.push(req.user._id);
    }
    
    // Add sender info to payload
    const enhancedPayload = {
      ...payload,
      sender: `${req.user.firstName} ${req.user.lastName}`,
      senderRole: req.user.role,
      pole: pole.name,
      timestamp: new Date().toISOString()
    };
    
    // Send notifications to all pole members
    const results = await notifyUsers(memberIds, message, type, enhancedPayload);
    
    res.json({ 
      message: `Notification sent to ${results.length} pole members`,
      count: results.length,
      pole: pole.name
    });
  } catch (error) {
    console.error("Failed to send notification to pole members:", error);
    res.status(500).json({ message: "Failed to send notification" });
  }
};
// Add to notificationController.js

const sendToSpecificUsers = async (req, res) => {
  try {
    const { userIds, message, type = "info", payload = {} } = req.body;
    
    if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
      return res.status(400).json({ message: "Please provide user IDs to send notification to" });
    }
    
    // Find the pole where current user is the leader
    const pole = await Pole.findOne({ leader: req.user._id });
    
    if (!pole) {
      return res.status(404).json({ message: "You are not assigned as a pole leader" });
    }
    
    // Check if all userIds are members of the pole
    const invalidUsers = [];
    const validUsers = [];
    
    for (const userId of userIds) {
      if (pole.members.some(memberId => memberId.toString() === userId.toString()) || 
          userId.toString() === req.user._id.toString()) {
        validUsers.push(userId);
      } else {
        invalidUsers.push(userId);
      }
    }
    
    if (invalidUsers.length > 0) {
      return res.status(403).json({ 
        message: "You can only send notifications to members of your pole",
        invalidUsers 
      });
    }
    
    // Add sender info to payload
    const enhancedPayload = {
      ...payload,
      sender: `${req.user.firstName} ${req.user.lastName}`,
      senderRole: req.user.role,
      pole: pole.name,
      timestamp: new Date().toISOString()
    };
    
    // Send notifications to specific users
    const results = await notifyUsers(validUsers, message, type, enhancedPayload);
    
    res.json({ 
      message: `Notification sent to ${results.length} users`,
      count: results.length
    });
  } catch (error) {
    console.error("Failed to send notification:", error);
    res.status(500).json({ message: "Failed to send notification" });
  }
};

module.exports = { getMyNotifications, markAsRead, broadcastNotification, sendNotificationToUser, sendBulkNotifications, sendToPoleMembers, sendToSpecificUsers };

