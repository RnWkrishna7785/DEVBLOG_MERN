import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import { toast } from "react-toastify";
import { Pencil, Trash2, PlusCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import getImageUrl from "../utils/imageUrl";
const Dashboard = () => {
  const { user } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);




  const fetchBlogs = async () => {
    try {
      const res = await API.get("/blogs");
      const userBlogs = res.data.filter(
        (blog) => blog.author?._id === user?.id
      );

      setBlogs(userBlogs);

    } catch (err) {

      toast.error("Failed to fetch blogs");

    } finally {

      setLoading(false);
    }
  };
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {

      await API.delete(`/blogs/${id}`);

      setBlogs(
        blogs.filter((blog) => blog._id !== id)
      );

      toast.success("Blog deleted successfully");

    } catch (err) {

      toast.error("Failed to delete blog");
    }
  };

  useEffect(() => {

    if (user) {
      fetchBlogs();
    }

  }, [user]);

  if (loading) {
    return (
      <div className="text-center mt-10 text-lg font-semibold">
        Loading dashboard...
      </div>
    );
  }
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-10">

        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your blogs
          </p>
        </div>

        <Link
          to="/create"
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          <PlusCircle size={20} />
          Create Blog
        </Link>
      </div>
      {blogs.length === 0 ? (

        <div className="bg-white rounded-2xl shadow-lg p-10 text-center">

          <h2 className="text-2xl font-semibold text-gray-700">
            No blogs created yet
          </h2>

          <p className="text-gray-500 mt-2">
            Start writing your first blog 🚀
          </p>
        </div>

      ) : (

        <div className="grid md:grid-cols-2 gap-6">

          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >

              {blog.image && (
                <img
                   src={getImageUrl(blog.image)}
  alt={blog.title}
                  className="w-full h-52 object-cover"
                />
              )}

              <div className="p-5">

                <div className="flex justify-between items-start">

                  <div>
                    <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
                      {blog.category}
                    </span>

                    <h2 className="text-2xl font-bold text-gray-800 mt-3">
                      {blog.title}
                    </h2>
                  </div>
                </div>

                <p className="text-gray-600 mt-4 line-clamp-3">
                  {blog.content}
                </p>

                <div className="flex gap-3 mt-6">
                  <Link
                    to={`/edit/${blog._id}`}
                    className="flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-xl hover:bg-yellow-200 transition"
                  >
                    <Pencil size={18} />
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-xl hover:bg-red-200 transition"
                  >
                    <Trash2 size={18} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;