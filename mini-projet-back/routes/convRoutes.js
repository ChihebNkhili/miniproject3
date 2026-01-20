const express = require("express");
const router = express.Router();

const {
  createConversation,
  getMyConversations
} = require("../controllers/conversation.controller");

const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.post("/", auth, role("admin"), createConversation);
router.get("/me", auth, getMyConversations);

module.exports = router;
