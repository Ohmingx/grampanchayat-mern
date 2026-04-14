import React from 'react';

const SimpleChart = ({ data, title, type = 'bar' }) => {
    // data format: [{ label: 'Jan', value: 10, color: 'blue' }]
    const maxValue = Math.max(...data.map(d => d.value), 1);

    return (
        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3 style={{ margin: '0 0 20px 0' }}>{title}</h3>

            <div style={{ display: 'flex', alignItems: 'flex-end', height: '200px', gap: '15px' }}>
                {data.map((item, index) => (
                    <div key={index} style={{ flex: 1, textAlign: 'center' }}>
                        <div style={{
                            height: `${(item.value / maxValue) * 100}%`,
                            background: item.color || '#3b82f6',
                            borderRadius: '4px 4px 0 0',
                            transition: 'height 0.3s'
                        }} title={`${item.label}: ${item.value}`}></div>
                        <div style={{ marginTop: '10px', fontSize: '0.8rem', color: '#666' }}>
                            {item.label}
                        </div>
                        <div style={{ fontWeight: 'bold' }}>{item.value}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SimpleChart;
