import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const CitizenDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div style={{ padding: '2rem', background: 'var(--bg-light)', minHeight: '100vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', background: 'white', padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h1 style={{ margin: 0, color: '#1a365d' }}>Citizen Dashboard</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontWeight: 'bold' }}>Welcome, {user?.name}</span>
                    <button onClick={handleLogout} style={{ padding: '0.5rem 1rem', background: '#e11d48', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem' }}>My Profile</h3>
                    <p><strong>Name:</strong> {user?.name}</p>
                    <p><strong>Mobile:</strong> {user?.mobileNumber}</p>
                    {/* Aadhaar is masked or not shown for security in basic view */}
                    <p><strong>Status:</strong> <span style={{ color: 'green', fontWeight: 'bold' }}>Verified Citizen</span></p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    <Link to="/citizen/applications" style={{ textDecoration: 'none' }}>
                        <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', cursor: 'pointer', borderLeft: '5px solid #2563eb' }}>
                            <h3 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '0.5rem', color: '#1e293b' }}>Application Status</h3>
                            <p style={{ color: '#64748b' }}>Check the status of your submitted applications.</p>
                            <span style={{ color: '#2563eb', fontWeight: 'bold' }}>View Applications &rarr;</span>
                        </div>
                    </Link>

                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Services</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '15px' }}>
                            <Link to="/citizen/apply" style={{ textDecoration: 'none', color: '#fff', background: '#2563eb', padding: '15px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>New Application</Link>
                            <Link to="/citizen/profile" style={{ textDecoration: 'none', color: '#1a365d', background: '#e0f2fe', padding: '15px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>Update Profile</Link>
                            <Link to="/citizen/family" style={{ textDecoration: 'none', color: '#1a365d', background: '#dcfce7', padding: '15px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>Family Members</Link>
                            <Link to="/citizen/property" style={{ textDecoration: 'none', color: '#1a365d', background: '#ffedd5', padding: '15px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>Property Records</Link>
                            <Link to="/citizen/documents" style={{ textDecoration: 'none', color: '#1a365d', background: '#f3e8ff', padding: '15px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>Documents</Link>
                            <Link to="/citizen/certificates" style={{ textDecoration: 'none', color: '#1a365d', background: '#fff7ed', padding: '15px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold', border: '2px solid #fdba74' }}>My Certificates</Link>
                            <Link to="/citizen/taxes" style={{ textDecoration: 'none', color: '#fff', background: '#ef4444', padding: '15px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold', border: '2px solid #b91c1c' }}>Pay Taxes</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CitizenDashboard;
