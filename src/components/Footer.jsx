import React from 'react';
import './Footer.css';

const YEAR = new Date().getFullYear();

const Footer = () => (
  <footer className="footer-bar">
    <span>&copy; {YEAR} Nicholas Santiago</span>
  </footer>
);

export default Footer;
