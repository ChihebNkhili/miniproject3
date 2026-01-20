const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },

    username: { type: String, unique: true },

    gender: { type: String, enum: ["male", "female"] },

    phone: { type: String, unique: true, sparse: true },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: { type: String, required: true },

    role: {
        type: String,
        enum: ["admin", "moderator", "member", "treasurer", "human resources", "general secretary"],
        default: "member"
      },

    poles: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Pole" }
    ],

    verified: { type: Boolean, default: false },
    approved: { type: Boolean, default: false },
    paid: { type: Boolean, default: false },

    interests: { type: [String], default: [] },

    badges: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Badge" }
    ],

    profileImage: {
      type: String,
      default: function () {
        return this.gender === "male"
          ? "https://res.cloudinary.com/dwujiov3h/image/upload/v1766621856/manicon_tep6zi.png"
          : "https://res.cloudinary.com/dwujiov3h/image/upload/v1766621872/womanicon_xoiydu.png";
      }
    },

    about: { type: String, default: "" },

    stats: {
      eventsAttended: { type: Number, default: 0 },
      postsCreated: { type: Number, default: 0 }
    },

    verificationToken: String,
    verificationTokenExpires: Date,

    resetToken: String,
    resetTokenExpires: Date,

    lastLogin: Date
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (this.username) return next();

  const base = `${this.firstName}.${this.lastName}`
    .toLowerCase()
    .replace(/\s+/g, "");

  let username = base;
  let counter = 1;

  while (await mongoose.models.User.exists({ username })) {
    username = `${base}${counter++}`;
  }

  this.username = username;
  next();
});

module.exports = mongoose.model("User", userSchema);
