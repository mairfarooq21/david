import React from 'react';
import './Footer.css';
import ProfileImg1 from '../assets/logo2.svg';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="exec-footer">
      <div className="footer-container">
        <div className="footer-grid">
          
          {/* Column 1: Branding */}
          <div className="footer-brand">
            <img src={ProfileImg1} alt="David Woods" className="profile-img" />
          </div>

          {/* Column 2: Navigation/Contact */}
          {/* <div className="footer-contact">
            <span className="footer-label">Connect</span>
            <div className="contact-links">
              <a href="mailto:contact@example.com">Email</a>
              <a href="https://linkedin.com">LinkedIn</a>
              <a href="https://github.com">GitHub</a>
            </div>
          </div> */}

        </div>

        <div className="footer-bottom">
          <div className="footer-line"></div>
          <div className="footer-meta">
            <span>&copy; {new Date().getFullYear()} David Woods</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;