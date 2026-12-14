import { GraduationCap, MapPin } from 'lucide-react';
import portfolio from '../data/portfolio.json';

export default function AboutEducation() {
  return (
    <section id="about" className="border-b border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              01 / About
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Engineering reliable backends &amp; fast algorithms
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {portfolio.identity.bio}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span>{portfolio.identity.location}</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-accent" />
                <h3 className="font-heading text-lg font-semibold text-ink">Education</h3>
              </div>

              <div className="space-y-3">
                {portfolio.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-line bg-elevated/50 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h4 className="font-heading text-sm font-semibold text-ink sm:text-base">
                        {edu.institute}
                      </h4>
                      <p className="text-xs text-muted sm:text-sm">
                        {edu.degree}
                        {edu.boardOrUniversity ? ` · ${edu.boardOrUniversity}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                      <span className="rounded-md bg-cyan-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-accent">
                        {edu.score}
                      </span>
                      <span className="font-mono text-xs text-subtle">{edu.period}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
