import React from 'react';
import DocumentUpload from '../../components/citizen/DocumentUpload';
import { Link } from 'react-router-dom';

const Documents = () => {
    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>My Documents</h2>
                <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>Back to Dashboard</Link>
            </div>
            <DocumentUpload />
        </div>
    );
};

export default Documents;
