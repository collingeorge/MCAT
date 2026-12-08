-- D1 database "mcat-visits", bound to the Worker mcat-security-headers as VISITS.
-- One row per page a person's browser opens. No IP address, cookie, account or full user agent is stored.
CREATE TABLE IF NOT EXISTS visits (
  id INTEGER PRIMARY KEY,
  day TEXT NOT NULL,        -- UTC date, YYYY-MM-DD
  page TEXT NOT NULL,       -- e.g. /index.html
  country TEXT NOT NULL,    -- two-letter code from Cloudflare, or ''
  device TEXT NOT NULL,     -- desktop | mobile | tablet
  browser TEXT NOT NULL,    -- Chrome | Edge | Firefox | Safari | Other
  ref TEXT NOT NULL,        -- referring site's host name when it is another site, else ''
  entry INTEGER NOT NULL    -- 1 when the visit came from outside the app, 0 for a page opened inside it
);
CREATE INDEX IF NOT EXISTS visits_day ON visits (day);

-- Useful queries (D1 console):
-- SELECT day, SUM(entry) AS visits, COUNT(*) AS page_views FROM visits GROUP BY day ORDER BY day DESC;
-- SELECT page, COUNT(*) AS views FROM visits GROUP BY page ORDER BY views DESC;
-- SELECT country, device, browser, COUNT(*) AS views FROM visits GROUP BY 1, 2, 3 ORDER BY views DESC;
-- SELECT ref, COUNT(*) AS visits FROM visits WHERE ref <> '' GROUP BY ref ORDER BY visits DESC;
-- The Worker deletes rows older than 90 days on its own (about one write in 100).
