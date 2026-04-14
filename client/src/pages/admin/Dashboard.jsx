import React from 'react';

const Dashboard = () => {
    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Dashboard Overview</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)', borderLeft: '5px solid var(--primary-color)' }}>
                    <h3>Welcome Admin</h3>
                    <p>Manage your Grampanchayat portal from here.</p>
                </div>
                {/* Stats placeholders */}
                <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)', borderLeft: '5px solid var(--secondary-color)' }}>
                    <h3>System Status</h3>
                    <p>All services operational.</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
