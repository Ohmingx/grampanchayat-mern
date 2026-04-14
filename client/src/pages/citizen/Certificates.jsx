import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

const Certificates = () => {
    const [certificates, setCertificates] = useState([]);

    useEffect(() => {
        fetchCertificates();
    }, []);

    const fetchCertificates = async () => {
        try {
            const { data } = await api.get('/certificates/my');
            setCertificates(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>My Certificates</h2>
                <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>Back to Dashboard</Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {certificates.map(cert => (
                    <div key={cert._id} style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderTop: '4px solid var(--primary-color)' }}>
                        <h3 style={{ textTransform: 'capitalize', marginBottom: '10px' }}>{cert.certificateType} Certificate</h3>
                        <p><strong>To:</strong> {cert.issuedTo}</p>
                        <p><strong>Date:</strong> {new Date(cert.issuedDate).toLocaleDateString()}</p>
                        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '15px' }}>{cert.certificateNumber}</p>

                        <a href={`${cert.pdfPath}`} target="_blank" rel="noopener noreferrer"
                            style={{
                                display: 'block',
                                textAlign: 'center',
                                padding: '10px',
                                background: 'var(--primary-color)',
                                color: '#fff',
                                borderRadius: '4px',
                                textDecoration: 'none'
                            }}>
                            Download PDF ⬇
                        </a>
                    </div>
                ))}
                {certificates.length === 0 && <p>No certificates issued yet.</p>}
            </div>
        </div>
    );
};

export default Certificates;
