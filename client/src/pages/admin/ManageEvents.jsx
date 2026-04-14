import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Trash2 } from 'lucide-react';

const ManageEvents = () => {
    const [events, setEvents] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ title: '', description: '', date: '', location: '' });

    const fetchEvents = async () => {
        const { data } = await api.get('/events');
        setEvents(data);
    };

    useEffect(() => { fetchEvents(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post('/events', formData);
        setShowForm(false);
        setFormData({ title: '', description: '', date: '', location: '' });
        fetchEvents();
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h1>Manage Events</h1>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>{showForm ? 'Close' : 'Add Event'}</button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', marginBottom: '2rem', borderRadius: '8px' }}>
                    <input type="text" placeholder="Title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required style={{ display: 'block', width: '100%', padding: '0.8rem', marginBottom: '1rem' }} />
                    <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required style={{ display: 'block', width: '100%', padding: '0.8rem', marginBottom: '1rem' }} />
                    <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} required style={{ display: 'block', width: '100%', padding: '0.8rem', marginBottom: '1rem' }} />
                    <input type="text" placeholder="Location" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} style={{ display: 'block', width: '100%', padding: '0.8rem', marginBottom: '1rem' }} />
                    <button type="submit" className="btn btn-primary">Save Event</button>
                </form>
            )}

            <div style={{ display: 'grid', gap: '1rem' }}>
                {events.map(event => (
                    <div key={event._id} style={{ background: 'white', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                            <h3>{event.title}</h3>
                            <p>{new Date(event.date).toLocaleDateString()} - {event.location}</p>
                        </div>
                        <button onClick={async () => { if (window.confirm('Delete?')) { await api.delete(`/events/${event._id}`); fetchEvents(); } }} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 /></button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageEvents;
