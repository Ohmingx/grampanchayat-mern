import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Trash2, Plus, X, FileText } from 'lucide-react';

const ManageDocuments = () => {
    const [docs, setDocs] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState('');
    const [file, setFile] = useState(null);

    const fetchDocs = async () => {
        try {
            const { data } = await api.get('/documents');
            setDocs(data);
        } catch (error) { console.error(error); }
    };

    useEffect(() => { fetchDocs(); }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Delete this document?')) {
            await api.delete(`/documents/${id}`);
            fetchDocs();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('title', title);
        if (file) data.append('file', file);

        await api.post('/documents', data, { headers: { 'Content-Type': 'multipart/form-data' } });
        setShowForm(false);
        setTitle('');
        setFile(null);
        fetchDocs();
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h1>Manage Documents</h1>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? 'Close' : 'Add Document'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', marginBottom: '2rem', borderRadius: '8px' }}>
                    <input type="text" placeholder="Document Title" value={title} onChange={e => setTitle(e.target.value)} required style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem' }} />
                    <input type="file" onChange={e => setFile(e.target.files[0])} required style={{ marginBottom: '1rem' }} />
                    <button type="submit" className="btn btn-primary">Upload</button>
                </form>
            )}

            <div style={{ background: 'white', padding: '1rem', borderRadius: '8px' }}>
                {docs.map(doc => (
                    <div key={doc._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #eee' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <FileText size={20} />
                            <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer">{doc.title}</a>
                        </div>
                        <button onClick={() => handleDelete(doc._id)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={18} /></button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageDocuments;
