import React from 'react';
import { motion } from 'framer-motion';

const Features = () => {
    // Vibrant Ribbon Colors
    const ribbonColors = [
        '#FF3366', // Hot Pink
        '#33CCFF', // Cyan
        '#CCFF00', // Lime
        '#9933FF', // Purple
        '#FF9900', // Orange
        '#FFCC00', // Yellow
    ];

    // Helper to generate random noodle/ribbon paths
    const generateNoodles = (count, originX, originY, moveXDir, moveYDir) => {
        return Array.from({ length: count }).map((_, i) => {
            const color = ribbonColors[i % ribbonColors.length];
            const width = 100 + Math.random() * 300; // Long noodles

            return (
                <motion.div
                    key={`${originX}-${originY}-${i}`}
                    initial={{
                        x: originX,
                        y: originY,
                        scale: 0,
                        opacity: 0,
                        rotate: 0
                    }}
                    animate={{
                        // Move inwards towards center/opposite side
                        x: [originX, originX + (Math.random() * 80 + 20) * moveXDir + 'vw'],
                        y: [originY, originY + (Math.random() * 80 + 20) * moveYDir + 'vh'],
                        scale: [0, 1.5, 0], // Grow then shrink like a stream
                        opacity: [0, 1, 0],
                        rotate: Math.random() * 720 // Spin wildy like twisting ribbons
                    }}
                    transition={{
                        duration: 2 + Math.random() * 2, // Fast blast
                        repeat: Infinity,
                        ease: "easeOut",
                        delay: Math.random() * 2,
                    }}
                    style={{
                        position: 'absolute',
                        width: `${width}px`,
                        height: '15px', // Thin noodle
                        background: color,
                        borderRadius: '10px',
                        transformOrigin: 'left center', // Swing from tail
                        boxShadow: '0 2px 5px rgba(0,0,0,0.1)', // Add subtle shadow instead of blur for 3D feel
                        // filter: 'blur(5px)', // REMOVED for sharpness
                    }}
                />
            );
        });
    };

    return (
        <section id="features" style={{ padding: '10rem 2rem', position: 'relative', background: '#fff', color: '#000', overflow: 'hidden' }}>

            {/* Background - Four Corner Ribbon Blast */}
            <div className="ribbon-container" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>

                {/* Top Left Blasters */}
                <div style={{ position: 'absolute', top: 0, left: 0 }}>
                    {generateNoodles(12, 0, 0, 1, 1)}
                </div>

                {/* Top Right Blasters */}
                <div style={{ position: 'absolute', top: 0, right: 0 }}>
                    {generateNoodles(12, 0, 0, -1, 1)}
                </div>

                {/* Bottom Left Blasters */}
                <div style={{ position: 'absolute', bottom: 0, left: 0 }}>
                    {generateNoodles(12, 0, 0, 1, -1)}
                </div>

                {/* Bottom Right Blasters */}
                <div style={{ position: 'absolute', bottom: 0, right: 0 }}>
                    {generateNoodles(12, 0, 0, -1, -1)}
                </div>

                {/* Central Collision Chaos - Extra particles in middle */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        x: '-50%',
                        y: '-50%',
                        width: '800px',
                        height: '800px',
                        background: 'radial-gradient(circle, rgba(255,255,0,0.1) 0%, transparent 60%)',
                        zIndex: -1
                    }}
                />
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <h2 className="text-headline1" style={{ fontSize: '4.5rem', marginBottom: '1.5rem', color: '#000' }}>
                    Intelligent Features
                </h2>
                <p style={{ fontSize: '1.8rem', opacity: 0.7, marginBottom: '5rem', maxWidth: '700px', margin: '0 auto 5rem', color: '#000' }}>
                    Powered by advanced AI models to deliver hyper-personalized travel experiences.
                </p>

                <div className="grid-features" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {[
                        { title: "Predictive Pricing", desc: "Know the perfect time to book with 98% accuracy." },
                        { title: "Crowd Avoidance", desc: "Real-time data to help you dodge the tourists." },
                        { title: "Hidden Gems", desc: "Discover spots that aren't on the maps yet." },
                        { title: "Smart Itinerary", desc: "Auto-adjusts based on weather and your mood." }
                    ].map((feature, i) => (
                        <div key={i} className="glass-card" style={{
                            padding: '3rem',
                            borderRadius: '24px',
                            background: 'rgba(255, 255, 255, 0.6)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(0,0,0,0.05)',
                            textAlign: 'left',
                            transition: 'transform 0.3s ease'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                background: `conic-gradient(from 0deg, ${ribbonColors[i % ribbonColors.length]}, transparent)`,
                                marginBottom: '2rem',
                                boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '2rem'
                            }}>✨</div>
                            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#000' }}>{feature.title}</h3>
                            <p style={{ fontSize: '1.4rem', opacity: 0.7, color: '#000' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
