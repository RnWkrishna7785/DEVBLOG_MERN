import { useEffect, useState } from "react";
import API from "../api/axios";
import BlogCard from "../components/BlogCard";
import { Search } from "lucide-react";
import { toast } from "react-toastify";

const Home = () => {

  const [blogs, setBlogs] = useState([]);

  const [filteredBlogs, setFilteredBlogs] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const fetchBlogs = async () => {

    try {

      const res = await API.get("/blogs");

      setBlogs(res.data);

      setFilteredBlogs(res.data);

    } catch (err) {

      toast.error("Failed to fetch blogs");

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchBlogs();

  }, []);
  useEffect(() => {

    let updatedBlogs = [...blogs];

    if (search.trim() !== "") {

      updatedBlogs = updatedBlogs.filter((blog) =>
        blog.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (category !== "All") {

      updatedBlogs = updatedBlogs.filter(
        (blog) => blog.category === category
      );
    }

    setFilteredBlogs(updatedBlogs);

  }, [search, category, blogs]);

  const categories = [
    "All",
    ...new Set(blogs.map((blog) => blog.category)),
  ];

  if (loading) {

    return (
      <div className="text-center mt-10 text-xl font-bold">
        Loading blogs...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <div className="text-center mb-10">

        <h1 className="text-5xl font-bold text-gray-800">
          Latest Blogs
        </h1>

        <p className="text-gray-500 mt-3 text-lg">
          Discover amazing stories and ideas
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10">

        <div className="relative w-full md:w-1/2">

          <Search
            className="absolute left-4 top-3.5 text-gray-400"
            size={20}
          />

          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        >

          {categories.map((cat, index) => (

            <option
              key={index}
              value={cat}
            >
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filteredBlogs.length === 0 ? (

        <div className="text-center mt-20">

          <h2 className="text-3xl font-bold text-gray-700">
            No blogs found
          </h2>

          <p className="text-gray-500 mt-3">
            Try another keyword or category
          </p>
        </div>

      ) : (

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredBlogs.map((blog) => (

            <BlogCard
              key={blog._id}
              blog={blog}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;