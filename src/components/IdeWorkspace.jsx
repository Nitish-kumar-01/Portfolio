import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Command,
  Globe,
  MonitorPlay,
  Palette,
  Star,
  Tag,
  Terminal,
} from 'lucide-react';
import portfolio from '../data/portfolio.json';
import { useTheme } from '../context/useTheme';
import { THEMES } from '../context/themeStore';
import RecruiterMatcher from './RecruiterMatcher';
import CompetitiveStats from './CompetitiveStats';
import GitHubActivity from './GitHubActivity';
import ContactSection from './ContactSection';
import JourneyTab from './JourneyTab';
import BlogTab from './BlogTab';
import { trackEvent } from '../utils/analytics';

const FILE_TABS = [
  { id: 'about', ext: 'TS', extColor: 'var(--tn-blue)', label: 'about.ts' },
  { id: 'projects', ext: 'MD', extColor: 'var(--tn-purple)', label: 'projects.md' },
  { id: 'journey', ext: 'MD', extColor: 'var(--tn-yellow)', label: 'journey.md' },
  { id: 'blog', ext: 'MD', extColor: 'var(--tn-cyan)', label: 'blog.md' },
  { id: 'cp', ext: 'MD', extColor: 'var(--tn-orange)', label: 'cp-stats.md' },
  { id: 'skills', ext: 'MD', extColor: 'var(--tn-green)', label: 'skills.md' },
];

