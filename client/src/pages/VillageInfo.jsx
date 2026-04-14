import React from 'react';
import Layout from '../components/Layout';

const VillageInfo = () => {
    return (
        <Layout>
            <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Vasheni Village Information</h1>
                <hr style={{ border: 'none', borderTop: '2px solid var(--secondary-color)', width: '50%', margin: '0 auto 2rem auto' }} />

                <div style={{ lineHeight: '2' }}>
                    <h3>About Vasheni</h3>
                    <p style={{ marginBottom: '1.5rem' }}>
                        According to the 2011 Census, the location code or village code of Vasheni village is 553498.
                        Vasheni village is located in Uran Tehsil of Raigad district in Maharashtra, India.
                        It is situated 18km away from sub-district headquarter Uran and 56km away from district headquarter Alibag.
                    </p>

                    <h3>Demographics</h3>
                    <ul style={{ listStyleType: 'disc', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
                        <li><strong>Total Area:</strong> 659 Hectares</li>
                        <li><strong>Total Population:</strong> 1,506</li>
                        <li><strong>Male Population:</strong> 774</li>
                        <li><strong>Female Population:</strong> 732</li>
                        <li><strong>Literacy Rate:</strong> 76.49%</li>
                        <li><strong>Households:</strong> ~326</li>
                    </ul>

                    <h3>Agriculture & Geography</h3>
                    <p>
                        The village has a total area of 659 square kilometers. It is surrounded by approximately 6500 acres of agricultural land,
                        most of which is horticultural land. The village is known for its serene environment and community spirit.
                    </p>
                </div>
            </div>
        </Layout>
    );
};

export default VillageInfo;
