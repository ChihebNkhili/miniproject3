import { useEffect, useRef, useState } from "react";
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import api from "../services/api";

// Simple dashboard chatbot with a "cursor typing" effect.
// The backend hook is POST /api/chat, which currently returns a dummy response.
// You can later connect this to a real chatbot or LLM service.

const TYPING_SPEED = 30; // ms per character

const Chatbot = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm your UniClub assistant. Ask me anything about events, badges, or the forum." },
  ]);
  const [error, setError] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const containerRef = useRef(null);

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const typeOutMessage = (baseText) =>
    new Promise((resolve) => {
      setIsTyping(true);
      let current = "";
      const chars = baseText.split("");

      const interval = setInterval(() => {
        if (!chars.length) {
          clearInterval(interval);
          setIsTyping(false);
          resolve();
          return;
        }
        current += chars.shift();
        setMessages((prev) => [...prev.slice(0, -1), { from: "bot", text: current }]);
      }, TYPING_SPEED);
    });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput("");
    setError(null);

    // Push user message
    setMessages((prev) => [...prev, { from: "user", text: userMessage }]);

    // Add placeholder bot message that will be updated by the typing effect
    setMessages((prev) => [...prev, { from: "bot", text: "" }]);

    try {
      // Backend hook: POST /api/chat
      const { data } = await api.post("/chat", { message: userMessage });
      const botText = data?.reply || "I'm not sure how to answer that yet, but more intelligence is coming soon!";
      await typeOutMessage(botText);
    } catch (err) {
      setError(err.response?.data?.message || "Chatbot is temporarily unavailable");
      // Fallback message without typing effect
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { from: "bot", text: "Sorry, I couldn't reach the chatbot service. Please try again later." },
      ]);
      setIsTyping(false);
    }
  };

  return (
    <Paper sx={{ p: 2, height: 360, display: "flex", flexDirection: "column" }}>
      <Typography variant="h6" sx={{ mb: 1 }}>
        Club Chatbot
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 1 }}>
          {error}
        </Alert>
      )}
      <Box
        ref={containerRef}
        sx={{
          flexGrow: 1,
          overflowY: "auto",
          mb: 1,
          p: 1,
          borderRadius: 1,
          border: "1px solid #e2e8f0",
          backgroundColor: "#f8fafc",
        }}
      >
        <Stack spacing={1}>
          {messages.map((msg, index) => (
            <Box
              key={index}
              sx={{
                alignSelf: msg.from === "user" ? "flex-end" : "flex-start",
                maxWidth: "80%",
                px: 1.5,
                py: 1,
                borderRadius: 2,
                backgroundColor: msg.from === "user" ? "#6366f1" : "white",
                color: msg.from === "user" ? "white" : "text.primary",
                boxShadow: msg.from === "bot" ? 1 : 0,
                fontSize: 14,
              }}
            >
              {msg.text}
            </Box>
          ))}
          {isTyping && (
            <Box
              sx={{
                alignSelf: "flex-start",
                px: 1.5,
                py: 1,
                borderRadius: 2,
                backgroundColor: "white",
                boxShadow: 1,
                fontSize: 14,
                fontFamily: "monospace",
              }}
            >
              {/* Simple "cursor" indicator while typing */}
              Thinking<span className="cursor">|</span>
            </Box>
          )}
        </Stack>
      </Box>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack direction="row" spacing={1}>
          <TextField
            size="small"
            fullWidth
            placeholder="Ask about events, badges, or partners..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button type="submit" variant="contained" disabled={!input.trim() || isTyping}>
            Send
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
};

export default Chatbot;


