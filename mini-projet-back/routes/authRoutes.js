const express = require("express");
const { body } = require("express-validator");
const { register, verifyEmail, login, forgotPassword, resetPassword } = require("../controllers/authController");
const validateRequest = require("../middleware/validateRequest");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

// Middleware that prevents already authenticated users from accessing registration endpoints.
// This is in addition to the frontend guard that hides /register when logged in.
const preventAuthenticated = async (req, res, next) => {
  try {
    // Try to authenticate; if it succeeds, block registration.
    await authenticate(req, res, (err) => {
      if (err) {
        throw err;
      }
    });
    if (req.user) {
      return res.status(400).json({ message: "You are already registered and logged in." });
    }
    next();
  } catch (_e) {
    // If token is invalid/missing, allow the request to continue (user is effectively not logged in).
    next();
  }
};

router.post(
  "/register",
  preventAuthenticated,
  [
    body("firstName").notEmpty().withMessage("First name is required"),
    body("lastName").notEmpty().withMessage("Last name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").isString().withMessage("Password is required"),
  ],
  validateRequest,
  register
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validateRequest,
  login
);
router.post("/forgot-password", [body("email").isEmail()], validateRequest, forgotPassword);
router.post("/reset-password/:token", [body("password").notEmpty()], validateRequest, resetPassword);
router.get("/verify/:token", verifyEmail);

module.exports = router;

