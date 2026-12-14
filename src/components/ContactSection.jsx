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
    website: '',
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
    if (formState.website) return;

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
    <section id="contact" className={compact ? '' : 'py-16 sm:py-20'}>
      <div className={compact ? '' : 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'}>
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="nb-section-label">Contact</span>
            <h2 className="mt-1 font-heading text-xl font-bold text-ink sm:text-2xl">
              Let&apos;s build something reliable
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
              Actively seeking Full-Time Software Development Engineer (SDE-1 / Backend /
              Full-Stack) placement opportunities for the 2027 graduating batch.
            </p>

            <div className="mt-4 space-y-2.5">
              <div className="nb-card-sm flex items-center justify-between px-3.5 py-2.5">
                <div className="flex items-center gap-2.5 truncate">
                  <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--tn-blue)' }} />
                  <span className="truncate font-mono text-xs text-ink">{identity.email}</span>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 border border-line bg-elevated px-2 py-0.5 font-mono text-[11px] text-muted hover:text-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" style={{ color: 'var(--tn-green)' }} />
                      <span style={{ color: 'var(--tn-green)' }}>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="nb-card-sm flex items-center gap-2.5 px-3.5 py-2.5">
                <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--tn-green)' }} />
                <span className="font-mono text-xs text-muted">{identity.location}</span>
              </div>

              <div className="flex gap-2.5 pt-1">
                <a
                  href={identity.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="nb-shadow-sm inline-flex flex-1 items-center justify-center gap-2 border-2 border-line bg-elevated px-3 py-2 font-mono text-xs font-bold text-ink hover:border-[var(--tn-blue)]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={identity.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="nb-shadow-sm inline-flex flex-1 items-center justify-center gap-2 border-2 border-line bg-elevated px-3 py-2 font-mono text-xs font-bold text-ink hover:border-[var(--tn-blue)]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="nb-card-sm p-5" noValidate>
              <h3 className="font-heading text-base font-bold text-ink">Send a direct message</h3>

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

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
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
                    className="mt-1 w-full border-2 border-line bg-canvas px-3 py-2 text-xs text-ink placeholder:text-subtle focus:border-[var(--tn-blue)] focus:outline-none"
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
                    className="mt-1 w-full border-2 border-line bg-canvas px-3 py-2 text-xs text-ink placeholder:text-subtle focus:border-[var(--tn-blue)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-3">
                <label htmlFor="contact-message" className="block font-mono text-xs text-muted">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Role details, interview availability, or project question..."
                  className="mt-1 w-full border-2 border-line bg-canvas px-3 py-2 text-xs text-ink placeholder:text-subtle focus:border-[var(--tn-blue)] focus:outline-none"
                />
              </div>

              {status.message && (
                <p
                  className="mt-2 font-mono text-xs font-semibold"
                  style={{ color: status.type === 'error' ? 'var(--tn-red)' : 'var(--tn-green)' }}
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="nb-shadow-sm mt-4 inline-flex items-center gap-2 border-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black disabled:opacity-60"
                style={{ borderColor: 'var(--tn-blue)', backgroundColor: 'var(--tn-blue)' }}
              >
                <Send className="h-3.5 w-3.5" />
                <span>{status.type === 'submitting' ? 'Sending...' : 'Send message →'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
