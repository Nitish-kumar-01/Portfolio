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

const GROUP_COLORS = {
  language: 'var(--tn-blue)',
  framework: 'var(--tn-purple)',
  database: 'var(--tn-green)',
  infra: 'var(--tn-orange)',
};

const HIGHLIGHTS = [
  { metric: '2nd Place', label: 'BNY Hackathon Finalist' },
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
  'System Design & Databases',
  'Data Structures & Algorithms',
];

export default function ProfileSidebar({
  selectedTech,
  onSelectTech,
  onOpenMessageModal,
  onOpenTerminal,
}) {
  const [copied, setCopied] = useState(false);
  const [avatarStep, setAvatarStep] = useState(0); // 0: /profile.jpg -> 1: GitHub avatar -> 2: NK monogram
  const { identity } = portfolio;

  const copyEmail = () => {
    navigator.clipboard?.writeText(identity.email);
    trackEvent('email_copy', { location: 'sidebar' });
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <aside className="flex w-full shrink-0 flex-col gap-4 lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:w-72 lg:self-start lg:overflow-y-auto no-scrollbar xl:w-80">
      {/* 1. Profile Card (.nb-card with h-1 accent top bar) */}
      <div className="nb-card flex shrink-0 flex-col gap-4 p-4 sm:p-5">
        <div className="-mx-4 -mt-4 mb-0 h-1.5 sm:-mx-5 sm:-mt-5" style={{ background: 'var(--tn-blue)' }} />

        <div className="flex items-center gap-3.5 pt-1">
          <div
            className="nb-shadow-sm relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden border-2 bg-elevated font-mono text-lg font-bold"
            style={{ borderColor: 'var(--tn-blue)', color: 'var(--tn-blue)' }}
          >
            {avatarStep === 0 && (
              <img
                src="/profile.jpg"
                alt={identity.name}
                width={64}
                height={64}
                onError={() => setAvatarStep(1)}
                className="h-full w-full object-cover object-top"
              />
            )}
            {avatarStep === 1 && (
              <img
                src="https://avatars.githubusercontent.com/u/186460983?v=4"
                alt={identity.name}
                width={64}
                height={64}
                onError={() => setAvatarStep(2)}
                className="h-full w-full object-cover object-top"
              />
            )}
            {avatarStep === 2 && <span>NK</span>}
            <span
              title="Open to Full-Time SDE Roles (2027 Batch)"
              className="absolute bottom-0.5 right-0.5 h-3 w-3 border border-black"
              style={{ backgroundColor: 'var(--tn-green)' }}
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-xl font-bold leading-tight text-ink">
              {identity.name}
            </h1>
            <p className="font-mono text-xs font-semibold" style={{ color: 'var(--tn-blue)' }}>
              Software Developer
            </p>
            <p className="mt-0.5 flex items-center gap-1 font-mono text-[11px] text-muted">
              <MapPin className="h-3 w-3 shrink-0" />
              <span>Varanasi, India</span>
            </p>
          </div>
        </div>

        <p className="font-mono text-xs leading-relaxed text-muted">
          I build systems that stay fast under pressure.
        </p>

        {/* Status + Contact Box */}
        <div className="nb-card-sm flex shrink-0 flex-col gap-2 px-3.5 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <span
              className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider"
              style={{ color: 'var(--tn-green)' }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full animate-ping opacity-75"
                  style={{ backgroundColor: 'var(--tn-green)' }}
                />
                <span
                  className="relative inline-flex h-2 w-2"
                  style={{ backgroundColor: 'var(--tn-green)' }}
                />
              </span>
              <span>Open to Full-Time SDE</span>
            </span>
            <span className="font-mono text-[10px] text-subtle">&apos;27</span>
          </div>

          <button
            type="button"
            onClick={copyEmail}
            className="flex items-center justify-between gap-2 text-left font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            <span className="flex items-center gap-1.5 truncate">
              <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--tn-blue)' }} />
              <span className="truncate">{identity.email}</span>
            </span>
            {copied ? (
              <Check className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--tn-green)' }} />
            ) : (
              <Copy className="h-3 w-3 shrink-0 opacity-70" />
            )}
          </button>
        </div>

        {/* Neo-Brutalist Action Buttons */}
        <div className="flex flex-col gap-2.5">
          <Link
            to="/resume"
            onClick={() => trackEvent('resume_cta_click', { location: 'sidebar' })}
            className="nb-shadow-sm flex items-center justify-center gap-2 border-2 bg-surface px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all hover:-translate-x-[2px] hover:-translate-y-[2px]"
            style={{ borderColor: 'var(--tn-blue)', color: 'var(--tn-blue)' }}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>View Resume</span>
          </Link>

          <button
            type="button"
            onClick={onOpenMessageModal}
            className="nb-shadow-sm flex w-full items-center justify-center gap-2 border-2 px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all hover:-translate-x-[2px] hover:-translate-y-[2px]"
            style={{
              borderColor: 'var(--tn-purple)',
              color: 'var(--tn-purple)',
              backgroundColor: 'rgba(187, 154, 247, 0.08)',
            }}
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            <span>Send a message</span>
          </button>
        </div>

        {/* Square Social Icon Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-line pt-3">
          <span className="nb-section-label">Socials</span>
          <div className="flex flex-wrap gap-2">
            <a
              href={identity.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="nb-shadow-sm flex h-9 w-9 items-center justify-center border-2 border-line bg-elevated text-muted transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={identity.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="nb-shadow-sm flex h-9 w-9 items-center justify-center border-2 border-line bg-elevated text-muted transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${identity.email}`}
              aria-label="Email"
              className="nb-shadow-sm flex h-9 w-9 items-center justify-center border-2 border-line bg-elevated text-muted transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label="Open Terminal"
              className="nb-shadow-sm flex h-9 w-9 items-center justify-center border-2 border-line bg-elevated text-muted transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:border-[var(--tn-purple)] hover:text-[var(--tn-purple)]"
            >
              <Terminal className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Tech Stack Bento Card */}
      <div className="nb-card flex shrink-0 flex-col gap-3 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <span className="nb-section-label">Tech Stack</span>
          {selectedTech && (
            <button
              type="button"
              onClick={() => onSelectTech(null)}
              className="cursor-pointer font-mono text-[11px] underline underline-offset-4"
              style={{ color: 'var(--tn-blue)' }}
            >
              Show all
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STACK_CHIPS.map((chip) => {
            const active = selectedTech === chip.name;
            const c = GROUP_COLORS[chip.group];
            return (
              <button
                key={chip.name}
                type="button"
                onClick={() => onSelectTech(active ? null : chip.name)}
                className="nb-tag cursor-pointer px-2 py-0.5 font-mono transition-all hover:-translate-y-[1px]"
                style={{
                  borderColor: active ? c : undefined,
                  color: active ? '#000' : c,
                  backgroundColor: active ? c : 'var(--bg-surface-elevated)',
                }}
              >
                {chip.name}
              </button>
            );
          })}
        </div>

        <div className="mt-0.5 flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10px]">
          <span style={{ color: 'var(--tn-blue)' }}>language</span>
          <span style={{ color: 'var(--tn-purple)' }}>framework</span>
          <span style={{ color: 'var(--tn-orange)' }}>infra</span>
          <span style={{ color: 'var(--tn-green)' }}>database</span>
        </div>
      </div>

      {/* 3. Highlights Marquee Card */}
      <div className="nb-card block shrink-0 overflow-hidden py-3">
        <div className="px-3 pb-2 sm:px-4">
          <span className="nb-section-label">Highlights</span>
        </div>
        <div className="overflow-hidden">
          <div className="animate-marquee">
            {[...HIGHLIGHTS, ...HIGHLIGHTS].map((h, i) => (
              <span
                key={`${h.metric}-${i}`}
                className="nb-shadow-sm mr-3 inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-line bg-elevated px-3 py-1.5 font-mono text-xs"
              >
                <span className="font-bold" style={{ color: 'var(--tn-yellow)' }}>
                  {h.metric}
                </span>
                <span className="text-subtle">—</span>
                <span className="text-ink">{h.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Interests Card (Dashed Neo-Brutalist Box) */}
      <div className="flex shrink-0 flex-col gap-3 border border-dashed border-line bg-surface p-4">
        <span className="nb-section-label">Interests</span>
        <div className="flex flex-col gap-1.5">
          {INTERESTS.map((item) => (
            <div key={item} className="flex items-center gap-2 font-mono text-xs text-muted">
              <span style={{ color: 'var(--tn-blue)' }}>→</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
