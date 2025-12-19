import { useEffect, useState } from "react";
import { Grid, Typography, Stack, Card, CardContent, Button } from "@mui/material";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import StatCard from "../components/StatCard";
import EventCard from "../components/EventCard";
import GroupChat from "../components/GroupChat";

const DashboardPage = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [{ data: eventsData }, { data: recs }] = await Promise.all([
        api.get("/events"),
        api.get("/events/me/recommendations/list"),
      ]);
      setEvents(eventsData.slice(0, 3));
      setRecommendations(recs);
    };
    if (user) {
      fetchData();
    }
  }, [user]);

  return (
    <Stack spacing={4}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <div>
          <Typography variant="h4">Welcome back, {user?.firstName}</Typography>
          <Typography color="text.secondary">Here's what's happening with the club today.</Typography>
        </div>
        <Button component={Link} to="/events" variant="contained">
          View all events
        </Button>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <StatCard label="Badge count" value={user?.badges?.length || 0} accent="#6366f1" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard label="Events attended" value={user?.stats?.eventsAttended || 0} accent="#f97316" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard label="Forum posts" value={user?.stats?.postsCreated || 0} accent="#0ea5e9" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h5">Recommended for you</Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {recommendations.map((event) => (
                  <Grid item xs={12} md={6} key={event._id}>
                    <EventCard event={event} disableAction />
                  </Grid>
                ))}
                {recommendations.length === 0 && (
                  <Grid item xs={12}>
                    <Typography color="text.secondary">
                      Add interests to your profile to see custom picks.
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          {/* Real-time group messaging widget for members */}
          <GroupChat />
        </Grid>
      </Grid>

      <Card>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Upcoming events
          </Typography>
          <Grid container spacing={2}>
            {events.map((event) => (
              <Grid item xs={12} md={4} key={event._id}>
                <EventCard event={event} disableAction />
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Stack>
  );
};

export default DashboardPage;

