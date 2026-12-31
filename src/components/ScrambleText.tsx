import { useCallback, useEffect, useRef } from 'react';

const GLYPHS = '!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/**
 * Frame-stepped left-to-right text-scramble micro-hover (measured from
 * reference strip F: ~55-65ms/char lock-in, ~400-580ms total resolve).
 * Attaches to the enclosing `<a>`/`<button>` so hovering anywhere on the
 * control triggers the alphabet roll, locking width temporarily to prevent
 * sibling nav-link jitter. Zero-op under prefers-reduced-motion.
 */
export function ScrambleText({ text }: { text: string }) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef(0);

  const runScramble = useCallback(() => {
    const el = spanRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    cancelAnimationFrame(rafRef.current);
    const chars = [...text];
    const measuredW = el.getBoundingClientRect().width;
    if (measuredW > 0) {
      el.style.display = 'inline-block';
      el.style.minWidth = `${measuredW.toFixed(1)}px`;
    }

    const framesPerChar = 2.4;
    const totalFrames = Math.ceil(chars.length * framesPerChar);
    let frame = 0;

    const cleanup = () => {
      el.textContent = text;
      el.style.minWidth = '';
      el.style.display = '';
      rafRef.current = 0;
    };

    const step = () => {
      if (document.hidden) {
        cleanup();
        return;
      }

      const locked = frame / framesPerChar;
      el.textContent = chars
        .map((c, i) =>
          c === ' ' || i < locked
            ? c
            : GLYPHS[(Math.random() * GLYPHS.length) | 0]
        )
        .join('');

      frame++;
      if (frame <= totalFrames) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        cleanup();
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [text]);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    el.textContent = text;

    const trigger = el.closest('a, button') ?? el;
    const onEnter = () => runScramble();
    trigger.addEventListener('pointerenter', onEnter, { passive: true });
    trigger.addEventListener('focus', onEnter, { passive: true });

    return () => {
      trigger.removeEventListener('pointerenter', onEnter);
      trigger.removeEventListener('focus', onEnter);
      cancelAnimationFrame(rafRef.current);
      el.style.minWidth = '';
      el.style.display = '';
    };
  }, [text, runScramble]);

  return (
    <span ref={spanRef} className="scramble-text">
      {text}
    </span>
  );
}
