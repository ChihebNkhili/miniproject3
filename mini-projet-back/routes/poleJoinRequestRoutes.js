// routes/poleJoinRequestRoutes.js
const express = require("express");
const { body } = require("express-validator");
const { authenticate, authorizeRoles } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const {
  requestToJoinPole,
  getMyJoinRequests,
  getPoleJoinRequests,
  approveJoinRequest,
  rejectJoinRequest,
  cancelJoinRequest
} = require("../controllers/poleJoinRequestController");

const router = express.Router();

// Member endpoints
router.post(
  "/poles/:poleId/join-request",
  authenticate,
  authorizeRoles("member"),
  [
    body("message").optional().trim()
  ],
  validateRequest,
  requestToJoinPole
);

router.get(
  "/my-join-requests",
  authenticate,
  authorizeRoles("member"),
  getMyJoinRequests
);

router.delete(
  "/join-requests/:requestId",
  authenticate,
  authorizeRoles("member"),
  cancelJoinRequest
);

// Pole leader and HR endpoints
router.get(
  "/poles/:poleId/join-requests",
  authenticate,
  authorizeRoles("moderator", "human resources", "admin"),
  getPoleJoinRequests
);

router.post(
  "/join-requests/:requestId/approve",
  authenticate,
  authorizeRoles("moderator", "human resources", "admin"),
  approveJoinRequest
);

router.post(
  "/join-requests/:requestId/reject",
  authenticate,
  authorizeRoles("moderator", "human resources", "admin"),
  [
    body("reason").optional().trim()
  ],
  validateRequest,
  rejectJoinRequest
);

module.exports = router;