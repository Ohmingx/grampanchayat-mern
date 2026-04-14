import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Trash2, Plus, X } from 'lucide-react';

const ManageMembers = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', designation: '', phone: '', termStart: '', termEnd: '' });
    const [photo, setPhoto] = useState(null);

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

    useEffect(() => {
        fetchMembers();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this member?')) {
            try {
                await api.delete(`/members/${id}`);
                setMembers(members.filter(m => m._id !== id));
            } catch (error) {
                console.error(error);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (photo) data.append('photo', photo);

        try {
            await api.post('/members', data, { headers: { 'Content-Type': 'multipart/form-data' } });
            setShowForm(false);
            setFormData({ name: '', designation: '', phone: '', termStart: '', termEnd: '' });
            setPhoto(null);
            fetchMembers();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Manage Members</h1>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? <><X size={16} /> Close</> : <><Plus size={16} /> Add Member</>}
                </button>
            </div>

            {showForm && (
                <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)', marginBottom: '2rem' }}>
                    <h3>Add New Member</h3>
                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <input type="text" placeholder="Name" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                            <input type="text" placeholder="Designation" required value={formData.designation} onChange={e => setFormData({ ...formData, designation: e.target.value })} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                            <input type="text" placeholder="Phone" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                            <input type="file" onChange={e => setPhoto(e.target.files[0])} style={{ padding: '0.5rem' }} />
                        </div>
                        <button type="submit" className="btn btn-success" style={{ marginTop: '1rem', background: '#2ecc71', color: 'white' }}>Save Member</button>
                    </form>
                </div>
            )}

            <div style={{ background: 'white', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#f8f9fa' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Photo</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Name</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Designation</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Phone</th>
                            <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {members.map(member => (
                            <tr key={member._id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '1rem' }}>
                                    {member.photoUrl ? <img src={member.photoUrl} alt="avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} /> : '👤'}
                                </td>
                                <td style={{ padding: '1rem' }}>{member.name}</td>
                                <td style={{ padding: '1rem' }}>{member.designation}</td>
                                <td style={{ padding: '1rem' }}>{member.phone}</td>
                                <td style={{ padding: '1rem', textAlign: 'center' }}>
                                    <button onClick={() => handleDelete(member._id)} style={{ background: 'transparent', border: 'none', color: '#e74c3c', cursor: 'pointer' }}><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageMembers;
