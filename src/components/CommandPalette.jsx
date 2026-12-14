import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import portfolio from '../data/portfolio.json';
import { useTheme } from '../context/useTheme';

export default function CommandPalette({ open, onClose, onOpenTerminal }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const jumpToHash = (hash) => {
    onClose();
    navigate('/' + hash);
    setTimeout(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const actions = [
    {
      id: 'about',
      label: 'Jump to About & Education',
      category: 'Section',
      icon: ArrowRight,
      run: () => jumpToHash('#about'),
    },
    {
      id: 'experience',
      label: 'Jump to Experience & PORs',
      category: 'Section',
      icon: ArrowRight,
      run: () => jumpToHash('#experience'),
    },
    {
      id: 'projects',
      label: 'Jump to Projects (Vercel Showcase)',
      category: 'Section',
      icon: FolderGit2,
      run: () => jumpToHash('#projects'),
    },
    {
      id: 'cp-stats',
      label: 'Jump to Competitive Programming Stats',
      category: 'Section',
      icon: Code2,
      run: () => jumpToHash('#cp-stats'),
    },
    ...portfolio.projects.map((p) => ({
      id: `project-${p.slug}`,
      label: `Open Case Study: ${p.name} (${p.subtitle})`,
      category: 'Case Study',
      icon: FolderGit2,
      run: () => {
        onClose();
        navigate(`/projects/${p.slug}`);
      },
    })),
    {
      id: 'resume',
      label: 'Open Resume Preview / Download PDF',
      category: 'Action',
      icon: FileText,
      run: () => {
        onClose();
        navigate('/resume');
      },
    },
    {
      id: 'copy-email',
      label: copied ? 'Copied: nitishkumarnh45@gmail.com' : 'Copy Email (nitishkumarnh45@gmail.com)',
      category: 'Contact',
      icon: Copy,
      run: () => {
        navigator.clipboard?.writeText(portfolio.identity.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      },
    },
    {
      id: 'contact',
      label: 'Go to Contact Form',
      category: 'Contact',
      icon: Mail,
      run: () => jumpToHash('#contact'),
    },
    {
      id: 'terminal',
      label: 'Open Interactive Developer Terminal',
      category: 'Easter Egg',
      icon: Terminal,
      run: () => {
        onClose();
        onOpenTerminal?.();
      },
    },
    {
      id: 'theme',
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      category: 'Preferences',
      icon: theme === 'dark' ? Sun : Moon,
      run: () => {
        toggleTheme();
        onClose();
      },
    },
  ];

  const filtered = actions.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase().trim())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 p-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-strong bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search className="h-4 w-4 text-muted" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a section, project, or action..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-subtle focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md p-1 text-muted hover:bg-elevated hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-muted">
              No matching commands found.
            </li>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={item.run}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-ink transition hover:bg-elevated focus:bg-elevated focus:outline-none"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-accent" />
                      <span>{item.label}</span>
                    </span>
                    <span className="font-mono text-[11px] text-subtle">{item.category}</span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
