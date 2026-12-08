// Optional: route mcat.collinbgeorge.com/* here once that DNS record is proxied by Cloudflare.
// GitHub Pages cannot send response headers and a meta-tag CSP cannot block framing, so this passes
// each request through to GitHub Pages unchanged and adds security headers to the response.
const HEADERS = {
  'Content-Security-Policy': "frame-ancestors 'none'",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Strict-Transport-Security': 'max-age=31536000',
};
// Visit counting on the server (2026-12-07): no script on the page, no cookie, no IP address, no full user agent.
// When a person's browser opens a page (an HTML navigation), one row goes to the D1 database bound as VISITS:
// day, page, country, device type, browser family, the referring site when it is another site, and entry (1 when
// the visit arrives from outside the app). Bots, crawlers and command-line tools are skipped. Without the binding,
// nothing is recorded; a failed write never affects the page.
const NOT_A_PERSON = /bot|crawl|spider|slurp|headless|curl|wget|python|powershell|httpclient|java\/|go-http|node-fetch|axios|scrapy|preview|monitor|uptime|verification|claude|lighthouse|facebookexternalhit|embedly/i;
function visitRow(request, response, now = new Date()) {
  if (request.method !== 'GET' || response.status !== 200) return null;
  const h = request.headers, ua = h.get('User-Agent') || '';
  if (h.get('Sec-Fetch-Dest') !== 'document' || h.get('Sec-Fetch-Mode') !== 'navigate') return null;
  if (!/^Mozilla\/5\.0 \(/.test(ua) || NOT_A_PERSON.test(ua)) return null;
  // GitHub Pages also serves /about.html at /about, so both are stored as /about.html.
  const url = new URL(request.url), path = url.pathname === '/' ? '/index' : url.pathname.replace(/\/$/, '');
  const page = /\.html$/.test(path) ? path : path + '.html';
  if (!/^\/[a-z0-9-]+\.html$/.test(page)) return null;
  let ref = '';
  try { const r = new URL(h.get('Referer') || ''); if (r.hostname !== url.hostname && /^https?:$/.test(r.protocol)) ref = r.hostname.slice(0, 80); } catch { ref = ''; }
  const device = /iPad|Tablet/.test(ua) ? 'tablet' : /Mobi|Android|iPhone/.test(ua) ? 'mobile' : 'desktop';
  const browser = /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Other';
  const country = /^[A-Z]{2}$/.test(String(request.cf && request.cf.country)) ? request.cf.country : '';
  return { day: now.toISOString().slice(0, 10), page, country, device, browser, ref, entry: h.get('Sec-Fetch-Site') === 'same-origin' ? 0 : 1 };
}
function recordVisit(request, response, env, ctx) {
  try {
    const row = env && env.VISITS && ctx ? visitRow(request, response) : null;
    if (!row) return;
    ctx.waitUntil(env.VISITS.prepare('INSERT INTO visits (day, page, country, device, browser, ref, entry) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(row.day, row.page, row.country, row.device, row.browser, row.ref, row.entry).run().catch(() => null));
    // Rows are kept 90 days: about one write in 100 also clears older rows.
    if (Math.random() < 0.01) ctx.waitUntil(env.VISITS.prepare("DELETE FROM visits WHERE day < date('now', '-90 days')").run().catch(() => null));
  } catch { /* counting never affects the page */ }
}
export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).hostname !== 'mcat.collinbgeorge.com') return new Response('Not found', { status: 404 });
    const response = await fetch(request);
    const headers = new Headers(response.headers);
    for (const [k, v] of Object.entries(HEADERS)) headers.set(k, v);
    headers.delete('Set-Cookie');
    recordVisit(request, response, env, ctx);
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
};
