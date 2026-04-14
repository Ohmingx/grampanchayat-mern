const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
    name: { type: String, required: false }, // Optional for admin, required for citizen/staff
    username: { type: String, unique: true, sparse: true }, // Kept for legacy admin, sparse allows null/duplicates if not present
    email: { type: String, unique: true, sparse: true },
    mobileNumber: { type: String, required: true, unique: true },
    aadhaarNumber: { type: String }, // Citizen only
    password: { type: String, required: true },
    role: { 
        type: String, 
        enum: ['citizen', 'staff', 'admin'], 
        default: 'citizen' 
    },
    isVerified: { type: Boolean, default: false },
    otp: { type: String },
    otpExpires: { type: Date },
    isAdmin: { type: Boolean, default: false }, // Kept for backward compatibility
}, {
    timestamps: true,
});

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model('User', userSchema);
module.exports = User;
