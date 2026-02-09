import React, { useState } from 'react';
import './Experience.css';

const Experience = ({ history = [], showProjects = false }) => {
  // Track the unique ID of the open project (e.g., "job-0-project-1")
  const [activeId, setActiveId] = useState(null);

  const toggleProject = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="exec-experience">
      <div className="experience-container">
        <div className="editorial-header">
          <span className="section-number">02</span>
          <h2 className="section-label">Professional Experience</h2>
        </div>

        <div className="experience-timeline">
          {history.map((job, jobIdx) => (
            <div key={jobIdx} className="experience-block">
              {/* Left Column: Branding */}
              <div className="job-brand-panel">
                <span className="job-year-tag">{job.year}</span>
                <h3 className="job-company-title">{job.company}</h3>
                <div className="accent-bar"></div>
              </div>

              {/* Right Column: Narrative */}
              <div className="job-content-panel">
                <h4 className="job-role-heading">{job.role}</h4>
                <div className="job-narrative">
                  <p>{job.description}</p>
                </div>

                {/* Impact Results Section */}
                {job.keyAchievements && job.keyAchievements.length > 0 && (
                  <div className="impact-box">
                    <h5 className="impact-label">Selected Impact & Results</h5>
                    <ul className="impact-grid">
                      {job.keyAchievements.map((item, i) => (
                        <li key={i} className="impact-item">
                          <span className="impact-marker"></span>
                          <p>{item}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Projects Accordion Section */}
                {showProjects && job.projects && job.projects.length > 0 && (
                  <div className="projects-addendum">
                    <h5 className="projects-title-label">Projects</h5>
                    <div className="projects-accordion-list">
                      {job.projects.map((proj, pIdx) => {
                        const uniqueId = `job-${jobIdx}-proj-${pIdx}`;
                        const isOpen = activeId === uniqueId;

                        return (
                          <div 
                            key={pIdx} 
                            className={`project-accordion-item ${isOpen ? 'active' : ''}`}
                          >
                            <div 
                              className="project-header" 
                              onClick={() => toggleProject(uniqueId)}
                            >
                              <span className="project-name">{proj.title}</span>
                              <span className={`chevron ${isOpen ? 'up' : 'down'}`}></span>
                            </div>
                            <div className="project-body">
                              <p>{proj.detail}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;