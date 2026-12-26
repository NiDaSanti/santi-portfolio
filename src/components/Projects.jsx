import { useState } from 'react';
import { featuredProjects, moreProjects } from '../utils/projectsData';
import { visible } from '../utils/drafts';
import './Projects.css';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'professional', label: 'For work' },
  { id: 'personal', label: 'Personal' },
];

const CATEGORY_LABELS = {
  client: 'Client work',
  internal: 'Internal tool',
};

const STORY = [
  { key: 'before', label: 'Problem' },
  { key: 'built', label: 'What I built' },
  { key: 'decision', label: 'Key decision' },
  { key: 'after', label: 'Result' },
];

const ProjectMeta = ({ project }) => {
  const parts = [CATEGORY_LABELS[project.category], project.year].filter(Boolean);
  return (
    <>
      {parts.length > 0 && <p className="proj-meta">{parts.join(', ')}</p>}
      {project.builtThrough && <p className="proj-meta">Built through {project.builtThrough}</p>}
    </>
  );
};

const DraftBadge = ({ project }) => (
  project.draft && <p className="draft-badge">Draft: hidden on the live site</p>
);

const TechList = ({ items }) => (
  items.length > 0 && <p className="proj-tech">{items.join(', ')}</p>
);

const FeaturedProject = ({ project }) => (
  <article className="feature">
    <div className="feature-head">
      <h3 className="feature-title">{project.title}</h3>
      <ProjectMeta project={project} />
      <DraftBadge project={project} />
      {project.summary && <p className="feature-summary">{project.summary}</p>}
      <TechList items={project.technologies} />
      {project.link && (
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link">
          Visit {project.title}
        </a>
      )}
    </div>

    <div className="feature-body">
      {project.screenshots.length > 0 && (
        <div className="feature-shots">
          {project.screenshots.map(shot => (
            <img key={shot.src} src={shot.src} alt={shot.alt} loading="lazy" />
          ))}
        </div>
      )}
      <dl className="feature-story">
        {STORY.filter(({ key }) => project[key]).map(({ key, label }) => (
          <div key={key}>
            <dt>{label}</dt>
            <dd>{project[key]}</dd>
          </div>
        ))}
      </dl>
    </div>
  </article>
);

const ProjectCard = ({ project }) => {
  const content = (
    <>
      {project.image && <img src={project.image} alt="" className="proj-img" loading="lazy" />}
      <h3 className="proj-title">{project.title}</h3>
      <ProjectMeta project={project} />
      <DraftBadge project={project} />
      <p className="proj-desc">{project.description}</p>
      {project.result && <p className="proj-result">{project.result}</p>}
      <TechList items={project.technologies} />
    </>
  );

  return project.link ? (
    <a href={project.link} target="_blank" rel="noopener noreferrer" className="proj-card">
      {content}
    </a>
  ) : (
    <div className="proj-card">{content}</div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const featured = visible(featuredProjects);
  const shown = visible(moreProjects).filter(p => (
    filter === 'all' || (filter === 'personal') === (p.category === 'personal')
  ));

  return (
    <section className="section" id="projects">
      <div className="section-inner">
        {featured.length > 0 && (
          <div className="featured">
            <h2 className="section-heading">Featured projects</h2>
            {featured.map(p => <FeaturedProject key={p.id} project={p} />)}
          </div>
        )}

        <div className="more-head">
          <h2 className="section-heading">{featured.length > 0 ? 'More projects' : 'Projects'}</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {FILTERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className="filter"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <ul className="proj-grid">
          {shown.map(project => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
