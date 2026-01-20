import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function useNotifications() {
  const { auth } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!auth?.token) return; // 🔴 THIS IS THE FIX

    const fetchNotifications = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/notifications");
        setNotifications(data);
      } catch (err) {
        if (err.response?.status !== 401) {
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [auth?.token]);

  return { notifications, loading };
}
