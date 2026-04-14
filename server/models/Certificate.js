const mongoose = require('mongoose');

const certificateSchema = mongoose.Schema({
    applicationId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Application',
        unique: true // One certificate per application
    },
    certificateNumber: {
        type: String,
        required: true,
        unique: true
    },
    certificateType: {
        type: String,
        required: true // 'birth', 'death', 'income', etc.
    },
    issuedTo: {
        type: String,
        required: true // Name of the person
    },
    issuedDate: {
        type: Date,
        default: Date.now
    },
    pdfPath: {
        type: String,
        required: true
    },
    qrCodeData: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Certificate', certificateSchema);
