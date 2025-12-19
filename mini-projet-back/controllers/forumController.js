const ForumPost = require("../models/forumPost");
const { notifyUser } = require("../services/notificationService");
const { incrementStat } = require("./usercontroller");

const listTopics = async (_req, res) => {
  const topics = await ForumPost.find({ parentPost: null, status: "active" })
    .sort({ createdAt: -1 })
    .populate("author", "firstName lastName profileImage");
  res.json(topics);
};

const getTopic = async (req, res) => {
  const topic = await ForumPost.findById(req.params.id).populate("author", "firstName lastName profileImage");
  if (!topic || topic.parentPost) {
    return res.status(404).json({ message: "Topic not found" });
  }

  const replies = await ForumPost.find({ parentPost: topic._id, status: "active" })
    .sort({ createdAt: 1 })
    .populate("author", "firstName lastName profileImage");

  res.json({ topic, replies });
};

const createTopic = async (req, res) => {
  const topic = await ForumPost.create({
    ...req.body,
    author: req.user._id,
    parentPost: null,
  });

  await incrementStat(req.user._id, "postsCreated");
  res.status(201).json(topic);
};

const replyToTopic = async (req, res) => {
  const parent = await ForumPost.findById(req.params.id);
  if (!parent || parent.parentPost) {
    return res.status(404).json({ message: "Topic not found" });
  }

  const reply = await ForumPost.create({
    body: req.body.body,
    tags: parent.tags,
    author: req.user._id,
    parentPost: parent._id,
  });

  await incrementStat(req.user._id, "postsCreated");

  if (parent.author.toString() !== req.user._id.toString()) {
    await notifyUser(parent.author, `${req.user.firstName} replied to your topic`, "forum", {
      topicId: parent._id,
    });
  }

  res.status(201).json(reply);
};

const moderatePost = async (req, res) => {
  const post = await ForumPost.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  post.status = req.body.status || "hidden";
  await post.save();
  res.json(post);
};

module.exports = { listTopics, getTopic, createTopic, replyToTopic, moderatePost };

