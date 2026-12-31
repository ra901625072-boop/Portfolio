import { Search } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { NAV_ITEMS, PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import { attachLightDismissFallback, closeDialogAnimated } from '../hooks/useDialogAnimation';

interface CommandPaletteProps {
  open: boolean;
  theme: 'light' | 'dark';
  onClose: () => void;
  onNavigate: (id: string) => void;
  onOpenProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  onToggleTheme: () => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  sub: string;
  run: () => void;
}

export function CommandPalette({
  open,
  theme,
  onClose,
  onNavigate,
  onOpenProject,
  onCopyEmail,
  onToggleTheme,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);

  const actions = useMemo<CommandAction[]>(() => {
    const navActions: CommandAction[] = [
      { id: 'nav-home', group: 'Navigate', label: 'Top / Hero', sub: '#home', run: () => onNavigate('home') },
      ...NAV_ITEMS.map((item) => ({
        id: `nav-${item.id}`,
        group: 'Navigate',
        label: item.label,
        sub: `#${item.id}`,
        run: () => onNavigate(item.id),
      })),
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', sub: '#contact', run: () => onNavigate('contact') },
    ];

    const projectActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Case Studies',
      label: p.title,
      sub: p.categoryLabel,
      run: () => onOpenProject(p),
    }));

    const quickActions: CommandAction[] = [
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: 'Copy email address',
        sub: PROFILE.contact.email,
        run: onCopyEmail,
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Open Resume PDF',
        sub: 'resume.pdf',
        run: () => window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        sub: 'Appearance',
        run: onToggleTheme,
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        sub: '@ra901625072-boop',
        run: () => window.open('https://github.com/ra901625072-boop', '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...quickActions, ...navActions, ...projectActions];
  }, [theme, onNavigate, onOpenProject, onCopyEmail, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.sub.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery('');
      setSelected(0);
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      void closeDialogAnimated(dialog);
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleCancel = (e: Event) => {
      e.preventDefault();
      void closeDialogAnimated(dialog).then(onClose);
    };
    const handleClose = () => onClose();
    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleClose);
    const detachFallback = attachLightDismissFallback(dialog, () => {
      void closeDialogAnimated(dialog).then(onClose);
    });
    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleClose);
      detachFallback();
    };
  }, [onClose]);

  const runAction = (action: CommandAction) => {
    void closeDialogAnimated(dialogRef.current).then(() => {
      onClose();
      action.run();
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[selected]) {
      e.preventDefault();
      runAction(filtered[selected]);
    }
  };

  const grouped = useMemo(() => {
    const map = new Map<string, { item: CommandAction; idx: number }[]>();
    filtered.forEach((item, idx) => {
      const list = map.get(item.group) ?? [];
      list.push({ item, idx });
      map.set(item.group, list);
    });
    return [...map.entries()];
  }, [filtered]);

  return (
    <dialog
      ref={dialogRef}
      className="app-dialog cmd-dialog"
      data-lenis-prevent
      aria-label="Command palette"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="cmd-input-wrap">
        <Search size={17} strokeWidth={1.9} style={{ color: 'var(--mute)' }} aria-hidden="true" />
        <input
          ref={inputRef}
          id="command-palette-search"
          name="command-palette-search"
          type="search"
          className="cmd-input"
          placeholder="Jump to section, open case study, copy email..."
          aria-label="Search commands and projects"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={handleKeyDown}
        />
      </div>

      <div className="cmd-list" data-lenis-prevent role="listbox" aria-label="Available commands">
        {grouped.length === 0 ? (
          <p style={{ padding: '20px 14px', fontSize: '0.9rem', color: 'var(--mute)' }}>
            No matches for “{query}”.
          </p>
        ) : (
          grouped.map(([groupName, entries]) => (
            <div key={groupName}>
              <div className="cmd-group-label">{groupName}</div>
              {entries.map(({ item, idx }) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={idx === selected}
                  className={`cmd-item${idx === selected ? ' is-selected' : ''}`}
                  onMouseEnter={() => setSelected(idx)}
                  onClick={() => runAction(item)}
                >
                  <span>{item.label}</span>
                  <span className="cmd-item-sub">{item.sub}</span>
                </button>
              ))}
            </div>
          ))
        )}
      </div>

      <div className="cmd-hint">
        <span>↑↓ navigate · Enter select</span>
        <span>Esc close</span>
      </div>
    </dialog>
  );
}
