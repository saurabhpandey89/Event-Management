import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';
import logoImg from '../assets/images/logo.webp';

const Header = ({ isDark, toggleTheme }) => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(o => !o);

  return (
    <header className={`header ${isDark ? 'dark' : 'light'}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <Link to="/" className="logo-link" aria-label="NI HO RH home">
              <img src={logoImg} alt="NI HO RH" className="site-logo" />
            </Link>
          </div>

          {/* Minimal right-side controls */}
          <div className="header-controls minimal">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title={isDark ? 'Light mode' : 'Dark mode'}
              aria-label="Toggle theme"
            >
              {isDark ? '☀' : '☾'}
            </button>

            <button
              className={`expand-link ${open ? 'open' : ''}`}
              onClick={toggleMenu}
              aria-expanded={open}
              aria-controls="mobile-nav"
              title={open ? 'Close menu' : 'Open menu'}
            >
              ↗
            </button>
          </div>
        </div>

        {/* Mobile nav that appears when arrow is clicked */}
        <nav id="mobile-nav" className={`nav-mobile ${open ? 'open' : ''}`} aria-hidden={!open}>
          <Link className="nav-link" to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link className="nav-link" to="/about" onClick={() => setOpen(false)}>About</Link>
          <a className="nav-link" href="/#portfolio" onClick={() => setOpen(false)}>Portfolio</a>
          <a className="nav-link" href="/#team" onClick={() => setOpen(false)}>Team</a>
          <a className="nav-link" href="/#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
