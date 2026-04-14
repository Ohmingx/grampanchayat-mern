import React from 'react';
import ProfileForm from '../../components/citizen/ProfileForm';
import { Link } from 'react-router-dom';

const Profile = () => {
    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>My Profile</h2>
                <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>Back to Dashboard</Link>
            </div>
            <ProfileForm />
        </div>
    );
};

export default Profile;
