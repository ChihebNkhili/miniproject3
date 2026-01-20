import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  CircularProgress,
} from "@mui/material";
import api from "../../services/api";

const PromoteModal = ({ open, onClose, userId, onPromoted }) => {
  const [poles, setPoles] = useState([]);
  const [selectedPole, setSelectedPole] = useState("");
  const [loading, setLoading] = useState(false);
  const [promoting, setPromoting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!open) return;
    const fetchPoles = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await api.get("/users/principalpoles/available");
        if (Array.isArray(data)) {
          setPoles(data);
          setSelectedPole(""); // start with no selection
        } else {
          throw new Error("Invalid data format from server");
        }
      } catch (err) {
        console.error("Failed to fetch available poles:", err);
        setError("Could not load available poles");
      } finally {
        setLoading(false);
      }
    };
    fetchPoles();
  }, [open]);

  const handlePromote = async () => {
    if (!selectedPole) return;
    setPromoting(true);
    setError(null);
    try {
      await api.patch(`/users/${userId}/role`, {
        role: "moderator",
        principalPole: selectedPole,
      });
      if (onPromoted) onPromoted();
      onClose();
    } catch (err) {
      console.error("Promotion failed:", err);
      setError(err.response?.data?.message || "Promotion failed");
    } finally {
      setPromoting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Promote to Moderator</DialogTitle>
      <DialogContent>
        {loading ? (
          <CircularProgress />
        ) : error ? (
          <div style={{ color: "red" }}>{error}</div>
        ) : (
          <FormControl fullWidth>
            <InputLabel>Principal Pole</InputLabel>
            <Select
              value={selectedPole}
              onChange={(e) => setSelectedPole(e.target.value)}
              label="Principal Pole"
            >
              {poles.map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={promoting}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handlePromote}
          disabled={!selectedPole || promoting}
        >
          {promoting ? "Promoting..." : "Promote"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PromoteModal;
