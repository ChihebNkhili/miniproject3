import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Container, 
  Stack, 
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  useTheme,
  useMediaQuery,
  Paper,
  Grid,
  Avatar,
  Chip,
  Tooltip,
  alpha,
  Badge,
  TextField,
} from "@mui/material";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NotificationBell from "./NotificationBell";
import Footer from "./Footer";
import ChatbotPopup from "./ChatbotPopup";
import { 
  Menu as MenuIcon,
  Home as HomeIcon,
  Event as EventIcon,
  Handshake as PartnersIcon,
  Forum as ForumIcon,
  Dashboard as DashboardIcon,
  AdminPanelSettings as AdminIcon,
  Login as LoginIcon,
  PersonAdd as JoinIcon,
  Logout as LogoutIcon,
  School as SchoolIcon,
} from "@mui/icons-material";
import { useState } from "react";

const navLinks = [
  { label: "Home", path: "/", icon: <HomeIcon fontSize="small" /> },
  { label: "Events", path: "/events", icon: <EventIcon fontSize="small" /> },
  { label: "Partners", path: "/partners", icon: <PartnersIcon fontSize="small" /> },
  { label: "Forum", path: "/forum", icon: <ForumIcon fontSize="small" /> },
];


const Layout = () => {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
  logout();
  navigate("/");
};
  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  const drawer = (
    <Box sx={{ width: 280 }} onClick={handleDrawerToggle}>
      <Box sx={{ p: 2, bgcolor: "primary.main", color: "white" }}>
        <Typography variant="h6" fontWeight={700}>
          <SchoolIcon sx={{ mr: 1, verticalAlign: "middle" }} />
          UniClub
        </Typography>
      </Box>
      <List sx={{ p: 2 }}>
        {navLinks.map((link) => (
          <ListItem key={link.path} disablePadding>
            <ListItemButton
              component={Link}
              to={link.path}
              selected={location.pathname === link.path}
              sx={{
                borderRadius: 1,
                mb: 0.5,
                "&.Mui-selected": {
                  bgcolor: "primary.light",
                  color: "primary.main",
                },
              }}
            >
              {link.icon}
              <ListItemText primary={link.label} sx={{ ml: 2 }} />
            </ListItemButton>
          </ListItem>
        ))}
        {user && (
          <>
            <Divider sx={{ my: 2 }} />
            <ListItem disablePadding>
              <ListItemButton
                component={Link}
                to="/dashboard"
                selected={location.pathname.startsWith("/dashboard")}
                sx={{
                  borderRadius: 1,
                  mb: 0.5,
                  "&.Mui-selected": {
                    bgcolor: "primary.light",
                    color: "primary.main",
                  },
                }}
              >
                <DashboardIcon fontSize="small" />
                <ListItemText primary="Dashboard" sx={{ ml: 2 }} />
              </ListItemButton>
            </ListItem>
            {isAdmin && (
              <ListItem disablePadding>
                <ListItemButton
                  component={Link}
                  to="/admin"
                  selected={location.pathname === "/admin"}
                  sx={{
                    borderRadius: 1,
                    mb: 0.5,
                    "&.Mui-selected": {
                      bgcolor: "primary.light",
                      color: "primary.main",
                    },
                  }}
                >
                  <AdminIcon fontSize="small" />
                  <ListItemText primary="Admin" sx={{ ml: 2 }} />
                </ListItemButton>
              </ListItem>
            )}
          </>
        )}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        {user ? (
          <Stack spacing={2}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Avatar
                src={user.profileImage}
                alt={user.firstName}
                sx={{ width: 40, height: 40 }}
              />
              <Box>
                <Typography variant="subtitle2" fontWeight={600}>
                  {user.firstName} {user.lastName}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user.email}
                </Typography>
              </Box>
            </Stack>
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleLogout}
              startIcon={<LogoutIcon />}
              fullWidth
            >
              Logout
            </Button>
          </Stack>
        ) : (
          <Stack spacing={1}>
            <Button
              component={Link}
              to="/login"
              variant="outlined"
              startIcon={<LoginIcon />}
              fullWidth
            >
              Login
            </Button>
            <Button
              component={Link}
              to="/register"
              variant="contained"
              startIcon={<JoinIcon />}
              fullWidth
            >
              Join Now
            </Button>
          </Stack>
        )}
      </Box>
    </Box>
  );
  
 

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Header */}
      <AppBar 
        position="sticky" 
        color="inherit" 
        elevation={0}
        sx={{
          borderBottom: "1px solid",
          borderColor: "divider",
          backdropFilter: "blur(20px)",
          backgroundColor: alpha(theme.palette.background.paper, 0.8),
        }}
      >
        <Toolbar sx={{ px: { xs: 2, md: 3 }, py: 1 }}>
          {/* Mobile Menu Button */}
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
            <SchoolIcon 
              sx={{ 
                mr: 1, 
                color: "primary.main",
                fontSize: 32,
              }} 
            />
            <Typography
              variant="h5"
              fontWeight={800}
              sx={{
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              UniClub
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Stack direction="row" spacing={1} sx={{ mx: 3 }}>
              {navLinks.map((link) => (
                <Tooltip key={link.path} title={link.label}>
                  <Button
                    component={Link}
                    to={link.path}
                    startIcon={link.icon}
                    sx={{
                      px: 2,
                      borderRadius: 2,
                      color: location.pathname === link.path 
                        ? "primary.main" 
                        : "text.secondary",
                      bgcolor: location.pathname === link.path 
                        ? "primary.50" 
                        : "transparent",
                      "&:hover": {
                        bgcolor: "primary.50",
                        transform: "translateY(-1px)",
                      },
                      transition: "all 0.2s",
                    }}
                  >
                    {link.label}
                  </Button>
                </Tooltip>
              ))}
              {user && (
                <Tooltip title="Dashboard">
                  <Button
                    component={Link}
                    to="/dashboard"
                    startIcon={<DashboardIcon />}
                    sx={{
                      px: 2,
                      borderRadius: 2,
                      color: location.pathname.startsWith("/dashboard") 
                        ? "primary.main" 
                        : "text.secondary",
                      bgcolor: location.pathname.startsWith("/dashboard") 
                        ? "primary.50" 
                        : "transparent",
                      "&:hover": {
                        bgcolor: "primary.50",
                        transform: "translateY(-1px)",
                      },
                      transition: "all 0.2s",
                    }}
                  >
                    Dashboard
                  </Button>
                </Tooltip>
              )}
              {isAdmin && (
                <Tooltip title="Admin Panel">
                  <Button
                    component={Link}
                    to="/admin"
                    startIcon={<AdminIcon />}
                    sx={{
                      px: 2,
                      borderRadius: 2,
                      color: location.pathname === "/admin" 
                        ? "error.main" 
                        : "text.secondary",
                      bgcolor: location.pathname === "/admin" 
                        ? "error.50" 
                        : "transparent",
                      "&:hover": {
                        bgcolor: "error.50",
                        transform: "translateY(-1px)",
                      },
                      transition: "all 0.2s",
                    }}
                  >
                    Admin
                  </Button>
                </Tooltip>
              )}
            </Stack>
          )}

          {/* User Actions */}
          <Stack direction="row" spacing={1} alignItems="center">
            {user && <NotificationBell />}
            {!isMobile && (
              <>
                {user ? (
                  <>
                    <Tooltip title="Profile">
                      <Chip
                        avatar={
                          <Avatar
                            src={user.profileImage}
                            alt={user.firstName}
                            sx={{ width: 32, height: 32 }}
                          />
                        }
                        label={`${user.firstName} ${user.lastName}`}
                        variant="outlined"
                        onClick={() => navigate("/profile")}
                        sx={{
                          cursor: "pointer",
                          borderRadius: 2,
                          px: 1,
                          "&:hover": {
                            bgcolor: "primary.50",
                            borderColor: "primary.main",
                          },
                        }}
                      />
                    </Tooltip>
                    <Tooltip title="Logout">
                      <IconButton
                        onClick={handleLogout}
                        sx={{
                          border: "1px solid",
                          borderColor: "divider",
                          borderRadius: 2,
                          "&:hover": {
                            bgcolor: "error.50",
                            borderColor: "error.main",
                            color: "error.main",
                          },
                        }}
                      >
                        <LogoutIcon />
                      </IconButton>
                    </Tooltip>
                  </>
                ) : (
                  <>
                    <Button
                      component={Link}
                      to="/login"
                      variant="outlined"
                      startIcon={<LoginIcon />}
                      sx={{ borderRadius: 2 }}
                    >
                      Login
                    </Button>
                    <Button
                      component={Link}
                      to="/register"
                      variant="contained"
                      startIcon={<JoinIcon />}
                      sx={{ 
                        borderRadius: 2,
                        background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: theme.shadows[8],
                        },
                        transition: "all 0.2s",
                      }}
                    >
                      Join Now
                    </Button>
                  </>
                )}
              </>
            )}
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        anchor="left"
        open={drawerOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 280 },
        }}
      >
        {drawer}
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flex: 1, bgcolor: "grey.50" }}>
        <Container maxWidth="xl" sx={{ py: 4 }}>
          <Outlet />
        </Container>
      </Box>
      <Footer />
      {/* Chatbot */}
      <ChatbotPopup />
    </Box>
  );
};

export default Layout;