import React, { useState } from 'react';
import api from '../../services/api';

const PaymentModal = ({ assessment, onClose, onSuccess, isStaff = false }) => {
    const [loading, setLoading] = useState(false);
    const [cashAmount, setCashAmount] = useState(assessment.amount);

    // For online payment simulation
    const handleOnlinePayment = async () => {
        setLoading(true);
        try {
            // Mock gateway delay
            await new Promise(r => setTimeout(r, 1500));

            await api.post('/taxes/pay', {
                assessmentId: assessment._id,
                paymentMode: 'online',
                transactionId: `TXN${Date.now()}`
            });
            alert('Payment Successful!');
            onSuccess();
        } catch (e) {
            alert(e.response?.data?.message || 'Payment Failed');
        } finally {
            setLoading(false);
        }
    };

    const handleCashPayment = async () => {
        setLoading(true);
        try {
            await api.post('/taxes/pay', {
                assessmentId: assessment._id,
                paymentMode: 'cash'
            });
            alert('Cash Payment Recorded!');
            onSuccess();
        } catch (e) {
            alert(e.response?.data?.message || 'Payment Failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
            <div style={{ background: '#fff', padding: '30px', borderRadius: '10px', width: '400px', maxWidth: '90%' }}>
                <h3>Pay Tax</h3>
                <p><strong>Type:</strong> {assessment.taxType.toUpperCase()}</p>
                <p><strong>Amount Due:</strong> ₹{assessment.amount}</p>
                <p><strong>Assessment Year:</strong> {assessment.assessmentYear}</p>

                <hr style={{ margin: '20px 0' }} />

                {isStaff ? (
                    <div>
                        <h4>Collect Cash</h4>
                        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '10px' }}>Confirm that you have received the cash amount.</p>
                        <button
                            onClick={handleCashPayment}
                            disabled={loading}
                            style={{ width: '100%', padding: '12px', background: 'green', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
                            {loading ? 'Processing...' : 'Confirm Cash Received'}
                        </button>
                    </div>
                ) : (
                    <div>
                        <h4>Select Payment Mode</h4>
                        <button
                            onClick={handleOnlinePayment}
                            disabled={loading}
                            style={{ width: '100%', padding: '12px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', marginBottom: '10px' }}>
                            {loading ? 'Processing...' : 'Pay Online (Gateway)'}
                        </button>
                        <p style={{ fontSize: '0.8rem', color: '#666', textAlign: 'center' }}>Secure Mock Gateway</p>
                    </div>
                )}

                <button
                    onClick={onClose}
                    style={{ width: '100%', padding: '10px', marginTop: '15px', background: '#e5e7eb', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Cancel
                </button>
            </div>
        </div>
    );
};

export default PaymentModal;
