import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Command, FileText, Menu, Palette, X } from 'lucide-react';
import { useTheme } from '../context/useTheme';
import { THEMES } from '../context/themeStore';

const NAV_ITEMS = [
  { label: 'About', hash: '#about' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Projects', hash: '#projects' },
  { label: 'CP Stats', hash: '#cp-stats' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Contact', hash: '#contact' },
];

export default function Navbar({ onOpenCommand }) {
  const { theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const currentTheme = THEMES.find((t) => t.id === theme) || THEMES[0];

  const handleNavClick = (hash) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-xl print:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-lg font-heading text-lg font-bold tracking-tight text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-strong bg-surface font-mono text-sm font-semibold text-accent shadow-sm transition group-hover:border-cyan-400/50">
            NK
          </span>
          <span>Nitish Kumar</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleNavClick(item.hash)}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted transition hover:bg-elevated hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="hidden items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-xs text-muted transition hover:border-strong hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5" />
            <span>K</span>
          </button>

          {/* Multi-Theme Picker */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setThemeMenuOpen((v) => !v)}
              aria-label="Choose color theme"
              aria-expanded={themeMenuOpen}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-xs text-ink transition hover:border-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: currentTheme.swatch }}
              />
              <span className="hidden sm:inline">{currentTheme.label}</span>
              <Palette className="h-3.5 w-3.5 text-muted sm:hidden" />
            </button>

            {themeMenuOpen && (
              <div
                onMouseLeave={() => setThemeMenuOpen(false)}
                className="absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border border-strong bg-surface p-1.5 shadow-2xl"
              >
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTheme(t.id);
                      setThemeMenuOpen(false);
                    }}
                    className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left font-mono text-xs transition ${
                      theme === t.id
                        ? 'bg-elevated font-semibold text-accent'
                        : 'text-muted hover:bg-elevated/60 hover:text-ink'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: t.swatch }}
                    />
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-1.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-line bg-surface px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleNavClick(item.hash)}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-muted hover:bg-elevated hover:text-ink"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommand();
              }}
              className="mt-1 flex items-center justify-between rounded-lg border border-line bg-elevated px-3 py-2 font-mono text-xs text-muted"
            >
              <span>Quick Jump Palette</span>
              <span>Ctrl / ⌘ + K</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
