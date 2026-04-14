const mongoose = require('mongoose');

const familyMemberSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    name: {
        type: String,
        required: true
    },
    relation: {
        type: String,
        required: true
    },
    dateOfBirth: {
        type: Date,
        required: true
    },
    aadhaarNumber: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('FamilyMember', familyMemberSchema);
