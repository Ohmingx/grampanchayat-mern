const Member = require('../models/Member');

// @desc    Get all members
// @route   GET /api/members
// @access  Public
const getMembers = async (req, res) => {
    const members = await Member.find({});
    res.json(members);
};

// @desc    Create a member
// @route   POST /api/members
// @access  Private/Admin
const createMember = async (req, res) => {
    const { name, designation, phone, termStart, termEnd } = req.body;
    const photoUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const member = new Member({
        name,
        designation,
        phone,
        photoUrl,
        termStart,
        termEnd,
    });

    const createdMember = await member.save();
    res.status(201).json(createdMember);
};

// @desc    Delete a member
// @route   DELETE /api/members/:id
// @access  Private/Admin
const deleteMember = async (req, res) => {
    const member = await Member.findById(req.params.id);

    if (member) {
        await member.deleteOne(); // updated from remove()
        res.json({ message: 'Member removed' });
    } else {
        res.status(404).json({ message: 'Member not found' });
    }
};

module.exports = { getMembers, createMember, deleteMember };
