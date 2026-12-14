import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, X } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const PRESET_ROLES = [
  { id: 'all', label: 'Full portfolio', keywords: '' },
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
      return (
        matchedSkills.some((s) => haystack.includes(s.toLowerCase())) ||
        effectiveText.split(/\s+/).some((w) => w.length > 3 && haystack.includes(w))
      );
    });

    return {
      skills: matchedSkills.slice(0, 8),
      projects: matchedProjects.length ? matchedProjects : portfolio.projects,
    };
  }, [effectiveText, allSkills]);

  return (
    <div className="border-2 border-dashed border-line bg-elevated/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="nb-section-label">For recruiters</span>
          <h2 className="mt-1 font-heading text-sm font-bold text-ink sm:text-base">
            Hiring? Tailor this portfolio
          </h2>
          <p className="text-xs text-muted">
            Pick a target role or paste a job description to highlight relevant projects and skills.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label="Toggle job description input"
          className="nb-shadow-sm flex h-8 w-8 items-center justify-center border-2 border-line bg-surface font-mono text-base font-bold text-ink transition hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)]"
        >
          {expanded ? '−' : '+'}
        </button>
      </div>

      {/* Role Quick Pills */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {PRESET_ROLES.map((role) => {
          const active = activePreset === role.id && !customJd;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => {
                setActivePreset(role.id);
                setCustomJd('');
                onFilterTech?.(null);
              }}
              className="nb-shadow-sm cursor-pointer border-2 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider transition"
              style={{
                borderColor: active ? 'var(--tn-blue)' : 'var(--border-subtle)',
                color: active ? '#000' : 'var(--text-secondary)',
                backgroundColor: active ? 'var(--tn-blue)' : 'var(--bg-surface)',
              }}
            >
              {role.label}
            </button>
          );
        })}
      </div>

      {expanded && (
        <div className="mt-3 space-y-2 border-t-2 border-line pt-3">
          <div className="flex items-center justify-between">
            <label htmlFor="jd-input" className="font-mono text-[11px] text-muted">
              Paste job description keywords:
            </label>
            {customJd && (
              <button
                type="button"
                onClick={() => setCustomJd('')}
                className="inline-flex items-center gap-1 font-mono text-[11px] underline"
                style={{ color: 'var(--tn-blue)' }}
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
            className="w-full border-2 border-line bg-surface px-3 py-2 font-mono text-xs text-ink placeholder:text-subtle focus:border-[var(--tn-blue)] focus:outline-none"
          />
        </div>
      )}

      {/* Tailored Match Output */}
      {matchResult && (
        <div className="mt-3 border-2 border-line bg-surface p-3">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold"
            style={{ color: 'var(--tn-green)' }}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>
              {matchResult.skills.length} matching skills · {matchResult.projects.length} relevant
              projects
            </span>
          </span>

          {matchResult.skills.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {matchResult.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => onFilterTech?.(skill)}
                  className="nb-tag cursor-pointer px-2 py-0.5 font-mono"
                  style={{
                    borderColor: 'var(--tn-blue)',
                    color: 'var(--tn-blue)',
                    backgroundColor: 'var(--bg-surface-elevated)',
                  }}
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
                className="nb-shadow-sm inline-flex items-center gap-1 border-2 border-line bg-elevated px-2.5 py-1 font-mono text-[11px] font-bold text-ink hover:border-[var(--tn-blue)]"
              >
                <span>{p.name}</span>
                <ArrowRight className="h-3 w-3" style={{ color: 'var(--tn-blue)' }} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
