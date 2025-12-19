import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { useSocket } from "../context/SocketContext";

const useNotifications = () => {
  const socket = useSocket();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    let mounted = true;
    const fetchNotifications = async () => {
      try {
        const { data } = await api.get("/notifications");
        if (mounted) setNotifications(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchNotifications();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!socket) return;
    const handler = (notification) => {
      setNotifications((prev) => [notification, ...prev]);
    };
    socket.on("notifications:new", handler);
    return () => socket.off("notifications:new", handler);
  }, [socket]);

  const markAsRead = async (id) => {
    await api.patch(`/notifications/${id}/read`);
    setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
  };

  const unreadCount = useMemo(() => notifications.filter((n) => !n.isRead).length, [notifications]);

  return { notifications, unreadCount, markAsRead, setNotifications };
};

export default useNotifications;

