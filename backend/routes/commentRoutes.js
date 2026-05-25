const express = require("express");

const router = express.Router();

const {
  addComment,
  getComments,
  deleteComment,
  likeComment,
  unlikeComment,
} = require("../controllers/commentController");

const { protect } = require("../middleware/authMiddleware");

router.post("/:blogId", protect, addComment);
router.get("/:blogId", getComments);
router.delete("/:id", protect, deleteComment);
router.post("/:id/like", protect, likeComment);
router.post("/:id/unlike", protect, unlikeComment);

module.exports = router;
