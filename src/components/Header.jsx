import { useState, useEffect } from 'react';
import './Header.css';
import { FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';
import useTheme from '../utils/useTheme';

const NAV = [
  { id: 'projects',   label: 'Work' },
  { id: 'about',      label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact',    label: 'Contact' },
];

const Header = () => {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [activeSection, setActive]   = useState('hero');
  const [theme, toggleTheme]         = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers = [];
    ['hero', ...NAV.map(n => n.id)].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <>
      <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
        <div className="section-inner header-inner">
          <a href="#hero" className="header-logo">Nicholas Santiago</a>

          <nav className="header-nav" aria-label="Site navigation">
            {NAV.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`header-link${activeSection === id ? ' header-link--active' : ''}`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="header-theme-btn"
              onClick={toggleTheme}
              aria-label="Toggle colour scheme"
            >
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>
            <button
              className="header-menu-btn"
              onClick={() => setMenuOpen(o => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`mobile-nav-link${activeSection === id ? ' mobile-nav-link--active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
};

export default Header;
