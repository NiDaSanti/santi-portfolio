import React, { useState } from 'react';
import projectsData from '../utils/projectsData';
import './Projects.css';
import { FaExternalLinkAlt, FaGithub, FaCode, FaCheckCircle, FaTools, FaProjectDiagram, FaGamepad } from 'react-icons/fa';
import useScrollAnimation from '../utils/useScrollAnimation';

const ProjectCard = ({ project }) => {
  const [imgError, setImgError] = useState(false);

  return (
  <div className="project-card">
    {imgError ? (
      <div className="project-image-fallback">
        <FaCode style={{ fontSize: '2.5rem', marginBottom: '0.5rem', opacity: 0.6 }} />
        <span>{project.title}</span>
      </div>
    ) : (
      <img
        src={project.image}
        alt={project.title}
        className="project-image"
        onError={() => setImgError(true)}
      />
    )}
    <h3>
      <FaCode style={{marginRight: '8px', verticalAlign: 'middle', color: '#2563eb'}} />
      {project.title}
    </h3>
    <p>{project.description}</p>
    <p><strong>Role:</strong> {project.role}</p>
    <p><strong>Technologies:</strong> {project.technologies.map((tech, idx) => (
      <span key={idx} className="tech-tag">
        <FaTools style={{marginRight: '4px', color: '#60a5fa', fontSize: '1em', verticalAlign: 'middle'}} />
        {tech}
      </span>
    ))}</p>
    <p><strong>Status:</strong> <FaCheckCircle style={{marginRight: '4px', color: '#38bdf8', verticalAlign: 'middle'}} /> {project.status}</p>
    <div className="project-links">
      {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link"><FaExternalLinkAlt style={{marginRight: '6px', verticalAlign: 'middle'}} />Live Site</a>}
      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link"><FaGithub style={{marginRight: '6px', verticalAlign: 'middle'}} />GitHub</a>}
    </div>
  </div>
  );
};

const Projects = () => {
  const [ref, isVisible] = useScrollAnimation();

  const professional = projectsData.filter(p => p.category === 'professional');
  const personal     = projectsData.filter(p => p.category === 'personal');

  return(
    <section className={`projects-section${isVisible ? ' in-view' : ''}`} ref={ref} id="projects">
      <h2>
        <FaProjectDiagram style={{marginRight: '10px', verticalAlign: 'middle', color: '#2563eb'}} />
        My Projects
      </h2>

      <div className="projects-container">
        {professional.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="projects-divider">
        <span>
          <FaGamepad style={{marginRight: '8px', verticalAlign: 'middle'}} />
          Other Projects
        </span>
      </div>

      <div className="projects-container projects-personal">
        {personal.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects