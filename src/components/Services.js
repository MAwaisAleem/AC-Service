import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    { 
      name: 'AC Repair & Maintenance', 
      icon: '❄️',
      description: 'Expert AC repair, maintenance, and installation services to keep your home cool.'
    },
    { 
      name: 'Tile Fixing', 
      icon: '🔨',
      description: 'Professional tile installation, repair, and replacement for floors and walls.'
    },
    { 
      name: 'Plumbing', 
      icon: '🔧',
      description: 'Complete plumbing solutions including repairs, installations, and maintenance.'
    },
    { 
      name: 'Electrical Works', 
      icon: '⚡',
      description: 'Safe and reliable electrical repairs, installations, and wiring services.'
    },
    { 
      name: 'Painting', 
      icon: '🎨',
      description: 'Interior and exterior painting services with quality finishes and materials.'
    },
    { 
      name: 'Gypsum Works', 
      icon: '🏗️',
      description: 'Expert gypsum ceiling and wall installation and repair services.'
    },
    { 
      name: 'Carpentry', 
      icon: '🪚',
      description: 'Custom carpentry work including furniture, cabinets, and wood installations.'
    },
    { 
      name: 'Refrigeration Service', 
      icon: '🧊',
      description: 'Professional refrigerator and freezer repair and maintenance services.'
    },
    { 
      name: 'Appliance Repair Service', 
      icon: '🔌',
      description: 'Expert repair services for all home appliances and electronics.'
    },
    { 
      name: 'Structural Maintenance', 
      icon: '🏢',
      description: 'Comprehensive structural repairs and maintenance for buildings and properties.'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="services-container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">Comprehensive maintenance solutions for your home and business</p>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon-wrapper">
                <div className="service-icon">{service.icon}</div>
              </div>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-description">{service.description}</p>
              <button 
                className="service-button"
                onClick={() => window.open('https://wa.me/9710542951366', '_blank')}
              >
                Get Quote
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

