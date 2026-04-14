import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../services/api';
import { FileText, Award, Calendar } from 'lucide-react';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data } = await api.get('/events');
                setEvents(data.slice(0, 3)); // Show top 3
            } catch (error) {
                console.error('Failed to fetch events', error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    return (
        <Layout>
            {/* Hero Section */}
            <section style={{ textAlign: 'center', marginBottom: '4rem', padding: '4rem 0', background: 'var(--bg-light)', borderRadius: 'var(--border-radius)' }}>
                <h1 className="fade-in">Welcome to Vasheni Grampanchayat Portal</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-dark)', maxWidth: '800px', margin: '1rem auto' }}>
                    Empowering villagers with digital access to services, information, and community updates.
                </p>
                <div style={{ marginTop: '2rem' }}>
                    <Link to="/village-info" className="btn btn-primary" style={{ marginRight: '1rem' }}>Know Your Village</Link>
                    <Link to="/contact" className="btn btn-outline">Contact Us</Link>
                </div>
            </section>

            {/* Quick Links */}
            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
                <div className="card" style={{ padding: '2rem', background: 'white', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)', textAlign: 'center' }}>
                    <FileText size={48} color="var(--primary-color)" />
                    <h3>Documents</h3>
                    <p>Access public forms and certificates.</p>
                    <Link to="#" style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>View All &rarr;</Link>
                </div>
                <div className="card" style={{ padding: '2rem', background: 'white', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)', textAlign: 'center' }}>
                    <Award size={48} color="var(--primary-color)" />
                    <h3>Awards</h3>
                    <p>Celebrating our village achievements.</p>
                    <Link to="/awards" style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>View Awards &rarr;</Link>
                </div>
                <div className="card" style={{ padding: '2rem', background: 'white', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)', textAlign: 'center' }}>
                    <Calendar size={48} color="var(--primary-color)" />
                    <h3>Events</h3>
                    <p>Stay updated with upcoming programs.</p>
                </div>
            </section>

            {/* Upcoming Events */}
            <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2>Upcoming Events</h2>
                </div>

                {loading ? <p>Loading events...</p> : (
                    events.length > 0 ? (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                            {events.map(event => (
                                <div key={event._id} style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--border-radius)', borderLeft: '5px solid var(--secondary-color)', boxShadow: 'var(--shadow)' }}>
                                    <h4>{event.title}</h4>
                                    <p style={{ color: 'gray', fontSize: '0.9rem' }}>{new Date(event.date).toLocaleDateString()}</p>
                                    <p>{event.description}</p>
                                    {event.location && <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>📍 {event.location}</p>}
                                </div>
                            ))}
                        </div>
                    ) : <p>No upcoming events at the moment.</p>
                )}
            </section>
        </Layout>
    );
};

export default Home;
