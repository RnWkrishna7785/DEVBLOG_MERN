import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import { toast } from "react-toastify";
import { Heart, MessageCircle, Send, Share2, Link2 } from "lucide-react";
import { FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import getImageUrl from "../utils/imageUrl";

const BlogDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(true);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const fetchBlog = async () => {
    try {
      const res = await API.get(`/blogs/${id}`);
      setBlog(res.data);
    } catch (err) {
      toast.error("Failed to fetch blog");
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${id}`);
      setComments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Determine if the current user has liked this blog
  const isLiked = user && blog?.likes?.some(
    (likeId) => likeId.toString() === user.id
  );

  const handleLike = async () => {
    if (!user) {
      return toast.error("Please login to like this blog");
    }
    try {
      const res = await API.post(`/blogs/like/${id}`);
      setBlog({ ...blog, likes: res.data.likes });
      if (!isLiked) {
        toast.success("❤️ You liked this blog!");
      }
    } catch (err) {
      toast.error("Failed to like blog");
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!user) {
      return toast.error("Please login first");
    }
    if (!commentText.trim()) {
      return;
    }
    try {
      await API.post(`/comments/${id}`, { text: commentText });
      setCommentText("");
      fetchComments();
      toast.success("Comment added");
    } catch (err) {
      toast.error("Failed to add comment");
    }
  };

  const handleLikeComment = async (commentId) => {
    if (!user) {
      return toast.error("Please login to like comments");
    }
    try {
      const comment = comments.find(c => c._id === commentId);
      if (comment.likes?.includes(user.id)) {
        await API.post(`/comments/${commentId}/unlike`);
      } else {
        await API.post(`/comments/${commentId}/like`);
      }
      fetchComments();
    } catch (err) {
      toast.error("Failed to like comment");
    }
  };

  // Share handlers
  const blogUrl = window.location.href;
  const blogTitle = blog?.title || "Check out this blog on DevBlog!";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(blogUrl).then(() => {
      toast.success("🔗 Link copied to clipboard!");
      setShowShareMenu(false);
    });
  };

  const handleShareTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(blogTitle)}&url=${encodeURIComponent(blogUrl)}`;
    window.open(url, "_blank");
    setShowShareMenu(false);
  };

  const handleShareWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(blogTitle + " " + blogUrl)}`;
    window.open(url, "_blank");
    setShowShareMenu(false);
  };

  const handleShareLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(blogUrl)}`;
    window.open(url, "_blank");
    setShowShareMenu(false);
  };

  useEffect(() => {
    fetchBlog();
    fetchComments();
  }, [id]);

  // Close share menu on outside click
  useEffect(() => {
    const close = () => setShowShareMenu(false);
    if (showShareMenu) window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [showShareMenu]);

  if (loading) {
    return (
      <div className="text-center mt-10 text-lg font-semibold">
        Loading blog...
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="text-center mt-10 text-red-500">
        Blog not found
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
        {blog.image && (
          <img
            src={getImageUrl(blog.image)}
            alt={blog.title}
            className="w-full h-[400px] object-cover"
          />
        )}
        <div className="p-8">
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
            {blog.category}
          </span>
          <h1 className="text-4xl font-bold text-gray-800 mt-4">
            {blog.title}
          </h1>
          <div className="mt-3 text-gray-500">
            By{" "}
            <span className="font-semibold">
              {blog.author?.name}
            </span>
          </div>
          <p className="mt-6 text-gray-700 leading-8 whitespace-pre-line">
            {blog.content}
          </p>

          {/* Like & Share Action Bar */}
          <div className="mt-8 flex items-center gap-4 flex-wrap">

            {/* Like Button */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 ${
                isLiked
                  ? "bg-red-500 text-white hover:bg-red-600 scale-105"
                  : "bg-red-50 text-red-500 hover:bg-red-100"
              }`}
            >
              <Heart
                size={20}
                fill={isLiked ? "currentColor" : "none"}
                strokeWidth={2}
              />
              <span>{blog.likes.length} {isLiked ? "Liked" : "Like"}</span>
            </button>

            {/* Share Button with Dropdown */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 bg-blue-50 text-blue-600 px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-100 transition"
              >
                <Link2 size={20} />
                <span>Copy Link</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-white shadow-xl rounded-2xl p-8 mt-10">
        <div className="flex items-center gap-2 mb-6">
          <MessageCircle className="text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-800">
            Comments
          </h2>
        </div>
        {user && (
          <form
            onSubmit={handleComment}
            className="flex gap-3 mb-8"
          >
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 rounded-xl hover:bg-blue-700 transition"
            >
              <Send size={18} />
            </button>
          </form>
        )}
        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-gray-500">No comments yet</p>
          ) : (
            comments.map((comment) => (
              <div
                key={comment._id}
                className="border border-gray-200 rounded-xl p-4"
              >
                <div className="font-semibold text-gray-800">
                  {comment.user?.name}
                </div>
                <p className="text-gray-600 mt-1">
                  {comment.text}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <button
                    onClick={() => handleLikeComment(comment._id)}
                    className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm transition ${
                      comment.likes?.includes(user?.id)
                        ? "bg-red-100 text-red-500"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <Heart
                      size={14}
                      fill={comment.likes?.includes(user?.id) ? "currentColor" : "none"}
                    />
                    <span>{comment.likes?.length || 0}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;