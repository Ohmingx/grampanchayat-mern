const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register a new citizen
// @route   POST /api/auth/register-citizen
// @access  Public
const registerCitizen = async (req, res) => {
    const { name, mobileNumber, aadhaarNumber, password } = req.body;

    if (!name || !mobileNumber || !aadhaarNumber || !password) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    const userExists = await User.findOne({ mobileNumber });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists with this mobile number' });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    console.log(`OTP for ${mobileNumber}: ${otp}`); // Log OTP to console

    // Hash password handled by model pre-save hook
    const user = await User.create({
        name,
        mobileNumber,
        aadhaarNumber,
        password,
        role: 'citizen',
        isVerified: false,
        otp,
        otpExpires
    });

    if (user) {
        res.status(201).json({
            message: 'Registration successful. Please verify OTP sent to your mobile.',
            mobileNumber: user.mobileNumber
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
// @access  Public
const verifyOtp = async (req, res) => {
    const { mobileNumber, otp } = req.body;

    const user = await User.findOne({ mobileNumber });

    if (!user) {
        return res.status(400).json({ message: 'User not found' });
    }

    if (user.isVerified) {
        return res.status(400).json({ message: 'User already verified' });
    }

    if (user.otp === otp && user.otpExpires > Date.now()) {
        user.isVerified = true;
        user.otp = undefined;
        user.otpExpires = undefined;
        await user.save();

        res.json({
            _id: user._id,
            name: user.name,
            mobileNumber: user.mobileNumber,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid or expired OTP' });
    }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { username, mobileNumber, password } = req.body;

    // Find by username (admin legacy) or mobileNumber (citizen/staff)
    const query = username ? { username } : { mobileNumber };
    const user = await User.findOne(query);

    if (user && (await user.matchPassword(password))) {
        // block if citizen is not verified
        if (user.role === 'citizen' && !user.isVerified) {
            return res.status(401).json({ message: 'Account not verified. Please verify OTP.' });
        }

        res.json({
            _id: user._id,
            name: user.name || user.username,
            email: user.email,
            mobileNumber: user.mobileNumber,
            role: user.role || (user.isAdmin ? 'admin' : 'citizen'),
            isAdmin: user.isAdmin,
            token: generateToken(user._id),
        });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
};

// @desc    Get user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            _id: user._id,
            name: user.name || user.username,
            email: user.email,
            mobileNumber: user.mobileNumber,
            role: user.role || (user.isAdmin ? 'admin' : 'citizen'),
            isAdmin: user.isAdmin,
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc    Create a Staff User
// @route   POST /api/auth/create-staff
// @access  Private (Admin Only)
const createStaff = async (req, res) => {
    const { name, mobileNumber, password } = req.body;

    const userExists = await User.findOne({ mobileNumber });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
        name,
        mobileNumber,
        password,
        role: 'staff',
        isVerified: true, // Staff created by admin is auto-verified
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            name: user.name,
            role: user.role,
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    Get all users (Staff & Citizens)
// @route   GET /api/auth/users
// @access  Private (Admin Only)
const getUsers = async (req, res) => {
    const users = await User.find({}).select('-password');
    res.json(users);
};

// @desc    Register a new admin (Legacy/Internal)
const registerUser = async (req, res) => {
    const { username, password } = req.body;
    // ... Legacy implementation for initial setup ...
    const userExists = await User.findOne({ username });
    if (userExists) {
        res.status(400).json({ message: 'User already exists' });
        return;
    }
    const user = await User.create({
        username,
        password,
        isAdmin: true,
        role: 'admin',
        isVerified: true
    });
    if (user) {
        res.status(201).json({
            _id: user._id,
            username: user.username,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

module.exports = { loginUser, getMe, registerUser, registerCitizen, verifyOtp, createStaff, getUsers };
