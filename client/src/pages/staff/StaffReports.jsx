import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import KPIStat from '../../components/reports/KPIStat';

const StaffReports = () => {
    const [stats, setStats] = useState({ pendingTasks: 0, recentLogs: [] });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const { data } = await api.get('/reports/staff/me');
            setStats(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <h2>My Performance</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <KPIStat label="Current Pending Tasks" value={stats.pendingTasks} color="#ea580c" />
                <KPIStat label="Days Worked (Last 7 Days)" value={stats.recentLogs.length} color="#3b82f6" />
            </div>

            <h3>Recent Productivity</h3>
            <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
                            <th style={{ padding: '10px' }}>Date</th>
                            <th style={{ padding: '10px' }}>Tasks Completed</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.recentLogs.map((log, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px' }}>{log.date}</td>
                                <td style={{ padding: '10px', color: 'green', fontWeight: 'bold' }}>{log.tasksCompleted}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StaffReports;
