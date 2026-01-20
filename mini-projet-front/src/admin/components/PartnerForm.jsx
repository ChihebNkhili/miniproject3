import { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Stack } from "@mui/material";
import api from "../../services/api";

export default function PartnerForm({ open, onClose, onSaved, partner }) {
  const [form, setForm] = useState(partner || { name: "", description: "", logoUrl: "", website: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (partner) await api.patch(`/partners/${partner._id}`, form);
    else await api.post("/partners", form);
    onSaved?.();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{partner ? "Edit Partner" : "Add Partner"}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField label="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} fullWidth required/>
          <TextField label="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} multiline minRows={3} fullWidth required/>
          <TextField label="Logo URL" value={form.logoUrl} onChange={e => setForm({...form, logoUrl: e.target.value})} fullWidth required/>
          <TextField label="Website" value={form.website} onChange={e => setForm({...form, website: e.target.value})} fullWidth/>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}
