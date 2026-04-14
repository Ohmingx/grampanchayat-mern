import React, { useState } from 'react';
import api from '../../services/api';

export const FamilyForm = ({ onAdd }) => {
    const [formData, setFormData] = useState({
        name: '',
        relation: '',
        dateOfBirth: '',
        aadhaarNumber: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { data } = await api.post('/citizen/family', formData);
            onAdd(data);
            setFormData({ name: '', relation: '', dateOfBirth: '', aadhaarNumber: '' });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add family member');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
            <h4>Add Family Member</h4>
            {error && <div style={{ color: 'red' }}>{error}</div>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
                <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required style={{ padding: '8px' }} />
                <input type="text" name="relation" placeholder="Relation" value={formData.relation} onChange={handleChange} required style={{ padding: '8px' }} />
                <input type="date" name="dateOfBirth" placeholder="Date of Birth" value={formData.dateOfBirth} onChange={handleChange} required style={{ padding: '8px' }} />
                <input type="text" name="aadhaarNumber" placeholder="Aadhaar Number" value={formData.aadhaarNumber} onChange={handleChange} required style={{ padding: '8px' }} />
                <button type="submit" disabled={loading} style={{ background: 'var(--primary-color)', color: '#fff', border: 'none', padding: '8px', cursor: 'pointer' }}>
                    {loading ? 'Adding...' : 'Add'}
                </button>
            </div>
        </form>
    );
};

export const FamilyTable = ({ members, onDelete }) => {
    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                <thead>
                    <tr style={{ background: '#f8f9fa' }}>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Relation</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Date of Birth</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Aadhaar</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {members.map((member) => (
                        <tr key={member._id} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '10px' }}>{member.name}</td>
                            <td style={{ padding: '10px' }}>{member.relation}</td>
                            <td style={{ padding: '10px' }}>{new Date(member.dateOfBirth).toLocaleDateString()}</td>
                            <td style={{ padding: '10px' }}>{member.aadhaarNumber}</td>
                            <td style={{ padding: '10px' }}>
                                <button onClick={() => onDelete(member._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
                            </td>
                        </tr>
                    ))}
                    {members.length === 0 && (
                        <tr>
                            <td colSpan="5" style={{ padding: '10px', textAlign: 'center' }}>No family members added.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};
