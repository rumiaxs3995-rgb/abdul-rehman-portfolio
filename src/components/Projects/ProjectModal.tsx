import React, { useEffect, useRef } from 'react';
import { CheckCircle2, ExternalLink, Github, Layers, Sparkles, Target, X } from 'lucide-react';
import { ProjectItem } from '../../data/portfolioData';
import './ProjectModal.css';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.classList.add('is-locked');
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('is-locked');
    };
  }, [onClose]);

  return (
    <div
      className="project-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="project-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <div className="project-modal-header">
          <div className="project-modal-meta">
            <span className="project-modal-number">// {project.number}</span>
            <span className="project-modal-cat">{project.category}</span>
            <span
              className={`project-modal-status ${
                project.isConcept ? 'is-concept' : 'is-existing'
              }`}
            >
              {project.status}
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project brief"
          >
            <X size={18} />
          </button>
        </div>

        <div className="project-modal-scroll">
          <h3 id="modal-project-title" className="project-modal-title">
            {project.title}
          </h3>

          <div className="project-modal-preview">
            <img
              src={project.previewImage}
              alt={`${project.title} interface preview`}
              className="project-modal-img"
            />
            <span className="project-modal-concept-note">
              {project.isConcept
                ? 'Illustrative Concept Preview — Planned Architecture'
                : project.isIllustrativePreview
                ? 'Illustrative Dashboard Preview'
                : 'Verified Project Interface Screenshot'}
            </span>
          </div>

          {project.galleryImages && project.galleryImages.length > 1 && (
            <div className="project-modal-gallery">
              {project.galleryImages.map((imgUrl, idx) => (
                <div key={imgUrl} className="project-modal-gallery-item">
                  <img
                    src={imgUrl}
                    alt={`${project.title} screen ${idx + 1}`}
                    className="project-modal-gallery-img"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="project-modal-grid">
            <div className="project-modal-block">
              <div className="project-modal-block-title">
                <Layers size={15} />
                <span>Project Overview</span>
              </div>
              <p>{project.overview}</p>
            </div>

            <div className="project-modal-block">
              <div className="project-modal-block-title">
                <Target size={15} />
                <span>Objective</span>
              </div>
              <p>{project.objective}</p>
            </div>
          </div>

          <div className="project-modal-grid">
            <div className="project-modal-block">
              <div className="project-modal-block-title">
                <CheckCircle2 size={15} />
                <span>{project.featuresLabel}</span>
              </div>
              <ul className="project-modal-list">
                {project.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className="project-modal-block">
              <div className="project-modal-block-title">
                <Sparkles size={15} />
                <span>Learning Outcomes</span>
              </div>
              <ul className="project-modal-list">
                {project.learningOutcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="project-modal-footer">
            <div className="project-modal-techs">
              {project.technologies.map((tech) => (
                <span key={tech} className="project-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-modal-links">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-btn-primary"
                >
                  <ExternalLink size={14} style={{ marginRight: 6 }} />
                  Live Demo
                </a>
              ) : (
                <span className="project-modal-pending">
                  {project.isConcept
                    ? 'Status: Concept / Planned Build'
                    : 'Live Deployment: Pending URL'}
                </span>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-btn-secondary"
                >
                  <Github size={14} style={{ marginRight: 6 }} />
                  View Repository
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
