import { useEffect, useState } from 'react';
import { Activity, Award, ExternalLink, Trophy } from 'lucide-react';
import portfolio from '../data/portfolio.json';

function RatingSparkline({ points, accent }) {
  const safePoints =
    Array.isArray(points) && points.length >= 2
      ? points
      : [0.68, 0.74, 0.72, 0.81, 0.86, 0.92, 0.96, 1.0];

  const min = Math.min(...safePoints);
  const max = Math.max(...safePoints);
  const span = max - min || 1;
  const width = 200;
  const height = 40;

  const coords = safePoints
    .map((val, idx) => {
      const x = (idx / (safePoints.length - 1)) * width;
      const y = height - 6 - ((val - min) / span) * (height - 12);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-10 w-full overflow-visible"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={accent}
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        points={coords}
      />
    </svg>
  );
}

export default function CompetitiveStats({ compact = false }) {
  const [platforms, setPlatforms] = useState(portfolio.competitiveProgramming.platforms);
  const [loading, setLoading] = useState(true);
  const [hasLiveSync, setHasLiveSync] = useState(false);

  const gridHighlight = portfolio.achievements[0];
  const bnyHighlight = portfolio.achievements[1];

  useEffect(() => {
    let active = true;
    fetch('/api/cp-stats')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('CP fetch skipped'))))
      .then((data) => {
        if (!active || !Array.isArray(data?.platforms)) return;
        setPlatforms(data.platforms);
        setHasLiveSync(data.platforms.some((p) => p.source === 'live'));
      })
      .catch(() => {
        // Keep verified resume fallback silently
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="cp-stats" className={compact ? '' : 'border-b-2 border-line py-16 sm:py-20'}>
      <div className={compact ? '' : 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'}>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="nb-section-label">cp-stats.md · Achievements</span>
            <h2 className="mt-1 font-heading text-xl font-bold text-ink sm:text-2xl">
              Competitive Programming &amp; Contests
            </h2>
          </div>

          <div className="nb-tag inline-flex items-center gap-2 self-start bg-elevated px-3 py-1 font-mono text-[11px] text-muted">
            <Activity className="h-3.5 w-3.5" style={{ color: 'var(--tn-green)' }} />
            <span>
              {loading
                ? 'Syncing...'
                : hasLiveSync
                  ? 'Live Platform Sync'
                  : 'Verified Resume Snapshot'}
            </span>
          </div>
        </div>

        {/* Hackathon Spotlights (Flipkart GRID 8.0 & BNY Hackathon) */}
        <div className="mb-5 grid gap-4 md:grid-cols-2">
          {[gridHighlight, bnyHighlight].map((item) => (
            <div
              key={item.title}
              className="nb-card-sm flex flex-col justify-between gap-3 p-4 sm:p-5"
              style={{ borderColor: 'var(--tn-yellow)' }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="border-2 p-2"
                  style={{ borderColor: 'var(--tn-yellow)', color: 'var(--tn-yellow)' }}
                >
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-sm font-bold text-ink sm:text-base">
                      {item.title}
                    </h3>
                    <span
                      className="nb-tag px-2 py-0.5 font-mono"
                      style={{ borderColor: 'var(--tn-yellow)', color: 'var(--tn-yellow)' }}
                    >
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CP Platform Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {platforms.map((p) => (
            <div key={p.id} className="nb-card-sm flex flex-col p-5">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-muted">
                    {p.name}
                  </span>
                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className="nb-tag px-2 py-0.5 font-mono"
                      style={{
                        borderColor: p.accent,
                        color: p.accent,
                        backgroundColor: 'var(--bg-surface-elevated)',
                      }}
                    >
                      {p.badge}
                    </span>
                    {p.handle && (
                      <span className="font-mono text-xs text-subtle">@{p.handle}</span>
                    )}
                  </div>
                </div>

                {p.profileUrl && (
                  <a
                    href={p.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name} profile`}
                    className="border border-line p-1.5 text-muted hover:border-[var(--tn-blue)] hover:text-ink"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-3xl font-bold text-ink">{p.maxRating}</span>
                  <span className="font-mono text-xs text-subtle">Max</span>
                </div>
                {p.solvedCount && (
                  <span className="font-mono text-xs font-bold" style={{ color: 'var(--tn-green)' }}>
                    {p.solvedCount} solved
                  </span>
                )}
              </div>

              <div className="mt-3 border border-line bg-elevated/50 px-3 py-2">
                {loading ? (
                  <div className="h-10 w-full animate-pulse bg-elevated" />
                ) : (
                  <RatingSparkline points={p.history} accent={p.accent} />
                )}
              </div>

              <ul className="mt-4 space-y-1.5 border-t-2 border-line pt-3 text-xs leading-relaxed text-muted">
                {p.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Award className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: p.accent }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
