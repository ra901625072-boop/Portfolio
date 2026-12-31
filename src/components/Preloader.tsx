import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from './BrandLogo';

/**
 * Toggle to `true` for ultra-brief ~0.85s intro; default `false` runs the full
 * ~2.35s center-logo -> slide-left -> blur-wake studio loading sequence.
 */
export const FAST_INTRO = true;

interface PreloaderProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

const FIRST_TAIL = 'kshay'.split('');
const LAST_NAME = 'Rajput'.split('');
const TAGLINE_TOKENS = ['FULL-STACK', '·', 'AI', 'SYSTEMS', '·', 'UNITY', '/', 'C#'];

const PHASES = [
  { at: 0, label: 'INITIALIZING ENGINE' },
  { at: 32, label: 'CALIBRATING SHADERS' },
  { at: 68, label: 'SYNCING MOTION' },
  { at: 96, label: 'READY' },
];

/**
 * Expert architectural motion preloader:
 *   1. Precision viewport grid & corner reticle ticks
 *   2. Exploded 4-facet geometric red+ink `A` emblem assembly
 *   3. Optical blur-to-sharp masked `AKSHAYSINH` typography with tracking tighten
 *   4. Oversized tabular counter (`00→100`), live status ticker & leading spark beam
 *   5. Dual-shutter accent-blade curtain exit handing off seamlessly to the 4-beat Hero
 */
