import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

const TaxDashboard = () => {
    const [stats, setStats] = useState({ totalRevenue: 0, totalPending: 0, totalTransactions: 0 });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const { data } = await api.get('/taxes/revenue');
            setStats(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Tax Revenue Dashboard</h2>
                <Link to="/admin/taxes/rates" style={{ padding: '10px 20px', background: 'var(--primary-color)', color: '#fff', textDecoration: 'none', borderRadius: '4px' }}>
                    Manage Rates & Assessments
                </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '30px' }}>
                <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderLeft: '5px solid green' }}>
                    <h3>Total Revenue Collected</h3>
                    <h1 style={{ color: 'green', fontSize: '2.5rem', margin: '10px 0' }}>₹{stats.totalRevenue}</h1>
                    <p>Via Online & Cash</p>
                </div>
                <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderLeft: '5px solid red' }}>
                    <h3>Pending Dues</h3>
                    <h1 style={{ color: 'red', fontSize: '2.5rem', margin: '10px 0' }}>₹{stats.totalPending}</h1>
                    <p>Unpaid Assessments</p>
                </div>
                <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderLeft: '5px solid blue' }}>
                    <h3>Total Transactions</h3>
                    <h1 style={{ color: 'blue', fontSize: '2.5rem', margin: '10px 0' }}>{stats.totalTransactions}</h1>
                    <p>Successful Payments</p>
                </div>
            </div>
        </div>
    );
};

export default TaxDashboard;
