const mongoose = require('mongoose');

const schemeSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    organization: {
        type: String,
        default: 'Grampanchayat'
    },
    benefits: {
        type: String,
        required: true
    },
    eligibilityCriteria: {
        minAge: { type: Number },
        maxAge: { type: Number },
        gender: { type: String, enum: ['All', 'Male', 'Female', 'Other'] },
        maxIncome: { type: Number },
        propertyRequired: { type: Boolean, default: false }, // Must own property
        residenceYears: { type: Number, default: 0 } // Min years of residence
    },
    requiredDocuments: [{
        type: String // List of doc names like 'Aadhaar', 'Income Certificate'
    }],
    isActive: {
        type: Boolean,
        default: true
    },
    startDate: {
        type: Date
    },
    endDate: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Scheme', schemeSchema);
