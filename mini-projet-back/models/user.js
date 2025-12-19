const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["admin", "moderator", "member"],
      default: "member",
    },
    verified: { type: Boolean, default: false },
    department: { type: String, default: "" },
    interests: { type: [String], default: [] },
    badges: [{ type: mongoose.Schema.Types.ObjectId, ref: "Badge" }],
    profileImage: {
      type: String,
      default:
        "https://res.cloudinary.com/dhzlfojtv/image/upload/v1752306847/aa_kt1ibh.png",
    },
    about: { type: String, default: "" },
    stats: {
      eventsAttended: { type: Number, default: 0 },
      postsCreated: { type: Number, default: 0 },
    },
    verificationToken: String,
    verificationTokenExpires: Date,
    resetToken: String,
    resetTokenExpires: Date,
    lastLogin: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);