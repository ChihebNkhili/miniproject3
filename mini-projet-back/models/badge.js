const mongoose = require("mongoose");

const badgeSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    label: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, default: "" },
    criteria: {
      minEvents: { type: Number, default: 0 },
      minPosts: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Badge", badgeSchema);

