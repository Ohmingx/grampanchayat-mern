import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import '../styles/global.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Village Info', path: '/village-info' },
        { name: 'Members', path: '/members' },
        { name: 'Awards', path: '/awards' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    const styles = {
        navbar: {
            backgroundColor: 'var(--primary-color)',
            color: 'var(--white)',
            padding: '1rem 0',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
        },
        container: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        logo: {
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: 'var(--white)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
        },
        navMenu: {
            display: 'flex',
            gap: '2rem',
        },
        navItem: {
            color: 'var(--white)',
            fontWeight: '500',
            transition: 'color 0.3s',
            fontSize: '0.9rem',
            textTransform: 'uppercase',
        },
        hamburger: {
            display: 'none',
            cursor: 'pointer',
        },
        mobileMenu: {
            display: isOpen ? 'flex' : 'none',
            flexDirection: 'column',
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            backgroundColor: 'var(--primary-color)',
            padding: '1rem',
            gap: '1rem',
        },
    };

    return (
        <nav style={styles.navbar}>
            <div className="container" style={styles.container}>
                <NavLink to="/" style={styles.logo}>
                    Vasheni Grampanchayat
                </NavLink>

                {/* Desktop Menu */}
                <ul style={styles.navMenu} className="desktop-menu">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <NavLink
                                to={link.path}
                                style={({ isActive }) => ({
                                    ...styles.navItem,
                                    color: isActive ? 'var(--accent-color)' : 'var(--white)',
                                    borderBottom: isActive ? '2px solid var(--accent-color)' : 'none',
                                    paddingBottom: '4px'
                                })}
                            >
                                {link.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Mobile Toggle */}
                <div className="hamburger" onClick={toggleMenu} style={{ display: 'none' }}>
                    {isOpen ? <X color="white" /> : <Menu color="white" />}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
