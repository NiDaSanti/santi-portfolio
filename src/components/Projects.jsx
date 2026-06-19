import { useState } from 'react';
import projectsData from '../utils/projectsData';
import './Projects.css';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import useScrollAnimation from '../utils/useScrollAnimation';

const Projects = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [imgErrors, setImgErrors] = useState({});

  return (
    <section
      className={`projects animate-section${isVisible ? ' in-view' : ''}`}
      ref={ref}
      id="projects"
    >
      <div className="section-inner">
        <p className="section-label">03 / Projects</p>

        <div className="proj-list">
          {projectsData.map((project, i) => (
            <article
              key={project.id}
              className={`proj-card${i % 2 === 1 ? ' proj-card--flip' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="proj-img-wrap">
                {imgErrors[project.id] ? (
                  <div className="proj-img-fallback">
                    <span>{project.title}</span>
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="proj-img"
                    onError={() => setImgErrors(prev => ({ ...prev, [project.id]: true }))}
                  />
                )}
              </div>

              <div className="proj-content">
                <div className="proj-meta">
                  <span className="proj-category">{project.category}</span>
                  <span className="proj-status">{project.status}</span>
                </div>
                <h3 className="proj-title">{project.title}</h3>
                <p className="proj-desc">{project.description}</p>
                <div className="proj-tags">
                  {project.technologies.map(t => (
                    <span key={t} className="proj-tag">{t}</span>
                  ))}
                </div>
                <div className="proj-links">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-link proj-link--primary"
                    >
                      Live Site <FaExternalLinkAlt style={{ marginLeft: '6px', fontSize: '0.75em' }} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-link proj-link--secondary"
                    >
                      <FaGithub style={{ marginRight: '6px' }} /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
