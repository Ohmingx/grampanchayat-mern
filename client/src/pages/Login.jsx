import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [identifier, setIdentifier] = useState(''); // Can be username or mobile
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await login(identifier, password);
            // Redirect based on role
            if (data.isAdmin || data.role === 'admin') {
                navigate('/admin/dashboard');
            } else if (data.role === 'staff') {
                navigate('/staff/dashboard');
            } else {
                navigate('/dashboard'); // Citizen dashboard
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg-light)' }}>
            <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)', width: '350px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Login</h2>
                {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label>Mobile Number / Username</label>
                        <input type="text" value={identifier} onChange={(e) => setIdentifier(e.target.value)} required style={{ width: '100%', padding: '0.8rem', marginTop: '0.5rem' }} />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%', padding: '0.8rem', marginTop: '0.5rem' }} />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
                </form>
                <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                    <p>New Citizen? <Link to="/register" style={{ color: 'var(--primary-color)' }}>Register Here</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
