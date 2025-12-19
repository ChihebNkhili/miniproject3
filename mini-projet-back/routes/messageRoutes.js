const express = require("express");
const { authenticate } = require("../middleware/auth");
const { getIO } = require("../config/socket");

const router = express.Router();

// In-memory storage for demo purposes.
// For production, replace with a MongoDB model and persist messages.
const messages = [];

// GET /api/messages - list all group messages
router.get("/", authenticate, (req, res) => {
  // Newest last
  res.json(messages);
});

// POST /api/messages - create a new group message
router.post("/", authenticate, (req, res) => {
  const { text } = req.body || {};
  if (!text || typeof text !== "string") {
    return res.status(400).json({ message: "Text is required" });
  }

  const now = new Date();
  const message = {
    id: `${now.getTime()}-${req.user._id.toString()}`,
    userId: req.user._id.toString(),
    senderName: `${req.user.firstName} ${req.user.lastName}`,
    text: text.trim(),
    createdAt: now.toISOString(),
  };

  messages.push(message);

  // Broadcast to all connected clients via Socket.io
  try {
    const io = getIO();
    io.emit("message:new", message);
  } catch {
    // If socket is not initialized, we still return success for HTTP clients.
  }

  res.status(201).json(message);
});

module.exports = router;


