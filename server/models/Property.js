const mongoose = require('mongoose');

const propertySchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    propertyType: {
        type: String,
        enum: ['house', 'land', 'shop'],
        required: true
    },
    propertyNumber: {
        type: String,
        required: true
    },
    size: {
        type: Number, // Changed from 'area' (string) to 'size' (number) for calculation, keeping 'area' field for legacy or alias
        required: true,
        alias: 'area'
    },
    ownershipType: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Property', propertySchema);
