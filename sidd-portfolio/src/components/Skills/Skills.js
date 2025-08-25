import React from 'react';
import { skills } from '../../data/portfolioData';
import './Skills.css';

const Skills = () => {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        
        <div className="skills-container">
          <div className="skills-category">
            <h3 className="skills-category-title">Programming Languages</h3>
            <div className="skills-list">
              {skills.programming.map((skill, index) => (
                <div key={index} className="skill-item">
                  <span className="skill-name">{skill}</span>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{width: `${85 + Math.random() * 10}%`}}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-category">
            <h3 className="skills-category-title">Technical Skills</h3>
            <div className="skills-list">
              {skills.technical.map((skill, index) => (
                <div key={index} className="skill-item">
                  <span className="skill-name">{skill}</span>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{width: `${80 + Math.random() * 15}%`}}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-category">
            <h3 className="skills-category-title">Core Subjects</h3>
            <div className="skills-tags">
              {skills.subjects.map((subject, index) => (
                <span key={index} className="subject-tag">{subject}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;