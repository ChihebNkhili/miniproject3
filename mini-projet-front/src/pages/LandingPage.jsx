import { Box, Button, Grid, Stack, Typography, Card, CardContent } from "@mui/material";
import { Link } from "react-router-dom";

const highlights = [
  { title: "Real-time Updates", description: "Stay synced with Socket.IO powered notifications." },
  { title: "Smart Recommendations", description: "Personalized events based on your interests." },
  { title: "Gamified Experience", description: "Earn badges as you participate and contribute." },
];

const LandingPage = () => (
  <Box>
    <Grid container spacing={4} alignItems="center">
      <Grid item xs={12} md={6}>
        <Typography variant="overline" color="primary">
          Intelligent Club Platform
        </Typography>
        <Typography variant="h2" sx={{ mt: 2, mb: 2 }}>
          Manage members, events, and partnerships with style.
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Built with MERN + Socket.IO, the platform delivers a premium, modern experience for admins, moderators,
          members, and guests.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <Button component={Link} to="/register" variant="contained" size="large">
            Get started
          </Button>
          <Button component={Link} to="/events" variant="outlined" size="large">
            Explore events
          </Button>
        </Stack>
      </Grid>
      <Grid item xs={12} md={6}>
        <Box
          sx={{
            borderRadius: 6,
            p: 4,
            background: "linear-gradient(135deg,#1e3a8a,#2563eb)",
            color: "white",
            minHeight: 320,
          }}
        >
          <Typography variant="h4" sx={{ mb: 2 }}>
            Live Club Pulse
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.8 }}>
            • 3 upcoming events this month
            <br />• 12 partners on board
            <br />• 150+ verified members
          </Typography>
        </Box>
      </Grid>
    </Grid>
    <Grid container spacing={3} sx={{ mt: 4 }}>
      {highlights.map((item) => (
        <Grid item xs={12} md={4} key={item.title}>
          <Card>
            <CardContent>
              <Typography variant="h6">{item.title}</Typography>
              <Typography color="text.secondary">{item.description}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default LandingPage;

