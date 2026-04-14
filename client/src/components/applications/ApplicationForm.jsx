import React, { useState } from 'react';
import api from '../../services/api';

const ApplicationForm = ({ onSubmit }) => {
    const [serviceType, setServiceType] = useState('birth');
    const [formData, setFormData] = useState({});
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleServiceChange = (e) => {
        setServiceType(e.target.value);
        setFormData({}); // Reset form data on service change
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setFiles(e.target.files);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const data = new FormData();
        data.append('serviceType', serviceType);
        data.append('formData', JSON.stringify(formData));
        for (let i = 0; i < files.length; i++) {
            data.append('documents', files[i]);
        }

        try {
            await api.post('/applications', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            onSubmit();
            setFormData({});
            setFiles([]);
        } catch (err) {
            setError(err.response?.data?.message || 'Submission failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3>New Application</h3>
            {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Service Type</label>
                <select value={serviceType} onChange={handleServiceChange} style={{ width: '100%', padding: '10px' }}>
                    <option value="birth">Birth Certificate</option>
                    <option value="death">Death Certificate</option>
                    <option value="income">Income Certificate</option>
                    <option value="residence">Residence Certificate</option>
                    <option value="marriage">Marriage Registration</option>
                    <option value="grievance">Grievance / Complaint</option>
                </select>
            </div>

            {/* Dynamic Fields based on Service Type */}
            {serviceType === 'birth' && (
                <>
                    <input type="text" name="childName" placeholder="Child's Name" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                    <input type="date" name="dob" placeholder="Date of Birth" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                    <input type="text" name="fatherName" placeholder="Father's Name" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                    <input type="text" name="motherName" placeholder="Mother's Name" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </>
            )}

            {serviceType === 'death' && (
                <>
                    <input type="text" name="deceasedName" placeholder="Deceased Name" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                    <input type="date" name="dod" placeholder="Date of Death" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                    <input type="text" name="placeOfDeath" placeholder="Place of Death" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </>
            )}

            {serviceType === 'income' && (
                <>
                    <input type="number" name="annualIncome" placeholder="Annual Income (Rs)" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                    <input type="text" name="occupation" placeholder="Occupation" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </>
            )}

            {serviceType === 'residence' && (
                <>
                    <input type="text" name="address" placeholder="Current Address" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                    <input type="number" name="yearsOfStay" placeholder="Years of Stay" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </>
            )}

            {serviceType === 'marriage' && (
                <>
                    <input type="text" name="husbandName" placeholder="Husband Name" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                    <input type="text" name="wifeName" placeholder="Wife Name" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                    <input type="date" name="dateOfMarriage" placeholder="Date of Marriage" onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </>
            )}

            {serviceType === 'grievance' && (
                <>
                    <textarea name="complaint" placeholder="Describe your complaint" onChange={handleInputChange} required rows="4" style={{ width: '100%', padding: '10px', marginBottom: '10px' }}></textarea>
                </>
            )}

            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Supporting Documents (PDF/Images)</label>
                <input type="file" multiple onChange={handleFileChange} required accept=".pdf,.jpg,.jpeg,.png" style={{ width: '100%' }} />
            </div>

            <button type="submit" disabled={loading} style={{ width: '100%', padding: '12px', background: 'var(--primary-color)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' }}>
                {loading ? 'Submitting...' : 'Submit Application'}
            </button>
        </form>
    );
};

export default ApplicationForm;
