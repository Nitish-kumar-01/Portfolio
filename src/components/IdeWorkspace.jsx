import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Layers,
  MonitorPlay,
  Triangle,
  Users,
} from 'lucide-react';
import portfolio from '../data/portfolio.json';
import CompetitiveStats from './CompetitiveStats';
import GitHubActivity from './GitHubActivity';
import ContactSection from './ContactSection';
import { trackEvent } from '../utils/analytics';

const FILE_TABS = [
  { id: 'all', ext: 'TSX', extColor: 'bg-cyan-500/20 text-cyan-400', label: 'overview.tsx' },
  { id: 'about', ext: 'TS', extColor: 'bg-sky-500/20 text-sky-400', label: 'about.ts' },
  { id: 'projects', ext: 'MD', extColor: 'bg-purple-500/20 text-purple-400', label: 'projects.md' },
  { id: 'cp', ext: 'MD', extColor: 'bg-amber-500/20 text-amber-400', label: 'cp-stats.md' },
  { id: 'skills', ext: 'MD', extColor: 'bg-emerald-500/20 text-emerald-400', label: 'skills.md' },
];

export default function IdeWorkspace({ selectedTech, onClearTech }) {
  const [activeTab, setActiveTab] = useState('all');
  const [livePreviewSlugs, setLivePreviewSlugs] = useState({});

  const showAbout = activeTab === 'all' || activeTab === 'about';
  const showProjects = activeTab === 'all' || activeTab === 'projects';
  const showCp = activeTab === 'all' || activeTab === 'cp';
  const showSkills = activeTab === 'all' || activeTab === 'skills';

  const filteredProjects = portfolio.projects.filter((p) => {
    if (!selectedTech) return true;
    const target = selectedTech.toLowerCase().replace('.js', '');
    return p.tech.some(
      (t) => t.toLowerCase().includes(target) || target.includes(t.toLowerCase().replace('.js', ''))
    );
  });

  const projectsToRender = filteredProjects.length ? filteredProjects : portfolio.projects;

  return (
    <div className="space-y-6">
      {/* IDE File Tab Bar */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-line bg-surface/90 p-2 shadow-lg backdrop-blur-md">
        {FILE_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 font-mono text-xs transition ${
                isActive
                  ? 'border border-cyan-400/40 bg-elevated font-semibold text-ink shadow-sm'
                  : 'text-muted hover:bg-elevated/60 hover:text-ink'
              }`}
            >
              <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${tab.extColor}`}>
                {tab.ext}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tech Filter Pill */}
      {selectedTech && (
        <div className="flex items-center justify-between rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-2 font-mono text-xs text-accent">
          <span>
            Filtering projects by stack: <strong>{selectedTech}</strong>
          </span>
          <button type="button" onClick={onClearTech} className="underline">
            Show all
          </button>
        </div>
      )}

      {/* 1. ABOUT, EXPERIENCE & EDUCATION (about.ts) */}
      {showAbout && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          {/* About Me */}
          <section
            id="about"
            className="rounded-2xl border border-line bg-surface/90 p-6 shadow-lg backdrop-blur-md"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
              About me
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
              {portfolio.identity.bio}
            </p>
          </section>

          {/* Experience */}
          <section
            id="experience"
            className="rounded-2xl border border-line bg-surface/90 p-6 shadow-lg backdrop-blur-md"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-accent" />
                <h2 className="font-heading text-lg font-bold text-ink">Experience</h2>
              </div>
              <span className="font-mono text-xs text-subtle">Industry + PORs</span>
            </div>

            {portfolio.experience.map((exp) => (
              <article key={exp.id} className="rounded-xl border border-line bg-elevated/60 p-5">
                <div className="flex flex-col justify-between gap-2 border-b border-line pb-3 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-base font-bold text-ink">{exp.role}</h3>
                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        {exp.project}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-accent">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted">{exp.period}</span>
                </div>

                <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-muted sm:text-sm">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono font-bold text-accent">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            {/* PORs */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {portfolio.positionsOfResponsibility.map((por) => (
                <div
                  key={por.organization}
                  className="rounded-xl border border-line bg-elevated/50 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-accent" />
                      <h3 className="font-heading text-sm font-bold text-ink">{por.role}</h3>
                    </div>
                    <span className="font-mono text-[10px] text-subtle">{por.period}</span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-accent">{por.organization}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{por.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="rounded-2xl border border-line bg-surface/90 p-6 shadow-lg backdrop-blur-md">
            <div className="mb-4 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-accent" />
              <h2 className="font-heading text-lg font-bold text-ink">Education</h2>
            </div>
            <div className="space-y-2.5">
              {portfolio.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-line bg-elevated/50 p-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-heading text-sm font-bold text-ink">{edu.institute}</h3>
                    <p className="text-xs text-muted">
                      {edu.degree}
                      {edu.boardOrUniversity ? ` · ${edu.boardOrUniversity}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:gap-0.5">
                    <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-accent">
                      {edu.score}
                    </span>
                    <span className="font-mono text-[11px] text-subtle">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </motion.div>
      )}

      {/* 2. LATEST PROJECTS — VERCEL UI SHOWCASE (projects.md) */}
      {showProjects && (
        <motion.section
          id="projects"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-line bg-surface/90 p-6 shadow-lg backdrop-blur-md"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                Latest Projects · Vercel UI
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-ink">
                Production deployments &amp; systems
              </h2>
            </div>
            <span className="font-mono text-xs text-subtle">
              {projectsToRender.length} featured builds
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {projectsToRender.map((project, idx) => {
              const liveUrl = project.links?.live;
              const githubUrl = project.links?.github || portfolio.identity.links.github;
              const showLiveFrame = Boolean(liveUrl && livePreviewSlugs[project.slug]);

              return (
                <article
                  key={project.slug}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-elevated/60 transition hover:border-cyan-400/50 ${
                    projectsToRender.length === 3 && idx === 0 ? 'md:col-span-2' : ''
                  }`}
                >
                  {/* Vercel Chrome */}
                  <div className="flex items-center justify-between border-b border-line bg-surface px-3.5 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                    </div>

                    <div className="flex items-center gap-1.5 rounded-md border border-line bg-canvas/80 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                      <Triangle className="h-2.5 w-2.5 fill-current text-ink" />
                      <span className="truncate">{project.vercelHost}</span>
                    </div>

                    <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                      ● {project.interactiveDemo ? 'Sim' : liveUrl ? 'Live' : 'Ready'}
                    </span>
                  </div>

                  {/* Preview Canvas */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-zinc-950">
                    {showLiveFrame ? (
                      <iframe
                        title={`${project.name} live preview`}
                        src={liveUrl}
                        loading="lazy"
                        className="h-full w-full border-0 bg-white"
                      />
                    ) : (
                      <img
                        src={project.previewImage}
                        alt={`${project.name} UI preview`}
                        width={800}
                        height={500}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                      />
                    )}

                    {liveUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setLivePreviewSlugs((prev) => ({
                            ...prev,
                            [project.slug]: !prev[project.slug],
                          }))
                        }
                        className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-zinc-950/85 px-2.5 py-1 font-mono text-[11px] text-cyan-300 backdrop-blur-md"
                      >
                        <Globe className="h-3 w-3" />
                        <span>{showLiveFrame ? 'UI Snapshot' : 'Live Iframe'}</span>
                      </button>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-heading text-lg font-bold text-ink">
                          {project.name} — {project.subtitle}
                        </h3>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-subtle">
                        {project.year}
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                      {project.oneLiner}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 6).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                      {liveUrl ? (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() =>
                            trackEvent('project_live_click', { project: project.slug })
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-cyan-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live</span>
                        </a>
                      ) : project.interactiveDemo ? (
                        <Link
                          to={`/projects/${project.slug}#simulator`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-cyan-400"
                        >
                          <MonitorPlay className="h-3.5 w-3.5" />
                          <span>Run Sim</span>
                        </Link>
                      ) : (
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-accent hover:bg-cyan-500/25"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Vercel UI</span>
                        </Link>
                      )}

                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => trackEvent('project_code_click', { project: project.slug })}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-strong"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>

                      <Link
                        to={`/projects/${project.slug}`}
                        onClick={() => trackEvent('case_study_open', { project: project.slug })}
                        className="ml-auto inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent hover:underline"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.section>
      )}

      {/* 3. CP STATS & GITHUB (cp-stats.md) */}
      {showCp && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          <div className="overflow-hidden rounded-2xl border border-line bg-surface/90 shadow-lg backdrop-blur-md">
            <CompetitiveStats compact />
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface/90 shadow-lg backdrop-blur-md">
            <GitHubActivity compact />
          </div>
        </motion.div>
      )}

      {/* 4. SKILLS & CONTACT (skills.md) */}
      {showSkills && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          <section
            id="skills"
            className="rounded-2xl border border-line bg-surface/90 p-6 shadow-lg backdrop-blur-md"
          >
            <div className="mb-4 flex items-center gap-2">
              <Layers className="h-4 w-4 text-accent" />
              <h2 className="font-heading text-lg font-bold text-ink">Technical Skills</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {portfolio.skills.map((cat) => (
                <div
                  key={cat.group}
                  className="rounded-xl border border-line bg-elevated/50 p-4"
                >
                  <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-accent">
                    {cat.group}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="overflow-hidden rounded-2xl border border-line bg-surface/90 shadow-lg backdrop-blur-md">
            <ContactSection compact />
          </div>
        </motion.div>
      )}
    </div>
  );
}
