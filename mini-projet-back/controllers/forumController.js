// controllers/forumController.js
const ForumPost = require("../models/forumPost");
const mongoose = require("mongoose");
const { notifyUser } = require("../services/notificationService");
const { incrementStat } = require("./usercontroller");

// Helper function to get category display names
const getCategoryDisplay = (category) => {
  const categories = {
    'question': 'Questions',
    'idea': 'Ideas',
    'project': 'Projects',
    'announcement': 'Announcements',
    'general': 'General',
    'discussion': 'Discussions'
  };
  return categories[category] || 'General';
};

const listTopics = async (req, res) => {
  try {
    const { category, tag, search, sort = 'newest' } = req.query;
    
    let query = { parentPost: null };
    
    // Filter by category if provided
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Filter by tag if provided
    if (tag && tag !== 'all') {
      query.tags = tag;
    }
    
    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { body: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }
    
    let sortOption = { createdAt: -1 };
    
    // Sort options
    switch (sort) {
      case 'popular':
        sortOption = { likes: -1, createdAt: -1 };
        break;
      case 'trending':
        // Trending: recent posts with high engagement
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        query.createdAt = { $gte: oneWeekAgo };
        sortOption = { 'repliesCount': -1, 'likes': -1 };
        break;
      case 'most-viewed':
        sortOption = { viewCount: -1, createdAt: -1 };
        break;
      case 'unsolved':
        query.solved = false;
        query.category = 'question';
        sortOption = { createdAt: -1 };
        break;
    }
    
    const topics = await ForumPost.find(query)
      .populate("author", "firstName lastName username profileImage")
      .sort(sortOption)
      .lean();

    // Calculate replies count for each
    const topicsWithCounts = await Promise.all(
      topics.map(async (topic) => {
        const repliesCount = await ForumPost.countDocuments({
          parentPost: topic._id
        });

        return {
          ...topic,
          repliesCount,
          likesCount: topic.likes ? topic.likes.length : 0,
          categoryDisplay: getCategoryDisplay(topic.category)
        };
      })
    );

    res.json(topicsWithCounts);
  } catch (error) {
    console.error("Error fetching topics:", error);
    res.status(500).json({ message: "Failed to load topics" });
  }
};

const getPopularTopics = async (req, res) => {
  try {
    const { limit = 10, category } = req.query;
    
    let query = { parentPost: null };
    
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Get all topics (top-level posts)
    const topics = await ForumPost.find(query)
      .populate("author", "firstName lastName username profileImage")
      .lean();
    
    // Calculate replies count for each topic
    const topicsWithReplies = await Promise.all(
      topics.map(async (topic) => {
        const repliesCount = await ForumPost.countDocuments({
          parentPost: topic._id
        });
        
        return {
          ...topic,
          repliesCount,
          likesCount: topic.likes ? topic.likes.length : 0,
          popularityScore: (repliesCount * 2) + (topic.likes ? topic.likes.length : 0) + (topic.viewCount || 0 * 0.5),
          categoryDisplay: getCategoryDisplay(topic.category)
        };
      })
    );
    
    // Sort by popularity score (replies * 2 + likes + views * 0.5) and then by date
    const popularTopics = topicsWithReplies
      .sort((a, b) => {
        if (b.popularityScore !== a.popularityScore) {
          return b.popularityScore - a.popularityScore;
        }
        return new Date(b.createdAt) - new Date(a.createdAt);
      })
      .slice(0, parseInt(limit));
    
    res.json(popularTopics);
  } catch (error) {
    console.error("Error fetching popular topics:", error);
    res.status(500).json({ message: "Failed to load popular topics" });
  }
};

