const bcrypt = require("bcrypt");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const Pole = require("../models/pole");
const { sendMail } = require("../config/mailer");
const { enforcePasswordPolicy } = require("../middleware/passwordPolicy");
const { OAuth2Client } = require("google-auth-library");

const TOKEN_EXPIRY_HOURS = 24;
const client = process.env.GOOGLE_CLIENT_ID ? new OAuth2Client(process.env.GOOGLE_CLIENT_ID) : null;

const generateVerificationToken = () => ({
  token: crypto.randomBytes(32).toString("hex"),
  expires: Date.now() + TOKEN_EXPIRY_HOURS * 60 * 60 * 1000,
});

const generateJwt = (user) =>
  jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

const verifyGoogleToken = async (idToken) => {
  if (!client || !process.env.GOOGLE_CLIENT_ID) throw new Error("Google OAuth not configured");
  const ticket = await client.verifyIdToken({ idToken, audience: process.env.GOOGLE_CLIENT_ID });
  return ticket.getPayload();
};

const register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, principalPole, poles, interests, about, gender, phone } = req.body;

    if (!firstName || !lastName || !email || !password || !gender || !phone)
      return res.status(400).json({ message: "Missing required fields" });
    if (!["male", "female"].includes(gender.toLowerCase()))
      return res.status(400).json({ message: "Invalid gender" });
    if (!enforcePasswordPolicy(password))
      return res.status(400).json({ message: "Password policy not met" });

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) return res.status(400).json({ message: "Email already registered" });

    let validPrincipalPole = null;
    if (principalPole) {
      const poleDoc = await Pole.findOne({ name: principalPole });
      if (!poleDoc) return res.status(400).json({ message: "Invalid principal pole" });
      if (poleDoc.leader) return res.status(400).json({ message: `Pole '${principalPole}' already has a leader` });
      validPrincipalPole = principalPole;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const { token, expires } = generateVerificationToken();
    const role = (await User.countDocuments()) === 0 ? "admin" : "member";

    const validPolesArray = Array.isArray(poles) 
      ? (await Pole.find({ name: { $in: poles } })).map(p => p.name)
      : [];
    if (validPrincipalPole && !validPolesArray.includes(validPrincipalPole)) validPolesArray.push(validPrincipalPole);

    const user = await User.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role,
      principalPole: validPrincipalPole,
      poles: validPolesArray,
      interests: Array.isArray(interests) ? interests : [],
      about: about || "",
      verificationToken: token,
      verificationTokenExpires: expires,
      verified: false,
      approved: false,
      paid: false,
      stats: { eventsAttended: 0, postsCreated: 0 },
      badges: [],
      lastLogin: null,
      phone: phone.trim(),
      gender: gender.toLowerCase()
    });

    if (validPrincipalPole) {
      const poleDoc = await Pole.findOne({ name: validPrincipalPole });
      poleDoc.leader = user._id;
      await poleDoc.save();
    }

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const verificationLink = `${process.env.BACKEND_URL || "http://localhost:3340"}/api/auth/verify/${token}`;
      sendMail({
        to: user.email,
        subject: "Verify Your UniClub Account",
        html: `<p>Welcome ${user.firstName}, verify your account: <a href="${verificationLink}">Verify</a></p>`
      }).catch(console.error);
    }

    res.status(201).json({
      message: role === "admin" 
        ? "Admin account created successfully" 
        : "Registration successful, verify email and wait for approval",
      user,
      verificationSent: !!(process.env.EMAIL_USER && process.env.EMAIL_PASS)
    });

  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ message: "Registration failed" });
  }
};

const verifyEmail = async (req, res) => {
  const { token } = req.params;
  const user = await User.findOne({ verificationToken: token, verificationTokenExpires: { $gt: Date.now() } });
  if (!user) return res.status(400).json({ message: "Invalid or expired token" });
  user.verified = true;
  user.verificationToken = undefined;
  user.verificationTokenExpires = undefined;
  await user.save();
  res.json({ message: "Email verified successfully" });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });
  if (!user.verified) return res.status(403).json({ message: "Email not verified" });
  if (!user.approved) return res.status(403).json({ message: "Account awaiting admin approval" });

  const token = generateJwt(user);
  res.json({ token, user });
};

const googleLogin = async (req, res) => {
  try {
    const { idToken } = req.body;
    if (!idToken) return res.status(400).json({ message: "Google ID token required" });

    const payload = await verifyGoogleToken(idToken);
    const { email, given_name, family_name, picture } = payload;
    if (!email) return res.status(400).json({ message: "Google token invalid: email missing" });

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        firstName: given_name || "User",
        lastName: family_name || "",
        email,
        password: crypto.randomBytes(32).toString("hex"),
        profileImage: picture,
        verified: true,
      });
    } else {
      user.lastLogin = new Date();
      await user.save();
    }

    const token = generateJwt(user);
    res.json({ token, user });
  } catch (err) {
    console.error("Google login error:", err);
    res.status(400).json({ message: "Google login failed" });
  }
};

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });

    const user = await User.findOne({ email });
    if (!user) return res.json({ message: "If email exists, reset link sent" });

    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpires = Date.now() + TOKEN_EXPIRY_HOURS * 60 * 60 * 1000;
    user.resetToken = resetToken;
    user.resetTokenExpires = resetTokenExpires;
    await user.save();

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const resetLink = `${process.env.FRONTEND_URL || "http://localhost:5173"}/reset-password/${resetToken}`;
      sendMail({
        to: email,
        subject: "Password Reset Request",
        html: `<p>Reset password here: <a href="${resetLink}">Reset</a></p>`
      }).catch(console.error);
    }

    res.json({ message: "If email exists, reset link sent" });
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({ message: "Failed to process request" });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;
    if (!password) return res.status(400).json({ message: "Password required" });
    if (!enforcePasswordPolicy(password)) return res.status(400).json({ message: "Password policy failed" });

    const user = await User.findOne({ resetToken: token, resetTokenExpires: { $gt: Date.now() } });
    if (!user) return res.status(400).json({ message: "Invalid or expired token" });

    user.password = await bcrypt.hash(password, 10);
    user.resetToken = undefined;
    user.resetTokenExpires = undefined;
    await user.save();

    res.json({ message: "Password reset successfully" });
  } catch (err) {
    console.error("Reset password error:", err);
    res.status(500).json({ message: "Failed to reset password" });
  }
};

module.exports = { register, verifyEmail, login, googleLogin, forgotPassword, resetPassword };
