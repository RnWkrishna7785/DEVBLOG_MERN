const express = require('express');
const router = express.Router();
const { getAllUsers, adminDeleteBlog } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.get('/users', protect, admin, getAllUsers);
router.delete('/blogs/:id', protect, admin, adminDeleteBlog);

module.exports = router;