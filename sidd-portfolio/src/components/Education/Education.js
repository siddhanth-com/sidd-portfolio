import React from 'react';
import { education } from '../../data/portfolioData';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="education section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        
        <div className="education-timeline">
          {education.map((edu, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-date">{edu.year}</div>
                <h3 className="timeline-title">{edu.degree}</h3>
                <h4 className="timeline-institution">{edu.institution}</h4>
                <p className="timeline-board">{edu.board}</p>
                <div className="timeline-score">{edu.score}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;