import React, { useState, useEffect } from 'react';
import ApplicationTable from '../../components/applications/ApplicationTable';
import api from '../../services/api';
import { Link } from 'react-router-dom';

const StaffApplications = () => {
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const { data } = await api.get('/applications/staff/assigned');
            setApplications(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Assigned Applications</h2>
                <Link to="/staff/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>Back to Dashboard</Link>
            </div>
            <ApplicationTable applications={applications} basePath="/staff/applications" />
        </div>
    );
};

export default StaffApplications;
