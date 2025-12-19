import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Alert, Box, Button, Chip, Stack, Typography } from "@mui/material";
import dayjs from "dayjs";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";

const EventDetailPage = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const socket = useSocket();
  const [event, setEvent] = useState(null);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      const { data } = await api.get(`/events/${id}`);
      setEvent(data);
    };
    fetchEvent();
  }, [id]);

  useEffect(() => {
    if (!socket) return;
    const handler = (payload) => {
      if (payload.eventId === id) {
        setEvent((prev) => (prev ? { ...prev, attendeeCount: payload.attendees } : prev));
      }
    };
    socket.on("events:registrationUpdated", handler);
    return () => socket.off("events:registrationUpdated", handler);
  }, [socket, id]);

  const handleRegister = async () => {
    try {
      setStatus(null);
      const { data } = await api.post(`/events/${id}/register`);
      setEvent(data);
      setStatus({ type: "success", message: "Registered successfully!" });
    } catch (err) {
      setStatus({ type: "error", message: err.response?.data?.message || "Unable to register" });
    }
  };

  if (!event) return null;

  return (
    <Box>
      <Typography variant="overline" color="primary">
        {dayjs(event.date).format("MMMM D, YYYY • HH:mm")}
      </Typography>
      <Typography variant="h3" sx={{ mt: 1 }}>
        {event.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 2, mb: 2 }}>
        {event.description}
      </Typography>
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        {event.tags?.map((tag) => (
          <Chip key={tag} label={tag} color="primary" variant="outlined" />
        ))}
      </Stack>
      <Typography sx={{ mb: 2 }}>
        Location: <strong>{event.location}</strong>
      </Typography>
      <Typography sx={{ mb: 3 }}>
        Capacity: {event.attendeeCount ?? event.attendees?.length ?? 0}/{event.capacity}
      </Typography>
      {status && <Alert severity={status.type}>{status.message}</Alert>}
      {isAuthenticated && (
        <Button variant="contained" size="large" onClick={handleRegister}>
          Register now
        </Button>
      )}
    </Box>
  );
};

export default EventDetailPage;

