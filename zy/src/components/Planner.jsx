import React from 'react';
import { motion } from 'framer-motion';

// Bright Neon Smoke Colors for Dark Background (Screen/Lighten blend)
const blastColors = [
    'radial-gradient(circle, #ff00cc 0%, transparent 60%)', // Neon Pink
    'radial-gradient(circle, #00ffff 0%, transparent 60%)', // Cyan
    'radial-gradient(circle, #9d00ff 0%, transparent 60%)', // Electric Purple
    'radial-gradient(circle, #ff3366 0%, transparent 60%)', // Hot Red/Pink
    'radial-gradient(circle, #3366ff 0%, transparent 60%)', // Royal Blue
    'radial-gradient(circle, #ccff00 0%, transparent 60%)', // Neon Lime
];

const Planner = () => {
    return (
        <section id="planner" style={{ padding: '12rem 2rem', position: 'relative', background: '#fff', color: '#000' }}>

            {/* Background - Neon Smoke Blast */}
            <div className="blast-container" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100vw', height: '100vh', pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>

                {/* Central Glow Core */}
                <motion.div
                    animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        x: '-50%',
                        y: '-50%',
                        width: '30vw',
                        height: '30vw',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, #7a78ff 0%, transparent 70%)',
                        filter: 'blur(80px)',
                        // Removed screen blend mode for light bg visibility
                        opacity: 0.4
                    }}
                />

                {/* Smoke Blasts */}
                {Array.from({ length: 8 }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.1, rotate: 0 }}
                        animate={{ opacity: [0, 0.8, 0], scale: 2.5, rotate: i % 2 === 0 ? 90 : -90 }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: i * 0.6,
                        }}
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            width: '90vw',
                            height: '90vw',
                            borderRadius: '50%',
                            x: '-50%',
                            y: '-50%',
                            background: blastColors[i % blastColors.length],
                            // Removed screen blend mode so colors appear on white
                            filter: 'blur(40px)',
                            opacity: 0.6
                        }}
                    />
                ))}
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '800px', textAlign: 'center' }}>
                <div style={{ display: 'inline-block', border: '1px solid var(--cl-purple)', padding: '0.5rem 1.5rem', borderRadius: '99px', color: 'var(--cl-purple)', marginBottom: '2rem', fontSize: '1.2rem', fontWeight: 700, letterSpacing: '0.1em' }}>
                    AI POWERED
                </div>

                <h2 className="text-headline1" style={{ fontSize: '5rem', marginBottom: '2rem', color: '#000' }}>
                    Design Your Trip
                </h2>

                <p style={{ fontSize: '2rem', opacity: 0.8, marginBottom: '5rem', maxWidth: '700px', margin: '0 auto 5rem auto', color: '#000' }}>
                    No more endless searching. Just tell Zyvox where, when, and how you like to travel. We handle the rest.
                </p>

                <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', padding: '1rem', display: 'flex', gap: '1rem', borderRadius: '99px', background: 'rgba(255, 255, 255, 0.6)', backdropFilter: 'blur(20px)', border: '1px solid rgba(0,0,0,0.1)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                    <input
                        type="text"
                        placeholder="e.g., A week in Tokyo with sushi tasting..."
                        style={{
                            flex: 1,
                            padding: '1.5rem 2.5rem',
                            fontSize: '1.6rem',
                            borderRadius: '99px',
                            border: 'none',
                            background: 'transparent',
                            outline: 'none',
                            color: '#000',
                            width: '100%'
                        }}
                    />
                    <button style={{
                        padding: '1.5rem 4rem',
                        fontSize: '1.6rem',
                        background: '#000',
                        border: 'none',
                        color: '#fff',
                        borderRadius: '99px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        whiteSpace: 'nowrap'
                    }}>
                        Generate
                    </button>
                </div>

                <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', gap: '2rem', opacity: 0.6, color: '#000' }}>
                    <span>✓ Free to use</span>
                    <span>✓ Instant results</span>
                    <span>✓ Export to Maps</span>
                </div>
            </div>
        </section>
    );
};

export default Planner;
