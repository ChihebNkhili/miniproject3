const express = require("express");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

// Placeholder chatbot endpoint.
// Frontend calls: POST /api/chat with { message }
// Later you can connect this to a real chatbot/LLM service or your own logic.

router.post("/", authenticate, async (req, res) => {
  const { message } = req.body || {};

  // Very simple dummy behaviour for now
  const reply =
    message && typeof message === "string"
      ? `You said: "${message}". Imagine I'm a super-smart assistant giving you tailored club recommendations here.`
      : "Hello! Ask me about upcoming events, badges, or forum activity and I'll try to help.";

  res.json({ reply });
});

module.exports = router;


