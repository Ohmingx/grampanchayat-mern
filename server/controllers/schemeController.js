const Scheme = require('../models/Scheme');
const Application = require('../models/Application');
const checkEligibility = require('../utils/eligibilityChecker');
const User = require('../models/User');

// Admin: Create Scheme
const createScheme = async (req, res) => {
    try {
        const scheme = await Scheme.create(req.body);
        res.status(201).json(scheme);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Admin: Update Status/Edit
const updateScheme = async (req, res) => {
    try {
        const scheme = await Scheme.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(scheme);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Admin: Get All (including inactive)
const getAllSchemes = async (req, res) => {
    try {
        const schemes = await Scheme.find({}).sort({ createdAt: -1 });
        res.json(schemes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Citizen: Get Active Schemes
const getActiveSchemes = async (req, res) => {
    try {
        const schemes = await Scheme.find({ isActive: true }).sort({ createdAt: -1 });
        res.json(schemes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Citizen: Check Eligibility
const checkSchemeEligibility = async (req, res) => {
    try {
        const scheme = await Scheme.findById(req.params.id);
        if (!scheme) return res.status(404).json({ message: 'Scheme not found' });

        const user = await User.findById(req.user._id);
        const result = await checkEligibility(user, scheme);

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Citizen: Apply
const applyForScheme = async (req, res) => {
    try {
        const { schemeId, formData, documents } = req.body; // Documents from frontend upload (paths)

        const scheme = await Scheme.findById(schemeId);
        if (!scheme) return res.status(404).json({ message: 'Scheme not found' });

        // Final Eligibility Re-check (Secure)
        const user = await User.findById(req.user._id);
        const { eligible } = await checkEligibility(user, scheme);
        if (!eligible) return res.status(400).json({ message: 'You are not eligible for this scheme.' });

        const existing = await Application.findOne({
            applicantId: req.user._id,
            serviceType: 'scheme',
            'formData.schemeId': schemeId
        });

        if (existing) return res.status(400).json({ message: 'Already applied for this scheme.' });

        // Store scheme name in formData for easier display
        const finalFormData = {
            ...formData,
            schemeId: schemeId,
            schemeName: scheme.name
        };

        const application = await Application.create({
            applicantId: req.user._id,
            serviceType: 'scheme',
            formData: finalFormData, // Stores scheme specific answers
            documents: documents || [],
            status: 'submitted'
        });

        res.status(201).json(application);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Staff/Admin: Get Scheme Applications
// Reuse generic ApplicationController? Or specialized?
// Let's make a specialized one to filter by scheme easily or just use generic one with query.
// Generic application route `GET /` allows filtering?
// Let's add specific logic here if needed, or rely on Phase 3 generic route.
// Phase 3 `getAllApplications` returns all. 
// We can use generic `getApplications` with `?serviceType=scheme` if supported.
// But let's add a helper here just in case.
const getSchemeApplications = async (req, res) => {
    try {
        const apps = await Application.find({ serviceType: 'scheme' })
            .populate('applicantId', 'name mobileNumber')
            .sort({ createdAt: -1 });
        res.json(apps);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createScheme,
    updateScheme,
    getAllSchemes,
    getActiveSchemes,
    checkSchemeEligibility,
    applyForScheme,
    getSchemeApplications
};
