const express = require('express');
const router = express.Router();
const {
    loginUser,
    getMe,
    registerUser,
    registerCitizen,
    verifyOtp,
    createStaff,
    getUsers
} = require('../controllers/authController');
const { protect, admin, checkRole } = require('../middleware/authMiddleware');

router.post('/login', loginUser);
router.post('/register', registerUser); // Legacy/Admin setup
router.get('/me', protect, getMe);

// Citizen Auth
router.post('/register-citizen', registerCitizen);
router.post('/verify-otp', verifyOtp);

// Admin Routes for Staff Management
router.post('/create-staff', protect, admin, createStaff); // or checkRole(['admin'])
router.get('/users', protect, admin, getUsers);

module.exports = router;
