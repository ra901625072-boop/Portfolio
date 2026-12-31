import {
  Blocks,
  Bot,
  Boxes,
  Braces,
  Cpu,
  Database,
  Gamepad2,
  GitBranch,
  Globe,
  Layers,
  Mic,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { damp } from '../lib/motionMath';
import { scrollState } from '../lib/scrollState';

const ORB_ITEMS = [
  { label: 'React 18', Icon: Layers },
  { label: 'TypeScript', Icon: Braces },
  { label: 'Python', Icon: Terminal },
  { label: 'FastAPI', Icon: Zap },
  { label: 'Unity', Icon: Gamepad2 },
  { label: 'Kotlin', Icon: Smartphone },
  { label: 'PostgreSQL', Icon: Database },
  { label: '14-Agent AI', Icon: Bot },
  { label: 'LiveKit WebRTC', Icon: Mic },
  { label: 'ChromaDB', Icon: Sparkles },
  { label: 'Electron', Icon: Blocks },
  { label: 'Docker', Icon: Boxes },
  { label: 'MCP Hub', Icon: Cpu },
  { label: 'Git', Icon: GitBranch },
  { label: 'Play Console', Icon: ShieldCheck },
  { label: 'Web', Icon: Globe },
] as const;

/**
 * Scroll-velocity-coupled infinite sine-arc orb ribbon positioned directly beneath
 * the optical `#nav-lens` navbar so scrolling highlights RGB chromatic refraction.
 * Pauses automatically when hidden, off-screen, or under prefers-reduced-motion.
 */
export function OrbRibbon() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const orbs = Array.from(track.querySelectorAll<HTMLElement>('.orb-item'));
    let half = 0;
    let centers: number[] = [];
    let viewW = window.innerWidth;
    let x = 0;
    let t = 0;
    let dirSmooth = 1;
    let speedSmooth = 0;
    let lastNow = performance.now();
    let inView = true;
    let rafId = 0;

    // Cache orb positions once on resize so the rAF loop does zero forced layout reads
    const measure = () => {
      viewW = window.innerWidth;
      half = track.scrollWidth / 2;
      centers = orbs.map((orb) => orb.offsetLeft + orb.offsetWidth * 0.5);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView && !rafId) {
          lastNow = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(wrap);

    const tick = (now: number) => {
      if (!inView) {
        rafId = 0;
        return;
      }
      const dt = Math.min(64, Math.max(0, now - lastNow));
      lastNow = now;

      if (!document.hidden) {
        const dtSec = dt * 0.001;
        const amp = viewW < 960 ? 24 : 40;

        // Flywheel-smoothed direction & velocity so scroll reversals glide through zero
        dirSmooth = damp(dirSmooth, scrollState.dir, 4.2, dtSec);
        speedSmooth = damp(speedSmooth, Math.min(48, Math.abs(scrollState.vel)), 5.0, dtSec);

        x -= (0.48 + speedSmooth * 0.16) * dirSmooth * (dt / 16.67);
        if (half > 0) {
          while (x <= -half) x += half;
          while (x > 0) x -= half;
        }
        track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;

        t += dt * 0.00058;
        for (let i = 0; i < orbs.length; i++) {
          const cx = centers[i] + x;
          if (cx >= -60 && cx <= viewW + 60) {
            const norm = cx / Math.max(1, viewW);
            const wy = Math.sin(norm * Math.PI * 2 + t) * amp;
            const depth = Math.cos(norm * Math.PI * 2 + t);
            const sc = 0.9 + (depth * 0.5 + 0.5) * 0.16;
            const ry = (norm - 0.5) * -28;
            orbs[i].style.transform = `perspective(700px) translate3d(0, ${wy.toFixed(2)}px, ${(depth * 22).toFixed(1)}px) rotateY(${ry.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const doubled = [...ORB_ITEMS, ...ORB_ITEMS];

  return (
    <div ref={wrapRef} className="orb-ribbon" aria-label="Core engineering stack ribbon">
      <div ref={trackRef} className="orb-track">
        {doubled.map(({ label, Icon }, idx) => (
          <div
            className="orb-item"
            key={`${label}-${idx}`}
            title={label}
            aria-hidden={idx >= ORB_ITEMS.length}
          >
            <Icon size={20} strokeWidth={1.65} aria-hidden="true" />
            <span className="orb-tip">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
