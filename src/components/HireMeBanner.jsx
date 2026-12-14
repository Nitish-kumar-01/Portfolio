import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Sparkles } from 'lucide-react';
import portfolio from '../data/portfolio.json';

export default function HireMeBanner() {
  const { availability } = portfolio.identity;

  return (
    <section className="border-b border-line py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-surface to-cyan-500/10 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Sparkles className="h-4 w-4" />
              <span>HIRE ME · CLASS OF {availability.graduatingYear}</span>
            </div>
            <h2 className="mt-1.5 font-heading text-xl font-bold text-ink sm:text-2xl">
              {availability.statusText}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Available: {availability.availableFrom} · Backend, Full-Stack (MERN) &amp; SDE-1 Roles
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-xl border border-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-cyan-400/50"
            >
              <FileText className="h-4 w-4 text-accent" />
              <span>Resume</span>
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-400"
            >
              <span>Reach Out</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
