const Application = require('../models/Application');
const path = require('path');
const fs = require('fs');

// Create new application
const createApplication = async (req, res) => {
    try {
        const { serviceType, formData } = req.body;

        let documents = [];
        if (req.files) {
            documents = req.files.map(file => `/uploads/applications/${file.filename}`);
        }

        const application = await Application.create({
            applicantId: req.user._id,
            serviceType,
            formData: JSON.parse(formData), // FormData sends objects as strings
            documents,
            history: [{
                status: 'submitted',
                changedBy: req.user._id,
                remark: 'Application submitted'
            }]
        });

        res.status(201).json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get my applications (Citizen)
const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({ applicantId: req.user._id }).sort({ createdAt: -1 });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get application by ID (Shared)
const getApplicationById = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id)
            .populate('applicantId', 'name mobileNumber')
            .populate('assignedStaff', 'name mobileNumber')
            .populate('history.changedBy', 'name role');

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        // Access control
        if (req.user.role === 'citizen' && application.applicantId._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        // Staff can see if assigned OR if they are an admin
        if (req.user.role === 'staff' &&
            application.assignedStaff?._id.toString() !== req.user._id.toString() &&
            !req.user.isAdmin) {
            // Optional: Allow staff to view unassigned ones? For now sticking to strict "Assigned Only" as per plan
            // But usually admins assign first.
            // If we want staff to see all to "pick" them, we'd change this.
            // Sticking to: Staff see ASSIGNED applications.
            return res.status(403).json({ message: 'Not authorized (Not assigned)' });
        }

        res.json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get assigned applications (Staff)
const getStaffApplications = async (req, res) => {
    try {
        const applications = await Application.find({ assignedStaff: req.user._id })
            .populate('applicantId', 'name mobileNumber')
            .sort({ createdAt: -1 });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all applications (Admin)
const getAllApplications = async (req, res) => {
    try {
        const applications = await Application.find({})
            .populate('applicantId', 'name mobileNumber')
            .populate('assignedStaff', 'name')
            .sort({ createdAt: -1 });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Assign staff (Admin)
const assignStaff = async (req, res) => {
    try {
        const { staffId } = req.body;
        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        application.assignedStaff = staffId;
        // Optionally update history?
        // application.history.push({ status: application.status, changedBy: req.user._id, remark: `Assigned to staff` });

        await application.save();
        res.json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update status (Staff/Admin)
const updateStatus = async (req, res) => {
    try {
        const { status, remark } = req.body;
        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        // Check verification for staff
        if (req.user.role === 'staff' && application.assignedStaff?.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to update this application' });
        }

        application.status = status;
        if (remark) application.remarks = remark;

        application.history.push({
            status,
            changedBy: req.user._id,
            remark
        });

        await application.save();
        res.json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createApplication,
    getMyApplications,
    getApplicationById,
    getStaffApplications,
    getAllApplications,
    assignStaff,
    updateStatus
};
