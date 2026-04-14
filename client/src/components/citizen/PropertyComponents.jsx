import React, { useState } from 'react';
import api from '../../services/api';

export const PropertyForm = ({ onAdd }) => {
    const [formData, setFormData] = useState({
        propertyType: 'house',
        propertyNumber: '',
        area: '',
        ownershipType: '',
        address: ''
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
            const { data } = await api.post('/citizen/property', formData);
            onAdd(data);
            setFormData({ propertyType: 'house', propertyNumber: '', area: '', ownershipType: '', address: '' });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add property');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
            <h4>Add Property</h4>
            {error && <div style={{ color: 'red' }}>{error}</div>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
                <select name="propertyType" value={formData.propertyType} onChange={handleChange} style={{ padding: '8px' }}>
                    <option value="house">House</option>
                    <option value="land">Land</option>
                    <option value="shop">Shop</option>
                </select>
                <input type="text" name="propertyNumber" placeholder="Property Number" value={formData.propertyNumber} onChange={handleChange} required style={{ padding: '8px' }} />
                <input type="text" name="area" placeholder="Area (sq ft)" value={formData.area} onChange={handleChange} required style={{ padding: '8px' }} />
                <input type="text" name="ownershipType" placeholder="Ownership Type" value={formData.ownershipType} onChange={handleChange} required style={{ padding: '8px' }} />
                <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required style={{ padding: '8px' }} />
                <button type="submit" disabled={loading} style={{ background: 'var(--primary-color)', color: '#fff', border: 'none', padding: '8px', cursor: 'pointer' }}>
                    {loading ? 'Adding...' : 'Add'}
                </button>
            </div>
        </form>
    );
};

export const PropertyTable = ({ properties, onDelete }) => {
    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                <thead>
                    <tr style={{ background: '#f8f9fa' }}>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Type</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Number</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Area</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Ownership</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Address</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {properties.map((property) => (
                        <tr key={property._id} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '10px' }}>{property.propertyType}</td>
                            <td style={{ padding: '10px' }}>{property.propertyNumber}</td>
                            <td style={{ padding: '10px' }}>{property.area}</td>
                            <td style={{ padding: '10px' }}>{property.ownershipType}</td>
                            <td style={{ padding: '10px' }}>{property.address}</td>
                            <td style={{ padding: '10px' }}>
                                <button onClick={() => onDelete(property._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
                            </td>
                        </tr>
                    ))}
                    {properties.length === 0 && (
                        <tr>
                            <td colSpan="6" style={{ padding: '10px', textAlign: 'center' }}>No properties added.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};
