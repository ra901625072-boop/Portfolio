import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { damp } from '../lib/motionMath';
import { clamp } from '../lib/scrollState';

/**
 * Hero variable-font pointer wave + scroll-exit parallax.
 * Frame-rate-independent exponential damping (`damp`) ensures identical silkiness
 * on 60Hz, 90Hz, 120Hz, and 144Hz displays.
 * Note: Swapping `wght` to a `GRAD`-axis font eliminates subtle outer-edge width
 * breathing while keeping the exact swell + -14px wave lift.
 */
export function HeroNameWave({
  firstName,
  lastName,
}: {
  firstName: string;
  lastName: string;
}) {
  const h1Ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h1 = h1Ref.current;
    if (!h1) return;

    const heroEl = h1.closest('.hero') ?? h1;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReduced) return;

    const parallaxTween = gsap.to(h1, {
      yPercent: -26,
      opacity: 0.14,
      ease: 'none',
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    if (!canHover) {
      return () => {
        parallaxTween.scrollTrigger?.kill();
        parallaxTween.kill();
      };
    }

    const chars = Array.from(h1.querySelectorAll<HTMLSpanElement>('.hero-ch'));
    if (chars.length === 0) {
      return () => {
        parallaxTween.scrollTrigger?.kill();
        parallaxTween.kill();
      };
    }

    const state = chars.map(() => ({ w: 480, y: 0 }));
    let charCenters: { x: number; y: number }[] = [];
    let mouseX = -9999;
    let mouseY = -9999;
    let insideViewport = true;
    let pointerActive = false;
    let rafId = 0;
    let lastNow = performance.now();

    // Cache char centers once per resize/scroll to avoid 16 forced reflows per frame
    const measureChars = () => {
      charCenters = chars.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
      });
    };
    measureChars();

    const io = new IntersectionObserver(
      (entries) => {
        insideViewport = entries.some((e) => e.isIntersecting);
        if (!insideViewport && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0 }
    );
    io.observe(heroEl);

    const tick = (now: number) => {
      const dtSec = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;

      if (document.hidden || !insideViewport || document.documentElement.dataset.introDone === 'false') {
        rafId = 0;
        return;
      }

      let stillMoving = false;
      for (let i = 0; i < chars.length; i++) {
        const el = chars[i];
        const s = state[i];
        const c = charCenters[i];
        const d = pointerActive && c ? Math.hypot(mouseX - c.x, mouseY - c.y) : 9999;
        const k = clamp(1 - d / 380, 0, 1);
        const ks = k * k * (3 - 2 * k);

        const targetW = 480 + ks * 320;
        const targetY = -ks * 14;

        s.w = damp(s.w, targetW, 7.8, dtSec);
        s.y = damp(s.y, targetY, 7.8, dtSec);

        if (Math.abs(targetW - s.w) > 0.06 || Math.abs(targetY - s.y) > 0.006) {
          stillMoving = true;
        } else {
          s.w = targetW;
          s.y = targetY;
        }

        el.style.fontWeight = s.w.toFixed(0);
        el.style.fontVariationSettings = `'wght' ${s.w.toFixed(1)}`;
        el.style.transform = `translate3d(0, ${s.y.toFixed(2)}px, 0)`;
      }

      if (stillMoving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const kick = () => {
      if (!insideViewport || document.hidden || document.documentElement.dataset.introDone === 'false') return;
      if (!rafId) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const words = Array.from(h1.querySelectorAll<HTMLSpanElement>('.hero-word'));
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const overWord = words.some((word) => {
        const r = word.getBoundingClientRect();
        return (
          e.clientX >= r.left &&
          e.clientX <= r.right &&
          e.clientY >= r.top &&
          e.clientY <= r.bottom
        );
      });
      if (!overWord) {
        if (pointerActive) {
          pointerActive = false;
          kick();
        }
        return;
      }
      if (!pointerActive) measureChars();
      mouseX = e.clientX;
      mouseY = e.clientY;
      pointerActive = true;
      kick();
    };
    const onLeave = () => {
      pointerActive = false;
      kick();
    };

    h1.addEventListener('pointermove', onMove, { passive: true });
    h1.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('resize', measureChars, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      h1.removeEventListener('pointermove', onMove);
      h1.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', measureChars);
      parallaxTween.scrollTrigger?.kill();
      parallaxTween.kill();
    };
  }, []);

  const renderWord = (word: string, className?: string) => (
    <span className={className ? `hero-word ${className}` : 'hero-word'} aria-hidden="true">
      {word.split('').map((ch, idx) => (
        <span className="hero-ch-mask" key={`${word}-${idx}`}>
          <span className="hero-ch">{ch}</span>
        </span>
      ))}
    </span>
  );

  return (
    <h1 ref={h1Ref} className="hero-title hero-name" aria-label={`${firstName} ${lastName}`}>
      {renderWord(firstName)} <wbr />
      {renderWord(lastName, 'hero-title-accent')}
    </h1>
  );
}
