import { useState } from "react";
import { Box, Fab, Paper } from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";
import { useAuth } from "../context/AuthContext";
import Chatbot from "./Chatbot";

// Floating chatbot popup similar to Facebook Messenger.
// Bottom-right, collapsible, only visible for authenticated users.

const ChatbotPopup = () => {
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);

  if (!isAuthenticated) return null;

  return (
    <>
      {/* Popup window */}
      {open && (
        <Box
          sx={{
            position: "fixed",
            bottom: 88,
            right: 24,
            width: 360,
            maxWidth: "100vw",
            zIndex: (theme) => theme.zIndex.modal,
          }}
        >
          <Paper elevation={6} sx={{ borderRadius: 3, overflow: "hidden" }}>
            <Chatbot />
          </Paper>
        </Box>
      )}

      {/* Toggle button */}
      <Fab
        color="primary"
        aria-label="chat"
        onClick={() => setOpen((prev) => !prev)}
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: (theme) => theme.zIndex.modal,
        }}
      >
        {open ? <CloseIcon /> : <ChatIcon />}
      </Fab>
    </>
  );
};

export default ChatbotPopup;


