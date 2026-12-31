import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { attachLightDismissFallback, closeDialogAnimated } from '../hooks/useDialogAnimation';
import { PortfolioMiniPreview } from './PortfolioMiniPreview';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStep: (delta: -1 | 1) => void;
}

export function CaseStudyDrawer({ project, onClose, onStep }: CaseStudyDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      void closeDialogAnimated(dialog);
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      void closeDialogAnimated(dialog).then(onClose);
    };
    const handleClose = () => {
      onClose();
    };
    const handleKey = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('keydown', handleKey);
    const detachFallback = attachLightDismissFallback(dialog, () => {
      void closeDialogAnimated(dialog).then(onClose);
    });

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('keydown', handleKey);
      detachFallback();
    };
  }, [onClose, onStep]);

  const requestClose = () => {
    void closeDialogAnimated(dialogRef.current).then(onClose);
  };

  return (
    <dialog
      ref={dialogRef}
      className="app-dialog case-drawer"
      data-lenis-prevent
      aria-labelledby="case-drawer-title"
      data-accent={project?.accentKey ?? 'fullstack'}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <>
          <div className="drawer-head">
            <div className="chapter-meta">
              <span className="chapter-num">{project.categoryLabel}</span>
              <span className="meta-pill">{project.date}</span>
            </div>
            <button
              type="button"
              className="icon-btn"
              style={{ borderColor: 'var(--line)', width: 40, height: 40 }}
              onClick={requestClose}
              aria-label="Close case study"
            >
              <X size={18} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>

          <div className="drawer-scroll" data-lenis-prevent>
            <h2 id="case-drawer-title" className="drawer-title">
              {project.title}
            </h2>

            <div className="drawer-media">
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} full showcase`}
                  width={1000}
                  height={625}
                />
              ) : (
                <PortfolioMiniPreview />
              )}
            </div>

            <dl className="drawer-meta-grid">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Client / Scope</dt>
                <dd>{project.client}</dd>
              </div>
              <div>
                <dt>Highlight</dt>
                <dd>{project.highlightStat}</dd>
              </div>
            </dl>

            <div className="drawer-section">
              <h2>Problem Solved</h2>
              <p>{project.problemSolved}</p>
            </div>

            <div className="drawer-section">
              <h2>Architecture &amp; Engineering Highlights</h2>
              <ul>
                {project.keyFeatures.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="drawer-section">
              <h2>Deliverables</h2>
              <ul>
                {project.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="drawer-section">
              <h2>Technology Stack</h2>
              <div className="tag-row">
                {project.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', paddingTop: 4 }}>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  {project.demoUrl.includes('github.com') ? 'Open Repository' : 'Visit Live Site'}
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && project.githubUrl !== project.demoUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  GitHub Source
                  <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="drawer-foot">
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => onStep(-1)}>
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
              Previous
            </button>
            <span style={{ fontFamily: 'var(--f-mono)', fontSize: '0.7rem', color: 'var(--mute)' }}>
              ← / → keys · Esc to close
            </span>
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => onStep(1)}>
              Next
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
