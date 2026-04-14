import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';

const VerifyCertificate = () => {
    const { certificateNumber } = useParams();
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        // Must handle encoded slashes if any. React Router decodes params usually.
        // But our cert number has slashes GP/2026/... 
        // If it comes as one param, we need to ensure router catches it.
        // Route is /verify/:certificateNumber* usually or we encode it?
        // Let's assume user visits /verify/GP-2026-BIRTH-1234 (dashes?) or we send raw.
        // The QR code link we generated: /verify/${certNumber}
        // If certNumber contains slashes, browser might treat as sub-routes.
        // Solution: We should probably encode the certificate number in the QR code or use dashes in ID.
        // Current implementation in controller uses slashes.
        // Let's rely on encoded URL or React Router * splat.
        // Actually, simpler: backend controller generated cert number with slashes.
        // Let's try to fetch it. ideally verify via query param ?cert=... is safer.
        // But requirement said /verify/:certificateNumber

        // WORKAROUND: We will encodeURIComponent when generating link, and decode here.
        // Wait, if I visit /verify/GP/2023/..., React Router needs "/*" to match.
        // Let's check App.jsx route definition later.

        verify();
    }, [certificateNumber]);

    const verify = async () => {
        try {
            // If certificateNumber has slashes, it might be split? 
            // We'll rely on the route being /verify/* or similar.
            // Let's assume we pass it as a query param or a safe string.
            // Re-reading controller: certNumber = GP/YYYY/TYPE/SEQ
            // Let's assume for now we can send it encoded.

            const { data } = await api.get(`/certificates/verify/${encodeURIComponent(certificateNumber)}`);
            setResult(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Verification Failed');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div style={{ padding: '50px', textAlign: 'center' }}>Verifying...</div>;

    if (error) return (
        <div style={{ padding: '50px', textAlign: 'center', color: 'red' }}>
            <h1>INVALID CERTIFICATE</h1>
            <p>{error}</p>
        </div>
    );

    return (
        <div style={{ padding: '50px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ border: '5px solid green', padding: '30px', borderRadius: '10px' }}>
                <h1 style={{ color: 'green', marginBottom: '20px' }}>✓ VALID CERTIFICATE</h1>
                <div style={{ textAlign: 'left', lineHeight: '1.6' }}>
                    <p><strong>Certificate Number:</strong> {result.certificateNumber}</p>
                    <p><strong>Type:</strong> <span style={{ textTransform: 'capitalize' }}>{result.type}</span></p>
                    <p><strong>Issued To:</strong> {result.issuedTo}</p>
                    <p><strong>Issued Date:</strong> {new Date(result.issuedDate).toLocaleDateString()}</p>
                </div>
                <div style={{ marginTop: '30px', fontSize: '0.9rem', color: '#666' }}>
                    This certificate is officially issued by Grampanchayat.
                </div>
            </div>
        </div>
    );
};

export default VerifyCertificate;
