const express = require("express");
const { body } = require("express-validator");
const { authenticate, authorizeRoles } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  recommendations,
} = require("../controllers/eventController");

const router = express.Router();

router.get("/", listEvents);
router.get("/me/recommendations/list", authenticate, recommendations);
router.get("/:id", getEvent);

router.post(
  "/",
  authenticate,
  authorizeRoles("admin"),
  [
    body("title").notEmpty(),
    body("description").notEmpty(),
    body("date").notEmpty(),
    body("location").notEmpty(),
    body("capacity").isInt({ min: 1 }),
  ],
  validateRequest,
  createEvent
);

router.put("/:id", authenticate, authorizeRoles("admin"), updateEvent);
router.delete("/:id", authenticate, authorizeRoles("admin"), deleteEvent);

router.post("/:id/register", authenticate, authorizeRoles("member", "moderator", "admin"), registerForEvent);

module.exports = router;

