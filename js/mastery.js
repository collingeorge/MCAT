// Section Mastery path: one MCAT section at a time, as the exam tests it: C/P first, then B/B, then P/S.
//   First: a diagnostic (a full section, scored 118–132, weak AAMC content categories shown; it can be retaken).
//   Then every day, exactly 3 steps: 1 50 flashcards (C/P: the Practice Test flashcards of data/cp-test-cards.js, built
//   from the C/P questions of Practice Exams 1, 3, 4, 5 and 6; no QBank card) → 2 up to 20 guided Practice Exam cards (quiz-miss twins first, then core methods) with step-by-step
//   lessons → 3 a 30-question quiz from data/cp-pool.js (half an AAMC section in exam order), open any time
//   (the flashcards are its goal; every step runs again as another set) → done for the day at goal, otherwise a follow-up on the quiz's misses and weak categories with
//   flashcards and guided cards.
//   C/P follows the AAMC blueprint (MASTERY.blueprint) exactly: each step's count is split 100% over all 10 content
//   categories by how often AAMC tests each one (masteryBlueprintSplit: largest remainder, ties to the heavier
//   category), cards in the AAMC discipline mix over the whole day (masteryDiscQuota). Weakness never changes a
//   count: it changes which cards are picked within a category (missed and due cards, then the weakest sub-topics,
//   then the rest; masteryTierPick) and is marked on TODAY.
//   Every day with a blueprint uses the exact split, today included: a day row saved earlier (5 content categories
//   a day, or split 'blueprint') is rewritten to split 'exact' when it loads, keeping the answers it already counted
//   (flashT, guidedT by category) and its weak marks. Fields of the removed passage step (prac, pracT, pracD, pracS,
//   pracX, pracUsed) are ignored.
//   Reaching the goal (128 by default) on the quiz on MASTERY.passDays separate days in a row moves the path to the
//   next section, which starts with its own diagnostic.
// Only approved content is used. C/P: the Practice Test flashcards (data/cp-test-cards.js), the Practice Exam cards
// of Practice Exams 1, 3, 4, 5 and 6 (no Sample Test card) and the C/P diagnostic and quiz passages (data/cp-diagnostic.js,
// data/cp-pool.js). Other sections, until they have their own sets: the QBank cards.
// The scaled scores use the app's raw-to-scaled table (rawToScaled in app.js): an estimate, not an AAMC score.
// masteryPlan() is pure (no storage, DOM or clock) so tools/test-mastery.cjs can test it with node.
const MASTERY = {
  order: ['cp', 'bb', 'ps', 'cars'],   // MCAT sections (CARS last, 2026-11-29: its own Practice Test flashcards and sets)
  topicsPerDay: 5,      // content categories a day, for sections without a blueprint (and days saved before it)
  perDay: [50, 30, 20], // flashcards, and Practice Exam cards, per day (the student picks; 50 by default)
  rulesPerDay: 10,      // C/P: rule cards in the daily rules warm-up, required before the flashcards
  quizCats: { '5D': 7, '5E': 5, '4E': 4, '5A': 3, '4D': 3, '4C': 2, '4B': 2, '5B': 2, '4A': 1, '5C': 1 },   // C/P quiz, per 30
  guidedPerDay: 20,
  reviewPerRun: 30,     // Review your misses: cards per run (the rest wait for the next run)     // C/P: guided Practice Exam cards a day (misses first, then core methods in weak categories)
  commonShows: 3,       // a common-tier card: the first pass and at most 2 reviews (a miss counts as one)
  // Each section's AAMC content categories (the exam's own outline).
  topics: {
    cp: ['4A', '4B', '4C', '4D', '4E', '5A', '5B', '5C', '5D', '5E'],
    bb: ['1A', '1B', '1C', '1D', '2A', '2B', '2C', '3A', '3B'],
    ps: ['6A', '6B', '6C', '7A', '7B', '7C', '8A', '8B', '8C', '9A', '9B', '10A'],
    cars: ['CMP', 'RWT', 'RBT'],   // AAMC's three CARS skills
  },
  // Diagnostic: a full AAMC section (59 questions: 10 passages + single questions), enough data to rank every
  // content category. End-of-day test: half a section (30: 5 passages + ~10 single). Both at exam pace.
  diagSize: 59, diagPassages: 10,
  // The current diagnostic's id per section (CP_DIAG.id): a diagnostic saved with another id, or none, is an earlier
  // version (the 2026-11 rebuild made every question a twin of a studied card).
  diagVersion: { cp: 'cp_diag2', bb: 'bb_diag1', ps: 'ps_diag1', cars: 'cars_diag1' },
  testSize: 30, testPassages: 5,
  goals: [128, 129],
  defaultGoal: 128,
  passDays: 2,          // separate days in a row at or above the goal
  weakBelow: 84,        // % correct in a topic below this (≈128) counts as weak
  // AAMC blueprint, in % of all 354 C/P questions on Practice Exams 1–6: content categories, disciplines,
  // scientific skills (SIRS) and difficulty (E easy, M medium, D difficult, X hardest), for reference.
  // Every day's flashcards and Practice Exam cards are split 100% by the category and discipline weights.
  blueprint: {
    cp: {
      cats: { '5D': 24, '5E': 15, '4E': 13, '5A': 9, '4D': 8, '4C': 8, '4B': 7, '5B': 6, '4A': 5, '5C': 4 },
      discs: { gen_chem: 32, biochemistry: 25, physics: 25, organic_chem: 16, biology: 2 },
      skills: { 'SIRS 1': 37, 'SIRS 2': 44, 'SIRS 3': 10, 'SIRS 4': 10 },
      diffs: { D: 39, M: 30, X: 21, E: 10 },
    },
    // B/B (2026-11-29): the 354 B/B questions of Practice Exams 1, 3, 4, 5, 6 and the Sample Test, counted.
    bb: {
      cats: { '1B': 63, '1A': 59, '1D': 54, '3B': 54, '3A': 37, '2A': 36, '1C': 21, '2B': 16, '2C': 14 },
      discs: { biology: 243, biochemistry: 89, gen_chem: 11, organic_chem: 11 },
      skills: { 'SIRS 2': 153, 'SIRS 1': 135, 'SIRS 4': 37, 'SIRS 3': 29 },
    },
    // P/S (2026-11-29): the 354 P/S questions of Practice Exams 1, 3, 4, 5, 6 and the Sample Test, counted.
    ps: {
      cats: { '7A': 60, '6B': 57, '8C': 35, '7C': 32, '9B': 27, '7B': 24, '9A': 24, '6A': 23, '8A': 20, '8B': 19, '10A': 17, '6C': 16 },
      discs: { psychology: 229, sociology: 108, biology: 17 },
      skills: { 'SIRS 2': 144, 'SIRS 1': 130, 'SIRS 3': 41, 'SIRS 4': 39 },
    },
    // CARS (2026-11-29): the 318 CARS questions of Practice Exams 1, 3, 4, 5, 6 and the Sample Test, by skill.
    cars: {
      cats: { RBT: 129, CMP: 98, RWT: 91 },
      discs: { cars: 318 },
    },
  },
  oldBonusShare: 0.2,   // only for a day saved with split 'blueprint' (its two weak categories got +20%): that day only
  secondsPerItem: 95,   // timed test pace: the exam's 95 min for 59 questions is about 97 s each
};

