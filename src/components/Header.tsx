import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { BrandLogo } from './BrandLogo';
import { ScrambleText } from './ScrambleText';

interface HeaderProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: (e: React.MouseEvent<HTMLElement>) => void;
  onOpenCommand: () => void;
  onNavigate: (id: string) => void;
}

/**
 * Generates an optical liquid-glass rim-normal displacement map PNG data URL.
 * Center stays flat neutral (128, 128) so nav text stays razor-sharp; edges
 * smoothly curve normals outward for crisp RGB prism refraction.
 */
function generateLensDisplacementMap(w: number, h: number): string {
  const width = Math.max(64, Math.min(640, Math.round(w)));
  const height = Math.max(32, Math.min(120, Math.round(h)));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(width, height);
  const data = img.data;
  const rCorner = height * 0.5;
  const rimWidth = Math.min(height * 0.34, 18);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const cx = Math.max(rCorner, Math.min(width - rCorner, x));
      const cy = height * 0.5;
      const dx = x - cx;
      const dy = y - cy;
      const distFromAxis = Math.hypot(dx, dy);
      const distToEdge = rCorner - distFromAxis;

      let nx = 0;
      let ny = 0;
      if (distToEdge < rimWidth) {
        const t = 1 - Math.max(0, distToEdge) / rimWidth;
        const mag = t * t * (3 - 2 * t);
        const inv = distFromAxis > 1e-3 ? 1 / distFromAxis : 0;
        nx = dx * inv * mag;
        ny = dy * inv * mag;
      }

      const idx = (y * width + x) * 4;
      data[idx] = Math.round(128 + nx * 127);
      data[idx + 1] = Math.round(128 + ny * 127);
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

export function Header({
  activeSection,
  theme,
  onToggleTheme,
  onOpenCommand,
  onNavigate,
}: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const feImageRef = useRef<SVGFEImageElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const navIndicatorRef = useRef<HTMLSpanElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimerRef = useRef(0);

  // Dynamic `#nav-lens` chromatic displacement map updated on ResizeObserver
  useEffect(() => {
    const el = headerRef.current;
    const feImg = feImageRef.current;
    if (!el || !feImg) return;

    const rebuild = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const url = generateLensDisplacementMap(rect.width, rect.height);
      if (url) feImg.setAttribute('href', url);
    };

    rebuild();
    const ro = new ResizeObserver(rebuild);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Auto-hide smoothly on scroll direction past 300px + denser frosted state after scroll
  useEffect(() => {
    let lastNavY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      if (menuOpen || y <= 300) {
        setNavHidden(false);
        lastNavY = y;
        return;
      }
      if (Math.abs(y - lastNavY) > 10) {
        setNavHidden(y > lastNavY);
        lastNavY = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  // Liquid gliding active pill inside desktop nav
  useEffect(() => {
    const nav = navRef.current;
    const pill = navIndicatorRef.current;
    if (!nav || !pill) return;

    const sync = () => {
      const active = nav.querySelector<HTMLAnchorElement>('.nav-link[aria-current="true"]');
      if (!active) {
        pill.style.opacity = '0';
        return;
      }
      pill.style.opacity = '1';
      pill.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
      pill.style.width = `${active.offsetWidth}px`;
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(nav);
    return () => ro.disconnect();
  }, [activeSection]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  const openMenu = () => {
    window.clearTimeout(closeTimerRef.current);
    setMenuClosing(false);
    setNavHidden(false);
    setMenuOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = (after?: () => void) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMenuClosing(true);
    document.body.style.overflow = '';
    const delay = prefersReduced ? 0 : 720;
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
      after?.();
    }, delay);
  };

  const closeMenuAndGo = (id: string) => closeMenu(() => onNavigate(id));

  return (
    <>
      <svg className="svg-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter
            id="nav-lens"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              ref={feImageRef}
              href="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
              x="0"
              y="0"
              width="100%"
              height="100%"
              preserveAspectRatio="none"
              result="dispMap"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              scale="22"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispR"
            />
            <feColorMatrix
              in="dispR"
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="chR"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              scale="20"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispG"
            />
            <feColorMatrix
              in="dispG"
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="chG"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispB"
            />
            <feColorMatrix
              in="dispB"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="chB"
            />
            <feBlend in="chR" in2="chG" mode="screen" result="chRG" />
            <feBlend in="chRG" in2="chB" mode="screen" />
          </filter>
        </defs>
      </svg>

      <header
        ref={headerRef}
        className={`site-header${navHidden ? ' is-hidden' : ''}${isScrolled ? ' is-scrolled' : ''}`}
        role="banner"
      >
        <a
          href="#home"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            <BrandLogo size={24} />
          </span>
          <span className="brand-name">
            <ScrambleText text={PROFILE.displayName} />
          </span>
          <span className="sr-only">, back to top</span>
        </a>

        <nav ref={navRef} className="nav-desktop" aria-label="Primary navigation">
          <span ref={navIndicatorRef} className="nav-pill-glider" aria-hidden="true" />
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              aria-current={activeSection === item.id ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
            >
              <ScrambleText text={item.label} />
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="kbd-pill"
            onClick={onOpenCommand}
            aria-label="⌘K Open command palette"
          >
            <Search size={13} strokeWidth={2} aria-hidden="true" />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <Sun size={17} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Moon size={17} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="nav-cta magnetic"
            data-magnetic="subtle"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
          >
            <span className="mag-inner">
              <ScrambleText text="Let’s talk" />
            </span>
          </a>

          <button
            type="button"
            className="nav-burger"
            onClick={openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-curtain"
            aria-label="Open navigation menu"
          >
            <Menu size={18} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>
      </header>

      {(menuOpen || menuClosing) && (
        <div
          id="mobile-menu-curtain"
          className={`menu-curtain${menuOpen && !menuClosing ? ' is-open' : ''}${
            menuClosing ? ' is-closing' : ''
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="menu-curtain-top">
            <span className="brand" style={{ paddingLeft: 0 }}>
              <span className="brand-mark" aria-hidden="true">
                <BrandLogo size={24} />
              </span>
              <span className="brand-name">
            <ScrambleText text={PROFILE.displayName} />
          </span>
            </span>
            <button
              type="button"
              className="icon-btn"
              style={{ borderColor: 'var(--line)', width: 44, height: 44 }}
              onClick={() => closeMenu()}
              aria-label="Close navigation menu"
            >
              <X size={20} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-nav-list" aria-label="Mobile links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  closeMenuAndGo(item.id);
                }}
              >
                <span>{item.chapter}</span>
                <ScrambleText text={item.label} />
              </a>
            ))}
            <a
              href="#contact"
              className="mobile-nav-link"
              onClick={(e) => {
                e.preventDefault();
                closeMenuAndGo('contact');
              }}
            >
              <span>06</span>
              Contact
            </a>
          </nav>

          <div className="mobile-menu-foot">
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <span className="mag-inner">Resume PDF</span>
              </a>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => closeMenu(onOpenCommand)}
              >
                <span className="mag-inner">Quick Jump (⌘K)</span>
              </button>
            </div>
            <p style={{ fontFamily: 'var(--f-mono)', fontSize: '0.72rem', color: 'var(--mute)' }}>
              {PROFILE.locationShort} · {PROFILE.contact.email}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
