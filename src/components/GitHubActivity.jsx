import { useEffect, useState } from 'react';
import { Code2, ExternalLink, GitFork, Github, Star } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const INITIAL_STATE = {
  username: 'Nitish-kumar-01',
  profileUrl: portfolio.identity.links.github,
  publicRepos: null,
  followers: null,
  topLanguages: ['JavaScript', 'C++', 'HTML', 'CSS'],
  repos: portfolio.projects.map((p) => ({
    name: p.name,
    description: p.oneLiner,
    language: p.tech[0],
    stars: null,
    forks: null,
    url: p.links?.github || portfolio.identity.links.github,
  })),
  source: 'cached',
};

const LANG_COLORS = {
  JavaScript: '#FACC15',
  TypeScript: '#3B82F6',
  'C++': '#22D3EE',
  HTML: '#F97316',
  CSS: '#A855F7',
  Python: '#10B981',
};

export default function GitHubActivity({ compact = false }) {
  const [gh, setGh] = useState(INITIAL_STATE);
  const [loading, setLoading] = useState(true);
  const [chartFailed, setChartFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/github-stats')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('GitHub fetch skipped'))))
      .then((data) => {
        if (!active || !data?.repos) return;
        setGh(data);
      })
      .catch(() => {
        // Keep clean fallback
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
      id="github"
      className={compact ? 'p-6' : 'border-b border-line py-16 sm:py-20'}
    >
      <div className={compact ? '' : 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'}>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              05 / Open Source &amp; GitHub Activity
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Code consistency &amp; repositories
            </h2>
          </div>

          <a
            href={gh.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-line bg-surface px-4 py-2 font-mono text-xs font-medium text-ink transition hover:border-strong"
          >
            <Github className="h-4 w-4 text-accent" />
            <span>@{gh.username}</span>
            <ExternalLink className="h-3.5 w-3.5 text-muted" />
          </a>
        </div>

        {/* Summary & Top Languages Strip */}
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <span className="inline-flex items-center gap-1.5 text-ink">
              <Code2 className="h-4 w-4 text-accent" />
              <span>
                {gh.publicRepos !== null ? `${gh.publicRepos} Public Repos` : 'Active Repositories'}
              </span>
            </span>
            {gh.followers !== null && (
              <span className="text-muted">{gh.followers} Followers</span>
            )}
            <span className="rounded-full border border-line bg-elevated px-2.5 py-0.5 text-[11px] text-emerald-700 dark:text-emerald-400">
              {gh.source === 'live' ? '● Live GitHub API' : '● Portfolio Sync'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {gh.topLanguages.map((lang) => (
              <span
                key={lang}
                className="inline-flex items-center gap-1.5 rounded-md border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-ink"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: LANG_COLORS[lang] || '#22D3EE' }}
                />
                <span>{lang}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Contribution Chart */}
        {!chartFailed && (
          <div className="mb-6 overflow-hidden rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between font-mono text-xs text-muted">
              <span>Contribution Activity ({gh.username})</span>
              <span>Last 12 Months</span>
            </div>
            <img
              src={`https://ghchart.rshah.org/22d3ee/${gh.username}`}
              alt={`GitHub contribution graph for ${gh.username}`}
              width={720}
              height={112}
              loading="lazy"
              onError={() => setChartFailed(true)}
              className="w-full rounded-lg opacity-95"
            />
          </div>
        )}

        {/* Repository Grid */}
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-36 animate-pulse rounded-2xl border border-line bg-surface p-5"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gh.repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-ink group-hover:text-accent">
                      {repo.name}
                    </h3>
                    <ExternalLink className="h-3.5 w-3.5 text-subtle group-hover:text-accent" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: LANG_COLORS[repo.language] || '#22D3EE' }}
                    />
                    <span>{repo.language}</span>
                  </span>

                  <div className="flex items-center gap-3">
                    {repo.stars !== null && (
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-400" />
                        <span>{repo.stars}</span>
                      </span>
                    )}
                    {repo.forks !== null && (
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" />
                        <span>{repo.forks}</span>
                      </span>
                    )}
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
