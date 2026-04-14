const express = require('express');
const router = express.Router();
const { getPhoneNumbers, createPhoneNumber, deletePhoneNumber } = require('../controllers/phoneNumberController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getPhoneNumbers).post(protect, admin, createPhoneNumber);
router.route('/:id').delete(protect, admin, deletePhoneNumber);

module.exports = router;
