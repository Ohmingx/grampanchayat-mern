import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';

const Members = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const { data } = await api.get('/members');
                setMembers(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchMembers();
    }, []);

    return (
        <Layout>
            <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>Grampanchayat Members</h1>

            {loading ? <p style={{ textAlign: 'center' }}>Loading members...</p> : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
                    {members.map(member => (
                        <div key={member._id} style={{ background: 'white', borderRadius: 'var(--border-radius)', overflow: 'hidden', boxShadow: 'var(--shadow)', textAlign: 'center' }}>
                            <div style={{ height: '250px', backgroundColor: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {member.photoUrl ? (
                                    <img src={member.photoUrl} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <span style={{ fontSize: '3rem', color: '#aaa' }}>👤</span>
                                )}
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <h3>{member.name}</h3>
                                <p style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>{member.designation}</p>
                                <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>📞 {member.phone || 'N/A'}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </Layout>
    );
};

export default Members;
