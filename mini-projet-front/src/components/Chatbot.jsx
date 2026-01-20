import { useEffect, useRef, useState } from "react";
import {
  Box,
  Paper,
  Stack,
  TextField,
  Typography,
  IconButton,
  Avatar,
  alpha,
  useTheme,
  Alert,
  Fade,
  Chip,
} from "@mui/material";
import { Send, Person, AutoAwesome, Bolt, ContentCopy } from "@mui/icons-material";
import api from "../services/api";

const TYPING_SPEED = 15;
const QUICK_QUESTIONS = ["Upcoming events?", "Find clubs", "Campus news", "Study groups"];

const Chatbot = () => {
  const theme = useTheme();
  const [messages, setMessages] = useState([
    { id: 1, from: "bot", text: "Hello! 👋 I'm your UniClub AI assistant. I can help you with events, clubs, campus updates, and more!", timestamp: new Date(), read: true },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const [inputExpanded, setInputExpanded] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const typeMessage = (text) =>
    new Promise((resolve) => {
      setIsTyping(true);
      let current = "";
      const chars = text.split("");
      const interval = setInterval(() => {
        if (!chars.length) {
          clearInterval(interval);
          setIsTyping(false);
          resolve();
          return;
        }
        current += chars.shift();
        setMessages((prev) => [...prev.slice(0, -1), { ...prev[prev.length - 1], text: current, timestamp: new Date() }]);
      }, TYPING_SPEED);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput("");
    setError(null);

    const newMessage = { id: messages.length + 1, from: "user", text: userMessage, timestamp: new Date(), read: true };
    setMessages((prev) => [...prev, newMessage, { id: messages.length + 2, from: "bot", text: "", timestamp: new Date(), read: false }]);

    try {
      const { data } = await api.post("/chat", { message: userMessage });
      setMessages((prev) =>
        prev.slice(0, -1).concat({ id: prev.length, from: "bot", text: "", timestamp: new Date(), read: false })
      );
      await typeMessage(data?.reply || "Thanks for your question! I'm looking that up for you...");
    } catch (err) {
      setError("Unable to connect. Please try again in a moment.");
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { id: prev.length, from: "bot", text: "I'm having trouble connecting right now. Please try again shortly!", timestamp: new Date(), read: true },
      ]);
      setIsTyping(false);
    }
  };

  const handleQuickQuestion = (question) => {
    setInput(question);
    setTimeout(() => handleSubmit({ preventDefault: () => {} }), 100);
  };

  const copyMessage = (text) => navigator.clipboard.writeText(text);

  return (
    
<Paper
  sx={{
    width: "100%",
    height: "calc(90vh - 80px)", // adjust dynamically to fit the popup
    display: "flex",
    flexDirection: "column",
    borderRadius: 0,
    overflow: "hidden",
    background: `linear-gradient(135deg, ${alpha(theme.palette.background.default, 0.97)}, ${alpha(theme.palette.background.paper, 0.98)})`,
    backdropFilter: "blur(10px)",
  }}
>
      <Box ref={containerRef} sx={{ flexGrow: 1, p: 3, overflowY: "auto", display: "flex", flexDirection: "column", gap: 2.5, background: "transparent" }}>
        {messages.map((msg) => (
          <Box key={msg.id} sx={{ alignSelf: msg.from === "user" ? "flex-end" : "flex-start", maxWidth: "85%", animation: "slideIn 0.3s ease", "@keyframes slideIn": { from: { opacity: 0, transform: `translateY(${msg.from === "user" ? "20px" : "-20px"})` }, to: { opacity: 1, transform: "translateY(0)" } } }}>
            <Stack direction="row" spacing={1.5} alignItems="flex-start">
              {msg.from === "bot" && <Avatar sx={{ width: 36, height: 36, bgcolor: alpha(theme.palette.primary.main, 0.15), color: theme.palette.primary.main, mt: 0.5 }}><AutoAwesome fontSize="small" /></Avatar>}
              <Box>
                <Box sx={{ px: 2.5, py: 1.8, borderRadius: 8, background: msg.from === "user" ? theme.palette.primary.main : "transparent", color: msg.from === "user" ? "#fff" : "text.primary" }}>
                  <Typography variant="body1" sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word", lineHeight: 1.6, fontWeight: msg.from === "user" ? 500 : 400 }}>{msg.text}</Typography>
                  {msg.from === "bot" && msg.text && (
                    <Stack direction="row" spacing={1} sx={{ mt: 1.5, justifyContent: "flex-end" }}>
                      <IconButton size="small" onClick={() => copyMessage(msg.text)} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main, width: 28, height: 28, "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.2) } }}>
                        <ContentCopy fontSize="small" />
                      </IconButton>
                    </Stack>
                  )}
                </Box>
                <Typography variant="caption" sx={{ opacity: 0.6, mt: 0.8, display: "block", textAlign: msg.from === "user" ? "right" : "left", px: 1 }}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </Typography>
              </Box>
              {msg.from === "user" && <Avatar sx={{ width: 36, height: 36, bgcolor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main, mt: 0.5 }}><Person fontSize="small" /></Avatar>}
            </Stack>
          </Box>
        ))}

        {isTyping && (
          <Stack direction="row" spacing={2} alignItems="center" sx={{ alignSelf: "flex-start", maxWidth: "85%", animation: "pulse 1.5s infinite" }}>
            <Avatar sx={{ width: 36, height: 36, bgcolor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main }}>
              <Bolt fontSize="small" />
            </Avatar>
            <Box sx={{ display: "flex", gap: 0.5 }}>
              {[0, 1, 2].map((i) => (
                <Box key={i} sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: theme.palette.primary.main, animation: `bounce 1.4s infinite ${i * 0.2}s`, "@keyframes bounce": { "0%, 60%, 100%": { transform: "translateY(0)" }, "30%": { transform: "translateY(-10px)" } } }} />
              ))}
            </Box>
            <Typography variant="body2" color="text.secondary">Thinking...</Typography>
          </Stack>
        )}

        {messages.length <= 2 && !isTyping && (
          <Fade in={true}>
            <Box sx={{ mt: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 1.5, display: "block" }}>Try asking:</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {QUICK_QUESTIONS.map((q, i) => (
                  <Chip key={i} label={q} onClick={() => handleQuickQuestion(q)} size="small" sx={{ bgcolor: alpha(theme.palette.primary.main, 0.08), color: theme.palette.primary.main, borderRadius: 4, fontWeight: 500, cursor: "pointer", transition: "all 0.2s ease", "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.15), transform: "translateY(-2px)" } }} />
                ))}
              </Stack>
            </Box>
          </Fade>
        )}
      </Box>

      {error && <Alert severity="error" sx={{ m: 2, borderRadius: 3, bgcolor: alpha(theme.palette.error.main, 0.05) }} onClose={() => setError(null)}>{error}</Alert>}

      <Box component="form" onSubmit={handleSubmit} sx={{ p: 2.5, borderTop: `1px solid ${alpha(theme.palette.divider, 0.15)}`, background: alpha(theme.palette.background.paper, 0.95) }}>
        <Stack direction="row" spacing={1.5} alignItems="flex-end">
          <TextField
            size="medium"
            fullWidth
            multiline
            maxRows={inputExpanded ? 6 : 3}
            placeholder="Message UniClub AI..."
            value={input}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSubmit(e); } }}
            onChange={(e) => { setInput(e.target.value); setInputExpanded(e.target.scrollHeight > 100); }}
            onFocus={() => setInputExpanded(true)}
            onBlur={() => { if (!input) setInputExpanded(false); }}
            sx={{
              "& .MuiOutlinedInput-root": { borderRadius: 3, background: alpha(theme.palette.background.paper, 0.9), border: `1px solid ${alpha(theme.palette.divider, 0.3)}`, transition: "all 0.3s ease", "&:hover": { background: alpha(theme.palette.background.paper, 0.95), borderColor: alpha(theme.palette.primary.main, 0.3) }, "&.Mui-focused": { background: "white", borderColor: theme.palette.primary.main, boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.15)}` }, "& textarea": { paddingTop: "12px", paddingBottom: "12px" } },
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            }}
          />
          <IconButton
            type="submit"
            disabled={!input.trim() || isTyping}
            sx={{
              bgcolor: input.trim() && !isTyping ? theme.palette.primary.main : alpha(theme.palette.action.disabled, 0.1),
              color: input.trim() && !isTyping ? "#fff" : alpha(theme.palette.action.disabled, 0.3),
              width: 48,
              height: 48,
              borderRadius: 3,
              transition: "all 0.2s ease",
              "&:hover:not(:disabled)": { bgcolor: theme.palette.primary.dark, transform: "translateY(-2px)", boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.3)}` },
            }}
          >
            <Send />
          </IconButton>
        </Stack>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block", textAlign: "center", opacity: 0.6 }}>
          Press Enter to send • Shift+Enter for new line
        </Typography>
      </Box>
    </Paper>
  );
};

export default Chatbot;
