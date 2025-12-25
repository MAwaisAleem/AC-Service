import React from 'react';
import './Footer.css';

const Footer = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/9710542951366', '_blank');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <p className="footer-text">
            &copy; {new Date().getFullYear()} Startmont Technical. All rights reserved.
          </p>
          <div className="footer-contact">
            <p>Contact us: <a href="tel:+9710542951366">+971 054 295 1366</a></p>
            <button className="footer-whatsapp" onClick={handleWhatsAppClick}>
              WhatsApp Us
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

