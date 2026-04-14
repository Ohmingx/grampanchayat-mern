import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const OtpVerification = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const { verifyOtp } = useAuth();

    // Get mobile number from navigation state or allow manual entry if missing (fallback)
    const [mobileNumber, setMobileNumber] = useState(location.state?.mobileNumber || '');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await verifyOtp(mobileNumber, otp);
            navigate('/dashboard'); // VerifyOTP now returns user/token and updates context
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid OTP');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
            <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '350px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#1a365d' }}>OTP Verification</h2>
                <div style={{ marginBottom: '1rem', textAlign: 'center', color: '#666' }}>
                    Enter the OTP sent to <strong>{mobileNumber}</strong>
                </div>
                {(!location.state?.mobileNumber) && (
                    <div style={{ marginBottom: '1rem' }}>
                        <input
                            type="text"
                            placeholder="Mobile Number"
                            value={mobileNumber}
                            onChange={(e) => setMobileNumber(e.target.value)}
                            required
                            style={{ width: '100%', padding: '0.8rem', marginBottom: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
                        />
                    </div>
                )}
                {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <input
                            type="text"
                            placeholder="Enter 6-digit OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                            maxLength="6"
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', textAlign: 'center', letterSpacing: '4px', fontSize: '1.2rem' }}
                        />
                    </div>
                    <button type="submit" style={{ width: '100%', padding: '0.8rem', background: '#e11d48', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Verify OTP
                    </button>
                </form>
            </div>
        </div>
    );
};

export default OtpVerification;
