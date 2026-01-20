const Conversation = require("../models/conversation");

exports.createConversation = async (req, res) => {
  const { name, type, pole, rolesAllowed } = req.body;

  const conversation = await Conversation.create({
    name,
    type,
    pole: pole || null,
    rolesAllowed
  });

  res.status(201).json(conversation);
};

exports.getMyConversations = async (req, res) => {
  const user = req.user;

  const conversations = await Conversation.find({
    $or: [
      { type: "general" },
      { type: "pole", pole: user.pole },
      { type: "staff", rolesAllowed: user.role }
    ]
  }).sort({ updatedAt: -1 });

  res.json(conversations);
};
