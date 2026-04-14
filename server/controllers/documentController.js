const Document = require('../models/Document');

// @desc    Get all documents
// @route   GET /api/documents
// @access  Public
const getDocuments = async (req, res) => {
    const documents = await Document.find({}).sort({ createdAt: -1 });
    res.json(documents);
};

// @desc    Upload a document
// @route   POST /api/documents
// @access  Private/Admin
const createDocument = async (req, res) => {
    const { title, category } = req.body;
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const document = await Document.create({
        title,
        fileUrl,
        category,
    });

    res.status(201).json(document);
};

// @desc    Delete a document
// @route   DELETE /api/documents/:id
// @access  Private/Admin
const deleteDocument = async (req, res) => {
    const document = await Document.findById(req.params.id);

    if (document) {
        await document.deleteOne();
        res.json({ message: 'Document removed' });
    } else {
        res.status(404).json({ message: 'Document not found' });
    }
};

module.exports = { getDocuments, createDocument, deleteDocument };
