import React from 'react';

const KPIStat = ({ label, value, color }) => {
    return (
        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderTop: `4px solid ${color || '#2563eb'}` }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#666', fontSize: '0.9rem', textTransform: 'uppercase' }}>{label}</h4>
            <h2 style={{ margin: 0, fontSize: '2rem', color: '#1f2937' }}>{value}</h2>
        </div>
    );
};

export default KPIStat;
