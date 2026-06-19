import './Hero.css';
import { FaArrowDown, FaFileDownload } from 'react-icons/fa';

const Hero = () => (
  <section className="hero" id="hero">
    <div className="hero-inner">
      <div className="hero-text">
        <p className="hero-eyebrow">Fullstack Developer · Marine Veteran · Los Angeles</p>
        <h1 className="hero-name">
          <span>Nicholas</span>
          <span>Santiago</span>
        </h1>
        <p className="hero-bio">
          I bring a decade of military leadership, a strong record in sales,
          and hands-on experience in software development. I build solutions
          that drive results.
        </p>
        <div className="hero-ctas">
          <a href="#projects" className="hero-cta hero-cta--primary">
            View Work <FaArrowDown style={{ marginLeft: '8px', fontSize: '0.85em' }} />
          </a>
          <a href="/santiago-resume-2026.pdf" download className="hero-cta hero-cta--secondary">
            <FaFileDownload style={{ marginRight: '8px', fontSize: '0.9em' }} />
            Resume
          </a>
        </div>
      </div>

      <div className="hero-photo-wrap">
        <img
          src={process.env.PUBLIC_URL + '/cover-photo.png'}
          alt="Nicholas Santiago"
          className="hero-photo"
        />
      </div>
    </div>

    <div className="hero-rule" />
  </section>
);

export default Hero;
