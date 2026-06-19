import './Experience.css';
import useScrollAnimation from '../utils/useScrollAnimation';

const jobs = [
  {
    id: 'sunrun',
    company: 'Sunrun',
    role: 'Sales Consultant',
    dates: '2025 – Present',
    location: 'Los Angeles, CA',
    bullets: [
      'Established 35+ customer accounts with 73% conversion rate, delivering consultations on solar energy solutions',
      'Developed custom web applications to optimize sales prospecting and workflow management',
      'Secured 12+ solar installations, leveraging technical expertise to explain complex solar and financial products',
      'Built strong client relationships through a consultative approach focused on long-term satisfaction',
    ],
  },
  {
    id: 'google',
    company: 'Google (via Adecco)',
    role: 'Web Developer — Ads Quality Admin',
    dates: '2021 – 2022',
    location: 'Los Angeles, CA',
    bullets: [
      'Enhanced advertising quality through data analysis and reporting',
      'Implemented automated language locale validation system using Google Apps Script',
      'Improved productivity and data accuracy for advertising operations',
    ],
  },
  {
    id: 'ctd',
    company: 'Code The Dream',
    role: 'Front-End Developer Intern',
    dates: '2019 – 2021',
    location: 'Durham, NC',
    bullets: [
      'Designed wireframes and landing pages to enhance user interface quality',
      'Developed internal web application for personnel and project management using React.js and Airtable',
      'Delivered mobile app used by client organisation for daily operations',
    ],
  },
  {
    id: 'usmc',
    company: 'United States Marine Corps',
    role: 'Recruiter · Supply Manager · Operations Manager',
    dates: '2007 – 2016',
    location: '',
    bullets: [
      'Led training and planning for a company of 120+ Marines',
      'Managed supply and operations, maintaining unit readiness and full accountability',
      'Managed professional growth, counselling, and evaluation of personnel',
      'Mentored new and potential employees; represented USMC in community outreach',
    ],
  },
];

const Experience = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      className={`experience animate-section${isVisible ? ' in-view' : ''}`}
      ref={ref}
      id="experience"
    >
      <div className="section-inner">
        <p className="section-label">02 / Experience</p>

        <div className="exp-list">
          {jobs.map((job, i) => (
            <div key={job.id} className="exp-item" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="exp-meta">
                <span className="exp-dates">{job.dates}</span>
                {job.location && <span className="exp-location">{job.location}</span>}
              </div>
              <div className="exp-body">
                <div className="exp-header">
                  <h3 className="exp-company">{job.company}</h3>
                  <p className="exp-role">{job.role}</p>
                </div>
                <ul className="exp-bullets">
                  {job.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
