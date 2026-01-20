// routes/forum.js
const express = require("express");
const router = express.Router();
const forumController = require("../controllers/forumController");
const { authenticate } = require("../middleware/auth");

// Public routes
router.get("/", forumController.listTopics);
router.get("/popular", forumController.getPopularTopics);
router.get("/categories", forumController.getCategories);
router.get("/tags", forumController.getTags);
router.get("/:id", forumController.getTopic);

// Protected routes
router.post("/", authenticate, forumController.createTopic);
router.post("/:id/reply", authenticate, forumController.replyToTopic);
router.post("/:id/like", authenticate, forumController.likeTopic);
router.patch("/:id", authenticate, forumController.updateTopic);
router.patch("/:id/solution/:replyId", authenticate, forumController.markAsSolution);

// Moderator/Admin routes
router.patch("/:id/moderate", authenticate, forumController.moderatePost);

module.exports = router;