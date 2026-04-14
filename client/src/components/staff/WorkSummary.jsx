import React from 'react';

const WorkSummary = ({ stats }) => {
    // Expected stats array: { date, tasksCompleted, remarks } OR aggregated numbers
    // If array, we show list. 

    // Let's assume we pass an array of WorkLogs
    return (
        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3>Work History (Last 30 Days)</h3>
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                    <thead>
                        <tr style={{ background: '#f9fafb', borderBottom: '2px solid #eee' }}>
                            <th style={{ padding: '8px', textAlign: 'left' }}>Date</th>
                            <th style={{ padding: '8px', textAlign: 'center' }}>Tasks</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.map((log, index) => (
                            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '8px' }}>{log.date}</td>
                                <td style={{ padding: '8px', textAlign: 'center', fontWeight: 'bold', color: 'green' }}>{log.tasksCompleted}</td>
                            </tr>
                        ))}
                        {stats.length === 0 && <tr><td colSpan="2" style={{ padding: '10px', textAlign: 'center' }}>No logs found.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default WorkSummary;
