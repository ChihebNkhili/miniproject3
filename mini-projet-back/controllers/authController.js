const bcrypt = require("bcrypt");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const { sendMail } = require("../config/mailer");
const { enforcePasswordPolicy } = require("../middleware/passwordPolicy");

const TOKEN_EXPIRY_HOURS = 24; // 24 hours for verification

const generateVerificationToken = () => ({
  token: crypto.randomBytes(32).toString("hex"),
  expires: Date.now() + TOKEN_EXPIRY_HOURS * 60 * 60 * 1000,
});

const generateJwt = (user) => {
  if (!process.env.GOOGLE_CLIENT_SECRET) {
    throw new Error("GOOGLE_CLIENT_SECRET is not configured. Please add it to your .env file.");
  }
  return jwt.sign({ id: user._id, role: user.role }, process.env.GOOGLE_CLIENT_SECRET, {
    expiresIn: "1h",
  });
};

const register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, department, interests } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "First name, last name, email, and password are required." });
    }

    if (!enforcePasswordPolicy(password)) {
      return res.status(400).json({ message: "Password does not meet policy requirements." });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const { token, expires } = generateVerificationToken();

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      department: department || "",
      interests: Array.isArray(interests) ? interests : [],
      verificationToken: token,
      verificationTokenExpires: expires,
    });

    // Try to send email, but don't fail registration if it fails
    const hasEmailConfig = process.env.EMAIL_USER && process.env.EMAIL_PASS;
    
    // Send email asynchronously without blocking the response
    if (hasEmailConfig) {
      sendMail({
        to: email,
        subject: "Verify your club account",
        html: `
          <h2>Welcome to the Club!</h2>
          <p>Please verify your email by clicking the link below:</p>
          <p><a href="${process.env.BACKEND_URL || "http://localhost:3340/api/auth"}/verify/${token}" style="background-color: #1976d2; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">Verify Account</a></p>
          <p>Or copy this link: ${process.env.BACKEND_URL || "http://localhost:3340/api/auth"}/verify/${token}</p>
          <p>This link expires in ${TOKEN_EXPIRY_HOURS} hours. You can still log in, but please verify within 24 hours to keep your account.</p>
        `,
      }).then(() => {
        console.log(`✅ Verification email sent to ${email}`);
      }).catch((error) => {
        console.error(`❌ Failed to send verification email to ${email}:`, error.message);
      });
    } else {
      console.warn(`⚠️ Email not configured. Verification email not sent to ${email}`);
    }

    // Always return success, even if email fails
    res.status(201).json({ 
      message: "Registration successful. You can log in now. Please verify your email within 24 hours to keep your account active.",
      verificationLink: `${process.env.BACKEND_URL || "http://localhost:3340/api/auth"}/verify/${token}`,
      warning: !hasEmailConfig ? "Email service not configured. Please use the verification link above to verify your account." : null
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ 
      message: error.message || "Registration failed. Please try again." 
    });
  }
};

const verifyEmail = async (req, res) => {
  const { token } = req.params;
  const user = await User.findOne({
    verificationToken: token,
    verificationTokenExpires: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid or expired token." });
  }

  user.verified = true;
  user.verificationToken = undefined;
  user.verificationTokenExpires = undefined;
  await user.save();

  res.json({ message: "Email verified successfully." });
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    if (!user.password) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    // Allow login even if not verified, but warn user
    user.lastLogin = new Date();
    await user.save();

    const token = generateJwt(user);
    const safeUser = await User.findById(user._id).select("-password").populate("badges");

    res.json({ 
      token, 
      user: safeUser,
      warning: !user.verified ? "Please verify your email within 24 hours to keep your account active." : null
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ 
      message: error.message || "Login failed. Please try again." 
    });
  }
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(200).json({ message: "If the email exists, a reset link has been sent." });
  }

  const { token, expires } = generateVerificationToken();
  user.resetToken = token;
  user.resetTokenExpires = expires;
  await user.save();

  await sendMail({
    to: email,
    subject: "Password reset",
    html: `<p>Click <a href="${process.env.BACKEND_URL || "http://localhost:3340/api/auth"}/reset-password/${token}">here</a> to reset your password.</p>`,
  });

  res.json({ message: "Password reset link sent if the email exists." });
};

const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if (!enforcePasswordPolicy(password)) {
    return res.status(400).json({ message: "Password does not meet policy requirements." });
  }

  const user = await User.findOne({
    resetToken: token,
    resetTokenExpires: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid or expired reset token." });
  }

  user.password = await bcrypt.hash(password, 10);
  user.resetToken = undefined;
  user.resetTokenExpires = undefined;
  await user.save();

  res.json({ message: "Password updated successfully." });
};

module.exports = { register, verifyEmail, login, forgotPassword, resetPassword };

