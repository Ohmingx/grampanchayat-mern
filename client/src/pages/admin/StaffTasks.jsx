import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import TaskCard from '../../components/staff/TaskCard';

const AdminStaffTasks = () => {
    const [staffList, setStaffList] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [workload, setWorkload] = useState([]);
    const [newTask, setNewTask] = useState({
        staffId: '',
        title: '',
        taskType: 'other',
        remarks: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [staffRes, taskRes, workloadRes] = await Promise.all([
                api.get('/staff'), // Get all staff
                api.get('/staff/tasks'), // Get all tasks
                api.get('/staff/workload') // Get stats
            ]);
            setStaffList(staffRes.data);
            setTasks(taskRes.data);
            setWorkload(workloadRes.data);
            if (staffRes.data.length > 0) {
                setNewTask(prev => ({ ...prev, staffId: staffRes.data[0]._id }));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleAssign = async (e) => {
        e.preventDefault();
        try {
            await api.post('/staff/tasks', newTask);
            alert('Task Assigned!');
            fetchData();
            setNewTask(prev => ({ ...prev, title: '', remarks: '' }));
        } catch (err) {
            alert('Assignment Failed');
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h2>Staff Management & Tasks</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px', marginTop: '20px' }}>
                {/* Left: Assign Form & Workload Monitor */}
                <div>
                    <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                        <h3>Assign New Task</h3>
                        <form onSubmit={handleAssign}>
                            <div style={{ marginBottom: '10px' }}>
                                <label>Assign To</label>
                                <select value={newTask.staffId} onChange={e => setNewTask({ ...newTask, staffId: e.target.value })} style={{ width: '100%', padding: '8px' }}>
                                    {staffList.map(s => <option key={s._id} value={s._id}>{s.name} ({s.mobileNumber})</option>)}
                                </select>
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <label>Task Title</label>
                                <input type="text" value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} style={{ width: '100%', padding: '8px' }} required />
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <label>Type</label>
                                <select value={newTask.taskType} onChange={e => setNewTask({ ...newTask, taskType: e.target.value })} style={{ width: '100%', padding: '8px' }}>
                                    <option value="field_visit">Field Visit</option>
                                    <option value="document_check">Document Check</option>
                                    <option value="application_verification">Application Verification</option>
                                    <option value="certificate_review">Certificate Review</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <label>Instructions</label>
                                <textarea value={newTask.remarks} onChange={e => setNewTask({ ...newTask, remarks: e.target.value })} style={{ width: '100%', padding: '8px' }} rows="2"></textarea>
                            </div>
                            <button type="submit" style={{ width: '100%', padding: '10px', background: 'var(--primary-color)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Assign Task</button>
                        </form>
                    </div>

                    <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                        <h3>Staff Workload Monitor</h3>
                        <table style={{ width: '100%', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ textAlign: 'left' }}>
                                    <th>Staff</th>
                                    <th>Total</th>
                                    <th>Pending</th>
                                    <th>Completed</th>
                                </tr>
                            </thead>
                            <tbody>
                                {workload.map((w, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '8px 0' }}>{w.name}</td>
                                        <td>{w.total}</td>
                                        <td style={{ color: 'orange' }}>{w.pending}</td>
                                        <td style={{ color: 'green', fontWeight: 'bold' }}>{w.completed}</td>
                                    </tr>
                                ))}
                                {workload.length === 0 && <tr><td colSpan="4">No data available</td></tr>}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right: Task Stream */}
                <div>
                    <h3>Task Stream</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
                        {tasks.map(task => (
                            <TaskCard key={task._id} task={task} isStaff={false} />
                        ))}
                        {tasks.length === 0 && <p>No tasks found.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminStaffTasks;
