import React from 'react';
import { personalInfo, languages, hobbies, extracurricular } from '../../data/portfolioData';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <h3 className="about-subtitle">Personal Details</h3>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Date of Birth:</span>
                <span className="detail-value">28th September 2004</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Location:</span>
                <span className="detail-value">Kolkata, India</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Education:</span>
                <span className="detail-value">B.Tech CSE (2026)</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{personalInfo.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{personalInfo.phone}</span>
              </div>
            </div>

            <h3 className="about-subtitle">Languages</h3>
            <div className="languages-grid">
              {languages.map((language, index) => (
                <div key={index} className="language-item">
                  <span className="language-name">{language.name}</span>
                  <span className="language-proficiency">{language.proficiency}</span>
                </div>
              ))}
            </div>

            <h3 className="about-subtitle">Hobbies & Interests</h3>
            <div className="hobbies-list">
              {hobbies.map((hobby, index) => (
                <span key={index} className="hobby-tag">{hobby}</span>
              ))}
            </div>
          </div>

          <div className="about-extracurricular">
            <h3 className="about-subtitle">Extra-Curricular Activities</h3>
            <ul className="activities-list">
              {extracurricular.map((activity, index) => (
                <li key={index} className="activity-item">
                  {activity}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;