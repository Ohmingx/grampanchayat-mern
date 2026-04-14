import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Trash2 } from 'lucide-react';

const ManageGallery = () => {
    const [images, setImages] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [caption, setCaption] = useState('');
    const [image, setImage] = useState(null);

    const fetchGallery = async () => {
        const { data } = await api.get('/gallery');
        setImages(data);
    };

    useEffect(() => { fetchGallery(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('caption', caption);
        data.append('image', image);

        await api.post('/gallery', data, { headers: { 'Content-Type': 'multipart/form-data' } });
        setShowForm(false);
        setCaption(''); setImage(null);
        fetchGallery();
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h1>Manage Gallery</h1>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>{showForm ? 'Close' : 'Add Image'}</button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', marginBottom: '2rem', borderRadius: '8px' }}>
                    <input type="text" placeholder="Caption" value={caption} onChange={e => setCaption(e.target.value)} style={{ display: 'block', width: '100%', padding: '0.8rem', marginBottom: '1rem' }} />
                    <input type="file" onChange={e => setImage(e.target.files[0])} required style={{ display: 'block', marginBottom: '1rem' }} />
                    <button type="submit" className="btn btn-primary">Upload Image</button>
                </form>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
                {images.map(img => (
                    <div key={img._id} style={{ position: 'relative' }}>
                        <img src={img.imageUrl} alt={img.caption} style={{ width: '100%', borderRadius: '8px' }} />
                        <button onClick={async () => { if (window.confirm('Delete?')) { await api.delete(`/gallery/${img._id}`); fetchGallery(); } }} style={{ position: 'absolute', top: 5, right: 5, background: 'red', color: 'white', border: 'none', borderRadius: '50%', padding: '5px', cursor: 'pointer' }}><Trash2 size={16} /></button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageGallery;
