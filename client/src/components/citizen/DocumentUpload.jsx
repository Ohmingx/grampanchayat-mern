import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const DocumentUpload = () => {
    const [documents, setDocuments] = useState([]);
    const [documentType, setDocumentType] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchDocuments = async () => {
        try {
            const { data } = await api.get('/citizen/documents');
            setDocuments(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !documentType) {
            setError('Please select a file and document type');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('documentType', documentType);

        setLoading(true);
        setError('');
        try {
            await api.post('/citizen/documents', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            fetchDocuments();
            setDocumentType('');
            setFile(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Upload failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3>My Documents</h3>

            <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '8px' }}>
                <h4>Upload New Document</h4>
                {error && <div style={{ color: 'red' }}>{error}</div>}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Document Type</label>
                        <input type="text" value={documentType} onChange={(e) => setDocumentType(e.target.value)} placeholder="e.g. Aadhaar, Pan Card" required style={{ width: '100%', padding: '8px' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>File (PDF/Image)</label>
                        <input type="file" onChange={handleFileChange} required accept=".pdf,.jpg,.jpeg,.png" style={{ width: '100%' }} />
                    </div>
                    <button type="submit" disabled={loading} style={{ background: 'var(--primary-color)', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', height: 'fit-content' }}>
                        {loading ? 'Uploading...' : 'Upload'}
                    </button>
                </div>
            </form>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                {documents.map((doc) => (
                    <div key={doc._id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                        <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{doc.documentType}</div>
                        <a href={`${doc.fileUrl}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-color)', display: 'block', marginBottom: '5px' }}>
                            View Document
                        </a>
                        <small style={{ color: '#666' }}>{new Date(doc.createdAt).toLocaleDateString()}</small>
                    </div>
                ))}
                {documents.length === 0 && <p>No documents uploaded yet.</p>}
            </div>
        </div>
    );
};

export default DocumentUpload;
