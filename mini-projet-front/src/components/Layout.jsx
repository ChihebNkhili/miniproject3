import { AppBar, Toolbar, Typography, Button, Box, Container, Stack } from "@mui/material";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NotificationBell from "./NotificationBell";
import ChatbotPopup from "./ChatbotPopup";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
  { label: "Partners", path: "/partners" },
  { label: "Forum", path: "/forum" },
];

const Layout = () => {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();

  return (
    <>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: "1px solid #e2e8f0" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="h6" fontWeight={700} color="primary">
              UniClub
            </Typography>
            {navLinks.map((link) => (
              <Button
                key={link.path}
                component={Link}
                to={link.path}
                color={location.pathname === link.path ? "primary" : "inherit"}
              >
                {link.label}
              </Button>
            ))}
            {user && (
              <Button
                component={Link}
                to="/dashboard"
                color={location.pathname.startsWith("/dashboard") ? "primary" : "inherit"}
              >
                Dashboard
              </Button>
            )}
            
            {isAdmin && (
              <Button component={Link} to="/admin" color={location.pathname === "/admin" ? "primary" : "inherit"}>
                Admin
              </Button>
            )}
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            {user && <NotificationBell />}
            {user ? (
              <>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  <img
                  src={user.profileImage}
                  alt={user.firstName}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    verticalAlign: "middle",
                    marginRight: 6
                  }}
                />
                 {user.firstName} {user.lastName}
                </Typography>
                <Button variant="outlined" color="secondary" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button component={Link} to="/login">
                  Login
                </Button>
                <Button component={Link} to="/register" variant="contained">
                  Join Now
                </Button>
              </>
            )}
          </Stack>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ minHeight: "100vh", background: "linear-gradient(180deg,#f8fafc,#f1f5f9)" }}>
        <Container sx={{ py: 6 }}>
          <Outlet />
        </Container>
      </Box>
      {/* Chatbot popup lives at the layout level so it's available on all pages.
          It only renders for authenticated users (handled inside the component). */}
      <ChatbotPopup />
    </>
  );
};

export default Layout;

