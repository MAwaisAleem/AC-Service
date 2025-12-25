import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Startmont Technical</h2>
        <div className="about-content">
          <div className="about-text-wrapper">
            <p className="about-text">
              We deal in services of electrical appliances, electronics maintenance, structural maintenance, and general maintenance with 100% client satisfaction. Open 24 hours, serving all areas of Dubai.
            </p>
          </div>
          <div className="about-features">
            <div className="about-feature">
              <div className="about-feature-icon">🏆</div>
              <h3>100% Satisfaction</h3>
              <p>We guarantee complete satisfaction with all our services</p>
            </div>
            <div className="about-feature">
              <div className="about-feature-icon">⏰</div>
              <h3>24/7 Available</h3>
              <p>Round the clock service whenever you need us</p>
            </div>
            <div className="about-feature">
              <div className="about-feature-icon">👷</div>
              <h3>Expert Technicians</h3>
              <p>Certified professionals with years of experience</p>
            </div>
            <div className="about-feature">
              <div className="about-feature-icon">📍</div>
              <h3>All Areas Covered</h3>
              <p>Serving all areas of Dubai with quick response</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

