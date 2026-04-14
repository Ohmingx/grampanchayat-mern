const Application = require('../models/Application');
const TaxPayment = require('../models/TaxPayment');
const TaxAssessment = require('../models/TaxAssessment');
const Task = require('../models/Task');
const WorkLog = require('../models/WorkLog');
const Scheme = require('../models/Scheme');
const User = require('../models/User');

// --- OVERVIEW ---
const getOverviewStats = async (req, res) => {
    try {
        const [totalApps, totalRevenue, pendingTasks] = await Promise.all([
            Application.countDocuments(),
            TaxPayment.aggregate([{ $group: { _id: null, total: { $sum: '$amountPaid' } } }]),
            Task.countDocuments({ status: { $ne: 'completed' } })
        ]);

        res.json({
            totalApplications: totalApps,
            totalRevenue: totalRevenue[0]?.total || 0,
            pendingTasks: pendingTasks
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- APPLICATIONS ---
const getApplicationReports = async (req, res) => {
    try {
        const byStatus = await Application.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        const byService = await Application.aggregate([
            { $group: { _id: '$serviceType', count: { $sum: 1 } } }
        ]);

        // Monthly trends (Last 12 months)
        const trends = await Application.aggregate([
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } },
            { $limit: 12 }
        ]);

        res.json({ byStatus, byService, trends });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- REVENUE ---
const getRevenueReports = async (req, res) => {
    try {
        const total = await TaxPayment.aggregate([
            { $group: { _id: null, amount: { $sum: '$amountPaid' } } }
        ]);

        // Dues
        const pending = await TaxAssessment.aggregate([
            { $match: { status: { $ne: 'paid' } } },
            { $group: { _id: null, amount: { $sum: '$amount' } } }
        ]);

        // By Type (Join with Assessment to get type) - bit complex, let's assume we can get it via simpler query or if TaxPayment has type not directly..
        // TaxPayment has 'assessmentId'. TaxAssessment has 'taxType'.
        const byType = await TaxPayment.aggregate([
            {
                $lookup: {
                    from: 'taxassessments',
                    localField: 'assessmentId',
                    foreignField: '_id',
                    as: 'assessment'
                }
            },
            { $unwind: '$assessment' },
            {
                $group: {
                    _id: '$assessment.taxType',
                    amount: { $sum: '$amountPaid' }
                }
            }
        ]);

        res.json({
            collected: total[0]?.amount || 0,
            pending: pending[0]?.amount || 0,
            byType
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- SCHEMES ---
const getSchemeReports = async (req, res) => {
    try {
        // Applications where serviceType = 'scheme'
        // Group by schemeId inside formData? 'formData.schemeName' was saved!
        // We can group by 'formData.schemeName' if available, else standard.
        // Or aggregate Application where serviceType='scheme'.

        const popularity = await Application.aggregate([
            { $match: { serviceType: 'scheme' } },
            {
                $group: {
                    _id: '$formData.schemeName', // Utilizing the name we saved
                    count: { $sum: 1 },
                    approved: { $sum: { $cond: [{ $eq: ['$status', 'approved'] }, 1, 0] } }
                }
            },
            { $sort: { count: -1 } }
        ]);

        res.json({ popularity });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- STAFF (Admin View) ---
const getStaffReports = async (req, res) => {
    try {
        // Workload Aggregation (Similar to phase 7 but maybe more historical)
        // Let's reuse the WorkLog for productivity trends
        const productivity = await WorkLog.aggregate([
            {
                $group: {
                    _id: '$staffId',
                    totalTasks: { $sum: '$tasksCompleted' }
                }
            },
            {
                $lookup: {
                    from: 'users',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'staff'
                }
            },
            { $unwind: '$staff' },
            {
                $project: {
                    name: '$staff.name',
                    totalTasks: 1
                }
            }
        ]);

        res.json({ productivity });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- STAFF (Personal) ---
const getMyPerformance = async (req, res) => {
    try {
        const userId = req.user._id;

        const [pending, completedWeek] = await Promise.all([
            Task.countDocuments({ staffId: userId, status: { $ne: 'completed' } }),
            WorkLog.find({ staffId: userId }).sort({ date: -1 }).limit(7) // Last 7 entries
        ]);

        res.json({
            pendingTasks: pending,
            recentLogs: completedWeek
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getOverviewStats,
    getApplicationReports,
    getRevenueReports,
    getSchemeReports,
    getStaffReports,
    getMyPerformance
};
