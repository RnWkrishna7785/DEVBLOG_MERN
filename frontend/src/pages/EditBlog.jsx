import { useEffect, useState } from "react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

import API from "../api/axios";

import { toast } from "react-toastify";

import {
  PenSquare,
  Pencil
} from "lucide-react";
import getImageUrl from "../utils/imageUrl";

const EditBlog = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "",
  });

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);

  const fetchBlog = async () => {

    try {

      const res = await API.get(`/blogs/${id}`);

      setFormData({
        title: res.data.title,
        content: res.data.content,
        category: res.data.category,
      });

      if (res.data.image) {
setPreview(
  getImageUrl(res.data.image)
);
      }

    } catch (err) {

      toast.error("Failed to fetch blog");
    }
  };

  useEffect(() => {

    fetchBlog();

  }, []);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleImageChange = (e) => {

    const file = e.target.files[0];

    if (file) {

      setImage(file);


      setPreview(
        URL.createObjectURL(file)
      );
    }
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

    await API.put(`/blogs/${id}`, data);

    toast.success(
      "Blog updated successfully"
    );

    navigate("/dashboard");

  } catch (err) {

    toast.error(
      err.response?.data?.message ||
      "Failed to update blog"
    );

  } finally {

    setLoading(false);
  }
};

  return (

    <div className="max-w-3xl mx-auto px-4 py-10">

      <div className="bg-white shadow-xl rounded-2xl p-8">

        <div className="flex items-center gap-3 mb-8">

          <PenSquare
            className="text-blue-600"
            size={30}
          />

          <h1 className="text-3xl font-bold text-gray-800">
            Edit Blog
          </h1>

        </div>

   
        {preview && (

          <div className="relative mb-8">

            <img
              src={preview}
              alt="Blog"
              className="w-full h-80 object-cover rounded-2xl"
            />


            <label className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg cursor-pointer hover:bg-gray-100 transition">

              <Pencil
                size={20}
                className="text-blue-600"
              />

              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />

            </label>

          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Blog Title
            </label>

            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title"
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
              value={formData.category}
              onChange={handleChange}
              placeholder="Technology, Travel..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>


          <div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Blog Content
            </label>

            <textarea
              rows="10"
              name="content"
              required
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your blog content..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            ></textarea>

          </div>


          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-blue-400"
          >

            {loading
              ? "Updating Blog..."
              : "Update Blog"}

          </button>

        </form>

      </div>

    </div>
  );
};

export default EditBlog;