import gsap from 'gsap';

/**
 * Shared scroll velocity & direction tracker.
 * Updated once per tick by Lenis or native scroll listener — consumed by
 * ParticleField, OrbRibbon, Header auto-hide, and velocity-coupled UI.
 */
export const scrollState = {
  y: typeof window !== 'undefined' ? window.scrollY : 0,
  lastY: typeof window !== 'undefined' ? window.scrollY : 0,
  vel: 0,
  dir: 1 as 1 | -1,
};

export function updateScrollVelocity(nextY?: number): void {
  const y = typeof nextY === 'number' ? nextY : window.scrollY;
  const d = y - scrollState.lastY;
  scrollState.vel += (d - scrollState.vel) * 0.12;
  if (Math.abs(d) > 0.5) {
    scrollState.dir = d > 0 ? 1 : -1;
  }
  scrollState.lastY = y;
  scrollState.y = y;
}

export function decayScrollVelocity(): void {
  if (Math.abs(scrollState.vel) > 0.01) {
    scrollState.vel *= 0.92;
  } else {
    scrollState.vel = 0;
  }
}

export const clamp = (v: number, min: number, max: number): number =>
  v < min ? min : v > max ? max : v;

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/**
 * Attaches gsap.quickTo magnetic displacement + inner child parallax
 * to every `.magnetic` element inside `root`.
 * Disabled automatically for touch pointers and prefers-reduced-motion.
 */
export function attachMagneticButtons(root: ParentNode = document): () => void {
  if (typeof window === 'undefined') return () => {};
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduced) return () => {};

  const els = Array.from(root.querySelectorAll<HTMLElement>('.magnetic'));
  const cleanups: (() => void)[] = [];

  for (const el of els) {
    const subtle = el.dataset.magnetic === 'subtle';
    const xMul = subtle ? 0.22 : 0.3;
    const yMul = subtle ? 0.28 : 0.4;
    const easeBack = subtle ? 'elastic.out(1, 0.4)' : 'elastic.out(1, 0.35)';

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });

    const inner = el.querySelector<HTMLElement>('.mag-inner') ?? (el.firstElementChild as HTMLElement | null);
    const ixTo = inner ? gsap.quickTo(inner, 'x', { duration: 0.6, ease: 'power3' }) : null;
    const iyTo = inner ? gsap.quickTo(inner, 'y', { duration: 0.6, ease: 'power3' }) : null;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * xMul);
      yTo(dy * yMul);
      if (ixTo && iyTo) {
        ixTo(dx * 0.12);
        iyTo(dy * 0.12);
      }
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.85, ease: easeBack, overwrite: 'auto' });
      if (inner) {
        gsap.to(inner, { x: 0, y: 0, duration: 0.85, ease: easeBack, overwrite: 'auto' });
      }
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { clearProps: 'transform' });
      if (inner) gsap.set(inner, { clearProps: 'transform' });
    });
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}
