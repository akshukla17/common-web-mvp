import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <section className="hero-section">
            <div className="hero-overlay">
                <h1 className="hero-title">Welcome to My Website</h1>
                <p className="hero-subtitle">Explore. Learn. Enjoy.</p>
            </div>
        </section>
    );
};

export default HeroSection;
