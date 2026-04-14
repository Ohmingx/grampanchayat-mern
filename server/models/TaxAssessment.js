const mongoose = require('mongoose');

const taxAssessmentSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Citizen
        required: true
    },
    propertyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Property',
        required: false // Optional for Water Tax if not linked to strict property ID logic, but usually is
    },
    ownerName: { type: String }, // Snapshot for easier display
    taxType: {
        type: String,
        enum: ['property', 'water'],
        required: true
    },
    assessmentYear: {
        type: Number,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    dueDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['unpaid', 'paid', 'overdue'],
        default: 'unpaid'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('TaxAssessment', taxAssessmentSchema);
