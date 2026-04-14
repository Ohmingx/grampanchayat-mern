import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { StatusTimeline, DocumentViewer } from '../../components/applications/ApplicationUtils';
import { useAuth } from '../../context/AuthContext';

const ApplicationDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [application, setApplication] = useState(null);
    const [loading, setLoading] = useState(true);
    const [statusRemark, setStatusRemark] = useState('');
    const [newStatus, setNewStatus] = useState('');

    useEffect(() => {
        fetchApplication();
    }, [id]);

    const fetchApplication = async () => {
        try {
            const { data } = await api.get(`/applications/${id}`);
            setApplication(data);
            setNewStatus(data.status); // Init dropdown
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async () => {
        try {
            await api.put(`/applications/${id}/status`, {
                status: newStatus,
                remark: statusRemark
            });
            alert('Status updated');
            fetchApplication();
            setStatusRemark('');
        } catch (err) {
            alert('Failed to update status');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!application) return <div>Application not found</div>;

    const isStaffOrAdmin = user.role === 'staff' || user.role === 'admin' || user.isAdmin;
    const canUpdateStatus = isStaffOrAdmin && (user.role === 'admin' || application.assignedStaff?._id === user._id);

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', paddingBottom: '50px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Application Details</h2>
                {/* Back button logic based on role */}
                <button onClick={() => window.history.back()} style={{ border: 'none', background: 'none', color: 'var(--primary-color)', cursor: 'pointer', fontSize: '1rem' }}>
                    &larr; Back
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                {/* Main Content */}
                <div>
                    <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem', textTransform: 'capitalize' }}>{application.serviceType}</span>
                            <span style={{
                                padding: '5px 15px',
                                borderRadius: '15px',
                                background: application.status === 'approved' ? 'green' : 'orange',
                                color: '#fff',
                                fontWeight: 'bold',
                                textTransform: 'capitalize'
                            }}>
                                {application.status.replace('_', ' ')}
                            </span>
                        </div>
                        <p><strong>Application ID:</strong> {application._id}</p>
                        <p><strong>Applicant:</strong> {application.applicantId?.name} ({application.applicantId?.mobileNumber})</p>
                        <p><strong>Applied On:</strong> {new Date(application.createdAt).toLocaleString()}</p>
                        <p><strong>Assigned To:</strong> {application.assignedStaff?.name || 'Unassigned'}</p>

                        <hr style={{ margin: '20px 0', border: '0', borderTop: '1px solid #eee' }} />

                        <h4>Form Data</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            {Object.entries(application.formData || {}).map(([key, value]) => (
                                <div key={key}>
                                    <strong style={{ textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1').trim()}:</strong> {value}
                                </div>
                            ))}
                        </div>
                    </div>

                    <DocumentViewer documents={application.documents} />
                    <StatusTimeline history={application.history} />
                </div>

                {/* Sidebar / Actions */}
                <div>
                    {canUpdateStatus && (
                        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', position: 'sticky', top: '20px' }}>
                            <h3>Take Action</h3>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Update Status</label>
                                <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} style={{ width: '100%', padding: '8px' }}>
                                    <option value="submitted">Submitted</option>
                                    <option value="under_review">Under Review</option>
                                    <option value="approved">Approved</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Remark</label>
                                <textarea
                                    value={statusRemark}
                                    onChange={(e) => setStatusRemark(e.target.value)}
                                    rows="3"
                                    placeholder="Add a remark..."
                                    style={{ width: '100%', padding: '8px' }}
                                ></textarea>
                            </div>
                            <button onClick={handleStatusUpdate} style={{ width: '100%', padding: '10px', background: 'var(--primary-color)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                Update Status
                            </button>
                        </div>
                    )}

                    {/* Generate Certificate Section (Staff/Admin Only) */}
                    {isStaffOrAdmin && application.status === 'approved' && (
                        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginTop: '20px', border: '2px solid gold' }}>
                            <h3>Certificate</h3>
                            <button
                                onClick={async () => {
                                    if (window.confirm('Generate Certificate for this application?')) {
                                        try {
                                            await api.post(`/certificates/generate/${application._id}`);
                                            alert('Certificate Generated Successfully!');
                                            fetchApplication(); // Refresh to show View button
                                        } catch (err) {
                                            console.error('Gen Error:', err);
                                            alert(err.response?.data?.message || 'Generation Failed');
                                        }
                                    }
                                }}
                                style={{ width: '100%', padding: '10px', background: '#d97706', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                Generate Certificate
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ApplicationDetail;
