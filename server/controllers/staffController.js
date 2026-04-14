const User = require('../models/User');
const Task = require('../models/Task');
const WorkLog = require('../models/WorkLog');
const Application = require('../models/Application');

// Get All Staff (Existing)
const getAllStaff = async (req, res) => {
    try {
        const staff = await User.find({ role: 'staff' }).select('-password');
        res.json(staff);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- PHASE 7 NEW METHODS ---

// Admin: Create/Assign Task
const createTask = async (req, res) => {
    try {
        const { staffId, title, taskType, applicationId, remarks } = req.body;

        const task = await Task.create({
            staffId,
            title,
            taskType,
            applicationId,
            remarks,
            status: 'pending'
        });

        // Optional: If linked to Application, maybe update App history? 
        // Keeping it simple for now (Task is separate entity tracking work)

        res.status(201).json(task);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get Tasks
// Admin: Get All (or filter by staff)
// Staff: Get My Tasks
const getTasks = async (req, res) => {
    try {
        let query = {};

        if (req.user.role === 'staff') {
            query.staffId = req.user._id;
        } else if (req.query.staffId) {
            query.staffId = req.query.staffId;
        }

        // Populate application details if linked
        const tasks = await Task.find(query)
            .populate('staffId', 'name')
            .populate('applicationId', 'serviceType status') // minimal fields
            .sort({ createdAt: -1 });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Staff: Update Task Status
const updateTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, remarks } = req.body;

        const task = await Task.findById(id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        // Check ownership
        if (task.staffId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        // If completing, update date
        if (status === 'completed' && task.status !== 'completed') {
            task.completedDate = Date.now();

            // Auto-update WorkLog for today
            const today = new Date().toISOString().split('T')[0];
            await WorkLog.findOneAndUpdate(
                { staffId: req.user._id, date: today },
                { $inc: { tasksCompleted: 1 } },
                { upsert: true, new: true }
            );
        }

        task.status = status;
        if (remarks) task.remarks = remarks; // Append or overwrite? Simple overwrite.

        await task.save();
        res.json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Admin: Get Staff Workload (Stats)
const getStaffWorkload = async (req, res) => {
    try {
        // Aggregate tasks by status per staff
        const workload = await Task.aggregate([
            {
                $group: {
                    _id: '$staffId',
                    total: { $sum: 1 },
                    completed: { $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] } },
                    pending: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } },
                    in_progress: { $sum: { $cond: [{ $eq: ['$status', 'in_progress'] }, 1, 0] } }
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
            {
                $unwind: '$staff'
            },
            {
                $project: {
                    name: '$staff.name',
                    total: 1,
                    completed: 1,
                    pending: 1,
                    in_progress: 1
                }
            }
        ]);

        res.json(workload);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Staff: Get My WorkLog History
const getMyWorkLogs = async (req, res) => {
    try {
        const logs = await WorkLog.find({ staffId: req.user._id }).sort({ date: -1 }).limit(30);
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllStaff,
    createTask,
    getTasks,
    updateTaskStatus,
    getStaffWorkload,
    getMyWorkLogs
};
