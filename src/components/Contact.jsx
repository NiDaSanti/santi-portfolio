import './Contact.css';

const EMAIL = 'santiago.nicholas.a@gmail.com';
const mailto = subject => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const Contact = () => (
  <section className="contact" id="contact">
    <div className="section-inner">
      <h2 className="section-heading">Get in touch</h2>

      <div className="contact-paths">
        <div className="contact-path">
          <h3>Hiring for a role</h3>
          <p>
            I’m open to software engineer, solutions engineer and
            customer-facing technical roles.
          </p>
          <div className="contact-actions">
            <a href={mailto('Role for Nicholas Santiago')} className="btn btn--primary">Email about a role</a>
            <a href="/santiago-resume-2026.pdf" download className="btn btn--secondary">Resume</a>
          </div>
        </div>

        <div className="contact-path">
          <h3>Need something built</h3>
          <p>
            Tell me what your business does and which part of the work is slow
            or falling through the cracks.
          </p>
          <div className="contact-actions">
            <a href={mailto('Project inquiry')} className="btn btn--primary">Email about a project</a>
            <a href="tel:+19199314345" className="btn btn--secondary">Call me</a>
          </div>
        </div>
      </div>

      <ul className="contact-links">
        <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        <li><a href="tel:+19199314345">(919) 931-4345</a></li>
        <li><a href="https://www.linkedin.com/in/nicholas-santiago-28b405137/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href="https://github.com/NiDaSanti" target="_blank" rel="noopener noreferrer">GitHub</a></li>
      </ul>
    </div>
  </section>
);

export default Contact;