export default function IdeWorkspace({
  selectedTech,
  onSelectTech,
  onOpenCommand,
  onOpenTerminal,
}) {
  const [activeTab, setActiveTab] = useState('about');
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [livePreviewSlugs, setLivePreviewSlugs] = useState({});
  const [expandedDetails, setExpandedDetails] = useState({});
  const { theme, setTheme } = useTheme();

  const currentTheme = THEMES.find((t) => t.id === theme) || THEMES[0];

  const filteredProjects = portfolio.projects.filter((p) => {
    if (!selectedTech) return true;
    const target = selectedTech.toLowerCase().replace('.js', '');
    return p.tech.some(
      (t) => t.toLowerCase().includes(target) || target.includes(t.toLowerCase().replace('.js', ''))
    );
  });

  const projectsToRender = filteredProjects.length ? filteredProjects : portfolio.projects;

  const toggleDetails = (slug) => {
    setExpandedDetails((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <div className="nb-card mt-4 flex min-w-0 flex-1 flex-col overflow-hidden lg:sticky lg:top-8 lg:mt-0 lg:max-h-[calc(100vh-4rem)] lg:self-start">
      {/* IDE File Tab Bar + Right Utility Controls */}
      <div className="flex shrink-0 items-center justify-between border-b-2 border-line bg-elevated/40">
        <div className="flex items-center overflow-x-auto no-scrollbar">
          {FILE_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap border-r-2 border-line px-4 py-2.5 font-mono text-sm transition-colors ${
                  isActive
                    ? 'border-t-2 bg-surface font-bold text-ink'
                    : 'border-t-2 border-t-transparent font-medium text-muted hover:bg-elevated/70 hover:text-ink'
                }`}
                style={isActive ? { borderTopColor: tab.extColor } : undefined}
              >
                <span
                  className="px-1 py-0.5 text-[10px] font-extrabold"
                  style={{
                    color: tab.extColor,
                    border: `1.5px solid ${tab.extColor}`,
                  }}
                >
                  {tab.ext}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Controls inside Tab Bar */}
        <div className="relative flex shrink-0 items-center gap-1.5 px-2.5">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick jump command palette"
            className="hidden items-center gap-1 border border-line bg-surface px-2 py-1 font-mono text-[11px] text-muted transition hover:border-[var(--tn-blue)] hover:text-ink sm:inline-flex"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open terminal"
            className="hidden items-center gap-1 border border-line bg-surface px-2 py-1 font-mono text-[11px] text-muted transition hover:border-[var(--tn-purple)] hover:text-ink md:inline-flex"
          >
            <Terminal className="h-3 w-3" />
          </button>

          <button
            type="button"
            onClick={() => setThemeMenuOpen((v) => !v)}
            aria-label="Switch IDE theme"
            className="inline-flex items-center gap-1.5 border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink transition hover:border-[var(--tn-blue)]"
          >
            <span className="h-2.5 w-2.5" style={{ backgroundColor: currentTheme.swatch }} />
            <span className="hidden sm:inline">{currentTheme.label}</span>
            <Palette className="h-3 w-3 text-muted sm:hidden" />
          </button>

          {themeMenuOpen && (
            <div
              onMouseLeave={() => setThemeMenuOpen(false)}
              className="nb-card absolute right-2 top-10 z-50 w-44 p-1.5"
            >
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTheme(t.id);
                    setThemeMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 px-2.5 py-1.5 text-left font-mono text-xs transition ${
                    theme === t.id
                      ? 'bg-elevated font-bold text-ink'
                      : 'text-muted hover:bg-elevated/60 hover:text-ink'
                  }`}
                >
                  <span className="h-2.5 w-2.5" style={{ backgroundColor: t.swatch }} />
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Scrollable Inner Workspace */}
      <div className="flex flex-1 flex-col p-4 sm:p-6 lg:min-h-0">
        <div className="flex flex-col gap-7 lg:flex-1 lg:overflow-y-auto lg:pr-1">
          {/* Active Tech Filter Banner */}
          {selectedTech && (
            <div
              className="flex items-center justify-between border-2 px-3.5 py-2 font-mono text-xs"
              style={{
                borderColor: 'var(--tn-blue)',
                backgroundColor: 'var(--accent-primary-soft)',
                color: 'var(--tn-blue)',
              }}
            >
              <span>
                Filtered by stack: <strong>{selectedTech}</strong>
              </span>
              <button
                type="button"
                onClick={() => onSelectTech(null)}
                className="font-bold underline"
              >
                Show all
              </button>
            </div>
          )}

          {/* TAB 1: about.ts */}
          {activeTab === 'about' && (
            <>
              {/* Quick Recruiter Highlight Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="nb-card-sm overflow-hidden p-3">
                  <div className="-mx-3 -mt-3 mb-2 h-1" style={{ background: 'var(--tn-blue)' }} />
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    IIT (BHU) &apos;27
                  </p>
                  <p className="mt-0.5 font-heading text-lg font-bold text-ink">8.46 CGPA</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('cp')}
                  className="nb-card-sm nb-card-hover overflow-hidden p-3 text-left"
                >
                  <div className="-mx-3 -mt-3 mb-2 h-1" style={{ background: 'var(--tn-yellow)' }} />
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    LeetCode Knight
                  </p>
                  <p className="mt-0.5 font-heading text-lg font-bold text-ink">1,980 Max</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('cp')}
                  className="nb-card-sm nb-card-hover overflow-hidden p-3 text-left"
                >
                  <div className="-mx-3 -mt-3 mb-2 h-1" style={{ background: 'var(--tn-purple)' }} />
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    CF Expert · CC 4★
                  </p>
                  <p className="mt-0.5 font-heading text-lg font-bold text-ink">1646 · 1842</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('projects')}
                  className="nb-card-sm nb-card-hover overflow-hidden p-3 text-left"
                >
                  <div className="-mx-3 -mt-3 mb-2 h-1" style={{ background: 'var(--tn-green)' }} />
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Portfolio Projects
                  </p>
                  <p className="mt-0.5 font-heading text-lg font-bold text-ink">
                    {portfolio.projects.length} Shipped
                  </p>
                </button>
              </div>

              <RecruiterMatcher onFilterTech={onSelectTech} />

              <section id="about" className="space-y-2.5">
                <span className="nb-section-label">About me</span>
                <p className="text-sm leading-relaxed text-ink sm:text-base">
                  {portfolio.identity.bio}
                </p>
              </section>

              <section id="experience" className="space-y-4">
                <span className="nb-section-label">Experience</span>

                {portfolio.experience.map((exp) => (
                  <article key={exp.id} className="nb-card-sm p-4 sm:p-5">
                    <div className="flex flex-col justify-between gap-2 border-b-2 border-line pb-3 sm:flex-row sm:items-center">
                      <div>
                        <h3 className="font-heading text-base font-bold text-ink">{exp.role}</h3>
                        <p
                          className="font-mono text-xs font-semibold"
                          style={{ color: 'var(--tn-blue)' }}
                        >
                          {exp.company} · {exp.period}
                        </p>
                      </div>
                      <span
                        className="nb-tag self-start px-2.5 py-1 font-mono"
                        style={{
                          borderColor: 'var(--tn-green)',
                          color: 'var(--tn-green)',
                          backgroundColor: 'var(--accent-emerald-soft)',
                        }}
                      >
                        {exp.project}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono font-bold" style={{ color: 'var(--tn-blue)' }}>
                            →
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}

                <div className="grid gap-3 sm:grid-cols-2">
                  {portfolio.positionsOfResponsibility.map((por) => (
                    <div key={por.organization} className="nb-card-sm p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-heading text-sm font-bold text-ink">{por.role}</h3>
                        <span className="font-mono text-[10px] text-subtle">{por.period}</span>
                      </div>
                      <p className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--tn-purple)' }}>
                        {por.organization}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted">{por.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-3">
                <span className="nb-section-label">Education</span>
                <div className="space-y-2.5">
                  {portfolio.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="nb-card-sm flex flex-col justify-between gap-2 p-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <h3 className="font-heading text-sm font-bold text-ink">
                          {edu.institute}
                        </h3>
                        <p className="font-mono text-xs text-muted">
                          {edu.degree}
                          {edu.boardOrUniversity ? ` · ${edu.boardOrUniversity}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-0.5">
                        <span
                          className="font-mono text-xs font-bold"
                          style={{ color: 'var(--tn-green)' }}
                        >
                          {edu.score}
                        </span>
                        <span className="font-mono text-[11px] text-subtle">{edu.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Latest Projects Preview List inside about.ts */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="nb-section-label">Latest Projects ({projectsToRender.length})</span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="font-mono text-xs font-bold underline underline-offset-4"
                    style={{ color: 'var(--tn-blue)' }}
                  >
                    View all {projectsToRender.length} projects →
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {projectsToRender.map((p) => (
                    <div
                      key={p.slug}
                      className="nb-card-sm nb-card-hover flex flex-col overflow-hidden"
                    >
                      <Link
                        to={`/projects/${p.slug}`}
                        onClick={() => trackEvent('case_study_open', { project: p.slug })}
                        className="aspect-[16/9] w-full overflow-hidden border-b-2 border-line bg-[#0a0b10]"
                      >
                        <img
                          src={p.previewImage}
                          alt={`${p.name} showcase`}
                          width={1280}
                          height={720}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/projects/${p.slug}`}
                              onClick={() => trackEvent('case_study_open', { project: p.slug })}
                              className="font-heading text-sm font-bold text-ink hover:underline"
                            >
                              {p.name} — {p.subtitle}
                            </Link>
                            <span className="shrink-0 font-mono text-[10px] text-subtle">
                              {p.year}
                            </span>
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                            {p.oneLiner}
                          </p>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {p.tech.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="nb-tag inline-flex items-center gap-1 bg-elevated px-1.5 py-0.5 font-mono text-muted"
                            >
                              <Tag className="h-2.5 w-2.5 opacity-70" />
                              <span>{t}</span>
                            </span>
                          ))}
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-2.5 font-mono text-[11px]">
                          {p.links?.live && (
                            <a
                              href={p.links.live}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() =>
                                trackEvent('project_live_click', { project: p.slug })
                              }
                              className="inline-flex items-center gap-1 font-bold hover:underline"
                              style={{ color: 'var(--tn-blue)' }}
                            >
                              <ArrowUpRight className="h-3 w-3" />
                              <span>Live</span>
                            </a>
                          )}
                          {p.links?.github && (
                            <a
                              href={p.links.github}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() =>
                                trackEvent('project_code_click', { project: p.slug })
                              }
                              className="inline-flex items-center gap-1 font-bold hover:underline"
                              style={{ color: 'var(--tn-green)' }}
                            >
                              <ArrowUpRight className="h-3 w-3" />
                              <span>GitHub</span>
                            </a>
                          )}
                          <Link
                            to={`/projects/${p.slug}`}
                            onClick={() => trackEvent('case_study_open', { project: p.slug })}
                            className="ml-auto font-bold hover:underline"
                            style={{ color: 'var(--tn-purple)' }}
                          >
                            Case Study →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
              {/* Latest Blog Posts Preview inside about.ts */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="nb-section-label">Latest Posts &amp; Hackathon Notes</span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('blog')}
                    className="font-mono text-xs font-bold underline underline-offset-4"
                    style={{ color: 'var(--tn-cyan)' }}
                  >
                    Open blog.md →
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {portfolio.blogPosts.slice(0, 2).map((post) => (
                    <button
                      key={post.slug}
                      type="button"
                      onClick={() => setActiveTab('blog')}
                      className="nb-card-sm nb-card-hover p-4 text-left"
                    >
                      <span
                        className="nb-tag inline-block px-2 py-0.5 font-mono"
                        style={{ borderColor: 'var(--tn-purple)', color: 'var(--tn-purple)' }}
                      >
                        {post.category}
                      </span>
                      <h3 className="mt-2 font-heading text-sm font-bold text-ink">{post.title}</h3>
                      <p className="mt-1 line-clamp-2 text-xs text-muted">{post.summary}</p>
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* TAB 2: projects.md — Stacked Showcase Cards matching Reference Pattern */}
          {activeTab === 'projects' && (
            <section id="projects" className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="nb-section-label">projects.md · All Deployed &amp; Featured Work</span>
                  <h2 className="mt-1 font-heading text-xl font-bold text-ink">
                    Projects built &amp; deployed live
                  </h2>
                </div>
                <span className="nb-tag bg-elevated px-2.5 py-1 font-mono text-ink">
                  {projectsToRender.length} Projects
                </span>
              </div>

              <div className="flex flex-col gap-6">
                {projectsToRender.map((project) => {
                  const liveUrl = project.links?.live;
                  const githubUrl = project.links?.github || portfolio.identity.links.github;
                  const canEmbed = Boolean(liveUrl && project.embeddable !== false);
                  const showLiveFrame = Boolean(canEmbed && livePreviewSlugs[project.slug]);
                  const isExpanded = Boolean(expandedDetails[project.slug]);

                  return (
                    <article key={project.slug} className="nb-card-sm p-4 sm:p-5">
                      {/* Studio Cover Frame (or Live Vercel Iframe Toggle) */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-2 border-line bg-[#0a0b10]">
                        {showLiveFrame ? (
                          <iframe
                            title={`${project.name} live Vercel site`}
                            src={liveUrl}
                            loading="lazy"
                            className="h-full w-full border-0 bg-white"
                          />
                        ) : (
                          <img
                            src={project.previewImage}
                            alt={`${project.name} showcase`}
                            width={1280}
                            height={720}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        )}

                        {canEmbed && (
                          <button
                            type="button"
                            onClick={() =>
                              setLivePreviewSlugs((prev) => ({
                                ...prev,
                                [project.slug]: !prev[project.slug],
                              }))
                            }
                            className="nb-shadow-sm absolute bottom-3 right-3 inline-flex items-center gap-1.5 border-2 border-[var(--tn-blue)] bg-surface/95 px-2.5 py-1 font-mono text-[11px] font-bold uppercase"
                            style={{ color: 'var(--tn-blue)' }}
                          >
                            <Globe className="h-3 w-3" />
                            <span>{showLiveFrame ? 'Show Cover' : 'Interactive Live View'}</span>
                          </button>
                        )}
                      </div>

                      {/* Title + Featured / Vercel Badge Row */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-heading text-lg font-bold text-ink sm:text-xl">
                          {project.name} - {project.subtitle}
                        </h3>

                        <div className="flex items-center gap-2">
                          {project.featured && (
                            <span
                              className="inline-flex items-center gap-1 border-2 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider"
                              style={{
                                borderColor: 'var(--tn-yellow)',
                                color: 'var(--tn-yellow)',
                                backgroundColor: 'rgba(224, 175, 104, 0.12)',
                              }}
                            >
                              <Star className="h-3 w-3 fill-current" />
                              <span>FEATURED</span>
                            </span>
                          )}
                          {liveUrl && (
                            <span
                              className="inline-flex items-center gap-1 border-2 px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
                              style={{
                                borderColor: 'var(--tn-green)',
                                color: 'var(--tn-green)',
                                backgroundColor: 'var(--accent-emerald-soft)',
                              }}
                            >
                              {liveUrl.includes('streamlit.app') ? '● STREAMLIT LIVE' : '● VERCEL LIVE'}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {project.oneLiner}
                      </p>

                      {/* Collapsible ▶ DETAILS */}
                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => toggleDetails(project.slug)}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider"
                          style={{ color: 'var(--tn-blue)' }}
                        >
                          <span>{isExpanded ? '▼' : '▶'}</span>
                          <span>DETAILS</span>
                        </button>

                        {isExpanded && (
                          <ul className="mt-2.5 space-y-1.5 border-l-2 border-[var(--tn-blue)] bg-elevated/50 py-2.5 pl-3.5 pr-2 text-xs leading-relaxed text-ink">
                            {project.highlights.map((h, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span
                                  className="font-mono font-bold"
                                  style={{ color: 'var(--tn-blue)' }}
                                >
                                  →
                                </span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Tag Pills with Tag Icon */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="nb-tag inline-flex items-center gap-1.5 bg-elevated px-2.5 py-1 font-mono text-muted"
                          >
                            <Tag className="h-3 w-3 opacity-70" />
                            <span>{t}</span>
                          </span>
                        ))}
                      </div>

                      {/* Divider + Outlined Neo-Brutalist Action Buttons */}
                      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t-2 border-line pt-4">
                        {liveUrl && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() =>
                              trackEvent('project_live_click', { project: project.slug })
                            }
                            className="nb-shadow-sm inline-flex items-center gap-1.5 border-2 bg-surface px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all hover:-translate-x-[2px] hover:-translate-y-[2px]"
                            style={{
                              borderColor: 'var(--tn-blue)',
                              color: 'var(--tn-blue)',
                            }}
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                            <span>OPEN PROJECT</span>
                          </a>
                        )}

                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() =>
                            trackEvent('project_code_click', { project: project.slug })
                          }
                          className="nb-shadow-sm inline-flex items-center gap-1.5 border-2 bg-surface px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all hover:-translate-x-[2px] hover:-translate-y-[2px]"
                          style={{
                            borderColor: 'var(--tn-green)',
                            color: 'var(--tn-green)',
                          }}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                          <span>GITHUB</span>
                        </a>

                        <Link
                          to={`/projects/${project.slug}`}
                          onClick={() => trackEvent('case_study_open', { project: project.slug })}
                          className="nb-shadow-sm inline-flex items-center gap-1.5 border-2 bg-surface px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all hover:-translate-x-[2px] hover:-translate-y-[2px]"
                          style={{
                            borderColor: 'var(--tn-purple)',
                            color: 'var(--tn-purple)',
                          }}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                          <span>CASE STUDY</span>
                        </Link>

                        {project.interactiveDemo && (
                          <Link
                            to={`/projects/${project.slug}#simulator`}
                            className="nb-shadow-sm inline-flex items-center gap-1.5 border-2 bg-surface px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all hover:-translate-x-[2px] hover:-translate-y-[2px]"
                            style={{
                              borderColor: 'var(--tn-orange)',
                              color: 'var(--tn-orange)',
                            }}
                          >
                            <MonitorPlay className="h-3.5 w-3.5" />
                            <span>WEB SIMULATOR</span>
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* TAB 3: journey.md */}
          {activeTab === 'journey' && <JourneyTab />}

          {/* TAB 4: blog.md */}
          {activeTab === 'blog' && <BlogTab />}

          {/* TAB 5: cp-stats.md */}
          {activeTab === 'cp' && (
            <div className="space-y-6">
              <CompetitiveStats compact />
              <div className="border-t-2 border-line pt-6">
                <GitHubActivity compact />
              </div>
            </div>
          )}

          {/* TAB 4: skills.md */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <section id="skills" className="space-y-4">
                <span className="nb-section-label">skills.md · Technical Matrix</span>
                <div className="grid gap-3 sm:grid-cols-2">
                  {portfolio.skills.map((cat) => (
                    <div key={cat.group} className="nb-card-sm p-4">
                      <h3
                        className="font-mono text-xs font-bold uppercase tracking-wider"
                        style={{ color: 'var(--tn-blue)' }}
                      >
                        {cat.group}
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {cat.items.map((item) => (
                          <span
                            key={item}
                            className="nb-tag bg-elevated px-2 py-0.5 font-mono text-ink"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <div className="border-t-2 border-line pt-6">
                <ContactSection compact />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
