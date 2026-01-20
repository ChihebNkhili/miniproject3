// pages/RegisterPage.jsx
import { useState, useEffect, useMemo } from "react";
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
  Chip,
  Divider,
  Fade,
  Zoom,
  CircularProgress,
  MenuItem,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  CheckCircle,
  ArrowBack,
  Rocket,
  People,
  Lightbulb,
  School,
  Person,
  Lock,
  Email,
  Phone,
} from "@mui/icons-material";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const INTERESTS_LIST = [
  "Technology","Business","Arts","Science","Sports","Music","Photography",
  "Writing","Design","Engineering","Mathematics","Physics","Biology","Chemistry",
  "Economics","Psychology","Philosophy","History","Languages","Volunteering",
];

const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    interests: [],
    phone: "",
    gender: "",
  });

  useEffect(() => {
    if (user) {
      const from = location.state?.from?.pathname || "/dashboard";
      navigate(from, { replace: true });
    }
  }, [user, navigate, location]);

  const passwordStrength = useMemo(() => {
    const password = formData.password;
    let score = 0;
    const requirements = {
      length: password.length >= 8,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password),
    };
    score = Object.values(requirements).filter(Boolean).length;
    return {
      score,
      requirements,
      strength:
        score === 5 ? "Very Strong" :
        score === 4 ? "Strong" :
        score === 3 ? "Good" :
        score === 2 ? "Weak" : "Very Weak",
      color:
        score === 5 ? "#4caf50" :
        score === 4 ? "#8bc34a" :
        score === 3 ? "#ffc107" :
        score === 2 ? "#ff9800" : "#f44336",
    };
  }, [formData.password]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    else if (formData.firstName.length < 2) newErrors.firstName = "First name must be at least 2 characters";

    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    else if (formData.lastName.length < 2) newErrors.lastName = "Last name must be at least 2 characters";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Please enter a valid email address";

    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/\s/g, ''))) newErrors.phone = "Enter a valid phone number";

  if (!formData.gender.trim()) newErrors.gender = "Gender is required";
  else if (!["male", "female"].includes(formData.gender.toLowerCase().trim())) newErrors.gender = "Please select Male or Female";

    if (!formData.password) newErrors.password = "Password is required";
    else if (passwordStrength.score < 3) newErrors.password = "Please choose a stronger password";

    if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm your password";
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validateForm()) return;

    setLoading(true);
    try {
      const { confirmPassword, ...submitData } = formData;
      submitData.gender = submitData.gender.toLowerCase();

      submitData.firstName = submitData.firstName.trim();
      submitData.lastName = submitData.lastName.trim();
      submitData.email = submitData.email.trim();
      submitData.phone = submitData.phone.trim();
      submitData.gender = submitData.gender.toLowerCase().trim();

      const result = await register(submitData);
      if (result.success) {
        setSuccessMessage(
          result.user?.role === "admin"
            ? "🎉 Welcome, Admin! Your account has been created with full access."
            : "✅ Registration successful! Please check your email to verify your account and wait for admin approval."
        );
        setFormData({
          firstName: "", lastName: "", email: "", password: "",
          confirmPassword: "", interests: [], phone: "", gender: "",
        });
      } else setServerError(result.message || "Registration failed");
    } catch (error) {
      setServerError(error.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (serverError) setServerError("");
  };

  const handleInterestToggle = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", position: "relative", overflow: "hidden", py: 4 }}>
      <Container maxWidth="lg">
        <Zoom in={true} timeout={800}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Fade in={true} timeout={1000}>
                <Box sx={{ color: "white", p: 3 }}>
                  <Stack spacing={3}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <School sx={{ fontSize: 48 }} />
                      <Typography variant="h2" fontWeight={800}>UniClub</Typography>
                    </Stack>
                    <Typography variant="h4" fontWeight={600}>Join Our Community</Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      Create an account to connect with students, join events, and explore opportunities that match your interests.
                    </Typography>
                  </Stack>
                </Box>
              </Fade>
            </Grid>

            <Grid item xs={12} md={6}>
              <Fade in={true} timeout={1000}>
                <Paper elevation={24} sx={{ p: { xs: 3, sm: 4 }, borderRadius: 4, background: "rgba(255, 255, 255, 0.95)", backdropFilter: "blur(10px)" }}>
                  <Stack spacing={3}>
                    <Stack spacing={1}>
                      <Typography variant="h4" fontWeight={700}>Create Account</Typography>
                      <Typography variant="body2" color="text.secondary">Join thousands of students in our community</Typography>
                    </Stack>

                    {serverError && <Alert severity="error" sx={{ borderRadius: 2 }}>{serverError}</Alert>}
                    {successMessage && <Alert severity="success" sx={{ borderRadius: 2 }}>{successMessage}</Alert>}

                    <Box component="form" onSubmit={handleSubmit} noValidate>
                      <Stack spacing={3}>
                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="First Name" value={formData.firstName} onChange={handleChange("firstName")} error={!!errors.firstName} helperText={errors.firstName} disabled={loading} InputProps={{ startAdornment: (<InputAdornment position="start"><Person color="action" /></InputAdornment>) }} />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="Last Name" value={formData.lastName} onChange={handleChange("lastName")} error={!!errors.lastName} helperText={errors.lastName} disabled={loading} InputProps={{ startAdornment: (<InputAdornment position="start"><Person color="action" /></InputAdornment>) }} />
                          </Grid>
                        </Grid>

                        <TextField fullWidth label="Email Address" type="email" value={formData.email} onChange={handleChange("email")} error={!!errors.email} helperText={errors.email} disabled={loading} InputProps={{ startAdornment: (<InputAdornment position="start"><Email color="action" /></InputAdornment>) }} />

                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}> <TextField fullWidth label="Phone Number" type="tel" value={formData.phone} onChange={handleChange("phone")} error={!!errors.phone} helperText={errors.phone} disabled={loading} InputProps={{ startAdornment: (<InputAdornment position="start"><Phone color="action" /></InputAdornment>) }} /> </Grid>
                        
                          <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            select
                            label="Gender"
                            value={formData.gender}
                            onChange={handleChange("gender")}
                            error={!!errors.gender}
                            helperText={errors.gender}
                            disabled={loading}
                          >
                            <MenuItem value="male">Male</MenuItem>
                            <MenuItem value="female">Female</MenuItem>
                          </TextField>
                        </Grid>
                        </Grid>

                        <TextField fullWidth label="Password" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleChange("password")} error={!!errors.password} helperText={errors.password} disabled={loading} InputProps={{ startAdornment: (<InputAdornment position="start"><Lock color="action" /></InputAdornment>), endAdornment: (<InputAdornment position="end"><IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment>) }} />

                        {formData.password && (
                          <Box>
                            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                              <Typography variant="caption" color="text.secondary">Password strength:</Typography>
                              <Typography variant="caption" fontWeight={600} sx={{ color: passwordStrength.color }}>{passwordStrength.strength}</Typography>
                            </Stack>
                            <Box sx={{ height: 4, width: "100%", bgcolor: "grey.200", borderRadius: 2, overflow: "hidden" }}>
                              <Box sx={{ height: "100%", width: `${(passwordStrength.score / 5) * 100}%`, bgcolor: passwordStrength.color, transition: "width 0.3s" }} />
                            </Box>
                            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>Use at least 8 characters with uppercase, lowercase, number, and special character</Typography>
                          </Box>
                        )}

                        <TextField fullWidth label="Confirm Password" type={showConfirmPassword ? "text" : "password"} value={formData.confirmPassword} onChange={handleChange("confirmPassword")} error={!!errors.confirmPassword} helperText={errors.confirmPassword} disabled={loading} InputProps={{ startAdornment: (<InputAdornment position="start"><Lock color="action" /></InputAdornment>), endAdornment: (<InputAdornment position="end"><IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end" size="small">{showConfirmPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment>) }} />

                        <Box>
                          <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>Select your interests ({formData.interests.length} selected)</Typography>
                          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, maxHeight: 150, overflowY: "auto", p: 1, border: "1px solid", borderColor: "divider", borderRadius: 2 }}>
                            {INTERESTS_LIST.map((interest) => (
                              <Chip key={interest} label={interest} size="small" onClick={() => handleInterestToggle(interest)} color={formData.interests.includes(interest) ? "primary" : "default"} variant={formData.interests.includes(interest) ? "filled" : "outlined"} sx={{ transition: "all 0.2s", "&:hover": { transform: "translateY(-1px)" } }} />
                            ))}
                          </Box>
                        </Box>

                        <Button type="submit" variant="contained" size="large" fullWidth disabled={loading} sx={{ py: 1.5, borderRadius: 2, background: "linear-gradient(45deg, #667eea, #764ba2)", "&:hover": { transform: "translateY(-2px)", boxShadow: "0 8px 25px rgba(102, 126, 234, 0.4)" }, transition: "all 0.3s" }}>
                          {loading ? <CircularProgress size={24} color="inherit" /> : "Create Account"}
                        </Button>

                        <Divider>
                          <Typography variant="caption" color="text.secondary">Already have an account?</Typography>
                        </Divider>

                        <Button component={Link} to="/login" variant="outlined" fullWidth sx={{ borderRadius: 2 }} startIcon={<ArrowBack />}>Sign In Instead</Button>
                      </Stack>
                    </Box>

                    <Typography variant="caption" color="text.secondary" align="center">By creating an account, you agree to our Terms of Service and Privacy Policy</Typography>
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

export default RegisterPage;
