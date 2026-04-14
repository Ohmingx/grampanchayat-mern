const express = require('express');
const router = express.Router();
const { protect, checkRole } = require('../middleware/authMiddleware');
const {
    setTaxRate,
    getTaxRates,
    generateAssessments,
    getMyTaxes,
    getPendingTaxes,
    payTax,
    getRevenueReport
} = require('../controllers/taxController');

router.use(protect);

// Admin Routes
router.post('/rates', checkRole(['admin']), setTaxRate);
router.get('/rates', getTaxRates); // Visible to all? or just admin/staff? Let's allow all auth
router.post('/generate-assessments', checkRole(['admin']), generateAssessments);
router.get('/revenue', checkRole(['admin']), getRevenueReport);

// Staff/Admin Routes
router.get('/pending', checkRole(['staff', 'admin']), getPendingTaxes);

// Shared/Citizen Routes
router.get('/my', checkRole(['citizen']), getMyTaxes);
router.post('/pay', payTax); // Can be called by citizen (Online) or Staff (Cash)

module.exports = router;
