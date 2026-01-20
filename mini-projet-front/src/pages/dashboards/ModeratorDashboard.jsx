import { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  TextField,
  Stack,
  Alert,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { Add, Event, People, CheckCircle, Cancel } from "@mui/icons-material";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import StatCard from "../../components/StatCard";

const ModeratorDashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [rsvpRequests, setRsvpRequests] = useState([]);
  const [stats, setStats] = useState({
    myEvents: 0,
    totalRsvps: 0,
    pendingApprovals: 0,
  });
  const [eventDialogOpen, setEventDialogOpen] = useState(false);
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    tags: "",
    capacity: 10,
  });
  const [status, setStatus] = useState(null);
  const [eventTemplates] = useState([
    { name: "Workshop", title: "Workshop: ", description: "Join us for an interactive workshop", tags: "workshop,learning" },
    { name: "Networking", title: "Networking Event: ", description: "Connect with fellow members", tags: "networking,social" },
    { name: "Seminar", title: "Seminar: ", description: "Educational seminar on", tags: "seminar,education" },
  ]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [eventsRes] = await Promise.all([api.get("/events")]);
      const myEvents = eventsRes.data.filter((e) => e.createdBy === user?._id);
      setEvents(myEvents);
      setStats({
        myEvents: myEvents.length,
        totalRsvps: myEvents.reduce((sum, e) => sum + (e.attendees?.length || 0), 0),
        pendingApprovals: rsvpRequests.length,
      });
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
      setStatus({ type: "error", message: "Failed to load dashboard data" });
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await api.post("/events", {
        ...eventForm,
        tags: eventForm.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      });
      setStatus({ type: "success", message: "Event created successfully" });
      setEventDialogOpen(false);
      setEventForm({ title: "", description: "", date: "", location: "", tags: "", capacity: 10 });
      fetchDashboardData();
    } catch (err) {
      setStatus({ type: "error", message: err.response?.data?.message || "Failed to create event" });
    }
  };

  const handleUseTemplate = (template) => {
    setEventForm({
      ...eventForm,
      title: template.title,
      description: template.description,
      tags: template.tags,
    });
  };

  const handleApproveRsvp = async (eventId, userId) => {
    try {
      await api.put(`/events/${eventId}/rsvps/${userId}/approve`);
      setStatus({ type: "success", message: "RSVP approved" });
      fetchDashboardData();
    } catch (err) {
      setStatus({ type: "error", message: err.response?.data?.message || "Failed to approve RSVP" });
    }
  };

  const handleRejectRsvp = async (eventId, userId) => {
    try {
      await api.put(`/events/${eventId}/rsvps/${userId}/reject`);
      setStatus({ type: "success", message: "RSVP rejected" });
      fetchDashboardData();
    } catch (err) {
      setStatus({ type: "error", message: err.response?.data?.message || "Failed to reject RSVP" });
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4">Moderator Dashboard</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => setEventDialogOpen(true)}>
          Create Event
        </Button>
      </Stack>

      {status && (
        <Alert severity={status.type} sx={{ mb: 2 }} onClose={() => setStatus(null)}>
          {status.message}
        </Alert>
      )}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <StatCard label="My Events" value={stats.myEvents} accent="#6366f1" icon={<Event />} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Total RSVPs" value={stats.totalRsvps} accent="#f97316" icon={<People />} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Pending Approvals" value={stats.pendingApprovals} accent="#ef4444" icon={<CheckCircle />} />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                My Events
              </Typography>
              <Stack spacing={2}>
                {events.map((event) => (
                  <Card key={event._id} variant="outlined">
                    <CardContent>
                      <Stack direction="row" justifyContent="space-between" alignItems="start">
                        <Box>
                          <Typography variant="h6">{event.title}</Typography>
                          <Typography color="text.secondary" variant="body2" sx={{ mt: 1 }}>
                            {new Date(event.date).toLocaleDateString()} • {event.location}
                          </Typography>
                          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                            <Chip label={`${event.attendees?.length || 0} RSVPs`} size="small" />
                            <Chip label={`${event.attendees?.length || 0} Attended`} size="small" color="success" />
                          </Stack>
                        </Box>
                        <Button size="small" variant="outlined" href={`/events/${event._id}`}>
                          View Details
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
                {events.length === 0 && (
                  <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
                    No events created yet. Create your first event!
                  </Typography>
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Pending RSVP Requests
              </Typography>
              {rsvpRequests.length === 0 ? (
                <Typography color="text.secondary" align="center" sx={{ py: 2 }}>
                  No pending requests
                </Typography>
              ) : (
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Event</TableCell>
                        <TableCell>User</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {rsvpRequests.map((request) => (
                        <TableRow key={request._id}>
                          <TableCell>{request.eventTitle}</TableCell>
                          <TableCell>{request.userName}</TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1}>
                              <Button
                                size="small"
                                color="success"
                                onClick={() => handleApproveRsvp(request.eventId, request.userId)}
                              >
                                <CheckCircle fontSize="small" />
                              </Button>
                              <Button
                                size="small"
                                color="error"
                                onClick={() => handleRejectRsvp(request.eventId, request.userId)}
                              >
                                <Cancel fontSize="small" />
                              </Button>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={eventDialogOpen} onClose={() => setEventDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Event</DialogTitle>
        <form onSubmit={handleCreateEvent}>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Quick Templates
                </Typography>
                <Stack direction="row" spacing={1}>
                  {eventTemplates.map((template) => (
                    <Button key={template.name} size="small" variant="outlined" onClick={() => handleUseTemplate(template)}>
                      {template.name}
                    </Button>
                  ))}
                </Stack>
              </Box>
              <TextField label="Title" required value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} />
              <TextField
                label="Description"
                required
                multiline
                rows={4}
                value={eventForm.description}
                onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
              />
              <TextField
                type="datetime-local"
                label="Date & Time"
                required
                InputLabelProps={{ shrink: true }}
                value={eventForm.date}
                onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
              />
              <TextField label="Location" required value={eventForm.location} onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })} />
              <TextField label="Tags (comma separated)" value={eventForm.tags} onChange={(e) => setEventForm({ ...eventForm, tags: e.target.value })} />
              <TextField
                type="number"
                label="Capacity"
                required
                value={eventForm.capacity}
                onChange={(e) => setEventForm({ ...eventForm, capacity: Number(e.target.value) })}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEventDialogOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">
              Create Event
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default ModeratorDashboard;

