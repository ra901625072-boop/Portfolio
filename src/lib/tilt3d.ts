import { damp } from './motionMath';

/**
 * Specialist frame-rate-independent 3D glass tilt controller.
 * Applies smooth damped `perspective(1100px) rotateX() rotateY()` to `[data-tilt]`
 * elements AND drives specular reflection opposite the tilt angle via `--mx` / `--my`.
 *
 * Uses zero React re-renders, runs ONLY while tilting or settling back to rest,
 * and disables automatically on touch pointers or `prefers-reduced-motion: reduce`.
 */
export function attach3DTilt(root: ParentNode = document): () => void {
  if (typeof window === 'undefined') return () => {};
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduced) return () => {};

  const els = Array.from(root.querySelectorAll<HTMLElement>('[data-tilt]'));
  if (els.length === 0) return () => {};

  interface TiltState {
    el: HTMLElement;
    maxDeg: number;
    liftZ: number;
    rx: number;
    ry: number;
    trx: number;
    try: number;
    z: number;
    tz: number;
    active: boolean;
  }

  const states = new Map<HTMLElement, TiltState>();
  const cleanups: (() => void)[] = [];
  let rafId = 0;
  let lastNow = performance.now();

  const tick = (now: number) => {
    const dtSec = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
    lastNow = now;
    if (document.hidden) {
      rafId = 0;
      return;
    }

    let anyMoving = false;
    for (const s of states.values()) {
      s.rx = damp(s.rx, s.trx, 9.0, dtSec);
      s.ry = damp(s.ry, s.try, 9.0, dtSec);
      s.z = damp(s.z, s.tz, 9.0, dtSec);

      const done =
        !s.active &&
        Math.abs(s.rx) < 0.02 &&
        Math.abs(s.ry) < 0.02 &&
        Math.abs(s.z) < 0.1;

      if (done) {
        s.rx = 0;
        s.ry = 0;
        s.z = 0;
        s.el.style.transform = '';
        s.el.removeAttribute('data-tilting');
      } else {
        anyMoving = true;
        s.el.style.transform = `perspective(1100px) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg) translateZ(${s.z.toFixed(1)}px)`;
      }
    }

    if (anyMoving) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  };

  const kick = () => {
    if (!rafId && !document.hidden) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  for (const el of els) {
    const strength = el.dataset.tilt || 'soft';
    const maxDeg = strength === 'hero' ? 3.2 : strength === 'card' ? 6.5 : strength === 'portrait' ? 7.5 : 3.8;
    const liftZ = strength === 'hero' ? 0 : strength === 'card' ? 12 : strength === 'portrait' ? 14 : 6;

    const st: TiltState = {
      el,
      maxDeg,
      liftZ,
      rx: 0,
      ry: 0,
      trx: 0,
      try: 0,
      z: 0,
      tz: 0,
      active: false,
    };
    states.set(el, st);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const nx = Math.max(-1, Math.min(1, px * 2 - 1));
      const ny = Math.max(-1, Math.min(1, py * 2 - 1));

      st.active = true;
      st.trx = -ny * st.maxDeg;
      st.try = nx * st.maxDeg;
      st.tz = st.liftZ;
      el.setAttribute('data-tilting', 'on');
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      kick();
    };

    const onLeave = () => {
      st.active = false;
      st.trx = 0;
      st.try = 0;
      st.tz = 0;
      kick();
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.style.transform = '';
      el.removeAttribute('data-tilting');
    });
  }

  return () => {
    cancelAnimationFrame(rafId);
    for (const fn of cleanups) fn();
    states.clear();
  };
}
