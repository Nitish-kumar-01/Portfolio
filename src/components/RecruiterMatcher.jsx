import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Sparkles, X } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const PRESET_ROLES = [
  { id: 'all', label: 'Full Portfolio', keywords: '' },
  {
    id: 'backend',
    label: 'Backend SDE',
    keywords: 'node.js express.js mongodb rest apis jwt redis docker system design',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack (MERN)',
    keywords: 'react.js node.js express.js mongodb tailwind css socket.io razorpay',
  },
  {
    id: 'systems',
    label: 'Systems / C++',
    keywords: 'c++ stl operating systems dynamic programming oop dsa',
  },
];

export default function RecruiterMatcher({ onFilterTech }) {
  const [expanded, setExpanded] = useState(false);
  const [activePreset, setActivePreset] = useState('all');
  const [customJd, setCustomJd] = useState('');

  const effectiveText = (
    customJd.trim() || PRESET_ROLES.find((r) => r.id === activePreset)?.keywords || ''
  ).toLowerCase();

  const allSkills = useMemo(() => portfolio.skills.flatMap((g) => g.items), []);

  const matchResult = useMemo(() => {
    if (!effectiveText) return null;

    const matchedSkills = allSkills.filter((skill) => {
      const normalized = skill.toLowerCase().replace('.js', '');
      return (
        effectiveText.includes(skill.toLowerCase()) ||
        (normalized.length > 2 && effectiveText.includes(normalized))
      );
    });

    const matchedProjects = portfolio.projects.filter((p) => {
      const haystack = `${p.name} ${p.subtitle} ${p.oneLiner} ${p.tech.join(' ')}`.toLowerCase();
      return matchedSkills.some((s) => haystack.includes(s.toLowerCase())) ||
        effectiveText.split(/\s+/).some((w) => w.length > 3 && haystack.includes(w));
    });

    return {
      skills: matchedSkills.slice(0, 8),
      projects: matchedProjects.length ? matchedProjects : portfolio.projects,
    };
  }, [effectiveText, allSkills]);

  return (
    <div className="rounded-2xl border border-line bg-surface/90 p-4 shadow-lg backdrop-blur-md sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="rounded-xl bg-cyan-500/15 p-2 text-accent">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent">
              For Recruiters
            </p>
            <h2 className="font-heading text-sm font-bold text-ink sm:text-base">
              Hiring? Tailor this portfolio to your role
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="rounded-xl border border-strong bg-elevated px-3 py-1.5 font-mono text-xs font-medium text-ink transition hover:border-cyan-400/50"
        >
          {expanded ? 'Hide Matcher' : '+ Paste JD / Role'}
        </button>
      </div>

      {/* Role Quick Pills */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {PRESET_ROLES.map((role) => (
          <button
            key={role.id}
            type="button"
            onClick={() => {
              setActivePreset(role.id);
              setCustomJd('');
              onFilterTech?.(null);
            }}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs transition ${
              activePreset === role.id && !customJd
                ? 'bg-cyan-500 font-semibold text-zinc-950'
                : 'border border-line bg-elevated text-muted hover:text-ink'
            }`}
          >
            {role.label}
          </button>
        ))}
      </div>

      {expanded && (
        <div className="mt-3 space-y-2 border-t border-line pt-3">
          <div className="flex items-center justify-between">
            <label htmlFor="jd-input" className="font-mono text-[11px] text-muted">
              Paste job description keywords (instant client-side match):
            </label>
            {customJd && (
              <button
                type="button"
                onClick={() => setCustomJd('')}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:underline"
              >
                <X className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
          <textarea
            id="jd-input"
            rows={2}
            value={customJd}
            onChange={(e) => setCustomJd(e.target.value)}
            placeholder="e.g., Node.js, Express, MongoDB, JWT, Socket.IO, Redis, Docker, C++..."
            className="w-full rounded-xl border border-line bg-elevated px-3 py-2 font-mono text-xs text-ink placeholder:text-subtle focus:border-cyan-400 focus:outline-none"
          />
        </div>
      )}

      {/* Tailored Match Output */}
      {matchResult && (
        <div className="mt-3 rounded-xl border border-cyan-500/25 bg-elevated/70 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Briefcase className="h-3.5 w-3.5" />
              <span>
                {matchResult.skills.length} matching skills · {matchResult.projects.length}{' '}
                relevant projects
              </span>
            </span>
          </div>

          {matchResult.skills.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {matchResult.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => onFilterTech?.(skill)}
                  className="rounded-md border border-cyan-500/35 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] text-accent hover:bg-cyan-500/20"
                >
                  ✓ {skill}
                </button>
              ))}
            </div>
          )}

          <div className="mt-2.5 flex flex-wrap gap-2">
            {matchResult.projects.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-[11px] font-semibold text-ink hover:border-cyan-400/50"
              >
                <span>{p.name}</span>
                <ArrowRight className="h-3 w-3 text-accent" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
