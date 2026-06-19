import './About.css';
import useScrollAnimation from '../utils/useScrollAnimation';

const pillars = [
  {
    id: 'dev',
    label: 'Developer',
    skills: ['React.js', 'Node.js', 'JavaScript', 'Express.js', 'Python', 'REST APIs', 'MongoDB', 'SQL'],
  },
  {
    id: 'sales',
    label: 'Solutions Consultant',
    skills: ['Solar Sales', 'Consultative Selling', 'CRM & Pipelines', 'Client Relations', 'Process Optimization'],
  },
  {
    id: 'leader',
    label: 'Leader',
    skills: ['Team Leadership', 'Operations Management', 'Mentorship', 'Strategic Planning', 'Training & Development'],
  },
];

const About = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      className={`about animate-section${isVisible ? ' in-view' : ''}`}
      ref={ref}
      id="about"
    >
      <div className="section-inner">
        <p className="section-label">01 / About</p>

        <div className="about-layout">
          <div className="about-bio">
            <h2 className="about-heading">
              Building clear, useful products people actually use.
            </h2>
            <p>
              I'm a full-stack developer and solutions-oriented builder focused
              on creating technology that improves how teams work and how
              customers make decisions. My background blends software
              development, consultative sales, and military leadership — giving
              me a practical, outcome-driven approach to problem-solving.
            </p>
            <p>
              I enjoy building at the intersection of user experience, business
              impact, and technical execution. Currently focused on
              opportunities where I can contribute across product, engineering,
              and customer-facing collaboration.
            </p>
          </div>

          <div className="about-pillars">
            {pillars.map(p => (
              <div key={p.id} className="about-pillar">
                <h3 className="about-pillar-label">{p.label}</h3>
                <div className="about-pillar-tags">
                  {p.skills.map(s => (
                    <span key={s} className="about-tag">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
