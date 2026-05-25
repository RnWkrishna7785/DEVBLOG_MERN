const Blog = require('../models/Blog');
const Notification = require('../models/Notification');
const fs = require("fs");
const path = require("path");

exports.getAllBlogs = async (req,res) => {
    try {
        const { category } = req.query;
        let query = {}

        if (category) {
            query.category = category;
        }

        const blogs = await Blog.find(query)
            .populate('author', 'name email');

        res.json(blogs);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id)
            .populate('author', 'name email');

        if (!blog) {
            return res.status(404).json({ msg: "Blog not found" });
        }

        res.json(blog);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createBlog = async (req, res) => {
    try {
        const { title, content, category } = req.body;

        const newBlog = new Blog({
            title,
            content,
            category,
            author: req.user.id,
            image: req.file ? req.file.path : ""
        });

        const blog = await newBlog.save();
        res.status(201).json(blog);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateBlog = async (req, res) => {

  try {

    let blog = await Blog.findById(req.params.id);

    if (!blog) {

      return res.status(404).json({
        msg: "Blog not found"
      });
    }


    if (
      blog.author.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {

      return res.status(401).json({
        msg: "User not authorized"
      });
    }

    if (req.file && blog.image) {

      const oldImagePath = path.join(
        __dirname,
        "..",
        blog.image
      );

      if (fs.existsSync(oldImagePath)) {

        fs.unlinkSync(oldImagePath);
      }
    }

    blog.title = req.body.title || blog.title;

    blog.content = req.body.content || blog.content;

    blog.category = req.body.category || blog.category;
    if (req.file) {

      blog.image = req.file.path;
    }

    await blog.save();

    res.json(blog);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
};

exports.deleteBlog = async (req, res) => {

  try {

    let blog = await Blog.findById(req.params.id);

    if (!blog) {

      return res.status(404).json({
        msg: "Blog not found"
      });
    }

    if (
      blog.author.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {

      return res.status(401).json({
        msg: "User not authorized"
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
      msg: "Blog and image removed successfully"
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
};
exports.likeUnlikeBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({ msg: "Blog not found" });
        }

        let isLiked = false;
        if (blog.likes.includes(req.user.id)) {
            blog.likes = blog.likes.filter(
                id => id.toString() !== req.user.id
            );
        } else {
            blog.likes.push(req.user.id);
            isLiked = true;
        }

        await blog.save();

        if (isLiked && blog.author.toString() !== req.user.id) {
            try {
                await Notification.create({
                    recipient: blog.author,
                    sender: req.user.id,
                    type: "like",
                    blogId: blog._id,
                    message: `${req.user.name || "Someone"} liked your blog.`,
                });
            } catch (notifyErr) {
                console.error("Error creating notification: ", notifyErr);
            }
        }

        res.json({
            msg: "Like status updated",
            likes: blog.likes
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};