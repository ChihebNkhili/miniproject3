const conversationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    type: {
      type: String,
      enum: ["general", "pole", "staff"],
      required: true
    },

    pole: {
      type: String,
      enum: ["pole1", "pole2", "pole3", "pole4", "pole5"],
      default: null
    },

    members: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    ],

    rolesAllowed: [
      { type: String, enum: ["admin", "moderator", "member"] }
    ],

    lastMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message"
    }
  },
  { timestamps: true }
);
module.exports = mongoose.model("Conversation", conversationSchema);