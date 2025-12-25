import React from 'react';
import './Hero.css';

const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/9710542951366', '_blank');
  };

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Professional Maintenance & Renovation Services
          </h1>
          <p className="hero-subtitle">24/7 Available in Dubai</p>
          <p className="hero-description">
            We provide reliable and affordable maintenance solutions with 100% client satisfaction. Expert technicians ready to serve you round the clock.
          </p>
          <div className="hero-buttons">
            <button className="hero-button primary" onClick={handleWhatsAppClick}>
              📱 Contact on WhatsApp
            </button>
            <button className="hero-button secondary" onClick={() => {
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              View Services
            </button>
          </div>
          <div className="hero-features">
            <div className="hero-feature">
              <span className="feature-icon">✓</span>
              <span>100% Satisfaction</span>
            </div>
            <div className="hero-feature">
              <span className="feature-icon">✓</span>
              <span>24/7 Available</span>
            </div>
            <div className="hero-feature">
              <span className="feature-icon">✓</span>
              <span>Expert Technicians</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

