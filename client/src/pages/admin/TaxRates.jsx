import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const TaxRates = () => {
    const [rates, setRates] = useState([]);
    const [formData, setFormData] = useState({
        taxType: 'property',
        propertyType: 'house',
        ratePerUnit: '',
        unit: 'sq_ft',
        effectiveYear: new Date().getFullYear()
    });

    useEffect(() => {
        fetchRates();
    }, []);

    const fetchRates = async () => {
        try {
            const { data } = await api.get('/taxes/rates');
            setRates(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/taxes/rates', formData);
            alert('Tax Rate Updated!');
            fetchRates();
        } catch (err) {
            alert('Failed to update rate');
        }
    };

    const handleGenerate = async () => {
        if (window.confirm(`Generate Assessments for ${new Date().getFullYear()}? This will calculate tax for all properties.`)) {
            try {
                const { data } = await api.post('/taxes/generate-assessments', { year: new Date().getFullYear() });
                alert(data.message);
            } catch (err) {
                alert('Generation Failed');
            }
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <h2>Manage Tax Rates</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '20px' }}>
                <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                    <h3>Set Rate</h3>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '10px' }}>
                            <label>Tax Type</label>
                            <select value={formData.taxType} onChange={e => setFormData({ ...formData, taxType: e.target.value })} style={{ width: '100%', padding: '8px' }}>
                                <option value="property">Property Tax</option>
                                <option value="water">Water Tax</option>
                            </select>
                        </div>
                        <div style={{ marginBottom: '10px' }}>
                            <label>Property Type</label>
                            <select value={formData.propertyType} onChange={e => setFormData({ ...formData, propertyType: e.target.value })} style={{ width: '100%', padding: '8px' }}>
                                <option value="house">House</option>
                                <option value="land">Land</option>
                                <option value="shop">Shop</option>
                            </select>
                        </div>
                        <div style={{ marginBottom: '10px' }}>
                            <label>Rate (₹)</label>
                            <input type="number" value={formData.ratePerUnit} onChange={e => setFormData({ ...formData, ratePerUnit: e.target.value })} style={{ width: '100%', padding: '8px' }} required />
                        </div>
                        <div style={{ marginBottom: '10px' }}>
                            <label>Unit</label>
                            <select value={formData.unit} onChange={e => setFormData({ ...formData, unit: e.target.value })} style={{ width: '100%', padding: '8px' }}>
                                <option value="sq_ft">Per Sq Ft</option>
                                <option value="flat_rate">Flat Rate</option>
                            </select>
                        </div>
                        <button type="submit" style={{ width: '100%', padding: '10px', background: 'var(--primary-color)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Update Rate</button>
                    </form>

                    <hr style={{ margin: '20px 0' }} />

                    <h3>Actions</h3>
                    <button onClick={handleGenerate} style={{ width: '100%', padding: '10px', background: 'purple', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Generate Assessments (Current Year)
                    </button>
                </div>

                <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                    <h3>Current Rates</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #eee' }}>
                                <th style={{ textAlign: 'left', padding: '10px' }}>Type</th>
                                <th style={{ textAlign: 'left', padding: '10px' }}>Property</th>
                                <th style={{ textAlign: 'left', padding: '10px' }}>Rate</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rates.map(rate => (
                                <tr key={rate._id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '10px', textTransform: 'capitalize' }}>{rate.taxType}</td>
                                    <td style={{ padding: '10px', textTransform: 'capitalize' }}>{rate.propertyType}</td>
                                    <td style={{ padding: '10px' }}>₹{rate.ratePerUnit} / {rate.unit}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TaxRates;
