const User = require("../models/User");
const Blog = require("../models/Blog");
const fs = require("fs");
const path = require("path");

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.adminDeleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }
    if (blog.image) {
      const imagePath = path.join(__dirname, "..", blog.image);

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Blog.findByIdAndDelete(req.params.id);

    res.json({
      message: "Blog and image deleted by Admin",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
