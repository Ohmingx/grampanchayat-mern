const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect, checkRole } = require('../middleware/authMiddleware');
const {
    getProfile,
    upsertProfile,
    getFamily,
    addFamilyMember,
    deleteFamilyMember,
    getProperties,
    addProperty,
    deleteProperty,
    getDocuments,
    uploadDocument
} = require('../controllers/citizenController');

// Multer Configuration
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/citizen-documents/');
    },
    filename(req, file, cb) {
        cb(null, `${req.user._id}-${Date.now()}${path.extname(file.originalname)}`);
    },
});

function checkFileType(file, cb) {
    const filetypes = /jpg|jpeg|png|pdf/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb('Images and PDFs only!');
    }
}

const upload = multer({
    storage,
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    },
});

// All routes protected and restricted to citizens
router.use(protect);
router.use(checkRole(['citizen']));

// Profile
router.get('/profile', getProfile);
router.post('/profile', upsertProfile);

// Family
router.get('/family', getFamily);
router.post('/family', addFamilyMember);
router.delete('/family/:id', deleteFamilyMember);

// Property
router.get('/property', getProperties);
router.post('/property', addProperty);
router.delete('/property/:id', deleteProperty);

// Documents
router.get('/documents', getDocuments);
router.post('/documents', upload.single('file'), uploadDocument);

module.exports = router;
