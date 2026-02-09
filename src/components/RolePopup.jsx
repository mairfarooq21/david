import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RolePopup.css';

const RolePopup = () => {
  const navigate = useNavigate();

  const roles = [
    { title: "Senior Software Developer", path: "/developer", desc: "Focus on technical execution & clean code." },
    { title: "Enterprise & Solution Architect", path: "/architect", desc: "Strategic systems design & scalability." },
    { title: "VP / Team Builder", path: "/teambuilder", desc: "Leadership, mentorship & engineering culture." }
  ];

  return (
    <div className="role-overlay">
      <div className="role-container">
        <header className="role-header">
          <span className="role-pretitle">Welcome to the Portfolio of</span>
          <h1 className="role-main-name">David Woods</h1>
          <div className="role-divider"></div>
          <p className="role-question">Select a lens to view my professional experience:</p>
        </header>

        <div className="role-options">
          {roles.map((role, index) => (
            <button 
              key={index} 
              className="role-card" 
              onClick={() => navigate(role.path)}
            >
              <span className="role-index">0{index + 1}</span>
              <div className="role-content">
                <h3>{role.title}</h3>
                <p>{role.desc}</p>
              </div>
              <span className="role-arrow">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RolePopup;