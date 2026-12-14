import { useEffect, useState } from 'react';
import { Send, X } from 'lucide-react';
import portfolio from '../data/portfolio.json';
import { getUtmContext, trackEvent } from '../utils/analytics';

export default function MessageModal({ open, onClose }) {
  const { identity } = portfolio;
  const [form, setForm] = useState({ name: '', contact: '', message: '', website: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return;

    if (!form.name.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please enter your name and message.' });
      return;
    }

    setStatus({ type: 'submitting', text: 'Sending...' });
    const utm = getUtmContext();
    trackEvent('contact_modal_submit', { hasUtm: Boolean(utm.utm_source) });

    const senderEmail = form.contact.includes('@') ? form.contact.trim() : 'no-email@visitor.local';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: senderEmail,
          message: `${form.contact ? `Contact: ${form.contact}\n\n` : ''}${form.message}`,
          utm,
        }),
      });
      if (res.ok) {
        setStatus({ type: 'success', text: 'Message sent! Nitish will get back to you.' });
        setForm({ name: '', contact: '', message: '', website: '' });
        return;
      }
      throw new Error('Fallback');
    } catch {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
      const body = encodeURIComponent(
        `From: ${form.name}${form.contact ? ` (${form.contact})` : ''}\n\n${form.message}`
      );
      window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
      setStatus({ type: 'success', text: 'Opening your email app to send directly to Nitish.' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Send a message to Nitish Kumar"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-strong bg-surface p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink">Send me a message</h2>
            <p className="mt-1 text-xs text-muted">
              A question, full-time SDE opportunity, or just a hello — everyone&apos;s welcome.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close message dialog"
            className="rounded-lg p-1.5 text-muted hover:bg-elevated hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5" noValidate>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
            className="hidden"
            aria-hidden="true"
          />

          <div>
            <label htmlFor="modal-name" className="block font-mono text-xs text-muted">
              Name or alias
            </label>
            <input
              id="modal-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Recruiter / Engineer name"
              className="mt-1 w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="modal-contact" className="block font-mono text-xs text-muted">
              Email or LinkedIn link (optional)
            </label>
            <input
              id="modal-contact"
              type="text"
              value={form.contact}
              onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
              placeholder="you@company.com or linkedin.com/in/..."
              className="mt-1 w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="modal-msg" className="block font-mono text-xs text-muted">
              Message
            </label>
            <textarea
              id="modal-msg"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Full-time SDE role details or message..."
              className="mt-1 w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-cyan-400 focus:outline-none"
            />
          </div>

          {status.text && (
            <p
              className={`font-mono text-xs ${
                status.type === 'error' ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              {status.text}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-line px-4 py-2 text-xs font-medium text-muted hover:text-ink"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-cyan-400 disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{status.type === 'submitting' ? 'Sending...' : 'Send message →'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
