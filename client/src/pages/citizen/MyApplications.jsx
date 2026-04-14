import React, { useState, useEffect } from 'react';
import ApplicationTable from '../../components/applications/ApplicationTable';
import api from '../../services/api';
import { Link } from 'react-router-dom';

const MyApplications = () => {
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const { data } = await api.get('/applications/my');
            setApplications(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>My Applications</h2>
                <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>Back to Dashboard</Link>
            </div>
            <ApplicationTable applications={applications} basePath="/citizen/applications" />
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <Link to="/citizen/apply" style={{ padding: '10px 20px', background: 'var(--primary-color)', color: '#fff', borderRadius: '4px', textDecoration: 'none' }}>
                    New Application
                </Link>
            </div>
        </div>
    );
};

export default MyApplications;
