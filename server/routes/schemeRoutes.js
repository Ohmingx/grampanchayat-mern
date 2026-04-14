const express = require('express');
const router = express.Router();
const { protect, checkRole } = require('../middleware/authMiddleware');
const {
    createScheme,
    updateScheme,
    getAllSchemes,
    getActiveSchemes,
    checkSchemeEligibility,
    applyForScheme,
    getSchemeApplications
} = require('../controllers/schemeController');

router.use(protect);

// Admin Routes
router.post('/', checkRole(['admin']), createScheme);
router.put('/:id', checkRole(['admin']), updateScheme);
router.get('/admin', checkRole(['staff', 'admin']), getAllSchemes); // Staff might need to see inactive ones too?

// Staff Routes
router.get('/applications', checkRole(['staff', 'admin']), getSchemeApplications);

// Citizen Routes
router.get('/', checkRole(['citizen', 'staff']), getActiveSchemes); // Staff also needs to see active ones to guide citizens
router.get('/:id/eligibility', checkRole(['citizen']), checkSchemeEligibility);
router.post('/apply', checkRole(['citizen']), applyForScheme);

module.exports = router;
