import React from 'react';
import { personalInfo } from '../../data/portfolioData';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="text-gradient">{personalInfo.name}</span>
            </h1>
            <h2 className="hero-subtitle">{personalInfo.degree}</h2>
            <p className="hero-description">
              {personalInfo.objective}
            </p>
            
            <div className="hero-actions">
              <button 
                className="btn btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                View Projects
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </button>
            </div>

            <div className="hero-contact">
              <a href={`mailto:${personalInfo.email}`} className="contact-link">
                {personalInfo.email}
              </a>
              <a href={`tel:${personalInfo.phone}`} className="contact-link">
                {personalInfo.phone}
              </a>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="profile-image-container">
              <img 
                src="/assets/images/profile.jpeg" 
                alt="Siddanth Porel - Computer Science Engineer"
                className="profile-image"
                onError={(e) => {
                  // Fallback if image fails to load
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="profile-image-fallback">
                <span>SP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;