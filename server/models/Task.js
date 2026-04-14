const mongoose = require('mongoose');

const taskSchema = mongoose.Schema({
    staffId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    applicationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application',
        required: false // Optional, task might be generic
    },
    taskType: {
        type: String,
        required: true,
        enum: ['application_verification', 'document_check', 'field_visit', 'certificate_review', 'other']
    },
    title: {
        type: String, // Short description/title
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'in_progress', 'completed'],
        default: 'pending'
    },
    assignedDate: {
        type: Date,
        default: Date.now
    },
    completedDate: {
        type: Date
    },
    remarks: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);
