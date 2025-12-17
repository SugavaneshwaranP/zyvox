import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    // Vibrant spray colors
    const sprayColors = [
        'var(--cl-orange)',
        'var(--cl-lime)',
        'var(--cl-purple-300)',
        'var(--cl-blue-300)',
        'var(--cl-yellow)',
        '#ff00cc', // Hot Pink
        '#00ffff'  // Cyan
    ];

    return (
        <section id="about" style={{ padding: '12rem 2rem', position: 'relative', background: '#fff', color: '#000', overflow: 'hidden' }}>

            {/* Spray Effect Container */}
            <div className="spray-container" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>

                {/* Left Side Sprays */}
                {Array.from({ length: 12 }).map((_, i) => (
                    <motion.div
                        key={`spray-left-${i}`}
                        initial={{ opacity: 0, x: '-10%', scale: 0.5 }}
                        animate={{
                            opacity: [0, 0.8, 0],
                            x: ['-10%', '60%'], // Move past center
                            scale: [0.5, 2],
                            y: [0, (i % 2 === 0 ? 50 : -50)] // Spread vertically logic will be random in transition or pre-calc
                        }}
                        transition={{
                            duration: 2 + Math.random(),
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: i * 0.3,
                        }}
                        style={{
                            position: 'absolute',
                            top: `${10 + Math.random() * 80}%`, // Random height
                            left: 0,
                            width: '300px',
                            height: '100px',
                            background: `radial-gradient(ellipse at left, ${sprayColors[i % sprayColors.length]} 0%, transparent 80%)`,
                            filter: 'blur(30px)',
                            transformOrigin: 'left center'
                        }}
                    />
                ))}

                {/* Right Side Sprays */}
                {Array.from({ length: 12 }).map((_, i) => (
                    <motion.div
                        key={`spray-right-${i}`}
                        initial={{ opacity: 0, x: '10%', scale: 0.5 }}
                        animate={{
                            opacity: [0, 0.8, 0],
                            x: ['10%', '-60%'], // Move past center towards left
                            scale: [0.5, 2],
                        }}
                        transition={{
                            duration: 2 + Math.random(),
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: i * 0.3 + 0.1, // Slight offset from left
                        }}
                        style={{
                            position: 'absolute',
                            top: `${10 + Math.random() * 80}%`,
                            right: 0,
                            width: '300px',
                            height: '100px',
                            background: `radial-gradient(ellipse at right, ${sprayColors[(i + 3) % sprayColors.length]} 0%, transparent 80%)`,
                            filter: 'blur(30px)',
                            transformOrigin: 'right center'
                        }}
                    />
                ))}
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                <div style={{ paddingRight: '2rem' }}>
                    <h2 className="text-headline1" style={{ fontSize: '4.5rem', marginBottom: '2rem', lineHeight: 1.1, color: '#000' }}>
                        Revolutionizing <br />
                        <span className="gradient-text" style={{ backgroundImage: 'linear-gradient(90deg, var(--cl-purple), var(--cl-orange))' }}>Travel Logic</span>
                    </h2>
                    <p style={{ fontSize: '1.8rem', opacity: 0.8, marginBottom: '2rem', lineHeight: 1.6, color: '#000' }}>
                        We use advanced neural networks to predict pricing trends, crowd levels, and hidden gems before they go viral.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ width: '10px', height: '10px', background: '#000', borderRadius: '50%' }}></div>
                        <div style={{ width: '10px', height: '10px', background: '#000', borderRadius: '50%', opacity: 0.5 }}></div>
                        <div style={{ width: '10px', height: '10px', background: '#000', borderRadius: '50%', opacity: 0.2 }}></div>
                    </div>
                </div>

                <div className="glass-card" style={{
                    padding: '3rem',
                    borderRadius: '24px',
                    background: 'rgba(255,255,255,0.7)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(0,0,0,0.05)',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.05)'
                }}>
                    <h3 style={{ fontSize: '2.4rem', marginBottom: '1.5rem', color: '#000' }}>Our Mission</h3>
                    <p style={{ fontSize: '1.6rem', opacity: 0.7, marginBottom: '2rem', color: '#000' }}>
                        To democratize luxury travel planning through intelligent automation and personalized curation.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '3rem', borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '2rem' }}>
                        <div>
                            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--cl-orange)' }}>50k+</div>
                            <div style={{ fontSize: '1.2rem', opacity: 0.6, color: '#000' }}>Trips Planned</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--cl-purple)' }}>98%</div>
                            <div style={{ fontSize: '1.2rem', opacity: 0.6, color: '#000' }}>Satisfaction</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
