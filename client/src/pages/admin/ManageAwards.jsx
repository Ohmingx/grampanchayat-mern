import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Trash2 } from 'lucide-react';

const ManageAwards = () => {
    const [awards, setAwards] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState('');
    const [year, setYear] = useState('');
    const [desc, setDesc] = useState('');
    const [image, setImage] = useState(null);

    const fetchAwards = async () => {
        const { data } = await api.get('/awards');
        setAwards(data);
    };

    useEffect(() => { fetchAwards(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('title', title);
        data.append('year', year);
        data.append('description', desc);
        if (image) data.append('image', image);

        await api.post('/awards', data, { headers: { 'Content-Type': 'multipart/form-data' } });
        setShowForm(false);
        setTitle(''); setYear(''); setDesc(''); setImage(null);
        fetchAwards();
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h1>Manage Awards</h1>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>{showForm ? 'Close' : 'Add Award'}</button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', marginBottom: '2rem', borderRadius: '8px' }}>
                    <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required style={{ display: 'block', width: '100%', padding: '0.8rem', marginBottom: '1rem' }} />
                    <input type="text" placeholder="Year" value={year} onChange={e => setYear(e.target.value)} required style={{ display: 'block', width: '100%', padding: '0.8rem', marginBottom: '1rem' }} />
                    <textarea placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} required style={{ display: 'block', width: '100%', padding: '0.8rem', marginBottom: '1rem' }} />
                    <input type="file" onChange={e => setImage(e.target.files[0])} style={{ display: 'block', marginBottom: '1rem' }} />
                    <button type="submit" className="btn btn-primary">Save Award</button>
                </form>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                {awards.map(award => (
                    <div key={award._id} style={{ background: 'white', padding: '1rem', borderRadius: '8px' }}>
                        {award.imageUrl && <img src={award.imageUrl} alt={award.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />}
                        <h3>{award.title} ({award.year})</h3>
                        <button onClick={async () => { if (window.confirm('Delete?')) { await api.delete(`/awards/${award._id}`); fetchAwards(); } }} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer', marginTop: '0.5rem' }}><Trash2 /></button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageAwards;
