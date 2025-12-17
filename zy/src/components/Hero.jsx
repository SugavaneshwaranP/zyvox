import React, { useEffect, useState } from 'react';
import './Hero.css';
import ThreeBackground from './ThreeBackground';

const Hero = () => {
    const [offsetY, setOffsetY] = useState(0);

    const handleScroll = () => {
        setOffsetY(window.pageYOffset);
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="hero">
            <div className="hero-bg">
                <div className="blob blob-1" style={{ transform: `translateY(${offsetY * 0.5}px)` }}></div>
                <div className="blob blob-2" style={{ transform: `translateY(${offsetY * 0.2}px)` }}></div>
                <div className="blob blob-3" style={{ transform: `translateY(${offsetY * 0.8}px)` }}></div>

                {/* Animated 3D Background */}
                <ThreeBackground />
            </div>


            <div className="container hero-content">
                <div className="badge">New Beta Release v2.0</div>
                <h1 className="text-headline1 hero-title">
                    <span className="line">Your Intelligent</span>
                    <span className="line">Travel Companion</span>
                </h1>

                <p className="hero-desc">Experience the future of travel planning with Zyvox AI. Personalized itineraries powered by advanced intelligence.</p>

                <a
                    href="#planner"
                    className="btn-download"
                >
                    <div className="chrome-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                        </svg>
                    </div>
                    Start Planning
                </a>

                {/* Floating Travel Icons */}
                <div className="floating-icons">
                    {/* Plane */}
                    <div className="icon-float icon-plane">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                    </div>
                    {/* Suitcase */}
                    <div className="icon-float icon-suitcase">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                        </svg>
                    </div>
                    {/* Map */}
                    <div className="icon-float icon-map">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
                            <line x1="8" y1="2" x2="8" y2="18"></line>
                            <line x1="16" y1="6" x2="16" y2="22"></line>
                        </svg>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default Hero;
