import React from 'react';

const Features = () => {
    return (
        <section id="features" style={{ padding: '8rem 2rem', background: '#fff' }}>
            <div className="container">
                <h2 className="text-headline1" style={{ fontSize: '4rem', marginBottom: '4rem', textAlign: 'center' }}>
                    Intelligent Features
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {[1, 2, 3].map((i) => (
                        <div key={i} style={{
                            padding: '3rem',
                            borderRadius: '2rem',
                            background: '#f5f5f5',
                            border: '1px solid #eee'
                        }}>
                            <h3 style={{ fontSize: '2.4rem', marginBottom: '1rem' }}>Feature {i}</h3>
                            <p style={{ fontSize: '1.6rem', opacity: 0.7 }}>
                                Advanced AI analysis for simpler travel planning. This feature optimizes your route automatically.
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
