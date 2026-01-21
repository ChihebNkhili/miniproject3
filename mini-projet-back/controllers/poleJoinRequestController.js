// controllers/poleJoinRequestController.js
const PoleJoinRequest = require("../models/poleJoinRequest");
const Pole = require("../models/pole");
const User = require("../models/user");
const { notifyUser, notifyUsers } = require("../services/notificationService");

// Member requests to join a pole
const requestToJoinPole = async (req, res) => {
  try {
    const { poleId } = req.params;
    const { message } = req.body;
    const userId = req.user._id;

    console.log(`User ${userId} requesting to join pole ${poleId}`);

    // Check if pole exists
    const pole = await Pole.findById(poleId);
    if (!pole) {
      return res.status(404).json({ message: "Pole not found" });
    }

    // Check if user is already a member of this pole
    if (pole.members.includes(userId)) {
      return res.status(400).json({ message: "You are already a member of this pole" });
    }

    // Check if user is already in the maximum number of poles (if there's a limit)
    const user = await User.findById(userId);
    if (user.poles && user.poles.length >= 3) { // Example limit: 3 poles max
      return res.status(400).json({ message: "You can only join up to 3 poles" });
    }

    // Check if there's already a pending request
    const existingRequest = await PoleJoinRequest.findOne({
      user: userId,
      pole: poleId,
      status: "pending"
    });

    if (existingRequest) {
      return res.status(400).json({ message: "You already have a pending request for this pole" });
    }

    // Create join request
    const joinRequest = await PoleJoinRequest.create({
      user: userId,
      pole: poleId,
      message: message || `Request to join ${pole.name}`,
      status: "pending"
    });

    // Get pole leader and HR users
    const poleLeader = await User.findById(pole.leader);
    const hrUsers = await User.find({ role: "human resources" });

    // Create notifications
    const notifications = [];

    // Notify pole leader
    if (poleLeader) {
      const leaderNotification = await notifyUser(
        poleLeader._id,
        `${user.firstName} ${user.lastName} has requested to join ${pole.name}`,
        "pole_join_request",
        {
          requestId: joinRequest._id,
          userId: userId,
          userName: `${user.firstName} ${user.lastName}`,
          poleId: poleId,
          poleName: pole.name,
          message: message,
          type: "join_request"
        }
      );
      notifications.push(leaderNotification);
    }

    // Notify HR users
    const hrUserIds = hrUsers.map(hr => hr._id);
    if (hrUserIds.length > 0) {
      const hrNotifications = await notifyUsers(
        hrUserIds,
        `${user.firstName} ${user.lastName} has requested to join ${pole.name}`,
        "pole_join_request",
        {
          requestId: joinRequest._id,
          userId: userId,
          userName: `${user.firstName} ${user.lastName}`,
          poleId: poleId,
          poleName: pole.name,
          message: message,
          type: "join_request"
        }
      );
      notifications.push(...hrNotifications);
    }

    // Populate response
    const populatedRequest = await PoleJoinRequest.findById(joinRequest._id)
      .populate("user", "firstName lastName email profileImage")
      .populate("pole", "name description");

    res.status(201).json({
      message: "Join request submitted successfully",
      request: populatedRequest,
      notificationsSent: notifications.length
    });

  } catch (error) {
    console.error("Failed to create join request:", error);
    res.status(500).json({ message: "Failed to create join request" });
  }
};

// Get member's own join requests
const getMyJoinRequests = async (req, res) => {
  try {
    const requests = await PoleJoinRequest.find({ user: req.user._id })
      .populate("pole", "name description")
      .populate("approvedBy", "firstName lastName")
      .populate("rejectedBy", "firstName lastName")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    console.error("Failed to fetch join requests:", error);
    res.status(500).json({ message: "Failed to fetch join requests" });
  }
};

// Get join requests for a specific pole (for moderators/HR)
const getPoleJoinRequests = async (req, res) => {
  try {
    const { poleId } = req.params;
    
    // Check if user has permission
    const pole = await Pole.findById(poleId);
    if (!pole) {
      return res.status(404).json({ message: "Pole not found" });
    }

    const isPoleLeader = pole.leader && pole.leader.toString() === req.user._id.toString();
    const isHR = req.user.role === "human resources";
    const isAdmin = req.user.role === "admin";

    if (!isPoleLeader && !isHR && !isAdmin) {
      return res.status(403).json({ message: "You don't have permission to view join requests for this pole" });
    }

    const requests = await PoleJoinRequest.find({ 
      pole: poleId, 
      status: "pending" 
    })
      .populate("user", "firstName lastName email profileImage role approved paid")
      .populate("pole", "name")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    console.error("Failed to fetch pole join requests:", error);
    res.status(500).json({ message: "Failed to fetch pole join requests" });
  }
};

