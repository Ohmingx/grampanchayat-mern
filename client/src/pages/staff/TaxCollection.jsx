import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import PaymentModal from '../../components/taxes/PaymentModal';

const TaxCollection = () => {
    const [pendingTaxes, setPendingTaxes] = useState([]);
    const [selectedAssessment, setSelectedAssessment] = useState(null);

    useEffect(() => {
        fetchPending();
    }, []);

    const fetchPending = async () => {
        try {
            const { data } = await api.get('/taxes/pending');
            setPendingTaxes(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h2>Tax Collection (Staff)</h2>
            <div style={{ marginTop: '20px', overflowX: 'auto', background: '#fff', padding: '10px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #eee' }}>
                            <th style={{ padding: '15px' }}>Citizen</th>
                            <th style={{ padding: '15px' }}>Type</th>
                            <th style={{ padding: '15px' }}>Year</th>
                            <th style={{ padding: '15px' }}>Amount</th>
                            <th style={{ padding: '15px' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pendingTaxes.map(tax => (
                            <tr key={tax._id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '15px' }}>
                                    {tax.userId?.name}<br />
                                    <small>{tax.userId?.mobileNumber}</small>
                                </td>
                                <td style={{ padding: '15px', textTransform: 'capitalize' }}>{tax.taxType}</td>
                                <td style={{ padding: '15px' }}>{tax.assessmentYear}</td>
                                <td style={{ padding: '15px', fontWeight: 'bold' }}>₹{tax.amount}</td>
                                <td style={{ padding: '15px' }}>
                                    <button
                                        onClick={() => setSelectedAssessment(tax)}
                                        style={{ padding: '8px 15px', background: 'green', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                        Collect Cash
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {pendingTaxes.length === 0 && <tr><td colSpan="5" style={{ padding: '20px', textAlign: 'center' }}>No pending taxes found.</td></tr>}
                    </tbody>
                </table>
            </div>

            {selectedAssessment && (
                <PaymentModal
                    assessment={selectedAssessment}
                    onClose={() => setSelectedAssessment(null)}
                    onSuccess={() => {
                        setSelectedAssessment(null);
                        fetchPending();
                    }}
                    isStaff={true}
                />
            )}
        </div>
    );
};

export default TaxCollection;
