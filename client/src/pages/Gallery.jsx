import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';

const Gallery = () => {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGallery = async () => {
            try {
                const { data } = await api.get('/gallery');
                setImages(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchGallery();
    }, []);

    return (
        <Layout>
            <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>Photo Gallery</h1>

            {loading ? <p style={{ textAlign: 'center' }}>Loading gallery...</p> : (
                <div style={{ columns: '3 250px', gap: '1rem' }}>
                    {images.map(img => (
                        <div key={img._id} style={{ marginBottom: '1rem', breakInside: 'avoid', background: 'white', borderRadius: 'var(--border-radius)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                            <img src={img.imageUrl} alt={img.caption || 'Gallery Image'} style={{ width: '100%', display: 'block' }} />
                            {img.caption && (
                                <div style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', color: '#666' }}>
                                    {img.caption}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </Layout>
    );
};

export default Gallery;
