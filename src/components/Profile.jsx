import React from 'react';
import './Profile.css';

const Profile = ({ text, achievements = [], competencies = [] }) => {
  return (
    <section className="exec-profile">
      <div className="profile-container">
        <div className="profile-grid">
          
          {/* Main Content: Narrative & Graph */}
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
            
            {/* Strategic Expertise Matrix Graph */}
            {competencies && competencies.length > 0 && (
              <div className="competencies-section">
                <div className="competency-header">
                  <h3 className="sub-label">Strategic Expertise Matrix</h3>
                </div>
                
                <div className="expertise-graph-container">
                  {/* Decorative Blueprint Grid Lines */}
                  <div className="matrix-bg-lines">
                    <span></span><span></span><span></span><span></span><span></span>
                  </div>

                  <div className="skills-graph-grid">
                    {competencies.map((skill, i) => (
                      <div key={i} className="graph-item">
                        <div className="graph-node">
                          <div className="node-circle">
                            <span className="node-index">{i + 1}</span>
                          </div>
                          <div className="node-line"></div>
                        </div>
                        <div className="graph-content">
                          <span className="graph-text">{skill}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar: Milestones & Quotes */}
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