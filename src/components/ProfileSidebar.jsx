import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquarePlus,
  Terminal,
} from 'lucide-react';
import portfolio from '../data/portfolio.json';
import { trackEvent } from '../utils/analytics';

const STACK_CHIPS = [
  { name: 'C++', group: 'language' },
  { name: 'JavaScript', group: 'language' },
  { name: 'SQL', group: 'language' },
  { name: 'React.js', group: 'framework' },
  { name: 'Node.js', group: 'framework' },
  { name: 'Express.js', group: 'framework' },
  { name: 'Socket.IO', group: 'framework' },
  { name: 'Tailwind CSS', group: 'framework' },
  { name: 'MongoDB', group: 'database' },
  { name: 'Redis', group: 'database' },
  { name: 'Docker', group: 'infra' },
  { name: 'Vercel', group: 'infra' },
];

const GROUP_STYLES = {
  language: 'border-cyan-500/35 text-accent bg-cyan-500/10',
  framework: 'border-purple-500/35 text-purple-300 bg-purple-500/10',
  database: 'border-emerald-500/35 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10',
  infra: 'border-amber-500/35 text-amber-700 dark:text-amber-300 bg-amber-500/10',
};

const HIGHLIGHTS = [
  { metric: 'Semifinalist', label: 'Flipkart GRID 8.0 (1.65L+)' },
  { metric: '1,980 Peak', label: 'LeetCode Knight' },
  { metric: '1,646 Peak', label: 'Codeforces Expert' },
  { metric: '1,842 Peak', label: 'CodeChef 4★' },
  { metric: 'Rank #108', label: 'CodeChef Starters 247' },
  { metric: 'Rank #655', label: 'LeetCode Weekly 510' },
  { metric: '8.46 CGPA', label: 'IIT (BHU) Varanasi' },
];

const INTERESTS = [
  'Backend & API Architecture',
  'Real-Time Systems (WebSockets)',
  'Distributed Systems & Caching',
  'Data Structures & Algorithms',
];

export default function ProfileSidebar({
  selectedTech,
  onSelectTech,
  onOpenMessageModal,
  onOpenTerminal,
}) {
  const [copied, setCopied] = useState(false);
  const { identity } = portfolio;

  const copyEmail = () => {
    navigator.clipboard?.writeText(identity.email);
    trackEvent('email_copy', { location: 'sidebar' });
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
      {/* 1. Identity Card */}
      <div className="rounded-2xl border border-line bg-surface/90 p-5 shadow-lg backdrop-blur-md">
        <div className="flex items-start gap-3.5">
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-strong bg-elevated font-mono text-xl font-bold text-accent shadow-inner">
            NK
            <span
              title="Open to Full-Time SDE Roles"
              className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-surface bg-emerald-500"
            />
          </div>

          <div className="min-w-0">
            <h1 className="font-heading text-2xl font-bold tracking-tight text-ink">
              {identity.name}
            </h1>
            <p className="font-mono text-xs text-accent">Software Developer · IIT (BHU)</p>
            <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-muted">
              <MapPin className="h-3 w-3 shrink-0" />
              <span>Varanasi, India</span>
            </p>
          </div>
        </div>

        <p className="mt-4 rounded-xl border border-line bg-elevated/60 px-3 py-2 font-mono text-xs italic text-muted">
          &quot;I build secure backends &amp; fast systems.&quot;
        </p>

        {/* Status Pill */}
        <div className="mt-3 inline-flex w-full items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Open to Full-Time SDE</span>
          </span>
          <span>2027 Batch</span>
        </div>

        {/* Contact Email Quick Copy */}
        <button
          type="button"
          onClick={copyEmail}
          className="mt-3 flex w-full items-center justify-between rounded-xl border border-line bg-elevated/70 px-3 py-2 font-mono text-xs text-ink transition hover:border-strong"
        >
          <span className="flex items-center gap-2 truncate">
            <Mail className="h-3.5 w-3.5 shrink-0 text-accent" />
            <span className="truncate">{identity.email}</span>
          </span>
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0 text-subtle" />
          )}
        </button>

        {/* Primary Action Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Link
            to="/resume"
            onClick={() => trackEvent('resume_cta_click', { location: 'sidebar' })}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-strong bg-elevated px-3 py-2.5 text-xs font-semibold text-ink transition hover:border-cyan-400/50"
          >
            <FileText className="h-3.5 w-3.5 text-accent" />
            <span>View Resume</span>
          </Link>

          <button
            type="button"
            onClick={onOpenMessageModal}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-500 px-3 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-400"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            <span>Send Message</span>
          </button>
        </div>

        {/* Socials */}
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
            Socials
          </span>
          <div className="flex items-center gap-2">
            <a
              href={identity.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-line bg-elevated p-2 text-muted transition hover:border-strong hover:text-ink"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={identity.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-line bg-elevated p-2 text-muted transition hover:border-strong hover:text-ink"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label="Open Terminal"
              className="rounded-lg border border-line bg-elevated p-2 text-accent transition hover:border-strong"
            >
              <Terminal className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Tech Stack Bento */}
      <div className="rounded-2xl border border-line bg-surface/90 p-5 shadow-lg backdrop-blur-md">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
            Tech Stack
          </h2>
          {selectedTech && (
            <button
              type="button"
              onClick={() => onSelectTech(null)}
              className="font-mono text-[11px] text-accent hover:underline"
            >
              Clear filter
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STACK_CHIPS.map((chip) => {
            const active = selectedTech === chip.name;
            return (
              <button
                key={chip.name}
                type="button"
                onClick={() => onSelectTech(active ? null : chip.name)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                  active
                    ? 'border-cyan-400 bg-cyan-500 font-semibold text-zinc-950'
                    : `${GROUP_STYLES[chip.group]} hover:opacity-90`
                }`}
              >
                {chip.name}
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap gap-3 border-t border-line pt-2.5 font-mono text-[10px] text-subtle">
          <span className="text-accent">● language</span>
          <span className="text-purple-400">● framework</span>
          <span className="text-emerald-500">● database</span>
          <span className="text-amber-400">● infra</span>
        </div>
      </div>

      {/* 3. Highlights Marquee */}
      <div className="overflow-hidden rounded-2xl border border-line bg-surface/90 p-4 shadow-lg backdrop-blur-md">
        <h2 className="mb-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink">
          Highlights
        </h2>
        <div className="overflow-hidden">
          <div className="animate-marquee gap-3">
            {[...HIGHLIGHTS, ...HIGHLIGHTS].map((h, i) => (
              <div
                key={`${h.metric}-${i}`}
                className="flex shrink-0 items-center gap-2 rounded-xl border border-line bg-elevated px-3 py-1.5 font-mono text-xs"
              >
                <span className="font-bold text-accent">{h.metric}</span>
                <span className="text-subtle">—</span>
                <span className="text-muted">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Interests */}
      <div className="rounded-2xl border border-line bg-surface/90 p-5 shadow-lg backdrop-blur-md">
        <h2 className="mb-3 font-heading text-xs font-bold uppercase tracking-wider text-ink">
          Interests
        </h2>
        <ul className="space-y-1.5 font-mono text-xs text-muted">
          {INTERESTS.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="text-accent">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
