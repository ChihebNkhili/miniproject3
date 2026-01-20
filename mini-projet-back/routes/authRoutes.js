const express = require("express");
const { body } = require("express-validator");
const jwt = require("jsonwebtoken");
const validateRequest = require("../middleware/validateRequest");
const { authenticate } = require("../middleware/auth");
const User = require("../models/user");
const {
  register,
  verifyEmail,
  login,
  forgotPassword,
  resetPassword,
  googleLogin,
} = require("../controllers/authController");

const router = express.Router();

// Prevent already authenticated users from registering again
const preventAuthenticated = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ") ? header.split(" ")[1] : req.cookies?.token;
    
    if (!token) {
      // No token, allow the request
      return next();
    }

    // Try to verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    
    if (user) {
      // User is authenticated, prevent registration
      return res.status(400).json({ message: "You are already registered and logged in." });
    }
    
    next();
  } catch {
    // If token is invalid or missing, allow the request
    next();
  }
};

// ---------------- REGISTRATION ----------------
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

// ---------------- LOGIN ----------------
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validateRequest,
  login
);

// ---------------- GOOGLE LOGIN ----------------
router.post(
  "/google",
  [body("idToken").notEmpty().withMessage("Google ID token is required")],
  validateRequest,
  googleLogin
);

// ---------------- PASSWORD RESET ----------------
router.post("/forgot-password", [body("email").isEmail()], validateRequest, forgotPassword);
router.post("/reset-password/:token", [body("password").notEmpty()], validateRequest, resetPassword);

// ---------------- EMAIL VERIFICATION ----------------
router.get("/verify/:token", verifyEmail);

module.exports = router;
