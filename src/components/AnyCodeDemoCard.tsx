import { ArrowUpRight, CheckCircle2, Cpu, GitBranch, ShieldCheck, Terminal } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';

const PROMPTS = [
  { cmd: 'refactor auth path-guard', adapter: 'Ollama · local' },
  { cmd: 'run 9-preset MCP tool sync', adapter: 'Anthropic · MCP' },
  { cmd: 'checkpoint --verify git-ref', adapter: 'Gemini · failover' },
] as const;

const ADAPTER_ROWS = [
  { title: 'Cloud Lock-in IDE', sub: 'Single vendor · telemetry on', Icon: Cpu },
  { title: 'Raw Shell Agent', sub: 'No rollback safety', Icon: Terminal },
  { title: '700+ Path-Guard Fuzz', sub: '12-rule command blocklist', Icon: ShieldCheck },
  { title: 'Any Code · v1.0.0', sub: '18+ presets · Git-ref undo', Icon: GitBranch, hero: true },
] as const;

/**
 * Interactive 3D frosted-glass auto-typing showcase card for Any Code IDE.
 * Mirrors the airy ranking-card language in our 70% B&W · 15% blue/red palette.
 */
export function AnyCodeDemoCard({ onInspect }: { onInspect: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isLive, setIsLive] = useState(false);
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? PROMPTS[0].cmd
      : ''
  );
  const [ready, setReady] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(PROMPTS[0].cmd);
      setReady(true);
      return;
    }
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      end: 'bottom 8%',
      onToggle: (self) => setIsLive(self.isActive),
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (!isLive) return;
    const full = PROMPTS[idx].cmd;
    let c = 0;
    let timer = 0;
    let cancelled = false;
    setReady(false);
    setTyped('');

    const step = () => {
      if (cancelled) return;
      if (document.hidden) {
        timer = window.setTimeout(step, 250);
        return;
      }
      c++;
      setTyped(full.slice(0, c));
      if (c >= 5) setReady(true);
      if (c < full.length) {
        timer = window.setTimeout(step, 62 + Math.random() * 34);
      } else {
        timer = window.setTimeout(() => {
          if (!cancelled) setIdx((i) => (i + 1) % PROMPTS.length);
        }, 2200);
      }
    };
    timer = window.setTimeout(step, 240);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isLive, idx]);

  return (
    <div
      ref={cardRef}
      className="search-demo-wrap"
      data-tilt="card"
      data-cursor="Inspect"
      onClick={onInspect}
      role="button"
      tabIndex={0}
      aria-label="Inspect Any Code local-first AI coding IDE case study"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect();
        }
      }}
    >
      <div className="search-demo-card glass-card" aria-hidden="true">
        <div className="search-demo-input">
          <Terminal size={15} strokeWidth={1.9} className="search-demo-icon" aria-hidden="true" />
          <span className="search-demo-query">
            {typed || '\u00A0'}
            <span className="search-demo-caret" aria-hidden="true" />
          </span>
          {ready && <span className="search-demo-chip">{PROMPTS[idx].adapter}</span>}
        </div>

        <div className="search-demo-list">
          {ADAPTER_ROWS.map((row, rowIdx) => {
            const Icon = row.Icon;
            const isHero = 'hero' in row && row.hero;
            const isActive = isHero && ready;
            return (
              <div
                key={row.title}
                className={`search-demo-row${isActive ? ' is-match' : ''}${
                  isHero && !ready ? ' is-hero-idle' : ''
                }`}
              >
                <span className={`search-demo-badge${isActive ? ' is-blue' : ''}`}>
                  <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="search-demo-copy">
                  <strong>{row.title}</strong>
                  <span>{row.sub}</span>
                </div>
                {isActive ? (
                  <span className="search-demo-rank">
                    <CheckCircle2 size={13} strokeWidth={2.2} aria-hidden="true" />
                    <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                ) : (
                  <span className="search-demo-idx">0{rowIdx + 1}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
