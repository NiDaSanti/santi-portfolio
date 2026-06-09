import React from 'react';
import './About.css';
import { FaUser, FaLaptopCode, FaChartLine, FaMedal } from 'react-icons/fa';
import useScrollAnimation from '../utils/useScrollAnimation';

const pillars = [
  {
    id: 'developer',
    icon: <FaLaptopCode />,
    label: 'Developer',
    pitch: 'Building clear, useful products people actually use.',
    accent: 'blue',
    skills: ['React.js', 'Node.js', 'JavaScript', 'Express.js', 'Python', 'REST APIs', 'MongoDB', 'SQL'],
  },
  {
    id: 'consultant',
    icon: <FaChartLine />,
    label: 'Solutions Consultant',
    pitch: 'Translating complex technology into clear customer decisions.',
    accent: 'gold',
    skills: ['Solar Sales', 'Consultative Selling', 'CRM & Pipelines', 'Client Relations', 'Process Optimization', 'Technical Products'],
  },
  {
    id: 'leader',
    icon: <FaMedal />,
    label: 'Leader',
    pitch: 'Disciplined execution and team ownership under pressure.',
    accent: 'crimson',
    skills: ['Team Leadership', 'Operations Management', 'Mentorship', 'Strategic Planning', 'Training & Development', 'Problem Solving'],
  },
];

const About = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className={`about-section${isVisible ? ' in-view' : ''}`} ref={ref} id="about">
      <div className="about-container">
        <h2>
          <FaUser style={{ marginRight: '10px', verticalAlign: 'middle', color: '#2563eb' }} />
          About Me
        </h2>

        <div className="about-bio">
          <p>
            I'm a full-stack developer and solutions-oriented builder focused on creating
            technology that improves how teams work and how customers make decisions. My
            background blends software development, consultative sales, and military leadership,
            giving me a practical, outcome-driven approach to problem-solving.
          </p>
          <p>
            I enjoy building clear, useful products at the intersection of user experience,
            business impact, and technical execution — and I'm currently focused on opportunities
            where I can contribute across product, engineering, and customer-facing collaboration.
          </p>
        </div>

        <div className="about-pillars">
          {pillars.map((p, i) => (
            <div
              key={p.id}
              className={`about-pillar about-pillar--${p.accent}`}
              style={{ transitionDelay: `${0.2 + i * 0.15}s` }}
            >
              <div className="pillar-icon">{p.icon}</div>
              <h3 className="pillar-label">{p.label}</h3>
              <p className="pillar-pitch">{p.pitch}</p>
              <div className="pillar-tags">
                {p.skills.map((s, idx) => (
                  <span key={idx} className="pillar-tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
