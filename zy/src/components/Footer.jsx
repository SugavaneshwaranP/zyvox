import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    const footerLinks = [
        {
            title: "Product",
            links: ["Features", "Pricing", "Destinations", "Testimonials"]
        },
        {
            title: "Company",
            links: ["About", "Careers", "Blog", "Contact"]
        },
        {
            title: "Legal",
            links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"]
        }
    ];

    return (
        <footer style={{ background: '#0B0F19', color: '#fff', padding: '6rem 2rem 2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', marginBottom: '6rem' }}>

                    {/* Brand Column */}
                    <div style={{ maxWidth: '300px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                            <div className="logo-icon" style={{ width: '40px', height: '40px', background: '#fff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {/* Simple Placeholder Icon */}
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B0F19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.05 12.05 0 0 0 .57 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.03 12.03 0 0 0 2.81.57A2 2 0 0 1 22 16.92z"></path>
                                </svg>
                            </div>
                            <span style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.5px' }}>ZYVOX</span>
                        </div>
                        <p style={{ fontSize: '1.4rem', color: '#8890a6', marginBottom: '2rem' }}>
                            Intelligent Travel Awaits
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {['facebook', 'twitter', 'instagram'].map((social) => (
                                <a key={social} href="#" style={{
                                    width: '40px', height: '40px', borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: '#fff', transition: 'background 0.3s'
                                }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                        {social === 'facebook' && <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>}
                                        {social === 'twitter' && <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>}
                                        {social === 'instagram' && <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></>}
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    {footerLinks.map((column, i) => (
                        <div key={i}>
                            <h4 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '2rem' }}>{column.title}</h4>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {column.links.map((link, j) => (
                                    <li key={j} style={{ marginBottom: '1.2rem' }}>
                                        <a href="#" style={{ fontSize: '1.4rem', color: '#8890a6', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = '#8890a6'}>
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                </div>

                {/* Copyright Bar */}
                <div style={{ pt: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', color: '#4b5563', fontSize: '1.2rem', paddingTop: '2rem' }}>
                    © 2024 Zyvox AI. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