// Approve a join request
const approveJoinRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    
    // Find the request
    const joinRequest = await PoleJoinRequest.findById(requestId)
      .populate("user", "firstName lastName")
      .populate("pole", "name leader members");

    if (!joinRequest) {
      return res.status(404).json({ message: "Join request not found" });
    }

    // Check permissions
    const isPoleLeader = joinRequest.pole.leader && 
      joinRequest.pole.leader.toString() === req.user._id.toString();
    const isHR = req.user.role === "human resources";
    const isAdmin = req.user.role === "admin";

    if (!isPoleLeader && !isHR && !isAdmin) {
      return res.status(403).json({ message: "You don't have permission to approve this request" });
    }

    // Update request status
    joinRequest.status = "approved";
    joinRequest.approvedBy = req.user._id;
    joinRequest.approvedAt = new Date();
    await joinRequest.save();

    // Add user to pole members
    if (!joinRequest.pole.members.includes(joinRequest.user._id)) {
      joinRequest.pole.members.push(joinRequest.user._id);
      await joinRequest.pole.save();
    }

    // Add pole to user's poles array
    const user = await User.findById(joinRequest.user._id);
    if (!user.poles.includes(joinRequest.pole._id)) {
      user.poles.push(joinRequest.pole._id);
      await user.save();
    }

    // Notify the user
    await notifyUser(
      joinRequest.user._id,
      `Your request to join ${joinRequest.pole.name} has been approved!`,
      "success",
      {
        poleId: joinRequest.pole._id,
        poleName: joinRequest.pole.name,
        approvedBy: `${req.user.firstName} ${req.user.lastName}`,
        approvedAt: joinRequest.approvedAt
      }
    );

    res.json({
      message: "Join request approved successfully",
      request: joinRequest
    });

  } catch (error) {
    console.error("Failed to approve join request:", error);
    res.status(500).json({ message: "Failed to approve join request" });
  }
};

// Reject a join request
const rejectJoinRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { reason } = req.body;
    
    // Find the request
    const joinRequest = await PoleJoinRequest.findById(requestId)
      .populate("user", "firstName lastName")
      .populate("pole", "name leader");

    if (!joinRequest) {
      return res.status(404).json({ message: "Join request not found" });
    }

    // Check permissions
    const isPoleLeader = joinRequest.pole.leader && 
      joinRequest.pole.leader.toString() === req.user._id.toString();
    const isHR = req.user.role === "human resources";
    const isAdmin = req.user.role === "admin";

    if (!isPoleLeader && !isHR && !isAdmin) {
      return res.status(403).json({ message: "You don't have permission to reject this request" });
    }

    // Update request status
    joinRequest.status = "rejected";
    joinRequest.rejectedBy = req.user._id;
    joinRequest.rejectedAt = new Date();
    await joinRequest.save();

    // Notify the user
    await notifyUser(
      joinRequest.user._id,
      `Your request to join ${joinRequest.pole.name} has been rejected.${reason ? ` Reason: ${reason}` : ''}`,
      "alert",
      {
        poleId: joinRequest.pole._id,
        poleName: joinRequest.pole.name,
        rejectedBy: `${req.user.firstName} ${req.user.lastName}`,
        rejectedAt: joinRequest.rejectedAt,
        reason: reason || "No reason provided"
      }
    );

    res.json({
      message: "Join request rejected",
      request: joinRequest
    });

  } catch (error) {
    console.error("Failed to reject join request:", error);
    res.status(500).json({ message: "Failed to reject join request" });
  }
};

// Cancel a join request (member can cancel their own request)
const cancelJoinRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    
    // Find the request
    const joinRequest = await PoleJoinRequest.findOne({
      _id: requestId,
      user: req.user._id,
      status: "pending"
    });

    if (!joinRequest) {
      return res.status(404).json({ message: "Pending join request not found" });
    }

    // Remove the request
    await joinRequest.deleteOne();

    res.json({
      message: "Join request cancelled successfully"
    });

  } catch (error) {
    console.error("Failed to cancel join request:", error);
    res.status(500).json({ message: "Failed to cancel join request" });
  }
};

module.exports = {
  requestToJoinPole,
  getMyJoinRequests,
  getPoleJoinRequests,
  approveJoinRequest,
  rejectJoinRequest,
  cancelJoinRequest
};