import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe2, HardDrive, Lock, Server, ShieldCheck, Smartphone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const SYNC_EVENTS = [
  { label: 'drive-pool · 3 accounts linked', badge: 'Synced' },
  { label: 'android-cache · biometric ready', badge: 'Cached' },
  { label: 'failover-vault · AES check ok', badge: '204 commits' },
] as const;

const VAULT_ROWS = [
  { title: 'Android App', sub: 'Kotlin · Jetpack Compose · Biometrics', Icon: Smartphone },
  { title: 'Web Vault SPA', sub: 'React 19 · TypeScript · IndexedDB', Icon: Globe2 },
  { title: 'FastAPI + Supabase', sub: 'Railway Docker · single-session JWT', Icon: Server },
  {
    title: 'Multi-Drive Pool',
    sub: 'Fernet AES · offline failover queue',
    Icon: HardDrive,
    hero: true,
  },
] as const;

/**
 * Interactive 3D frosted-glass architecture card for FamDoc.
 * Matches the frosted-glass visual grammar of AnyCodeDemoCard
 * while showcasing real 3-tier pooling, client sync, and encrypted failover.
 */
export function FamDocVaultCard({ onInspect }: { onInspect: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isLive, setIsLive] = useState(false);
  const [cycleIdx, setCycleIdx] = useState(0);
  const [activeRow, setActiveRow] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 3
      : 0
  );

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveRow(3);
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
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActiveRow((prev) => {
        const next = (prev + 1) % VAULT_ROWS.length;
        if (next === 0) setCycleIdx((c) => (c + 1) % SYNC_EVENTS.length);
        return next;
      });
    }, 1550);
    return () => window.clearInterval(id);
  }, [isLive]);

  const ev = SYNC_EVENTS[cycleIdx];

  return (
    <div
      ref={cardRef}
      className={`search-demo-wrap${isLive ? ' is-live' : ''}`}
      data-tilt="card"
      data-cursor="Inspect"
      onClick={onInspect}
      role="button"
      tabIndex={0}
      aria-label="Inspect FamDoc cross-platform family vault case study"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect();
        }
      }}
    >
      <div className="search-demo-card glass-card famdoc-stage-card" aria-hidden="true">
        <div className="search-demo-input">
          <span className="status-pulse is-live-green" aria-hidden="true" />
          <span className="search-demo-query famdoc-status-text">{ev.label}</span>
          <span className="search-demo-chip famdoc-chip">{ev.badge}</span>
        </div>

        <div className="search-demo-list">
          {VAULT_ROWS.map((row, rowIdx) => {
            const Icon = row.Icon;
            const isHero = 'hero' in row && row.hero;
            const isLit = rowIdx === activeRow;
            return (
              <div
                key={row.title}
                className={`search-demo-row${isLit ? ' is-match' : ''}${
                  isHero && !isLit ? ' is-hero-idle' : ''
                }`}
              >
                <span className={`search-demo-badge${isLit ? ' is-blue' : ''}`}>
                  <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="search-demo-copy">
                  <strong>{row.title}</strong>
                  <span>{row.sub}</span>
                </div>
                {isLit ? (
                  <span className="search-demo-rank">
                    {isHero ? (
                      <ShieldCheck size={14} strokeWidth={2.1} aria-hidden="true" />
                    ) : (
                      <Lock size={13} strokeWidth={2.1} aria-hidden="true" />
                    )}
                  </span>
                ) : (
                  <span className="search-demo-idx">0{rowIdx + 1}</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="zoodlego-meta-bar">
          <span className="zoodlego-status">
            <span className="status-pulse is-live-green" aria-hidden="true" />
            Live on Vercel · Railway
          </span>
          <span className="search-demo-idx">Supabase · Drive API</span>
        </div>
      </div>
    </div>
  );
}
