const express = require("express");
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const { authenticate } = require("../middleware/auth");

const router = express.Router();

router.post("/", authenticate, async (req, res) => {
  const { message } = req.body;

  if (!message) return res.json({ reply: "Send a message!" });

  try {
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "mistral", prompt: message, stream: false })
    });

    const data = await response.json();
    res.json({ reply: data.response });
  } catch (err) {
    console.error("AI error:", err);
    res.status(500).json({ reply: "Something went wrong with the AI." });
  }
});

module.exports = router;
