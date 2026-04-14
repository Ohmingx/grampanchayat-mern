const mongoose = require('mongoose');

const phoneNumberSchema = mongoose.Schema({
    department: { type: String, required: true },
    contactName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
}, {
    timestamps: true,
});

const PhoneNumber = mongoose.model('PhoneNumber', phoneNumberSchema);
module.exports = PhoneNumber;
