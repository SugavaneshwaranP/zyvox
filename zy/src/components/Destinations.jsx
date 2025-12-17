import React from 'react';
import { motion } from 'framer-motion';

const destinations = [
    { title: "Kyoto, Japan", subtitle: "Ancient Traditions", color: "var(--cl-purple)" },
    { title: "Santorini, Greece", subtitle: "Aegean Gems", color: "var(--cl-blue)" },
    { title: "Swiss Alps", subtitle: "Peak Performance", color: "var(--cl-green)" },
];

const blastColors = [
    'radial-gradient(circle, var(--cl-orange) 0%, transparent 70%)', // Orange is inherently bright
    'radial-gradient(circle, var(--cl-lime) 0%, transparent 70%)',   // Lime is bright
    'radial-gradient(circle, var(--cl-yellow) 0%, transparent 70%)', // Yellow is bright
    'radial-gradient(circle, var(--cl-blue-300) 0%, transparent 70%)', // Light Blue
    'radial-gradient(circle, var(--cl-purple-300) 0%, transparent 70%)', // Light Purple
    'radial-gradient(circle, var(--cl-orange-300) 0%, transparent 70%)', // Light Orange
];

const meterColors = [
    'var(--cl-orange)', 'var(--cl-lime)', 'var(--cl-purple)', 'var(--cl-green)',
    'var(--cl-yellow)', 'var(--cl-blue)', 'var(--cl-orange-300)', 'var(--cl-purple-300)',
];

const Destinations = () => {
    return (
        <section id="destinations" style={{ padding: '10rem 2rem', position: 'relative', overflow: 'hidden', background: '#fff', color: '#000' }}>
            {/* Smoke Blast Background - Logic with Framer Motion */}
            <div className="blast-container" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100vw', height: '100vh', pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
                {/* Persistent Central Core to fill white space */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.8, 0.6] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        x: '-50%',
                        y: '-50%',
                        width: '40vw',
                        height: '40vw',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, var(--cl-orange-300) 0%, var(--cl-yellow) 40%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                />

                {/* Overlapping blasts */}
                {Array.from({ length: 6 }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 1, scale: 0.2, rotate: 0 }} // Start slightly bigger than 0 explicitly
                        animate={{ opacity: 0, scale: 2.5, rotate: 45 }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: i * 0.8,
                        }}
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            width: '80vw',
                            height: '80vw',
                            borderRadius: '50%',
                            x: '-50%',
                            y: '-50%',
                            background: blastColors[i % blastColors.length],
                            // mixBlendMode: 'multiply', // REMOVED to prevent dark overlay look
                            filter: 'blur(50px)',
                            opacity: 0.8, // Ensure it's visible but not too heavy
                        }}
                    />
                ))}
            </div>

            {/* Side Meters (Framer Motion for smoothness) */}
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '40px', display: 'flex', flexDirection: 'column', zIndex: 0 }}>
                {meterColors.map((color, i) => (
                    <motion.div
                        key={`left-${i}`}
                        className="meter-bar"
                        animate={{ scaleX: [1, 0.4, 1.2, 1] }} // Keyframes
                        transition={{
                            duration: 0.8 + (i % 4) * 0.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.1
                        }}
                        style={{
                            background: color,
                            transformOrigin: 'left',
                            flex: 1,
                            width: '100%',
                            margin: '2px 0',
                            borderRadius: '0 4px 4px 0'
                        }}
                    />
                ))}
            </div>
            <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '40px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', zIndex: 0 }}>
                {meterColors.map((color, i) => (
                    <motion.div
                        key={`right-${i}`}
                        className="meter-bar"
                        animate={{ scaleX: [1, 0.4, 1.2, 1] }}
                        transition={{
                            duration: 0.9 + (i % 4) * 0.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.15
                        }}
                        style={{
                            background: color,
                            transformOrigin: 'right',
                            flex: 1,
                            width: '100%',
                            margin: '2px 0',
                            borderRadius: '4px 0 0 4px'
                        }}
                    />
                ))}
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <h2 className="text-headline1" style={{ fontSize: '4rem', marginBottom: '1rem', color: '#000', textAlign: 'center' }}>
                    Curated Destinations
                </h2>
                <p style={{ fontSize: '1.8rem', opacity: 0.8, marginBottom: '5rem', maxWidth: '500px', width: '100%', margin: '0 auto 5rem', color: '#000', fontWeight: 600, textAlign: 'center' }}>
                    Handpicked locations analyzed by AI for the perfect balance of adventure and relaxation.
                </p>

                <div className="grid-destinations">
                    {destinations.map((dest, i) => (
                        <div key={i} className="destination-card" style={{
                            background: 'rgba(255, 255, 255, 0.5)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(0, 0, 0, 0.05)',
                            borderRadius: '24px',
                            overflow: 'hidden',
                            transition: 'all 0.5s ease',
                            boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                                e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.15)';
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.8)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.5)';
                            }}
                        >
                            <div className="destination-bg" style={{
                                background: `linear-gradient(135deg, ${dest.color}33, #fff)`,
                            }}>
                                <div style={{
                                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                                    width: '120px', height: '120px', borderRadius: '50%',
                                    background: dest.color, filter: 'blur(40px)', opacity: 0.6
                                }}></div>
                            </div>

                            <div className="destination-content" style={{
                                background: 'linear-gradient(to top, rgba(255,255,255,0.95), transparent)',
                                padding: '2rem'
                            }}>
                                <h3 style={{ fontSize: '2.4rem', marginBottom: '0.5rem', color: '#000' }}>{dest.title}</h3>
                                <p style={{ fontSize: '1.4rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.7, color: '#000' }}>{dest.subtitle}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Destinations;
