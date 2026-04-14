import React, { useState, useEffect } from 'react';
import { PropertyForm, PropertyTable } from '../../components/citizen/PropertyComponents';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Property = () => {
    const [properties, setProperties] = useState([]);

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {
        try {
            const { data } = await api.get('/citizen/property');
            setProperties(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAdd = (newProperty) => {
        setProperties([...properties, newProperty]);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this property?')) {
            try {
                await api.delete(`/citizen/property/${id}`);
                setProperties(properties.filter(p => p._id !== id));
            } catch (err) {
                alert('Failed to delete property');
            }
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Manage Property</h2>
                <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>Back to Dashboard</Link>
            </div>
            <PropertyForm onAdd={handleAdd} />
            <PropertyTable properties={properties} onDelete={handleDelete} />
        </div>
    );
};

export default Property;
