const express = require("express");
const { body } = require("express-validator");
const { authenticate, authorizeRoles } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const { getMyNotifications, markAsRead, broadcastNotification, sendNotificationToUser, sendBulkNotifications, sendToPoleMembers, sendToSpecificUsers } = require("../controllers/notificationController");

const router = express.Router();

router.get("/", authenticate, getMyNotifications);
router.patch("/:id/read", authenticate, markAsRead);

router.post(
  "/broadcast",
  authenticate,
  authorizeRoles("admin"),
  [body("message").notEmpty()],
  validateRequest,
  broadcastNotification
);

router.post(
  "/send",
  authenticate,
  authorizeRoles("admin", "moderator", "human resources"),
  [
    body("userId").notEmpty().isMongoId(),
    body("message").notEmpty().trim(),
    body("type").optional().isIn(["info", "alert", "success", "warning", "event"]),
    body("payload").optional().isObject()
  ],
  validateRequest,
  sendNotificationToUser
);
router.post(
  "/bulk-send",
  authenticate,
  authorizeRoles("admin", "moderator", "human resources"),
  [
    body("userIds").isArray().notEmpty(),
    body("message").notEmpty().trim(),
    body("type").optional().isIn(["info", "alert", "success", "warning", "event"]),
    body("payload").optional().isObject()
  ],
  validateRequest,
  sendBulkNotifications
);

router.post(
  "/send-to-pole",
  authenticate,
  authorizeRoles("moderator"),
  [
    body("message").notEmpty().trim(),
    body("type").optional().isIn(["info", "alert", "success", "warning", "event"]),
    body("payload").optional().isObject()
  ],
  validateRequest,
  sendToPoleMembers
);

router.post(
  "/send-to-users",
  authenticate,
  authorizeRoles("moderator"),
  [
    body("userIds").isArray().notEmpty(),
    body("message").notEmpty().trim(),
    body("type").optional().isIn(["info", "alert", "success", "warning", "event"]),
    body("payload").optional().isObject()
  ],
  validateRequest,
  sendToSpecificUsers
);


module.exports = router;

