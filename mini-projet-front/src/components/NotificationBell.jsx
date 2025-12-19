import { Badge, IconButton, Menu, MenuItem, Typography } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useState } from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import useNotifications from "../hooks/useNotifications";

dayjs.extend(relativeTime);

const NotificationBell = () => {
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMark = async (id) => {
    await markAsRead(id);
  };

  return (
    <>
      <IconButton color="primary" onClick={handleOpen}>
        <Badge badgeContent={unreadCount} color="secondary">
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose} PaperProps={{ sx: { width: 360 } }}>
        {notifications.length === 0 && <MenuItem>No notifications yet.</MenuItem>}
        {notifications.map((notification) => (
          <MenuItem
            key={notification._id}
            onClick={() => handleMark(notification._id)}
            sx={{ alignItems: "flex-start", gap: 1 }}
          >
            <Typography variant="body2" sx={{ fontWeight: notification.isRead ? 400 : 600 }}>
              {notification.message}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {dayjs(notification.createdAt).fromNow()}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default NotificationBell;

