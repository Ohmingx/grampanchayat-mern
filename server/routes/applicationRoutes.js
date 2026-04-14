const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect, checkRole } = require('../middleware/authMiddleware');
const {
    createApplication,
    getMyApplications,
    getApplicationById,
    getStaffApplications,
    getAllApplications,
    assignStaff,
    updateStatus
} = require('../controllers/applicationController');

const multerS3 = require('multer-s3');
const s3Client = require('../config/s3');

// Multer Config
const storage = multerS3({
    s3: s3Client,
    bucket: process.env.AWS_S3_BUCKET_NAME || 'my-app-bucket',
    metadata: function (req, file, cb) {
        cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
        cb(null, `applications/${req.user._id}-${Date.now()}-${file.originalname}`);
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

router.use(protect);

// Citizen Routes
router.post('/', checkRole(['citizen']), upload.array('documents', 5), createApplication);
router.get('/my', checkRole(['citizen']), getMyApplications);

// Staff Routes
// MUST be before /:id otherwise 'staff' is treated as an id
router.get('/staff/assigned', checkRole(['staff']), getStaffApplications);

// Admin Routes
router.get('/', checkRole(['admin']), getAllApplications);
router.put('/:id/assign', checkRole(['admin']), assignStaff);

// Shared Staff/Admin
router.put('/:id/status', checkRole(['staff', 'admin']), updateStatus);

// Generic ID Route (Must be last GET)
router.get('/:id', getApplicationById);

module.exports = router;
