const Comment = require("../models/Comment");
const Blog = require("../models/Blog");
const Notification = require("../models/Notification");

exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;

    const blog = await Blog.findById(req.params.blogId);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    const comment = await Comment.create({
      text,
      user: req.user.id,
      blogId: req.params.blogId,
    });

    if (blog.author.toString() !== req.user.id) {
      await Notification.create({
        recipient: blog.author,
        sender: req.user.id,
        type: "comment",
        blogId: blog._id,
        message: `${req.user.name || "Someone"} commented on your blog.`,
      });
    }

    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      blogId: req.params.blogId,
    }).populate("user", "name").populate("likes", "_id");

    res.json(comments);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    if (comment.user.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    await comment.deleteOne();

    res.json({
      message: "Comment deleted",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.likeComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id)
      .populate("user")
      .populate("blogId", "author");

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    if (comment.likes.includes(req.user.id)) {
      return res.status(400).json({
        message: "Already liked",
      });
    }

    comment.likes.push(req.user.id);
    await comment.save();

    const blog = await Blog.findById(comment.blogId);

    if (comment.user._id.toString() !== req.user.id) {
      await Notification.create({
        recipient: comment.user._id,
        sender: req.user.id,
        type: "like",
        blogId: comment.blogId,
        message: `${req.user.name || "Someone"} liked your comment.`,
      });
    }

    res.json(comment);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.unlikeComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    if (!comment.likes.includes(req.user.id)) {
      return res.status(400).json({
        message: "Not liked yet",
      });
    }

    comment.likes = comment.likes.filter(
      (like) => like.toString() !== req.user.id,
    );
    await comment.save();

    res.json(comment);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
