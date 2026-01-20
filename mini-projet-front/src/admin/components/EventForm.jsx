import { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Stack } from "@mui/material";
import api from "../../services/api";

export default function EventForm({ open, onClose, onSaved, event }) {
  const [form, setForm] = useState(event || {
    title: "", description: "", date: "", location: "", tags: "", capacity: 10
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, tags: form.tags.split(",").map(t => t.trim()) };
    if (event) await api.patch(`/events/${event._id}`, payload);
    else await api.post("/events", payload);
    onSaved?.();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{event ? "Edit Event" : "Create Event"}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField label="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} fullWidth required/>
          <TextField label="Description" value={form.description} multiline minRows={3} onChange={e => setForm({...form, description: e.target.value})} fullWidth required/>
          <TextField type="datetime-local" label="Date" InputLabelProps={{ shrink:true }} value={form.date} onChange={e => setForm({...form, date: e.target.value})} fullWidth required/>
          <TextField label="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} fullWidth required/>
          <TextField label="Tags (comma separated)" value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} fullWidth/>
          <TextField type="number" label="Capacity" value={form.capacity} onChange={e => setForm({...form, capacity: Number(e.target.value)})} fullWidth required/>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}
