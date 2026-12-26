import './Experience.css';
import experienceData from '../utils/experienceData';
import { visible } from '../utils/drafts';

const Experience = () => (
  <section className="section" id="experience">
    <div className="section-inner">
      <h2 className="section-heading">Experience</h2>
      <div className="exp-list">
        {visible(experienceData).map(job => (
          <article key={job.id} className="exp-item">
            <div className="exp-meta">
              <p>{job.dates}</p>
              {job.location && <p>{job.location}</p>}
            </div>
            <div>
              <h3 className="exp-company">{job.company}</h3>
              <p className="exp-role">{job.role}</p>
              {job.draft && <p className="draft-badge">Draft: hidden on the live site</p>}
              <ul className="exp-bullets">
                {job.bullets.map(b => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
