import React from 'react';
import './Footer.css';
import { FaCode, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const YEAR = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">

        <div className="footer-brand">
          <FaCode style={{ marginRight: '8px', color: '#2563eb', fontSize: '1.2em', verticalAlign: 'middle' }} />
          <span>Nicholas Santiago</span>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-socials">
          <a href="mailto:santiago.nicholas.a@gmail.com" aria-label="Email">
            <FaEnvelope />
          </a>
          <a href="https://www.linkedin.com/in/nicholas-santiago-28b405137/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="https://github.com/NiDaSanti" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
        </div>

      </div>
      <p className="footer-copy">
        &copy; {YEAR} Nicholas Santiago &mdash; Built with React
      </p>
    </footer>
  );
};

export default Footer;
