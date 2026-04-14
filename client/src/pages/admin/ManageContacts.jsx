import React, { useEffect, useState } from 'react';
import api from '../../services/api';

const ManageContacts = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContacts = async () => {
            try {
                const { data } = await api.get('/contacts');
                setContacts(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchContacts();
    }, []);

    return (
        <div>
            <h1>Contact Inquiries</h1>
            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {contacts.length === 0 && <p>No inquiries yet.</p>}
                {contacts.map(contact => (
                    <div key={contact._id} style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <h3 style={{ margin: 0 }}>{contact.name}</h3>
                            <span style={{ fontSize: '0.8rem', color: '#888' }}>{new Date(contact.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p style={{ color: 'var(--secondary-color)', fontSize: '0.9rem' }}>{contact.email} | {contact.phone}</p>
                        <hr style={{ margin: '1rem 0', border: 'none', borderTop: '1px solid #eee' }} />
                        <p>{contact.reason}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageContacts;
