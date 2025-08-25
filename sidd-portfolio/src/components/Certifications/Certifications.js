import React from 'react';
import { certifications } from '../../data/portfolioData';
import './Certifications.css';

const Certifications = () => {
  return (
    <section id="certifications" className="certifications section">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        
        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <div key={index} className="certification-card">
              <div className="certification-icon">📜</div>
              <h3 className="certification-title">{cert.title}</h3>
              <p className="certification-issuer">{cert.issuer}</p>
              <span className="certification-year">{cert.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;