// NEW: Get categories statistics
const getCategories = async (req, res) => {
  try {
    const categories = await ForumPost.aggregate([
      { $match: { parentPost: null } },
      { $group: {
        _id: '$category',
        count: { $sum: 1 },
        totalReplies: { $sum: { $size: '$replies' } },
        totalLikes: { $sum: { $size: '$likes' } }
      }},
      { $sort: { count: -1 } }
    ]);

    // Format categories with display names
    const formattedCategories = categories.map(cat => ({
      id: cat._id,
      label: getCategoryDisplay(cat._id),
      count: cat.count,
      totalReplies: cat.totalReplies,
      totalLikes: cat.totalLikes
    }));

    res.json(formattedCategories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ message: "Failed to load categories" });
  }
};

// NEW: Get all tags
const getTags = async (req, res) => {
  try {
    const tags = await ForumPost.aggregate([
      { $match: { parentPost: null } },
      { $unwind: '$tags' },
      { $group: {
        _id: '$tags',
        count: { $sum: 1 }
      }},
      { $sort: { count: -1 } },
      { $limit: 20 }
    ]);

    res.json(tags);
  } catch (error) {
    console.error("Error fetching tags:", error);
    res.status(500).json({ message: "Failed to load tags" });
  }
};

const getTopic = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid topic ID" });
    }

    // Increment view count
    await ForumPost.findByIdAndUpdate(req.params.id, { 
      $inc: { viewCount: 1 } 
    });

    const topic = await ForumPost.findById(req.params.id)
      .populate("author", "firstName lastName username profileImage")
      .populate("solvedReply", "body author createdAt");

    if (!topic || topic.parentPost) {
      return res.status(404).json({ message: "Topic not found" });
    }

    const replies = await ForumPost.find({
      parentPost: topic._id
    })
      .sort({ createdAt: 1 })
      .populate("author", "firstName lastName username profileImage");

    res.json({ 
      topic: {
        ...topic.toObject(),
        likesCount: topic.likes ? topic.likes.length : 0,
        categoryDisplay: getCategoryDisplay(topic.category)
      }, 
      replies 
    });
  } catch (error) {
    console.error("Error fetching topic:", error);
    res.status(500).json({ message: "Failed to load topic" });
  }
};

const createTopic = async (req, res) => {
  try {
    // Validate category
    const validCategories = ['question', 'idea', 'project', 'announcement', 'general', 'discussion'];
    const category = validCategories.includes(req.body.category) 
      ? req.body.category 
      : 'general';

    const topic = await ForumPost.create({
      title: req.body.title,
      body: req.body.body,
      category: category,
      tags: req.body.tags || [],
      author: req.user._id,
      parentPost: null,
    });

    await incrementStat(req.user._id, "postsCreated");
    
    // Populate author before sending response
    await topic.populate("author", "firstName lastName username profileImage");
    
    res.status(201).json({
      ...topic.toObject(),
      repliesCount: 0,
      likesCount: 0,
      categoryDisplay: getCategoryDisplay(topic.category)
    });
  } catch (error) {
    console.error("Error creating topic:", error);
    res.status(500).json({ message: "Failed to create topic" });
  }
};

const replyToTopic = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid topic ID" });
    }

    const parent = await ForumPost.findById(req.params.id);
    if (!parent || parent.parentPost) {
      return res.status(404).json({ message: "Topic not found" });
    }

    const reply = await ForumPost.create({
      body: req.body.body,
      author: req.user._id,
      parentPost: parent._id,
      tags: parent.tags,
      category: parent.category,
    });

    await incrementStat(req.user._id, "postsCreated");

    // Populate author before sending response
    await reply.populate("author", "firstName lastName username profileImage");

    if (parent.author.toString() !== req.user._id.toString()) {
      await notifyUser(
        parent.author,
        `${req.user.firstName} replied to your topic`,
        "forum",
        { topicId: parent._id }
      );
    }

    res.status(201).json(reply);
  } catch (error) {
    console.error("Error replying to topic:", error);
    res.status(500).json({ message: "Failed to reply" });
  }
};

