import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import TaskCard from '../../components/staff/TaskCard';
import WorkSummary from '../../components/staff/WorkSummary';

const StaffTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [workLogs, setWorkLogs] = useState([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [taskRes, logRes] = await Promise.all([
                api.get('/staff/tasks'),
                api.get('/staff/worklog')
            ]);
            setTasks(taskRes.data);
            setWorkLogs(logRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h2>My Workspace</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '20px', marginTop: '20px' }}>
                {/* Tasks Column */}
                <div>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                        <button onClick={() => setFilter('all')} style={{ padding: '8px 15px', borderRadius: '20px', border: 'none', background: filter === 'all' ? '#1f2937' : '#e5e7eb', color: filter === 'all' ? '#fff' : '#000', cursor: 'pointer' }}>All Tasks</button>
                        <button onClick={() => setFilter('pending')} style={{ padding: '8px 15px', borderRadius: '20px', border: 'none', background: filter === 'pending' ? '#fbbf24' : '#e5e7eb', color: filter === 'pending' ? '#fff' : '#000', cursor: 'pointer' }}>Pending</button>
                        <button onClick={() => setFilter('in_progress')} style={{ padding: '8px 15px', borderRadius: '20px', border: 'none', background: filter === 'in_progress' ? '#3b82f6' : '#e5e7eb', color: filter === 'in_progress' ? '#fff' : '#000', cursor: 'pointer' }}>In Progress</button>
                        <button onClick={() => setFilter('completed')} style={{ padding: '8px 15px', borderRadius: '20px', border: 'none', background: filter === 'completed' ? '#10b981' : '#e5e7eb', color: filter === 'completed' ? '#fff' : '#000', cursor: 'pointer' }}>Completed</button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
                        {filteredTasks.map(task => (
                            <TaskCard key={task._id} task={task} onUpdate={fetchData} isStaff={true} />
                        ))}
                        {filteredTasks.length === 0 && <p>No tasks found.</p>}
                    </div>
                </div>

                {/* Sidebar Stats */}
                <div>
                    <WorkSummary stats={workLogs} />
                </div>
            </div>
        </div>
    );
};

export default StaffTasks;
