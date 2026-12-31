import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { damp } from '../lib/motionMath';

/**
 * Dual-layer trailing cursor pill (desktop mouse pointer only).
 * - Layer 1 `.cursor-dot`: 6x6px solid ink circle, 0ms lag directly at pointer.
 * - Layer 2 `.cursor-ring`: 40x40px hairline ring, lerps at 0.18 per ticker frame.
 * States:
 * - `.is-link`  (a, button)      -> 64x64px ring
 * - `.is-label` ([data-cursor])  -> 84x84px solid ink fill with white 12px label
 * - `.is-text`  (input,textarea) -> 3x34px I-beam caret
 * Native cursor is hidden ONLY when pointerType === 'mouse' AND pointer is >= 43px
 * from all 4 viewport edges so the 84px ring never clips.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!dot || !ring || !labelEl) return;

    const eligible = window.matchMedia(
      '(min-width: 961px) and (hover: hover) and (pointer: fine)'
    ).matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!eligible || prefersReduced) return;

    const EDGE_GUARD = 43;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let active = false;
    let dirty = false;
    let isMouse = false;

    const setCursorHiddenClass = (hideNative: boolean) => {
      document.documentElement.classList.toggle('has-custom-cursor', hideNative);
    };

    const setState = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      ring.classList.remove('is-link', 'is-label', 'is-text');
      dot.classList.remove('is-hidden');

      if (!el) {
        labelEl.textContent = '';
        return;
      }

      if (el.closest('input, textarea, [contenteditable="true"]')) {
        ring.classList.add('is-text');
        dot.classList.add('is-hidden');
        labelEl.textContent = '';
        return;
      }

      const interactive = el.closest<HTMLElement>('a, button, [role="button"]');
      const labelled = el.closest<HTMLElement>('[data-cursor]');

      // Prefer button/link ring when interactive control sits inside a section-level data-cursor wrapper
      if (labelled && labelled.dataset.cursor && (!interactive || !labelled.contains(interactive) || labelled === interactive)) {
        ring.classList.add('is-label');
        dot.classList.add('is-hidden');
        labelEl.textContent = labelled.dataset.cursor;
        return;
      }

      if (interactive) {
        ring.classList.add('is-link');
        dot.classList.add('is-hidden');
        labelEl.textContent = '';
        return;
      }

      labelEl.textContent = '';
    };

    let lastNow = performance.now();

    const tickerFn = () => {
      const now = performance.now();
      const dtSec = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      if (document.hidden || !dirty) return;
      rx = damp(rx, mx, 12.2, dtSec);
      ry = damp(ry, my, 12.2, dtSec);
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      if (Math.abs(mx - rx) + Math.abs(my - ry) <= 0.05) {
        rx = mx;
        ry = my;
        ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
        dirty = false;
      }
    };
    gsap.ticker.add(tickerFn);

    const onMove = (e: PointerEvent) => {
      isMouse = e.pointerType === 'mouse';
      if (!isMouse) {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
        setCursorHiddenClass(false);
        return;
      }

      mx = e.clientX;
      my = e.clientY;

      const edgeDist = Math.min(mx, my, window.innerWidth - mx, window.innerHeight - my);
      const inside = edgeDist >= EDGE_GUARD;

      if (!active) {
        active = true;
        rx = mx;
        ry = my;
        ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      }

      // Layer 1: 0ms lag direct tracking
      dot.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
      dot.style.opacity = inside ? '1' : '0';
      ring.style.opacity = inside ? '1' : '0';
      setCursorHiddenClass(inside);

      setState(e.target);
      dirty = true;
    };

    const onOver = (e: PointerEvent) => {
      if (isMouse) setState(e.target);
    };

    const onScroll = () => {
      if (!active || !isMouse) return;
      setState(document.elementFromPoint(mx, my));
    };

    const onLeave = () => {
      active = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      setCursorHiddenClass(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      gsap.ticker.remove(tickerFn);
      setCursorHiddenClass(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
