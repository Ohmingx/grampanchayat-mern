const express = require('express');
const router = express.Router();
const { getMembers, createMember, deleteMember } = require('../controllers/memberController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/').get(getMembers).post(protect, admin, upload.single('photo'), createMember);
router.route('/:id').delete(protect, admin, deleteMember);

module.exports = router;
