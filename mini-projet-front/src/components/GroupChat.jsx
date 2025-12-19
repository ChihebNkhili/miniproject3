import { useEffect, useRef, useState } from "react";
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";

// Real-time group messaging widget for all logged-in members.
// Uses:
// - HTTP: GET /api/messages, POST /api/messages
// - Socket.io: listens for "message:new" events broadcast by the server

const GroupChat = () => {
  const { user } = useAuth();
  const socket = useSocket();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);

  // Initial load of existing messages
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const { data } = await api.get("/messages");
        setMessages(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load messages");
      }
    };
    loadMessages();
  }, []);

  // Listen for real-time new messages from Socket.io
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (message) => {
      setMessages((prev) => [...prev, message]);
    };

    socket.on("message:new", handleNewMessage);

    return () => {
      socket.off("message:new", handleNewMessage);
    };
  }, [socket]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!text.trim() || loading) return;

    try {
      setLoading(true);
      setError(null);
      await api.post("/messages", { text: text.trim() });
      setText("");
      // New message will also arrive via socket "message:new"
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 2, height: 360, display: "flex", flexDirection: "column" }}>
      <Typography variant="h6" sx={{ mb: 1 }}>
        Member Group Chat
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 1 }}>
          {error}
        </Alert>
      )}
      <Box
        ref={listRef}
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
          {messages.map((msg) => (
            <Box
              key={msg.id}
              sx={{
                alignSelf: msg.userId === user?._id ? "flex-end" : "flex-start",
                maxWidth: "90%",
                px: 1.5,
                py: 1,
                borderRadius: 2,
                backgroundColor: msg.userId === user?._id ? "#0ea5e9" : "white",
                color: msg.userId === user?._id ? "white" : "text.primary",
                boxShadow: 1,
                fontSize: 13,
              }}
            >
              <Typography variant="caption" sx={{ display: "block", opacity: 0.8 }}>
                {msg.senderName} • {new Date(msg.createdAt).toLocaleTimeString()}
              </Typography>
              <Typography variant="body2">{msg.text}</Typography>
            </Box>
          ))}
          {messages.length === 0 && (
            <Typography variant="body2" color="text.secondary">
              No messages yet. Say hi to your fellow members!
            </Typography>
          )}
        </Stack>
      </Box>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack direction="row" spacing={1}>
          <TextField
            size="small"
            fullWidth
            placeholder="Type a message to the group..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Button type="submit" variant="contained" disabled={!text.trim() || loading}>
            Send
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
};

export default GroupChat;


