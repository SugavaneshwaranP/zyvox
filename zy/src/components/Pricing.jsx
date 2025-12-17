import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const Pricing = () => {
    const [billing, setBilling] = useState('monthly');
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: false, amount: 0.2 });
    const controls = useAnimation();

    // Trigger animations when in view
    useEffect(() => {
        if (isInView) {
            controls.start('visible');
        } else {
            controls.start('hidden');
        }
    }, [isInView, controls]);

    const plans = [
        {
            name: "Explorer",
            tagline: "Perfect for occasional travelers",
            price: billing === 'monthly' ? "₹99" : "₹999",
            period: billing === 'monthly' ? "/month" : "/year",
            features: [
                "AI-powered itinerary planning",
                "Up to 3 trips per month",
                "Email support"
            ],
            color: "var(--cl-blue)",
            highlight: false
        },
        {
            name: "Adventurer",
            tagline: "For frequent travelers",
            price: billing === 'monthly' ? "₹199" : "₹1999",
            period: billing === 'monthly' ? "/month" : "/year",
            features: [
                "Everything in Explorer",
                "Unlimited trips",
                "Advanced AI recommendations",
                "Priority support"
            ],
            color: "var(--cl-orange)",
            highlight: true,
            badge: "Most Popular"
        },
        {
            name: "Globetrotter",
            tagline: "For travel enthusiasts",
            price: billing === 'monthly' ? "₹399" : "₹3999",
            period: billing === 'monthly' ? "/month" : "/year",
            features: [
                "Everything in Adventurer",
                "Personal AI travel assistant",
                "Concierge service",
                "Exclusive deals & upgrades",
                "24/7 VIP support"
            ],
            color: "var(--cl-purple)",
            highlight: false
        }
    ];

    // Mixed Color Background Elements
    const bgColors = ['#FF3366', '#33CCFF', '#CCFF00', '#9933FF'];
    const ribbonColors = ['#FF3366', '#33CCFF', '#CCFF00', '#9933FF', '#FF9900'];

    return (
        <section
            id="pricing"
            ref={containerRef}
            style={{ padding: '10rem 2rem', position: 'relative', background: '#fff', color: '#000', overflow: 'hidden' }}
        >

            {/* --- Falling Ribbons ("Noodles") Transition --- */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
                {Array.from({ length: 30 }).map((_, i) => (
                    <motion.div
                        key={`fall-${i}`}
                        variants={{
                            hidden: { y: -300, opacity: 1, scale: 1 },
                            visible: {
                                y: '120vh', // Fall all the way through the bottom
                                opacity: [1, 1, 0], // Stay visible until the very end
                                scale: 1, // Don't shrink
                                transition: {
                                    duration: 1.2, // Slightly longer duration for full screen fall
                                    ease: "linear", // Linear fall for rain effect
                                    delay: i * 0.02
                                }
                            }
                        }}
                        initial="hidden"
                        animate={controls}
                        style={{
                            position: 'absolute',
                            left: `${Math.random() * 100}vw`,
                            width: '20px',
                            height: '150px',
                            background: ribbonColors[i % ribbonColors.length],
                            borderRadius: '20px',
                            boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
                            transformOrigin: 'center'
                        }}
                    />
                ))}
            </div>

            {/* --- Impact Blast (Splitting Colors) --- */}
            <div className="pricing-bg" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                {Array.from({ length: 8 }).map((_, i) => (
                    <motion.div
                        key={i}
                        variants={{
                            hidden: { scale: 0, opacity: 0 },
                            visible: {
                                scale: [0, 3],
                                opacity: [0, 0.8, 0],
                                x: (i % 2 === 0 ? 1 : -1) * (30 + Math.random() * 20) + 'vw',
                                transition: { duration: 1.2, ease: "easeOut", delay: 0.5 } // Blast almost immediately
                            }
                        }}
                        initial="hidden"
                        animate={controls}
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            width: '40vw',
                            height: '40vw',
                            background: bgColors[i % bgColors.length],
                            filter: 'blur(50px)',
                            transform: 'translate(-50%, -50%)',
                            borderRadius: '50%',
                            mixBlendMode: 'multiply'
                        }}
                    />
                ))}
            </div>

            {/* --- Cleaning Wipe (White Reveal) --- */}
            <motion.div
                variants={{
                    hidden: { clipPath: 'circle(0% at 50% 50%)', opacity: 1 },
                    visible: {
                        clipPath: 'circle(150% at 50% 50%)',
                        opacity: 0,
                        transition: { duration: 1.0, ease: "easeInOut", delay: 0.7 } // Wipe right after blast
                    }
                }}
                initial="hidden"
                animate={controls}
                style={{
                    position: 'absolute', inset: 0, background: '#fff', zIndex: 5, pointerEvents: 'none'
                }}
            />

            <div className="container" style={{ position: 'relative', zIndex: 6 }}>

                {/* Section Header */}
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <h2 className="text-headline1" style={{ fontSize: '4.5rem', marginBottom: '1.5rem', color: '#000' }}>
                        Choose Your Adventure
                    </h2>
                    <p style={{ fontSize: '1.8rem', opacity: 0.7, maxWidth: '600px', margin: '0 auto 3rem', color: '#000' }}>
                        Flexible plans for every type of traveler.
                    </p>

                    {/* Toggle */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', marginBottom: '4rem' }}>
                        <span style={{ fontSize: '1.6rem', fontWeight: billing === 'monthly' ? 700 : 400, opacity: billing === 'monthly' ? 1 : 0.6 }}>Monthly</span>

                        <div
                            onClick={() => setBilling(billing === 'monthly' ? 'yearly' : 'monthly')}
                            style={{
                                width: '60px', height: '32px', background: '#e0e0e0', borderRadius: '99px',
                                position: 'relative', cursor: 'pointer', transition: 'all 0.3s ease'
                            }}
                        >
                            <div style={{
                                position: 'absolute', top: '4px', left: billing === 'monthly' ? '4px' : '32px',
                                width: '24px', height: '24px', background: '#000', borderRadius: '50%',
                                transition: 'all 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)'
                            }}></div>
                        </div>

                        <span style={{ fontSize: '1.6rem', fontWeight: billing === 'yearly' ? 700 : 400, opacity: billing === 'yearly' ? 1 : 0.6 }}>
                            Yearly <span style={{ fontSize: '1.2rem', color: 'var(--cl-orange)', fontWeight: 700, marginLeft: '0.5rem' }}>(Save 17%)</span>
                        </span>
                    </div>

                    {/* WhatsApp Chat Banner */}
                    <div className="glass-card" style={{
                        display: 'inline-flex', alignItems: 'center', gap: '1rem',
                        padding: '1rem 2rem', borderRadius: '99px',
                        background: 'rgba(37, 211, 102, 0.1)', border: '1px solid rgba(37, 211, 102, 0.3)',
                        marginBottom: '4rem'
                    }}>
                        <span style={{ fontSize: '1.5rem' }}>💬</span>
                        <span style={{ fontSize: '1.4rem', fontWeight: 600, color: '#075e54' }}>
                            Plan your entire trip directly via WhatsApp chat!
                        </span>
                    </div>
                </div>

                {/* Pricing Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'flex-start' }}>
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="glass-card"
                            style={{
                                padding: '4rem 3rem',
                                borderRadius: '24px',
                                background: plan.highlight ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.6)',
                                backdropFilter: 'blur(20px)',
                                border: plan.highlight ? `2px solid ${plan.color}` : '1px solid rgba(0,0,0,0.05)',
                                position: 'relative',
                                boxShadow: plan.highlight ? `0 20px 40px -10px ${plan.color}40` : '0 10px 30px rgba(0,0,0,0.05)',
                                transform: plan.highlight ? 'scale(1.05)' : 'scale(1)'
                            }}
                        >
                            {plan.badge && (
                                <div style={{
                                    position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)',
                                    background: plan.color, color: '#fff', padding: '0.5rem 1.5rem',
                                    borderRadius: '99px', fontSize: '1.2rem', fontWeight: 700
                                }}>
                                    ⭐ {plan.badge}
                                </div>
                            )}

                            <h3 style={{ fontSize: '2.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>{plan.name}</h3>
                            <p style={{ fontSize: '1.4rem', opacity: 0.7, marginBottom: '3rem', minHeight: '40px' }}>{plan.tagline}</p>

                            <div style={{ marginBottom: '3rem' }}>
                                <span style={{ fontSize: '4rem', fontWeight: 800 }}>{plan.price}</span>
                                <span style={{ fontSize: '1.6rem', opacity: 0.6 }}>{plan.period}</span>
                            </div>

                            <button style={{
                                width: '100%', padding: '1.5rem', borderRadius: '12px', border: 'none',
                                background: plan.highlight ? '#000' : '#f0f0f0',
                                color: plan.highlight ? '#fff' : '#000',
                                fontSize: '1.6rem', fontWeight: 700, cursor: 'pointer', marginBottom: '4rem',
                                transition: 'all 0.3s ease'
                            }}>
                                Get Started
                            </button>

                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {plan.features.map((feat, idx) => (
                                    <li key={idx} style={{ fontSize: '1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.9 }}>
                                        <span style={{ color: plan.color, fontSize: '1.2rem' }}>✓</span> {feat}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Enterprise Banner */}
                <div style={{ marginTop: '8rem', textAlign: 'center' }}>
                    <div className="glass-card" style={{
                        background: '#111', color: '#fff', padding: '4rem', borderRadius: '24px',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem',
                        position: 'relative', overflow: 'hidden'
                    }}>
                        <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '600px', height: '600px', background: 'radial-gradient(circle, var(--cl-purple) 0%, transparent 70%)', opacity: 0.3 }}></div>

                        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px' }}>
                            <h3 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Enterprise</h3>
                            <p style={{ fontSize: '1.8rem', opacity: 0.8, marginBottom: '3rem' }}>
                                Custom solutions for travel agencies and corporate clients.
                                API access, white-labeling, and dedicated account management.
                            </p>
                            <button style={{
                                padding: '1.5rem 4rem', borderRadius: '99px', border: '1px solid #fff',
                                background: 'transparent', color: '#fff', fontSize: '1.6rem', fontWeight: 700, cursor: 'pointer'
                            }}>
                                Contact Sales
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Pricing;
