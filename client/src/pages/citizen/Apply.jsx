import React from 'react';
import ApplicationForm from '../../components/applications/ApplicationForm';
import { useNavigate, Link } from 'react-router-dom';

const Apply = () => {
    const navigate = useNavigate();

    const handleSuccess = () => {
        alert('Application Submitted Successfully!');
        navigate('/citizen/applications');
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Apply for Service</h2>
                <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>Back to Dashboard</Link>
            </div>
            <ApplicationForm onSubmit={handleSuccess} />
        </div>
    );
};

export default Apply;
