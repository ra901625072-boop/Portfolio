import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  KEY_METRICS,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolio';
import { clamp } from '../lib/scrollState';
import { AnyCodeDemoCard } from './AnyCodeDemoCard';
import { FamDocVaultCard } from './FamDocVaultCard';
import { OrbRibbon } from './OrbRibbon';
import { ScrambleText } from './ScrambleText';
import { PortfolioMiniPreview } from './PortfolioMiniPreview';

interface MetricsAndWorkProps {
  onOpenProject: (project: ProjectItem) => void;
}

const SHAPE_BY_PROJECT_ID: Record<number, string> = {
  2: 'work-zoodlego',
  1: 'work-jarvis',
  8: 'work-any-code',
  4: 'work-famdoc',
};

const GLOW_COLORS: Record<ProjectItem['accentKey'], string> = {
  ai: '#2563eb',
  game: '#dc2626',
  fullstack: '#1d4ed8',
  craft: '#64748b',
};

const METRIC_SHORT_LABELS = [
  'Shipped Systems',
  'Public Repos',
  'Annual Commits',
  'Core Technologies',
  'JARVIS Agents',
  'CBDC Users',
] as const;

const TWO_TONE_CLAIMS: Record<number, { dark: string; muted: string; copy: string; pill: string }> = {
  2: {
    pill: 'Zoodlego Studio · Android · Unity / C#',
    dark: 'Two Unity puzzle builds',
    muted: 'live on Google Play.',
    copy: 'Touch-first Android games — Tap Arrows and Blast Shapes — built with save-integrity checks, AdMob, and full UMP consent inside a 4-live, 1-upcoming studio lineup.',
  },
  1: {
    pill: 'Multi-Agent Swarm · LiveKit WebRTC · Jun–Sep 2026',
    dark: '14 specialized agents',
    muted: 'routed live over voice.',
    copy: 'Bi-directional audio streaming (91.3% Python, 18 commits) paired with LiveKit WebRTC, Google GenAI, MCP tools, and a two-speed learning loop backed by SQLite and ChromaDB.',
  },
  8: {
    pill: 'Open Source MIT · Dec 2026',
    dark: '18+ AI models and',
    muted: 'one-click Git rollback.',
    copy: 'Local-first desktop coding IDE (99.6% TypeScript, 67 commits, v1.0.0) built on an isolated pnpm monorepo, a 9-preset MCP Hub, and 700+ fuzz-tested path guards with zero telemetry.',
  },
  4: {
    pill: 'Android + React 19 + FastAPI · Jun–Nov 2026',
    dark: 'Unified cloud vault',
    muted: 'with multi-Drive pooling.',
    copy: 'Most-iterated project (204 commits): native Kotlin/Jetpack Compose Android app, React 19 + TypeScript web SPA, FastAPI backend on Railway, and Supabase PostgreSQL with encrypted offline failover.',
  },
};

const JARVIS_PROMPTS = [
  '"Run test suite & fix lint error"',
  'voice note · 0:07 → ChromaDB recall',
  '"Inspect PR diff & open preview"',
] as const;

function parseMetric(raw: string): { num: number; suffix: string } {
  const match = /^(\d+)(.*)$/.exec(raw);
  return match ? { num: Number(match[1]), suffix: match[2] } : { num: 0, suffix: raw };
}

