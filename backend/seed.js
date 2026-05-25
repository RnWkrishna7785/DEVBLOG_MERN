const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Blog = require("./models/Blog");

const blogs = require("./data/blogs");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const importBlogs = async () => {

  try {

    await Blog.deleteMany();

    const sampleBlogs = blogs.map((blog) => ({
      ...blog,

      author: "69fc1f229b13f685bf845859"
    }));

    await Blog.insertMany(sampleBlogs);

    console.log("Blogs Inserted");

    process.exit();

  } catch (error) {

    console.log(error);

    process.exit(1);
  }
};

importBlogs();