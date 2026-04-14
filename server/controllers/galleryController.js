const Gallery = require('../models/Gallery');

// @desc    Get all gallery images
// @route   GET /api/gallery
// @access  Public
const getGallery = async (req, res) => {
    const gallery = await Gallery.find({}).sort({ createdAt: -1 });
    res.json(gallery);
};

// @desc    Add image to gallery
// @route   POST /api/gallery
// @access  Private/Admin
const createGalleryItem = async (req, res) => {
    const { caption, category } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    if (!req.file) {
        res.status(400).json({ message: 'Please upload an image' });
        return;
    }

    const galleryItem = await Gallery.create({
        imageUrl,
        caption,
        category,
    });

    res.status(201).json(galleryItem);
};

// @desc    Delete gallery item
// @route   DELETE /api/gallery/:id
// @access  Private/Admin
const deleteGalleryItem = async (req, res) => {
    const galleryItem = await Gallery.findById(req.params.id);

    if (galleryItem) {
        await galleryItem.deleteOne();
        res.json({ message: 'Gallery item removed' });
    } else {
        res.status(404).json({ message: 'Gallery item not found' });
    }
};

module.exports = { getGallery, createGalleryItem, deleteGalleryItem };
