import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import portfolio from '../data/portfolio.json';

export default function Footer({ onOpenTerminal }) {
  const { identity } = portfolio;

  return (
    <footer className="relative z-10 border-t border-line bg-surface/50 py-8 print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-mono">
          <span className="font-semibold text-ink">{identity.name}</span>
          <span>·</span>
          <span>IIT (BHU) Varanasi &apos;27</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={identity.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition hover:text-ink"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={identity.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition hover:text-ink"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${identity.email}`}
            aria-label="Email"
            className="transition hover:text-ink"
          >
            <Mail className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-accent transition hover:border-cyan-400/50"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>Terminal</span>
          </button>
          <span className="hidden font-mono text-subtle sm:inline">
            Press <kbd className="rounded border border-line px-1.5 py-0.5">Ctrl+K</kbd> to navigate
          </span>
        </div>
      </div>
    </footer>
  );
}
