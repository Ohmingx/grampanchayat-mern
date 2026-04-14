const Award = require('../models/Award');

// @desc    Get all awards
// @route   GET /api/awards
// @access  Public
const getAwards = async (req, res) => {
    const awards = await Award.find({}).sort({ year: -1 });
    res.json(awards);
};

// @desc    Create an award
// @route   POST /api/awards
// @access  Private/Admin
const createAward = async (req, res) => {
    const { title, year, description } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const award = await Award.create({
        title,
        year,
        description,
        imageUrl,
    });

    res.status(201).json(award);
};

// @desc    Delete an award
// @route   DELETE /api/awards/:id
// @access  Private/Admin
const deleteAward = async (req, res) => {
    const award = await Award.findById(req.params.id);

    if (award) {
        await award.deleteOne();
        res.json({ message: 'Award removed' });
    } else {
        res.status(404).json({ message: 'Award not found' });
    }
};

module.exports = { getAwards, createAward, deleteAward };
