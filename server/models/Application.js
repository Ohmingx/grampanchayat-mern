const mongoose = require('mongoose');

const applicationSchema = mongoose.Schema({
    applicantId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    serviceType: {
        type: String,
        required: true,
        enum: ['birth', 'death', 'income', 'residence', 'marriage', 'grievance', 'scheme']
    },
    formData: {
        type: Map,
        of: String // or Mixed if nested objects are needed, but Map<String> is safer for simple forms
        // For more complex forms, we can use: type: mongoose.Schema.Types.Mixed
    },
    documents: [{
        type: String // File paths
    }],
    status: {
        type: String,
        enum: ['submitted', 'under_review', 'approved', 'rejected'],
        default: 'submitted'
    },
    assignedStaff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    remarks: {
        type: String
    },
    history: [{
        status: String,
        changedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        date: {
            type: Date,
            default: Date.now
        },
        remark: String
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Application', applicationSchema);
