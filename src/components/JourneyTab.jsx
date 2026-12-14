import { useState } from 'react';
import { Tag } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const BADGE_COLORS = {
  green: 'var(--tn-green)',
  yellow: 'var(--tn-yellow)',
  blue: 'var(--tn-blue)',
  purple: 'var(--tn-purple)',
  orange: 'var(--tn-orange)',
  cyan: 'var(--tn-cyan)',
};

const CATEGORIES = ['All', 'Internship', 'Hackathon', 'Achievement', 'Leadership', 'Education'];

export default function JourneyTab() {
  const [filter, setFilter] = useState('All');

  const items = portfolio.journey.filter(
    (item) => filter === 'All' || item.category === filter
  );

  return (
    <section id="journey" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="nb-section-label">journey.md · School to College &amp; Beyond</span>
          <h2 className="mt-1 font-heading text-xl font-bold text-ink">
            Education, Hackathons, Internships &amp; Milestones
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className="nb-shadow-sm cursor-pointer border-2 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider transition"
                style={{
                  borderColor: active ? 'var(--tn-blue)' : 'var(--border-subtle)',
                  color: active ? '#000' : 'var(--text-secondary)',
                  backgroundColor: active ? 'var(--tn-blue)' : 'var(--bg-surface)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="relative space-y-4 border-l-2 border-line pl-4 sm:pl-6">
        {items.map((item) => {
          const badgeColor = BADGE_COLORS[item.badgeColor] || 'var(--tn-blue)';

          return (
            <article key={item.id} className="nb-card-sm relative p-4 sm:p-5">
              {/* Timeline Square Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[23px] top-6 h-3 w-3 border-2 border-black sm:-left-[31px]"
                style={{ backgroundColor: badgeColor }}
              />

              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading text-base font-bold text-ink sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-muted">{item.meta}</p>
                </div>

                {item.badge && (
                  <span
                    className="shrink-0 border-2 px-2.5 py-0.5 font-mono text-[11px] font-bold"
                    style={{
                      borderColor: badgeColor,
                      color: badgeColor,
                      backgroundColor: 'var(--bg-surface-elevated)',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="mt-2">
                <span className="nb-tag inline-block bg-elevated px-2 py-0.5 font-mono text-subtle">
                  {item.category}
                </span>
              </div>

              {item.description && (
                <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.description}
                </p>
              )}

              {Array.isArray(item.bullets) && (
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono font-bold" style={{ color: 'var(--tn-blue)' }}>
                        →
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {Array.isArray(item.tags) && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="nb-tag inline-flex items-center gap-1 bg-elevated px-2 py-0.5 font-mono text-muted"
                    >
                      <Tag className="h-2.5 w-2.5 opacity-70" />
                      <span>{t}</span>
                    </span>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
