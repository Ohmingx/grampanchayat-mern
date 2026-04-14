const express = require('express');
const router = express.Router();
const { protect, checkRole } = require('../middleware/authMiddleware');
const {
    generateCertificate,
    getMyCertificates,
    getAllCertificates,
    verifyCertificate
} = require('../controllers/certificateController');

// Public Verification (No Auth)
router.get('/verify/:certificateNumber', verifyCertificate);

// Protected Routes
router.use(protect);

router.post('/generate/:applicationId', checkRole(['staff', 'admin']), generateCertificate);
router.get('/my', checkRole(['citizen']), getMyCertificates);
router.get('/', checkRole(['staff', 'admin']), getAllCertificates);

module.exports = router;
