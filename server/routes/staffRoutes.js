const express = require('express');
const router = express.Router();
const { protect, checkRole } = require('../middleware/authMiddleware');
const {
    getAllStaff,
    createTask,
    getTasks,
    updateTaskStatus,
    getStaffWorkload,
    getMyWorkLogs
} = require('../controllers/staffController');

router.use(protect);

// Admin: Get list of staff (Existing)
router.get('/', checkRole(['admin', 'staff']), getAllStaff);

// Phase 7 Routes

// Admin: Assign Task
router.post('/tasks', checkRole(['admin']), createTask);

// Admin: View Workload
router.get('/workload', checkRole(['admin']), getStaffWorkload);

// Shared: Get Tasks (Admin sees all/filtered, Staff sees own)
router.get('/tasks', checkRole(['admin', 'staff']), getTasks);

// Staff: Status Update
router.put('/tasks/:id/status', checkRole(['staff']), updateTaskStatus);

// Staff: WorkLog
router.get('/worklog', checkRole(['staff']), getMyWorkLogs);

module.exports = router;
