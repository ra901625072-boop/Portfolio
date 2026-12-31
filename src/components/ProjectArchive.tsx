import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  FILTER_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

interface ProjectArchiveProps {
  onOpenProject: (project: ProjectItem) => void;
}

/**
 * Clean editorial glass hairline index — eliminates duplicate card-grid bloat
 * below the pinned Shipped Builds showcase while remaining fully filterable.
 */
export function ProjectArchive({ onOpenProject }: ProjectArchiveProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const counts = useMemo(() => {
    const map: Record<ProjectCategory, number> = {
      all: PROJECTS.length,
      'python-ai': 0,
      'full-stack': 0,
      'game-mobile': 0,
      frontend: 0,
    };
    for (const p of PROJECTS) map[p.category]++;
    return map;
  }, []);

  const visible = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [filter]);

  const handleFilter = (next: ProjectCategory) => {
    if (next === filter) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (!doc.startViewTransition || prefersReduced) {
      setFilter(next);
      return;
    }
    doc.startViewTransition(() => setFilter(next));
  };

  return (
    <section
      id="projects"
      className="section section-border"
      data-shape="archive"
      aria-labelledby="archive-heading"
    >
      <div className="container">
        <div className="section-head reveal-block">
          <div className="chapter-meta">
            <span className="chapter-num">02</span>
            <span className="meta-pill glass-pill">Index · {PROJECTS.length} Builds</span>
          </div>
          <div className="section-head-row">
            <h2 id="archive-heading" className="section-title">
              Project Index
            </h2>

            <div className="filter-bar" role="group" aria-label="Filter projects by category">
              {FILTER_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="filter-btn glass-pill"
                  aria-pressed={filter === cat.id}
                  onClick={() => handleFilter(cat.id)}
                >
                  {cat.label} ({counts[cat.id]})
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="index-sheet glass-card reveal-block" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {visible.map((project, idx) => (
            <li key={project.id} className="index-item">
              <button
                type="button"
                data-accent={project.accentKey}
                data-cursor="Inspect"
                className="index-row"
                onClick={() => onOpenProject(project)}
                style={{ viewTransitionName: `project-row-${project.id}` } as React.CSSProperties}
              >
                <span className="index-num">{String(idx + 1).padStart(2, '0')}</span>
                <span className="index-title">{project.shortTitle}</span>
                <span className="index-cat">{project.categoryLabel}</span>
                <span className="index-stat">{project.highlightStat}</span>
                <span className="index-date">{project.date}</span>
                <ArrowUpRight size={17} strokeWidth={1.9} className="index-arrow" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
