const mongoose = require('mongoose');

const taxRateSchema = mongoose.Schema({
    taxType: {
        type: String,
        required: true,
        enum: ['property', 'water']
    },
    propertyType: {
        type: String, // 'house', 'land', 'shop' - optional if taxType is water but good validation
        required: true
    },
    ratePerUnit: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        required: true, // 'sq_ft', 'flat_rate'
        enum: ['sq_ft', 'flat_rate']
    },
    effectiveYear: {
        type: Number, // Year this rate is applicable for
        required: true,
        default: new Date().getFullYear()
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('TaxRate', taxRateSchema);