// ── Pure planning ──
function masteryNormalize(raw) {
  const m = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const goal = MASTERY.goals.includes(m.goal) ? m.goal : MASTERY.defaultGoal;
  // Saved (and cloud-synced) results reach the page as HTML text, so every number must be a real number.
  const tests = (Array.isArray(m.tests) ? m.tests : []).filter(t => t && MASTERY.order.includes(t.subj) && typeof t.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(t.day)
    && Number.isInteger(t.scaled) && Number.isInteger(t.correct) && Number.isInteger(t.total) && t.total > 0 && t.correct >= 0 && t.correct <= t.total
    && Number.isFinite(t.pct) && (t.kind === 'diagnostic' || t.kind === 'daily')).map(masteryCleanReview).map(masteryRescore);
  const days = m.days && typeof m.days === 'object' && !Array.isArray(m.days) ? m.days : {};
  const passed = m.passed && typeof m.passed === 'object' && !Array.isArray(m.passed) ? m.passed : {};
  const current = MASTERY.order.includes(m.current) ? m.current : null;
  const perDay = MASTERY.perDay.includes(m.perDay) ? m.perDay : MASTERY.perDay[0];
  // Daily quiz sets already taken, most recent last ({id, day}), so the next quiz picks one not seen yet.
  const usedSets = (Array.isArray(m.usedSets) ? m.usedSets : []).filter(u => u && typeof u.id === 'string' && typeof u.day === 'string').slice(-60);
  // Rule cards of the rules warm-up: {id: {d: last day seen, ok: last marked "Got it"}} (synced text: checked).
  const rules = Object.fromEntries(Object.entries(m.rules && typeof m.rules === 'object' && !Array.isArray(m.rules) ? m.rules : {})
    .filter(([id, r]) => /^r-[a-z0-9-]+$/.test(id) && r && typeof r.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.d) && typeof r.ok === 'boolean').map(([id, r]) => [id, { d: r.d, ok: r.ok }]));
  // Deck restarts ({'cp:flashcards': ms}; the user, 2026-11-29: review a whole deck again): a card counts as studied
  // in the deck only when answered after its deck's restart. Card memory (spacing, misses) is kept.
  const deckFrom = Object.fromEntries(Object.entries(m.deckFrom && typeof m.deckFrom === 'object' && !Array.isArray(m.deckFrom) ? m.deckFrom : {})
    .filter(([k, v]) => /^(cp|bb|ps|cars):(flashcards|guided)$/.test(k) && Number.isFinite(v) && v > 0));
  // Missed cards fixed in a review ({id: day}; the user, 2026-12-06): right on the first try in Retry missed, Review your
  // misses or This week's misses. A fixed card leaves the misses lists until it is missed again.
  const dayMap = v => Object.fromEntries(Object.entries(v && typeof v === 'object' && !Array.isArray(v) ? v : {})
    .filter(([id, d]) => /^[\w:.#-]{1,60}$/.test(id) && typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)));
  const fixed = dayMap(m.fixed);
  // Week-old cards (the user, 2026-12-07): the day a flashcard was first answered right ({id: day}), and the day its
  // one week-later review was done ({id: day}).
  const rightOn = dayMap(m.rightOn), weekDone = dayMap(m.weekDone);
  // Get ready for the AAMC exam: {card id: 1 ready, 0 missed}, from each card's latest first answer.
  const ready = Object.fromEntries(Object.entries(m.ready && typeof m.ready === 'object' && !Array.isArray(m.ready) ? m.ready : {}).filter(([id, v]) => /^pst-[\w-]{1,40}$/.test(id) && (v === 0 || v === 1)));
  // January plan: each finished hour's quiz (kept apart from tests, so 10 questions never move a section score), and each
  // hour's cards answered so far.
  const okId = x => typeof x === 'string' && /^[\w:.#-]{1,60}$/.test(x);
  const blocks = (Array.isArray(m.blocks) ? m.blocks : []).filter(t => t && t.kind === 'block' && MASTERY.order.includes(t.subj) && /^\d{4}-\d{2}-\d{2}$/.test(t.day) && /^jan\d+_[a-z]+\d+$/.test(t.setId)
    && Number.isFinite(t.t) && Number.isInteger(t.correct) && Number.isInteger(t.total) && t.total > 0 && t.correct >= 0 && t.correct <= t.total).map(masteryCleanReview)
    .map(({ subj, day, t, kind, correct, total, setId, answers, answered, timedOut }) => ({ subj, day, t, kind, correct, total, setId, ...(answers ? { answers } : {}), ...(answered != null ? { answered } : {}), ...(timedOut ? { timedOut } : {}) })).slice(-300);
  const hours = Object.fromEntries(Object.entries(m.hours && typeof m.hours === 'object' && !Array.isArray(m.hours) ? m.hours : {})
    .filter(([id, r]) => /^jan\d+_[a-z]+\d+$/.test(id) && r && typeof r.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.day))
    .map(([id, r]) => { const ids = v => (Array.isArray(v) ? v : []).filter(okId).slice(0, 60), seen = ids(r.seen); return [id, { day: r.day, seen, n: seen.length, miss: ids(r.miss) }]; }));
  return { goal, tests, days, passed, current, perDay, usedSets, rules, deckFrom, fixed, rightOn, weekDone, ready, blocks, hours };
}
// A test row's review fields (synced text reaches the page, so each is checked): setId, answers [{qid, chosen
// (original choice index, null = not reached), right, ms, u: true when a backfilled answer is uncertain}], answered,
// notReached ({category: n}), timedOut, backfilled.
// Saved scores follow the current raw-to-scaled table (rawToScaled in app.js; the user, 2026-12-02: re-score earlier
// tests on the AAMC curve). Outside the page (no app.js) the saved score is kept.
function masteryRescore(t) {
  return typeof rawToScaled === 'function' ? { ...t, scaled: rawToScaled(100 * t.correct / t.total) } : t;
}
function masteryCleanReview(t) {
  const out = { ...t };
  for (const k of ['answers', 'setId', 'answered', 'notReached', 'timedOut', 'backfilled', 'rest']) delete out[k];
  if (typeof t.setId === 'string' && /^[\w-]{1,40}$/.test(t.setId)) out.setId = t.setId;
  // mk: true = the question was marked ⚑ on the quiz (a guess), so it is reviewed with the misses.
  if (Array.isArray(t.answers) && t.answers.length <= 120) {
    const a = t.answers.filter(x => x && typeof x.qid === 'string' && /^[\w:.#-]{1,60}$/.test(x.qid) && (x.chosen === null || (Number.isInteger(x.chosen) && x.chosen >= 0 && x.chosen < 8)) && typeof x.right === 'boolean')
      .map(x => ({ qid: x.qid, chosen: x.chosen, right: x.right, ms: Number.isFinite(x.ms) && x.ms >= 0 ? Math.round(x.ms) : 0, ...(x.u === true ? { u: true } : {}), ...(x.mk === true ? { mk: true } : {}), ...(x.late === true ? { late: true } : {}) }));
    if (a.length === t.answers.length) out.answers = a;
  }
  if (Number.isInteger(t.answered) && t.answered >= 0 && t.answered <= t.total) out.answered = t.answered;
  if (t.notReached && typeof t.notReached === 'object' && !Array.isArray(t.notReached)) {
    const nr = Object.fromEntries(Object.entries(t.notReached).filter(([k, n]) => /^[\w]{1,12}$/.test(k) && Number.isInteger(n) && n > 0 && n <= t.total));
    if (Object.keys(nr).length) out.notReached = nr;
  }
  if (t.timedOut === true) out.timedOut = true;
  if (t.backfilled === true) out.backfilled = true;
  // rest: the questions not reached, answered later (startRest); the timed score never changes.
  const rs = t.rest;
  if (rs && Number.isInteger(rs.correct) && Number.isInteger(rs.total) && rs.correct >= 0 && rs.correct <= rs.total && rs.total > 0 && rs.total <= t.total - t.correct) out.rest = { correct: rs.correct, total: rs.total };
  return out;
}
// Current section: the one the student picked (a mastered one too: the user, 2026-12-10, revisit any section),
// else the first not yet mastered (in path order).
function masterySubject(m, today) {
  if (m.current) return m.current;
  return MASTERY.order.find(s => !(m.passed[s] && m.passed[s] < today)) || null;
}
// Distinct test days (latest test of each day) ending at the most recent one, counted while at or above goal.
// Consecutive calendar days, ending on the latest quiz day, on which a daily quiz reached the goal. Only daily
// quizzes count (a diagnostic, or its retake, never adds to or breaks the streak); a day counts as at goal if any
// quiz that day reached it; a day with no quiz breaks the run.
function masteryStreak(tests, goal) {
  const best = new Map();
  tests.filter(t => t.kind === 'daily').forEach(t => best.set(t.day, Math.max(best.get(t.day) ?? -Infinity, t.scaled)));
  const days = [...best.keys()].sort().reverse();
  let n = 0;
  for (let i = 0; i < days.length; i++) {
    if (i > 0 && masteryDayGap(days[i], days[i - 1]) !== 1) break;
    if (best.get(days[i]) >= goal) n++; else break;
  }
  return n;
}
function masteryDayGap(a, b) { return Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 86400000); }
// Topics ranked weakest first from a test's per-category tallies {code: {c, t}}.
function masteryWeak(test) {
  if (!test || !test.cats) return [];
  return Object.entries(test.cats).filter(([k, v]) => k !== 'passage' && v && v.t > 0)
    .map(([k, v]) => ({ code: k, c: v.c, t: v.t, pct: Math.round(100 * v.c / v.t) }))
    .sort((a, b) => a.pct - b.pct || b.t - a.t);
}
// Today's content categories: up to 2 of the weakest, then the section's others that were studied longest ago (or never).
function masteryTopics(m, subj, today, latest) {
  const list = MASTERY.topics[subj] || [];
  const weak = masteryWeak(latest).filter(w => w.pct < MASTERY.weakBelow && list.includes(w.code)).map(w => w.code).slice(0, 2);
  const last = {};
  Object.keys(m.days).filter(d => d < today && m.days[d]?.subj === subj).sort().forEach(d => (m.days[d].topics || []).forEach(t => { last[t] = d; }));
  const rest = list.filter(t => !weak.includes(t)).sort((a, b) => (last[a] || '').localeCompare(last[b] || '') || list.indexOf(a) - list.indexOf(b));
  return [...weak, ...rest].slice(0, MASTERY.topicsPerDay);
}
// Splits n items over weighted codes [[code, w], …] by largest remainder: each gets the floor of its exact share,
// then the items left go to the largest remainders, a tie to the higher weight (then the one listed first). For
// C/P categories and 50 items: 5D 12, 5E 8, 4E 7, 5A 5, 4D 4, 4C 4, 4B 3, 5B 3, 4A 2, 5C 2; 5 passages go 2/1/1/1/0.
function masteryApportion(weighted, n) {
  const total = weighted.reduce((t, [, w]) => t + w, 0) || 1;
  const out = weighted.map(([, w]) => Math.floor(n * w / total + 1e-9));
  const rem = weighted.map(([, w], i) => n * w - out[i] * total);   // remainder × total (exact for whole weights)
  const left = n - out.reduce((a, b) => a + b, 0);
  weighted.map((_, i) => i).sort((i, j) => (Math.abs(rem[j] - rem[i]) > 1e-9 ? rem[j] - rem[i] : 0) || weighted[j][1] - weighted[i][1] || i - j)
    .slice(0, Math.max(0, left)).forEach(i => out[i]++);
  return out;
}
// Splits a day's total over the sub-topics as evenly as possible; the weakest (listed first) get any extra.
function masterySplit(total, n) { return Array.from({ length: n }, (_, i) => Math.floor(total / n) + (i < total % n ? 1 : 0)); }
// A section's blueprint weights [[code, weight], …], heaviest first (ties keep the listed order); null without one.
function masteryWeights(subj, key = 'cats') {
  const w = MASTERY.blueprint[subj] && MASTERY.blueprint[subj][key];
  return w ? Object.entries(w).sort((a, b) => b[1] - a[1]) : null;
}
// Splits a day's n items over every content category, 100% by blueprint weight (masteryApportion). Weak categories
// are only marked (weak: true): their counts stay at the AAMC weight. oldBonus: a day saved with split 'blueprint'
// before the exact split keeps its +20% (MASTERY.oldBonusShare) half each to its two weakest, for that day only.
// caps {code: items in the pool}: a category with too few gives its shortfall to the next categories by weight
// (wrapping round) that have items left. Returns, heaviest first: [{code, need, base (the AAMC share), extra (over
// the AAMC share for weakness: 0 except on an old bonus day), weak, short (moved out), to (codes it went to),
// spill (moved in)}]; need = base plus extra, minus short, plus spill.
function masteryBlueprintSplit(n, weights, weak = [], caps = null, oldBonus = false) {
  const codes = weights.map(([c]) => c);
  weak = [...new Set(weak)].filter(c => codes.includes(c)).slice(0, 2);
  const bonus = {};
  if (oldBonus && weak.length) {
    const extra = n - Math.round(n * (1 - MASTERY.oldBonusShare));
    bonus[weak[0]] = Math.ceil(extra / 2); if (weak.length > 1) bonus[weak[1]] = extra - bonus[weak[0]];
  }
  const base = masteryApportion(weights, n - Object.values(bonus).reduce((a, b) => a + b, 0));
  const out = codes.map((code, i) => ({ code, need: base[i] + (bonus[code] || 0), base: base[i], extra: bonus[code] || 0, weak: weak.includes(code), short: 0, to: [], spill: 0 }));
  if (caps) {
    const cap = t => (Number.isFinite(caps[t.code]) ? Math.max(0, caps[t.code]) : 0);
    out.forEach((t, i) => {
      let over = t.need - cap(t);
      if (over <= 0) return;
      t.need -= over; t.short = over;
      for (let k = 1; k < out.length && over > 0; k++) {
        const u = out[(i + k) % out.length], moved = Math.min(cap(u) - u.need, over);
        if (moved > 0) { u.need += moved; u.spill += moved; over -= moved; t.to.push(u.code); }
      }
    });
  }
  return out;
}
// The fixed mix of a daily quiz (30 questions): every category and discipline by blueprint weight.
function masteryQuizTargets(subj, n = MASTERY.testSize) {
  if (!MASTERY.blueprint[subj]) return null;
  const part = key => { const w = masteryWeights(subj, key), s = masteryApportion(w, n); return Object.fromEntries(w.map(([k], i) => [k, s[i]])); };
  // C/P's 30-question quiz: the user's per-30 mix (2026-11-19; 4D 3, 4A 1); other sizes by weight.
  if (subj === 'cp' && n === 30) return { cats: { ...MASTERY.quizCats }, discs: part('discs') };
  return { cats: part('cats'), discs: part('discs') };
}
// Checks a quiz's questions [{cat, disc}] against that mix: each category exactly; each discipline within ±1 (one
// with a target of 1 or less, biology, at most its target). Returns the misses [{kind, code, need, got}], none: [].
function masteryQuizMix(items, subj) {
  const t = masteryQuizTargets(subj, items.length);
  if (!t) return [];
  const tally = k => items.reduce((o, q) => { o[q[k]] = (o[q[k]] || 0) + 1; return o; }, {});
  const cats = tally('cat'), discs = tally('disc'), out = [];
  for (const [code, need] of Object.entries(t.cats)) if ((cats[code] || 0) !== need) out.push({ kind: 'category', code, need, got: cats[code] || 0 });
  for (const [code, need] of Object.entries(t.discs)) { const got = discs[code] || 0; if (need <= 1 ? got > need : Math.abs(got - need) > 1) out.push({ kind: 'discipline', code, need, got }); }
  return out;
}
// Picks k of cards in the AAMC discipline mix (discW [[d, w], …]) over the disciplines the cards have; the rest,
// if a discipline runs short, from any of them.
function masteryDiscPick(cards, k, discOf, discW, pick) {
  if (k <= 0 || !cards.length) return [];
  const present = discW.filter(([d]) => cards.some(q => discOf(q) === d)), share = masteryApportion(present, Math.min(k, cards.length));
  let got = [];
  present.forEach(([d], i) => { got = got.concat(pick(cards.filter(q => discOf(q) === d), share[i])); });
  if (got.length < k) got = got.concat(pick(cards.filter(q => !got.includes(q)), k - got.length));
  return got;
}
// The day's discipline counts per category, chosen for the whole step so the day's total follows the AAMC
// discipline mix (discW) as closely as the categories allow. Category counts never change. rows [{code, k, avail:
// {disc: cards in that category}}] → {code: {disc: count}}. Each category starts at its own AAMC mix over the
// disciplines it has (capped by its cards); then, while a discipline is over its day target and another is under,
// slots move from over to under inside a category that has both (or along a chain of categories: A gives d → f in one
// category and f → e in another), so 5A's all-general-chemistry slots are offset by physics in 4E, 4C or 4B. Each move
// lowers the total distance from the day targets by 2, so it ends; it stops when no move is left.
function masteryDiscQuota(rows, discW) {
  const order = discW.map(([d]) => d), quota = {};
  for (const r of rows) {
    const present = discW.filter(([d]) => (r.avail[d] || 0) > 0), total = present.reduce((n, [d]) => n + r.avail[d], 0);
    const q = Object.fromEntries(present.map(([d]) => [d, 0]));
    let left = Math.min(r.k, total);
    masteryApportion(present, left).forEach((n, i) => { const d = present[i][0]; q[d] = Math.min(n, r.avail[d]); left -= q[d]; });
    for (const [d] of present) { const add = Math.min(left, r.avail[d] - q[d]); q[d] += add; left -= add; }
    quota[r.code] = q;
  }
  const discs = order.filter(d => rows.some(r => (r.avail[d] || 0) > 0));
  const n = rows.reduce((t, r) => t + Object.values(quota[r.code]).reduce((a, b) => a + b, 0), 0);
  const T = Object.fromEntries(masteryApportion(discW.filter(([d]) => discs.includes(d)), n).map((x, i) => [discs[i], x]));
  const count = d => rows.reduce((t, r) => t + (quota[r.code][d] || 0), 0);
  // The category to move one slot from x to y in: the one with the most x over y, then the heavier (listed first).
  const via = (x, y) => {
    let best = null;
    for (const r of rows) {
      const q = quota[r.code];
      if (!(q[x] > 0) || !((r.avail[y] || 0) > (q[y] || 0))) continue;
      if (!best || q[x] - (q[y] || 0) > quota[best][x] - (quota[best][y] || 0)) best = r.code;
    }
    return best;
  };
  for (let guard = 0; guard < 1000; guard++) {
    const c = Object.fromEntries(discs.map(d => [d, count(d)]));
    const over = discs.filter(d => c[d] > T[d]).sort((a, b) => (c[b] - T[b]) - (c[a] - T[a]) || order.indexOf(a) - order.indexOf(b));
    let path = null;
    for (const from of over) {
      // Breadth-first over disciplines: an edge x → y when some category can trade an x slot for a y card.
      const prev = { [from]: null }, queue = [from];
      let to = null;
      while (queue.length) {
        const x = queue.shift();
        for (const y of discs) {
          if (y in prev) continue;
          const cat = via(x, y);
          if (!cat) continue;
          prev[y] = [x, cat]; queue.push(y);
          if (c[y] < T[y] && (!to || T[y] - c[y] > T[to] - c[to])) to = y;
        }
      }
      if (to) { path = []; for (let y = to; prev[y]; y = prev[y][0]) path.unshift([prev[y][0], y, prev[y][1]]); break; }
    }
    if (!path) break;
    for (const [x, y, cat] of path) { quota[cat][x]--; quota[cat][y] = (quota[cat][y] || 0) + 1; }
  }
  return quota;
}
// Picks k of cards by a discipline quota {disc: n}; the rest, if a discipline runs short, from any of them.
function masteryQuotaPick(cards, k, quota, discOf, pick) {
  if (k <= 0 || !cards.length) return [];
  let got = [];
  for (const [d, n] of Object.entries(quota)) if (n > 0 && got.length < k) got = got.concat(pick(cards.filter(q => discOf(q) === d), Math.min(n, k - got.length)));
  if (got.length < k) got = got.concat(pick(cards.filter(q => !got.includes(q)), k - got.length));
  return got;
}
// Which cards to pick, never how many: tierOf(q) gives each card a rank (lower first) and the cards are taken a
// whole rank at a time; pick (the app's due-first picker) chooses within the last rank that only partly fits.
function masteryTierPick(cards, k, tierOf, pick) {
  if (!tierOf || k <= 0) return pick(cards, k);
  const groups = new Map();
  cards.forEach(q => { const t = tierOf(q); if (!groups.has(t)) groups.set(t, []); groups.get(t).push(q); });
  let got = [];
  for (const t of [...groups.keys()].sort((a, b) => a - b)) {
    if (got.length >= k) break;
    const g = groups.get(t);
    got = got.concat(g.length <= k - got.length ? g : pick(g, k - got.length));
  }
  return got;
}
// Test order: Practice Exam 1, 3, 4, 5, 6, then the question number, then the item. A Practice Test flashcard is
// placed by the earliest of its sources (`from`: 'pe1-cp:4#2' is question 4, item 2; without an item number, its id
// letter orders it); a Practice Exam card by its own src. Cards with neither (QBank cards of other sections) keep their
// picked order after them (the sort is stable).
const MASTERY_EXAMS = ['pe1', 'pe3', 'pe4', 'pe5', 'pe6'];
function masteryTestKey(q) {
  let best = null;
  for (const ref of [...(Array.isArray(q.from) ? q.from : []), ...(Array.isArray(q.twinOf) ? q.twinOf : []), q.src]) {
    // A quiz-twin card (twinOf a Sample Test or QBank-pack question) sorts after the Practice Exam cards.
    const x = /^(?:sample-cp|aamc-phys-qpack):Q?(\d+)$/.exec(String(ref || ''));
    const m = x ? [null, null, x[1]] : /^(pe\d)-cp:(\d+)(?:#(\d+))?$/.exec(String(ref || ''));
    if (!m || (!x && !MASTERY_EXAMS.includes(m[1]))) continue;
    const k = [x ? MASTERY_EXAMS.length : MASTERY_EXAMS.indexOf(m[1]), Number(m[2]), m[3] ? Number(m[3]) : 0];
    if (!best || (k[0] - best[0] || k[1] - best[1] || k[2] - best[2]) < 0) best = k;
  }
  return best ? [...best, String(q.id || '')] : null;
}
function masteryTestOrder(list) {
  const keyed = list.map(q => [masteryTestKey(q), q]);
  keyed.sort(([a], [b]) => (a && b ? a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || (a[3] < b[3] ? -1 : a[3] > b[3] ? 1 : 0) : a ? -1 : b ? 1 : 0));
  return keyed.map(([, q]) => q);
}
// Weakest first: the order of a day's content categories. Categories with data on the latest test (masteryWeak, the
// list TODAY shows under "Weak content categories") that are weak (below MASTERY.weakBelow) come first, lowest % right
// first; then categories with no data on that test, in AAMC weight order; then the other tested categories, lowest %
// right first. Returns {code: rank}; codes not in the blueprint rank after all of them.
function masteryCatRank(plan) {
  const weights = (plan && masteryWeights(plan.subj, 'cats')) || [], tested = masteryWeak(plan && plan.latest);
  const seen = new Set(tested.map(w => w.code));
  const order = [...tested.filter(w => w.pct < MASTERY.weakBelow).map(w => w.code), ...weights.map(([c]) => c).filter(c => !seen.has(c)), ...tested.filter(w => w.pct >= MASTERY.weakBelow).map(w => w.code)];
  const rank = {};
  order.forEach(c => { if (!(c in rank)) rank[c] = Object.keys(rank).length; });
  return rank;
}
// The day's order (pure): by category, weakest first (rank from masteryCatRank); within a category the twins of
// missed questions (tierOf -1), then missed and due cards (0), then the rest; each group in test order.
function masteryDayOrder(list, catOf, rank, tierOf) {
  const big = Object.keys(rank).length, cr = q => { const c = catOf(q); return c in rank ? rank[c] : big; };
  const tb = q => { const t = tierOf ? tierOf(q) : 1; return t < 0 ? 0 : t < 1 ? 1 : 2; };
  return masteryGroupPassages(masteryTestOrder(list).map((q, i) => [cr(q), Math.min(tb(q), 1), tb(q) === 0 ? 0 : masteryTierN(q), tb(q), i, q]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || a[3] - b[3] || a[4] - b[4]).map(x => x[5]));
}
// Cards that share one twin passage (the same `pid`: one AAMC passage) run back to back, the way the test shows a
// passage's questions: each group moves up to where its first card stands, in the passage's question order.
function masteryGroupPassages(list) {
  const groups = new Map();
  for (const q of list) if (q && q.pid) (groups.get(q.pid) || groups.set(q.pid, []).get(q.pid)).push(q);
  if (!groups.size) return list;
  const qn = q => { const k = masteryTestKey({ twinOf: q.twinOf }); return k ? k[1] : 0; };
  const out = [], done = new Set();
  for (const q of list) {
    if (!q || !q.pid) { out.push(q); continue; }
    if (done.has(q.pid)) continue;
    done.add(q.pid);
    out.push(...groups.get(q.pid).map((x, i) => [qn(x), i, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]));
  }
  return out;
}
// A card is a front card when its own src is in the set (a Practice Exam card) or, for a Practice Test flashcard
// (data/cp-test-cards.js, its subj 'cp_test'), when its `from` names one (an item of it: 'pe1-cp:4#2' names pe1-cp:4).
function masteryIsFront(q, front) {
  if (!q || !front || !front.size) return false;
  if (q.src && front.has(q.src)) return true;
  return q.subj === 'cp_test' && [...(Array.isArray(q.from) ? q.from : []), ...(Array.isArray(q.twinOf) ? q.twinOf : []), ...(q.covers || []).flatMap(c => c.twinOf || [])].some(s => front.has(String(s).split('#')[0]));
}
// The picking order within a category (pure; the app passes its saved data): 0 missed cards (o.missed, a Set of
// ids: today's and the latest test's misses) and cards due for review (o.due(q): memory below the target
// retention); 1 + accuracy for cards whose sub-topic (o.acc(q): the card's s tag, for Practice Exam cards its
// source exam; saved % right as 0–1, null when never answered) is weak (below MASTERY.weakBelow), weakest first;
// 3 the rest.
// A front card (masteryIsFront: the twin of a question missed on the latest diagnostic or quiz, or a Practice Test
// flashcard built from that twin) comes before all of them (-1): it takes one of its own category's slots, so the day's counts don't change.
// A card's tier (core / common / rare: how many AAMC exams use its method, tools/method-freq.json): a Practice Test
// flashcard carries it; a guided Practice Exam card takes it from the flashcard that covers its question.
let masteryGuidedTiers = null;
function masteryTier(q) {
  if (!q) return 'core';
  if (q.tier) return q.tier;
  if (q.src && typeof CPTQ !== 'undefined' && CPTQ.length) {
    if (!masteryGuidedTiers || masteryGuidedTiers.n !== CPTQ.length) { masteryGuidedTiers = new Map(); masteryGuidedTiers.n = CPTQ.length;
      for (const c of CPTQ) for (const t of c.twinOf || []) { const o = masteryGuidedTiers.get(t); if (!o || masteryTierN({ tier: c.tier }) < masteryTierN({ tier: o })) masteryGuidedTiers.set(t, c.tier); } }
    return masteryGuidedTiers.get(q.src) || 'core';
  }
  return 'core';
}
function masteryTierN(q) { const t = q && (q.tier || (q.src ? masteryTier(q) : 'core')); return t === 'rare' ? 2 : t === 'common' ? 1 : 0; }
// Still to be shown: a rare card once in total, a common card up to MASTERY.commonShows times (the first pass and 2
// reviews; a miss counts as one), a core card always (spaced review as usual). mem: the saved memory by card id.
function masteryTierOk(q, mem) {
  const t = masteryTier(q), r = mem && (mem[q.baseId || q.id] || mem[q.id]), seen = (r && r.seen) || 0;
  return t === 'rare' ? seen === 0 : t === 'common' ? seen < MASTERY.commonShows : true;
}
function masteryTierRank(o = {}) {
  const missed = o.missed || new Set(), due = o.due || (() => false), acc = o.acc || (() => null), front = o.front || new Set();
  // What the MCAT tests most gets repeated: a rare card never comes back as missed or due; within each rank, core
  // cards are taken before common ones and common before rare (masteryTierN, a small offset inside the rank).
  const rank = q => {
    if (masteryIsFront(q, front)) return -1;
    const tn = masteryTierN(q) / 10;
    if (masteryTier(q) !== 'rare' && (missed.has(q.baseId || q.id) || missed.has(q.id) || due(q))) return tn;
    const a = acc(q);
    return (Number.isFinite(a) && a < MASTERY.weakBelow / 100 ? 1 + a : 3) + tn;
  };
  // Missed cards (a missed question's twin, or a card missed today or on the latest test; not merely due ones): they
  // always get a slot first (masteryTopicSet), before the discipline mix fills the rest.
  rank.isMissed = q => masteryIsFront(q, front) || (masteryTier(q) !== 'rare' && (missed.has(q.baseId || q.id) || missed.has(q.id)));
  return rank;
}
// Builds today's set for one step: for each category, the cards it still needs. Cards not seen today come first,
// from the category itself (when o.discW is given, in the discipline counts masteryDiscQuota chose for the whole
// step, so the day's total follows the AAMC discipline mix; within each discipline in the o.tierOf order: missed
// and due, weak sub-topics, the rest), then from the next categories in the step's order
// (by weight), then any other; cards seen today only when no other card is left, and repeats only when the pool
// itself runs out. pool may be [preferred, fallback]: the preferred pool's cards come first.
function masteryTopicSet(step, pool, catOf, pick, o = {}) {
  const seen = o.seen || new Set(), pk = o.tierOf ? (cards, k) => masteryTierPick(cards, k, o.tierOf, pick) : pick;
  const take = (cards, k) => (o.discOf && o.discW ? masteryDiscPick(cards, k, o.discOf, o.discW, pk) : pk(cards, k));
  const list = [], topicOf = {}, used = new Set();
  const pools = Array.isArray(pool[0]) ? pool : [pool], all = pools.flat(), order = step.topics.map(t => t.code);
  let quota = null;
  if (o.discOf && o.discW) {
    const rows = step.topics.filter(t => t.need - t.progress > 0).map(t => {
      const avail = {};
      new Set(all.filter(q => catOf(q) === t.code)).forEach(q => { const d = o.discOf(q); avail[d] = (avail[d] || 0) + 1; });
      return { code: t.code, k: t.need - t.progress, avail };
    });
    quota = masteryDiscQuota(rows, o.discW);
  }
  for (const t of step.topics) {
    const need = t.need - t.progress;
    if (need <= 0) continue;
    const i = order.indexOf(t.code), cats = [...order.slice(i), ...order.slice(0, i), null];   // null: any other
    let got = [];
    // Missed cards of this category first, however the discipline mix would split it (a missed biology card gets its
    // slot even where biology's 2% share would round to none); the mix fills the slots that are left.
    const isMissed = o.isMissed || (o.tierOf && o.tierOf.isMissed);
    if (isMissed) { const ms = all.filter(q => catOf(q) === t.code && !used.has(q.id) && isMissed(q)); got = pk(ms, Math.min(need, ms.length)); }
    // The category's own cards follow the day's quota (what is left of it); other categories' cards, the mix.
    const left = () => Object.fromEntries(Object.entries(quota[t.code]).map(([d, n]) => [d, n - got.filter(q => o.discOf(q) === d).length]));
    for (const fresh of [true, false]) for (const c of cats) for (const pl of pools) {
      if (got.length >= need) break;
      const cards = pl.filter(q => !used.has(q.id) && !got.includes(q) && seen.has(q.id) !== fresh && (c === null ? !order.includes(catOf(q)) : catOf(q) === c));
      got = got.concat(quota && c === t.code ? masteryQuotaPick(cards, need - got.length, left(), o.discOf, pk) : take(cards, need - got.length));
    }
    // No fill from cards already picked: a short category stays short (no card twice).
    got.forEach(q => { used.add(q.id); topicOf[q.id] = topicOf[q.id] || t.code; list.push(q); });
  }
  return { list, topicOf };
}
// sizes.guided: how many Practice Exam cards the section has (a small pool caps the day's count; none: no step).
// sizes.flashCats / guidedCats {code: n}: each category's pool (flashcards, Practice Exam cards), so a small one
// gives its shortfall to the next category (not given: no cap).
// A diagnostic result from an earlier version: saved without a version, or with another id than the section's
// current diagnostic.
function masteryOldDiag(t) {
  if (!t || t.kind !== 'diagnostic') return false;
  const cur = MASTERY.diagVersion[t.subj];
  return !t.version || (!!cur && t.version !== cur);
}
function masteryPlan(raw, today, sizes = {}) {
  const m = masteryNormalize(raw), goal = m.goal;
  const subj = masterySubject(m, today);
  const out = { goal, subj, order: MASTERY.order, passed: m.passed, steps: [], status: 'study' };
  if (!subj) { out.status = 'complete'; return out; }
  const tests = m.tests.filter(t => t.subj === subj);
  const diag = tests.find(t => t.kind === 'diagnostic');
  const latest = tests.at(-1) || null, previous = tests.length > 1 ? tests.at(-2) : null;
  Object.assign(out, { latest, previous, streak: masteryStreak(tests, goal), weak: masteryWeak(latest).filter(w => w.pct < MASTERY.weakBelow), tests });
  out.masteredToday = m.passed[subj] === today;
  if (!diag) { out.status = 'diagnostic'; out.steps.push({ id: 'diagnostic', done: false }); return out; }
  // The daily plan, in the student's order: the diagnostic (done, with a retake), then the 3 daily steps:
  // 1 flashcards (C/P: Practice Test flashcards), 2 guided Practice Exam cards with walkthroughs, 3 the 30-question quiz; after the quiz:
  // done for the day at goal, otherwise work on the quiz's misses and weak categories with flashcards and guided
  // cards. Study starts the day of the diagnostic.
  const row = m.days[today]?.subj === subj ? m.days[today] : {};
  const todayTest = tests.filter(t => t.kind === 'daily' && t.day === today).at(-1) || null;
  const lastDiag = tests.filter(t => t.kind === 'diagnostic').at(-1);
  // The day's split: every day of a section with a blueprint is 'exact' (100% by AAMC weight), today included. A
  // day row saved earlier with 5 sub-topics or split 'blueprint' plans the exact split too: its counted answers
  // (flashT, guidedT by category) carry over, and a category already past its new count is simply done.
  // Sections without a blueprint use 'topics' (5 sub-topics a day, fixed with the day's row).
  const cw = masteryWeights(subj), legacy = !cw && Array.isArray(row.topics) && row.topics.length > 0;
  const split = cw ? 'exact' : 'topics';
  const list = MASTERY.topics[subj] || [];
  // The day's weak categories (up to 2, weakest first), fixed with the day so they don't shift as tests come in;
  // a row saved earlier keeps its own. They are only marked; the counts stay at the AAMC weight.
  const weakT = split === 'topics' ? [] : (Array.isArray(row.weakT) ? row.weakT
    : masteryWeak(latest).filter(w => w.pct < MASTERY.weakBelow).map(w => w.code)).filter(c => list.includes(c)).slice(0, 2);
  const topics = split === 'exact' ? cw.map(([c]) => c) : legacy ? row.topics : masteryTopics(m, subj, today, latest);
  // C/P: up to MASTERY.guidedPerDay guided cards a day (all 295 stay in the data; "Another set" reaches the rest).
  const guidedCap = subj === 'cp' ? Math.min(m.perDay, MASTERY.guidedPerDay) : m.perDay;
  const flashN = m.perDay, guidedN = Number.isFinite(sizes.guided) ? Math.min(guidedCap, sizes.guided) : guidedCap;
  const got = (key, code) => Number((row[key] || {})[code]) || 0;
  const tally = (key, total, caps) => (split !== 'topics'
    ? masteryBlueprintSplit(total, cw, weakT, caps && typeof caps === 'object' ? caps : null).map(t => ({ ...t, progress: Math.min(t.need, got(key, t.code)), raw: got(key, t.code) }))
    : (need => topics.map((code, i) => ({ code, need: need[i], progress: Math.min(need[i], got(key, code)), raw: got(key, code) })))(masterySplit(total, topics.length)));
  const sum = (a, k = 'progress') => a.reduce((n, t) => n + t[k], 0);
  const flashT = tally('flashT', flashN, sizes.flashCats), guidedT = tally('guidedT', guidedN, sizes.guidedCats);
  const guidedCount = sum(guidedT, 'need'), lessons = Math.min(guidedCount, Number(row.lessonsN) || 0);
  Object.assign(out, { topics, perDay: m.perDay, split, weakT });
  out.steps.push({ id: 'diagnostic', done: true, result: lastDiag, old: masteryOldDiag(lastDiag) });
  // C/P: the rules warm-up comes first (the rules sheet and today's rule cards, data/cp-rules.js); the flashcards
  // wait for it. Progress is the rule cards marked "Got it" today.
  if (subj === 'cp') { const ok = new Set(Array.isArray(row.rulesOk) ? row.rulesOk : []).size; out.steps.push({ id: 'rules', count: MASTERY.rulesPerDay, progress: Math.min(ok, MASTERY.rulesPerDay), done: ok >= MASTERY.rulesPerDay, extra: Math.max(0, ok - MASTERY.rulesPerDay) }); }
  out.steps.push({ id: 'flashcards', topics: flashT, count: sum(flashT, 'need'), progress: sum(flashT), extra: sum(flashT, 'raw') - sum(flashT), done: flashT.every(t => t.progress >= t.need) });
  if (guidedN > 0) out.steps.push({ id: 'guided', topics: guidedT, count: guidedCount, progress: sum(guidedT), extra: sum(guidedT, 'raw') - sum(guidedT), lessons, lessonCount: guidedCount,
    done: guidedT.every(t => t.progress >= t.need) && lessons >= guidedCount });
  out.steps.push({ id: 'test', done: !!todayTest, result: todayTest, mix: split !== 'topics' ? masteryQuizTargets(subj) : null });
  if (todayTest) {
    const list = MASTERY.topics[subj] || [];
    const weakQuiz = masteryWeak(todayTest).filter(w => w.pct < MASTERY.weakBelow && list.includes(w.code)).map(w => w.code).slice(0, 3);
    const atGoal = todayTest.scaled >= goal;
    out.steps.push({ id: 'followup', atGoal, weak: weakQuiz, done: atGoal, practiced: Number(row.fix) || 0 });
  }
  return out;
}
// Applies a finished test to the store and returns it; moves to the next section after passDays in a row.
function masteryApplyTest(raw, test) {
  const m = masteryNormalize(raw);
  m.tests = [...m.tests, test].slice(-400);
  const tests = m.tests.filter(t => t.subj === test.subj);
  if (masteryStreak(tests, m.goal) >= MASTERY.passDays && !m.passed[test.subj]) {
    m.passed = { ...m.passed, [test.subj]: test.day };
    if (m.current === test.subj) m.current = null;
  }
  const row = m.days[test.day]?.subj === test.subj ? m.days[test.day] : { subj: test.subj };
  m.days = { ...m.days, [test.day]: { ...row, misses: [...new Set([...(row.misses || []), ...(test.missIds || [])])] } };
  return m;
}

// ── Browser side: storage, sessions, tests ──
function masteryPlanNow(m = masteryLoad(), day = localDay()) {
  const subj = masterySubject(m, day);
  const sizes = { guided: subj ? masteryPracticeCount(subj) : 0 };
  // Each category's pool, so a small one gives its shortfall to the next (the on-demand banks: once loaded).
  if (subj && MASTERY.blueprint[subj]) Object.assign(sizes, { flashCats: masteryFlashReady(subj) ? masteryCatCounts(masteryFlashPool(subj), masteryCategory) : null,
    guidedCats: bankReady('fl') ? masteryCatCounts(masteryPracticePool(subj), q => q.aamc) : null });
  return masteryPlan(m, day, sizes);
}
const masteryCatCounts = (list, catOf) => list.reduce((o, q) => { const c = catOf(q); o[c] = (o[c] || 0) + 1; return o; }, {});
const masterySection = s => MCAT_SECTIONS.find(x => x.id === s);
const masteryName = s => { const x = masterySection(s); return x ? x.abbrev + ' · ' + x.label : String(s || ''); };
// The section's disciplines, most heavily tested first (AAMC: C/P is 30% general chemistry, 25% physics, …).
const masteryDiscs = s => Object.entries(masterySection(s)?.weights || {}).filter(([d]) => s === 'cars' || d !== 'cars').sort((a, b) => b[1] - a[1]);
// Flashcards for the section. C/P: only the Practice Test flashcards (data/cp-test-cards.js, BANKS.cpt in app.js),
// in a C/P content category; no QBank card and no other deck fills a gap (a short category is reported by
// tools/test-cp-test-cards.cjs). Other sections: the AAMC QBank cards.
const MASTERY_PE = /^pe\d-cp:/;
// A daily-quiz question that twins a Sample Test or QBank-pack question: its flashcard (cpt-st-*, twinOf) leads the
// flashcard step after a miss; the guided step has no card for it.
const MASTERY_QUIZ_TWIN = /^(sample-cp|aamc-phys-qpack):/;
// A B/B test question twins a B/B Practice Test flashcard (bbt-*, twinOf 'pe1-bb:113'): a miss puts that card first.
const MASTERY_BB_TWIN = /^(pe\d|st)-(bb|ps|cars):/;   // the Practice Exam C/P cards (Practice Exams 1, 3, 4, 5, 6; no Sample Test)
// Sections whose flashcards are Practice Test flashcards (BANKS.cpt): C/P, and B/B (data/bb-test-cards.js, 2026-11-27:
// twins of the B/B questions of AAMC Practice Exams 1, 3, 4, 5, 6 and the Sample Test; the QBank is not used).
const MASTERY_TEST_CARDS = ['cp', 'bb', 'ps', 'cars'];
// B/B core deck (the user, 2026-12-05: one pass in 2 days or less; cards on "the core facts" that are "universal", spread
// like "how often they are seen or tested on the MCAT"): about half of each AAMC category, and each method keeps cards in
// proportion to how often AAMC tests it. Rare cards and one-passage-only cards (GIVEAWAY_ONCE) are left out.
const MASTERY_CORE_N = { bb: 180 };
// Rare on the practice tests but universal MCAT content, and a daily quiz tests it: kept in the core deck.
const MASTERY_CORE_KEEP = new Set(['oxygen–hemoglobin curve shift']);
function masteryCoreSet(cards, N, catOf) {
  const once = typeof GIVEAWAY_ONCE !== 'undefined' ? GIVEAWAY_ONCE : new Set(), mOf = q => q.method || q.id;
  const ok = cards.filter(q => q && (q.tier !== 'rare' || MASTERY_CORE_KEEP.has(q.method)) && !once.has(q.id));
  if (ok.length <= N) return new Set(ok.map(q => q.id));
  const r = N / ok.length, count = f => ok.reduce((m, q) => m.set(f(q), (m.get(f(q)) || 0) + 1), new Map());
  const byM = count(mOf), byC = count(catOf);
  const mLeft = new Map([...byM].map(([k, n]) => [k, Math.max(1, Math.round(n * r))])), cLeft = new Map([...byC].map(([k, n]) => [k, Math.round(n * r)]));
  // Cards whose key facts can be cut from the passage come first.
  const facts = q => !q.passage || typeof quickFactsOf !== 'function' || !!quickFactsOf(q);
  const order = [...ok.filter(facts), ...ok.filter(q => !facts(q))], pick = new Set();
  const take = q => { pick.add(q.id); mLeft.set(mOf(q), mLeft.get(mOf(q)) - 1); cLeft.set(catOf(q), cLeft.get(catOf(q)) - 1); };
  for (const q of order) if (mLeft.get(mOf(q)) > 0 && cLeft.get(catOf(q)) > 0) take(q);
  // Categories still short take the most-tested methods first.
  for (const q of [...order].sort((a, b) => byM.get(mOf(b)) - byM.get(mOf(a)))) if (!pick.has(q.id) && cLeft.get(catOf(q)) > 0) take(q);
  return pick;
}
const masteryCoreCache = {};
function masteryInCore(s, q) {
  const N = MASTERY_CORE_N[s];
  if (!N || !q) return true;
  // Gap cards (BB_GAP_CARDS: outline topics the Practice Exam twins miss) are always in the core deck. Any section's
  // gap cards (cpt-gap-, pst-gap-, cart-gap-) work the same way (the user, 2026-12-16: no edits per section).
  if (/^(bbt|cpt|pst|cart)-gap-/.test(q.baseId || q.id)) return true;
  const c = masteryCoreCache[s];
  if (!c || c.n !== CPTQ.length) {
    const cats = new Set(MASTERY.topics[s]);
    masteryCoreCache[s] = { n: CPTQ.length, ids: masteryCoreSet(CPTQ.filter(x => cats.has(masteryCategory(x)) && !/^(bbt|cpt|pst|cart)-gap-/.test(x.id)), N, masteryCategory) };
  }
  return masteryCoreCache[s].ids.has(q.baseId || q.id);
}
function masteryFlashPool(s) {
  if (!MASTERY_TEST_CARDS.includes(s)) return masteryExamPool(s);
  if (!bankReady('cpt')) return [];
  const cats = new Set(MASTERY.topics[s]), mem = typeof loadMem === 'function' ? loadMem() : {};
  return CPTQ.filter(q => cats.has(masteryCategory(q)) && masteryTierOk(q, mem) && masteryInCore(s, q));
}
const masteryFlashReady = s => !MASTERY_TEST_CARDS.includes(s) || bankReady('cpt');
// The whole deck behind a step (the user, 2026-11-29: show how many there are, how many studied, how many left):
// every card of the section, whatever today's tiers or categories. null until its bank has loaded.
function masteryDeck(s, kind) {
  if (kind === 'guided') return s === 'cp' && bankReady('fl') ? masteryPracticePool(s) : null;
  if (!MASTERY_TEST_CARDS.includes(s) || !bankReady('cpt')) return null;
  const cats = new Set(MASTERY.topics[s]);
  return CPTQ.filter(q => cats.has(masteryCategory(q)) && masteryInCore(s, q));
}
// Studied in this deck: answered at least once, and since the deck's restart if it was restarted.
const masteryDeckFrom = (m, s, kind) => (m && m.deckFrom && m.deckFrom[s + ':' + kind]) || 0;
const masteryStudiedSince = (r, from) => !!(r && r.seen && (!from || r.last >= from));
// The deck's bank loads on demand (the user, 2026-11-30: the guided line was missing before the Practice Exam cards
// had been opened): TODAY starts the load once and draws the line when it arrives.
const masteryDeckLoads = {};
// The deck whose ↺ Start this deck over was tapped once and waits for the confirming second tap.
let masteryResetPending = null;
// Different cards of a deck answered today, each once (null: the deck's bank is not loaded yet).
function masteryTodayN(s, kind) {
  const deck = masteryDeck(s, kind);
  if (!deck || !deck.length) return null;
  const mem = typeof loadMem === 'function' ? loadMem() : {}, day = typeof localDay === 'function' ? localDay() : '';
  return deck.filter(q => mem[q.id] && mem[q.id].seen && Number.isFinite(mem[q.id].last) && localDay(new Date(mem[q.id].last)) === day).length;
}
function masteryDeckHtml(s, kind, noun) {
  const deck = masteryDeck(s, kind);
  if (!deck) {
    const bank = kind === 'guided' ? (s === 'cp' ? 'fl' : null) : MASTERY_TEST_CARDS.includes(s) ? 'cpt' : null;
    if (!bank || typeof withBank !== 'function') return '';
    if (!masteryDeckLoads[bank]) { masteryDeckLoads[bank] = true; withBank(bank, () => { if (typeof renderHome === 'function') renderHome(); }); }
    return '<p class="deck-count muted-note">Counting the deck…</p>';
  }
  if (!deck.length) return '';
  const from = masteryDeckFrom(masteryLoad(), s, kind);
  const mem = typeof loadMem === 'function' ? loadMem() : {}, done = deck.filter(q => masteryStudiedSince(mem[q.id], from)).length;
  // Today (the user, 2026-11-30: show the deck total and how many were done today): each card answered today, once.
  const today = masteryTodayN(s, kind) || 0;
  const since = from ? ' since you started over on ' + new Date(from).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
  return '<p class="deck-count"><b>Deck: ' + deck.length + ' ' + noun + '</b> · <b>Today: ' + today + ' studied</b> · ' + done + ' studied' + (from ? '' : ' in all') + since + ' · <b>' + (deck.length - done) + ' not studied yet</b>' + (deck.length - done ? ' (Another set brings these in first)' : ' · every card studied; Another set now reviews') + '</p>'
    + (done ? '<button class="micro-btn" data-click="masteryResetDeck(\'' + s + '\',\'' + kind + '\')">' + (masteryResetPending === s + ':' + kind ? '⚠ Tap again to start over (scores are kept)' : '↺ Start this deck over') + '</button>' : '');
}
// Starts a deck over: the count goes back to 0 studied and Another set brings every card in again, in order. The
// cards' memory (spacing, misses, weak topics) is kept, so nothing else changes.
function masteryResetDeck(s, kind) {
  if (!MASTERY.order.includes(s) || !['flashcards', 'guided'].includes(kind)) return;
  const key = s + ':' + kind;
  // A second tap in the page instead of a browser pop-up: some app windows block pop-ups, so the old confirm()
  // silently cancelled (the user, 2026-11-30). The first tap arms the button for 8 seconds.
  if (masteryResetPending !== key) {
    masteryResetPending = key;
    setTimeout(() => { if (masteryResetPending === key) { masteryResetPending = null; renderHome(); } }, 8000);
    renderHome();
    return;
  }
  masteryResetPending = null;
  const m = masteryLoad();
  m.deckFrom = { ...m.deckFrom, [key]: Date.now() };
  masterySave(m);
  renderHome();
}
// Practice Exam cards: the C/P cards of Practice Exams 1, 3, 4, 5 and 6 (the Sample Test cards stay out of TODAY).
// Loaded on demand (BANKS.fl in app.js): until then the plan uses the known count.
const masteryPracticePool = s => (s === 'cp' && bankReady('fl') ? FLQ.filter(q => MASTERY_PE.test(q.src)) : []);
const masteryPracticeCount = s => (s !== 'cp' ? 0 : bankReady('fl') ? masteryPracticePool(s).length : BANK_COUNTS.flCp);
function masteryLoad() { return masteryNormalize(store.get(KEYS.subjectPath, {})); }
// Keeps 60 days; the card-id lists (seen, guidedIds, lessonIds; pracUsed from the removed passage step) matter
// only on their own day, so earlier days drop them (they would otherwise make up most of the synced copy).
const MASTERY_DAY_LISTS = ['seen', 'guidedIds', 'lessonIds', 'pracUsed', 'warmIds'];
function masterySave(m) {
  const keepFrom = localDay(new Date(Date.now() - 86400000));   // yesterday too: a session can run past midnight
  const days = Object.fromEntries(Object.entries(m.days).sort().slice(-60).map(([d, r]) => [d, d >= keepFrom || !r || typeof r !== 'object' ? r : Object.fromEntries(Object.entries(r).filter(([k]) => !MASTERY_DAY_LISTS.includes(k)))]));
  const fixFrom = localDay(new Date(Date.now() - 30 * 86400000));
  const recent = v => Object.fromEntries(Object.entries(v || {}).filter(([, d]) => d >= fixFrom));
  store.set(KEYS.subjectPath, { ...m, days, fixed: recent(m.fixed), rightOn: recent(m.rightOn), weekDone: recent(m.weekDone) });
}
// day: the day a session started (answers after midnight still count toward the day the session began).
function masteryDayRow(m, subj, day = localDay()) {
  if (m.days[day]?.subj !== subj) m.days[day] = { subj, misses: [], reviewed: [] };
  // Fix today's plan the first time the day is touched, so it doesn't shift as tests come in: with the blueprint,
  // the split marker ('exact') and the day's weak categories (marked only). A row saved earlier (5 sub-topics, or
  // split 'blueprint') is rewritten to 'exact' here, keeping its counted answers and its weak categories.
  const row = m.days[day];
  if (row.split !== 'exact' && (MASTERY.blueprint[subj] || !Array.isArray(row.topics) || !row.topics.length)) {
    const p = masteryPlanNow(m, day);
    row.topics = p.topics || [];
    if (p.split === 'exact') Object.assign(row, { split: 'exact', weakT: p.weakT || [] });
  }
  return row;
}
function masteryCategory(q) { return (q && q.aamc) || 'other'; }
// Called for every answered recall card: counts guided cards and remembers today's misses.
function masteryNoteAnswer(q, right) {
  const day = quiz.masteryDay || localDay(), m = masteryLoad(), subj = masterySubject(m, day);
  if (quiz.mastery === 'block') { januaryNoteAnswer(m, q.baseId || q.id, right, day); return; }
  if (!subj) return;
  const id = q.baseId || q.id, row = masteryDayRow(m, subj, day);
  // A rule card of the warm-up: its first answer today marks it done for the day and is remembered (right or not:
  // a missed rule card comes back first next time).
  if (quiz.mastery === 'rules') {
    if (quiz.masteryCounted && quiz.masteryCounted.has(id)) return;
    if (quiz.masteryCounted) quiz.masteryCounted.add(id);
    m.rules = m.rules && typeof m.rules === 'object' ? m.rules : {};
    m.rules[id] = { d: day, ok: !!right };
    row.rulesOk = [...new Set([...(row.rulesOk || []), id])];
    masterySave(m); return;
  }
  let changed = masteryNoteReady(m, id, right);
  // Reviews of misses (the user, 2026-12-06): right on the first try in Retry missed, Review your misses or This
  // week's misses fixes the card, so it leaves the misses lists; any later miss puts it back.
  if (quiz.fixMode && quiz.fixSeen && !quiz.fixSeen.has(id)) { quiz.fixSeen.add(id); if (right) { m.fixed = { ...(m.fixed || {}), [id]: day }; changed = true; } }
  if (!right && m.fixed && m.fixed[id]) { delete m.fixed[id]; changed = true; }
  // Only the first answer to a card in a session counts: re-asked misses and "unsure" cards are practice, not
  // new cards toward the 50.
  const first = !quiz.masteryCounted || !quiz.masteryCounted.has(id);
  if (quiz.masteryCounted) quiz.masteryCounted.add(id);
  // Week-old cards (the user, 2026-12-07): a flashcard right on the first try comes back once a week later; its
  // first answer in that review marks the review done, right or not (a miss joins the misses below).
  if (first && right && quiz.mastery === 'flashcards' && !(m.rightOn && m.rightOn[id])) { m.rightOn = { ...(m.rightOn || {}), [id]: day }; changed = true; }
  if (quiz.weekMode && quiz.fixSeen && !quiz.fixSeen.has(id)) { quiz.fixSeen.add(id); m.weekDone = { ...(m.weekDone || {}), [id]: day }; changed = true; }
  // Each card in a flashcard or Practice Exam session was picked for one of today's sub-topics.
  const topic = quiz.topicOf && quiz.topicOf[q.id];
  if (first && quiz.mastery === 'followup') { row.fixQ = (Number(row.fixQ) || 0) + 1; changed = true; }
  if (first && quiz.mastery === 'guided') { row.guidedIds = [...new Set([...(row.guidedIds || []), id])].slice(-200); changed = true; }
  if (first && topic && (quiz.mastery === 'flashcards' || quiz.mastery === 'guided')) {
    const key = quiz.mastery === 'flashcards' ? 'flashT' : 'guidedT';
    row[key] = { ...(row[key] || {}), [topic]: (Number((row[key] || {})[topic]) || 0) + 1 };
    row.seen = [...new Set([...(row.seen || []), q.id])].slice(-200); changed = true;
  }
  const plan = masteryPlanNow(m), missStep = plan.steps.find(s => s.id === 'misses');
  if (missStep && missStep.ids.includes(id) && !(row.reviewed || []).includes(id)) { row.reviewed = [...(row.reviewed || []), id]; changed = true; }
  // Review before the quiz: each card answered today counts toward opening the quiz (masteryPreQuizLeft).
  // High-yield warm-up (the user, 2026-12-19: on TODAY too): today's answered warm-up cards, so its step shows progress.
  if (quiz.mastery === 'warmup' && !(row.warmIds || []).includes(id)) { row.warmIds = [...(row.warmIds || []), id].slice(-100); changed = true; }
  if (quiz.mastery === 'pretest' && !(row.testIds || []).includes(id)) { row.testIds = [...(row.testIds || []), id].slice(-400); changed = true; }
  if (quiz.mastery === 'prequiz' && !(row.preDone || []).includes(id)) { row.preDone = [...(row.preDone || []), id].slice(-300); changed = true; }
  if (!right && (quiz.weekMode || ['guided', 'flashcards', 'misses', 'followup', 'lessons', 'prequiz', 'pretest', 'ready'].includes(quiz.mastery))) { row.misses = [...new Set([...(row.misses || []), id])]; changed = true; }
  if (changed) masterySave(m);
}
// After the quiz: review its misses and weak categories with flashcards (kind 'flashcards') or guided Practice Exam
// cards (kind 'guided'); never practice passages. Within each weak category the quiz's missed cards, today's
// misses and due cards come first (masteryTierOf).
function startMasteryFollowup(kind) {
  const guided = kind !== 'flashcards';
  if (guided && !bankReady('fl')) { withBank('fl', () => startMasteryFollowup(kind)); return; }
  if (!guided && !masteryFlashReady(masteryPlanNow().subj)) { withBank('cpt', () => startMasteryFollowup(kind)); return; }
  const plan = masteryPlanNow(), f = plan.steps.find(s => s.id === 'followup');
  if (!f) return;
  const cats = f.weak.length ? f.weak : plan.topics.slice(0, 3);
  const pool = guided ? masteryPracticePool(plan.subj) : masteryFlashPool(plan.subj);
  if (!pool.length) { masteryNotice(guided ? 'No Practice Exam cards for this section yet.' : 'No flashcards for this section yet.'); return; }
  const m = masteryLoad(); masteryDayRow(m, plan.subj).fix = (Number(masteryDayRow(m, plan.subj).fix) || 0) + 1; masterySave(m);
  // Its own mode: these answers count as follow-up practice, never toward the day's steps or lessons.
  const step = { topics: cats.map(code => ({ code, need: 5, progress: 0 })), count: cats.length * 5 };
  masteryBegin(plan, step, pool, guided ? q => q.aamc : masteryCategory, (guided ? 'Practice Exam cards' : 'flashcards') + ' · weak spots from the quiz', 'followup', true);
}
// Called when a step-by-step lesson is played to its last step during today's Practice Exam cards.
// Each card's lesson counts once a day, however often it is replayed or the card is re-asked.
function masteryNoteLesson(q) {
  const day = quiz.masteryDay || localDay(), m = masteryLoad(), subj = masterySubject(m, day);
  if (!subj || (quiz.mastery !== 'guided' && quiz.mastery !== 'lessons')) return;
  const row = masteryDayRow(m, subj, day), id = q.baseId || q.id;
  if ((row.lessonIds || []).includes(id)) return;
  row.lessonIds = [...(row.lessonIds || []), id].slice(-200);
  row.lessonsN = (Number(row.lessonsN) || 0) + 1;
  masterySave(m);
}
// A short message at the top of the page when a TODAY button has nothing to start.
function masteryNotice(msg) {
  const el = typeof document !== 'undefined' && document.getElementById && document.getElementById('page-notice');
  if (el) { el.textContent = msg; el.hidden = false; if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0); }
}
// more: another full set after the day's set is done.
function masteryBegin(plan, step, pool, catOf, label, mode, more) {
  if (!plan.subj || !step) { masteryNotice('This step is not available right now.'); return; }
  // Nothing locks (the user, 2026-11-20): a step already done today just starts another set.
  if (step.done && !more) more = true;
  const m = masteryLoad(), row = masteryDayRow(m, plan.subj); masterySave(m);
  // No repeats, ever (the user, 2026-12-03: "Do not allow flashcards to be repeated"): a card answered once since the
  // deck started over, right or wrong, on any day, never comes back in a set. Missed cards come back only when the
  // student picks "Retry missed" at the end of a session. ↺ Start this deck over brings every card back, from card 1.
  const from = masteryDeckFrom(m, plan.subj, mode === 'guided' || /^Practice Exam/.test(label) ? 'guided' : 'flashcards');
  // Today's Practice Exam cards count too ("Continue" never replays them).
  const mem = typeof loadMem === 'function' ? loadMem() : {}, avoid = new Set([...(row.seen || []), ...(mode === 'guided' ? row.guidedIds || [] : [])]);
  const studied = q => masteryStudiedSince(mem[q.baseId || q.id], from) || avoid.has(q.id);
  const nested = Array.isArray(pool[0]);
  pool = nested ? pool.map(pl => pl.filter(q => !studied(q))) : pool.filter(q => !studied(q));
  if (more) { step = { ...step, topics: step.topics.map(t => ({ ...t, progress: 0 })) }; label += ' · another set'; }
  let list = [], topicOf = {};
  if (mode === 'flashcards' || mode === 'guided') {
    // The deck in its own order, card 1 to the last (the user, 2026-12-03: "sequential 1 through 354 ... all the way
    // through"): each set is the next cards not answered yet.
    const n = step.topics.reduce((a, t) => a + Math.max(0, t.need - t.progress), 0) || step.count || m.perDay;
    const deck = [...new Set(nested ? pool.flat() : pool)];
    list = deck.slice(0, n);
    // CARS: every card reads a ~570-word passage, so a set takes whole passages (the cards of it not answered yet).
    if (plan.subj === 'cars' && list.length) list = masteryWholePassages(list, deck.filter(q => /^cart-/.test(q.id)), n);
    // Each card counts toward its own category while that one still needs cards today, else toward one that does, so
    // a set of n cards fills the step's n.
    const room = Object.fromEntries(step.topics.map(t => [t.code, Math.max(0, t.need - t.progress)]));
    list.forEach(q => { const c = catOf(q), t = room[c] > 0 ? c : Object.keys(room).find(k => room[k] > 0) || c; if (room[t] > 0) room[t]--; topicOf[q.id] = t; });
  } else {
    // The follow-up after a quiz: its weak categories, the missed questions' twin cards first, among cards not
    // answered yet; the AAMC discipline mix (blueprint days), then the weakest sub-topics.
    const discW = plan.split !== 'topics' ? masteryWeights(plan.subj, 'discs') : null;
    const r = masteryTopicSet(step, pool, catOf, pickQuestions, { seen: avoid, discOf: disciplineOfRecall, discW, tierOf: masteryTierOf(m, plan, row) });
    topicOf = r.topicOf;
    list = masteryDayOrder(r.list, catOf, masteryCatRank(plan), masteryTierOf(m, plan, row));
    if (plan.subj === 'cars' && list.length) {
      list = masteryWholePassages(list, CPTQ.filter(q => /^cart-/.test(q.id) && !studied(q)), step.count || list.length);
      list.forEach(q => { topicOf[q.id] = topicOf[q.id] || catOf(q); });
    }
  }
  if (!list.length) { masteryNotice('You have answered every card in this deck. Tap ↺ Start this deck over to go through it again from card 1.'); return; }
  masteryStartQuiz(list, masterySection(plan.subj).abbrev + ' · ' + label, mode);
  quiz.topicOf = topicOf;
}
// The picking order within a category from the saved data (masteryTierRank): missed cards (today's, the latest
// test's and the misses saved on its day) and cards due for review (memory below TARGET_RETENTION), then cards
// from the weakest sub-topics by saved accuracy (KEYS.stats by the card's key: its s tag, or for a Practice Exam
// card its source exam), then the rest.
function masteryTierOf(m, plan, row) {
  const latest = plan.latest, lrow = latest && m.days[latest.day] && m.days[latest.day].subj === plan.subj ? m.days[latest.day] : {};
  const missed = new Set([...(row.misses || []), ...((latest && latest.missIds) || []), ...(lrow.misses || [])].filter(x => typeof x === 'string'));
  const mem = typeof loadMem === 'function' ? loadMem() : {}, now = Date.now(), stats = store.get(KEYS.stats, {});
  const due = q => { const R = retrievability(mem[q.baseId || q.id] || mem[q.id], now); return R != null && R < TARGET_RETENTION; };
  const acc = q => { const r = stats[q.key || q.s]; return r && Number.isFinite(r.c) && Number.isFinite(r.t) && r.t > 0 ? r.c / r.t : null; };
  return masteryTierRank({ missed, due, acc, front: masteryTwinFront(plan) });
}
// The twin cards (by src) of the questions missed on the latest diagnostic or quiz: Practice Exam 1/3/4/5/6 twins, and
// Sample Test / QBank-pack twins of the daily quiz (their cpt-st flashcards; no guided card). The Practice Exam card
// leads the guided step; the Practice Test flashcards whose `from` names it lead the flashcard step.
function masteryTwinFront(plan) {
  const latest = plan && plan.latest;
  return new Set(((latest && latest.twinMisses) || []).filter(x => typeof x === 'string' && (MASTERY_PE.test(x) || MASTERY_QUIZ_TWIN.test(x) || MASTERY_BB_TWIN.test(x))));
}
// Whole passages for a set of n cards: the passages of the cards in list, in order of first appearance, each with
// all of its cards (from all) in question order, until n cards are reached. A card without a passage stays as it is.
function masteryWholePassages(list, all, n) {
  const byPid = new Map();
  all.forEach(q => { if (q.pid) { if (!byPid.has(q.pid)) byPid.set(q.pid, []); byPid.get(q.pid).push(q); } });
  const out = [], used = new Set();
  for (const q of list) {
    if (out.length >= n) break;
    const key = q.pid || q.id;
    if (used.has(key)) continue;
    used.add(key);
    out.push(...(q.pid && byPid.has(q.pid) ? byPid.get(q.pid).slice().sort((a, b) => a.id.localeCompare(b.id)) : [q]));
  }
  return out;
}
// The flashcards missed in the last 7 days, every section: cards missed in a step (the day rows' misses) and the
// twin cards of questions missed on a diagnostic or quiz (twinMisses). A passage's cards stay together.
// subj (the user, 2026-12-16): only that section's cards; none given, every section.
function masteryWeekMissCards(m = masteryLoad(), now = Date.now(), subj) {
  if (typeof CPTQ === 'undefined') return [];
  const cats = subj ? new Set(MASTERY.topics[subj] || []) : null;
  const from = localDay(new Date(now - 6 * 86400000)), last = new Map(), twins = new Map(), fixed = (m && m.fixed) || {};
  const later = (map, k, d) => { if (!(map.get(k) >= d)) map.set(k, d); };
  Object.entries(m.days || {}).forEach(([d, r]) => { if (d >= from && r && Array.isArray(r.misses)) r.misses.forEach(x => { if (typeof x === 'string') later(last, x, d); }); });
  (m.tests || []).forEach(t => { if (t.day >= from && Array.isArray(t.twinMisses)) t.twinMisses.forEach(x => { if (typeof x === 'string') later(twins, x, t.day); }); });
  // The day a card was last missed: its own miss, or a missed test question it twins. A card fixed in a review on or
  // after that day is left out (the user, 2026-12-06).
  // A kept card also answers for the retired cards it covers (PS_RETIRED), unless that miss was fixed already.
  const ownDay = q => (q.twinOf || []).reduce((d, x) => (twins.get(x) > d ? twins.get(x) : d), last.get(q.id) || '');
  const missDay = q => (q.covers || []).reduce((d, c) => { const x = ownDay(c); return x > d && !(fixed[c.id] && fixed[c.id] >= x) ? x : d; }, ownDay(q));
  return CPTQ.filter(q => { if (cats && !cats.has(masteryCategory(q))) return false; const d = missDay(q); return d && !(fixed[q.id] && fixed[q.id] >= d); }).sort((a, b) => a.id.localeCompare(b.id));
}
function startWeekMisses() {
  if (!masteryBanksThen(startWeekMisses)) return;
  const subj = masteryPlanNow().subj;
  const list = [...masteryQuizMissCards(masteryLoad(), { subj, from: localDay(new Date(Date.now() - 6 * 86400000)) }), ...masteryWeekMissCards(masteryLoad(), Date.now(), subj)];
  if (!list.length) { masteryNotice('No ' + masteryShort(subj) + ' misses in the last 7 days. Nice work.'); return; }
  beginQuiz(list, 'This week’s ' + masteryShort(subj) + ' misses', { adaptive: false, fixMode: true });
}
// Review your misses (the user, 2026-12-06): TODAY starts with this section's cards missed before today and not fixed
// since, the most-missed first, MASTERY.reviewPerRun at a time. Today's misses are retried at the end of the session.
function masteryReviewCards(subj, m = masteryLoad(), now = Date.now()) {
  const today = localDay(new Date(now)), cats = new Set(MASTERY.topics[subj] || []), count = {};
  const before = { ...m, days: Object.fromEntries(Object.entries(m.days || {}).filter(([d]) => d < today)), tests: (m.tests || []).filter(t => t.day < today) };
  Object.values(before.days).forEach(r => { if (r && Array.isArray(r.misses)) r.misses.forEach(x => { count[x] = (count[x] || 0) + 1; }); });
  return masteryWeekMissCards(before, now).filter(q => cats.has(masteryCategory(q))).sort((a, b) => (count[b.id] || 0) - (count[a.id] || 0));
}
function startMissReview() {
  if (!bankReady('cpt')) { withBank('cpt', startMissReview); return; }
  const list = masteryReviewCards(masteryPlanNow().subj).slice(0, MASTERY.reviewPerRun);
  if (!list.length) { masteryNotice('No misses left to review. Nice work.'); return; }
  beginQuiz(list, 'Review your misses', { adaptive: false, fixMode: true });
}
// Close your gaps (the user, 2026-12-07): this section's cards missed anywhere (flashcards, reviews, quizzes, tests) or
// twinning a question marked ⚑ on a quiz, any day, not fixed since. The topic with the most gaps first, then the
// most-missed card. Right on the first try fixes a card; a later miss brings it back.
function masteryGapCards(subj, m = masteryLoad()) {
  if (typeof CPTQ === 'undefined') return [];
  const cats = new Set(MASTERY.topics[subj] || []), fixed = (m && m.fixed) || {}, last = {}, count = {};
  const hit = (k, d) => { count[k] = (count[k] || 0) + 1; if (!(last[k] >= d)) last[k] = d; };
  Object.entries(m.days || {}).forEach(([d, r]) => { if (r && Array.isArray(r.misses)) r.misses.forEach(x => { if (typeof x === 'string') hit(x, d); }); });
  Object.values(m.hours || {}).forEach(r => r.miss.forEach(x => hit(x, r.day)));
  (m.tests || []).forEach(t => [...(Array.isArray(t.twinMisses) ? t.twinMisses : []), ...(Array.isArray(t.twinMarks) ? t.twinMarks : [])]
    .forEach(x => { if (typeof x === 'string') hit('twin:' + x, t.day); }));
  const list = [];
  [...CPTQ, ...(typeof JANUARY_CARDS !== 'undefined' ? JANUARY_CARDS : [])].forEach(q => {
    const c = masteryCategory(q);
    if (!cats.has(c)) return;
    const own = c => { let d = last[c.id] || '', n = count[c.id] || 0; (c.twinOf || []).forEach(x => { const k = 'twin:' + x; if (count[k]) { n += count[k]; if (last[k] > d) d = last[k]; } }); return [d, n]; };
    let [d, n] = own(q);
    (q.covers || []).forEach(c => { const [e, k] = own(c); if (e && !(fixed[c.id] && fixed[c.id] >= e)) { n += k; if (e > d) d = e; } });
    if (d && !(fixed[q.id] && fixed[q.id] >= d)) list.push({ q, c, n });
  });
  const per = {};
  list.forEach(x => { per[x.c] = (per[x.c] || 0) + x.n; });
  return list.sort((a, b) => per[b.c] - per[a.c] || a.c.localeCompare(b.c) || b.n - a.n || a.q.id.localeCompare(b.q.id)).map(x => x.q);
}
// The exact quiz questions missed or marked come first (the user, 2026-12-08), then the cards.
function startGapCards() {
  if (!masteryBanksThen(startGapCards)) return;
  const subj = masteryPlanNow().subj, list = [...masteryQuizMissCards(masteryLoad(), { subj }), ...masteryGapCards(subj)].slice(0, MASTERY.reviewPerRun);
  if (!list.length) { masteryNotice('No gaps left. Nice work.'); return; }
  beginQuiz(list, 'Close your gaps', { adaptive: false, fixMode: true });
}
// Week-old cards (the user, 2026-12-07: "bring right cards back after a week"): a flashcard answered right on the first
// try comes back once, 7 or more days later, in its own TODAY step (oldest first). Flashcard sets still never repeat.
function masteryWeekCards(subj, m = masteryLoad(), now = Date.now()) {
  if (typeof CPTQ === 'undefined') return [];
  const due = localDay(new Date(now - 7 * 86400000)), cats = new Set(MASTERY.topics[subj] || []), on = m.rightOn || {}, done = m.weekDone || {};
  return CPTQ.filter(q => on[q.id] && on[q.id] <= due && !done[q.id] && cats.has(masteryCategory(q))).sort((a, b) => on[a.id].localeCompare(on[b.id]) || a.id.localeCompare(b.id));
}
function startWeekReview() {
  if (!bankReady('cpt')) { withBank('cpt', startWeekReview); return; }
  const list = masteryWeekCards(masteryPlanNow().subj).slice(0, MASTERY.reviewPerRun);
  if (!list.length) { masteryNotice('No week-old cards to review yet.'); return; }
  beginQuiz(list, 'Week-old cards', { adaptive: false, weekMode: true });
}
// ── ⚑ Flagged cards (the user, 2026-11-29): see every card you flagged, copy the list to send it for a fix, or study them.
function masteryFlagList() {
  const ids = Object.keys(typeof flaggedIds === 'function' ? flaggedIds() : {});
  return ids.map(id => {
    const q = (typeof CPTQ_BY_ID !== 'undefined' && CPTQ_BY_ID.get(id)) || null;
    return { id, q, label: q ? (subjLabel(q) || '') : '', text: q ? String(q.q).replace(/\s+/g, ' ').slice(0, 90) : '' };
  });
}
function showFlags() {
  if (!bankReady('cpt')) { withBank('cpt', showFlags); return; }
  const list = masteryFlagList(), txt = list.map(f => f.id + (f.text ? ' · ' + f.text : '')).join('\n');
  show('screen-results');
  $('results-body').innerHTML = '<div class="results-hero"><div class="r-label">⚑ Flagged cards</div></div><div class="results-card">' +
    (list.length ? '<p><b>' + list.length + ' flagged.</b> Copy the list and paste it to Claude to get them checked and fixed.</p>' +
      '<textarea id="flag-list" class="flag-list" readonly rows="' + Math.min(12, list.length + 1) + '">' + esc(txt) + '</textarea>' +
      '<p><button class="new-quiz-btn" data-click="copyFlags()">Copy the list</button> <button class="micro-btn" data-click="studyFlags()">Study these cards</button></p><p id="flag-copied" class="muted-note" role="status"></p>'
      : '<p>No flagged cards. Tap ⚑ Flag on any card that looks wrong.</p>') +
    '</div><button class="text-btn" data-click="goHome()">← Home</button>';
}
function copyFlags() {
  const el = $('flag-list'); if (!el) return;
  const done = ok => { const n = $('flag-copied'); if (n) n.textContent = ok ? 'Copied. Paste it into your chat with Claude.' : 'Select the list above and copy it.'; };
  el.select();
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.value).then(() => done(true), () => done(false)); else done(false);
}
function studyFlags() {
  const cards = masteryFlagList().map(f => f.q).filter(Boolean);
  if (!cards.length) { masteryNotice('None of your flags are Practice Test flashcards.'); return; }
  beginQuiz(cards, 'Flagged cards', { adaptive: false });
}

// ── Unseen AAMC checks (the user's plan, 2026-11-29): before moving on, confirm the level twice on AAMC questions never
// seen before (not the Practice Exams or Sample Test the cards are built from). Self-reported: {t, day, subj, source,
// n, c, first}. A check counts when it was a first look and its estimated score reaches the goal. Nothing is locked.
const UNSEEN_NEED = 2;
function unseenChecks() {
  const rows = store.get(KEYS.unseenChecks, []);
  return (Array.isArray(rows) ? rows : []).filter(r => r && Number.isInteger(r.t) && r.t > 0 && MASTERY.order.includes(r.subj) && typeof r.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.day)
    && typeof r.source === 'string' && r.source.length <= 60 && Number.isInteger(r.n) && r.n > 0 && r.n <= 300 && Number.isInteger(r.c) && r.c >= 0 && r.c <= r.n);
}
const unseenScaled = r => (typeof rawToScaled === 'function' ? rawToScaled(r.c / r.n * 100) : null);
function unseenPassed(subj, goal) { return unseenChecks().filter(r => r.subj === subj && r.first === true && unseenScaled(r) >= goal); }
function unseenLine(plan) {
  if (!plan.subj) return '';
  const k = unseenPassed(plan.subj, plan.goal).length;
  return '<p class="today-unseen">' + (k >= UNSEEN_NEED ? '✓ ' : '') + '<b>Unseen AAMC checks for ' + esc(masterySectionName(plan.subj)) + ': ' + Math.min(k, UNSEEN_NEED) + ' / ' + UNSEEN_NEED + ' at goal</b> ' +
    '<button class="micro-btn" data-click="showUnseenChecks()">Log a check</button></p>';
}
function showUnseenChecks() {
  const plan = masteryPlanNow(), goal = plan.goal, rows = unseenChecks().slice().sort((a, b) => b.t - a.t);
  const secs = MASTERY.order.map(s => '<li><b>' + esc(masterySectionName(s)) + '</b>: ' + Math.min(unseenPassed(s, goal).length, UNSEEN_NEED) + ' / ' + UNSEEN_NEED + ' at ' + goal + '</li>').join('');
  show('screen-results');
  $('results-body').innerHTML = '<div class="results-hero"><div class="r-label">Unseen AAMC checks</div></div><div class="results-card">' +
    '<p>Before moving to the next section, check your level twice on AAMC questions you have <b>never seen</b>: the Section Bank or Question Packs, not the Practice Exams or Sample Test (the app’s cards are built from those).</p><ul>' + secs + '</ul>' +
    '<p class="muted-note">A check counts when it was your first look and its estimated score reaches your goal (' + goal + '). The estimate uses the app’s % right → score table, not an AAMC score.</p></div>' +
    '<form class="results-card" data-submit="saveUnseenCheck()"><label>Section <select id="unseen-subj">' + MASTERY.order.map(s => '<option value="' + s + '"' + (s === plan.subj ? ' selected' : '') + '>' + esc(masterySectionName(s)) + '</option>').join('') + '</select></label> ' +
    '<label>Source <input id="unseen-source" list="unseen-sources" maxlength="60" required placeholder="e.g. Section Bank C/P set 1"></label><datalist id="unseen-sources"><option value="Section Bank"><option value="Question Pack Vol. 1"><option value="Question Pack Vol. 2"></datalist> ' +
    '<label>Questions <input id="unseen-n" type="number" min="1" max="300" required></label> <label>Right <input id="unseen-c" type="number" min="0" max="300" required></label> ' +
    '<label>Date <input id="unseen-day" type="date" max="' + localDay() + '" value="' + localDay() + '" required></label><br><label><input id="unseen-first" type="checkbox" checked> First time I saw these questions</label>' +
    '<p id="unseen-error" role="alert"></p><button class="new-quiz-btn" type="submit">Save check</button></form>' +
    (rows.length ? '<div class="results-card"><ul>' + rows.map(r => '<li>' + esc(r.day) + ' · ' + esc(masterySectionName(r.subj)) + ' · ' + esc(r.source) + ' · ' + r.c + '/' + r.n + ' (' + Math.round(r.c / r.n * 100) + '%, ~' + unseenScaled(r) + ')' + (r.first ? '' : ' · seen before') + ' <button class="text-btn" data-click="deleteUnseenCheck(' + r.t + ')">Remove</button></li>').join('') + '</ul></div>' : '') +
    '<button class="text-btn" data-click="goHome()">← Home</button>';
}
function saveUnseenCheck() {
  const subj = $('unseen-subj').value, source = $('unseen-source').value.trim(), n = Number($('unseen-n').value), c = Number($('unseen-c').value), day = $('unseen-day').value;
  if (!MASTERY.order.includes(subj) || !source || source.length > 60 || !Number.isInteger(n) || n < 1 || n > 300 || !Number.isInteger(c) || c < 0 || c > n || !/^\d{4}-\d{2}-\d{2}$/.test(day) || day > localDay()) {
    $('unseen-error').textContent = 'Enter a source, the number of questions, how many you got right (no more than the questions), and a date up to today.'; return; }
  const rows = unseenChecks(); rows.push({ t: Date.now(), day, subj, source, n, c, first: $('unseen-first').checked });
  store.set(KEYS.unseenChecks, rows.slice(-200)); showUnseenChecks();
}
function deleteUnseenCheck(t) { store.set(KEYS.unseenChecks, unseenChecks().filter(r => r.t !== t)); showUnseenChecks(); }
function masteryStartQuiz(list, label, mode) {
  beginQuiz(list, label, { mastery: mode });
  quiz.masteryDay = localDay(); quiz.masteryCounted = new Set();
}
// Practice Exam cards for today's sub-topics; each opens its step-by-step lesson. When every card is done but
// some lessons are not, the step continues with today's cards whose lesson wasn't finished ("Continue"), and
// "Another set" is already offered beside it, as on the flashcards.
function startMasteryGuided(more) {
  if (!bankReady('fl')) { withBank('fl', () => startMasteryGuided(more)); return; }
  // The guided cards' tiers come from the flashcards that cover their questions.
  if (masteryPlanNow().subj === 'cp' && !bankReady('cpt')) { withBank('cpt', () => startMasteryGuided(more)); return; }
  const plan = masteryPlanNow();
  // A rare guided card is shown once in total; a common one up to MASTERY.commonShows times.
  const mem = typeof loadMem === 'function' ? loadMem() : {};
  // Cards not studied since the deck started over always stay in (the user, 2026-11-30: Another set kept showing the same
  // cards while 193 were still "not studied yet"); the shown-once/common caps apply only to cards studied since then.
  const from = masteryDeckFrom(masteryLoad(), plan.subj, 'guided');
  const pool = masteryPracticePool(plan.subj).filter(q => masteryTierOk(q, mem) || !masteryStudiedSince(mem[q.baseId || q.id], from));
  if (!pool.length) { startMasteryFlashcards(more); return; }
  const step = plan.steps.find(s => s.id === 'guided');
  // Cards done but lessons short: Continue goes on with new cards, each opening its lesson, never today's cards again
  // (the user, 2026-11-30: "it continues showing me the same flashcard set instead of new ones").
  if (!more && step && !step.done && step.topics.every(t => t.progress >= t.need) && step.lessons < step.lessonCount) more = true;
  masteryBegin(plan, step, pool, q => q.aamc, 'Practice Exam cards', 'guided', more);
}
// Regular flashcards for today's sub-topics.
function startMasteryFlashcards(more) {
  if (!masteryFlashReady(masteryPlanNow().subj)) { withBank('cpt', () => startMasteryFlashcards(more)); return; }
  const plan = masteryPlanNow();
  // The rules warm-up is suggested first (C/P), but the flashcards never wait for it.
  // C/P: Practice Test flashcards only (other sections: QBank cards), in today's content categories.
  masteryBegin(plan, plan.steps.find(s => s.id === 'flashcards'), masteryFlashPool(plan.subj), masteryCategory, 'flashcards', 'flashcards', more);
}
// ── Rules warm-up (C/P): the rules sheet, then today's rule cards ──
// Each rule card (data/cp-rules.js) is a short multiple-choice problem that applies one rule; its three wrong
// choices are the traps that rule kills, and the rule is the explanation after answering. Today's cards: the ones
// missed last time first, then cards never seen, then the longest unseen (saved per card in m.rules {id: {d, ok}}).
// The step is done when today's cards are all answered; the flashcards wait for it.
// TODAY loads the rules sheet as soon as the warm-up step is shown, so it can be read before starting.
let masteryRulesLoading = false;
function masteryRulesLoad() {
  if (masteryRulesLoading || typeof ensureBank !== 'function' || typeof bankReady !== 'function' || bankReady('cpt')) return;
  masteryRulesLoading = true;
  ensureBank('cpt').then(() => { if (typeof renderDailyPlan === 'function') renderDailyPlan(); }).catch(() => {}).finally(() => { masteryRulesLoading = false; });
}
function masteryRulesDone(plan) { const st = plan && plan.steps.find(s => s.id === 'rules'); return !st || st.done; }
function masteryRulesPick(m, n) {
  const seen = (m.rules && typeof m.rules === 'object') ? m.rules : {};
  const rank = c => { const r = seen[c.id]; return !r ? [1, ''] : r.ok === false ? [0, r.d || ''] : [2, r.d || '']; };
  return (typeof CP_RULES !== 'undefined' ? CP_RULES.cards : []).map((c, i) => [rank(c), i, c]).sort((a, b) => a[0][0] - b[0][0] || (a[0][1] < b[0][1] ? -1 : a[0][1] > b[0][1] ? 1 : 0) || a[1] - b[1]).slice(0, n).map(x => x[2].id);
}
// A rule card as a quiz question (built once per card; the rule is its explanation).
const RULEQ_BY_ID = new Map();
function masteryRuleQ(id) {
  if (RULEQ_BY_ID.has(id)) return RULEQ_BY_ID.get(id);
  const c = typeof CP_RULES !== 'undefined' && CP_RULES.cards.find(x => x.id === id);
  if (!c) return null;
  const sec = CP_RULES.sheet.find(x => x.id === c.sheet), q = { id: c.id, subj: 'cp_test', key: 'cp_test|Rules warm-up', s: 'Rules warm-up · ' + (sec ? sec.title : ''), q: c.q, choices: c.choices, ans: c.ans, exp: '**Rule:** ' + c.rule };
  RULEQ_BY_ID.set(id, q); return q;
}
// more: "Another set" once today's cards are done (no daily limit): the next rule cards not yet done today, missed ones first.
function startMasteryRules(more) {
  if (!bankReady('cpt')) { withBank('cpt', () => startMasteryRules(more)); return; }
  const plan = masteryPlanNow(); if (!plan.subj) return;
  const m = masteryLoad(), row = masteryDayRow(m, plan.subj);
  // (Picked only once the rule cards are loaded: an empty pick would read as "done".)
  if (!Array.isArray(row.rulesIds) || !row.rulesIds.length) { const ids = masteryRulesPick(m, MASTERY.rulesPerDay); if (ids.length) { row.rulesIds = ids; masterySave(m); } else { masteryNotice('The rule cards are still loading. Try again in a moment.'); return; } }
  const done = new Set(row.rulesOk || []);
  let left = row.rulesIds.filter(id => !done.has(id));
  if (!left.length && more) {
    const all = masteryRulesPick(m, CP_RULES.cards.length), fresh = all.filter(id => !done.has(id) && !row.rulesIds.includes(id));
    left = (fresh.length ? fresh : all).slice(0, MASTERY.rulesPerDay);
    row.rulesIds = [...row.rulesIds, ...left.filter(id => !row.rulesIds.includes(id))]; masterySave(m);
  }
  const list = left.map(masteryRuleQ).filter(Boolean);
  if (!list.length) { masteryNotice('Today’s rule cards are done.'); return; }
  masteryStartQuiz(list, 'C/P · Rules warm-up', 'rules');
}
// The rules sheet: the six glance rules (no math, no writing), one example each; the earlier checks, shortcut moves
// and the C/P rules by topic folded under "More".
function masteryRulesSheetHtml() {
  const sections = typeof CP_RULES !== 'undefined' ? CP_RULES.sheet : [];
  return (typeof glanceRulesHtml === 'function' ? glanceRulesHtml() : '') + (typeof sizeAnchorsHtml === 'function' ? sizeAnchorsHtml() : '') +
    (typeof tellMovesHtml === 'function' ? tellMovesHtml() : '') +
    '<details class="rules-more"><summary>More</summary>' + (typeof elimChecksHtml === 'function' ? elimChecksHtml() : '') + (typeof fastKindsHtml === 'function' ? fastKindsHtml() : '') +
    sections.map(sec => '<div class="rules-sec"><b>' + esc(sec.title) + '</b><ul>' + sec.items.map(it => '<li>' + fmt(it) + '</li>').join('') + '</ul></div>').join('') + '</details>';
}
// The daily quiz is open any time after the diagnostic: the flashcards are its goal, not a lock.
function masteryQuizUnlocked(plan) {
  return plan.status === 'study';
}
// Diagnostic / end-of-day test: 2 passages from the section's main disciplines (unattempted first) + discrete
// questions spread over its disciplines in the exam's proportions, from the
// question bank (not the guided cards, so the score is not a memory of today's cards), timed, feedback at the end.
function startMasteryTest(kind) {
  if (!bankReady('cp')) { withBank('cp', () => startMasteryTest(kind)); return; }
  // The review links each question to the Practice Exam card it twins, so that bank loads first.
  if (!bankReady('fl')) { withBank('fl', () => startMasteryTest(kind)); return; }
  // B/B review links each question to its B/B Practice Test flashcard (BANKS.cpt).
  if (['bb', 'ps', 'cars'].includes(masteryPlanNow().subj) && !bankReady('cpt')) { withBank('cpt', () => startMasteryTest(kind)); return; }
  const plan = masteryPlanNow();
  if (!plan.subj) return;
  if (kind !== 'diagnostic' && !masteryQuizUnlocked(plan)) { masteryNotice('Take the diagnostic first: it sets your weak topics.'); return; }
  const subj = plan.subj;
  // Review before the quiz is required (the user, 2026-12-08): until it is done, Start quiz opens the review.
  if (kind === 'daily' && masteryPoolSets(subj).length) {
    if (!bankReady('cpt')) { withBank('cpt', () => startMasteryTest(kind)); return; }
    if (masteryPreQuizLeft(subj).length) { startPreQuiz(); return; }
  }
  // C/P: the Chem/Phys Diagnostic (data/cp-diagnostic.js) and the daily half-section pool (data/cp-pool.js):
  // original passages written to the AAMC C/P blueprint, in the exam's order of passages and stand-alones.
  const hasSets = !!masteryDiagSet(subj) && masteryPoolSets(subj).length > 0;
  const set = hasSets ? (kind === 'diagnostic' ? masteryDiagSet(subj) : masteryNextSet(masteryLoad(), subj)) : null;
  if (set) { masteryRunSet(subj, kind, set); return; }
  // Other sections, for now: the Practice Exam cards: questions modeled one-for-one on the AAMC practice exams,
  // with their structures, answer-choice drawings and graphs, split over the section's disciplines by AAMC's
  // weights, cards not yet seen first. (Sections without such cards fall back to the question bank.)
  const full = kind === 'diagnostic', size = full ? MASTERY.diagSize : MASTERY.testSize, discs = masteryDiscs(subj);
  const pool = masteryPracticePool(subj), passages = [];
  const discOf = q => (q.disc === 'biology' ? 'biology' : q.disc);
  const picked = [], share = masteryApportion(discs, size);
  if (pool.length) {
    discs.forEach(([d], i) => picked.push(...pickQuestions(pool.filter(q => discOf(q) === d), share[i])));
    if (picked.length < size) picked.push(...pickQuestions(pool.filter(q => !picked.includes(q)), size - picked.length));
  } else {
    const exam = masteryExamPool(subj);
    discs.forEach(([d], i) => picked.push(...pickQuestions(exam.filter(q => disciplineOfRecall(q) === d), share[i])));
  }
  picked.splice(size);
  const items = shuffled(picked).map(q => ({ view: makeView(q), passage: null }));  if (!items.length) return;
  const firstExposures = Object.fromEntries(passages.map(p => [p.id, beginPassageExposure(p)]));
  stopQuizTimer(); stopPassageTimer();
  Object.assign(pq, { mini: { subj, items, passages, firstExposures, completed: false, mastery: kind === 'diagnostic' ? 'diagnostic' : 'daily', day: localDay() },
    p: { id: 'mastery_' + subj, title: masteryName(subj) + (kind === 'diagnostic' ? ' diagnostic' : ' end-of-day test') },
    idx: 0, views: items.map(x => x.view), results: [], answered: false, completed: false, startedAt: Date.now(), qStart: Date.now(),
    targetMs: items.length * MASTERY.secondsPerItem * 1000, errPending: null, warned: {}, hiddenAt: null });
  show('screen-passage');
  renderPassageQuestion();
  pq.timer = setInterval(updatePassageTimer, 1000);
  updatePassageTimer();
}
// The next daily quiz: a half-section not taken yet, else the one taken longest ago.
// Each section's own sets (the user, 2026-11-29: B/B gets a diagnostic, daily quizzes and untimed sections like C/P):
// data/<subj>-diagnostic.js and data/<subj>-pool.js, loaded with the 'cp' bank.
function masteryDiagSet(subj) {
  if (subj === 'cp') return typeof CP_DIAG !== 'undefined' ? CP_DIAG : null;
  if (subj === 'bb') return typeof BB_DIAG !== 'undefined' ? BB_DIAG : null;
  if (subj === 'ps') return typeof PS_DIAG !== 'undefined' ? PS_DIAG : null;
  if (subj === 'cars') return typeof CARS_DIAG !== 'undefined' ? CARS_DIAG : null;
  return null;
}
function masteryPoolSets(subj) {
  if (subj === 'cp') return typeof CP_POOL !== 'undefined' ? CP_POOL : [];
  if (subj === 'bb') return typeof BB_POOL !== 'undefined' ? BB_POOL : [];
  if (subj === 'ps') return typeof PS_POOL !== 'undefined' ? PS_POOL : [];
  if (subj === 'cars') return typeof CARS_POOL !== 'undefined' ? CARS_POOL : [];
  return [];
}
const MASTERY_SET_SUBJS = ['cp', 'bb', 'ps', 'cars'];
const masterySectionName = subj => (subj === 'bb' ? 'B/B' : subj === 'ps' ? 'P/S' : subj === 'cars' ? 'CARS' : 'C/P');
function masteryNextSet(m, subj = 'cp') {
  const pool = masteryPoolSets(subj);
  if (!pool.length) return null;
  const last = {}; (m.usedSets || []).forEach(u => { last[u.id] = u.day; });
  return pool.slice().sort((a, b) => (last[a.id] || '').localeCompare(last[b.id] || '') || pool.indexOf(a) - pool.indexOf(b))[0];
}
// Lays out a passage set in its exam order: a passage id brings all its questions, a number brings that many
// stand-alones.
function masterySetItems(set) {
  const byId = new Map(set.passages.map(p => [p.id, p])), items = [];
  let sa = 0;
  for (const step of set.order) {
    if (typeof step === 'number') { set.standalones.slice(sa, sa += step).forEach(q => items.push({ view: makeView(q), passage: null })); continue; }
    const p = byId.get(step); if (p) p.questions.forEach(q => items.push({ view: makeView(q), passage: p }));
  }
  return items;
}
// saved (an untimed section only): the answers and place from masterySavedSection, to resume.
function masteryRunSet(subj, kind, set, saved) {
  const items = masterySetItems(set);
  if (!items.length) return;
  const passages = set.passages;
  stopQuizTimer(); stopPassageTimer();
  Object.assign(pq, { mini: { subj, items, passages, firstExposures: Object.fromEntries(passages.map(p => [p.id, beginPassageExposure(p)])), completed: false, mastery: kind === 'diagnostic' ? 'diagnostic' : kind === 'section' ? 'section' : kind === 'rest' ? 'rest' : kind === 'block' ? 'block' : 'daily', setId: set.id, day: localDay() },
    p: { id: 'mastery_' + subj, title: set.title },
    idx: 0, views: items.map(x => x.view), results: [], answered: false, completed: false, startedAt: Date.now(), qStart: Date.now(),
    targetMs: (set.timeMin ? set.timeMin * 60 : items.length * MASTERY.secondsPerItem) * 1000, errPending: null, warned: {}, hiddenAt: null });
  if (set.untimed) pq.mini.untimed = true;
  if (set.restOf) pq.mini.restOf = set.restOf;
  if (set.sectionN) pq.mini.sectionN = set.sectionN;
  if (saved && set.sectionN) {
    // Answers are kept by question (skipped ones are empty), with the marks and the question on screen.
    pq.results = [];
    saved.answers.slice(0, pq.views.length).forEach((a, i) => {
      if (!a || a.c == null) return;
      const v = pq.views[i], c = v.order.indexOf(a.c), o = a.o == null ? -1 : v.order.indexOf(a.o);
      if (c >= 0) pq.results[i] = { view: v, chosen: c, other: o < 0 ? null : o, right: c === v.ans, ms: a.ms || 0 };
    });
    pq.idx = Math.min(Math.max(0, saved.idx | 0), pq.views.length - 1);
    if (Array.isArray(saved.marked)) pq.mini.marked = Object.fromEntries(saved.marked.filter(k => Number.isInteger(k) && k >= 0 && k < pq.views.length).map(k => [k, true]));
    pq.startedAt = Date.now() - (saved.elapsed || 0);
    if (saved.day) pq.mini.day = saved.day;
  }
  show('screen-passage');
  renderPassageQuestion();
  pq.timer = setInterval(updatePassageTimer, 1000);
  updatePassageTimer();
}
// ── Finish a test the clock ended (the user, 2026-12-28) ──
// Only the questions not reached, with their passages, at the real test's pace. The answers join the saved test, so the
// topics, the review and Retry missed cover the whole test. The timed score stays what it was.
const masteryLeft = t => (t && (t.kind === 'diagnostic' || t.kind === 'daily') && Number.isFinite(t.t) && Array.isArray(t.answers) ? t.answers.filter(a => a.chosen == null && !a.u).length : 0);
const masteryRestMinutes = (subj, n) => Math.ceil(subj === 'cars' ? n * 90 / 53 : n * MASTERY.secondsPerItem / 60);
function masteryRestSet(t) {
  const full = t && masterySetById(masteryTestSetId(t)), left = masteryLeft(t);
  if (!full || !left) return null;
  const ids = new Set(t.answers.filter(a => a.chosen == null && !a.u).map(a => a.qid)), keep = q => ids.has(String(q.id));
  const passages = full.passages.map(p => ({ ...p, questions: p.questions.filter(keep) })).filter(p => p.questions.length), has = new Set(passages.map(p => p.id));
  const singles = full.standalones || [], order = [];
  let sa = 0;
  for (const step of full.order) {
    if (typeof step !== 'number') { if (has.has(step)) order.push(step); continue; }
    const n = singles.slice(sa, sa += step).filter(keep).length;
    if (n) order.push(n);
  }
  return { id: full.id, title: full.title + ' · the rest', timeMin: masteryRestMinutes(t.subj, left), order, passages, standalones: singles.filter(keep), restOf: t.t };
}
function startRest(tt) {
  if (!masteryBanksThen(() => startRest(tt))) return;
  const t = masteryLoad().tests.find(x => x.t === Number(tt)), set = masteryRestSet(t);
  if (!set) { masteryNotice('Every question on this test is already answered.'); return; }
  masteryRunSet(t.subj, 'rest', set);
}
function masteryRestBtn(t) { const n = masteryLeft(t); return n ? '<button class="new-quiz-btn" data-click="startRest(' + t.t + ')">Finish the rest (' + n + ')</button>' : ''; }
// "You finished the rest later" and, once nothing is left, the whole test with extra time.
function masteryRestNote(t) {
  const n = masteryLeft(t), r = t.rest, all = r ? t.correct + r.correct : 0;
  return (r ? '<p><b>Answered later: ' + r.correct + ' of ' + r.total + ' right.</b>' + (n ? '' : ' The whole test with extra time: ' + all + ' of ' + t.total + ' (' + Math.round(100 * all / t.total) + '%), about ' + rawToScaled(100 * all / t.total) + '.') + ' Your timed score stays ' + t.scaled + '.</p>' : '') +
    (n ? '<p>You can still do the ' + n + ' question' + (n === 1 ? '' : 's') + ' you didn’t reach (~' + masteryRestMinutes(t.subj, n) + ' min, timed). Do them before you read the answers below.</p>' : '');
}
function masteryFinishRest(mini, results) {
  const m = masteryLoad(), t = m.tests.find(x => x.t === mini.restOf);
  if (!t || !t.answers) return '<div class="results-card"><p>This test is no longer saved.</p></div>';
  const by = new Map(t.answers.map(a => [a.qid, a])), done = [];
  const cats = { ...(t.cats || {}) }, skills = { ...(t.skills || {}) }, parts = { ...(t.parts || {}) }, nr = { ...(t.notReached || {}) }, twins = new Set(t.twinMisses || []);
  const tally = (o, k, right) => { const v = o[k] || { c: 0, t: 0 }; o[k] = { c: v.c + (right ? 1 : 0), t: v.t + 1 }; };
  results.forEach((r, i) => {
    const a = by.get(String(r.view.q.id)), p = mini.items[i].passage;
    if (!a || a.chosen != null || r.chosen == null) return;
    const cat = r.view.q.cat || (p ? ((p.cats && p.cats[0]) || 'other') : masteryCategory(r.view.q));
    Object.assign(a, { chosen: r.view.order ? r.view.order[r.chosen] : r.chosen, right: !!r.right, ms: Math.round(r.ms || 0), late: true }, mini.marked && mini.marked[i] ? { mk: true } : {});
    tally(cats, cat, r.right); tally(parts, p ? 'passage' : 'single', r.right);
    if (r.view.q.skill) tally(skills, r.view.q.skill, r.right);
    if (nr[cat] > 1) nr[cat]--; else delete nr[cat];
    if (!r.right && typeof r.view.q.twin === 'string') twins.add(r.view.q.twin);
    done.push(r);
  });
  const right = done.filter(r => r.right).length, was = t.rest || { correct: 0, total: 0 };
  Object.assign(t, { cats, skills, parts, notReached: nr, twinMisses: [...twins] }, done.length ? { rest: { correct: was.correct + right, total: was.total + done.length } } : {});
  masterySave(m);
  const rows = masteryWeak(t).map(w => '<tr' + (w.pct < MASTERY.weakBelow ? ' class="mastery-weak"' : '') + '><td>' + esc(w.code) + '</td><td>' + esc(AAMC_CAT_LABEL(w.code)) + '</td><td>' + w.c + '/' + w.t + '</td><td>' + w.pct + '%</td></tr>').join('');
  return (mini.timedOut ? '<div class="times-up" role="alert">⏰ Time’s up</div>' : '') +
    '<div class="results-hero"><div class="r-label">' + esc(masteryName(t.subj)) + ' · the rest of your ' + (t.kind === 'diagnostic' ? 'starting test' : 'quiz') + '</div><div class="score-pct">' + right + '/' + results.length + '</div><div class="score-sub">' + done.length + ' of ' + results.length + ' answered</div></div>' +
    '<div class="results-card">' + masteryRestNote(t) + '<div class="section-label">Topics on the whole test, weakest first</div><table class="data-table mastery-topics"><thead><tr><th>AAMC</th><th>Topic</th><th>Right</th><th>%</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    '<div class="btn-row">' + masteryRestBtn(t) + masteryRetryBtn(t) + '<button class="new-quiz-btn" data-click="goHome()">Back to TODAY</button></div></div>';
}
// Untimed C/P practice sections (the user, 2026-11-22): a full 59-question section (10 passages + 15 stand-alones,
// the exam's layout) built from two daily half-sections, with no timer, for working every question through. It does
// not count toward the goal: an untimed score is not an exam score.
function masteryCpSection(n, subj = 'cp') {
  const pool = masteryPoolSets(subj);
  const a = pool[2 * n - 2], b = pool[2 * n - 1];
  if (!a || !b) return null;
  const order = [...a.order, ...b.order], last = order.length - 1;
  // C/P halves are 30 + 30: drop the last stand-alone to make 59. B/B halves are already 30 + 29.
  const total = order.reduce((n, st) => n + (typeof st === 'number' ? st : ([...a.passages, ...b.passages].find(p => p.id === st) || { questions: [] }).questions.length), 0);
  if (total > 59 && typeof order[last] === 'number') order[last] -= 1;
  return { title: masterySectionName(subj) + ' Practice Section ' + n + ' (untimed)', untimed: true, order, passages: [...a.passages, ...b.passages], standalones: [...a.standalones, ...b.standalones] };
}
// A section in progress is saved after every answer and every Next (KEYS.cpSection), so Pause & exit, a reload or a
// closed tab resumes it at the same question. Answers are kept as the question's own choice index (the screen
// shuffles the choices again on resume). One section is saved at a time.
function masterySavedSection(n, subj = 'cp') {
  const s = store.get(KEYS.cpSection, null);
  return s && (s.subj || 'cp') === subj && (n == null || s.n === Number(n)) && Array.isArray(s.answers) ? s : null;
}
function masterySaveSection() {
  const mini = pq.mini;
  if (!mini || !mini.sectionN || mini.completed) return;
  store.set(KEYS.cpSection, { n: mini.sectionN, subj: mini.subj || 'cp', day: mini.day, idx: pq.idx, elapsed: Math.max(0, (pq.hiddenAt || Date.now()) - pq.startedAt),
    marked: Object.keys(mini.marked || {}).map(Number),
    answers: Array.from(pq.views, (_, i) => { const r = pq.results[i]; return r ? { c: r.chosen == null ? null : r.view.order[r.chosen], o: r.other == null ? null : r.view.order[r.other], ms: Math.round(r.ms || 0) } : null; }) });
}
// Pause & exit: the clock stops, the place is saved, and TODAY shows "Resume" for this section.
function pauseCpSection() {
  if (!pq.mini || !pq.mini.sectionN || pq.mini.completed) return;
  masterySaveSection();
  stopPassageTimer();
  pq.mini.completed = true;   // this copy is closed; the saved one resumes
  setTimeout(() => window.McatAccount?.flush?.(), 0);
  if (typeof document !== 'undefined' && document.body) document.body.classList.remove('exam-mode');
  goHome();
}
function startCpSection(n, fresh, subj = 'cp') {
  if (!bankReady('cp')) { withBank('cp', () => startCpSection(n, fresh, subj)); return; }
  if (!bankReady('fl')) { withBank('fl', () => startCpSection(n, fresh, subj)); return; }
  if (subj !== 'cp' && !bankReady('cpt')) { withBank('cpt', () => startCpSection(n, fresh, subj)); return; }
  const set = masteryCpSection(Number(n), subj);
  if (!set) return;
  set.sectionN = Number(n);
  const saved = fresh ? null : masterySavedSection(n, subj);
  if (fresh && masterySavedSection(n, subj)) store.del(KEYS.cpSection);
  masteryRunSet(subj, 'section', set, saved);
}
// Rules sheet for each untimed section (the user, 2026-11-24: "none of the notes answered anything"): the method
// behind every question in the section, one line each (the question's own "Rule to reuse", the same method as the
// studied card it twins), grouped by AAMC content category, to read before starting. Repeated lines show once.
function masterySectionRules(n, subj = 'cp') {
  const set = masteryCpSection(Number(n), subj);
  if (!set) return [];
  const byCat = new Map();
  for (const it of masterySetItems(set)) {
    const q = it.view.q, m = /\*\*Rule to reuse:\*\*\s*([^\n]+)/.exec(String(q.exp || ''));
    if (!m) continue;
    const cat = q.cat || (it.passage && it.passage.cats && it.passage.cats[0]) || 'other', rule = m[1].trim().replace(/^./, c => c.toUpperCase());
    const list = byCat.get(cat) || [];
    if (!list.includes(rule)) list.push(rule);
    byCat.set(cat, list);
  }
  return [...byCat].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).map(([cat, rules]) => ({ cat, rules }));
}
// TODAY: one fold-out per section. The sheet needs the section pool, which is not loaded at startup: a button loads it.
function masterySectionRulesBlock(subj = 'cp') {
  if (typeof bankReady !== 'function' || !bankReady('cp')) return '<button class="micro-btn today-start" data-click="loadSectionRules()">📋 Section rules sheets</button>';
  return [1, 2, 3].map(k => { const groups = masterySectionRules(k, subj); if (!groups.length) return '';
    return '<details class="elim-today rules-sheet"><summary><b>📋 Section ' + k + ' rules</b> · read before you start</summary>' +
      groups.map(g => '<div class="rules-sec"><b>' + esc(g.cat) + ' · ' + esc(AAMC_CAT_LABEL(g.cat)) + '</b><ul>' + g.rules.map(r => '<li>' + fmt(r) + '</li>').join('') + '</ul></div>').join('') + '</details>'; }).join('');
}
function loadSectionRules() { withBank('cp', () => { if (typeof renderDailyPlan === 'function') renderDailyPlan(); }); }
// Exam-style discrete questions in the section: the AAMC-style question bank, by discipline and content category.
// Kept per section until the bank changes size (TODAY counts each category's cards on every plan).
const masteryExamPools = new Map();
function masteryExamPool(s) {
  const hit = masteryExamPools.get(s);
  if (hit && hit.n === AQB_QBANK.length) return hit.list;
  const discs = new Set(masteryDiscs(s).map(([d]) => d)), cats = new Set(MASTERY.topics[s] || []);
  const list = AQB_QBANK.filter(q => discs.has(disciplineOfRecall(q)) && cats.has(masteryCategory(q)));
  masteryExamPools.set(s, { n: AQB_QBANK.length, list });
  return list;
}
// Called by finishSubjectMini for a mastery test: scores it, records weak topics, decides on moving on.
function masteryFinishTest(mini, results) {
  if (mini.restOf) return masteryFinishRest(mini, results);
  const correct = results.filter(r => r.right).length, total = results.length;
  const cats = {};
  const parts = { passage: { c: 0, t: 0 }, single: { c: 0, t: 0 } }, skills = {};
  const tally = (o, k, right) => { o[k] = o[k] || { c: 0, t: 0 }; o[k].t++; if (right) o[k].c++; };
  // Every question counts toward its content category (its own cat, else its passage's), so the weak topics
  // come from the whole test (passages are most of it), not just the single questions.
  // Only answered questions count toward the categories: a question the clock never reached is "not reached"
  // (notReached), so tomorrow's plan is not aimed at topics never seen. The scaled score still counts it wrong.
  const notReached = {};
  results.forEach((r, i) => {
    const p = mini.items[i].passage, cat = r.view.q.cat || (p ? ((p.cats && p.cats[0]) || 'other') : masteryCategory(r.view.q));
    if (r.chosen == null) { notReached[cat] = (notReached[cat] || 0) + 1; return; }
    tally(cats, cat, r.right);
    tally(parts, p ? 'passage' : 'single', r.right);
    if (r.view.q.skill) tally(skills, r.view.q.skill, r.right);
  });
  // Tomorrow's "misses" step reviews missed bank questions; test-only questions are reviewed on the results page.
  const missIds = results.filter((r, i) => !r.right && r.chosen != null && !mini.items[i].passage).map(r => r.view.q.baseId || r.view.q.id).filter(id => id && typeof lookupQ === 'function' && lookupQ(id));
  // The studied card each missed question twins: tomorrow it leads the guided step (Practice Exam card) or the
  // flashcards (QBank card).
  const twinMisses = [...new Set(results.filter(r => !r.right && r.chosen != null && typeof r.view.q.twin === 'string').map(r => r.view.q.twin))];
  // Close your gaps (the user, 2026-12-07): questions marked ⚑ (guesses) count as gaps too, even when right.
  const twinMarks = [...new Set(results.filter((r, i) => mini.marked && mini.marked[i] && typeof r.view.q.twin === 'string' && !twinMisses.includes(r.view.q.twin)).map(r => r.view.q.twin))];
  const pctRight = total ? 100 * correct / total : 0;
  // The day the test started: a quiz finished after midnight belongs to the day it was taken.
  // Each answer, so the quiz can be reviewed later (the questions come back from the set by setId and qid); the
  // chosen index is into the question's own choices (the screen showed them in view order).
  const answers = mini.setId ? results.map((r, i) => ({ qid: String(r.view.q.id), chosen: r.chosen == null ? null : (r.view.order ? r.view.order[r.chosen] : r.chosen), right: !!r.right, ms: Math.round(r.ms || 0), ...(mini.marked && mini.marked[i] ? { mk: true } : {}) })) : undefined;
  const answered = results.filter(r => r.chosen != null).length;
  const test = { subj: mini.subj, day: mini.day || localDay(), t: Date.now(), kind: mini.mastery, correct, total, pct: Math.round(pctRight), scaled: rawToScaled(pctRight), cats, parts, skills, missIds, twinMisses, ...(twinMarks.length ? { twinMarks } : {}), version: mini.setId || 'cards',
    answered, ...(Object.keys(notReached).length ? { notReached } : {}), ...(mini.setId ? { setId: mini.setId, answers } : {}), ...(mini.timedOut ? { timedOut: true } : {}) };
  const before = masteryLoad();
  if (test.kind === 'block') { before.blocks = [...before.blocks, test]; masterySave(before); return januaryResultHtml(test, masteryLoad()); }
  const prevTest = before.tests.filter(t => t.subj === test.subj).at(-1) || null;
  // An untimed practice section is kept apart: it never moves the goal, the weak topics or the next section.
  const after = test.kind === 'section' ? Object.assign(before, { sections: [...(before.sections || []), { day: test.day, t: test.t, correct, total, scaled: test.scaled }].slice(-30) }) : masteryApplyTest(before, test);
  if (mini.setId && mini.mastery === 'daily') after.usedSets = [...(after.usedSets || []), { id: mini.setId, day: test.day }].slice(-60);
  masterySave(after);
  return masteryResultHtml(test, prevTest, after);
}
// CARS has no content categories: its three AAMC skills stand in for them (MASTERY.topics.cars).
const CARS_SKILL_LABEL = { CMP: 'Foundations of Comprehension', RWT: 'Reasoning Within the Text', RBT: 'Reasoning Beyond the Text' };
const AAMC_CAT_LABEL = code => CARS_SKILL_LABEL[code] || (typeof AAMC_CATEGORIES !== 'undefined' && (AAMC_CATEGORIES.find(c => c[0] === code) || [])[1]) || (code === 'other' ? 'Other topics' : code);
function masteryResultHtml(test, prev, m) {
  const goal = m.goal, weak = masteryWeak(test);
  const change = prev ? test.scaled - prev.scaled : null;
  const trend = change == null ? '' : change > 0 ? '<b class="mastery-up">▲ Improved by ' + change + '</b> from ' + prev.scaled : change < 0 ? '<b class="mastery-down">▼ Down ' + (-change) + '</b> from ' + prev.scaled : 'Same as last time (' + prev.scaled + ')';
  const passedNow = m.passed[test.subj] === test.day;
  const nextSubj = MASTERY.order.find(s => !m.passed[s]);
  const verdict = test.kind === 'section' ? '<p>Untimed practice section: it does not count toward your goal. Go through every missed question below.</p>' : passedNow ? '<p class="today-alldone">✓ ' + esc(masteryName(test.subj)) + ' mastered: ' + goal + '+ on ' + MASTERY.passDays + ' days in a row. ' + (nextSubj ? 'Tomorrow starts ' + esc(masteryName(nextSubj)) + ' with its diagnostic.' : 'Every section in the path is mastered.') + '</p>'
    : test.kind === 'diagnostic' && prev ? '<p>Diagnostic retaken. Your daily plan now aims at the weak topics below.</p>'
    : test.kind === 'diagnostic' ? '<p>Your daily plan now follows the AAMC mix and, within each content category, aims at the weak topics below first: flashcards and Practice Exam cards, then the quiz.</p>'
    : test.scaled >= goal ? '<p>At goal today. One more day at ' + goal + '+ moves you to the next section.</p>' : '<p>Next: review the missed questions below, then practice the weakest topics from TODAY. Tomorrow: 50 flashcards and up to 20 guided Practice Exam cards in the AAMC mix, the twins of today’s misses first, then core methods in your weak categories, then another quiz.</p>';
  const rows = weak.map(w => '<tr' + (w.pct < MASTERY.weakBelow ? ' class="mastery-weak"' : '') + '><td>' + esc(w.code) + '</td><td>' + esc(AAMC_CAT_LABEL(w.code)) + '</td><td>' + w.c + '/' + w.t + '</td><td>' + w.pct + '%</td></tr>').join('');
  const part = test.parts || (test.cats.passage ? { passage: test.cats.passage } : {});
  const SKILL = { 'SIRS 1': 'Knowledge of scientific concepts', 'SIRS 2': 'Scientific reasoning and problem-solving', 'SIRS 3': 'Reasoning about research design', 'SIRS 4': 'Data-based and statistical reasoning' };
  const skillRows = Object.entries(test.skills || {}).sort().map(([k, v]) => '<tr><td>' + esc(k.replace('SIRS ', 'Skill ')) + '</td><td>' + esc(SKILL[k] || k) + '</td><td>' + v.c + '/' + v.t + '</td><td>' + Math.round(100 * v.c / v.t) + '%</td></tr>').join('');
  const pass = (part.passage ? '<p class="muted-note">Passage questions: ' + part.passage.c + '/' + part.passage.t + (part.single ? ' · single questions: ' + part.single.c + '/' + part.single.t : '') + '.</p>' : '') +
    (skillRows ? '<div class="section-label">Scientific skills (data-based passages)</div><table class="data-table mastery-topics"><thead><tr><th>Skill</th><th></th><th>Right</th><th>%</th></tr></thead><tbody>' + skillRows + '</tbody></table>' : '');
  const nr = test.notReached ? Object.entries(test.notReached).map(([c, n]) => esc(c) + ' ' + n).join(' · ') : '';
  return (test.timedOut ? '<div class="times-up" role="alert">⏰ Time’s up</div>' : '') +
    '<div class="results-hero"><div class="r-label">' + esc(masteryName(test.subj)) + (test.kind === 'diagnostic' ? ' diagnostic' : test.kind === 'section' ? ' practice section (untimed)' : ' end-of-day test') + '</div><div class="score-pct">' + test.scaled + '</div><div class="score-sub">' + masteryAnsweredLine(test) + ' · goal ' + goal + (trend ? ' · ' + trend : '') + '</div></div>' +
    '<div class="results-card">' + masteryPacingNote(test) + masteryRestNote(test) + verdict + '<div class="section-label">Topics, weakest first</div><table class="data-table mastery-topics"><thead><tr><th>AAMC</th><th>Topic</th><th>Right</th><th>%</th></tr></thead><tbody>' + rows + '</tbody></table>' + (nr ? '<p class="muted-note">Not reached (not counted toward weak topics): ' + nr + '.</p>' : '') + pass +
    '<p class="muted-note">Scaled from % correct with the app’s raw-to-scaled table: an estimate for tracking progress, not an AAMC score.</p><div class="btn-row">' + masteryRestBtn(test) + masteryRetryBtn(test) + '<button class="new-quiz-btn" data-click="goHome()">Back to TODAY</button></div></div>';
}
// Retry missed (the user, 2026-12-07): the studied card each missed question twins, right from the results page. Its
// sources ride in the button (no quotes or commas in them), so the button works for any test, practice sections too.
// The user, 2026-12-08: "I need the actual questions from the quiz, not those questions from the flashcards." A quiz
// that saved its answers retries its own missed and ⚑ marked questions, word for word (startQuizMisses).
function masteryRetryBtn(test) {
  if (test && Array.isArray(test.answers) && test.kind !== 'section' && Number.isFinite(test.t)) {
    const n = test.answers.filter(a => a && !a.u && ((!a.right && a.chosen != null) || a.mk)).length;
    return n ? '<button class="new-quiz-btn" data-click="startQuizMisses(' + test.t + ')">Retry missed (' + n + ')</button>' : '';
  }
  const ok = a => (Array.isArray(a) ? a : []).filter(s => typeof s === 'string' && /^[\w:.#-]+$/.test(s));
  const miss = ok(test && test.twinMisses), marks = ok(test && test.twinMarks).filter(s => !miss.includes(s)), src = [...miss, ...marks];
  return src.length ? '<button class="new-quiz-btn" data-click="startTestMisses(\'' + esc(src.join(',')) + '\')">Retry missed' + (marks.length ? ' + marked' : '') + ' (' + src.length + ')</button>' : '';
}
function startTestMisses(srcs) {
  withBank('fl', () => withBank('cpt', () => {
    const seen = new Set(), list = [];
    String(srcs || '').split(',').forEach(s => { const c = s && twinCardOf(s); if (c && !seen.has(c.id)) { seen.add(c.id); list.push(c); } });
    if (!list.length) { masteryNotice('No missed questions to retry.'); return; }
    beginQuiz(list, 'Retry quiz misses', { adaptive: false, fixMode: true });
  }));
}
// ── Exact quiz questions as flashcards (the user, 2026-12-08) ──
// A quiz question, rebuilt from its set, as a card: the same stem, choices, figures and explanation, with its whole
// passage (cardPassageHtml in app.js). Its topic comes from the studied card it twins.
function masteryQuizCard(set, it) {
  const q = it.view.q, p = it.passage, tw = typeof twinCardOf === 'function' ? twinCardOf(q.twin) : null;
  return { ...q, id: 'qz:' + set.id + ':' + q.id, aamc: q.cat || (p && p.cats && p.cats[0]) || 'other', key: (tw && tw.key) || q.key || 'Quiz questions',
    s: (tw && tw.s) || q.s, disc: q.disc || (tw && tw.disc) || (p && p.subj) || 'biology', quizQ: true, ...(p ? { quizPsg: p, pid: 'qz:' + set.id + ':' + p.id } : {}) };
}
// Missed (answered wrong) and ⚑ marked questions of saved quizzes and diagnostics, oldest quiz first, in quiz order.
// opts.t: one quiz (its Retry, fixed or not); opts.subj / opts.from: a section, quizzes on or after a day. Otherwise a
// question fixed (right on the first try in a review) on or after its quiz day is left out.
function masteryQuizMissCards(m = masteryLoad(), opts = {}) {
  if (typeof bankReady === 'function' && !bankReady('cp')) return [];
  const fixed = (m && m.fixed) || {}, out = [], seen = new Set();
  [...(m.tests || []), ...(m.blocks || [])].sort((a, b) => a.t - b.t).forEach(t => {
    if (!Array.isArray(t.answers) || (opts.t != null && t.t !== opts.t) || (opts.subj && t.subj !== opts.subj) || (opts.from && t.day < opts.from)) return;
    const set = masterySetById(masteryTestSetId(t));
    if (!set) return;
    const by = new Map(t.answers.map(a => [a.qid, a]));
    masterySetItems(set).forEach(it => {
      const a = by.get(String(it.view.q.id));
      if (!a || a.u || !((!a.right && a.chosen != null) || a.mk)) return;
      const c = masteryQuizCard(set, it);
      if (seen.has(c.id) || (opts.t == null && fixed[c.id] && fixed[c.id] >= t.day)) return;
      seen.add(c.id); out.push(c);
    });
  });
  return out;
}
const masteryBanksThen = (fn) => (!bankReady('cp') ? (withBank('cp', fn), false) : !bankReady('fl') ? (withBank('fl', fn), false) : !bankReady('cpt') ? (withBank('cpt', fn), false) : true);
function startQuizMisses(tt) {
  if (!masteryBanksThen(() => startQuizMisses(tt))) return;
  const list = masteryQuizMissCards(masteryLoad(), { t: Number(tt) });
  if (!list.length) { masteryNotice('No missed questions to retry.'); return; }
  beginQuiz(list, 'Retry quiz misses', { adaptive: false, fixMode: true });
}
// Review before the quiz (the user, 2026-12-08: "Review before test taking is mandatory"): right before each quiz, this
// section's quiz misses not fixed yet (word for word), then the studied card each question of the coming quiz twins.
// The quiz opens once every one of them has been answered today.
function masteryPreQuizCards(subj, m = masteryLoad()) {
  const set = masteryNextSet(m, subj);
  if (!set) return [];
  const seen = new Set(), list = [], add = c => { if (c && !seen.has(c.id)) { seen.add(c.id); list.push(c); } };
  // The last quiz's own misses and ⚑ marks always come first, word for word, even if fixed in Retry missed (the user,
  // 2026-12-08: "I want them part of the actual misses").
  const lastQ = (m.tests || []).filter(t => t && t.subj === subj && Array.isArray(t.answers) && t.kind !== 'section').sort((a, b) => a.t - b.t).at(-1);
  if (lastQ) masteryQuizMissCards(m, { t: lastQ.t }).forEach(add);
  masteryQuizMissCards(m, { subj }).slice(0, MASTERY.reviewPerRun).forEach(add);
  const quiz0 = list.length;
  masterySetItems(set).forEach(it => add(typeof twinCardOf === 'function' ? twinCardOf(it.view.q.twin) : null));
  // Then the high-yield warm-up (the user, 2026-12-08): every topic this quiz misses, then the most-tested methods, up
  // to MASTERY_PREQUIZ_N with the quiz's cards. The misses don't count toward it, so fixing one never adds cards.
  const tail = list.slice(quiz0), topics = new Set(tail.map(c => c.s)), ms = new Set(tail.map(c => c.method || c.id));
  const warm = subj === 'cars' ? [] : masteryWarmupCards(subj); // CARS reviews its quiz's cards only (whole passages)
  warm.forEach(c => { if (!topics.has(c.s)) { topics.add(c.s); ms.add(c.method || c.id); add(c); } });
  warm.forEach(c => { if (list.length - quiz0 < MASTERY_PREQUIZ_N && !ms.has(c.method || c.id)) { ms.add(c.method || c.id); add(c); } });
  return list;
}
// High-yield warm-up (the user, 2026-12-08): about 50 cards before a quiz or a full test, under 30 minutes. Every
// content category and topic gets its most-tested method once, 2 low-yield methods come in, and the rest go to the
// most-tested methods (freq: how many AAMC-twin cards share the method), each category up to its share of the deck.
// One card per method, a different one each day.
const MASTERY_WARMUP_N = 50, MASTERY_PREQUIZ_N = 60;
function masteryWarmupCards(subj, n = MASTERY_WARMUP_N, day = localDay()) {
  if (subj === 'cars') return masteryCarsWarmupCards(day);
  const deck = masteryDeck(subj, 'flashcards');
  if (!deck || !deck.length) return [];
  const turn = Math.floor(Date.parse(day) / 86400000) || 0, fq = q => Number(q.freq) || 1;
  const byM = new Map();
  // A method that spans topics is one group per topic, so every topic can be reached.
  deck.forEach(q => { const k = (q.s || '') + '|' + (q.method || q.id); if (!byM.has(k)) byM.set(k, []); byM.get(k).push(q); });
  const ms = [...byM.values()].map(cs => ({ cs, f: Math.max(...cs.map(fq)), cat: masteryCategory(cs[0]), s: cs[0].s || masteryCategory(cs[0]) }))
    .sort((a, b) => b.f - a.f || b.cs.length - a.cs.length);
  // Fixed for the day (answering cards must not change the list, or the review before the quiz would never end).
  const card = mt => mt.cs[turn % mt.cs.length];
  const share = {}; deck.forEach(q => { const c = masteryCategory(q); share[c] = (share[c] || 0) + n / deck.length; });
  const used = new Set(), cnt = {}, cats = new Set(), topics = new Set(), out = [];
  const add = mt => { used.add(mt); out.push(card(mt)); cnt[mt.cat] = (cnt[mt.cat] || 0) + 1; cats.add(mt.cat); topics.add(mt.s); };
  ms.forEach(mt => { if (!cats.has(mt.cat) || !topics.has(mt.s)) add(mt); });
  const low = ms.filter(mt => !used.has(mt) && mt.f <= 1);
  for (let i = 0; i < 2 && low.length; i++) add(low.splice(turn % low.length, 1)[0]);
  ms.forEach(mt => { if (out.length < n && !used.has(mt) && (cnt[mt.cat] || 0) < Math.round(share[mt.cat])) add(mt); });
  ms.forEach(mt => { if (out.length < n && !used.has(mt)) add(mt); });
  // In content-category order, so related cards sit together.
  return out.sort((a, b) => masteryCategory(a).localeCompare(masteryCategory(b)));
}
// CARS high-yield warm-up (the user, 2026-12-19): its cards are whole passages, so it is shorter: one card for each of
// the most-tested question types (freq), every CARS skill in, a different card each day, and a card on a passage
// already picked wins, so there is less to read. Same-passage cards sit together.
const MASTERY_CARS_WARMUP_N = 15;
function masteryCarsWarmupCards(day = localDay(), deck = masteryDeck('cars', 'flashcards')) {
  if (!deck || !deck.length) return [];
  const turn = Math.floor(Date.parse(day) / 86400000) || 0, fq = q => Number(q.freq) || 1, byM = new Map();
  deck.forEach(q => { const k = q.method || q.id; if (!byM.has(k)) byM.set(k, []); byM.get(k).push(q); });
  const ms = [...byM.values()].map(cs => ({ cs, f: Math.max(...cs.map(fq)), cat: masteryCategory(cs[0]) })).sort((a, b) => b.f - a.f || b.cs.length - a.cs.length);
  const pick = [], cats = new Set();
  ms.forEach(mt => { if (!cats.has(mt.cat)) { cats.add(mt.cat); pick.push(mt); } });
  ms.forEach(mt => { if (pick.length < MASTERY_CARS_WARMUP_N && !pick.includes(mt)) pick.push(mt); });
  // Fewest passages: take the passage with the most question types still needed (ties turn by day), then repeat.
  const need = new Set(pick.map(mt => mt.cs[0].method || mt.cs[0].id)), byP = new Map(), out = [];
  deck.forEach(q => { const k = q.method || q.id; if (need.has(k)) { if (!byP.has(q.pid)) byP.set(q.pid, []); byP.get(q.pid).push(q); } });
  const ps = [...byP.keys()].sort(), at = turn % ps.length, order = ps.slice(at).concat(ps.slice(0, at));
  while (need.size) {
    const gain = p => new Set(byP.get(p).map(q => q.method || q.id).filter(k => need.has(k))).size;
    const best = order.reduce((b, p) => gain(p) > gain(b) ? p : b, order[0]);
    if (!gain(best)) break;
    byP.get(best).forEach(q => { const k = q.method || q.id; if (need.has(k)) { need.delete(k); out.push(q); } });
  }
  return out;
}
// Today's warm-up cards already answered in this section ({ n: cards in the warm-up, done: answered today }).
function masteryWarmupProgress(subj, m = masteryLoad(), day = localDay()) {
  const list = masteryWarmupCards(subj, MASTERY_WARMUP_N, day), row = m.days[day];
  const ids = new Set(row && row.subj === subj ? row.warmIds || [] : []);
  return { n: list.length, done: list.filter(q => ids.has(q.baseId || q.id)).length, list, ids };
}
// Continues today's warm-up where it stopped; once every card is answered (or again), the whole warm-up.
function startWarmup(again) {
  if (!masteryBanksThen(() => startWarmup(again))) return;
  const subj = masteryPlanNow().subj, p = masteryWarmupProgress(subj);
  const left = p.list.filter(q => !p.ids.has(q.baseId || q.id)), list = again || !left.length ? p.list : left;
  if (!list.length) { masteryNotice('No cards for a warm-up yet.'); return; }
  beginQuiz(list, 'High-yield warm-up', { adaptive: false, teachNew: true, mastery: 'warmup' });
  quiz.masteryDay = localDay(); quiz.masteryCounted = new Set();
}
// Focus drills (the user, 2026-12-08: "build anything that needs to be added"), from the core deck, one card per method,
// the most-tested first, a different card per method each day; a card new to you opens its lesson first.
// Graphs: a graph or table to read, or graphs as the choices (data skill 4 was the weakest). Amino acids: B/B 1A.
const MASTERY_FOCUS = {
  graphs: { label: '📈 Graph drill', title: 'Graph drill', n: 20, note: 'Read the graph or table, then answer.', pick: q => !!(q.chart || Array.isArray(q.choiceFigs) || q.skill === 'SIRS 4') },
  // Amino acid side chains (the user, 2026-12-17): the 20 read-the-side-chain cards (bbt-gap-185 to 204), in order.
  aminos: { label: '🧪 Amino acid side chains', title: 'Amino acid side chains', n: 20, subj: ['bb'], byId: true, note: 'Read the side chain: charge, polarity and bonds.', pick: q => /^amino acid side chain:/.test(q.method || '') },
  aa: { label: '🧬 Amino acids &amp; proteins', title: 'Amino acids & proteins', n: 20, subj: ['bb'], note: 'Side chains, charge, structure and enzymes (AAMC 1A).', pick: q => masteryCategory(q) === '1A' },
  // Tell-apart sets (2026-12-09): 2–3 cards per missed concept that flip one detail, kept in set order. Each section
  // shows its own (pair / round on its gap cards; so far B/B only), and only while it is studied (the user, 2026-12-16).
  pairs: { label: '🔀 Tell-apart sets', title: 'Tell-apart sets', n: 40, byId: true, note: 'Each set flips one detail. Spot what changed.', pick: q => !!q.pair && !q.round },
  // Second set (the user, 2026-12-10): the misses of the second practice section, to drill a week later.
  pairs2: { label: '🔀 Tell-apart sets 2', title: 'Tell-apart sets 2', n: 40, byId: true, note: 'From your second practice section. Each set flips one detail.', pick: q => q.round === 2 },
  // Third set (the user, 2026-12-11): the misses of the third practice section.
  pairs3: { label: '🔀 Tell-apart sets 3', title: 'Tell-apart sets 3', n: 40, byId: true, note: 'From your third practice section. Each set flips one detail.', pick: q => q.round === 3 },
  // Fourth set (the user, 2026-12-12): the misses of the AAMC practice test.
  pairs4: { label: '🔀 Tell-apart sets 4', title: 'Tell-apart sets 4', n: 40, byId: true, note: 'From your AAMC practice test. Each set flips one detail.', pick: q => q.round === 4 }
};
// Short section names for TODAY's buttons (the user, 2026-12-16: each chip shows only its own section's work).
const MASTERY_SHORT = { cp: 'C/P', bb: 'B/B', ps: 'P/S', cars: 'CARS' };
function masteryShort(subj) { return MASTERY_SHORT[subj] || ''; }
function masteryFocusCards(subj, kind, day = localDay()) {
  const f = MASTERY_FOCUS[kind];
  if (!f || (!f.from && (subj === 'cars' || (f.subj && !f.subj.includes(subj))))) return [];
  const deck = (masteryDeck(f.from || subj, 'flashcards') || []).filter(f.pick);
  const turn = Math.floor(Date.parse(day) / 86400000) || 0, fq = cs => Math.max(...cs.map(q => Number(q.freq) || 1)), byM = new Map();
  deck.forEach(q => { const k = q.method || q.id; if (!byM.has(k)) byM.set(k, []); byM.get(k).push(q); });
  return [...byM.values()].sort((a, b) => fq(b) - fq(a) || b.length - a.length).slice(0, f.n).map(cs => cs[turn % cs.length])
    .sort((a, b) => f.byId ? String(a.id).localeCompare(String(b.id), undefined, { numeric: true }) : masteryCategory(a).localeCompare(masteryCategory(b)));
}
// The drill buttons under the warm-up on TODAY, with their card counts once the cards have loaded.
function masteryFocusBtns(subj) {
  const ready = typeof bankReady !== 'function' || (bankReady('cp') && bankReady('fl') && bankReady('cpt'));
  return Object.entries(MASTERY_FOCUS).filter(([, f]) => f.from ? f.from === subj : (subj !== 'cars' && (!f.subj || f.subj.includes(subj)))).map(([k, f]) => {
    let n = null; if (ready) { try { n = masteryFocusCards(subj, k).length; } catch (e) { n = null; } }
    // Tell-apart sets show once the cards have loaded and the section has some.
    if (f.byId && n == null) return '';
    return n === 0 ? '' : '<div class="today-focus"><button class="new-quiz-btn today-start" data-click="startFocus(\'' + k + '\')">' + (k === 'graphs' ? '📈 ' + masteryShort(subj) + ' graph drill' : f.label) + (n ? ' (' + n + ')' : '') + '</button><p class="muted-note">' + esc(f.note) + '</p></div>';
  }).join('');
}
function startFocus(kind) {
  if (!masteryBanksThen(() => startFocus(kind))) return;
  const list = masteryFocusCards(masteryPlanNow().subj, kind);
  if (!list.length) { masteryNotice('No cards for this drill yet.'); return; }
  beginQuiz(list, MASTERY_FOCUS[kind].title, { adaptive: false, teachNew: true });
}
// 🔎 Prove each word (the user, 2026-12-19: two close CARS choices that both seem right). Each CARS card cut to two
// choices: the answer and the closest wrong one (the last choice ruled out). Whole passages, other passages each day.
// After answering, the trap box names why the other choice fails and the rule to write down.
const MASTERY_PROVE_N = 15;
function masteryProveCards(day = localDay()) {
  const deck = (masteryDeck('cars', 'flashcards') || []).filter(q => q.pid && Array.isArray(q.cut) && q.cut.length);
  const byP = new Map(); deck.forEach(q => { if (!byP.has(q.pid)) byP.set(q.pid, []); byP.get(q.pid).push(q); });
  const ps = [...byP.keys()].sort(), turn = Math.floor(Date.parse(day) / 86400000) || 0, out = [];
  for (let k = 0; k < ps.length && out.length < MASTERY_PROVE_N; k++) out.push(...byP.get(ps[(turn * 3 + k) % ps.length]));
  return out.map(q => {
    const close = [...q.cut].reverse().flatMap(g => g.c || []).find(i => i !== q.ans && q.choices[i] != null);
    if (close == null) return null;
    const pair = [q.ans, close].sort((a, b) => a - b);
    const c = { ...q, id: q.id + '~pw', baseId: q.id, pw: true, choices: pair.map(i => q.choices[i]), ans: pair.indexOf(q.ans) };
    delete c.cut; delete c.how; delete c.teach; delete c.choiceFigs;
    return c;
  }).filter(Boolean);
}
function startProveDrill() {
  if (!masteryBanksThen(startProveDrill)) return;
  const list = masteryProveCards();
  if (!list.length) { masteryNotice('No cards for this drill yet.'); return; }
  beginQuiz(list, 'Prove each word', { adaptive: false });
}
// Extra review (the user, 2026-12-20: "a separate area under TODAY like tell-aparts"): twin cards written after a scored
// AAMC section (data/extra-review.js), one per miss. Each set shows on TODAY and Practice for its own section only.
// 'ps-pe2' and 'ps-outline' (2026-12-21) are PS_GAP_CARDS: the topics missed on Practice Exam 2, then the next 20 not
// studied yet of the other topics on AAMC's outline (all studied: the 20 seen longest ago).
const EXTRA_SETS = {
  'ps-pe2': { subj: 'ps', title: 'Practice Exam 2 misses', line: 'Test-level questions on every topic you missed.', n: 25 },
  'ps-outline': { subj: 'ps', title: 'Topics we had missed', line: 'The next cards from AAMC’s full topic list.', n: 20 },
  'ps-pe4': { subj: 'ps', title: 'Practice Exam 4 misses', line: 'Full passages, test-level questions on the topics you missed.', n: 20 }
};
const masteryExtraSets = subj => Object.entries(EXTRA_SETS).filter(([, x]) => x.subj === subj).map(([k, x]) => [k, { ...x, n: masteryExtraCards(k).length || x.n }]);
// The same sets in the full plan, under the drill buttons.
const masteryExtraBtns = subj => masteryExtraSets(subj).map(([k, x]) => '<div class="today-focus"><button class="new-quiz-btn today-start" data-click="startExtraReview(\'' + k + '\')">🔁 Extra review: ' + esc(x.title) + ' (' + x.n + ')</button><p class="muted-note">' + esc(x.line) + '</p></div>').join('');
function masteryExtraCards(set) {
  if (set === 'ps-pe2' || set === 'ps-outline') {
    const all = bankReady('cpt') && typeof CPTQ !== 'undefined' ? CPTQ.filter(q => /^pst-/.test(q.id)) : [], gap = all.filter(q => /^pst-gap-/.test(q.id));
    if (set === 'ps-pe2') return all.filter(q => [q, ...(q.covers || [])].some(c => c.pe2 && !c.pe2Right));
    const mem = loadMem(), rest = gap.filter(q => !q.pe2), fresh = rest.filter(q => !(mem[q.id] && mem[q.id].seen));
    return (fresh.length ? fresh : rest.slice().sort((a, b) => (mem[a.id].last || 0) - (mem[b.id].last || 0))).slice(0, 20);
  }
  if (typeof EXTRA_REVIEW === 'undefined') return [];
  return EXTRA_REVIEW.filter(q => q.set === set).map(q => Object.assign(q, { subj: CPT_SECTION.id, key: CPT_SECTION.id + '|' + q.s }));
}
function startExtraReview(set) {
  if (!masteryBanksThen(() => startExtraReview(set))) return;
  const list = masteryExtraCards(set);
  if (!list.length) { masteryNotice('No cards for this review yet.'); return; }
  beginQuiz(list, 'Extra review: ' + EXTRA_SETS[set].title, { adaptive: false });
}
// Get ready for the AAMC exam (the user, 2026-12-21: "a comprehensive set ... two sets ... never leave an exam off"):
// every P/S card, in two fixed sets. Each set holds cards from all 7 AAMC tests (Practice Exams 1 to 6 and the Sample
// Test) and from the rest of AAMC's topic list, and the two together cover every question of every test. A card is ready
// once its latest first answer, in any review, is right and not a guess (m.ready); a miss puts it back.
const MASTERY_READY = { subjs: ['ps'], perSession: 30, minPerCard: 1.5, sizes: [199, 200] };
const masteryReadySrc = q => { const s = String(q.id).split('-')[1]; return s !== 'gap' ? s : q.pe2 ? 'pe2' : 'topics'; };
let masteryReadyMemo = null;
function masteryReadySets(subj) {
  if (!MASTERY_READY.subjs.includes(subj) || !bankReady('cpt') || typeof CPTQ === 'undefined') return [[], []];
  if (masteryReadyMemo) return masteryReadyMemo;
  // A passage's cards stay together; each test's passages and single cards are dealt evenly to the two sets.
  const bySrc = new Map(), units = new Map(), sets = [[], []];
  CPTQ.filter(q => /^pst-/.test(q.id)).forEach(q => { const k = q.pid || q.id; if (!units.has(k)) { units.set(k, []); const s = masteryReadySrc(q); if (!bySrc.has(s)) bySrc.set(s, []); bySrc.get(s).push(units.get(k)); } units.get(k).push(q); });
  const dealt = [...bySrc.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([, us]) => {
    const two = [[], []], n = [0, 0], cat = [{}, {}], total = i => sets[i].length + n[i];
    us.slice().sort((a, b) => b.length - a.length || a[0].id.localeCompare(b[0].id)).forEach(u => {
      const c = u[0].aamc, i = (n[0] - n[1] || (cat[0][c] || 0) - (cat[1][c] || 0) || total(0) - total(1)) <= 0 ? 0 : 1;
      two[i].push(u); n[i] += u.length; cat[i][c] = (cat[i][c] || 0) + u.length;
    });
    [0, 1].forEach(i => { sets[i].length += n[i]; });
    return two;
  });
  // Mixed order: the next unit always comes from the test with the largest share still to ask.
  masteryReadyMemo = [0, 1].map(i => {
    const qs = dealt.map(two => { const list = two[i].slice(); return { list, n: list.flat().length, used: 0 }; }), out = [];
    for (;;) { const open = qs.filter(x => x.list.length); if (!open.length) return out; const x = open.reduce((a, b) => (b.used / b.n < a.used / a.n ? b : a)), u = x.list.shift(); x.used += u.length; out.push(...u); }
  });
  return masteryReadyMemo;
}
function masteryReadyProgress(subj, m = masteryLoad()) {
  const mem = loadMem();
  const ok = q => (m.ready[q.id] != null ? m.ready[q.id] === 1 : !!(mem[q.id] && mem[q.id].seen > 0 && mem[q.id].right === mem[q.id].seen && mem[q.id].conf !== 'guess'));
  return masteryReadySets(subj).map((list, i) => { const left = list.filter(q => !ok(q)); return { list, n: list.length || MASTERY_READY.sizes[i], left, done: list.length - left.length }; });
}
// n: 1 or 2; without it, the first set that is not finished. 30 cards a session at the exam's pace (most have a passage): new cards first, then earlier misses.
function startReady(n) {
  if (!masteryBanksThen(() => startReady(n))) return;
  const sets = masteryReadyProgress(masteryPlanNow().subj), i = n ? n - 1 : sets[0].left.length || !sets[1].left.length ? 0 : 1, s = sets[i];
  if (!s || !s.list.length) { masteryNotice('No cards for this section yet.'); return; }
  const mem = loadMem(), seen = q => !!(mem[q.id] && mem[q.id].seen), last = q => (seen(q) ? mem[q.id].last || 0 : 0);
  const pool = s.left.length ? [...s.left.filter(q => !seen(q)), ...s.left.filter(seen)] : s.list.slice().sort((a, b) => last(a) - last(b));
  beginQuiz(pool.slice(0, MASTERY_READY.perSession), 'Get ready for the AAMC exam: Set ' + (i + 1), { adaptive: false, teachNew: true, fixMode: true, mastery: 'ready' });
  quiz.masteryDay = localDay(); quiz.masteryCounted = new Set();
}
// Called for every answer: a card's first answer in a session decides whether it is ready.
function masteryNoteReady(m, id, right) {
  if (!/^pst-/.test(id)) return false;
  if (quiz.readyAt !== quiz.startedAt) { quiz.readyAt = quiz.startedAt; quiz.readySeen = new Set(); }
  if (quiz.readySeen.has(id)) return false;
  quiz.readySeen.add(id);
  const mem = loadMem()[id]; m.ready = { ...m.ready, [id]: right && !(mem && mem.conf === 'guess') ? 1 : 0 };
  return true;
}
// Before a practice test (the user, 2026-12-20): one set per section, the same cards every time and for everyone, done
// right before an AAMC practice test, the way a student prepares before walking in to take the MCAT. The most-tested
// topics, each by how many questions the 6 AAMC tests ask on it (yieldOf), one card per method, every content category.
// Equal cards are taken evenly from the 6 tests' twins, full passages first. CARS: one card for each of its 15
// most-tested question types.
// P/S (2026-12-21): 35 of the 75 are gap cards marked `pre`, taken evenly from the 12 content categories, since six tests
// ask only part of AAMC's outline.
const MASTERY_PRETEST_N = 75, MASTERY_PRETEST_GAP = 35;
function masteryPretestCards(subj) {
  const deck = masteryDeck(subj, 'flashcards') || [];
  if (!deck.length) return [];
  if (subj === 'cars') return masteryCarsWarmupCards('2026-01-01', deck); // a fixed day: always the same cards
  const byT = new Map(), taken = {}, used = {}, methods = new Set(), out = [];
  const fq = q => Number(q.freq) || 1, src = q => String(q.id).split('-')[1], key = q => (q.s || '') + '|' + (q.method || q.id);
  const gapBy = new Map();
  deck.filter(q => q.pre).forEach(q => { const c = masteryCategory(q); if (!gapBy.has(c)) gapBy.set(c, []); gapBy.get(c).push(q); });
  gapBy.forEach(l => l.sort((a, b) => (a.pid ? 1 : 0) - (b.pid ? 1 : 0))); // a quick review: cards without a passage first
  for (let k = 0; out.length < MASTERY_PRETEST_GAP && [...gapBy.values()].some(l => l.length > k); k++) for (const l of gapBy.values()) if (l[k] && out.length < MASTERY_PRETEST_GAP && !methods.has(key(l[k]))) { methods.add(key(l[k])); out.push(l[k]); }
  deck.forEach(q => {
    if (/^pst-gap-/.test(q.id)) return;
    const y = yieldOf(q), t = (y && y.topic) || q.s;
    if (!byT.has(t)) byT.set(t, { t, n: y ? y.n : 1, low: !y || y.level === 'low', cs: [] });
    byT.get(t).cs.push(q);
  });
  const ts = [...byT.values()].sort((a, b) => b.n - a.n || a.t.localeCompare(b.t));
  const open = (x, cat) => x.cs.filter(q => !methods.has(key(q)) && (!cat || masteryCategory(q) === cat));
  const best = cs => cs.slice().sort((a, b) => fq(b) - fq(a) || (used[src(a)] || 0) - (used[src(b)] || 0) || (b.pid ? 1 : 0) - (a.pid ? 1 : 0) || a.id.localeCompare(b.id))[0];
  const add = (x, q) => { methods.add(key(q)); taken[x.t] = (taken[x.t] || 0) + 1; used[src(q)] = (used[src(q)] || 0) + 1; out.push(q); };
  // Every content category once, from its most-tested topic; then each card goes to the topic furthest below its share.
  [...new Set(deck.map(masteryCategory))].sort().filter(c => !out.some(q => masteryCategory(q) === c)).forEach(c => { const x = ts.find(z => open(z, c).length); if (x) add(x, best(open(x, c))); });
  while (out.length < MASTERY_PRETEST_N) {
    const left = ts.filter(x => open(x).length), pool = left.some(x => !x.low) ? left.filter(x => !x.low) : left;
    if (!pool.length) break;
    const x = pool.reduce((a, b) => (b.n / ((taken[b.t] || 0) + 1) > a.n / ((taken[a.t] || 0) + 1) ? b : a));
    add(x, best(open(x)));
  }
  // In content-category order, a passage's cards together.
  return out.sort((a, b) => masteryCategory(a).localeCompare(masteryCategory(b), undefined, { numeric: true }) || String(a.pid || '').localeCompare(String(b.pid || '')) || a.id.localeCompare(b.id));
}
// Today's answered cards of the set, so stopping part way is fine; only answers given in this set count.
function masteryPretestProgress(subj, m = masteryLoad()) {
  const list = masteryPretestCards(subj), row = (m.days || {})[localDay()], ids = new Set((row && row.testIds) || []);
  return { list, n: list.length, left: list.filter(q => !ids.has(q.id)) };
}
function startPretest() {
  if (!masteryBanksThen(startPretest)) return;
  const p = masteryPretestProgress(masteryPlanNow().subj);
  if (!p.n) { masteryNotice('No cards for this section yet.'); return; }
  beginQuiz(p.left.length ? p.left : p.list, 'Before a practice test', { adaptive: false, teachNew: true, fixMode: true, mastery: 'pretest' });
  quiz.masteryDay = localDay(); quiz.masteryCounted = new Set();
}function masteryPreQuizLeft(subj, m = masteryLoad()) {
  const done = new Set(((m.days || {})[localDay()] || {}).preDone || []);
  return masteryPreQuizCards(subj, m).filter(c => !done.has(c.id));
}
function startPreQuiz() {
  if (!masteryBanksThen(startPreQuiz)) return;
  const left = masteryPreQuizLeft(masteryPlanNow().subj);
  if (!left.length) { startMasteryTest('daily'); return; }
  beginQuiz(left, 'Review before the quiz', { adaptive: false, fixMode: true, mastery: 'prequiz', teachNew: true });
}
// "Answered 18 of 30 · 10 of 18 right (56%) · 12 not reached" (the scaled score counts unanswered as wrong, as the
// real test does). An older row without `answered` reads as all answered.
// The quiz's time limit in minutes, as shown before it starts ("47½").
function masteryQuizMinutes() { const s = MASTERY.testSize * MASTERY.secondsPerItem; return Math.floor(s / 60) + (s % 60 >= 30 ? '½' : ''); }
function masteryAnsweredLine(t) {
  const n = Number.isInteger(t.answered) ? t.answered : t.total, left = t.total - n;
  return 'Answered ' + n + ' of ' + t.total + ' · ' + t.correct + ' of ' + n + ' right (' + (n ? Math.round(100 * t.correct / n) : 0) + '%)' + (left ? ' · ' + left + ' not reached' : '');
}
function masteryPacingNote(t) {
  const n = Number.isInteger(t.answered) ? t.answered : t.total;
  if (n >= t.total) return '';
  // An untimed section never runs out of time: unanswered questions were skipped, not cut off by the clock.
  if (t.kind === 'section') return '<p class="mastery-pacing"><b>' + (t.total - n) + ' not answered.</b> Accuracy on what you answered: ' + (n ? Math.round(100 * t.correct / n) : 0) + '%.</p>';
  return '<p class="mastery-pacing"><b>You ran out of time.</b> Accuracy on what you answered: ' + (n ? Math.round(100 * t.correct / n) : 0) + '%. Next time, guess on any question you can’t finish; there’s no penalty.</p>';
}
// ── Past quizzes: every finished quiz and diagnostic can be reopened ──
// The questions are not stored again: they come back from the set (data/cp-pool.js or data/cp-diagnostic.js) by
// setId and qid; the test row keeps only the answers.
function masterySetById(id) {
  if (/^jan\d/.test(id)) return januarySet(id);
  for (const subj of MASTERY_SET_SUBJS) {
    const d = masteryDiagSet(subj);
    if (d && d.id === id) return d;
    const s = masteryPoolSets(subj).find(x => x.id === id);
    if (s) return s;
  }
  return null;
}
function masteryTestSetId(t) { return t.setId || (typeof t.version === 'string' && /^(cp|bb|ps|cars)_(half_\d+|diag\d*)$/.test(t.version) ? t.version : null); }
// A quiz taken before answers were saved: rebuild its answers from the mistake log (src 'mini': each wrong or
// unanswered question with the chosen text, logged as the quiz ended). A question of the set with no log entry was
// answered right, but only when the log's count matches the score; any question that can't be matched for certain
// is kept without "your answer" (u: true).
function masteryBackfill(m) {
  if (typeof bankReady === 'function' && !bankReady('cp')) return false;
  const log = store.get(KEYS.errors, []);
  let changed = false;
  for (const t of m.tests) {
    if (t.answers || t.subj !== 'cp' || !Number.isFinite(t.t)) continue;
    const set = masterySetById(masteryTestSetId(t));
    if (!set) continue;
    const qs = masterySetItems(set).map(x => x.view.q);
    if (qs.length !== t.total) continue;
    const by = new Map();
    for (const e of log) if (e && e.src === 'mini' && Number.isFinite(e.t) && Math.abs(e.t - t.t) <= 10 * 60000) (by.get(e.id) || by.set(e.id, []).get(e.id)).push(e);
    const sure = qs.filter(q => by.has(q.id)).length === t.total - t.correct;
    const answers = qs.map(q => {
      const es = by.get(q.id), a = { qid: String(q.id), chosen: null, right: false, ms: 0 };
      if (!es) return sure ? { ...a, chosen: q.ans, right: true } : { ...a, u: true };
      if (es.length !== 1) return { ...a, u: true };
      if (es[0].chosen === '(unanswered)') return a;
      const i = q.choices.indexOf(es[0].chosen);
      return i >= 0 && i !== q.ans ? { ...a, chosen: i } : { ...a, u: true };
    });
    Object.assign(t, { setId: set.id, answers, backfilled: true });
    if (sure) t.answered = answers.filter(a => a.chosen != null).length;
    changed = true;
  }
  return changed;
}
// Reviewable rows only: a set that still exists (an earlier diagnostic version can't be reopened).
function masteryPastList(m) { const ready = typeof bankReady !== 'function' || bankReady('cp');
  return [...m.tests, ...(m.blocks || [])].filter(t => MASTERY_SET_SUBJS.includes(t.subj) && Number.isFinite(t.t) && masteryTestSetId(t) && (!ready || masterySetById(masteryTestSetId(t)))).slice().sort((a, b) => b.t - a.t); }
// Past quizzes, newest first (TODAY and Progress): the date, the score, how many were answered, and Review.
// subj (the user, 2026-12-16): TODAY lists only that section's quizzes; Progress lists all.
function masteryPastHtml(m, open, subj) {
  if (typeof bankReady === 'function' && bankReady('cp') && masteryBackfill(m)) masterySave(m);
  const rows = masteryPastList(m).filter(t => !subj || t.subj === subj);
  if (!rows.length) return '';
  return '<details class="mastery-past"' + (open ? ' open' : '') + '><summary>Past ' + (subj ? masteryShort(subj) + ' ' : '') + 'quizzes (' + rows.length + ')</summary><ul class="past-list">' + rows.map(t =>
    '<li><span class="past-what">' + esc(t.day) + ' · ' + (t.kind === 'block' ? 'Day ' + /\d+/.exec(t.setId)[0] + ' quiz · <b>' + t.correct + ' of ' + t.total : (t.kind === 'diagnostic' ? 'Diagnostic' : 'Quiz') + ' · <b>' + t.scaled) + '</b> · ' + (Number.isInteger(t.answered) ? 'answered ' + t.answered + ' of ' + t.total : t.correct + ' of ' + t.total + ' right') + '</span> ' +
    '<button class="micro-btn" data-click="masteryReview(' + t.t + ')">Review</button></li>').join('') + '</ul></details>';
}
// Reopens a past quiz in the "Review every question" view: each passage, each question with your answer, the key,
// the explanation and the link to its twin card; "not reached" for questions the clock ended. Filters: all, missed
// only, not reached only.
function masteryReview(tt, filter) {
  if (typeof bankReady === 'function' && !bankReady('cp')) { withBank('cp', () => masteryReview(tt, filter)); return; }
  if (typeof bankReady === 'function' && !bankReady('fl')) { withBank('fl', () => masteryReview(tt, filter)); return; }
  const m = masteryLoad();
  if (masteryBackfill(m)) masterySave(m);
  const saved = masteryLoad(), t = [...saved.tests, ...saved.blocks].find(x => x.t === tt), set = t && masterySetById(masteryTestSetId(t));
  if (!t || !set || !t.answers) { masteryNotice('This quiz can’t be reopened: its answers weren’t saved.'); return; }
  const f = filter === 'missed' || filter === 'notreached' ? filter : 'all';
  const by = new Map(t.answers.map(a => [a.qid, a]));
  let lastP = null, n = 0;
  const items = masterySetItems(set).map((it, i) => {
    const q = it.view.q, a = by.get(String(q.id)), nr = !!a && a.chosen == null && !a.u, missed = !!a && !a.right && !nr && !a.u;
    if ((f === 'missed' && !missed) || (f === 'notreached' && !nr)) return '';
    n++;
    const p = it.passage, head = p && p.id !== lastP ? '<details class="results-card"><summary>Passage: ' + esc(p.title) + '</summary>' + passageCard(p.topic || '', p.title, p.passage, p.figure, p.scheme, p.figures) + '</details>' : '';
    if (p) lastP = p.id;
    return head + reviewItem({ stem: q.q, choices: q.choices, ans: q.ans, chosen: !a || a.u ? undefined : a.chosen, exp: q.exp, tag: 'Q' + (i + 1) + (nr ? ' · not reached' : a && a.late ? ' · answered later' : ''), passageTitle: p && p.title, twin: q.twin, nullLabel: '— Not reached' });
  }).join('');
  const fb = (k, label) => '<button class="micro-btn' + (f === k ? ' on' : '') + '" aria-pressed="' + (f === k) + '" data-click="masteryReview(' + t.t + ',\'' + k + '\')">' + label + '</button>';
  stopPassageTimer();
  show('screen-results', 'score-report');
  $('results-body').innerHTML = '<div class="results-hero"><div class="r-label">' + (t.kind === 'diagnostic' ? 'Diagnostic' : 'Quiz') + ' review · ' + esc(t.day) + ' · ' + esc(set.title || '') + '</div><div class="score-pct">' + (t.kind === 'block' ? t.correct + ' of ' + t.total : t.scaled) + '</div><div class="score-sub">' + masteryAnsweredLine(t) + '</div></div>' +
    '<div class="results-card">' + masteryPacingNote(t) + masteryRestNote(t) + (t.backfilled ? '<p class="muted-note">Rebuilt from your mistake log: questions it couldn’t match show without your answer.</p>' : '') +
    '<div class="section-label">Review every question</div><div class="btn-row review-filters">' + fb('all', 'All') + fb('missed', 'Missed only') + fb('notreached', 'Not reached only') + '</div>' + (masteryRestBtn(t) || masteryRetryBtn(t) ? '<div class="btn-row">' + masteryRestBtn(t) + masteryRetryBtn(t) + '</div>' : '') + '</div>' +
    (n ? items : '<div class="results-card"><p class="muted-note">No questions match this filter.</p></div>') +
    '<div class="btn-row">' + masteryRetryBtn(t) + '<button class="new-quiz-btn" data-click="goHome()">Back to TODAY</button></div>';
  if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0);
}
// ── Final 30 days (the user, 2026-12-31): the last month before the test, hour by hour, on its own page (final30.html) ──
// Each study day: four hours on the topics to build, a break, then four on the topics to keep strong. An hour is notes,
// review cards, then a 10-question quiz on what was just reviewed, with new stories, wording and answers
// (data/january.js). This list is what TODAY shows before that file loads. cats: the AAMC categories its cards come from
// (n of them); pids: CARS picks 2 of these passages. low: cards missed before come first, else cards never seen.
// Every topic of an hour's quiz has a card first: the hour's own cards (data/january-cards.js), then those named in must.
const JANUARY_TEST = '2027-01-29';
const JANUARY = [
  { day: 1, hours: [
    { id: 'jan1_cp1', h: 1, subj: 'cp', low: true, cats: ['5A', '4A'], n: 30, must: ['cpt-pe6-08a', 'cpt-pe3-26a', 'cpt-st-57a', 'cpt-pe1-37a', 'cpt-pe4-42a'], line: 'Acids, bases and buffers. Forces and energy.' },
    { id: 'jan1_cars1', h: 2, subj: 'cars', low: true, pids: ['pe1-cars:P6', 'pe3-cars:P8', 'pe4-cars:P8', 'pe5-cars:P1', 'pe5-cars:P7', 'pe6-cars:P9', 'st-cars:P7', 'st-cars:P9'], n: 12, line: 'Idea passages: what does the author think?' },
    { id: 'jan1_bb1', h: 3, subj: 'bb', low: true, cats: ['2A', '3A', '1C'], n: 30, must: ['bbt-pe1-126a', 'bbt-gap-158', 'bbt-gap-159', 'bbt-gap-160', 'bbt-pe3-161a', 'bbt-pe3-164a', 'bbt-pe1-131a', 'bbt-pe4-168a', 'bbt-pe3-144a', 'bbt-pe1-161a', 'bbt-pe5-142a', 'bbt-pe4-142a'], line: 'Membranes. Nerves and hormones. Inheritance.' },
    { id: 'jan1_ps1', h: 4, subj: 'ps', low: true, cats: ['7C', '8B'], n: 30, must: ['pst-pe3-204a', 'pst-pe4-186a', 'pst-pe1-177a', 'pst-pe4-175a', 'pst-pe5-216a', 'pst-pe4-203a'], line: 'Reinforcement and punishment. Attribution. NOT and EXCEPT.' },
    { id: 'jan1_cp2', h: 6, subj: 'cp', cats: ['5C', '4C'], n: 30, must: ['cpt-pe3-45a', 'cpt-pe5-35a', 'cpt-pe3-46q', 'cpt-pe5-19a', 'cpt-pe5-22a', 'cpt-pe5-38a', 'cpt-pe4-09a', 'cpt-pe1-14a', 'cpt-pe1-52a', 'cpt-pe1-56a'], line: 'Separating molecules. Circuits.' },
    { id: 'jan1_cars2', h: 7, subj: 'cars', pids: ['pe1-cars:P3', 'pe4-cars:P1', 'pe4-cars:P3', 'pe5-cars:P5', 'pe6-cars:P2', 'pe6-cars:P8', 'st-cars:P3', 'st-cars:P6'], n: 12, line: 'Fact passages: find the line fast.' },
    { id: 'jan1_bb2', h: 8, subj: 'bb', cats: ['3B', '1B'], n: 30, must: ['bbt-pe1-124a', 'bbt-pe3-119a', 'bbt-pe4-133a', 'bbt-pe4-131a', 'bbt-pe1-127a', 'bbt-pe6-160a'], line: 'Muscle, heart, kidney, immune system. DNA to protein.' },
    { id: 'jan1_ps2', h: 9, subj: 'ps', cats: ['9B', '10A'], n: 30, must: ['pst-pe6-224a', 'pst-pe4-195a', 'pst-pe3-216a'], line: 'Population. Class and inequality.' }
  ] }
];
const JANUARY_BACK = '<a class="new-quiz-btn secondary" data-study-page="final30" href="final30.html">Back to my 30-day plan</a>';
// The student's saved test date, else the plan's own; left: days until then (0 on test day, below 0 after it).
function januaryTest() {
  const p = store.get(KEYS.plan, null), today = localDay(), day = p && /^\d{4}-\d{2}-\d{2}$/.test(p.date) && p.date >= today ? p.date : JANUARY_TEST;
  return { day, left: Math.round((Date.parse(day) - Date.parse(today)) / 864e5) };
}
const januaryHour = id => { for (const d of JANUARY) { const h = d.hours.find(x => x.id === id); if (h) return { ...h, day: d.day }; } return null; };
const januarySet = id => (typeof JANUARY_SETS !== 'undefined' && JANUARY_SETS.find(s => s.id === id)) || null;
// The latest finished quiz of an hour, and the cards answered so far ({seen, miss, n, day}).
const januaryResult = (id, m = masteryLoad()) => m.blocks.filter(b => b.setId === id).at(-1) || null;
const januaryRow = (id, m = masteryLoad()) => m.hours[id] || { seen: [], miss: [], n: 0 };
// The hour's cards still to do: categories taken in turn, so each gets its share; a passage's cards together.
function januaryCards(id, m = masteryLoad()) {
  const h = januaryHour(id), deck = h && masteryDeck(h.subj, 'flashcards');
  if (!deck) return [];
  const mem = loadMem(), done = new Set(januaryRow(id, m).seen), r = q => mem[q.id] || {};
  const bad = q => (r(q).seen ? (r(q).seen - (r(q).right || 0)) / r(q).seen : 0);
  const order = (a, b) => (h.low ? bad(b) - bad(a) : 0) || (r(a).seen ? 1 : 0) - (r(b).seen ? 1 : 0) || (r(a).last || 0) - (r(b).last || 0) || a.id.localeCompare(b.id);
  if (h.pids) {
    // Whole passages: one already started first, then the one missed most, or not seen.
    const by = h.pids.map(p => deck.filter(q => q.pid === p)).filter(l => l.length), avg = l => l.reduce((s, q) => s + bad(q), 0) / l.length, last = l => Math.max(...l.map(q => r(q).last || 0));
    const begun = l => l.filter(q => done.has(q.id)).length;
    return by.sort((a, b) => (begun(b) ? 1 : 0) - (begun(a) ? 1 : 0) || (h.low ? avg(b) - avg(a) : 0) || last(a) - last(b)).slice(0, 2).flat().filter(q => !done.has(q.id));
  }
  // One card for every topic of the quiz first, then the rest of the hour's cards.
  const own = JANUARY_CARDS.filter(q => q.hour === id), must = [...own, ...h.must.map(x => deck.find(q => q.id === x)).filter(Boolean)].filter(q => !done.has(q.id)), first = new Set(must);
  const by = h.cats.map(c => deck.filter(q => masteryCategory(q) === c && !done.has(q.id) && !first.has(q)).sort(order)), out = must;
  for (let i = 0; out.length < h.n - done.size && by.some(l => l[i]); i++) by.forEach(l => { if (l[i] && out.length < h.n - done.size) out.push(l[i]); });
  return out.sort((a, b) => h.cats.indexOf(masteryCategory(a)) - h.cats.indexOf(masteryCategory(b)) || (a.hour ? 0 : 1) - (b.hour ? 0 : 1) || String(a.pid || '').localeCompare(String(b.pid || '')) || a.id.localeCompare(b.id));
}
// Called for every answer in an hour's cards: only the first answer to a card counts. Kept apart from the section's own
// day, so moving through four sections in a day loses nothing; misses join Fix your misses (masteryGapCards).
function januaryNoteAnswer(m, id, right, day) {
  if (quiz.fixSeen.has(id) || !januaryHour(quiz.hourId)) return;
  quiz.fixSeen.add(id);
  const row = januaryRow(quiz.hourId, m), seen = [...new Set([...row.seen, id])];
  m.hours = { ...m.hours, [quiz.hourId]: { day, seen, n: seen.length, miss: right ? row.miss.filter(x => x !== id) : [...new Set([...row.miss, id])] } };
  if (right) m.fixed = { ...m.fixed, [id]: day }; else delete m.fixed[id];
  masteryNoteReady(m, id, right);
  masterySave(m);
}
// One hour: notes, cards, quiz, in that order. Nothing locks.
function openHour(id) {
  if (!masteryBanksThen(() => openHour(id))) return;
  const h = januaryHour(id), set = januarySet(id);
  if (!set) { masteryNotice('This hour is not available right now.'); return; }
  const m = masteryLoad(), left = januaryCards(id, m).length, done = januaryRow(id, m).n, res = januaryResult(id, m), cars = h.subj === 'cars', n = masterySetItems(set).length;
  stopQuizTimer(); stopPassageTimer();
  show('screen-results', 'final30');
  $('results-body').innerHTML = '<div class="hour-page"><h1 class="home-h1">Hour ' + h.h + ': ' + HOME_SECTIONS[h.subj] + '</h1><p class="home-lead">' + h.line + '</p>' +
    '<h2 class="home-h2">1. Read the notes · 5 min</h2>' + set.notes.map(([t, list], i) => '<details class="home-group"' + (i ? '' : ' open') + '><summary><div class="home-grow"><b>' + esc(t) + '</b></div></summary><ul class="home-list">' + list.map(x => '<li><div class="home-grow">' + esc(x) + '</div></li>').join('') + '</ul></details>').join('') +
    '<h2 class="home-h2">2. Do the cards</h2><ul class="home-list">' + homeRow({ name: 'Review cards', line: done ? (left ? done + ' done, ' + left + ' left.' : '✓ All ' + done + ' done.') : homeCards(left) + (cars ? ' on 2 passages.' : ' on these topics.'), meta: left ? homeMins(left * (cars ? 1.7 : 0.9)) : '', btns: left ? homeBtn(done ? 'Continue' : 'Start', "startHourCards('" + id + "')") : '' }) + '</ul>' +
    '<h2 class="home-h2">3. Take the quiz</h2><ul class="home-list">' + homeRow({ name: n + ' new questions', line: res ? 'Last time: ' + res.correct + ' of ' + res.total + '.' : 'Timed. New stories and new answers.', meta: set.timeMin + ' min', btns: (res ? homeBtn('Review', 'masteryReview(' + res.t + ')') : '') + homeBtn(res ? 'Take it again' : 'Start', "startHourQuiz('" + id + "')") }) + '</ul>' +
    '<div class="btn-row">' + JANUARY_BACK + '</div></div>';
}
function startHourCards(id) {
  if (!masteryBanksThen(() => startHourCards(id))) return;
  const h = januaryHour(id), list = h ? januaryCards(id) : [];
  if (!list.length) { openHour(id); return; }
  beginQuiz(list, 'Hour ' + h.h + ' review: ' + HOME_SECTIONS[h.subj], { adaptive: false, teachNew: true, fixMode: true, mastery: 'block', hourId: id });
  quiz.masteryDay = localDay();
}
function startHourQuiz(id) {
  if (!masteryBanksThen(() => startHourQuiz(id))) return;
  const h = januaryHour(id), set = januarySet(id);
  if (!set) { masteryNotice('This quiz is not available right now.'); return; }
  masteryRunSet(h.subj, 'block', set);
}
// The hour after this one that still needs its quiz, else the first one that does.
function januaryNext(d, m = masteryLoad(), after = 0) { const open = d.hours.filter(h => !januaryResult(h.id, m)); return open.find(h => h.h > after) || open[0] || null; }
function januaryResultHtml(test, m) {
  const h = januaryHour(test.setId), d = JANUARY.find(x => x.day === h.day), next = januaryNext(d, m, h.h);
  const rows = Object.entries(test.cats).sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t).map(([c, v]) => '<tr><td>' + esc(c) + '</td><td>' + esc(AAMC_CAT_LABEL(c)) + '</td><td>' + v.c + '/' + v.t + '</td></tr>').join('');
  return (test.timedOut ? '<div class="times-up" role="alert">⏰ Time’s up</div>' : '') +
    '<div class="results-hero"><div class="r-label">Day ' + h.day + ' · Hour ' + h.h + ' · ' + HOME_SECTIONS[h.subj] + '</div><div class="score-pct">' + test.correct + ' of ' + test.total + '</div><div class="score-sub">' + masteryAnsweredLine(test) + '</div></div>' +
    '<div class="results-card">' + masteryPacingNote(test) + '<p>' + (test.correct === test.total ? 'All right.' : 'Read each miss below. Then retry the ones you missed.') + (h.h === 4 ? ' Now take your 1-hour break.' : '') + '</p>' +
    '<table class="data-table mastery-topics"><thead><tr><th>AAMC</th><th>Topic</th><th>Right</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    '<p class="muted-note">Practice only: it does not change your section scores.</p><div class="btn-row">' + masteryRetryBtn(test) + (next ? '<button class="new-quiz-btn" data-click="openHour(\'' + next.id + '\')">Next: Hour ' + next.h + ', ' + HOME_SECTIONS[next.subj] + '</button>' : '') + JANUARY_BACK + '</div></div>';
}
function setMasteryGoal(v) { const m = masteryLoad(); if (MASTERY.goals.includes(Number(v))) { m.goal = Number(v); masterySave(m); } renderHome(); }
function setMasteryPerDay(v) { const m = masteryLoad(); if (MASTERY.perDay.includes(Number(v))) { m.perDay = Number(v); masterySave(m); } renderHome(); }
function setMasterySubject(v) { const m = masteryLoad(); m.current = MASTERY.order.includes(v) ? v : null; masterySave(m); renderHome(); }

