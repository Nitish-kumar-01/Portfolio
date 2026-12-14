const UTM_STORAGE_KEY = 'nk_portfolio_utm';

export function captureUtmParams() {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const utm = {};

  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach((key) => {
    const val = params.get(key);
    if (val) utm[key] = val;
  });

  if (Object.keys(utm).length > 0) {
    window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
  }
}

export function getUtmContext() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function trackEvent(name, data = {}) {
  if (typeof window === 'undefined') return;
  const payload = { ...getUtmContext(), ...data };

  if (typeof window.va === 'function') {
    window.va('event', { name, ...payload });
  }
}
