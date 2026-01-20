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
  listMyRsvps,
  listPoleEvents,
} = require("../controllers/eventController");

const router = express.Router();


router.get("/", listEvents);
router.get("/:id", getEvent);


router.get("/me/recommendations/list", authenticate, recommendations);
router.get("/me/rsvps", authenticate, listMyRsvps);


router.get("/pole/mine", authenticate, authorizeRoles("admin", "moderator"), listPoleEvents);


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
    body("poles").isArray({ min: 1 }).withMessage("At least one pole is required")
  ],
  validateRequest,
  createEvent
);

router.put("/:id", authenticate, authorizeRoles("admin", "moderator"), updateEvent);
router.delete("/:id", authenticate, authorizeRoles("admin", "moderator"), deleteEvent);


router.post("/:id/register", authenticate, authorizeRoles("member", "moderator", "admin"), registerForEvent);

module.exports = router;
