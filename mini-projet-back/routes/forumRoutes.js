const express = require("express");
const { body } = require("express-validator");
const { authenticate, authorizeRoles } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const { listTopics, getTopic, createTopic, replyToTopic, moderatePost } = require("../controllers/forumController");

const router = express.Router();

router.get("/topics", listTopics);
router.get("/topics/:id", getTopic);

router.post(
  "/topics",
  authenticate,
  authorizeRoles("member", "moderator", "admin"),
  [body("title").notEmpty(), body("body").notEmpty()],
  validateRequest,
  createTopic
);

router.post(
  "/topics/:id/replies",
  authenticate,
  authorizeRoles("member", "moderator", "admin"),
  [body("body").notEmpty()],
  validateRequest,
  replyToTopic
);

router.patch(
  "/posts/:id/status",
  authenticate,
  authorizeRoles("admin", "moderator"),
  moderatePost
);

module.exports = router;

