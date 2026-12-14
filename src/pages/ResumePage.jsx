import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import portfolio from '../data/portfolio.json';
import { trackEvent } from '../utils/analytics';

export default function ResumePage() {
  const { identity } = portfolio;

  useEffect(() => {
    document.title = 'Resume — Nitish Kumar | IIT (BHU) Varanasi';
    trackEvent('resume_view');
  }, []);

  return (
    <main id="main-content" className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={() => {
              trackEvent('resume_print_pdf');
              window.print();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-400"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* Clean ATS-Style Resume Sheet */}
        <article className="rounded-2xl border border-line bg-white p-6 text-zinc-900 shadow-xl sm:p-10 print:border-0 print:p-0 print:shadow-none">
          <header className="border-b border-zinc-300 pb-4">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h1 className="font-heading text-3xl font-bold text-zinc-950">{identity.name}</h1>
                <p className="text-sm font-medium text-zinc-700">
                  Bachelor of Technology in Mining Engineering and Technology · IIT (BHU) Varanasi
                </p>
              </div>
              <div className="text-xs text-zinc-700 sm:text-right">
                <p>{identity.email}</p>
                <p>
                  <a href={identity.links.github} className="underline">
                    GitHub
                  </a>{' '}
                  ·{' '}
                  <a href={identity.links.linkedin} className="underline">
                    LinkedIn
                  </a>
                </p>
              </div>
            </div>
          </header>

          {/* Education */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              Education
            </h2>
            <div className="mt-2 space-y-1.5 text-xs">
              {portfolio.education.map((edu) => (
                <div key={edu.degree} className="flex justify-between gap-2">
                  <div>
                    <span className="font-semibold">{edu.institute}</span> — {edu.degree}
                  </div>
                  <div className="shrink-0 font-medium">
                    {edu.score} ({edu.period})
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              Experience
            </h2>
            {portfolio.experience.map((exp) => (
              <div key={exp.id} className="mt-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>
                    {exp.company} | {exp.role} ({exp.project})
                  </span>
                  <span>{exp.period}</span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-zinc-700">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Projects */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              Projects
            </h2>
            <div className="mt-2 space-y-3">
              {portfolio.projects.map((p) => (
                <div key={p.slug}>
                  <div className="flex justify-between text-xs font-semibold">
                    <span>
                      {p.name}: {p.subtitle} ({p.tech.slice(0, 4).join(', ')})
                    </span>
                    <span>{p.year}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs text-zinc-700">
                    {p.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              Technical Skills
            </h2>
            <div className="mt-2 space-y-1 text-xs text-zinc-700">
              {portfolio.skills.map((cat) => (
                <p key={cat.group}>
                  <strong className="text-zinc-900">{cat.group}:</strong> {cat.items.join(', ')}
                </p>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              Achievements &amp; Positions of Responsibility
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-zinc-700">
              {portfolio.achievements.map((a) => (
                <li key={a.title}>
                  <strong className="text-zinc-900">{a.title}:</strong> {a.detail}
                </li>
              ))}
              {portfolio.positionsOfResponsibility.map((por) => (
                <li key={por.organization}>
                  <strong className="text-zinc-900">
                    {por.role}, {por.organization} ({por.period}):
                  </strong>{' '}
                  {por.description}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