// NEW: Mark reply as solution
const markAsSolution = async (req, res) => {
  try {
    const { id, replyId } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id) || !mongoose.Types.ObjectId.isValid(replyId)) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const topic = await ForumPost.findById(id);
    const reply = await ForumPost.findById(replyId);

    if (!topic || topic.parentPost || !reply || reply.parentPost?.toString() !== id) {
      return res.status(404).json({ message: "Topic or reply not found" });
    }

    // Check if user is topic author or moderator/admin
    if (topic.author.toString() !== req.user._id.toString() && req.user.role === 'member') {
      return res.status(403).json({ message: "Only the topic author can mark a solution" });
    }

    // Toggle solution status
    if (topic.solved && topic.solvedReply?.toString() === replyId) {
      topic.solved = false;
      topic.solvedReply = null;
    } else {
      topic.solved = true;
      topic.solvedReply = replyId;
    }

    await topic.save();

    // Notify the reply author if their reply was marked as solution
    if (topic.solved && reply.author.toString() !== req.user._id.toString()) {
      await notifyUser(
        reply.author,
        `Your reply was marked as the solution to "${topic.title}"`,
        "forum",
        { topicId: topic._id }
      );
    }

    res.json({
      solved: topic.solved,
      solvedReply: topic.solvedReply,
      message: topic.solved ? "Marked as solution" : "Solution unmarked"
    });
  } catch (error) {
    console.error("Error marking solution:", error);
    res.status(500).json({ message: "Failed to mark solution" });
  }
};

const moderatePost = async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // If status field exists in your model
    if (post.status !== undefined) {
      post.status = req.body.status === "active" ? "active" : "hidden";
    }
    await post.save();

    res.json(post);
  } catch (error) {
    console.error("Error moderating post:", error);
    res.status(500).json({ message: "Failed to moderate post" });
  }
};

const likeTopic = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid topic ID" });
    }
    
    const topic = await ForumPost.findById(id);
    if (!topic) {
      return res.status(404).json({ message: "Topic not found" });
    }
    
    const userId = req.user._id;
    const hasLiked = topic.likes?.some(likeId => 
      likeId.toString() === userId.toString()
    );
    
    if (hasLiked) {
      topic.likes = topic.likes.filter(likeId => 
        likeId.toString() !== userId.toString()
      );
    } else {
      if (!topic.likes) topic.likes = [];
      topic.likes.push(userId);
      
      // Increment stat for the topic author when their post is liked
      if (topic.author.toString() !== userId.toString()) {
        await incrementStat(topic.author, "likesReceived");
      }
    }
    
    await topic.save();
    
    res.json({ 
      liked: !hasLiked, 
      likesCount: topic.likes.length,
      likes: topic.likes
    });
    
  } catch (error) {
    console.error("Error liking topic:", error);
    res.status(500).json({ message: "Failed to like topic" });
  }
};

// NEW: Update topic
const updateTopic = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid topic ID" });
    }
    
    const topic = await ForumPost.findById(id);
    if (!topic || topic.parentPost) {
      return res.status(404).json({ message: "Topic not found" });
    }
    
    // Check if user is author or admin/moderator
    if (topic.author.toString() !== req.user._id.toString() && 
        !['admin', 'moderator'].includes(req.user.role)) {
      return res.status(403).json({ message: "Not authorized to edit this topic" });
    }
    
    // Update allowed fields
    if (req.body.title !== undefined) topic.title = req.body.title;
    if (req.body.body !== undefined) topic.body = req.body.body;
    if (req.body.category !== undefined) topic.category = req.body.category;
    if (req.body.tags !== undefined) topic.tags = req.body.tags;
    
    await topic.save();
    
    res.json({
      ...topic.toObject(),
      likesCount: topic.likes ? topic.likes.length : 0,
      categoryDisplay: getCategoryDisplay(topic.category)
    });
  } catch (error) {
    console.error("Error updating topic:", error);
    res.status(500).json({ message: "Failed to update topic" });
  }
};

module.exports = {
  listTopics,
  getPopularTopics,
  getCategories,
  getTags,
  getTopic,
  createTopic,
  replyToTopic,
  markAsSolution,
  moderatePost,
  likeTopic,
  updateTopic,
};