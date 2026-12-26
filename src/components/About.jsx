import './About.css';

const strengths = [
  {
    id: 'dev',
    title: 'Developer',
    text: 'I build web and mobile apps from the database to the screen, and I keep maintaining them once people depend on them.',
    skills: 'JavaScript, React, React Native, Node.js, Express, Python, MongoDB, SQL, REST APIs, htmx, Google Apps Script, WordPress, CRM/API integration',
  },
  {
    id: 'sales',
    title: 'Sales',
    text: 'I’ve sold solar face to face. That taught me to listen first, explain technical things plainly, and notice what slows a customer down.',
    skills: 'Construction sales, consultative selling, pipeline management, Salesforce, HubSpot',
  },
  {
    id: 'leader',
    title: 'Marine Corps leadership',
    text: 'I ran training, supply and recruiting in the Marine Corps, including planning for a company of 120+ Marines.',
    skills: 'Operations, logistics, training, mentoring',
  },
];

const About = () => (
  <section className="section" id="about">
    <div className="section-inner about-layout">
      <h2 className="section-heading">I’ve done the jobs my software is for.</h2>
      <div className="about-list">
        {strengths.map(s => (
          <div key={s.id} className="about-item">
            <h3>{s.title}</h3>
            <div>
              <p>{s.text}</p>
              <p className="about-skills">{s.skills}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
