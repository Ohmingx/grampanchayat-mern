const express = require('express');
const router = express.Router();
const { getAwards, createAward, deleteAward } = require('../controllers/awardController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/').get(getAwards).post(protect, admin, upload.single('image'), createAward);
router.route('/:id').delete(protect, admin, deleteAward);

module.exports = router;
