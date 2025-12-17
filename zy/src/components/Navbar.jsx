import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [activeLink, setActiveLink] = useState('#home');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Home', href: '#home' },
        { name: 'Destinations', href: '#destinations' },
        { name: 'AI Planner', href: '#features' },
        { name: 'Pricing', href: '#pricing' },


        { name: 'About', href: '#about' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                {/* Logo Area */}
                <div className="navbar-logo-area">
                    <a href="#" className="navbar-logo">
                        <div className="logo-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                            </svg>
                        </div>
                        <span className="logo-text">Zyvox</span>
                    </a>
                </div>

                {/* Centered Navigation Pill */}
                <div className="navbar-pill">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`nav-link ${activeLink === link.href ? 'active' : ''}`}
                            onClick={() => setActiveLink(link.href)}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="navbar-actions">
                    <a href="#planner" className="btn-get-started">
                        <span>Launch App</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon-arrow">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
