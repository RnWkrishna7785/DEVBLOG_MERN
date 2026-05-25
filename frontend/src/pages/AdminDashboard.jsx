import { useEffect, useState } from "react";
import API from "../api/axios";
import { toast } from "react-toastify";
import {
  Users,
  FileText,
  Trash2,
  ShieldCheck,
} from "lucide-react";

const AdminDashboard = () => {

  const [users, setUsers] = useState([]);

  const [blogs, setBlogs] = useState([]);

  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {

    try {

      const res = await API.get("/admin/users");

      setUsers(res.data);

    } catch (err) {

      toast.error("Failed to fetch users");
    }
  };

  const fetchBlogs = async () => {

    try {

      const res = await API.get("/blogs");

      setBlogs(res.data);

    } catch (err) {

      toast.error("Failed to fetch blogs");
    }
  };

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Delete this blog?"
    );

    if (!confirmDelete) return;

    try {

      await API.delete(`/admin/blogs/${id}`);

      setBlogs(
        blogs.filter((blog) => blog._id !== id)
      );

      toast.success("Blog deleted");

    } catch (err) {

      toast.error("Failed to delete blog");
    }
  };

  useEffect(() => {

    const loadData = async () => {

      await Promise.all([
        fetchUsers(),
        fetchBlogs(),
      ]);

      setLoading(false);
    };

    loadData();

  }, []);

  if (loading) {

    return (
      <div className="text-center mt-10 text-xl font-bold">
        Loading Admin Dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <div className="flex items-center gap-3 mb-10">

        <ShieldCheck
          className="text-blue-600"
          size={32}
        />

        <h1 className="text-4xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">

        <div className="bg-white shadow-lg rounded-2xl p-6">

          <div className="flex items-center gap-4">

            <div className="bg-blue-100 p-4 rounded-xl">
              <Users className="text-blue-600" />
            </div>

            <div>
              <h2 className="text-gray-500">
                Total Users
              </h2>

              <p className="text-3xl font-bold text-gray-800">
                {users.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6">

          <div className="flex items-center gap-4">

            <div className="bg-green-100 p-4 rounded-xl">
              <FileText className="text-green-600" />
            </div>

            <div>
              <h2 className="text-gray-500">
                Total Blogs
              </h2>

              <p className="text-3xl font-bold text-gray-800">
                {blogs.length}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white shadow-lg rounded-2xl p-6 mb-10">

        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Users
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full border-collapse">

            <thead>

              <tr className="bg-gray-100 text-left">

                <th className="p-4">Name</th>

                <th className="p-4">Email</th>

                <th className="p-4">Role</th>
              </tr>
            </thead>

            <tbody>

              {users.map((user) => (

                <tr
                  key={user._id}
                  className="border-b"
                >

                  <td className="p-4 font-medium">
                    {user.name}
                  </td>

                  <td className="p-4">
                    {user.email}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        user.role === "admin"
                          ? "bg-red-100 text-red-600"
                          : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {user.role}
                    </span>

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-2xl p-6">

        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Blogs
        </h2>

        <div className="space-y-5">

          {blogs.map((blog) => (

            <div
              key={blog._id}
              className="border rounded-2xl p-5 flex justify-between items-start"
            >

              <div>

                <h3 className="text-xl font-bold text-gray-800">
                  {blog.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  By {blog.author?.name}
                </p>

                <span className="inline-block mt-3 bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full">
                  {blog.category}
                </span>
              </div>

              <button
                onClick={() => handleDelete(blog._id)}
                className="bg-red-100 text-red-600 p-3 rounded-xl hover:bg-red-200 transition"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;