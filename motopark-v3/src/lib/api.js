/**
 * Tiny fetch wrapper around the backend API.
 *
 * Base URL comes from VITE_API_URL (see .env / .env.example). When it is unset,
 * or a request fails/times out, callers are expected to fall back to local mock
 * data — the site stays usable with the backend offline. Keep this layer thin:
 * no caching, no retries; data shaping lives in src/data/catalog.js.
 */
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const apiBase = BASE;
export const hasApi = Boolean(BASE);

export async function apiGet(path, { timeout = 4000 } = {}) {
  if (!BASE) throw new Error('VITE_API_URL is not set');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(`${BASE}${path}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`GET ${path} → HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}
