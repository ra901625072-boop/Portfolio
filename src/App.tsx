import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { CapabilitiesAndAbout } from './components/CapabilitiesAndAbout';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CommandPalette } from './components/CommandPalette';
import { CustomCursor } from './components/CustomCursor';
import { GlassAurora } from './components/GlassAurora';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { JourneyAndContact } from './components/JourneyAndContact';
import { MetricsAndWork } from './components/MetricsAndWork';
import type { ParticleFieldHandle } from './components/ParticleField';
import { Preloader } from './components/Preloader';
import { ProjectArchive } from './components/ProjectArchive';

const ParticleField = lazy(() =>
  import('./components/ParticleField').then((m) => ({ default: m.ParticleField }))
);
import {
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { attachMagneticButtons, decayScrollVelocity, updateScrollVelocity } from './lib/scrollState';
import { attach3DTilt } from './lib/tilt3d';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<ParticleFieldHandle>(null);
  const toastTimerRef = useRef<number>(0);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const handleRevealStart = useCallback(() => {
    fieldRef.current?.show();
  }, []);

  const handleIntroComplete = useCallback(() => {
    fieldRef.current?.show();
    ScrollTrigger.refresh();
  }, []);

  // Delegated glass specular sheen tracker (zero React re-renders per pointer move)
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let activeCard: HTMLElement | null = null;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const target = e.target instanceof Element ? e.target.closest<HTMLElement>('.glass-card') : null;
      if (activeCard && activeCard !== target) {
        activeCard.removeAttribute('data-sheen');
      }
      if (!target) {
        activeCard = null;
        return;
      }
      activeCard = target;
      const r = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
      target.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
      target.setAttribute('data-sheen', 'on');
    };
    const onLeave = () => {
      if (activeCard) {
        activeCard.removeAttribute('data-sheen');
        activeCard = null;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Silkier Lenis smooth scroll + GSAP ScrollTrigger sync + magnetic buttons + reveals
  useEffect(() => {
    const mm = gsap.matchMedia();
    let lenis: Lenis | null = null;
    let tickerFn: ((t: number) => void) | null = null;
    let detachMagnetics: (() => void) | null = null;
    let detachTilt: (() => void) | null = null;

    const nativeScrollHandler = () => {
      if (!lenis) updateScrollVelocity(window.scrollY);
    };
    window.addEventListener('scroll', nativeScrollHandler, { passive: true });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      lenis = new Lenis({
        lerp: 0.075,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', () => {
        updateScrollVelocity(window.scrollY);
        ScrollTrigger.update();
      });

      tickerFn = (t: number) => {
        if (!document.hidden) {
          lenis?.raf(t * 1000);
          decayScrollVelocity();
        }
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);

      detachMagnetics = attachMagneticButtons(document);
      detachTilt = attach3DTilt(document);

      const scrubWords = Array.from(document.querySelectorAll<HTMLElement>('#about .scrub-word'));
      if (scrubWords.length > 0) {
        gsap.set(scrubWords, { opacity: 0.36, filter: 'blur(4.5px)' });
        gsap.to(scrubWords, {
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about [data-scrub-lead]',
            start: 'top 88%',
            end: 'bottom 44%',
            scrub: 0.85,
          },
        });
      }

      // Cinema rack-focus slow scroll-scrubbed blur-to-sharp reveals on editorial headings & leads
      const BLUR_TEXT_SELECTOR =
        '.section-title, .section-sub, .spread-title, .spread-claim, .spread-desc, .contact-headline, .about-prose, .service-card h3, .panel-card h3, .tl-item h3';
      const blurTextEls = Array.from(document.querySelectorAll<HTMLElement>(BLUR_TEXT_SELECTOR));
      const blurTweens: gsap.core.Tween[] = [];
      const revealTriggers: ScrollTrigger[] = [];

      blurTextEls.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        const isBottomArea = Boolean(el.closest('#contact'));
        const isSub = el.matches('.spread-claim, .section-sub, .spread-desc, .about-prose');
        const startBlur = el.matches('.section-title, .spread-title, .contact-headline') ? 8 : 5;
        el.classList.add('blur-focus-ready');
        gsap.set(el, {
          y: isSub ? 18 : 24,
          opacity: isSub ? 0.32 : 0.2,
          filter: `blur(${startBlur}px)`,
        });
        blurTweens.push(
          gsap.to(el, {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: isBottomArea ? 'top 98%' : 'top 95%',
              end: isBottomArea ? 'top 80%' : isSub ? 'top 78%' : 'top 80%',
              scrub: 0.75,
              invalidateOnRefresh: true,
              onLeave: () => {
                el.style.filter = 'none';
                el.classList.remove('blur-focus-ready');
              },
              onEnterBack: () => {
                el.classList.add('blur-focus-ready');
              },
            },
          })
        );
      });

      const revealEls = Array.from(document.querySelectorAll<HTMLElement>('.reveal-block'));
      const revealed = new Set<HTMLElement>();
      const revealNow = (el: HTMLElement) => {
        if (revealed.has(el)) return;
        revealed.add(el);
        gsap.to(el, {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity,filter',
          overwrite: 'auto',
        });
      };

      revealEls.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
          revealed.add(el);
        } else {
          const hasBlurChild = Boolean(el.querySelector(BLUR_TEXT_SELECTOR));
          gsap.set(el, hasBlurChild ? { y: 26, opacity: 0.01 } : { y: 26, opacity: 0, filter: 'blur(6px)' });
          revealTriggers.push(
            ScrollTrigger.create({
              trigger: el,
              start: 'top 93%',
              once: true,
              onEnter: () => revealNow(el),
            })
          );
        }
      });

      const parallaxTweens: gsap.core.Tween[] = [];
      document.querySelectorAll<HTMLElement>('.media-frame img, .portrait-frame img').forEach((img) => {
        gsap.set(img, { scale: 1.07 });
        parallaxTweens.push(
          gsap.fromTo(
            img,
            { yPercent: -3.5 },
            {
              yPercent: 3.5,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement ?? img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          )
        );
      });

      return () => {
        parallaxTweens.forEach((tw) => {
          tw.scrollTrigger?.kill();
          tw.kill();
        });
        blurTweens.forEach((tw) => {
          tw.scrollTrigger?.kill();
          tw.kill();
        });
        revealTriggers.forEach((st) => st.kill());
        blurTextEls.forEach((el) => {
          el.classList.remove('blur-focus-ready');
          gsap.set(el, { clearProps: 'transform,opacity,filter' });
        });
        revealEls.forEach((el) => gsap.set(el, { clearProps: 'transform,opacity,filter' }));
        scrubWords.forEach((el) => gsap.set(el, { clearProps: 'opacity,filter' }));
        detachMagnetics?.();
        detachMagnetics = null;
        detachTilt?.();
        detachTilt = null;
      };
    });

    const progressEl = progressRef.current;
    const progressTween = progressEl
      ? gsap.to(progressEl, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.16,
          },
        })
      : null;

    const onScrollSafety = () => {
      document.querySelectorAll<HTMLElement>('.reveal-block').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && parseFloat(getComputedStyle(el).opacity) < 0.08) {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity,filter',
            overwrite: 'auto',
          });
        }
      });
    };
    window.addEventListener('scroll', onScrollSafety, { passive: true });

    const ids = ['home', 'metrics', ...NAV_ITEMS.map((n) => n.id), 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener('scroll', nativeScrollHandler);
      window.removeEventListener('scroll', onScrollSafety);
      io.disconnect();
      progressTween?.scrollTrigger?.kill();
      progressTween?.kill();
      mm.revert();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Lock background page & Lenis smooth scroll whenever a modal/drawer is open
  useEffect(() => {
    const locked = Boolean(activeProject || cmdOpen);
    const html = document.documentElement;
    if (locked) {
      lenisRef.current?.stop();
      html.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      html.style.overflow = '';
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    return () => {
      html.style.overflow = '';
      document.body.style.overflow = '';
      lenisRef.current?.start();
    };
  }, [activeProject, cmdOpen]);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'home' ? 0 : -24 });
    } else {
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'start',
      });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setEmailCopied(true);
      showToast(`Copied ${PROFILE.contact.email}`);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      showToast(`Email: ${PROFILE.contact.email}`);
    }
  }, [showToast]);

  const handleStepProject = useCallback((delta: -1 | 1) => {
    setActiveProject((curr) => {
      if (!curr) return null;
      const idx = PROJECTS.findIndex((p) => p.id === curr.id);
      if (idx === -1) return curr;
      return PROJECTS[(idx + delta + PROJECTS.length) % PROJECTS.length];
    });
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Preloader
        onRevealStart={handleRevealStart}
        onComplete={handleIntroComplete}
      />

      <div className="progress-rail" aria-hidden="true">
        <div ref={progressRef} className="progress-bar" />
      </div>

      <GlassAurora />
      <Suspense fallback={null}>
        <ParticleField ref={fieldRef} theme={theme} />
      </Suspense>
      <CustomCursor />

      <Header
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCmdOpen(true)}
        onNavigate={handleNavigate}
      />

      <main id="main">
        <Hero onNavigate={handleNavigate} />
        <MetricsAndWork onOpenProject={setActiveProject} />
        <ProjectArchive onOpenProject={setActiveProject} />
        <CapabilitiesAndAbout />
        <JourneyAndContact
          onCopyEmail={() => void handleCopyEmail()}
          emailCopied={emailCopied}
          onNavigate={handleNavigate}
        />
      </main>

      <CaseStudyDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onStep={handleStepProject}
      />

      <CommandPalette
        open={cmdOpen}
        theme={theme}
        onClose={() => setCmdOpen(false)}
        onNavigate={handleNavigate}
        onOpenProject={setActiveProject}
        onCopyEmail={() => void handleCopyEmail()}
        onToggleTheme={() => toggleTheme()}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
