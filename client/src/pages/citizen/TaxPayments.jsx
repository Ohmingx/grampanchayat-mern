import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import PaymentModal from '../../components/taxes/PaymentModal';
import ReceiptView from '../../components/taxes/ReceiptView';
import { Link } from 'react-router-dom';

const TaxPayments = () => {
    const [taxes, setTaxes] = useState([]);
    const [selectedAssessment, setSelectedAssessment] = useState(null);
    const [showReceipt, setShowReceipt] = useState(null);

    useEffect(() => {
        fetchTaxes();
    }, []);

    const fetchTaxes = async () => {
        try {
            const { data } = await api.get('/taxes/my');
            setTaxes(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>My Taxes</h2>
                <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>Back to Dashboard</Link>
            </div>

            <div style={{ display: 'grid', gap: '20px' }}>
                {taxes.map(tax => (
                    <div key={tax._id} style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderLeft: `5px solid ${tax.status === 'paid' ? 'green' : 'red'}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ textTransform: 'capitalize', margin: 0 }}>{tax.taxType} Tax ({tax.assessmentYear})</h3>
                                <p style={{ color: '#666', marginTop: '5px' }}>Due Date: {new Date(tax.dueDate).toLocaleDateString()}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <h2 style={{ margin: 0 }}>₹{tax.amount}</h2>
                                <span style={{ textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold', color: tax.status === 'paid' ? 'green' : 'red' }}>
                                    {tax.status}
                                </span>
                            </div>
                        </div>

                        <div style={{ marginTop: '15px', textAlign: 'right' }}>
                            {tax.status === 'unpaid' ? (
                                <button
                                    onClick={() => setSelectedAssessment(tax)}
                                    style={{ padding: '10px 20px', background: 'var(--primary-color)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                    Pay Now
                                </button>
                            ) : (
                                <button
                                    onClick={() => setShowReceipt(tax)}
                                    style={{ padding: '10px 20px', background: 'green', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                    View Receipt
                                </button>
                            )}
                        </div>
                    </div>
                ))}
                {taxes.length === 0 && <p>No tax records found.</p>}
            </div>

            {selectedAssessment && (
                <PaymentModal
                    assessment={selectedAssessment}
                    onClose={() => setSelectedAssessment(null)}
                    onSuccess={() => {
                        setSelectedAssessment(null);
                        fetchTaxes();
                    }}
                />
            )}

            {showReceipt && (
                <ReceiptView assessment={showReceipt} onClose={() => setShowReceipt(null)} />
            )}
        </div>
    );
};

export default TaxPayments;
