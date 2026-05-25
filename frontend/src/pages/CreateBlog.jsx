import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { toast } from "react-toastify";
import { PenSquare, ImagePlus } from "lucide-react";

const CreateBlog = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "",
  });

  const [image, setImage] = useState(null);

  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      setLoading(true);

      const data = new FormData();

      data.append("title", formData.title);
      data.append("content", formData.content);
      data.append("category", formData.category);

      if (image) {
        data.append("image", image);
      }

      await API.post("/blogs", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Blog created successfully!");

      navigate("/");

    } catch (err) {

      toast.error(
        err.response?.data?.message || "Failed to create blog"
      );

    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      <div className="bg-white shadow-xl rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-8">
          <PenSquare className="text-blue-600" size={30} />
          <h1 className="text-3xl font-bold text-gray-800">
            Create New Blog
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Blog Title
            </label>

            <input
              type="text"
              name="title"
              required
              placeholder="Enter blog title..."
              value={formData.title}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>

            <input
              type="text"
              name="category"
              required
              placeholder="Technology, Travel, Food..."
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Blog Content
            </label>

            <textarea
              rows="8"
              name="content"
              required
              placeholder="Write your blog here..."
              value={formData.content}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Upload Image
            </label>

            <label className="flex items-center gap-3 border border-dashed border-gray-400 rounded-xl px-4 py-5 cursor-pointer hover:bg-gray-50 transition">
              <ImagePlus className="text-blue-600" />

              <span className="text-gray-600">
                {image ? image.name : "Choose an image"}
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-blue-400"
          >
            {loading ? "Creating Blog..." : "Publish Blog"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateBlog;