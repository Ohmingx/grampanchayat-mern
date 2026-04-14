import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const StaffDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div style={{ padding: '2rem', background: 'var(--bg-light)', minHeight: '100vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', background: 'white', padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h1 style={{ margin: 0, color: '#1a365d' }}>Staff Dashboard</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontWeight: 'bold' }}>{user?.name} (Staff)</span>
                    <button onClick={handleLogout} style={{ padding: '0.5rem 1rem', background: '#e11d48', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
                <Link to="/staff/applications" style={{ textDecoration: 'none', color: '#1a365d', background: '#bae6fd', padding: '20px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                    Assigned Applications
                </Link>
                <Link to="/staff/taxes" style={{ textDecoration: 'none', color: '#fff', background: '#10b981', padding: '20px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                    Tax Collection (POS)
                </Link>
                <Link to="/staff/tasks" style={{ textDecoration: 'none', color: '#fff', background: '#6366f1', padding: '20px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                    My Tasks & Worklog
                </Link>
                <Link to="/staff/reports" style={{ textDecoration: 'none', color: '#fff', background: '#8b5cf6', padding: '20px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                    My Performance
                </Link>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderLeft: '5px solid #16a34a' }}>
                    <h3 style={{ color: '#1e293b', marginBottom: '0.5rem' }}>My Profile</h3>
                    <p style={{ color: '#64748b' }}>Update your contact information.</p>
                </div>
            </div>
        </div>
    );
};

export default StaffDashboard;
