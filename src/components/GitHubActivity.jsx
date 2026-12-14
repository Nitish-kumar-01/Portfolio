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
  JavaScript: '#e0af68',
  TypeScript: '#7aa2f7',
  'C++': '#7dcfff',
  HTML: '#ff9e64',
  CSS: '#bb9af7',
  Python: '#9ece6a',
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
    <section id="github" className={compact ? '' : 'border-b-2 border-line py-16 sm:py-20'}>
      <div className={compact ? '' : 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'}>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="nb-section-label">GitHub Activity</span>
            <h2 className="mt-1 font-heading text-xl font-bold text-ink sm:text-2xl">
              Repositories &amp; Consistency
            </h2>
          </div>

          <a
            href={gh.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="nb-shadow-sm inline-flex items-center gap-2 self-start border-2 border-line bg-elevated px-3.5 py-1.5 font-mono text-xs font-bold text-ink hover:border-[var(--tn-blue)]"
          >
            <Github className="h-4 w-4" style={{ color: 'var(--tn-blue)' }} />
            <span>@{gh.username}</span>
            <ExternalLink className="h-3.5 w-3.5 text-muted" />
          </a>
        </div>

        {/* Summary & Languages Bar */}
        <div className="nb-card-sm mb-4 flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="inline-flex items-center gap-1.5 text-ink">
              <Code2 className="h-4 w-4" style={{ color: 'var(--tn-blue)' }} />
              <span>
                {gh.publicRepos !== null ? `${gh.publicRepos} Public Repos` : 'Active Repositories'}
              </span>
            </span>
            {gh.followers !== null && <span className="text-muted">{gh.followers} Followers</span>}
            <span className="nb-tag bg-elevated px-2 py-0.5" style={{ color: 'var(--tn-green)' }}>
              {gh.source === 'live' ? '● Live GitHub API' : '● Portfolio Sync'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {gh.topLanguages.map((lang) => (
              <span
                key={lang}
                className="nb-tag inline-flex items-center gap-1.5 bg-elevated px-2 py-0.5 font-mono text-ink"
              >
                <span
                  className="h-2 w-2"
                  style={{ backgroundColor: LANG_COLORS[lang] || 'var(--tn-blue)' }}
                />
                <span>{lang}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Contribution Chart */}
        {!chartFailed && (
          <div className="nb-card-sm mb-4 overflow-hidden p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-xs text-muted">
              <span>Contribution Activity ({gh.username})</span>
              <span>Last 12 Months</span>
            </div>
            <img
              src={`https://ghchart.rshah.org/7aa2f7/${gh.username}`}
              alt={`GitHub contribution graph for ${gh.username}`}
              width={720}
              height={112}
              loading="lazy"
              onError={() => setChartFailed(true)}
              className="w-full opacity-95"
            />
          </div>
        )}

        {/* Repo Cards */}
        {loading ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="nb-card-sm h-32 animate-pulse p-4" />
            ))}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {gh.repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="nb-card-sm nb-card-hover flex flex-col justify-between p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-sm font-bold text-ink">{repo.name}</h3>
                    <ExternalLink className="h-3.5 w-3.5 text-subtle" />
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 font-mono text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2"
                      style={{ backgroundColor: LANG_COLORS[repo.language] || 'var(--tn-blue)' }}
                    />
                    <span>{repo.language}</span>
                  </span>

                  <div className="flex items-center gap-3">
                    {repo.stars !== null && (
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" style={{ color: 'var(--tn-yellow)' }} />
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
