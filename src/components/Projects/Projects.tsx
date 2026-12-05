import React, { useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS_CONTENT, ProjectItem } from '../../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import './Projects.css';


interface ProjectsProps {
  reducedMotion: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = (project: ProjectItem, e: React.MouseEvent<HTMLButtonElement>) => {
    triggerBtnRef.current = e.currentTarget;
    setSelectedProject(project);
  };

  const handleClose = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      triggerBtnRef.current?.focus();
    });
  };

  return (
    <section id="projects" ref={sectionRef} className="projects-section" aria-label="Featured projects" data-motion-disabled={reducedMotion || undefined}>
      <div className="container">
        <div className="projects-header">
          <span className="section-pill">{PROJECTS_CONTENT.badge}</span>
          <h2 className="section-heading projects-heading">{PROJECTS_CONTENT.heading}</h2>
          <p className="projects-subtitle">{PROJECTS_CONTENT.subtitle}</p>
        </div>

        <div className="projects-grid">
          {PROJECTS_CONTENT.items.map((project) => (
            <article key={project.id} className="studio-card project-card">
              <div className="project-card-top">
                <span className="project-number">// {project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>

              <div className="project-preview-wrap">
                <img
                  src={project.previewImage}
                  alt={`${project.title} visual preview`}
                  className="project-preview-img"
                  loading="lazy"
                />
                <span
                  className={`project-status-badge ${
                    project.isConcept ? 'is-concept' : 'is-existing'
                  }`}
                >
                  {project.isConcept
                    ? 'Concept Preview'
                    : project.isIllustrativePreview
                    ? 'Illustrative Preview'
                    : 'Actual Interface'}
                </span>
              </div>

              <div className="project-card-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.shortDescription}</p>
              </div>

              <div className="project-tags">
                {project.technologies.map((tech) => (
                  <span key={tech} className="project-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  className="project-brief-btn"
                  onClick={(e) => handleOpen(project, e)}
                >
                  <span>View Project Brief</span>
                  <ArrowUpRight size={15} />
                </button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                  >
                    <ExternalLink size={14} />
                    <span>Live Demo</span>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                  >
                    <Github size={14} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={handleClose} />
      )}
    </section>
  );
};
