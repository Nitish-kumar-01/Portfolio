import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Globe,
  Lightbulb,
  ShieldAlert,
  Triangle,
  Users,
} from 'lucide-react';
import portfolio from '../data/portfolio.json';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import SchedVizSimulator from '../components/SchedVizSimulator';
import NotFoundPage from './NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [showLiveIframe, setShowLiveIframe] = useState(false);
  const projectIndex = portfolio.projects.findIndex((p) => p.slug === slug);
  const project = portfolio.projects[projectIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
    setShowLiveIframe(false);
    if (project) {
      document.title = `${project.name} — Case Study | Nitish Kumar`;
    }
  }, [slug, project]);

  if (!project) return <NotFoundPage />;

  const nextProject = portfolio.projects[(projectIndex + 1) % portfolio.projects.length];
  const githubUrl = project.links?.github || portfolio.identity.links.github;
  const liveUrl = project.links?.live;
  const canEmbed = Boolean(liveUrl && project.embeddable !== false);

  return (
    <main id="main-content" className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Quick Links */}
        <div className="nb-card-sm flex flex-wrap items-center justify-between gap-4 p-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold text-muted transition hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Workspace</span>
          </Link>

          <div className="flex items-center gap-2.5">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="nb-shadow-sm inline-flex items-center gap-1.5 border-2 px-3.5 py-2 font-mono text-xs font-bold uppercase text-black"
                style={{ borderColor: 'var(--tn-blue)', backgroundColor: 'var(--tn-blue)' }}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Vercel App</span>
              </a>
            )}
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="nb-shadow-sm inline-flex items-center gap-1.5 border-2 border-line bg-elevated px-3.5 py-2 font-mono text-xs font-bold uppercase text-ink hover:border-[var(--tn-blue)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>View Source</span>
            </a>
          </div>
        </div>

        {/* Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-accent">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
            {project.formerName && (
              <>
                <span>·</span>
                <span className="text-subtle">Formerly {project.formerName}</span>
              </>
            )}
          </div>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-muted">{project.subtitle}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">{project.oneLiner}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink"
              >
                {t}
              </span>
            ))}
          </div>
        </header>

        {/* Vercel Deployment Showcase Frame */}
        <div className="nb-card mt-8 overflow-hidden">
          <div className="flex items-center justify-between border-b-2 border-line bg-elevated px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-rose-500" />
              <span className="h-2.5 w-2.5 bg-amber-400" />
              <span className="h-2.5 w-2.5 bg-emerald-500" />
            </div>
            <div className="flex items-center gap-1.5 border border-line bg-surface px-3 py-0.5 font-mono text-xs text-muted">
              <Triangle className="h-2.5 w-2.5 fill-current text-ink" />
              <span>{liveUrl || project.vercelHost}</span>
            </div>
            <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--tn-green)' }}>
              ● READY
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full bg-[#0a0b10]">
            {canEmbed && showLiveIframe ? (
              <iframe
                title={`${project.name} Live Preview`}
                src={liveUrl}
                className="h-full w-full border-0 bg-white"
              />
            ) : (
              <img
                src={project.previewImage}
                alt={`${project.name} architecture & UI preview`}
                width={1280}
                height={720}
                className="h-full w-full object-cover"
              />
            )}

            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              {canEmbed && (
                <button
                  type="button"
                  onClick={() => setShowLiveIframe((v) => !v)}
                  className="nb-shadow-sm inline-flex items-center gap-1.5 border-2 border-[var(--tn-blue)] bg-surface/95 px-3 py-1.5 font-mono text-xs font-bold uppercase"
                  style={{ color: 'var(--tn-blue)' }}
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{showLiveIframe ? 'Show Cover' : 'Interactive Live View'}</span>
                </button>
              )}

              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="nb-shadow-sm inline-flex items-center gap-1.5 border-2 px-3 py-1.5 font-mono text-xs font-bold uppercase text-black"
                  style={{ borderColor: 'var(--tn-green)', backgroundColor: 'var(--tn-green)' }}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open Live App</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Interactive SchedViz Simulator if applicable */}
        {project.interactiveDemo && (
          <div className="mt-10">
            <SchedVizSimulator />
          </div>
        )}

        {/* Case Study Sections */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="nb-card-sm p-6">
            <h2 className="font-heading text-lg font-bold text-ink">Problem Statement</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {project.caseStudy.problem}
            </p>
          </div>

          <div className="nb-card-sm p-6">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" style={{ color: 'var(--tn-blue)' }} />
              <h2 className="font-heading text-lg font-bold text-ink">Target Users &amp; Role</h2>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.caseStudy.users}</p>
            <p className="mt-3 border border-line bg-elevated px-3 py-2 font-mono text-xs text-ink">
              {project.caseStudy.myRole}
            </p>
          </div>
        </div>

        {/* System Architecture Pipeline */}
        <ArchitectureDiagram nodes={project.caseStudy.architecture} />

        {/* Key Features & Hardest Challenge */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="nb-card-sm p-6">
            <h2 className="font-heading text-lg font-bold text-ink">Key Engineering Features</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--tn-green)' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="nb-card-sm p-6" style={{ borderColor: 'var(--tn-yellow)' }}>
            <div className="flex items-center gap-2" style={{ color: 'var(--tn-yellow)' }}>
              <ShieldAlert className="h-5 w-5" />
              <h2 className="font-heading text-lg font-bold text-ink">
                Hardest Challenge &amp; Solution
              </h2>
            </div>
            <p className="mt-3 text-sm font-medium text-ink">
              {project.caseStudy.hardestChallenge}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.caseStudy.solution}</p>
          </div>
        </div>

        {/* Results & Next Improvements */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="nb-card-sm p-6">
            <h2 className="font-heading text-lg font-bold text-ink">Results &amp; Impact</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {project.caseStudy.results.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span className="font-mono font-bold" style={{ color: 'var(--tn-green)' }}>
                    →
                  </span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="nb-card-sm p-6">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4" style={{ color: 'var(--tn-blue)' }} />
              <h2 className="font-heading text-lg font-bold text-ink">What I&apos;d Improve Next</h2>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {project.caseStudy.improvements.map((imp) => (
                <li key={imp} className="flex items-start gap-2">
                  <span className="font-mono font-bold" style={{ color: 'var(--tn-blue)' }}>
                    →
                  </span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next Project Footer */}
        <div className="nb-card-sm mt-12 flex items-center justify-between p-6">
          <div>
            <p className="font-mono text-xs text-subtle">Next Case Study</p>
            <p className="mt-1 font-heading text-xl font-bold text-ink">{nextProject.name}</p>
          </div>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="nb-shadow-sm inline-flex items-center gap-2 border-2 px-4 py-2.5 font-mono text-xs font-bold uppercase text-black"
            style={{ borderColor: 'var(--tn-blue)', backgroundColor: 'var(--tn-blue)' }}
          >
            <span>Explore</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
