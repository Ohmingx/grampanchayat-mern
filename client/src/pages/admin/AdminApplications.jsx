import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const AdminApplications = () => {
    const [applications, setApplications] = useState([]);
    const [staffList, setStaffList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [appRes, staffRes] = await Promise.all([
                api.get('/applications'),
                api.get('/staff')
            ]);
            setApplications(appRes.data);
            setStaffList(staffRes.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleAssign = async (appId, staffId) => {
        try {
            await api.put(`/applications/${appId}/assign`, { staffId });
            alert('Staff assigned successfully');
            fetchData(); // Refresh list to show assigned name
        } catch (err) {
            alert('Failed to assign staff');
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'approved': return 'green';
            case 'rejected': return 'red';
            case 'under_review': return 'orange';
            default: return 'blue';
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Application Management</h2>
            </div>

            <div style={{ overflowX: 'auto', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #eee' }}>
                            <th style={{ padding: '15px' }}>ID</th>
                            <th style={{ padding: '15px' }}>Service</th>
                            <th style={{ padding: '15px' }}>Applicant</th>
                            <th style={{ padding: '15px' }}>Date</th>
                            <th style={{ padding: '15px' }}>Status</th>
                            <th style={{ padding: '15px' }}>Assigned To</th>
                            <th style={{ padding: '15px' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {applications.map((app) => (
                            <tr key={app._id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '15px' }}>{app._id.substring(20, 24).toUpperCase()}</td>
                                <td style={{ padding: '15px', textTransform: 'capitalize' }}>{app.serviceType}</td>
                                <td style={{ padding: '15px' }}>{app.applicantId?.name}</td>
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
                                    <select
                                        value={app.assignedStaff?._id || ''}
                                        onChange={(e) => handleAssign(app._id, e.target.value)}
                                        style={{ padding: '5px' }}
                                    >
                                        <option value="">Unassigned</option>
                                        {staffList.map(staff => (
                                            <option key={staff._id} value={staff._id}>{staff.name}</option>
                                        ))}
                                    </select>
                                </td>
                                <td style={{ padding: '15px' }}>
                                    <Link to={`/admin/applications/${app._id}`} style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: 'bold' }}>
                                        Manage
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminApplications;
