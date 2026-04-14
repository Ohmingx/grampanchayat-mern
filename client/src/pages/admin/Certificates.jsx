import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AdminCertificates = () => {
    const [certificates, setCertificates] = useState([]);

    useEffect(() => {
        fetchCertificates();
    }, []);

    const fetchCertificates = async () => {
        try {
            const { data } = await api.get('/certificates');
            setCertificates(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h2>Issued Certificates</h2>
            <div style={{ overflowX: 'auto', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginTop: '20px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #eee' }}>
                            <th style={{ padding: '15px' }}>Number</th>
                            <th style={{ padding: '15px' }}>Type</th>
                            <th style={{ padding: '15px' }}>Issued To</th>
                            <th style={{ padding: '15px' }}>Date</th>
                            <th style={{ padding: '15px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {certificates.map(cert => (
                            <tr key={cert._id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '15px' }}>{cert.certificateNumber}</td>
                                <td style={{ padding: '15px', textTransform: 'capitalize' }}>{cert.certificateType}</td>
                                <td style={{ padding: '15px' }}>{cert.issuedTo}</td>
                                <td style={{ padding: '15px' }}>{new Date(cert.issuedDate).toLocaleDateString()}</td>
                                <td style={{ padding: '15px' }}>
                        <a href={`${cert.pdfPath}`} target="_blank" rel="noopener noreferrer" style={{ color: 'blue' }}>
                                        View PDF
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminCertificates;
