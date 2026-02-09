import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';
import ProfileImg2 from '../assets/logo.svg';

const Header = ({ title }) => {
  const navigate = useNavigate();

  return (
    <header className="exec-header">
      {/* Decorative background element inspired by the brochures */}
      <div className="header-accent-shape"></div>
      
      <div className="header-container">
        <div className="header-left-panel">
          <div className="image-frame">
            <img src={ProfileImg2} alt="David Woods" className="profile-img" />
            <div className="frame-decoration"></div>
          </div>
          <div className="brand-text">
            <h1 className="name">David Woods</h1>
            <div className="title-area">
              <span className="role-title">{title}</span>
              <button className="view-switcher" onClick={() => navigate('/')}>
                <span className="icon">⇄</span> Switch Perspective
              </button>
            </div>
          </div>
        </div>

        <div className="header-right-panel">
          <div className="contact-card">
            <h3 className="contact-label">Direct Contact</h3>
            <div className="contact-links">
              <a href="mailto:dave@solidhouse.com" className="contact-link">dave@solidhouse.com</a>
              <a href="tel:7809647661" className="contact-link">+1 780-964-7661</a>
              <a href="https://davewoods.dev" className="contact-link">davewoods.dev</a>
              <span className="location-tag">Edmonton, AB. Canada</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;