export function MetricsAndWork({ onOpenProject }: MetricsAndWorkProps) {
  const featured = PROJECTS.filter((p) => p.featured);
  const metricsRef = useRef<HTMLDivElement>(null);
  const appsRef = useRef<HTMLElement>(null);
  const appsTrackRef = useRef<HTMLDivElement>(null);
  const appsCountRef = useRef<HTMLSpanElement>(null);
  const jarvisDiagramRef = useRef<HTMLDivElement>(null);

  const [promptIdx, setPromptIdx] = useState(0);
  const [jarvisLive, setJarvisLive] = useState(false);

  // Dual-wave power3.out metric counters (1.8s, Row 2 lags +0.33s)
  useEffect(() => {
    const grid = metricsRef.current;
    if (!grid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const valueEls = Array.from(grid.querySelectorAll<HTMLElement>('[data-metric-target]'));
    const tweens: gsap.core.Tween[] = [];

    const st = ScrollTrigger.create({
      trigger: grid,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        valueEls.forEach((el, idx) => {
          const raw = el.dataset.metricTarget || '';
          const { num, suffix } = parseMetric(raw);
          if (!num) return;

          const rowDelay = idx >= 3 ? 0.33 : 0;
          const obj = { val: 0 };
          el.textContent = `0${suffix}`;
          tweens.push(
            gsap.to(obj, {
              val: num,
              duration: 1.8,
              delay: rowDelay + (idx % 3) * 0.05,
              ease: 'power3.out',
              onUpdate: () => {
                el.textContent = `${Math.round(obj.val)}${suffix}`;
              },
              onComplete: () => {
                el.textContent = raw;
              },
            })
          );
        });
      },
    });

    return () => {
      st.kill();
      tweens.forEach((t) => t.kill());
    };
  }, []);

  // Viewport-gated JARVIS live loop
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!jarvisDiagramRef.current) return;
    const st = ScrollTrigger.create({
      trigger: jarvisDiagramRef.current,
      start: 'top 95%',
      end: 'bottom 5%',
      onToggle: (self) => setJarvisLive(self.isActive),
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (!jarvisLive) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setPromptIdx((i) => (i + 1) % JARVIS_PROMPTS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [jarvisLive]);

  // Silky pinned horizontal showcase with GC-free gsap.quickTo skewX velocity lean
  useEffect(() => {
    const section = appsRef.current;
    const row = appsTrackRef.current;
    if (!section || !row) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 720px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = Array.from(row.querySelectorAll<HTMLElement>('.app-card'));
      const skewSetters = cards.map((card) =>
        gsap.quickTo(card, 'skewX', { duration: 0.45, ease: 'power3.out' })
      );

      const dist = () =>
        Math.max(0, row.scrollWidth - (window.innerWidth - row.getBoundingClientRect().left) + 56);

      const tween = gsap.to(row, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: section.querySelector('.apps-pin'),
          start: 'top top',
          end: () => '+=' + Math.max(300, dist()),
          scrub: 1.35,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (st) => {
            const v = clamp(st.getVelocity() / 420, -6, 6);
            const targetSkew = -v * 0.42;
            for (let i = 0; i < skewSetters.length; i++) skewSetters[i](targetSkew);
          },
        },
      });

      let countTween: gsap.core.Tween | null = null;
      const countEl = appsCountRef.current;
      let countST: ScrollTrigger | null = null;
      if (countEl) {
        const obj = { n: 0 };
        countST = ScrollTrigger.create({
          trigger: section,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            countEl.textContent = '0';
            countTween = gsap.to(obj, {
              n: PROJECTS.length,
              duration: 1.4,
              ease: 'power3.out',
              onUpdate: () => {
                countEl.textContent = `${Math.round(obj.n)}`;
              },
              onComplete: () => {
                countEl.textContent = `${PROJECTS.length}`;
              },
            });
          },
        });
      }

      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      return () => {
        countST?.kill();
        countTween?.kill();
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(cards, { clearProps: 'transform' });
        gsap.set(row, { clearProps: 'transform' });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <OrbRibbon />

      <section
        id="metrics"
        className="section"
        style={{ paddingTop: '12px', paddingBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        aria-label="Verified engineering metrics"
      >
        <div className="container">
          <div ref={metricsRef} className="metrics-grid glass-card">
            {KEY_METRICS.map((m, idx) => (
              <div className="metric-cell" key={m.label}>
                <span className="metric-value" data-metric-target={m.value}>
                  {m.value}
                </span>
                <span className="metric-label">{METRIC_SHORT_LABELS[idx] ?? m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="section section-border" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-head reveal-block" style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
            <div className="chapter-meta">
              <span className="chapter-num">01</span>
              <span className="meta-pill glass-pill">Selected Work</span>
            </div>
            <div className="section-head-row">
              <h2 id="work-heading" className="section-title">
                Flagship Systems
              </h2>
              <p className="section-sub">
                Live Unity mobile games, multi-agent voice systems, local-first AI developer tools,
                and cross-platform cloud vaults built to ship.
              </p>
            </div>
          </div>

          {/* Open borderless editorial Z-pattern spreads — zero heavy boxes blocking `#gl` particles */}
          <div className="work-spreads">
            {featured.map((project, idx) => {
              const isFlipped = idx % 2 === 1;
              const meta = TWO_TONE_CLAIMS[project.id];

              return (
                <article
                  key={project.id}
                  data-accent={project.accentKey}
                  data-shape={SHAPE_BY_PROJECT_ID[project.id] ?? 'hero'}
                  className={`work-spread reveal-block${isFlipped ? ' is-flipped' : ''}`}
                >
                  <div className="spread-copy">
                    <div className="spread-kicker">
                      <span className="spread-num">{project.chapter}</span>
                      <span className="spread-pill glass-pill">{meta?.pill ?? project.categoryLabel}</span>
                    </div>

                    <h3
                      className={`spread-title${project.shortTitle.length > 12 ? ' is-long' : ''}`}
                    >
                      {project.shortTitle}
                    </h3>

                    {meta && (
                      <p className="spread-claim">
                        <span>{meta.dark}</span>{' '}
                        <span className="spread-claim-mute">{meta.muted}</span>
                      </p>
                    )}

                    <p className="spread-desc">{meta?.copy ?? project.summary}</p>

                    <div className="spread-links">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="spread-link"
                          data-cursor="Open"
                        >
                          <ScrambleText
                            text={project.demoUrl.includes('github.com') ? 'View repository' : 'Live site'}
                          />
                          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        className="spread-link is-muted"
                        data-cursor="Inspect"
                        onClick={() => onOpenProject(project)}
                      >
                        <ScrambleText text="Case study" />
                        <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="spread-stage">
                    {project.id === 8 ? (
                      <AnyCodeDemoCard onInspect={() => onOpenProject(project)} />
                    ) : project.id === 4 ? (
                      <FamDocVaultCard onInspect={() => onOpenProject(project)} />
                    ) : project.id === 1 ? (
                      <div
                        ref={jarvisDiagramRef}
                        className={`search-demo-wrap${jarvisLive ? ' is-live' : ''}`}
                        data-tilt="card"
                        data-cursor="Inspect"
                        onClick={() => onOpenProject(project)}
                        role="button"
                        tabIndex={0}
                        aria-label="Inspect JARVIS 14-agent swarm case study"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onOpenProject(project);
                          }
                        }}
                      >
                        <div className="search-demo-card glass-card swarm-stage-card">
                          <div className="micro-head">
                            <span className="live-dot" aria-hidden="true" />
                            <span>live swarm · 14 agents</span>
                            <span className="typing-dots" aria-hidden="true">
                              <i />
                              <i />
                              <i />
                            </span>
                          </div>

                          <svg
                            viewBox="0 0 400 120"
                            className="swarm-router-svg"
                            aria-hidden="true"
                          >
                            <path d="M 58 60 C 120 60, 132 22, 195 22" className="router-path" />
                            <path d="M 58 60 L 195 60" className="router-path" />
                            <path d="M 58 60 C 120 60, 132 98, 195 98" className="router-path" />
                            <path d="M 262 22 C 300 22, 308 60, 342 60" className="router-path" />
                            <path d="M 262 60 L 342 60" className="router-path" />
                            <path d="M 262 98 C 300 98, 308 60, 342 60" className="router-path" />

                            <circle r="3.8" className="router-pulse p1">
                              <animateMotion
                                dur="2.4s"
                                repeatCount="indefinite"
                                path="M 58 60 C 120 60, 132 22, 195 22"
                              />
                            </circle>
                            <circle r="3.8" className="router-pulse p2">
                              <animateMotion
                                dur="2.1s"
                                begin="0.6s"
                                repeatCount="indefinite"
                                path="M 58 60 L 195 60"
                              />
                            </circle>
                            <circle r="3.8" className="router-pulse p3">
                              <animateMotion
                                dur="2.6s"
                                begin="1.1s"
                                repeatCount="indefinite"
                                path="M 58 60 C 120 60, 132 98, 195 98"
                              />
                            </circle>

                            <g transform="translate(36 60)">
                              <circle r="22" className="core-ring-dash" />
                              <circle r="14" className="core-node" />
                              <text y="3.5" textAnchor="middle" className="svg-label-inv">
                                SUP
                              </text>
                            </g>

                            <g>
                              <rect x="195" y="10" width="67" height="24" rx="12" className="node-pill" />
                              <text x="228.5" y="25.5" textAnchor="middle" className="svg-label">
                                Action
                              </text>
                              <rect x="195" y="48" width="67" height="24" rx="12" className="node-pill" />
                              <text x="228.5" y="63.5" textAnchor="middle" className="svg-label">
                                Quality
                              </text>
                              <rect x="195" y="86" width="67" height="24" rx="12" className="node-pill" />
                              <text x="228.5" y="101.5" textAnchor="middle" className="svg-label">
                                Memory
                              </text>
                            </g>

                            <g transform="translate(364 60)">
                              <circle r="21" className="out-node" />
                              <text y="3.5" textAnchor="middle" className="svg-label">
                                RTC
                              </text>
                            </g>
                          </svg>

                          <div className="micro-prompt-row">
                            <span className="search-demo-input swarm-prompt-pill">
                              {JARVIS_PROMPTS[promptIdx]}
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        className="search-demo-wrap"
                        data-tilt="card"
                        data-cursor="Inspect"
                        onClick={() => onOpenProject(project)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Open ${project.title} case study`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onOpenProject(project);
                          }
                        }}
                      >
                        <div className="search-demo-card glass-card zoodlego-stage-card">
                          <div className="zoodlego-media zoodlego-logo-stage">
                            <img
                              className="zoodlego-logo-light"
                              src="/assets/images/zoodlego-logo-navy.png"
                              alt="Zoodlego official logo"
                              loading="lazy"
                              decoding="async"
                              width={587}
                              height={664}
                            />
                            <img
                              className="zoodlego-logo-dark"
                              src="/assets/images/zoodlego-logo-card.png"
                              alt="Zoodlego official logo"
                              loading="lazy"
                              decoding="async"
                              width={1200}
                              height={630}
                            />
                          </div>
                          <div className="zoodlego-meta-bar">
                            <span className="zoodlego-status">
                              <span className="status-pulse is-live-green" aria-hidden="true" />
                              Live on Google Play
                            </span>
                            <span className="search-demo-idx">4 live · 1 upcoming</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pinned Horizontal Showcase with silky damped skewX velocity lean */}
      <section
        ref={appsRef}
        className="apps section-border"
        data-shape="apps"
        aria-labelledby="apps-heading"
      >
        <div className="apps-pin">
          <div className="container apps-head">
            <div className="chapter-meta">
              <span className="chapter-num">01B</span>
              <span className="meta-pill glass-pill">Showcase</span>
            </div>
            <div className="apps-head-row">
              <h2 id="apps-heading" className="section-title">
                Shipped Builds
              </h2>
              <p className="apps-stat-line">
                <span ref={appsCountRef} className="apps-count">
                  {PROJECTS.length}
                </span>
                <span>production &amp; open-source systems.</span>
              </p>
            </div>
          </div>

          <div className="apps-viewport">
            <div ref={appsTrackRef} className="apps-track">
              {PROJECTS.map((project, idx) => (
                <button
                  key={`pin-${project.id}`}
                  type="button"
                  className="app-card"
                  data-accent={project.accentKey}
                  data-cursor="Open"
                  onClick={() => onOpenProject(project)}
                >
                  <div className="app-card-3d glass-card" data-tilt="card">
                    <span
                      className="app-glow"
                      aria-hidden="true"
                      style={{ background: GLOW_COLORS[project.accentKey] }}
                    />
                    <div className="app-card-top">
                      <span className="app-idx">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="app-cat">{project.categoryLabel}</span>
                    </div>
                    <div className="app-thumb">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          decoding="async"
                          width={640}
                          height={400}
                        />
                      ) : (
                        <PortfolioMiniPreview />
                      )}
                    </div>
                    <div className="app-card-body">
                      <h3>{project.shortTitle}</h3>
                      <p>{project.highlightStat}</p>
                      <div className="app-card-foot">
                        <span>{project.date}</span>
                        <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
