import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { useAuth } from "../context/AuthContext";

const RegisterPage = () => {
  const { register, isAuthenticated } = useAuth();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    department: "",
    interests: "",
  });
  const [status, setStatus] = useState({ type: null, message: null });
  const navigate = useNavigate();

  if (isAuthenticated) {
    // Route-level protection: logged-in users should not access /register
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setStatus({ type: null, message: null });
      const response = await register({
        ...form,
        interests: form.interests
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      });
      let message = "Account created! You can log in now. Please verify your email within 24 hours to keep your account active.";
      if (response?.data?.warning) {
        message += ` ${response.data.warning}`;
      }
      setStatus({ type: "success", message });
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      setStatus({ type: "error", message: err.response?.data?.message || "Registration failed" });
    }
  };

  return (
    <Paper sx={{ maxWidth: 640, mx: "auto", p: 4 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Create your club account
      </Typography>
      {status.message && <Alert severity={status.type}>{status.message}</Alert>}
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <Stack spacing={2}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="First name"
              required
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            />
            <TextField
              label="Last name"
              required
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            />
          </Stack>
          <TextField
            label="Email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <TextField
            label="Password (10+ chars, upper/lower/number/special)"
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <TextField
            label="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          />
          <TextField
            label="Interests (comma separated)"
            value={form.interests}
            onChange={(e) => setForm({ ...form, interests: e.target.value })}
          />
          <Button type="submit" variant="contained" size="large">
            Register
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
};

export default RegisterPage;

