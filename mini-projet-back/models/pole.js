const mongoose = require("mongoose");

const poleSchema = new mongoose.Schema({
  name: { type: String, unique: true, required: true },
  leader: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, sparse: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  description: String,
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Pole", poleSchema);