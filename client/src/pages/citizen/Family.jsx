import React, { useState, useEffect } from 'react';
import { FamilyForm, FamilyTable } from '../../components/citizen/FamilyComponents';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Family = () => {
    const [members, setMembers] = useState([]);

    useEffect(() => {
        fetchFamily();
    }, []);

    const fetchFamily = async () => {
        try {
            const { data } = await api.get('/citizen/family');
            setMembers(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAdd = (newMember) => {
        setMembers([...members, newMember]);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this family member?')) {
            try {
                await api.delete(`/citizen/family/${id}`);
                setMembers(members.filter(m => m._id !== id));
            } catch (err) {
                alert('Failed to delete member');
            }
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Manage Family</h2>
                <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>Back to Dashboard</Link>
            </div>
            <FamilyForm onAdd={handleAdd} />
            <FamilyTable members={members} onDelete={handleDelete} />
        </div>
    );
};

export default Family;
