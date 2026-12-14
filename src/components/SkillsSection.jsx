import { Layers } from 'lucide-react';
import portfolio from '../data/portfolio.json';

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            06 / Technical Skills
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Production stack &amp; CS fundamentals
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((category) => (
            <div
              key={category.group}
              className="rounded-2xl border border-line bg-surface p-5 transition hover:border-strong"
            >
              <div className="mb-4 flex items-center gap-2 border-b border-line pb-3">
                <Layers className="h-4 w-4 text-accent" />
                <h3 className="font-heading text-base font-semibold text-ink">{category.group}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-line bg-elevated/80 px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
