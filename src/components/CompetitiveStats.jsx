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
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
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
    <section
      id="cp-stats"
      className={compact ? 'p-6' : 'border-b border-line py-16 sm:py-20'}
    >
      <div className={compact ? '' : 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'}>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              04 / Competitive Programming &amp; Achievements
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Algorithmic speed &amp; national recognition
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted">
            <Activity className="h-3.5 w-3.5 text-emerald-400" />
            <span>
              {loading
                ? 'Syncing platform metrics...'
                : hasLiveSync
                  ? 'Live Platform Sync Active'
                  : 'Verified Resume Snapshot'}
            </span>
          </div>
        </div>

        {/* Flipkart GRID 8.0 Spotlight */}
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-amber-500/35 bg-gradient-to-r from-amber-500/10 via-surface to-cyan-500/10 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-amber-500/20 p-3 text-amber-600 dark:text-amber-400">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-lg font-bold text-ink">{gridHighlight.title}</h3>
                <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
                  {gridHighlight.year}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{gridHighlight.detail}</p>
            </div>
          </div>
          <div className="shrink-0 font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
            Top National Tier · 1.65L+ Participants
          </div>
        </div>

        {/* CP Platform Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {platforms.map((p) => (
            <div
              key={p.id}
              className="flex flex-col rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-0.5 hover:border-strong"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-muted">
                    {p.name}
                  </span>
                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className="rounded-md px-2.5 py-0.5 font-mono text-xs font-semibold"
                      style={{
                        backgroundColor: `${p.accent}20`,
                        color: p.accent,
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
                    className="rounded-lg border border-line p-1.5 text-muted transition hover:text-ink"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-bold text-ink">{p.maxRating}</span>
                  <span className="font-mono text-xs text-subtle">Max Rating</span>
                </div>
                {p.solvedCount && (
                  <span className="font-mono text-xs text-emerald-400">
                    {p.solvedCount} solved
                  </span>
                )}
              </div>

              {/* Sparkline Chart */}
              <div className="mt-3 rounded-xl border border-line/60 bg-elevated/40 px-3 py-2">
                {loading ? (
                  <div className="h-10 w-full animate-pulse rounded bg-elevated" />
                ) : (
                  <RatingSparkline points={p.history} accent={p.accent} />
                )}
              </div>

              <ul className="mt-4 space-y-2 border-t border-line pt-4 text-xs leading-relaxed text-muted">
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
