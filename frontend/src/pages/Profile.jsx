import { useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";

import API from "../api/axios";

import BlogCard from "../components/BlogCard";

import {
  FaUser,
  FaEnvelope,
  FaShieldAlt ,
  FaRegFileAlt,
  FaSignOutAlt
} from "react-icons/fa";

import { toast } from "react-toastify";

const Profile = () => {

  const { user, logout } = useAuth();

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

      toast.error("Failed to load profile");

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchBlogs();

  }, [user]);

  if (loading) {

    return (

      <div className="text-center mt-20 text-2xl font-bold">
        Loading Profile...
      </div>
    );
  }

  return (

    <div className="max-w-6xl mx-auto px-4 py-10">

      
      <div className="bg-white rounded-3xl shadow-md p-8 mb-10">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

        
          <div className="flex items-center gap-5">

        
            <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">

              <FaUser className="text-blue-600 text-5xl" />
            </div>

            <div>

              <h1 className="text-3xl font-bold text-gray-800">
                {user?.name}
              </h1>

              <div className="flex items-center gap-2 text-gray-500 mt-2">

                <FaEnvelope />

                <span>{user?.email}</span>
              </div>

              <div className="flex items-center gap-2 mt-2">

                <FaShieldAlt  className="text-green-600" />

                <span className="capitalize font-semibold text-gray-700">
                  {user?.role}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">

            <div className="flex items-center gap-2 text-blue-600 font-bold text-lg">

              <FaRegFileAlt />

              <span>{blogs.length} Blogs</span>
            </div>

            <button
              onClick={logout}
              className="flex items-center gap-2 bg-red-500 text-white px-5 py-2 rounded-xl hover:bg-red-600 transition"
            >

              <FaSignOutAlt />

              Logout
            </button>
          </div>
        </div>
      </div>

      <div>

        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Your Blogs
        </h2>

        {blogs.length === 0 ? (

          <div className="bg-white p-10 rounded-2xl text-center shadow">

            <h3 className="text-2xl font-bold text-gray-700">
              No Blogs Yet
            </h3>

            <p className="text-gray-500 mt-2">
              Start writing your first blog 🚀
            </p>
          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {blogs.map((blog) => (

              <BlogCard
                key={blog._id}
                blog={blog}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;