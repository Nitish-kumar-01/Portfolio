import { Briefcase, Users } from 'lucide-react';
import portfolio from '../data/portfolio.json';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="border-b border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            02 / Experience &amp; Leadership
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Industry internship &amp; campus ownership
          </h2>
        </div>

        {/* Industry Internship */}
        <div className="space-y-6">
          {portfolio.experience.map((exp) => (
            <article
              key={exp.id}
              className="rounded-2xl border border-line bg-surface p-6 transition hover:border-strong sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3.5">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-xl font-bold text-ink">{exp.company}</h3>
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                        {exp.project}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-accent">{exp.role}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                  <span className="font-mono text-xs font-semibold text-ink">{exp.period}</span>
                  <span className="font-mono text-xs text-subtle">{exp.location}</span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.tech.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-line bg-elevated px-2.5 py-1 font-mono text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Positions of Responsibility */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {portfolio.positionsOfResponsibility.map((por) => (
            <div
              key={por.organization}
              className="rounded-2xl border border-line bg-surface p-5 transition hover:border-strong"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-lg bg-cyan-500/10 p-2 text-accent">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-ink">{por.role}</h3>
                    <p className="text-xs font-medium text-accent">{por.organization}</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs text-subtle">{por.period}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{por.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
