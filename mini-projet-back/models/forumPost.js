const mongoose = require("mongoose");

const forumPostSchema = new mongoose.Schema(
  {
    title: { type: String },
    body: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tags: { type: [String], default: [] },
    parentPost: { type: mongoose.Schema.Types.ObjectId, ref: "ForumPost", default: null },
    status: { type: String, enum: ["active", "hidden"], default: "active" },
  },
  { timestamps: true }
);

forumPostSchema.virtual("isTopic").get(function () {
  return !this.parentPost;
});

module.exports = mongoose.model("ForumPost", forumPostSchema);

