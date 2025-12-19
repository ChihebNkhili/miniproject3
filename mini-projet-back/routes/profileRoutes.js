const express = require("express");
const { authenticate } = require("../middleware/auth");
const { getProfile, updateProfile } = require("../controllers/usercontroller");

const router = express.Router();

// Profile endpoints dedicated to the currently authenticated user.
// These simply delegate to the existing user controller methods.
// Frontend calls: GET /api/profile and PUT /api/profile

router.get("/", authenticate, getProfile);
router.put("/", authenticate, updateProfile);

module.exports = router;


