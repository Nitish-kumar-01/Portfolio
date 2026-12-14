import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Globe, MonitorPlay, Triangle } from 'lucide-react';
import portfolio from '../data/portfolio.json';
import { trackEvent } from '../utils/analytics';

const CATEGORIES = ['All', 'Full-Stack / MERN', 'Real-Time', 'Systems / C++'];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [livePreviewSlugs, setLivePreviewSlugs] = useState({});

  const filtered = portfolio.projects.filter(
    (p) => selectedCategory === 'All' || p.category === selectedCategory
  );

  const toggleLiveIframe = (slug) => {
    setLivePreviewSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <section id="projects" className="border-b border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              03 / Featured Projects · Vercel Showcase
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Production systems &amp; case studies
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                  selectedCategory === category
                    ? 'bg-cyan-500 font-semibold text-zinc-950'
                    : 'border border-line bg-surface text-muted hover:border-strong hover:text-ink'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {filtered.map((project, idx) => {
            const liveUrl = project.links?.live;
            const githubUrl = project.links?.github || portfolio.identity.links.github;
            const showLiveFrame = Boolean(liveUrl && livePreviewSlugs[project.slug]);

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-lg transition hover:border-cyan-400/40"
              >
                {/* Vercel Deployment Chrome Header */}
                <div className="flex items-center justify-between border-b border-line bg-elevated/90 px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  </div>

                  <div className="flex items-center gap-1.5 rounded-md border border-line bg-canvas/80 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                    <Triangle className="h-2.5 w-2.5 fill-current text-ink" />
                    <span className="max-w-[140px] truncate">{project.vercelHost}</span>
                  </div>

                  <div className="flex items-center gap-1.5 font-mono text-[10px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span className="text-emerald-700 dark:text-emerald-400">
                      {project.interactiveDemo ? 'Sim' : liveUrl ? 'Live' : 'Ready'}
                    </span>
                  </div>
                </div>

                {/* 16:10 Preview Canvas (SVG UI Preview or Interactive Vercel Iframe) */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-zinc-950">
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
                      onClick={() => toggleLiveIframe(project.slug)}
                      className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-zinc-950/85 px-2.5 py-1 font-mono text-[11px] text-cyan-300 backdrop-blur-md transition hover:bg-zinc-900"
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
                      <h3 className="font-heading text-xl font-bold text-ink">{project.name}</h3>
                      <p className="text-xs font-medium text-accent">{project.subtitle}</p>
                    </div>
                    <span className="rounded-md border border-line bg-elevated px-2 py-0.5 font-mono text-[11px] text-subtle">
                      {project.year}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted">{project.oneLiner}</p>

                  {/* Tech Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 6).map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-line bg-elevated/70 px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {item}
                      </span>
                    ))}
                    {project.tech.length > 6 && (
                      <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-subtle">
                        +{project.tech.length - 6}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                    {liveUrl ? (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => trackEvent('project_live_click', { project: project.slug })}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live</span>
                      </a>
                    ) : project.interactiveDemo ? (
                      <Link
                        to={`/projects/${project.slug}#simulator`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-400"
                      >
                        <MonitorPlay className="h-3.5 w-3.5" />
                        <span>Run Sim</span>
                      </Link>
                    ) : (
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-accent transition hover:bg-cyan-500/25"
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
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-elevated px-3 py-1.5 text-xs font-medium text-ink transition hover:border-strong"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>

                    <Link
                      to={`/projects/${project.slug}`}
                      onClick={() => trackEvent('case_study_open', { project: project.slug })}
                      className="ml-auto inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent transition hover:underline"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
