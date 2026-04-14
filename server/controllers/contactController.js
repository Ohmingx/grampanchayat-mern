const Contact = require('../models/Contact');

// @desc    Submit contact form
// @route   POST /api/contacts
// @access  Public
const createContact = async (req, res) => {
    const { name, email, phone, reason } = req.body;

    const contact = await Contact.create({
        name,
        email,
        phone,
        reason,
    });

    res.status(201).json(contact);
};

// @desc    Get all contact submissions
// @route   GET /api/contacts
// @access  Private/Admin
const getContacts = async (req, res) => {
    const contacts = await Contact.find({}).sort({ createdAt: -1 });
    res.json(contacts);
};

module.exports = { createContact, getContacts };
