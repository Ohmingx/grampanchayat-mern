import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLayout = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path) => location.pathname.includes(path);

    const navItems = [
        { path: '/admin/dashboard', label: 'Dashboard' },
        { path: '/admin/applications', label: 'Applications' }, // New Link
        { path: '/admin/members', label: 'Members' },
        { path: '/admin/documents', label: 'Documents' },
        { path: '/admin/events', label: 'Events' },
        { path: '/admin/awards', label: 'Awards' },
        { path: '/admin/gallery', label: 'Gallery' },
        { path: '/admin/phonenumbers', label: 'Phone Numbers' },
        { path: '/admin/contacts', label: 'Contact Requests' },
        { path: '/admin/certificates', label: 'Issued Certificates' },
        { path: '/admin/taxes', label: 'Tax & Revenue' },
        { path: '/admin/staff-tasks', label: 'Staff Tasks & Workload' },
        { path: '/admin/reports', label: 'Reports & Analytics' },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar */}
            <div style={{ width: '250px', background: '#1e293b', color: '#fff', padding: '20px', display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ marginBottom: '30px', textAlign: 'center', borderBottom: '1px solid #334155', paddingBottom: '20px' }}>Admin Panel</h2>
                <nav style={{ flex: 1 }}>
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                display: 'block',
                                padding: '12px 15px',
                                color: isActive(item.path) ? '#fff' : '#94a3b8',
                                textDecoration: 'none',
                                background: isActive(item.path) ? '#334155' : 'transparent',
                                borderRadius: '4px',
                                marginBottom: '5px'
                            }}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <button onClick={handleLogout} style={{ padding: '12px', background: '#dc2626', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: 'auto' }}>
                    Logout
                </button>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, background: '#f1f5f9', padding: '20px', overflowY: 'auto' }}>
                <Outlet />
            </div>
        </div>
    );
};

export default AdminLayout;
