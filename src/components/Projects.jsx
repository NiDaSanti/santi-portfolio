import React, { useState } from 'react';
import projectsData from '../utils/projectsData';
import './Projects.css';
import { FaExternalLinkAlt, FaGithub, FaCode, FaCheckCircle, FaTools, FaProjectDiagram, FaGamepad } from 'react-icons/fa';
import useScrollAnimation from '../utils/useScrollAnimation';

const Projects = () => {
  const [activeId, setActiveId]         = useState(projectsData[0].id);
  const [railImgErr, setRailImgErr]     = useState({});
  const [panelImgErr, setPanelImgErr]   = useState(false);
  const [ref, isVisible]                = useScrollAnimation();

  const active       = projectsData.find(p => p.id === activeId);
  const professional = projectsData.filter(p => p.category === 'professional');
  const personal     = projectsData.filter(p => p.category === 'personal');

  const handleSelect = (id) => {
    setActiveId(id);
    setPanelImgErr(false);
  };

  const RailItem = ({ project }) => (
    <button
      className={`proj-rail-item proj-rail-item--${project.category}${activeId === project.id ? ' active' : ''}`}
      onClick={() => handleSelect(project.id)}
    >
      {railImgErr[project.id] ? (
        <div className="proj-rail-thumb-fallback">
          {project.category === 'personal' ? <FaGamepad /> : <FaCode />}
        </div>
      ) : (
        <img
          src={project.image}
          alt={project.title}
          className="proj-rail-thumb"
          onError={() => setRailImgErr(prev => ({ ...prev, [project.id]: true }))}
        />
      )}
      <span className="proj-rail-title">{project.title}</span>
    </button>
  );

  return (
    <section className={`projects-section${isVisible ? ' in-view' : ''}`} ref={ref} id="projects">
      <h2>
        <FaProjectDiagram style={{ marginRight: '10px', verticalAlign: 'middle', color: '#2563eb' }} />
        My Projects
      </h2>

      <div className="proj-layout">
        {/* ── Left Rail ── */}
        <nav className="proj-rail">
          <div className="proj-rail-group">
            <span className="proj-rail-label">Professional</span>
            {professional.map(p => <RailItem key={p.id} project={p} />)}
          </div>
          <div className="proj-rail-group">
            <span className="proj-rail-label">
              <FaGamepad style={{ marginRight: '5px', verticalAlign: 'middle' }} />
              Other
            </span>
            {personal.map(p => <RailItem key={p.id} project={p} />)}
          </div>
        </nav>

        {/* ── Right Panel ── */}
        <div className={`proj-panel proj-panel--${active.category}`} key={active.id}>
          {panelImgErr ? (
            <div className="proj-panel-img-fallback">
              {active.category === 'personal' ? <FaGamepad /> : <FaCode />}
              <span>{active.title}</span>
            </div>
          ) : (
            <img
              src={active.image}
              alt={active.title}
              className="proj-panel-img"
              onError={() => setPanelImgErr(true)}
            />
          )}

          <div className="proj-panel-body">
            <div className="proj-panel-header">
              <h3 className="proj-panel-title">{active.title}</h3>
              <span className={`proj-status-badge proj-status-badge--${active.status}`}>
                <FaCheckCircle style={{ marginRight: '4px' }} />
                {active.status}
              </span>
            </div>

            <p className="proj-panel-role">
              <FaCode style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              {active.role}
            </p>

            <p className="proj-panel-description">{active.description}</p>

            <div className="proj-tech-row">
              {active.technologies.map((tech, i) => (
                <span key={i} className="proj-tech-tag">
                  <FaTools style={{ marginRight: '4px', fontSize: '0.75em' }} />
                  {tech}
                </span>
              ))}
            </div>

            <div className="proj-panel-links">
              {active.link && (
                <a href={active.link} target="_blank" rel="noopener noreferrer" className="proj-link proj-link--primary">
                  <FaExternalLinkAlt style={{ marginRight: '6px' }} />
                  Live Site
                </a>
              )}
              {active.githubUrl && (
                <a href={active.githubUrl} target="_blank" rel="noopener noreferrer" className="proj-link proj-link--secondary">
                  <FaGithub style={{ marginRight: '6px' }} />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;