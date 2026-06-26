import React from 'react';
import '../styles/Footer.css';

const Footer = ({ isDark }) => {
  return (
    <footer className={`footer ${isDark ? 'dark' : 'light'}`}>
      <div className="container footer-inner">
        <div className="footer-left">
          <h4 className="brand">LUMINA LIVE!</h4>
          <p className="address">Triple One Somerset,<br />111 Somerset Road #03-09<br />Singapore 238164</p>

          <h5>TELEPHONE</h5>
          <a href="tel:+6562727528" className="footer-link">+65 6272 7528</a>

          <h5>FIND US</h5>
          <div className="social-icons">
            <a href="https://www.facebook.com/luminalive/" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/luminalive/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
            <a href="https://sg.linkedin.com/company/luminalive" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></a>
          </div>

          <h5>EMAIL</h5>
          <a href="mailto:enquiries@lumina.com.sg" className="footer-link">enquiries@lumina.com.sg</a>
        </div>

        <div className="footer-right">
          <a href="#contact" className="contact-cta">CONTACT US <span>→</span></a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; 2026 LUMINA LIVE!</p>
      </div>
    </footer>
  );
};

export default Footer;
