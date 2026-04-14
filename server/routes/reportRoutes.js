const express = require('express');
const router = express.Router();
const { protect, checkRole } = require('../middleware/authMiddleware');
const {
    getOverviewStats,
    getApplicationReports,
    getRevenueReports,
    getSchemeReports,
    getStaffReports,
    getMyPerformance
} = require('../controllers/reportController');

router.use(protect);

// Admin Routes
router.get('/overview', checkRole(['admin']), getOverviewStats);
router.get('/applications', checkRole(['admin']), getApplicationReports);
router.get('/revenue', checkRole(['admin']), getRevenueReports);
router.get('/schemes', checkRole(['admin']), getSchemeReports);
router.get('/staff', checkRole(['admin']), getStaffReports);

// Staff Routes
router.get('/staff/me', checkRole(['staff']), getMyPerformance);

module.exports = router;
