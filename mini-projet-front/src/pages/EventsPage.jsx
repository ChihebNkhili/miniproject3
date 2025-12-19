import { useEffect, useState } from "react";
import { Grid, Typography, Alert } from "@mui/material";
import api from "../services/api";
import EventCard from "../components/EventCard";
import { useAuth } from "../context/AuthContext";

const EventsPage = () => {
  const { isAuthenticated } = useAuth();
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      const { data } = await api.get("/events");
      setEvents(data);
    };
    fetchEvents();
  }, []);

  const handleRegister = async (event) => {
    try {
      setError(null);
      const { data } = await api.post(`/events/${event._id}/register`);
      setEvents((prev) => prev.map((item) => (item._id === data._id ? data : item)));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to register");
    }
  };

  return (
    <>
      <Typography variant="h3" sx={{ mb: 2 }}>
        Events
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <Grid container spacing={3}>
        {events.map((event) => (
          <Grid item xs={12} md={4} key={event._id}>
            <EventCard event={event} onRegister={isAuthenticated ? handleRegister : null} />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default EventsPage;

