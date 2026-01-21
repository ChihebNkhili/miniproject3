const express = require("express");
const router = express.Router();
const {
  getBadges,
  getBadge,
  createBadge,
  updateBadge,
  deleteBadge,
} = require("../controllers/badgeController");

// Route for "/" (Get all and Create)
router.route("/")
  .get(getBadges)
  .post(createBadge);

// Route for "/:id" (Get one, Update, and Delete)
router.route("/:id")
  .get(getBadge)
  .put(updateBadge)
  .delete(deleteBadge);

module.exports = router;