const express = require("express");
const { body } = require("express-validator");
const { authenticate, authorizeRoles } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const { getProfile, updateProfile, changePassword, listUsers, updateRole } = require("../controllers/usercontroller");

const router = express.Router();

router.get("/me", authenticate, getProfile);
router.put("/me", authenticate, updateProfile);
router.post(
  "/me/password",
  authenticate,
  [body("currentPassword").notEmpty(), body("newPassword").notEmpty()],
  validateRequest,
  changePassword
);

router.get("/", authenticate, authorizeRoles("admin"), listUsers);
router.patch("/:id/role", authenticate, authorizeRoles("admin"), updateRole);

module.exports = router;