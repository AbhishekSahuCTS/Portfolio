import React, { useState, useRef, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen && menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  // Close menu on link click
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">AS</div>
      <div
        className="navbar-hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        ref={menuRef} // Attach ref to hamburger only
      >
        <span className={menuOpen ? 'open' : ''}></span>
        <span className={menuOpen ? 'open' : ''}></span>
        <span className={menuOpen ? 'open' : ''}></span>
      </div>
      <ul className={`navbar-links${menuOpen ? ' active' : ''}`}>
        <li><a href="#hero" onClick={handleLinkClick}>Home</a></li>
        <li><a href="#about" onClick={handleLinkClick}>About</a></li>
        <li><a href="#portfolio" onClick={handleLinkClick}>Portfolio</a></li>
        <li><a href="#services" onClick={handleLinkClick}>Services</a></li>
        <li><a href="#experience" onClick={handleLinkClick}>Experience</a></li>
        <li><a href="#hireme" onClick={handleLinkClick}>Hire Me</a></li>
      </ul>
      <a href="#contact" className="navbar-contact-btn" onClick={handleLinkClick}>Contact</a>
      {menuOpen && <div className="navbar-overlay" />}
    </nav>
  );
};

export default Navbar;
