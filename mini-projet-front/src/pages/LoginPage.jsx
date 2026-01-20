import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Grid,
  IconButton,
  InputAdornment,
  Alert,
  Fade,
  Zoom,
  CircularProgress,
  Link as MuiLink,
  Divider,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Login as LoginIcon,
  School,
  Rocket,
  People,
  Lightbulb,
  Email,
  Lock,
  ArrowForward,
} from "@mui/icons-material";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (user) {
      const from = location.state?.from?.pathname || "/dashboard";
      navigate(from, { replace: true });
    }
  }, [user, navigate, location]);

  useEffect(() => {
    if (location.state?.message) {
      setServerError("");
    }
  }, [location.state]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Please enter a valid email address";
    if (!formData.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validateForm()) return;
    setLoading(true);
    try {
      const result = await login(formData);
      if (!result.success) setServerError(result.message || "Login failed");
    } catch (error) {
      setServerError(error?.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (serverError) setServerError("");
  };

  const handleForgotPassword = () => navigate("/forgot-password");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        position: "relative",
        overflow: "hidden",
        py: 4,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        {Array.from({ length: 30 }).map((_, i) => {
          const left = `${Math.random() * 100}%`;
          const top = `${Math.random() * 100}%`;
          const size = Math.random() * 3 + 1;
          const duration = Math.random() * 15 + 5;
          const rotate = Math.random() * 360;
          return (
            <Box
              key={i}
              sx={{
                position: "absolute",
                width: size,
                height: size,
                background: "rgba(255, 255, 255, 0.2)",
                borderRadius: "50%",
                top,
                left,
                animation: `float-${i} ${duration}s linear infinite`,
                [`@keyframes float-${i}`]: {
                  "0%": { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                  "100%": { transform: `translateY(-500px) rotate(${rotate}deg)`, opacity: 0 },
                },
              }}
            />
          );
        })}
      </Box>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Zoom in timeout={800}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Fade in timeout={1000}>
                <Box sx={{ color: "white", p: 3 }}>
                  <Stack spacing={3}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <School sx={{ fontSize: 48 }} />
                      <Typography variant="h2" fontWeight={800}>
                        UniClub
                      </Typography>
                    </Stack>

                    <Typography variant="h4" fontWeight={600}>
                      Welcome Back!
                    </Typography>

                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      Sign in to access your dashboard, join events, and connect with fellow students.
                    </Typography>

                    <Stack spacing={2} sx={{ mt: 4 }}>
                      {[
                        { icon: <People />, text: "Connect with your community" },
                        { icon: <Lightbulb />, text: "Access exclusive resources" },
                        { icon: <Rocket />, text: "Manage your events and activities" },
                      ].map((item, index) => (
                        <Stack key={index} direction="row" spacing={2} alignItems="center">
                          <Box sx={{ p: 1, borderRadius: 2, bgcolor: "rgba(255, 255, 255, 0.1)" }}>{item.icon}</Box>
                          <Typography variant="body1">{item.text}</Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Stack>
                </Box>
              </Fade>
            </Grid>

            <Grid item xs={12} md={6}>
              <Fade in timeout={1000}>
                <Paper
                  elevation={24}
                  sx={{
                    p: { xs: 3, sm: 4 },
                    borderRadius: 4,
                    background: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(10px)",
                    position: "relative",
                    overflow: "hidden",
                    animation: "floatCard 6s ease-in-out infinite",
                    "@keyframes floatCard": {
                      "0%, 100%": { transform: "translateY(0)" },
                      "50%": { transform: "translateY(-10px)" },
                    },
                  }}
                >
                  <Box sx={{ position: "absolute", top: 0, right: 0, width: 100, height: 100, background: "linear-gradient(45deg, #667eea, #764ba2)", clipPath: "polygon(100% 0, 0 0, 100% 100%)", opacity: 0.1 }} />

                  <Stack spacing={3}>
                    <Stack spacing={1}>
                      <Typography variant="h4" fontWeight={700}>
                        Sign In
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Enter your credentials to access your account
                      </Typography>
                    </Stack>

                    {location.state?.message && (
                      <Alert severity="success" sx={{ borderRadius: 2 }}>
                        {location.state.message}
                      </Alert>
                    )}

                    {serverError && (
                      <Alert severity="error" sx={{ borderRadius: 2 }}>
                        {serverError}
                      </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit} noValidate>
                      <Stack spacing={3}>
                        <TextField
                          fullWidth
                          label="Email Address"
                          type="email"
                          value={formData.email}
                          onChange={handleChange("email")}
                          error={!!errors.email}
                          helperText={errors.email}
                          disabled={loading}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Email color="action" />
                              </InputAdornment>
                            ),
                          }}
                        />

                        <TextField
                          fullWidth
                          label="Password"
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={handleChange("password")}
                          error={!!errors.password}
                          helperText={errors.password}
                          disabled={loading}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Lock color="action" />
                              </InputAdornment>
                            ),
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton onClick={() => setShowPassword((s) => !s)} edge="end" size="small">
                                  {showPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />

                        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                          <MuiLink component="button" type="button" variant="body2" onClick={handleForgotPassword} sx={{ textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                            Forgot password?
                          </MuiLink>
                        </Box>

                        <Button type="submit" variant="contained" size="large" fullWidth disabled={loading} startIcon={loading ? null : <LoginIcon />} sx={{ py: 1.5, borderRadius: 2, background: "linear-gradient(45deg, #667eea, #764ba2)", "&:hover": { transform: "translateY(-2px)", boxShadow: "0 8px 25px rgba(102, 126, 234, 0.4)" }, transition: "all 0.3s" }}>
                          {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
                        </Button>
                      </Stack>
                    </Box>

                    <Divider>
                      <Typography variant="caption" color="text.secondary">
                        New to UniClub?
                      </Typography>
                    </Divider>

                    <Button component={Link} to="/register" variant="outlined" fullWidth sx={{ borderRadius: 2 }} endIcon={<ArrowForward />}>
                      Create Account
                    </Button>

                    <Alert severity="info" sx={{ borderRadius: 2, bgcolor: "primary.50", border: "1px solid", borderColor: "primary.100" }}>
                      <Typography variant="caption">Note: New accounts require admin approval before full access.</Typography>
                    </Alert>
                  </Stack>
                </Paper>
              </Fade>
            </Grid>
          </Grid>
        </Zoom>
      </Container>
    </Box>
  );
};

export default LoginPage;
