import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLoggedIn = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                try {
                    const { data } = await api.get('/auth/me');
                    setUser(data);
                } catch (error) {
                    localStorage.removeItem('token');
                    delete api.defaults.headers.common['Authorization'];
                }
            }
            setLoading(false);
        };
        checkLoggedIn();
    }, []);

    const login = async (identifier, password) => {
        // identifier can be username or mobileNumber
        const payload = { password };
        // Simple check: if it looks like a mobile number (digits), send as mobileNumber, else username
        if (/^\d{10}$/.test(identifier)) {
            payload.mobileNumber = identifier;
        } else {
            payload.username = identifier;
        }

        const { data } = await api.post('/auth/login', payload);
        localStorage.setItem('token', data.token);
        api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        setUser(data);
        return data;
    };

    const registerCitizen = async (userData) => {
        const { data } = await api.post('/auth/register-citizen', userData);
        return data;
    };

    const verifyOtp = async (mobileNumber, otp) => {
        const { data } = await api.post('/auth/verify-otp', { mobileNumber, otp });
        localStorage.setItem('token', data.token);
        api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        setUser(data);
        return data;
    };

    const logout = () => {
        localStorage.removeItem('token');
        delete api.defaults.headers.common['Authorization'];
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, registerCitizen, verifyOtp }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
