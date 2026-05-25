const express = require('express');
const router = express.Router();
const multer = require('multer');
const {
    getAllBlogs,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog,
    likeUnlikeBlog,
} = require('../controllers/blogController');

const { protect } = require('../middleware/authMiddleware');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.get('/', getAllBlogs);
router.get('/:id', getBlogById);


router.post('/', [protect, upload.single('image')], createBlog);
router.put('/:id',[protect, upload.single('image')],updateBlog);
router.delete('/:id', protect, deleteBlog);
router.post('/like/:id', protect, likeUnlikeBlog);

module.exports = router;