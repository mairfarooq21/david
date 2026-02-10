import React from 'react';
import './Profile.css';

const Profile = ({ text, achievements = [], competencies = [], interests = [] }) => {
  
  // Helper to generate a dynamic conic-gradient string based on array length
  const generateGradient = (items, colors) => {
    if (!items || items.length === 0) return 'transparent';
    const segmentSize = 100 / items.length;
    let gradientParts = [];
    
    items.forEach((_, i) => {
      const color = colors[i % colors.length];
      const start = i * segmentSize;
      const end = (i + 1) * segmentSize;
      gradientParts.push(`${color} ${start}% ${end}%`);
    });
    
    return `conic-gradient(${gradientParts.join(', ')})`;
  };

  /** * Brand Color Palette Strategy:
   * We use the two base colors and two lighter tints to provide enough
   * variety for the pie slices while remaining strictly on-brand.
   */
  const brandPalette = [
    '#1a1c2c', // Deep Navy
    '#c5a37d', // Bronze
    'rgba(42, 45, 69, 0.79)', // Lighter Navy tint
    '#c5a47dc0', // Lighter Bronze tint
    '#1a1c2c75',
    '#c5a57d73'
  ];

  return (
    <section className="exec-profile">
      <div className="profile-container">
        <div className="profile-grid">
          
          <div className="profile-main">
            <div className="editorial-header">
              <span className="section-number">01</span>
              <h2 className="section-label">Professional Summary</h2>
            </div>
            
            <div className="profile-bio">
              {text ? text.split('\n\n').map((para, i) => (
                <p key={i} className={i === 0 ? "first-para" : ""}>{para}</p>
              )) : <p>Loading profile...</p>}
            </div>
            
            <div className="competencies-section">
              <div className="dual-chart-container">
                
                {/* Chart 1: Professional */}
                <div className="chart-wrapper">
                  <h4 className="chart-title">Professional Expertise</h4>
                  <div className="donut-box">
                    <div 
                      className="donut-graphic" 
                      style={{ background: generateGradient(competencies, brandPalette) }}
                    >
                      <div className="donut-hole"></div>
                    </div>
                    <div className="donut-labels">
                      {competencies.map((skill, i) => (
                        <div key={i} className="mini-label">
                          <span className="dot" style={{backgroundColor: brandPalette[i % brandPalette.length]}}></span>
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Chart 2: Interests */}
                <div className="chart-wrapper">
                  <h4 className="chart-title">Core Interests</h4>
                  <div className="donut-box">
                    <div 
                      className="donut-graphic" 
                      style={{ background: generateGradient(interests, brandPalette) }}
                    >
                      <div className="donut-hole"></div>
                    </div>
                    <div className="donut-labels">
                      {interests.map((item, i) => (
                        <div key={i} className="mini-label">
                          <span className="dot" style={{backgroundColor: brandPalette[i % brandPalette.length]}}></span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div className="profile-sidebar">
            {achievements && achievements.length > 0 && (
              <div className="milestone-box">
                <h3 className="sidebar-label">Strategic Milestones</h3>
                <ul className="milestone-list">
                  {achievements.map((item, i) => (
                    <li key={i}>
                      <span className="m-number">{i + 1}</span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="sidebar-quote">
              <span className="quote-mark">“</span>
              <p>Success is built on shared failure and trust within engineering units.</p>
              <span className="quote-author">— Leadership Philosophy</span>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Profile;