export function Preloader({ onRevealStart, onComplete }: PreloaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const bladeRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  onRevealStartRef.current = onRevealStart;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.documentElement.dataset.introDone = 'true';
      onRevealStartRef.current();
      onCompleteRef.current();
      return;
    }

    const loader = loaderRef.current;
    const blade = bladeRef.current;
    const stage = stageRef.current;
    const counter = counterRef.current;
    const phaseEl = phaseRef.current;
    const bar = barRef.current;
    const spark = sparkRef.current;
    if (!loader || !blade || !stage || !counter || !phaseEl || !bar || !spark) return;

    document.documentElement.dataset.introDone = 'false';
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const gridLinesX = Array.from(loader.querySelectorAll<HTMLElement>('.loader-axis-x'));
    const gridLinesY = Array.from(loader.querySelectorAll<HTMLElement>('.loader-axis-y'));
    const brackets = Array.from(loader.querySelectorAll<HTMLElement>('.loader-corner'));
    const logoWrap = loader.querySelector<HTMLElement>('.loader-logo-inline');
    const facetR1 = loader.querySelector<SVGElement>('.brand-facet-red-1');
    const facetR2 = loader.querySelector<SVGElement>('.brand-facet-red-2');
    const facetI1 = loader.querySelector<SVGElement>('.brand-facet-ink-1');
    const facetI2 = loader.querySelector<SVGElement>('.brand-facet-ink-2');
    const wordSpans = Array.from(loader.querySelectorAll<HTMLSpanElement>('.loader-ch'));
    const taglineTokens = Array.from(loader.querySelectorAll<HTMLSpanElement>('.loader-tag-tok'));
    const hudRows = Array.from(loader.querySelectorAll<HTMLElement>('.loader-hud'));

    const heroChars = Array.from(document.querySelectorAll<HTMLElement>('.hero-title .hero-ch'));
    const beat2Els = Array.from(
      document.querySelectorAll<HTMLElement>('.site-header, .availability-pill')
    );
    const subWords = Array.from(document.querySelectorAll<HTMLElement>('.hero-sub-word'));
    const beat4Els = Array.from(document.querySelectorAll<HTMLElement>('.hero-ctas-beat'));

    // Clear any prior transforms (e.g. React StrictMode double-invoke) BEFORE measuring slot rect
    if (logoWrap) {
      gsap.set(logoWrap, { clearProps: 'transform' });
    }
    const logoRect = logoWrap?.getBoundingClientRect();
    const centerShiftX = logoRect
      ? window.innerWidth * 0.5 - (logoRect.left + logoRect.width * 0.5)
      : 0;
    const centerShiftY = logoRect
      ? window.innerHeight * 0.5 - (logoRect.top + logoRect.height * 0.5)
      : 0;

    // Initial preloader staging — Logo starts solo at true viewport dead-center (50vw, 50vh)
    gsap.set(gridLinesX, { scaleX: 0, opacity: 0 });
    gsap.set(gridLinesY, { scaleY: 0, opacity: 0 });
    gsap.set(brackets, { scale: 0.72, opacity: 0 });
    if (logoWrap) {
      gsap.set(logoWrap, {
        x: centerShiftX,
        y: centerShiftY,
        scale: 1.72,
        transformOrigin: '50% 50%',
        force3D: true,
      });
    }
    // Pure compositor assembly on SVG facets (zero SVG blur stutter)
    if (facetR1) gsap.set(facetR1, { x: -14, y: 12, opacity: 0, force3D: true });
    if (facetR2) gsap.set(facetR2, { x: -7, y: -12, scale: 0.72, opacity: 0, transformOrigin: 'center', force3D: true });
    if (facetI1) gsap.set(facetI1, { x: 5, y: 14, opacity: 0, force3D: true });
    if (facetI2) gsap.set(facetI2, { x: 14, y: -10, opacity: 0, force3D: true });
    gsap.set(hudRows, { opacity: 0, y: 8 });
    gsap.set(bar, { scaleX: 0, transformOrigin: '0 50%', force3D: true });
    gsap.set(spark, { opacity: 0, xPercent: -50, force3D: true });
    gsap.set(blade, { scaleX: 0, opacity: 0, transformOrigin: '50% 50%', force3D: true });

    // Initial hero staging
    if (heroChars.length) gsap.set(heroChars, { yPercent: 112, force3D: true });
    if (beat2Els.length) gsap.set(beat2Els, { opacity: 0, y: 12 });
    if (subWords.length) gsap.set(subWords, { yPercent: 100, opacity: 0, filter: 'blur(6px)' });
    if (beat4Els.length) gsap.set(beat4Els, { opacity: 0, y: 12 });

    const countDuration = FAST_INTRO ? 1.05 : 2.75;
    const pct = { val: 0 };
    let lastPhase = '';

    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.dataset.introDone = 'true';
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevOverflow;
        if (heroChars.length) gsap.set(heroChars, { clearProps: 'transform' });
        if (beat2Els.length) gsap.set(beat2Els, { clearProps: 'transform,opacity' });
        if (subWords.length) gsap.set(subWords, { clearProps: 'transform,opacity,filter' });
        if (beat4Els.length) gsap.set(beat4Els, { clearProps: 'transform,opacity' });
        setHidden(true);
        ScrollTrigger.refresh();
        onCompleteRef.current();
      },
    });

    // Beat A: Calibrated architectural frame + corner reticles draw in softly
    tl.to(gridLinesX, { scaleX: 1, opacity: 1, duration: 0.72, ease: 'power3.out', stagger: 0.07 }, 0)
      .to(gridLinesY, { scaleY: 1, opacity: 1, duration: 0.72, ease: 'power3.out', stagger: 0.07 }, 0.05)
      .to(brackets, { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.045 }, 0.06)
      .to(hudRows, { opacity: 1, y: 0, duration: 0.58, ease: 'power2.out' }, 0.08);

    // Beat B: Solo `A` emblem glides cleanly into dead-center focus (pure GPU transforms)
    const facets = [facetR1, facetI2, facetI1, facetR2].filter(Boolean) as SVGElement[];
    if (facets.length) {
      tl.to(
        facets,
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: FAST_INTRO ? 0.42 : 0.78,
          ease: 'expo.out',
          stagger: FAST_INTRO ? 0.03 : 0.065,
          force3D: true,
        },
        0.08
      );
    }

    // Beat C: Decoupled arcs — `scale` relaxes slightly earlier while `x/y` glides
    // smoothly with zero harsh mid-flight whip (`power3.inOut` over 1.05s).
    const slideStart = FAST_INTRO ? 0.44 : 0.96;
    if (logoWrap) {
      tl.to(
        logoWrap,
        {
          scale: 1,
          duration: FAST_INTRO ? 0.48 : 0.92,
          ease: 'power2.inOut',
          force3D: true,
        },
        slideStart - 0.04
      ).to(
        logoWrap,
        {
          x: 0,
          y: 0,
          duration: FAST_INTRO ? 0.54 : 1.05,
          ease: 'power3.inOut',
          force3D: true,
        },
        slideStart
      );
    }

    // Beat D: Continuous overlapping wake — `kshay Rajput` flows softly left -> right
    // with refined optical blur (`11px -> 0px`) for locked 60/120fps compositing.
    tl.fromTo(
      wordSpans,
      { x: -20, y: 0, yPercent: 30, opacity: 0, filter: 'blur(11px)' },
      {
        x: 0,
        y: 0,
        yPercent: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: FAST_INTRO ? 0.52 : 1.02,
        ease: 'power3.out',
        stagger: FAST_INTRO ? 0.025 : 0.052,
        force3D: true,
        onComplete: () => {
          wordSpans.forEach((el) => {
            el.style.filter = 'none';
          });
        },
      },
      slideStart + (FAST_INTRO ? 0.12 : 0.18)
    );

    if (taglineTokens.length) {
      tl.fromTo(
        taglineTokens,
        { y: 10, opacity: 0, filter: 'blur(6px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: FAST_INTRO ? 0.4 : 0.78,
          ease: 'power2.out',
          stagger: FAST_INTRO ? 0.025 : 0.068,
          force3D: true,
        },
        slideStart + (FAST_INTRO ? 0.24 : 0.52)
      );
    }

    // Beat D: Parallel tabular counter + progress beam + leading spark + phase ticker
    tl.to(spark, { opacity: 1, duration: 0.2 }, 0.04)
      .to(
        pct,
        {
          val: 100,
          duration: countDuration,
          ease: 'power2.inOut',
          onUpdate: () => {
            const rounded = Math.round(pct.val);
            counter.textContent = rounded < 100 ? String(rounded).padStart(2, '0') : '100';
            spark.style.left = `${pct.val.toFixed(2)}%`;

            let activeLabel = PHASES[0].label;
            for (const p of PHASES) {
              if (rounded >= p.at) activeLabel = p.label;
            }
            if (activeLabel !== lastPhase) {
              lastPhase = activeLabel;
              phaseEl.textContent = activeLabel;
            }
          },
        },
        0
      )
      .to(bar, { scaleX: 1, duration: countDuration, ease: 'power2.inOut' }, 0);

    // Beat E: Gentle breath settle at 100% / READY
    if (logoWrap) {
      tl.to(logoWrap, { scale: 1.045, duration: 0.24, ease: 'sine.inOut' }, countDuration)
        .to(logoWrap, { scale: 1, duration: 0.24, ease: 'sine.inOut' }, countDuration + 0.24);
    } else {
      tl.to({}, { duration: 0.24 }, countDuration);
    }

    // Beat F: Silky optical exit lift -> accent razor blade -> unhurried curtain peel
    tl.to(stage, {
      yPercent: -10,
      opacity: 0,
      filter: 'blur(6px)',
      duration: 0.52,
      ease: 'power2.inOut',
      force3D: true,
    })
      .to(
        [...hudRows, bar, spark, ...gridLinesX, ...gridLinesY, ...brackets],
        { opacity: 0, duration: 0.34, ease: 'power2.out' },
        '<'
      )
      .to(
        blade,
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.44,
          ease: 'power3.out',
          force3D: true,
        },
        '-=0.28'
      )
      .add(() => onRevealStartRef.current(), '-=0.14')
      .to(
        loader,
        {
          yPercent: -100,
          duration: 0.98,
          ease: 'power3.inOut',
          force3D: true,
          onComplete: () => {
            loader.style.display = 'none';
          },
        },
        '-=0.08'
      );

    // 4-Beat Hero Arrival flowing gracefully out of the rising curtain
    if (heroChars.length) {
      tl.to(
        heroChars,
        {
          yPercent: 0,
          duration: 1.15,
          ease: 'expo.out',
          stagger: 0.032,
          force3D: true,
        },
        '-=0.62'
      );
    }
    if (beat2Els.length) {
      tl.to(
        beat2Els,
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: 'power3.out',
          stagger: 0.04,
        },
        '<0.14'
      );
    }
    if (subWords.length) {
      tl.to(
        subWords,
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.95,
          ease: 'power3.out',
          stagger: 0.018,
        },
        '<0.1'
      );
    }
    if (beat4Els.length) {
      tl.to(
        beat4Els,
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.05,
        },
        '<0.12'
      );
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevOverflow;
      tl.kill();
      if (logoWrap) gsap.set(logoWrap, { clearProps: 'transform' });
      if (wordSpans.length) gsap.set(wordSpans, { clearProps: 'transform,opacity,filter' });
      if (taglineTokens.length) gsap.set(taglineTokens, { clearProps: 'transform,opacity,filter' });
      if (facets.length) gsap.set(facets, { clearProps: 'transform,opacity,filter' });
    };
  }, []);

  if (hidden) return null;

  return (
    <div id="loader" ref={loaderRef} className="preloader" aria-hidden="true">
      {/* Subtle studio viewport hairline grid & corner brackets */}
      <div className="loader-axis loader-axis-x" style={{ top: '18%' }} />
      <div className="loader-axis loader-axis-x" style={{ bottom: '18%' }} />
      <div className="loader-axis loader-axis-y" style={{ left: '12%' }} />
      <div className="loader-axis loader-axis-y" style={{ right: '12%' }} />
      <span className="loader-corner is-tl" />
      <span className="loader-corner is-tr" />
      <span className="loader-corner is-bl" />
      <span className="loader-corner is-br" />

      {/* Top HUD */}
      <div className="loader-hud loader-top">
        <span className="loader-meta-tag">
          <span className="loader-live-dot" />
          PORTFOLIO · 2026
        </span>
        <span className="loader-meta-tag">MEHSANA, IN</span>
      </div>

      {/* Center Masked Optical Wordmark — `(logo)kshay Rajput` */}
      <div ref={stageRef} className="loader-stage">
        <div className="loader-word" aria-label="Akshay Rajput">
          <span className="loader-word-group">
            <span className="loader-logo-inline" aria-hidden="true">
              <BrandLogo className="loader-logo-svg" size={120} />
            </span>
            {FIRST_TAIL.map((ch, idx) => (
              <span className="loader-mask" key={`first-${ch}-${idx}`}>
                <span className="loader-ch">{ch}</span>
              </span>
            ))}
          </span>
          <span className="loader-word-gap" aria-hidden="true" />
          <span className="loader-word-group loader-word-blue">
            {LAST_NAME.map((ch, idx) => (
              <span className="loader-mask" key={`last-${ch}-${idx}`}>
                <span className="loader-ch">{ch}</span>
              </span>
            ))}
          </span>
        </div>

        <p className="loader-tagline">
          {TAGLINE_TOKENS.map((tok, idx) => (
            <span className="loader-tag-tok" key={`${tok}-${idx}`}>
              {tok}
            </span>
          ))}
        </p>
      </div>

      {/* Bottom HUD: Oversized Tabular Numeral + Status Ticker */}
      <div className="loader-hud loader-bottom">
        <div className="loader-count-wrap">
          <span ref={counterRef} className="loader-pct">
            00
          </span>
          <span className="loader-pct-unit">%</span>
        </div>
        <span ref={phaseRef} className="loader-phase">
          INITIALIZING ENGINE
        </span>
      </div>

      {/* Hairline Dual-Tone Progress Beam + Leading Spark */}
      <div className="loader-bar-track">
        <div ref={barRef} className="loader-bar" />
        <span ref={sparkRef} className="loader-bar-spark" />
      </div>

      {/* Trailing razor-thin accent wipe blade */}
      <div ref={bladeRef} className="loader-blade" />
    </div>
  );
}
