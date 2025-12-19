const express = require("express");
const { body } = require("express-validator");
const { authenticate, authorizeRoles } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const { getMyNotifications, markAsRead, broadcastNotification } = require("../controllers/notificationController");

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

module.exports = router;

