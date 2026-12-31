import { useCallback, useEffect, useState } from 'react';

type RenderedScheme = 'light' | 'dark';

function getSystemScheme(): RenderedScheme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredOverride(): RenderedScheme | null {
  try {
    const v = localStorage.getItem('color-scheme');
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(override: RenderedScheme | null) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', override ?? 'light dark');
  }
}

/**
 * Follows Modern Web Guidance `dark-mode-toggle`:
 * 3-state underlying model (`light dark`, `light`, `dark`) with a compact 2-state toggle.
 * Removes localStorage override when the user toggles back to match OS preference.
 */
export function useTheme() {
  const [rendered, setRendered] = useState<RenderedScheme>(() => {
    const stored = readStoredOverride();
    return stored ?? getSystemScheme();
  });

  useEffect(() => {
    const sync = () => {
      const stored = readStoredOverride();
      applyMetaScheme(stored);
      setRendered(stored ?? getSystemScheme());
    };

    sync();

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = () => {
      if (!readStoredOverride()) {
        setRendered(getSystemScheme());
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') sync();
    };

    mq.addEventListener('change', onSystemChange);
    window.addEventListener('storage', onStorage);
    return () => {
      mq.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = useCallback(
    (originEvent?: React.MouseEvent<HTMLElement>) => {
      const current = readStoredOverride() ?? getSystemScheme();
      const target: RenderedScheme = current === 'dark' ? 'light' : 'dark';
      const system = getSystemScheme();
      const nextStored: RenderedScheme | null = target === system ? null : target;

      const apply = () => {
        try {
          if (nextStored === null) {
            localStorage.removeItem('color-scheme');
          } else {
            localStorage.setItem('color-scheme', nextStored);
          }
        } catch {
          // Storage blocked — still apply in memory/DOM
        }
        applyMetaScheme(nextStored);
        setRendered(target);
      };

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (!doc.startViewTransition || prefersReduced) {
        apply();
        return;
      }

      const x = originEvent?.clientX ?? window.innerWidth - 64;
      const y = originEvent?.clientY ?? 36;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(apply);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});
    },
    []
  );

  return { theme: rendered, toggleTheme };
}
