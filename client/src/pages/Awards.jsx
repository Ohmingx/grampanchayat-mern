import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';

const Awards = () => {
    const [awards, setAwards] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAwards = async () => {
            try {
                const { data } = await api.get('/awards');
                setAwards(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchAwards();
    }, []);

    return (
        <Layout>
            <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>Village Awards (Puraskar)</h1>

            {loading ? <p style={{ textAlign: 'center' }}>Loading awards...</p> : (
                awards.length > 0 ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {awards.map(award => (
                            <div key={award._id} style={{ background: 'white', borderRadius: 'var(--border-radius)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                                {award.imageUrl && (
                                    <img src={award.imageUrl} alt={award.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                )}
                                <div style={{ padding: '1.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                        <h3>{award.title}</h3>
                                        <span style={{ background: 'var(--secondary-color)', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>{award.year}</span>
                                    </div>
                                    <p>{award.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : <p style={{ textAlign: 'center' }}>No awards found.</p>
            )}
        </Layout>
    );
};

export default Awards;