// ── TODAY card ──
function masteryCard() {
  let plan = masteryPlanNow();
  // Fix today's sub-topics as soon as the day's plan is shown.
  if (plan.status === 'study') { const m = masteryLoad(), d = localDay(), before = JSON.stringify(m.days[d] || null); masteryDayRow(m, plan.subj); if (JSON.stringify(m.days[d]) !== before) { masterySave(m); plan = masteryPlanNow(m); } }
  const name = s => esc(masteryName(s));
  // Each chip switches TODAY to that section (the user, 2026-12-10: move on or go back by hand).
  const path = plan.order.map(s => '<button type="button" class="mastery-chip' + (s === plan.subj ? ' on' : plan.passed[s] ? ' done' : '') + '" data-click="setMasterySubject(\'' + s + '\')" aria-pressed="' + (s === plan.subj) + '" title="Study ' + name(s) + ' now">' + (plan.passed[s] ? '✓ ' : '') + name(s) + '</button>').join('<span class="mastery-arrow" aria-hidden="true">→</span>');
  const head = '<div class="today-head"><div><div class="section-label">TODAY › Section mastery</div><div class="today-date">' + (plan.subj ? '<b>' + name(plan.subj) + '</b> · goal ' + plan.goal + ' on ' + MASTERY.passDays + ' days in a row' : 'All sections mastered') + '</div></div></div>' +
    '<div class="mastery-path">' + path + '</div>';
  if (plan.status === 'complete') return head + '<p class="today-alldone">✓ Every section in the path is at goal. Keep your scores up with due reviews and full-length practice.</p>';
  // Results from an earlier diagnostic (no version, or an earlier id): labeled as the earlier version.
  const oldDiag = masteryOldDiag;
  const latest = plan.latest ? '<p class="mastery-latest">Last test: <b>' + plan.latest.scaled + '</b> (' + plan.latest.correct + '/' + plan.latest.total + ')' + (oldDiag(plan.latest) ? ' · <b>earlier version</b> of the diagnostic: retake the new one below for a fresh start' : '') + (plan.previous ? ' · ' + (plan.latest.scaled > plan.previous.scaled ? '<b class="mastery-up">▲ up ' + (plan.latest.scaled - plan.previous.scaled) + '</b>' : plan.latest.scaled < plan.previous.scaled ? '<b class="mastery-down">▼ down ' + (plan.previous.scaled - plan.latest.scaled) + '</b>' : 'no change') : '') + ' · days at goal in a row: ' + plan.streak + '/' + MASTERY.passDays + '</p>' : '';
  const weak = plan.weak.length ? '<p class="muted-note">Weak content categories: ' + plan.weak.slice(0, 4).map(w => esc(w.code) + ' ' + esc(AAMC_CAT_LABEL(w.code)) + ' (' + w.pct + '%)').join(' · ') + '</p>' : '';
  const btn = (label, fn, primary = true) => '<button class="' + (primary ? 'new-quiz-btn' : 'micro-btn') + ' today-start" data-click="' + fn + '">' + label + '</button>';
  const mins = n => '<span class="today-min">~' + n + ' min</span>';
  // Short steps (the user, 2026-11-29: friendlier, less text): one plain line shows; the full explanation folds away.
  const why = t => '<details class="today-why"><summary>How this step works</summary>' + t + '</details>';
  const secQ = (masteryDiagSet(plan.subj) && masterySetItems(masteryDiagSet(plan.subj)).length) || (plan.subj === 'cars' ? 53 : MASTERY.diagSize);
  // Beyond the set (the user, 2026-11-30: "count actual new cards, not repeated answers"): the different cards done today
  // past the set, each once; answering a card again adds nothing.
  const beyond = s => { const n = s.id === 'flashcards' || s.id === 'guided' ? masteryTodayN(plan.subj, s.id) : null; return n == null ? s.extra : Math.max(0, n - s.progress); };
  const more = (fn, s) => { const x = beyond(s); return (x ? '<p class="muted-note">+' + x + ' more done today, beyond the set.</p>' : '') + btn('Another set (' + s.count + ')', fn, false); };
  // Blueprint days: each step's per-category targets as compact chips (✓ when met; weak categories marked "weak",
  // their counts still the AAMC weight), and any category whose pool was too small, with where its shortfall went.
  const bp = plan.split !== 'topics';
  const chip = (code, text, on, title, weak) => '<span class="mastery-chip' + (on ? ' done' : '') + '" title="' + esc(title) + '">' + (on ? '✓ ' : '') + esc(code) + ' ' + text + (weak ? ' <b>weak</b>' : '') + '</span>';
  // "weak" marks every category listed under "Weak content categories" (up to four), not only the two the split uses.
  const weakShown = new Set(plan.weak.slice(0, 4).map(w => w.code));
  const rank = masteryCatRank(plan), byRank = ts => [...ts].sort((a, b) => (a.code in rank ? rank[a.code] : 99) - (b.code in rank ? rank[b.code] : 99));
  const chips = ts => '<div class="mastery-path mastery-mix">' + byRank(ts).filter(t => t.need > 0 || t.raw > 0).map(t => chip(t.code, t.progress + '/' + t.need, t.progress >= t.need, AAMC_CAT_LABEL(t.code), t.weak || weakShown.has(t.code))).join('') + '</div>';
  const shortNote = (ts, unit) => { const sh = ts.filter(t => t.short); return sh.length ? '<p class="muted-note">Shortfall: ' + sh.map(t => esc(t.code) + ' has too few ' + unit + ', so ' + t.short + (t.to.length ? ' moved to ' + t.to.map(esc).join(', ') : ' could not be placed')).join('; ') + '.</p>' : ''; };
  const bpNote = 'In deck order, card 1 to the last. A missed card comes right back, then once more 4 cards later. At the end of a session, retry the ones you missed.';
  // cp: the section uses Practice Test flashcards (C/P, B/B); only C/P has guided Practice Exam cards and its own quiz sets so far.
  const cp = MASTERY_TEST_CARDS.includes(plan.subj), cpOnly = plan.subj === 'cp', fromPE = plan.subj === 'bb' ? 'the B/B questions of AAMC Practice Exams 1, 3, 4, 5, 6 and the Sample Test' : plan.subj === 'ps' ? 'the P/S questions of AAMC Practice Exams 1, 3, 4, 5, 6 and the Sample Test' : plan.subj === 'cars' ? 'the CARS questions of AAMC Practice Exams 1, 3, 4, 5, 6 and the Sample Test' : 'the C/P questions of AAMC Practice Exams 1, 3, 4, 5 and 6';
  const targets = (ts, unit) => chips(ts) + shortNote(ts, unit);
  const topicList = ts => '<ul class="mastery-subtopics">' + ts.map(t => '<li' + (t.progress >= t.need ? ' class="done"' : '') + '>' + (t.progress >= t.need ? '✓ ' : '') + esc(t.code) + ' ' + esc(AAMC_CAT_LABEL(t.code)) + ' <span class="today-count">' + t.progress + ' / ' + t.need + '</span></li>').join('') + '</ul>';
  // Close your gaps first (the user, 2026-12-07; it replaces Review your misses): every card missed or marked on a
  // quiz, not fixed since, weakest topic first. Hidden when none.
  const rv = plan.status === 'study' && typeof CPTQ !== 'undefined' && CPTQ.length ? masteryGapCards(plan.subj).length + masteryQuizMissCards(masteryLoad(), { subj: plan.subj }).length : 0, rvN = Math.min(rv, MASTERY.reviewPerRun);
  const reviewStep = rv ? '<li class="today-step today-review"><span class="today-num" aria-hidden="true">↻</span><div class="today-body"><div class="today-title"><b>Close your gaps</b> <span class="today-count">' + rv + ' left</span>' + mins(Math.ceil(rvN * 0.6)) + '</div><div class="today-detail">Cards you missed, or marked ⚑ on a quiz. Weakest topic first. Get one right first try and it leaves.</div>' + btn('Start (' + rvN + ')', 'startGapCards()') + '</div></li>' : '';
  // Week-old cards (2026-12-07): right answers from a week ago, once more. Hidden when none.
  const wo = plan.status === 'study' && typeof CPTQ !== 'undefined' && CPTQ.length ? masteryWeekCards(plan.subj).length : 0, woN = Math.min(wo, MASTERY.reviewPerRun);
  const weekStep = wo ? '<li class="today-step today-review"><span class="today-num" aria-hidden="true">↻</span><div class="today-body"><div class="today-title"><b>Week-old cards</b> <span class="today-count">' + wo + ' left</span>' + mins(Math.ceil(woN * 0.6)) + '</div><div class="today-detail">Cards you got right a week ago, once more. Seeing them again after a gap makes them stick.</div>' + btn('Start (' + woN + ')', 'startWeekReview()') + '</div></li>' : '';
  let body = '';
  if (plan.status === 'diagnostic') {
    body = '<ol class="today-steps"><li class="today-step"><span class="today-num">1</span><div class="today-body"><div class="today-title"><b>' + name(plan.subj) + ' diagnostic</b>' + mins(plan.subj === 'cars' ? 90 : Math.round(MASTERY.diagSize * MASTERY.secondsPerItem / 60)) + '</div><div class="today-detail">One full timed section (' + secQ + ' questions). It finds your weak areas; study starts right after.' + why('First day on this section: just the diagnostic, a full AAMC section in the exam’s format. ' + (plan.subj === 'cars' ? '53 timed questions (9 passages, no single questions)' : MASTERY.diagSize + ' timed questions (10 passages plus single questions)') + ' across all of the section’s subjects and content categories, at exam pace, so every weak and strong area shows up. It scores you on 118–132 and shows your weak content categories; then today’s study starts right away.') + '</div>' + btn('Start diagnostic', "startMasteryTest('diagnostic')") + '</div></li></ol>';
  } else {
    let n = 0;
    // The 3 daily steps are numbered 1–3; the one-time diagnostic and the after-quiz follow-up are not.
    body = '<ol class="today-steps">' + reviewStep + weekStep + plan.steps.map(s => {
      // Once taken, the diagnostic leaves the list (the user, 2026-12-06); its retake is in Path settings.
      if (s.id === 'diagnostic' && !s.old) return '';
      const num = ['rules', 'flashcards', 'guided', 'test'].includes(s.id) ? String(++n) : '•';
      let title = '', detail = '', button = '', count = '', time = '';
      if (s.id === 'diagnostic') { title = 'Diagnostic'; count = '<b>' + s.result.scaled + '</b> (' + s.result.correct + '/' + s.result.total + ') · ' + shortDay(s.result.day); detail = (s.old ? '<b>Earlier version</b> of the diagnostic. Retake the new ' + secQ + '-question diagnostic for a fresh start. ' : 'Done. ') + 'Retaking it runs the full section again; your newest result sets the weak topics.'; button = btn('Retake diagnostic', "startMasteryTest('diagnostic')", s.old); }
      if (s.id === 'rules') { title = 'Rules warm-up'; count = s.progress + ' / ' + s.count; detail = 'Read the rules sheet, then ' + s.count + ' quick rule cards.' + why('Before the flashcards: read the rules sheet (the 6 checks to rule out 3, the 6 shortcut moves and the C/P rules by topic), then ' + s.count + ' rule cards: short problems where one rule gives the answer and the 3 wrong choices are the traps it kills. A missed rule card comes back first next time. Then go on to the flashcards (you can start them any time). Do as many sets as you like.') +
          '<details class="elim-today rules-sheet"' + (s.done ? '' : ' open') + '><summary><b>📋 Rules sheet</b></summary>' + (typeof CP_RULES !== 'undefined' ? masteryRulesSheetHtml() : (masteryRulesLoad(), '<p class="muted-note">Loading the rules sheet…</p>')) + '</details>';
        time = s.done ? '' : mins(Math.ceil((s.count - s.progress) * 0.5) + 2); button = s.done ? more('startMasteryRules(true)', s) : btn(s.progress ? 'Continue' : 'Start', 'startMasteryRules()'); }
      if (s.id === 'flashcards') { title = 'Flashcards'; count = s.progress + ' / ' + s.count; detail = cp ? (plan.subj === 'cars' ? 'Whole passages, each with all its questions. Weakest skills first.' : s.count + ' cards, weakest topics first. Tap 💡 for the method.') + why('<b>' + s.count + ' flashcards built from ' + fromPE + '.</b> Each card teaches the method behind those questions, with “💡 Help me / Show me how”. ' + bpNote) + (bp ? targets(s.topics, 'cards') : topicList(byRank(s.topics))) : bp ? 'AAMC QBank cards only, in the AAMC mix of disciplines across the day. ' + bpNote + targets(s.topics, 'cards') : 'AAMC QBank cards only, weakest topics first, spread over today’s content categories.' + topicList(s.topics); time = s.done ? '' : mins(Math.ceil((s.count - s.progress) * 0.6)); button = s.done ? more('startMasteryFlashcards(true)', s) : btn(s.progress ? 'Continue' : 'Start', 'startMasteryFlashcards()'); }
      if (s.id === 'guided') { title = 'Guided Practice Exam cards with walkthroughs'; count = s.progress + ' / ' + s.count + ' cards · ' + s.lessons + ' / ' + s.lessonCount + ' lessons'; detail = 'Exam questions with a step-by-step lesson each. Your misses come first.' + why((cpOnly ? s.count + ' Practice Exam cards: ' + fromPE + ', as the test asks them: the twins of your last quiz’s misses first, then core methods (asked on 3+ exams) in your weak categories; rare ones only once. ' : '') + 'Each card opens its step-by-step lesson: step through it, answer, then watch the walkthrough. ' + (bp ? bpNote : '')) + (bp ? targets(s.topics, 'cards') : 'Weakest topics first. Each card opens its step-by-step lesson: step through it, answer, then watch the walkthrough.' + topicList(byRank(s.topics))); time = s.done ? '' : mins(Math.ceil((s.count - s.progress) * 1.2 + (s.lessonCount - s.lessons) * 2)); button = s.done ? more('startMasteryGuided(true)', s) : s.count && s.progress >= s.count ? btn('Continue', 'startMasteryGuided()') + more('startMasteryGuided(true)', s) : btn(s.progress || s.lessons ? 'Continue' : 'Start', 'startMasteryGuided()'); }
      if (s.id === 'followup') {
        const ws = s.weak.map(c => esc(c) + ' ' + esc(AAMC_CAT_LABEL(c))).join(' · ');
        if (s.atGoal) { title = 'Done for today'; detail = 'You reached ' + plan.goal + ' on today’s quiz. Anything more is optional.' + (ws ? ' Weakest on the quiz: ' + ws + '.' : ''); button = ws ? btn('Optional: flashcards on the weak spots', 'startMasteryFollowup(\'flashcards\')', false) + ' ' + btn('Optional: guided cards on the weak spots', 'startMasteryFollowup(\'guided\')', false) : ''; }
        else { title = 'Work on what you missed'; count = s.practiced ? s.practiced + ' done' : ''; detail = 'Today’s quiz was below ' + plan.goal + '. Review the missed questions on the quiz results, then practice the weakest topics' + (ws ? ': ' + ws : '') + ' with flashcards and guided cards (the quiz’s missed and due cards first).'; button = btn('Flashcards on these topics', 'startMasteryFollowup(\'flashcards\')') + ' ' + btn('Guided cards on these topics', 'startMasteryFollowup(\'guided\')', false); }
      }
      if (s.id === 'test') { title = plan.subj === 'cars' ? 'Daily quiz' : '30-question quiz'; detail = s.done ? 'Today: <b>' + s.result.scaled + '</b> (' + s.result.correct + '/' + s.result.total + '). Tomorrow’s weak topics are updated.' : '<b>Half a section, timed like the real test.</b>' + why(plan.subj === 'cars' ? 'Four or five CARS passages (about 25–30 questions), timed at the exam’s pace, to see your progress toward ' + plan.goal + '. It ends on its own when time runs out, like the real test.' : MASTERY.testSize + ' exam-style questions (passages and single questions' + (cpOnly ? ', original, written to the AAMC C/P blueprint' : '') + ') at exam pace, to see your progress toward ' + plan.goal + '. <b>Timed: ' + MASTERY.testSize + ' questions · ' + masteryQuizMinutes() + ' min · it ends on its own when time runs out, like the real test.</b>');
        // The quiz's fixed AAMC mix by category; once taken, right / asked in each.
        // CARS quizzes are whole passages (22–31 questions), so the 30-question mix is not shown before one is taken.
        if (s.mix && !(plan.subj === 'cars' && !s.done)) { const r = s.done && s.result.cats ? s.result.cats : null; detail += (r ? ' Right by content category:' : ' The AAMC mix by content category:') + '<div class="mastery-path mastery-mix">' + Object.entries(s.mix.cats).map(([c, n]) => chip(c, r ? (r[c] ? r[c].c + '/' + r[c].t + ' right' : '–') : '× ' + n, false, AAMC_CAT_LABEL(c), false)).join('') + '</div>'; } const nextSet = plan.subj === 'cars' ? masteryNextSet(masteryLoad(), 'cars') : null; time = s.done ? '' : mins(nextSet && nextSet.timeMin ? nextSet.timeMin : Math.round(MASTERY.testSize * MASTERY.secondsPerItem / 60)); button = btn(s.done ? 'Take another quiz' : 'Start quiz', "startMasteryTest('daily')");
        // Review before the quiz (2026-12-08): required; the count shows once the card banks are loaded.
        if (masteryPoolSets(plan.subj).length || !bankReady('cp')) {
          const preN = bankReady('cp') && bankReady('fl') && bankReady('cpt') ? masteryPreQuizLeft(plan.subj).length : null;
          if (preN !== 0) { detail = '<b>Review first:</b> your quiz misses, word for word, then the cards that teach this quiz, then the high-yield warm-up. The quiz opens after.<br>' + detail; button = btn('Review first' + (preN ? ' (' + preN + ')' : ''), 'startPreQuiz()'); }
        } }
      // The whole deck: how many cards, how many studied, how many left (the user, 2026-11-29).
      if (s.id === 'flashcards') detail += masteryDeckHtml(plan.subj, 'flashcards', 'flashcards');
      if (s.id === 'guided') detail += masteryDeckHtml(plan.subj, 'guided', 'Practice Exam cards');
      return '<li class="today-step' + (s.done ? ' done' : '') + '"><span class="today-num" aria-hidden="true">' + (s.done ? '✓' : num) + '</span><div class="today-body"><div class="today-title"><b>' + title + '</b>' + (count ? ' <span class="today-count">' + count + '</span>' : '') + time + '</div><div class="today-detail">' + detail + '</div>' + button + '</div></li>';
    }).join('') + '</ol>';
  }
  const mastered = plan.masteredToday ? '<p class="today-alldone">✓ ' + name(plan.subj) + ' reached goal on ' + MASTERY.passDays + ' days in a row. The next section starts tomorrow, or tap any section above.</p>' : '';
  const controls = '<details class="mastery-settings"><summary>Path settings</summary><label>Goal <select data-change="setMasteryGoal(this.value)">' + MASTERY.goals.map(g => '<option value="' + g + '"' + (g === plan.goal ? ' selected' : '') + '>' + g + '</option>').join('') + '</select></label> <label>Cards a day <select data-change="setMasteryPerDay(this.value)">' + MASTERY.perDay.map(n => '<option value="' + n + '"' + (n === plan.perDay ? ' selected' : '') + '>' + n + ' + ' + n + '</option>').join('') + '</select></label> <label>Study this section now <select data-change="setMasterySubject(this.value)"><option value="">Next in path</option>' + MASTERY.order.map(s => '<option value="' + s + '"' + (s === plan.subj && masteryLoad().current === s ? ' selected' : '') + '>' + name(s) + '</option>').join('') + '</select></label>' + (plan.status === 'study' ? ' ' + btn('Retake diagnostic', "startMasteryTest('diagnostic')", false) : '') + '</details>';
  // Untimed full C/P sections (59 questions, no timer), for working every question through.
  const sj = plan.subj, sa = sj === 'cp' ? '' : ",false,'" + sj + "'";
  const sections = MASTERY_SET_SUBJS.includes(sj) && plan.status === 'study' && masteryPoolSets(sj).length !== 0 || (MASTERY_SET_SUBJS.includes(sj) && plan.status === 'study' && !bankReady('cp')) ? '<div class="today-sections"><b>Untimed practice sections</b> <span class="muted-note">' + secQ + ' questions each, in the exam’s layout, no timer; not counted toward the goal.</span><div>' + [1, 2, 3].map(k => { const s = masterySavedSection(k, sj), rs = sj === 'cp' ? '' : ",'" + sj + "'"; return s ? btn('Resume Section ' + k + ' at Q' + (Math.min(s.idx, secQ - 1) + 1), 'startCpSection(' + k + sa + ')', false) + ' ' + btn('Restart Section ' + k, 'startCpSection(' + k + ',true' + rs + ')', false) : btn('Section ' + k, 'startCpSection(' + k + sa + ')', false); }).join(' ') + '</div>' + masterySectionRulesBlock(sj) + (typeof tellMovesHtml === 'function' ? '<details class="elim-today rules-sheet"><summary><b>🔍 Spot the tell</b> · the moves and the ⏱ Tell drills</summary>' + tellMovesHtml() + '</details>' : '') + '</div>' : ['bb', 'ps'].includes(sj) && plan.status === 'study' && typeof tellMovesHtml === 'function' ? '<div class="today-sections"><details class="elim-today rules-sheet"><summary><b>🔍 Spot the tell</b> · the moves and the ⏱ Tell drill</summary>' + tellMovesHtml() + '</details></div>' : '';
  // One tap for every card of this section missed this week (2026-11-29; one section only since 2026-12-16), and the full-length exams.
  const wk = typeof CPTQ !== 'undefined' && CPTQ.length ? masteryWeekMissCards(masteryLoad(), Date.now(), plan.subj).length + masteryQuizMissCards(masteryLoad(), { subj: plan.subj, from: localDay(new Date(Date.now() - 6 * 86400000)) }).length : null;
  const todayLinks = plan.status === 'study' ? '<div class="today-extras">' + (wk !== 0 ? btn('🔁 This week’s ' + masteryShort(plan.subj) + ' misses' + (wk ? ' (' + wk + ')' : ''), 'startWeekMisses()', false) + ' ' : '') + (typeof FULL_EXAMS !== 'undefined' && FULL_EXAMS.length ? '<a class="micro-btn today-start" href="exams.html">📝 Full-length exams (' + FULL_EXAMS.length + ')</a>' : '') + ' ' + btn('⚑ Flagged cards' + (typeof flaggedIds === 'function' && Object.keys(flaggedIds()).length ? ' (' + Object.keys(flaggedIds()).length + ')' : ''), 'showFlags()', false) + '<p class="muted-note">Misses: every ' + masteryShort(plan.subj) + ' flashcard you missed in the last 7 days and have not fixed yet. Full-length: all four sections, timed, with the real breaks.</p></div>' : '';
  // High-yield warm-up at the top of TODAY (the user, 2026-12-08: "move it to the top").
  const warmTop = plan.status === 'study' ? '<div class="today-extras today-warmup">' + btn('🔥 ' + masteryShort(plan.subj) + ' high-yield warm-up (' + (plan.subj === 'cars' ? MASTERY_CARS_WARMUP_N : MASTERY_WARMUP_N) + ')', 'startWarmup()') + '<p class="muted-note">' + (plan.subj === 'cars' ? 'The most-tested CARS question types, one card each.' : 'Every ' + masteryShort(plan.subj) + ' topic, mostly the most-tested ones.') + ' Take it before a quiz or a full-length test.</p>' + masteryFocusBtns(plan.subj) + masteryExtraBtns(plan.subj) + '</div>' : '';
  return head + (typeof homePretestHtml === 'function' ? homePretestHtml(plan.subj) : '') + warmTop + latest + weak + mastered + body + todayLinks + (plan.status === 'study' ? unseenLine(plan) : '') + sections + masteryPastHtml(masteryLoad(), false, plan.subj) + controls;
}
