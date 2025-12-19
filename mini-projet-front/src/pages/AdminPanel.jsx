import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  TextField,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const AdminPanel = () => {
  const { isAdmin } = useAuth();
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    tags: "",
    capacity: 10,
  });
  const [partnerForm, setPartnerForm] = useState({
    name: "",
    description: "",
    logoUrl: "",
    website: "",
  });
  const [members, setMembers] = useState([]);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const fetchMembers = async () => {
      const { data } = await api.get("/users");
      setMembers(data);
    };
    if (isAdmin) {
      fetchMembers();
    }
  }, [isAdmin]);

  if (!isAdmin) {
    return <Navigate to="/" />;
  }

  const handleCreateEvent = async (event) => {
    event.preventDefault();
    try {
      await api.post("/events", { ...eventForm, tags: eventForm.tags.split(",").map((t) => t.trim()) });
      setEventForm({ title: "", description: "", date: "", location: "", tags: "", capacity: 10 });
      setStatus({ type: "success", message: "Event created!" });
    } catch (err) {
      setStatus({ type: "error", message: err.response?.data?.message || "Failed to create event" });
    }
  };

  const handleCreatePartner = async (event) => {
    event.preventDefault();
    try {
      await api.post("/partners", partnerForm);
      setPartnerForm({ name: "", description: "", logoUrl: "", website: "" });
      setStatus({ type: "success", message: "Partner added!" });
    } catch (err) {
      setStatus({ type: "error", message: err.response?.data?.message || "Failed to add partner" });
    }
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h3">Admin Console</Typography>
        <Typography color="text.secondary">Manage events, partners, and member roles.</Typography>
      </Grid>
      {status && (
        <Grid item xs={12}>
          <Alert severity={status.type}>{status.message}</Alert>
        </Grid>
      )}
      <Grid item xs={12} md={6}>
        <Card component="form" onSubmit={handleCreateEvent}>
          <CardContent>
            <Typography variant="h5">Create event</Typography>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField label="Title" value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} required />
              <TextField label="Description" value={eventForm.description} onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })} multiline minRows={3} required />
              <TextField type="datetime-local" label="Date" InputLabelProps={{ shrink: true }} value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} required />
              <TextField label="Location" value={eventForm.location} onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })} required />
              <TextField label="Tags (comma separated)" value={eventForm.tags} onChange={(e) => setEventForm({ ...eventForm, tags: e.target.value })} />
              <TextField type="number" label="Capacity" value={eventForm.capacity} onChange={(e) => setEventForm({ ...eventForm, capacity: Number(e.target.value) })} required />
              <Button variant="contained" type="submit">
                Save event
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card component="form" onSubmit={handleCreatePartner}>
          <CardContent>
            <Typography variant="h5">Add partner</Typography>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField label="Name" value={partnerForm.name} onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })} required />
              <TextField label="Description" value={partnerForm.description} onChange={(e) => setPartnerForm({ ...partnerForm, description: e.target.value })} multiline minRows={3} required />
              <TextField label="Logo URL" value={partnerForm.logoUrl} onChange={(e) => setPartnerForm({ ...partnerForm, logoUrl: e.target.value })} required />
              <TextField label="Website" value={partnerForm.website} onChange={(e) => setPartnerForm({ ...partnerForm, website: e.target.value })} />
              <Button variant="contained" type="submit">
                Save partner
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h5">Members</Typography>
            <Divider sx={{ my: 2 }} />
            <List>
              {members.map((member) => (
                <ListItem key={member._id}>
                  <ListItemText primary={`${member.firstName} ${member.lastName}`} secondary={`${member.email} • ${member.role}`} />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default AdminPanel;

