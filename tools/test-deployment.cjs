// Custom-domain delivery: the app lives on its own origin (mcat.collinbgeorge.com via GitHub Pages).
// The old collinbgeorge.com/study/mcat/* Worker only redirects; the optional headers Worker adds
// security headers on the subdomain without changing content.
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const root = __dirname + '/..';
const load = (file, fetchImpl) => {
  const ctx = vm.createContext({ URL, Request, Response, Headers, fetch: fetchImpl });
  vm.runInContext(fs.readFileSync(root + '/deploy/' + file, 'utf8').replace('export default', 'globalThis.worker ='), ctx);
  return ctx.worker;
};
async function main() {
  // Pages publishes the custom domain from the CNAME file.
  assert.equal(fs.readFileSync(root + '/CNAME', 'utf8').trim(), 'mcat.collinbgeorge.com');

  // 1. Old path: redirect only, never fetch or forward anything.
  let fetched = 0;
  const redirect = load('cloudflare-mcat-proxy.mjs', async () => { fetched++; return new Response('x'); });
  let r = await redirect.fetch(new Request('https://collinbgeorge.com/study/mcat/index.html?code=PRIVATE_CODE&passage=p_bio_1', { headers: { Cookie: 'private_cookie', Authorization: 'private_token' } }));
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('Location'), 'https://mcat.collinbgeorge.com/index.html?passage=p_bio_1', 'page context kept, auth code dropped');
  r = await redirect.fetch(new Request('https://collinbgeorge.com/study/mcat/'));
  assert.equal(r.headers.get('Location'), 'https://mcat.collinbgeorge.com/');
  r = await redirect.fetch(new Request('https://collinbgeorge.com/study/mcat'));
  assert.equal(r.status, 301); assert.equal(r.headers.get('Location'), 'https://mcat.collinbgeorge.com/');
  r = await redirect.fetch(new Request('https://collinbgeorge.com/study/mcat/exam-session.html?exam=%3Cscript%3E'));
  assert.equal(r.headers.get('Location'), 'https://mcat.collinbgeorge.com/exam-session.html', 'unsafe context values are dropped');
  r = await redirect.fetch(new Request('https://collinbgeorge.com/projects/')); assert.equal(r.status, 404);
  r = await redirect.fetch(new Request('https://collinbgeorge.com/study/mcat/%2F..%2Fprivate')); assert.equal(r.status, 400);
  r = await redirect.fetch(new Request('https://collinbgeorge.com/study/mcat/..%2F..%2Fx')); assert.equal(r.status, 400);
  r = await redirect.fetch(new Request('https://collinbgeorge.com/study/mcat/index.html', { method: 'POST', body: 'private' })); assert.equal(r.status, 405);
  r = await redirect.fetch(new Request('https://collinbgeorge.com/study/mcat/https:%2F%2Fevil.example')); assert.equal(r.status, 400, 'no open redirect');
  assert.equal(fetched, 0, 'the redirect Worker never fetches upstream');

  // 2. Subdomain headers: pass-through content, security headers added, cookies stripped.
  const calls = [];
  const headers = load('cloudflare-mcat-headers.mjs', async req => { calls.push(req); return new Response('app body', { status: 200, headers: { 'Content-Type': 'text/html', 'Set-Cookie': 'upstream=1' } }); });
  r = await headers.fetch(new Request('https://mcat.collinbgeorge.com/index.html'));
  assert.equal(await r.text(), 'app body'); assert.equal(calls.length, 1);
  assert.equal(r.headers.get('X-Frame-Options'), 'DENY'); assert.equal(r.headers.get('Content-Security-Policy'), "frame-ancestors 'none'");
  assert.equal(r.headers.get('X-Content-Type-Options'), 'nosniff'); assert.match(r.headers.get('Strict-Transport-Security'), /max-age=31536000/);
  assert.equal(r.headers.get('Set-Cookie'), null); assert.equal(r.headers.get('Content-Type'), 'text/html');
  r = await headers.fetch(new Request('https://collinbgeorge.com/anything')); assert.equal(r.status, 404); assert.equal(calls.length, 1, 'other hosts are not proxied');

  // 2b. Visit counting on the server (2026-12-07): a person's page opens only; no IP, cookie or full user agent.
  { const ctx = vm.createContext({ URL, Request, Response, Headers, fetch: async () => new Response('page', { status: 200 }) });
    vm.runInContext(fs.readFileSync(root + '/deploy/cloudflare-mcat-headers.mjs', 'utf8').replace('export default', 'globalThis.worker ='), ctx);
    const CHROME = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';
    const nav = { 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Mode': 'navigate', 'Sec-Fetch-Site': 'cross-site', 'User-Agent': CHROME, Referer: 'https://www.google.com/', Cookie: 'private' };
    // Plain request objects: Sec-Fetch-*, Referer and Cookie are browser-controlled headers a Request may refuse.
    const req = (path, h = nav, method = 'GET') => ({ url: 'https://mcat.collinbgeorge.com' + path, method, headers: new Headers(h) });
    const row = (q, status = 200) => JSON.parse(JSON.stringify(ctx.visitRow(q, new Response('x', { status }), new Date('2026-12-07T12:00:00Z'))));
    assert.deepEqual(row(req('/')), { day: '2026-12-07', page: '/index.html', country: '', device: 'desktop', browser: 'Chrome', ref: 'www.google.com', entry: 1 });
    assert.equal(row(req('/exams.html', { ...nav, 'Sec-Fetch-Site': 'same-origin', Referer: 'https://mcat.collinbgeorge.com/index.html' })).ref, '', 'own pages are not a referrer');
    assert.equal(row(req('/exams.html', { ...nav, 'Sec-Fetch-Site': 'same-origin' })).entry, 0, 'a page opened inside the app is a page view, not a new visit');
    assert.equal(row(req('/', { ...nav, 'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' })).device, 'mobile');
    for (const ua of ['Mozilla/5.0 (Windows NT 10.0; Microsoft Windows 10.0.26200; en-US) PowerShell/7.7.0', 'curl/8.5.0', 'Mozilla/5.0 (compatible; Googlebot/2.1)', 'Mozilla/5.0 (owner site verification)',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36', ''])
      assert.equal(row(req('/', { ...nav, 'User-Agent': ua })), null, 'not counted: ' + ua);
    assert.equal(row(req('/js/app.js', { ...nav, 'Sec-Fetch-Dest': 'script', 'Sec-Fetch-Mode': 'no-cors' })), null, 'files the page loads are not counted');
    assert.equal(row(req('/', { 'User-Agent': CHROME })), null, 'only browser navigations count');
    assert.equal(row(req('/missing.html'), 404), null); assert.equal(row(req('/', nav, 'HEAD')), null);
    assert.equal(row(req('/a%3Cb%3E.html')), null, 'odd page names are not stored');
    for (const p of ['/about', '/about/', '/about.html']) assert.equal(row(req(p)).page, '/about.html', 'pages opened without .html count too: ' + p);
    for (const p of ['/sw.js', '/robots.txt', '/data/cards.json', '/a/b']) assert.equal(row(req(p)), null, 'files and nested paths are not pages: ' + p);
    // The write: only the seven fields, after the response; a failing database never breaks the page.
    const writes = [], waits = [];
    const env = { VISITS: { prepare: sql => ({ bind: (...a) => ({ run: async () => { writes.push({ sql, a }); } }), run: async () => {} }) } };
    r = await ctx.worker.fetch(req('/'), env, { waitUntil: p => waits.push(p) }); await Promise.all(waits);
    assert.equal(await r.text(), 'page'); assert.equal(writes.length, 1);
    assert.match(writes[0].sql, /^INSERT INTO visits \(day, page, country, device, browser, ref, entry\) VALUES/);
    assert.deepEqual(writes[0].a.slice(1), ['/index.html', '', 'desktop', 'Chrome', 'www.google.com', 1]);
    assert(!JSON.stringify(writes).includes('private') && !JSON.stringify(writes).includes(CHROME), 'no cookie or full user agent stored');
    const broken = { VISITS: { prepare: () => { throw new Error('db down'); } } };
    r = await ctx.worker.fetch(req('/'), broken, { waitUntil() {} }); assert.equal(r.status, 200, 'a database error never affects the page');
    r = await ctx.worker.fetch(req('/')); assert.equal(r.status, 200, 'without the binding nothing is recorded');
    assert.match(fs.readFileSync(root + '/deploy/visits.sql', 'utf8'), /CREATE TABLE IF NOT EXISTS visits \(/); }

  // 3. The app itself is origin-relative, so it runs unchanged at the subdomain root.
  assert.equal(JSON.parse(fs.readFileSync(root + '/manifest.webmanifest', 'utf8')).scope, './');
  assert.doesNotMatch(fs.readFileSync(root + '/sw.js', 'utf8'), /study\/mcat|github\.io/);
  // 4. Versioned scripts: after a deploy the browser must not take a script from its HTTP cache. Every js/ and data/
  // script URL (each page's script tags, the app's on-demand loads in BANKS and the drawings) carries ?v=<sw.js
  // CACHE>, the service worker precaches the same URLs, and its network fetches revalidate (cache: 'no-cache').
  { const sw = fs.readFileSync(root + '/sw.js', 'utf8'), CACHE = /const CACHE = '([^']+)';/.exec(sw)[1], V = '?v=' + CACHE;
    const swCtx = vm.createContext({ URL, self: { addEventListener() {}, registration: { scope: 'https://x.test/' } }, location: { origin: 'https://x.test' } });
    vm.runInContext(sw + '\n;globalThis.__sw = { ASSETS, RUNTIME, SCRIPTS };', swCtx);
    const { ASSETS, RUNTIME, SCRIPTS } = swCtx.__sw;
    const app = fs.readFileSync(root + '/js/app.js', 'utf8');
    assert.equal(/^const ASSET_V = '([^']*)';$/m.exec(app)[1], V, 'js/app.js ASSET_V is the current CACHE version (run node tools/generate-pages.cjs)');
    assert(app.includes('el.src = src + ASSET_V;') && app.includes("el.src = 'data/structures.js' + ASSET_V;"), 'on-demand loads (BANKS, drawings) add the version');
    const banks = Object.values(new Function('return ' + /const BANKS = (\{[^\n]+\});/.exec(app)[1])()).flat();
    const pages = fs.readdirSync(root).filter(f => f.endsWith('.html'));
    assert(pages.length >= 13);
    let tags = 0;
    for (const page of pages) {
      const html = fs.readFileSync(root + '/' + page, 'utf8');
      for (const [, src] of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)) {
        if (!/^(js|data)\//.test(src)) continue;
        tags++;
        assert(src.endsWith('.js' + V), `${page}: ${src} carries ${V}`);
        assert(SCRIPTS.includes(src.slice(0, -V.length)), `${page}: ${src} is precached by sw.js`);
      }
      assert.doesNotMatch(html, /<script\b[^>]*\bsrc="(js|data)\/[^"?]+"/, page + ': no unversioned script');
    }
    for (const a of [...ASSETS, ...RUNTIME].filter(a => /^(js|data)\//.test(a))) assert(a.endsWith(V), 'sw.js asset ' + a + ' carries the version');
    for (const f of banks) assert(SCRIPTS.includes(f), f + ' (BANKS) is precached at its versioned URL');
    assert(RUNTIME.includes('data/structures.js' + V), 'the drawings are cached at their versioned URL');
    const fetches = [...sw.matchAll(/fetch\(req(?:, (\{[^}]*\}))?\)/g)].map(m => m[1] || '');
    assert(fetches.length >= 2 && fetches.every(o => o.includes("cache: 'no-cache'")), 'every service-worker network fetch revalidates (cache: no-cache)');
    assert(/async function networkFirst[\s\S]*?fetch\(req, \{ cache: 'no-cache' \}\)/.test(sw), 'network-first uses cache: no-cache');
    assert(/async function cacheFirst[\s\S]*?cache\.match\(req\);/.test(sw), 'cached data matches only its exact versioned URL');
    console.log(`Versioned scripts: ${tags} script tags in ${pages.length} pages, ${banks.length} on-demand banks and the drawings at ${V}.`); }
  // Regression (review 3): developer tools (validate.html runs an inline script without the CSP) and internal notes are
// excluded from the published site.
{ const cfg = fs.readFileSync(root + '/_config.yml', 'utf8'); for (const dir of ['tools', 'docs']) assert.match(cfg, new RegExp('^\\s*-\\s*' + dir + '\\s*$', 'm'), dir + '/ is not published'); }
console.log('Deployment passed: CNAME for mcat.collinbgeorge.com; old path 301-redirects with no fetching, forwarding, auth-code carry-over, traversal or open redirect; subdomain headers Worker adds frame-ancestors/XFO/nosniff/HSTS and strips cookies; app is origin-relative.');
}
main().catch(e => { console.error(e); process.exitCode = 1; });
