// ChatbotPopup.jsx - Normal Border-Radius Version
import { useState, useEffect } from "react";
import {
  Box,
  Fab,
  Paper,
  Slide,
  Zoom,
  Stack,
  Typography,
  Avatar,
  IconButton,
  alpha,
  useTheme,
  Badge,
  Menu,
  MenuItem,
  ListItemIcon,
  Chip,
  Fade,
} from "@mui/material";
import { Chat, Close, AutoAwesome, ExpandMore, ExpandLess, KeyboardVoice } from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import Chatbot from "./Chatbot";

const ICON_OPTIONS = [
  { icon: <AutoAwesome />, label: "Magic", color: "secondary" },
];

const ChatbotPopup = () => {
  const theme = useTheme();
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState(ICON_OPTIONS[0]);
  const [iconMenuAnchor, setIconMenuAnchor] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

  if (!isAuthenticated) return null;

  return (
    <>
      <Slide direction="up" in={open} mountOnEnter unmountOnExit>
        <Box
  sx={{
    position: "fixed",
    top: minimized ? "auto" : "10vh",
    bottom: minimized ? 24 : "auto", 
    right: 24,
    width: minimized ? 300 : 420,
    maxHeight: "85vh", 
    display: "flex",
    flexDirection: "column",
    zIndex: theme.zIndex.modal + 1,
    borderRadius: 4,
    overflow: "hidden",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: `0 24px 80px ${alpha(theme.palette.primary.main, 0.25)}`,
    backdropFilter: "blur(20px)",
    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
    transform: isHovering && !minimized ? "translateY(-8px)" : "none",
  }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {minimized ? (
            <Paper
              onClick={() => setMinimized(false)}
              sx={{
                p: 2,
                display: "flex",
                alignItems: "center",
                gap: 2,
                cursor: "pointer",
                background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.95)}, ${alpha(theme.palette.secondary.main, 0.9)})`,
                color: "#fff",
                borderRadius: 4, // small radiussend
                transition: "all 0.3s ease",
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: `0 20px 48px ${alpha(theme.palette.primary.main, 0.35)}`,
                },
              }}
            >
              <Avatar
                sx={{
                  width: 44,
                  height: 44,
                  bgcolor: alpha('#fff', 0.2),
                  color: '#fff',
                  border: `2px solid ${alpha('#fff', 0.4)}`,
                }}
              >
                {selectedIcon.icon}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1" fontWeight={700} sx={{ opacity: 0.95 }}>
                  UniClub AI
                </Typography>
              </Box>
              <ExpandLess sx={{ opacity: 0.8 }} />
            </Paper>
          ) : (
            <>
              <Paper
                sx={{
                  p: 2.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.98)}, ${alpha(theme.palette.secondary.main, 0.95)})`,
                  color: "#fff",
                  borderBottom: `1px solid ${alpha('#fff', 0.1)}`,
                  borderRadius: 4, // small radius
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    onClick={(e) => setIconMenuAnchor(e.currentTarget)}
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: alpha('#fff', 0.2),
                      color: '#fff',
                      border: `2px solid ${alpha('#fff', 0.4)}`,
                      cursor: 'pointer',
                      borderRadius: 4, // small radius
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {selectedIcon.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight={900} sx={{   opacity: 0.95 }}>
                      UniClub AI
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={1}>
                  <IconButton size="small" onClick={() => setMinimized(true)} sx={{ color: "#fff", bgcolor: alpha('#fff', 0.1) }}>
                    <ExpandMore />
                  </IconButton>
                  <IconButton size="small" onClick={() => setOpen(false)} sx={{ color: "#fff", bgcolor: alpha('#fff', 0.1) }}>
                    <Close />
                  </IconButton>
                </Stack>
              </Paper>

              <Menu
                anchorEl={iconMenuAnchor}
                open={Boolean(iconMenuAnchor)}
                onClose={() => setIconMenuAnchor(null)}
                PaperProps={{ sx: { borderRadius: 4 } }} // small radius
              >
                {ICON_OPTIONS.map((option) => (
                  <MenuItem key={option.label} onClick={() => setSelectedIcon(option)} sx={{ borderRadius: 2 }}>
                    <ListItemIcon>{option.icon}</ListItemIcon>
                    <Typography variant="body2">{option.label}</Typography>
                  </MenuItem>
                ))}
              </Menu>

              <Fade in={showWelcome}>
                <Box sx={{ p: 2, textAlign: 'center', background: alpha(theme.palette.success.light, 0.1), borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    <AutoAwesome fontSize="inherit" sx={{ mr: 0.5, verticalAlign: 'middle' }} />
                    Ask me about events, clubs, or campus life!
                  </Typography>
                </Box>
              </Fade>

              <Chatbot />
            </>
          )}
        </Box>
      </Slide>

      <Zoom in={!open} timeout={400}>
        <Fab
  onClick={() => setOpen(true)}
  sx={{
    position: "fixed",
    marginTop:"500px",
    bottom: 24,
    right: 24,
    width: 64,
    height: 64,
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    color: "#f0f0f6",
    borderRadius: 4,
  }}
>
  <Badge color="error">
    <AutoAwesome sx={{ fontSize: 28 }} />
  </Badge>
</Fab>

      </Zoom>
    </>
  );
};

export default ChatbotPopup;
