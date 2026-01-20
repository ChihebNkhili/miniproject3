// models/forumPost.js
const mongoose = require('mongoose');

const forumPostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: function() {
      return !this.parentPost;
    }
  },
  body: {
    type: String,
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  parentPost: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ForumPost',
    default: null
  },
  // NEW: Add category field
  category: {
    type: String,
    enum: ['question', 'idea', 'project', 'announcement', 'general', 'discussion'],
    default: 'general'
  },
  tags: [{
    type: String,
    trim: true
  }],
  status: {
    type: String,
    enum: ['active', 'hidden'],
    default: 'active'
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: []
  }],
  // NEW: For analytics
  viewCount: {
    type: Number,
    default: 0
  },
  // NEW: Mark as solved (for questions)
  solved: {
    type: Boolean,
    default: false
  },
  solvedReply: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ForumPost',
    default: null
  }
}, {
  timestamps: true
});

// Indexes for better performance
forumPostSchema.index({ parentPost: 1, status: 1, createdAt: -1 });
forumPostSchema.index({ status: 1, createdAt: -1 });
forumPostSchema.index({ likes: 1 });
// NEW: Index for categories
forumPostSchema.index({ category: 1, createdAt: -1 });
forumPostSchema.index({ author: 1, createdAt: -1 });

// Virtual for replies count
forumPostSchema.virtual('replies', {
  ref: 'ForumPost',
  localField: '_id',
  foreignField: 'parentPost',
  count: true
});

module.exports = mongoose.model('ForumPost', forumPostSchema);