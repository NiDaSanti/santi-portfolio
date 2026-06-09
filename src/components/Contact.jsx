import React from 'react';
import './Contact.css';
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone, FaPaperPlane } from 'react-icons/fa';
import useScrollAnimation from '../utils/useScrollAnimation';

const contacts = [
  {
    id: 'email',
    icon: <FaEnvelope />,
    label: 'Email',
    value: 'santiago.nicholas.a@gmail.com',
    href: 'mailto:santiago.nicholas.a@gmail.com',
    accent: 'blue',
  },
  {
    id: 'phone',
    icon: <FaPhone />,
    label: 'Phone',
    value: '(919) 931-4345',
    href: 'tel:+19199314345',
    accent: 'navy',
  },
  {
    id: 'linkedin',
    icon: <FaLinkedin />,
    label: 'LinkedIn',
    value: 'nicholas-santiago',
    href: 'https://www.linkedin.com/in/nicholas-santiago-28b405137/',
    accent: 'linkedin',
    external: true,
  },
  {
    id: 'github',
    icon: <FaGithub />,
    label: 'GitHub',
    value: 'NiDaSanti',
    href: 'https://github.com/NiDaSanti',
    accent: 'dark',
    external: true,
  },
];

const Contact = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      className={`contact-section${isVisible ? ' in-view' : ''}`}
      ref={ref}
      id="contact"
      aria-labelledby="contact-heading"
    >
      <h2 id="contact-heading">
        <FaEnvelope style={{ marginRight: '10px', verticalAlign: 'middle', color: '#2563eb' }} />
        Contact
      </h2>

      <div className="contact-layout">
        {/* ── Left intro panel ── */}
        <div className="contact-left">
          <div className="contact-left-icon">
            <FaPaperPlane />
          </div>
          <h3 className="contact-left-heading">Let's connect</h3>
          <p className="contact-left-text">
            Whether it's an opportunity, a collaboration, or just a conversation — I'm easy to reach.
          </p>
          <div className="contact-cta-badge">
            Open to Software Engineer, Solutions Engineer, and customer-facing technical roles.
          </div>
        </div>

        {/* ── Right contact cards ── */}
        <div className="contact-cards" role="list">
          {contacts.map((c, i) => (
            <a
              key={c.id}
              href={c.href}
              className={`contact-card contact-card--${c.accent}`}
              style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
              aria-label={`${c.label}: ${c.value}`}
              role="listitem"
              {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <div className="contact-card-icon">{c.icon}</div>
              <div className="contact-card-meta">
                <span className="contact-card-label">{c.label}</span>
                <span className="contact-card-value">{c.value}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
