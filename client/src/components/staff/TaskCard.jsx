import React, { useState } from 'react';
import api from '../../services/api';

const TaskCard = ({ task, onUpdate, isStaff }) => {
    const [loading, setLoading] = useState(false);
    const [remarks, setRemarks] = useState(task.remarks || '');

    const handleStatus = async (newStatus) => {
        if (!window.confirm(`Mark task as ${newStatus}?`)) return;
        setLoading(true);
        try {
            await api.put(`/staff/tasks/${task._id}/status`, { status: newStatus, remarks });
            onUpdate();
        } catch (err) {
            alert('Update Failed');
        } finally {
            setLoading(false);
        }
    };

    const colors = {
        pending: '#fbbf24',
        in_progress: '#3b82f6',
        completed: '#10b981'
    };

    return (
        <div style={{ background: '#fff', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderLeft: `5px solid ${colors[task.status]}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <h4 style={{ margin: '0 0 5px 0' }}>{task.title}</h4>
                <span style={{ fontSize: '0.8rem', padding: '2px 8px', borderRadius: '10px', background: colors[task.status], color: '#fff', textTransform: 'capitalize' }}>
                    {task.status.replace('_', ' ')}
                </span>
            </div>

            <p style={{ fontSize: '0.9rem', color: '#666', margin: '5px 0' }}>
                <strong>Type:</strong> {task.taskType}<br />
                <strong>Assigned:</strong> {new Date(task.assignedDate).toLocaleDateString()}
            </p>

            {task.applicationId && (
                <div style={{ fontSize: '0.85rem', background: '#f3f4f6', padding: '5px', borderRadius: '4px', marginBottom: '10px' }}>
                    Linked App: {task.applicationId.serviceType}
                </div>
            )}

            {isStaff && task.status !== 'completed' && (
                <div style={{ marginTop: '10px' }}>
                    <textarea
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        placeholder="Add remarks..."
                        style={{ width: '100%', fontSize: '0.85rem', padding: '5px', marginBottom: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                    <div style={{ display: 'flex', gap: '5px' }}>
                        {task.status === 'pending' && (
                            <button onClick={() => handleStatus('in_progress')} disabled={loading} style={{ flex: 1, background: '#3b82f6', color: '#fff', border: 'none', padding: '5px', borderRadius: '4px', cursor: 'pointer' }}>
                                Start
                            </button>
                        )}
                        <button onClick={() => handleStatus('completed')} disabled={loading} style={{ flex: 1, background: '#10b981', color: '#fff', border: 'none', padding: '5px', borderRadius: '4px', cursor: 'pointer' }}>
                            Complete
                        </button>
                    </div>
                </div>
            )}

            {(task.status === 'completed' || !isStaff) && task.remarks && (
                <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: '#555', marginTop: '10px', borderTop: '1px solid #eee', paddingTop: '5px' }}>
                    Note: "{task.remarks}"
                </p>
            )}
        </div>
    );
};

export default TaskCard;
