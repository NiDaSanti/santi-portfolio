import React, { useState } from 'react';
import './Experience.css';
import { FaMapMarkerAlt, FaStar, FaBriefcase, FaMedal, FaLaptopCode, FaChartLine } from 'react-icons/fa';
import useScrollAnimation from '../utils/useScrollAnimation';

const jobs = [
  {
    id: 'sunrun',
    company: 'Sunrun',
    logo: '/logos/sunrun.png',
    role: 'Sales Consultant',
    dates: '2025 – Present',
    location: 'Los Angeles, CA',
    type: 'sales',
    bullets: [
      { icon: <FaStar />,      text: 'Established 35+ customer accounts with 73% conversion rate, delivering consultations on solar energy solutions and energy efficiency' },
      { icon: <FaLaptopCode />, text: 'Developed custom web applications to optimize sales prospecting and workflow management, improving team productivity' },
      { icon: <FaMedal />,      text: 'Secured 12+ solar installations, leveraging technical expertise to explain complex solar technology and financial products' },
      { icon: <FaChartLine />,  text: 'Built strong client relationships through consultative sales approach, focusing on long-term customer satisfaction' },
    ],
  },
  {
    id: 'google',
    company: 'Google (via Adecco)',
    logo: '/logos/google.png',
    role: 'Web Developer — Ads Quality Admin',
    dates: '2021 – 2022',
    location: 'Los Angeles, CA',
    type: 'tech',
    bullets: [
      { icon: <FaStar />,      text: 'Enhanced advertising quality through data analysis and reporting' },
      { icon: <FaLaptopCode />, text: 'Implemented automated language locale validation system using Google Apps Script' },
      { icon: <FaChartLine />,  text: 'Improved productivity and data accuracy for advertising operations' },
    ],
  },
  {
    id: 'ctd',
    company: 'Code The Dream',
    logo: '/logos/code-the-dream.png',
    role: 'Front-End Developer Intern',
    dates: '2019 – 2021',
    location: 'Durham, NC',
    type: 'tech',
    bullets: [
      { icon: <FaLaptopCode />, text: 'Designed wireframes and landing pages to enhance user interface' },
      { icon: <FaLaptopCode />, text: 'Developed internal web application for personnel and project management using React.js and Airtable' },
      { icon: <FaLaptopCode />, text: 'Delivered mobile app used by client organization for daily operations' },
    ],
  },
  {
    id: 'usmc',
    company: 'United States Marine Corps',
    logo: '/logos/usmc.png',
    role: 'Recruiter · Supply Manager · Operations Manager',
    dates: '2007 – 2016',
    location: '',
    type: 'military',
    bullets: [
      { icon: <FaMedal />, text: 'Mentored new and potential employees, represented USMC in community outreach' },
      { icon: <FaMedal />, text: 'Managed supply and operations, maintained unit readiness and accountability' },
      { icon: <FaMedal />, text: 'Led training and planning for company of 120+ Marines' },
      { icon: <FaMedal />, text: 'Managed professional growth, counseling, and evaluation of personnel' },
    ],
  },
];

const Experience = () => {
  const [activeId, setActiveId] = useState('sunrun');
  const [ref, isVisible] = useScrollAnimation();

  const active = jobs.find(j => j.id === activeId);

  return (
    <section className={`experience-section${isVisible ? ' in-view' : ''}`} ref={ref} id="experience">
      <div className="experience-container">

        <h2>
          <FaBriefcase style={{ marginRight: '10px', verticalAlign: 'middle', color: '#2563eb' }} />
          Experience
        </h2>

        <div className="exp-layout">

          {/* ── Left Rail ── */}
          <nav className="exp-rail" aria-label="Experience navigation">
            {jobs.map(job => (
              <button
                key={job.id}
                className={`exp-rail-item exp-rail-item--${job.type}${activeId === job.id ? ' active' : ''}`}
                onClick={() => setActiveId(job.id)}
                aria-pressed={activeId === job.id}
              >
                <img src={job.logo} alt={job.company} className="exp-rail-logo" />
                <div className="exp-rail-meta">
                  <span className="exp-rail-company">{job.company}</span>
                  <span className="exp-rail-dates">{job.dates}</span>
                </div>
              </button>
            ))}
          </nav>

          {/* ── Content Panel ── */}
          <div className={`exp-panel exp-panel--${active.type}`} key={active.id}>
            <div className="exp-panel-header">
              <img src={active.logo} alt={active.company} className="exp-panel-logo" />
              <div>
                <h3 className="exp-panel-company">{active.company}</h3>
                <p className="exp-panel-role">{active.role}</p>
                <p className="exp-panel-dates">
                  {active.location && (
                    <><FaMapMarkerAlt style={{ marginRight: '5px', verticalAlign: 'middle' }} />{active.location} &nbsp;·&nbsp; </>
                  )}
                  {active.dates}
                </p>
              </div>
            </div>
            <ul className="exp-panel-bullets">
              {active.bullets.map((b, i) => (
                <li key={i}>
                  <span className="exp-bullet-icon">{b.icon}</span>
                  {b.text}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;