const PhoneNumber = require('../models/PhoneNumber');

// @desc    Get all phone numbers
// @route   GET /api/phonenumbers
// @access  Public
const getPhoneNumbers = async (req, res) => {
    const phoneNumbers = await PhoneNumber.find({}).sort({ department: 1 });
    res.json(phoneNumbers);
};

// @desc    Add a phone number
// @route   POST /api/phonenumbers
// @access  Private/Admin
const createPhoneNumber = async (req, res) => {
    const { department, contactName, phoneNumber } = req.body;

    const newPhoneNumber = await PhoneNumber.create({
        department,
        contactName,
        phoneNumber,
    });

    res.status(201).json(newPhoneNumber);
};

// @desc    Delete a phone number
// @route   DELETE /api/phonenumbers/:id
// @access  Private/Admin
const deletePhoneNumber = async (req, res) => {
    const phoneNumber = await PhoneNumber.findById(req.params.id);

    if (phoneNumber) {
        await phoneNumber.deleteOne();
        res.json({ message: 'Phone Number removed' });
    } else {
        res.status(404).json({ message: 'Phone Number not found' });
    }
};

module.exports = { getPhoneNumbers, createPhoneNumber, deletePhoneNumber };
