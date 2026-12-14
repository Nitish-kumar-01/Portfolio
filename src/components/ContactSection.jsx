import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import portfolio from '../data/portfolio.json';
import { getUtmContext, trackEvent } from '../utils/analytics';

export default function ContactSection({ compact = false }) {
  const { identity } = portfolio;
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    website: '', // Honeypot field for spam protection
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const copyEmail = () => {
    navigator.clipboard?.writeText(identity.email);
    trackEvent('email_copy', { location: 'contact' });
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formState.website) return; // Silently reject bot submissions

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill out your name, email, and message.' });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending...' });
    const utm = getUtmContext();
    trackEvent('contact_submit', { hasUtm: Boolean(utm.utm_source) });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          utm,
        }),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Message received! Nitish will reply shortly.',
        });
        setFormState({ name: '', email: '', message: '', website: '' });
        return;
      }
      throw new Error('Fallback to mailto');
    } catch {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
      const body = encodeURIComponent(
        `From: ${formState.name} (${formState.email})\n\n${formState.message}`
      );
      window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'success',
        message: 'Opening your email client to complete sending to Nitish.',
      });
    }
  };

  return (
    <section id="contact" className={compact ? 'p-6' : 'py-16 sm:py-20'}>
      <div className={compact ? '' : 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'}>
        <div className={`grid gap-8 ${compact ? 'lg:grid-cols-12' : 'lg:grid-cols-12 gap-10'}`}>
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              07 / Contact
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Let&apos;s build something reliable
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Actively seeking Full-Time Software Development Engineer (SDE-1 / Backend /
              Full-Stack) placement opportunities for the 2027 graduating batch. Happy to share
              walkthroughs of ShopForge, ChatVista, or my Beckkon Systems work.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-accent" />
                  <span className="font-mono text-xs text-ink sm:text-sm">{identity.email}</span>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-md border border-line bg-elevated px-2.5 py-1 font-mono text-xs text-muted hover:text-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <span className="text-sm text-muted">{identity.location}</span>
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  href={identity.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition hover:border-strong"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={identity.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition hover:border-strong"
                >
                  <Linkedin className="h-4 w-4 text-sky-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line bg-surface p-6 shadow-lg sm:p-8"
              noValidate
            >
              <h3 className="font-heading text-lg font-semibold text-ink">Send a direct message</h3>

              {/* Honeypot field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formState.website}
                onChange={(e) => setFormState((s) => ({ ...s, website: e.target.value }))}
                className="hidden"
                aria-hidden="true"
              />

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs text-muted">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Recruiter / Engineer name"
                    className="mt-1.5 w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs text-muted">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block font-mono text-xs text-muted">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Role details, interview availability, or project question..."
                  className="mt-1.5 w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {status.message && (
                <p
                  className={`mt-3 font-mono text-xs ${
                    status.type === 'error' ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-400 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
