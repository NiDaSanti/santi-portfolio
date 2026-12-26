import './Hero.css';

const Hero = () => (
  <section className="hero" id="hero">
    <div className="section-inner hero-inner">
      <div className="hero-text">
        <p className="hero-intro">Marine Corps veteran in Los Angeles</p>
        <h1 className="hero-headline">
          Full-stack developer building tools for construction companies and
          small businesses.
        </h1>
        <p className="hero-bio">
          I’ve also worked in sales and operations, so I understand the people
          who use what I build.
        </p>
        <div className="hero-ctas">
          <a href="#projects" className="btn btn--primary">View Work</a>
          <a href="/santiago-resume-2026.pdf" download className="btn btn--secondary">Resume</a>
        </div>
      </div>
      <img
        src="/cover-photo.jpg"
        alt="Nicholas Santiago"
        className="hero-photo"
        width="949"
        height="1000"
      />
    </div>
  </section>
);

export default Hero;
