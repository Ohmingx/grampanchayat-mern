import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import KPIStat from '../../components/reports/KPIStat';
import SimpleChart from '../../components/reports/SimpleChart';

const Reports = () => {
    const [tab, setTab] = useState('overview');
    const [overview, setOverview] = useState({});
    const [appStats, setAppStats] = useState({});
    const [revenueStats, setRevenueStats] = useState({});

    useEffect(() => {
        fetchOverview();
    }, []);

    const fetchOverview = async () => {
        try {
            const { data } = await api.get('/reports/overview');
            setOverview(data);
        } catch (err) { console.error(err); }
    };

    const fetchApps = async () => {
        try {
            const { data } = await api.get('/reports/applications');
            setAppStats(data);
        } catch (err) { console.error(err); }
    };

    const fetchRevenue = async () => {
        try {
            const { data } = await api.get('/reports/revenue');
            setRevenueStats(data);
        } catch (err) { console.error(err); }
    };

    // Load tab specific data
    useEffect(() => {
        if (tab === 'applications') fetchApps();
        if (tab === 'revenue') fetchRevenue();
    }, [tab]);

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '20px' }}>Reports & Analytics</h2>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #ddd', marginBottom: '20px' }}>
                {['overview', 'applications', 'revenue'].map(t => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        style={{
                            padding: '10px 20px',
                            background: 'none',
                            border: 'none',
                            borderBottom: tab === t ? '3px solid var(--primary-color)' : 'none',
                            color: tab === t ? 'var(--primary-color)' : '#666',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            textTransform: 'capitalize'
                        }}
                    >
                        {t}
                    </button>
                ))}
            </div>

            {/* Content */}
            {tab === 'overview' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                    <KPIStat label="Total Applications" value={overview.totalApplications} color="#2563eb" />
                    <KPIStat label="Total Revenue" value={`₹${overview.totalRevenue}`} color="#16a34a" />
                    <KPIStat label="Pending Internal Tasks" value={overview.pendingTasks} color="#ea580c" />
                </div>
            )}

            {tab === 'applications' && appStats.byStatus && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <SimpleChart
                        title="Applications by Status"
                        data={appStats.byStatus.map(s => ({
                            label: s._id.replace('_', ' '),
                            value: s.count,
                            color: s._id === 'approved' ? '#16a34a' : (s._id === 'rejected' ? '#dc2626' : '#fbbf24')
                        }))}
                    />
                    <SimpleChart
                        title="Monthly Trends"
                        data={appStats.trends.map(t => ({
                            label: t._id,
                            value: t.count,
                            color: '#8b5cf6'
                        }))}
                    />
                </div>
            )}

            {tab === 'revenue' && revenueStats.byType && (
                <div>
                    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                        <KPIStat label="Total Collected" value={`₹${revenueStats.collected}`} color="#16a34a" />
                        <KPIStat label="Total Pending Dues" value={`₹${revenueStats.pending}`} color="#dc2626" />
                    </div>
                    <SimpleChart
                        title="Revenue by Type"
                        data={revenueStats.byType.map(t => ({
                            label: t._id,
                            value: t.amount,
                            color: t._id === 'property' ? '#2563eb' : '#06b6d4'
                        }))}
                    />
                </div>
            )}
        </div>
    );
};

export default Reports;
