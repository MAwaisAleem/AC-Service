import React from 'react';
import './Contact.css';

const Contact = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/9710542951366', '_blank');
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">We're here to help! Contact us anytime for your maintenance needs.</p>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📱</div>
              <h3>WhatsApp</h3>
              <p className="contact-detail">+971 054 295 1366</p>
              <button className="whatsapp-button" onClick={handleWhatsAppClick}>
                💬 Chat on WhatsApp
              </button>
            </div>
            <div className="contact-item">
              <div className="contact-icon">⏰</div>
              <h3>Business Hours</h3>
              <p className="status-open">Open Now | 24 Hours</p>
              <p className="status-text">We're available round the clock to serve you</p>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <h3>Service Area</h3>
              <p className="contact-detail">All Areas of Dubai</p>
              <p className="status-text">Quick response time across the city</p>
            </div>
          </div>
          <div className="contact-cta">
            <h3>Need Immediate Assistance?</h3>
            <p>Our team is ready to help you 24/7. Click below to start a conversation!</p>
            <button className="contact-cta-button" onClick={handleWhatsAppClick}>
              📱 Contact Us Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

