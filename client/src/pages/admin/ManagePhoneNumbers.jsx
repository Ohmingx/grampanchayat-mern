import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Trash2 } from 'lucide-react';

const ManagePhoneNumbers = () => {
    const [numbers, setNumbers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ department: '', contactName: '', phoneNumber: '' });

    const fetchNumbers = async () => {
        const { data } = await api.get('/phonenumbers');
        setNumbers(data);
    };

    useEffect(() => { fetchNumbers(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post('/phonenumbers', formData);
        setShowForm(false);
        setFormData({ department: '', contactName: '', phoneNumber: '' });
        fetchNumbers();
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h1>Manage Phone Numbers</h1>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>{showForm ? 'Close' : 'Add Number'}</button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', marginBottom: '2rem', borderRadius: '8px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                        <input type="text" placeholder="Department" value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} required style={{ padding: '0.8rem' }} />
                        <input type="text" placeholder="Contact Name" value={formData.contactName} onChange={e => setFormData({ ...formData, contactName: e.target.value })} required style={{ padding: '0.8rem' }} />
                        <input type="text" placeholder="Phone Number" value={formData.phoneNumber} onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })} required style={{ padding: '0.8rem' }} />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Save</button>
                </form>
            )}

            <table style={{ width: '100%', background: 'white', borderRadius: '8px', padding: '1rem' }}>
                <tbody>
                    {numbers.map(num => (
                        <tr key={num._id} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '1rem' }}>{num.department}</td>
                            <td style={{ padding: '1rem' }}>{num.contactName}</td>
                            <td style={{ padding: '1rem' }}>{num.phoneNumber}</td>
                            <td style={{ padding: '1rem' }}><button onClick={async () => { if (window.confirm('Delete?')) { await api.delete(`/phonenumbers/${num._id}`); fetchNumbers(); } }} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={16} /></button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ManagePhoneNumbers;
