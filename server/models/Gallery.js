const mongoose = require('mongoose');

const gallerySchema = mongoose.Schema({
    imageUrl: { type: String, required: true },
    caption: { type: String },
    category: { type: String, default: 'General' },
}, {
    timestamps: true,
});

const Gallery = mongoose.model('Gallery', gallerySchema);
module.exports = Gallery;
