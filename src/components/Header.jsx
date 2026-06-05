import React, { useState, useEffect } from 'react';
import './Header.css';
import { FaTimes, FaBars, FaCode, FaSun, FaMoon } from 'react-icons/fa';
import useTheme from '../utils/useTheme';

const NAV_SECTIONS = ['hero', 'about', 'experience', 'projects', 'contact'];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    const observers = [];

    NAV_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const navLink = (id, label, icon = null) => (
    <a href={`#${id}`} className={activeSection === id ? 'active' : ''}>
      {icon}{label}
    </a>
  );

  const mobileNavLink = (id, label, icon = null) => (
    <a href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>
      {icon}{label}
    </a>
  );

  return(
    <>
      <header id="header" className="header">
        <div className="header-logo">
          <FaCode style={{marginRight: '8px', color: '#2563eb', fontSize: '1.5em', verticalAlign: 'middle'}} />
          Nicholas Santiago
        </div>
        <nav className="header-nav">
          {navLink('hero', 'Home')}
          {navLink('about', 'About')}
          {navLink('experience', 'Experience')}
          {navLink('projects', 'Projects')}
          {navLink('contact', 'Contact', <FaSun style={{marginRight: '4px', color: '#ffd600', fontSize: '1em', verticalAlign: 'middle'}} />)}
        </nav>
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        {menuOpen && (
          <div className="mobile-nav">
            {mobileNavLink('hero', 'Home')}
            {mobileNavLink('about', 'About')}
            {mobileNavLink('experience', 'Experience')}
            {mobileNavLink('projects', 'Projects')}
            {mobileNavLink('contact', 'Contact', <FaSun style={{marginRight: '4px', color: '#ffd600', fontSize: '1em', verticalAlign: 'middle'}} />)}
          </div>
        )}
      </header>
    </>
  )
}

export default Header;