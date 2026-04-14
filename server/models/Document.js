const mongoose = require('mongoose');

const documentSchema = mongoose.Schema({
    title: { type: String, required: true },
    fileUrl: { type: String, required: true },
    category: { type: String, default: 'General' },
}, {
    timestamps: true,
});

const Document = mongoose.model('Document', documentSchema);
module.exports = Document;
