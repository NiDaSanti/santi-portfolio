import './Contact.css';
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from 'react-icons/fa';
import useScrollAnimation from '../utils/useScrollAnimation';

const contacts = [
  {
    id: 'email',
    icon: <FaEnvelope />,
    label: 'Email',
    value: 'santiago.nicholas.a@gmail.com',
    href: 'mailto:santiago.nicholas.a@gmail.com',
  },
  {
    id: 'phone',
    icon: <FaPhone />,
    label: 'Phone',
    value: '(919) 931-4345',
    href: 'tel:+19199314345',
  },
  {
    id: 'linkedin',
    icon: <FaLinkedin />,
    label: 'LinkedIn',
    value: '/in/nicholas-santiago',
    href: 'https://www.linkedin.com/in/nicholas-santiago-28b405137/',
    external: true,
  },
  {
    id: 'github',
    icon: <FaGithub />,
    label: 'GitHub',
    value: 'NiDaSanti',
    href: 'https://github.com/NiDaSanti',
    external: true,
  },
];

const Contact = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      className={`contact animate-section${isVisible ? ' in-view' : ''}`}
      ref={ref}
      id="contact"
    >
      <div className="section-inner">
        <p className="section-label">04 / Contact</p>

        <div className="contact-layout">
          <div className="contact-statement">
            <h2 className="contact-heading">
              Let's build<br />something.
            </h2>
            <p className="contact-sub">
              Open to Software Engineer, Solutions Engineer,
              and customer-facing technical roles.
            </p>
          </div>

          <div className="contact-links">
            {contacts.map((c, i) => (
              <a
                key={c.id}
                href={c.href}
                className="contact-item"
                style={{ transitionDelay: `${i * 0.07}s` }}
                aria-label={`${c.label}: ${c.value}`}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="contact-item-icon">{c.icon}</span>
                <span className="contact-item-meta">
                  <span className="contact-item-label">{c.label}</span>
                  <span className="contact-item-value">{c.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
