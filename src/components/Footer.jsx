import './Footer.css';

const YEAR = new Date().getFullYear();

const Footer = () => (
  <footer className="footer">
    <div className="section-inner footer-inner">
      <span className="footer-name">Nicholas Santiago</span>
      <span className="footer-copy">&copy; {YEAR}</span>
    </div>
  </footer>
);

export default Footer;
