const mongoose = require('mongoose');

const taxPaymentSchema = mongoose.Schema({
    assessmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TaxAssessment',
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    amountPaid: {
        type: Number,
        required: true
    },
    paymentMode: {
        type: String,
        enum: ['online', 'cash'],
        required: true
    },
    transactionId: {
        type: String,
        required: true,
        unique: true
    },
    paymentDate: {
        type: Date,
        default: Date.now
    },
    receiptNumber: {
        type: String,
        required: true,
        unique: true
    },
    collectedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User' // Staff ID, if cash payment
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('TaxPayment', taxPaymentSchema);
