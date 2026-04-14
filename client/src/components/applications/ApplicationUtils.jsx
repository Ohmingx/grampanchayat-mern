import React from 'react';

export const StatusTimeline = ({ history }) => {
    return (
        <div style={{ marginTop: '20px', background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3>Timeline</h3>
            <div style={{ borderLeft: '2px solid #ddd', paddingLeft: '20px', marginLeft: '10px' }}>
                {history.map((item, index) => (
                    <div key={index} style={{ marginBottom: '20px', position: 'relative' }}>
                        <div style={{
                            position: 'absolute',
                            left: '-26px',
                            top: '0',
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            background: 'var(--primary-color)',
                            border: '2px solid #fff'
                        }}></div>
                        <div style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{item.status.replace('_', ' ')}</div>
                        <small style={{ color: '#666' }}>{new Date(item.date).toLocaleString()} by {item.changedBy?.role || 'System'}</small>
                        <div style={{ marginTop: '5px' }}>{item.remark}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const DocumentViewer = ({ documents }) => {
    return (
        <div style={{ marginTop: '20px', background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3>Uploaded Documents</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {documents.map((doc, index) => (
                    <a key={index} href={`${doc}`} target="_blank" rel="noopener noreferrer"
                        style={{
                            padding: '10px 20px',
                            background: '#f3f4f6',
                            borderRadius: '4px',
                            textDecoration: 'none',
                            color: '#333',
                            border: '1px solid #ddd'
                        }}>
                        Document {index + 1} ↗
                    </a>
                ))}
                {documents.length === 0 && <p>No documents attached.</p>}
            </div>
        </div>
    );
};
