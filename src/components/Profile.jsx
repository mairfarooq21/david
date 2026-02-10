import React from 'react';
import './Profile.css';

const Profile = ({ text, achievements = [], competencies = [], interests = [] }) => {
  
  // New proportional calculation logic
  const generateProportionalGradient = (items, colors) => {
    if (!items || items.length === 0) return 'transparent';
    
    // Calculate total to determine ratios
    const totalValue = items.reduce((acc, item) => acc + (item.value || 0), 0);
    let cumulativeValue = 0;
    let gradientParts = [];
    
    items.forEach((item, i) => {
      const color = colors[i % colors.length];
      const startPercentage = (cumulativeValue / totalValue) * 100;
      cumulativeValue += (item.value || 0);
      const endPercentage = (cumulativeValue / totalValue) * 100;
      
      gradientParts.push(`${color} ${startPercentage.toFixed(2)}% ${endPercentage.toFixed(2)}%`);
    });
    
    return `conic-gradient(${gradientParts.join(', ')})`;
  };

  // Brand Palette using shades of #1a1c2c and #c5a37d
  const brandPalette = [
    '#1a1c2c', // Navy
    '#c5a37d', // Bronze
    '#2a2d45', // Light Navy
    '#d4ba9a', // Light Bronze
    '#3d415c', // Subtle Navy
    '#e5d1b8'  // Subtle Bronze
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
                      style={{ background: generateProportionalGradient(competencies, brandPalette) }}
                    >
                      <div className="donut-hole"></div>
                    </div>
                    <div className="donut-labels">
                      {competencies.map((skill, i) => (
                        <div key={i} className="mini-label">
                          <span className="dot" style={{backgroundColor: brandPalette[i % brandPalette.length]}}></span>
                          {skill.label}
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
                      style={{ background: generateProportionalGradient(interests, brandPalette) }}
                    >
                      <div className="donut-hole"></div>
                    </div>
                    <div className="donut-labels">
                      {interests.map((item, i) => (
                        <div key={i} className="mini-label">
                          <span className="dot" style={{backgroundColor: brandPalette[i % brandPalette.length]}}></span>
                          {item.label}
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