export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message, website, utm } = req.body || {};

  // Honeypot check
  if (website) {
    return res.status(200).json({ ok: true });
  }

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  // Optional Resend delivery if configured in Vercel environment variables
  if (process.env.RESEND_API_KEY) {
    try {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [process.env.CONTACT_TO_EMAIL || 'nitishkumarnh45@gmail.com'],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nSource: ${utm?.utm_source || 'direct'}\n\nMessage:\n${message}`,
        }),
      });

      if (!emailRes.ok) {
        throw new Error('Resend delivery failed');
      }

      return res.status(200).json({ ok: true, deliveredVia: 'resend' });
    } catch {
      return res.status(502).json({ error: 'Email relay unavailable; please use direct mail.' });
    }
  }

  // Optional webhook (e.g., Formspree / Discord / Slack)
  if (process.env.CONTACT_WEBHOOK_URL) {
    try {
      const hookRes = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          utm: utm || {},
          receivedAt: new Date().toISOString(),
        }),
      });

      if (!hookRes.ok) {
        throw new Error('Webhook failed');
      }

      return res.status(200).json({ ok: true, deliveredVia: 'webhook' });
    } catch {
      return res.status(502).json({ error: 'Webhook unavailable; please use direct mail.' });
    }
  }

  // Signal client to fall back cleanly to mailto: when no server relay key is set
  return res.status(501).json({
    error: 'No server email relay configured yet.',
  });
}
