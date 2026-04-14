import React from 'react';

const ReceiptView = ({ assessment, onClose }) => {
    // Ideally fetch payment details via assessment link or pass properly
    // For now we might not have full payment object if just passing assessment
    // Let's assume assessment status is paid and we want to show a generic receipt or fetch it.
    // Simpler: Just show the info we have and say "Receipt Generated".

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
            <div style={{ background: '#fff', padding: '40px', borderRadius: '5px', width: '500px', borderTop: '10px solid var(--primary-color)' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '5px' }}>GRAMPANCHAYAT</h2>
                <h4 style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>OFFICIAL TAX RECEIPT</h4>

                <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
                    <tbody>
                        <tr>
                            <td style={{ padding: '8px', borderBottom: '1px solid #eee' }}><strong>Tax Type:</strong></td>
                            <td style={{ padding: '8px', borderBottom: '1px solid #eee', textTransform: 'capitalize' }}>{assessment.taxType}</td>
                        </tr>
                        <tr>
                            <td style={{ padding: '8px', borderBottom: '1px solid #eee' }}><strong>Assessment Year:</strong></td>
                            <td style={{ padding: '8px', borderBottom: '1px solid #eee' }}>{assessment.assessmentYear}</td>
                        </tr>
                        <tr>
                            <td style={{ padding: '8px', borderBottom: '1px solid #eee' }}><strong>Amount Paid:</strong></td>
                            <td style={{ padding: '8px', borderBottom: '1px solid #eee', fontWeight: 'bold' }}>₹{assessment.amount}</td>
                        </tr>
                        <tr>
                            <td style={{ padding: '8px', borderBottom: '1px solid #eee' }}><strong>Status:</strong></td>
                            <td style={{ padding: '8px', borderBottom: '1px solid #eee', color: 'green', fontWeight: 'bold' }}>PAID</td>
                        </tr>
                    </tbody>
                </table>

                <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#888' }}>
                    This is a computer generated receipt.
                </p>

                <div style={{ marginTop: '30px', textAlign: 'center' }}>
                    <button onClick={onClose} style={{ padding: '10px 20px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Close</button>
                    <button onClick={() => window.print()} style={{ padding: '10px 20px', background: 'var(--primary-color)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginLeft: '10px' }}>Print</button>
                </div>
            </div>
        </div>
    );
};

export default ReceiptView;
