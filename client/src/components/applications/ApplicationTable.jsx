import React from 'react';
import { Link } from 'react-router-dom';

const ApplicationTable = ({ applications, basePath }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'approved': return 'green';
            case 'rejected': return 'red';
            case 'under_review': return 'orange';
            default: return 'blue';
        }
    };

    return (
        <div style={{ overflowX: 'auto', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #eee' }}>
                        <th style={{ padding: '15px', textAlign: 'left' }}>ID</th>
                        <th style={{ padding: '15px', textAlign: 'left' }}>Service</th>
                        <th style={{ padding: '15px', textAlign: 'left' }}>Applied On</th>
                        <th style={{ padding: '15px', textAlign: 'left' }}>Status</th>
                        <th style={{ padding: '15px', textAlign: 'left' }}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {applications.map((app) => (
                        <tr key={app._id} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '15px' }}>{app._id.substring(20, 24).toUpperCase()}</td>
                            <td style={{ padding: '15px', textTransform: 'capitalize' }}>{app.serviceType}</td>
                            <td style={{ padding: '15px' }}>{new Date(app.createdAt).toLocaleDateString()}</td>
                            <td style={{ padding: '15px' }}>
                                <span style={{
                                    padding: '5px 10px',
                                    borderRadius: '15px',
                                    background: getStatusColor(app.status),
                                    color: '#fff',
                                    fontSize: '0.8rem',
                                    textTransform: 'capitalize'
                                }}>
                                    {app.status.replace('_', ' ')}
                                </span>
                            </td>
                            <td style={{ padding: '15px' }}>
                                <Link to={`${basePath}/${app._id}`} style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: 'bold' }}>
                                    View
                                </Link>
                            </td>
                        </tr>
                    ))}
                    {applications.length === 0 && (
                        <tr>
                            <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No applications found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ApplicationTable;
