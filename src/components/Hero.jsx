import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from 'lucide-react';
import portfolio from '../data/portfolio.json';
import { trackEvent } from '../utils/analytics';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const { identity } = portfolio;

  const copyEmail = () => {
    navigator.clipboard?.writeText(identity.email);
    trackEvent('email_copy', { location: 'hero' });
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const proofItems = [
    {
      icon: GraduationCap,
      label: 'IIT (BHU) Varanasi',
      value: "B.Tech '27 · 8.46 CGPA",
      accent: 'text-cyan-400',
    },
    {
      icon: Briefcase,
      label: 'Beckkon Systems',
      value: 'SDE Intern · Smart Campus',
      accent: 'text-emerald-400',
    },
    {
      icon: Code2,
      label: 'CP Ratings',
      value: 'LC 1980 · CF 1646 · CC 1842',
      accent: 'text-amber-400',
    },
    {
      icon: Award,
      label: 'Flipkart GRID 8.0',
      value: 'Semifinalist (1.65L+)',
      accent: 'text-purple-400',
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-line bg-grid-pattern">
      {/* Subtle radial accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Core Identity & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            {identity.availability.openToWork && (
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{identity.availability.statusText} · IIT (BHU)</span>
              </div>
            )}

            <h1 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {identity.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-medium text-accent sm:text-base">
              {identity.roleLine}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {identity.tagline}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/resume"
                onClick={() => trackEvent('resume_cta_click', { location: 'hero' })}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <FileText className="h-4 w-4" />
                <span>View / Download Resume</span>
              </Link>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-cyan-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 text-accent" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-transparent px-4 py-3 text-sm font-medium text-muted transition hover:border-strong hover:text-ink"
              >
                <span>Contact</span>
              </a>
            </div>

            {/* Social Links & Quick Email Copy */}
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted">
              <a
                href={identity.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 transition hover:border-strong hover:text-ink"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={identity.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 transition hover:border-strong hover:text-ink"
              >
                <Linkedin className="h-4 w-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs transition hover:border-strong hover:text-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied {identity.email}</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5 text-accent" />
                    <span>{identity.email}</span>
                    <Copy className="h-3 w-3 opacity-60" />
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Recruiter Quick Proof Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-line bg-surface p-5 shadow-xl sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                  30-Second Proof Snapshot
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  Verified
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {proofItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 rounded-xl border border-line bg-elevated/60 p-3.5"
                    >
                      <div className={`mt-0.5 rounded-lg bg-surface p-2 ${item.accent}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted">{item.label}</p>
                        <p className="mt-0.5 font-heading text-sm font-semibold text-ink">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-xs text-subtle">
                <span>{identity.location}</span>
                <span>Class of {identity.availability.graduatingYear}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
