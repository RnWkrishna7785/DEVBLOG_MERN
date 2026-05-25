import { Link, useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const BlogCard = ({ blog }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleReadMore = (e) => {
    if (!user) {
      e.preventDefault();
      navigate("/login");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
      
      {blog.image && (
       <img
  src={
    blog.image.startsWith("http")
      ? blog.image
      : `http://localhost:5000/${blog.image}`
  }
  alt={blog.title}
  className="w-full h-52 object-cover"
/>
      )}

      <div className="p-4">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          {blog.title}
        </h2>

        <p className="text-gray-500 text-sm mb-3">
          {blog.content.slice(0, 80)}...
        </p>

        <div className="flex justify-between items-center">
          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
            {blog.category}
          </span>

          <div className="flex items-center gap-1 text-gray-600">
            <Heart size={16} />
            <span className="text-sm">{blog.likes.length}</span>
          </div>
        </div>

        <Link
          to={`/blog/${blog._id}`}
          onClick={handleReadMore}
          className="block mt-4 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Read More
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;