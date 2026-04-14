const mongoose = require('mongoose');

const workLogSchema = mongoose.Schema({
    staffId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    date: {
        type: String, // Format YYYY-MM-DD for easy querying per day
        required: true
    },
    tasksCompleted: {
        type: Number,
        default: 0
    },
    remarks: {
        type: String // Optional daily summary
    }
}, {
    timestamps: true
});

// Ensure one log per staff per day
workLogSchema.index({ staffId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('WorkLog', workLogSchema);
