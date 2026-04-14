import React from 'react';

const Footer = () => {
    const styles = {
        footer: {
            backgroundColor: 'var(--text-dark)',
            color: 'var(--text-light)',
            padding: '2rem 0',
            marginTop: 'auto',
        },
        container: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
        },
        copy: {
            fontSize: '0.9rem',
        },
        socials: {
            display: 'flex',
            gap: '1rem',
        }
    };

    return (
        <footer style={styles.footer}>
            <div className="container" style={styles.container}>
                <div style={styles.socials}>
                    {/* Placeholders for icons */}
                    <span>Facebook</span>
                    <span>Twitter</span>
                    <span>Instagram</span>
                </div>
                <p style={styles.copy}>&copy; {new Date().getFullYear()} Vasheni Grampanchayat. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
