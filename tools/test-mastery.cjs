// Section Mastery path rules (one MCAT section at a time, C/P first): diagnostic first (and nothing else that day), then daily misses → 50 flashcards →
// 50 Practice Exam cards with lessons, split 100% over the 10 C/P content categories by the AAMC blueprint (weak categories change which cards, never how many) → end-of-day test; another set when done early; goal (128 or 129) on 2 separate days in a row moves to the next
// subject, which starts with its own diagnostic. Test results, misses and weak topics carry into the next day.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const root = __dirname + '/..';
const src = fs.readFileSync(root + '/js/mastery.js', 'utf8');
const ctx = vm.createContext({ Object, Array, Map, Set, Math, Number, JSON, String });
vm.runInContext(src.slice(0, src.indexOf('// ── Browser side')), ctx);
const plan = (m, day, sizes = {}) => JSON.parse(JSON.stringify(vm.runInContext('masteryPlan(m, d, z)', Object.assign(ctx, { m, d: day, z: sizes }))));
const apply = (m, t) => JSON.parse(JSON.stringify(vm.runInContext('masteryApplyTest(m, t)', Object.assign(ctx, { m, t }))));
const test = (subj, day, kind, scaled, extra = {}) => ({ subj, day, t: 0, kind, correct: 30, total: 45, pct: 70, scaled, cats: { '5A': { c: 2, t: 9 }, '5E': { c: 8, t: 9 }, '4E': { c: 5, t: 9 }, passage: { c: 8, t: 12 } }, missIds: ['q1', 'q2'], ...extra });
const ids = p => p.steps.map(s => s.id);
// The AAMC split re-derived here from the weights: largest remainder, a tie to the higher weight.
const CPW = Object.entries(JSON.parse(vm.runInContext('JSON.stringify(MASTERY.blueprint.cp.cats)', ctx))).sort((a, b) => b[1] - a[1]);
const lr = (n, w = CPW) => { const tot = w.reduce((t, [, x]) => t + x, 0), out = w.map(([, x]) => Math.floor(n * x / tot)), rem = w.map(([, x], i) => n * x - out[i] * tot);
  w.map((_, i) => i).sort((i, j) => rem[j] - rem[i] || w[j][1] - w[i][1] || i - j).slice(0, n - out.reduce((a, b) => a + b, 0)).forEach(i => out[i]++);
  return Object.fromEntries(w.map(([c], i) => [c, out[i]])); };

// Day 1: diagnostic only, on the first subject (General Chemistry).
let m = {};
let p = plan(m, '2026-11-15');
assert.equal(p.subj, 'cp'); assert.equal(p.status, 'diagnostic'); assert.deepEqual(ids(p), ['diagnostic']); assert.equal(p.goal, 128);
// After the diagnostic, study starts the same day: 1 diagnostic (done, with a retake), 2 flashcards, 3 guided
// Practice Exam cards, 4 the 30-question quiz. Weak topics come from it (below 84%), weakest first.
m = apply(m, test('cp', '2026-11-15', 'diagnostic', 122));
p = plan(m, '2026-11-15');
assert.equal(p.status, 'study'); assert.deepEqual(ids(p), ['diagnostic', 'rules', 'flashcards', 'guided', 'test']);
assert(p.steps[0].done && p.steps[0].old, 'a diagnostic saved without a version is the old one');
assert.deepEqual(p.weak.map(w => w.code), ['5A', '4E'], 'weak topics below 84%, weakest first; passage tally excluded');
// Day 2: the same steps, over all 10 C/P categories exactly by the AAMC blueprint (50: 5D 12, 5E 8, 4E 7, 5A 5,
// 4D 4, 4C 4, 4B 3, 5B 3, 4A 2, 5C 2). The 2 weakest (5A 22%, 4E 56%) are marked weak; their counts don't change.
p = plan(m, '2026-11-16');
assert.deepEqual(ids(p), ['diagnostic', 'rules', 'flashcards', 'guided', 'test']);
assert.equal(p.split, 'exact'); assert.deepEqual(p.weakT, ['5A', '4E']);
assert.deepEqual(p.topics, ['5D', '5E', '4E', '5A', '4D', '4C', '4B', '5B', '4A', '5C'], 'all 10 by AAMC weight, heaviest first');
const needs = s => Object.fromEntries(s.topics.map(t => [t.code, t.need]));
assert.deepEqual(lr(50), { '5D': 12, '5E': 8, '4E': 7, '5A': 5, '4D': 4, '4C': 4, '4B': 3, '5B': 3, '4A': 2, '5C': 2 }, 'the 50 split derived from the weights');
assert.deepEqual(needs(p.steps.find(s => s.id === 'flashcards')), lr(50)); assert.equal(p.steps.find(s => s.id === 'flashcards').count, 50);
assert.deepEqual(p.steps.find(s => s.id === 'flashcards').topics.filter(t => t.weak).map(t => t.code + '+' + t.extra), ['4E+0', '5A+0'], 'weak: marked, 0 extra');
assert(p.steps.find(s => s.id === 'flashcards').topics.every(t => t.extra === 0 && t.need === t.base), '0 extra on every category');
// C/P guided cards: up to MASTERY.guidedPerDay (20) a day, split by the same weights.
assert.equal(p.steps.find(s => s.id === 'guided').count, 20); assert.equal(p.steps.find(s => s.id === 'guided').lessonCount, 20); assert.deepEqual(needs(p.steps.find(s => s.id === 'guided')), lr(20));
// A smaller daily size (30 or 20) splits the same way; anything else falls back to 50.
for (const n of [30, 20]) { const t = plan({ ...m, perDay: n }, '2026-11-16').steps.find(s => s.id === 'flashcards');
  assert.equal(t.count, n); assert.deepEqual(needs(t), lr(n), n + ' by weight'); }
assert.equal(plan({ ...m, perDay: 7 }, '2026-11-16').steps.find(s => s.id === 'flashcards').count, 50);
// A subject with few Practice Exam cards caps that step at what it has.
assert.equal(plan(m, '2026-11-16', { guided: 5 }).steps.find(s => s.id === 'guided').count, 5);
assert.equal(plan(m, '2026-11-16', { guided: 12 }).steps.find(s => s.id === 'guided').topics.reduce((n, t) => n + t.need, 0), 12);
// A day row saved before the exact split (5 sub-topics and no split marker) plans the exact split today, not
// tomorrow: the answers it already counted (flashT, guidedT, by category) carry over, a category already past its
// new count is simply done (never negative), and the removed passage step's fields are ignored.
const all10 = { '5A': 10, '4E': 10, '4B': 10, '4C': 10, '4D': 10 };
m.days['2026-11-16'] = { subj: 'cp', topics: ['5A', '4E', '4B', '4C', '4D'], flashT: { ...all10 }, guidedT: { ...all10, '4D': 9 }, lessonsN: 50, reviewed: ['q1', 'q2'], misses: ['g7'],
  prac: 12, pracT: { '5D': 12 }, pracD: { physics: 3 }, pracS: { 'SIRS 1': 2 }, pracX: { D: 1 }, pracUsed: ['p_cpx1_1'] };
p = plan(m, '2026-11-16', { guided: 354, passages: 144 });
assert.equal(p.split, 'exact'); assert.deepEqual(p.topics, ['5D', '5E', '4E', '5A', '4D', '4C', '4B', '5B', '4A', '5C']);
assert.deepEqual(ids(p), ['diagnostic', 'rules', 'flashcards', 'guided', 'test'], 'exactly 3 daily steps; no passage step whatever the pool');
{ const fl = p.steps.find(s => s.id === 'flashcards'), gd = p.steps.find(s => s.id === 'guided');
  assert.deepEqual(needs(fl), lr(50)); assert.deepEqual(needs(gd), lr(20));
  const prog = st => Object.fromEntries(st.topics.map(t => [t.code, t.progress]));
  assert.deepEqual(prog(fl), { '5D': 0, '5E': 0, '4E': 7, '5A': 5, '4D': 4, '4C': 4, '4B': 3, '5B': 0, '4A': 0, '5C': 0 }, 'counted answers carry over, capped at the new count');
  assert.equal(fl.progress, 23); assert.equal(fl.extra, 27, 'answers past a category\'s new count show as extra'); assert(!fl.done && !gd.done); }
m.days['2026-11-16'].flashT = { ...lr(50) }; m.days['2026-11-16'].guidedT = { ...lr(20), '4D': lr(20)['4D'] - 1 };
p = plan(m, '2026-11-16');
assert(p.steps.find(s => s.id === 'flashcards').done && !p.steps.find(s => s.id === 'guided').done, 'one Practice Exam card short in 4D');
m.days['2026-11-16'].guidedT['4C'] = 20;
p = plan(m, '2026-11-16');
assert(!p.steps.find(s => s.id === 'guided').done, 'extra cards in one category do not count for another');
assert.equal(p.steps.find(s => s.id === 'guided').extra, 20 - lr(20)['4C'], 'cards beyond the set show as extra');
m.days['2026-11-16'].guidedT['4D'] = lr(20)['4D'];
p = plan(m, '2026-11-16');
assert(p.steps.find(s => s.id === 'guided').done && !p.steps.find(s => s.id === 'test').done);
m.days['2026-11-16'].lessonsN = 19;
assert(!plan(m, '2026-11-16').steps.find(s => s.id === 'guided').done, 'every card needs its lesson');
m.days['2026-11-16'].lessonsN = 20;
// A row saved with split 'blueprint' (+20% on its two weak categories) is exact today too; its weak marks stay.
{ const mb = { ...m, days: { '2026-11-16': { subj: 'cp', topics: ['4B', '5C', '5D'], split: 'blueprint', weakT: ['4B', '5C'], flashT: { '4B': 8 } } } };
  const pb = plan(mb, '2026-11-16'), fl = pb.steps.find(s => s.id === 'flashcards');
  assert.equal(pb.split, 'exact'); assert.deepEqual(pb.weakT, ['4B', '5C'], 'saved weak marks kept');
  assert.deepEqual(needs(fl), lr(50), 'no weak bonus'); assert.equal(fl.topics.find(t => t.code === '4B').progress, 3, '4B: 8 counted, done at 3');
  assert.deepEqual(fl.topics.filter(t => t.weak).map(t => t.code), ['4B', '5C']); }
// Quiz at goal: the follow-up says done for the day; one day isn't enough to move on.
m = apply(m, test('cp', '2026-11-16', 'daily', 128, { missIds: ['q9'] }));
p = plan(m, '2026-11-16');
assert(p.steps.find(s => s.id === 'test').done);
assert.deepEqual(ids(p), ['diagnostic', 'rules', 'flashcards', 'guided', 'test', 'followup']);
assert(p.steps.at(-1).atGoal && p.steps.at(-1).done, 'at goal: done for the day');
assert.deepEqual(p.steps.at(-1).weak, ['5A', '4E'], 'still lists the quiz\'s weak topics for optional practice');
{ const below = plan(apply(m, test('cp', '2026-11-16', 'daily', 124)), '2026-11-16').steps.at(-1);
  assert(!below.atGoal && !below.done, 'below goal: work on what you missed'); } assert.equal(p.streak, 1); assert.equal(p.subj, 'cp'); assert(!m.passed.cp);
assert.equal(p.latest.scaled, 128); assert.equal(p.previous.scaled, 122, 'compared with the last test');
// Day 3: the exact split; the weak categories stay.
p = plan(m, '2026-11-17');
assert.equal(p.split, 'exact'); assert.deepEqual(p.weakT, ['5A', '4E']); assert.equal(p.topics.length, 10);
assert.deepEqual(needs(p.steps.find(s => s.id === 'flashcards')), lr(50), 'weak categories: still the AAMC counts');
{ const none = plan({ ...m, tests: m.tests.map(t => ({ ...t, cats: {} })) }, '2026-11-17');
  assert.deepEqual(none.weakT, [], 'no weak categories'); assert.deepEqual(needs(none.steps.find(s => s.id === 'flashcards')), lr(50), 'no weak categories: the same 50 by weight'); }
// Sections without a blueprint keep 5 categories a day; B/B and P/S now have one (the AAMC questions, counted).
{ const mb = apply({ current: 'bb' }, test('bb', '2026-11-15', 'diagnostic', 122, { cats: { '1A': { c: 2, t: 9 } } }));
  mb.days['2026-11-16'] = { subj: 'bb', topics: ['1A', '1B', '1C', '1D', '2A'] };
  const pb = plan(mb, '2026-11-17', { guided: 0 });
  // B/B now has its own blueprint (2026-11-29: the 354 AAMC B/B questions), so it splits every category by weight like C/P.
  assert.equal(pb.split, 'exact'); assert.equal(pb.topics.length, 9); assert.equal(pb.steps.find(s => s.id === 'flashcards').topics.reduce((a, t) => a + t.need, 0), 50); }
// A day below goal resets the streak.
m = apply(m, test('cp', '2026-11-17', 'daily', 126));
assert.equal(plan(m, '2026-11-17').streak, 0);
// Two separate days in a row at goal: mastered; the next subject starts the next day with a diagnostic.
m = apply(m, test('cp', '2026-11-18', 'daily', 129));
assert(!m.passed.cp);
m = apply(m, test('cp', '2026-11-18', 'daily', 130));
assert(!m.passed.cp, 'two tests on the same day count as one day');
m = apply(m, test('cp', '2026-11-19', 'daily', 128));
assert.equal(m.passed.cp, '2026-11-19');
p = plan(m, '2026-11-19');
assert.equal(p.subj, 'cp'); assert.equal(p.masteredToday, true, 'today still shows the subject just mastered');
p = plan(m, '2026-11-20');
assert.equal(p.subj, 'bb'); assert.equal(p.status, 'diagnostic');
// Goal 129: 128 no longer counts.
let g = apply({ goal: 129 }, test('ps', '2026-12-01', 'diagnostic', 128));
g = apply(g, test('ps', '2026-12-02', 'daily', 128));
assert.equal(plan(g, '2026-12-03').streak, 0); assert.equal(plan(g, '2026-12-03').goal, 129);
// Picking a subject studies it now, out of order.
p = plan({ current: 'ps' }, '2026-11-20');
assert.equal(p.subj, 'ps'); assert.equal(p.status, 'diagnostic');
// A mastered section can be picked again (the user, 2026-12-10): its plan, quiz and sections come back.
p = plan({ ...m, current: 'cp' }, '2026-11-20');
assert.equal(p.subj, 'cp'); assert.equal(p.status, 'study'); assert(p.steps.some(s => s.id === 'test'));
// Bad or synced-garbage data never crashes the plan.
assert.equal(plan({ tests: [null, { subj: 'x' }], days: [], passed: 5, goal: 7 }, '2026-11-20').subj, 'cp');
// All subjects mastered.
const all = Object.fromEntries(vm.runInContext('MASTERY.order', ctx).map(s => [s, '2026-01-01']));
assert.equal(plan({ passed: all }, '2026-11-20').status, 'complete');
// The path follows the exam's sections, each with its full AAMC content outline: C/P is 4A–4E and 5A–5E.
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(MASTERY.order)', ctx)), ['cp', 'bb', 'ps', 'cars']);
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(MASTERY.topics.cp)', ctx)), ['4A', '4B', '4C', '4D', '4E', '5A', '5B', '5C', '5D', '5E']);
// Test mix follows the exam's weights: C/P is 30% gen chem, 25% physics, 25% biochem, 15% organic, 5% biology.
const cpw = [['gen_chem', 0.30], ['physics', 0.25], ['biochemistry', 0.25], ['organic_chem', 0.15], ['biology', 0.05]];
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(masteryApportion(w, 5))', Object.assign(ctx, { w: cpw }))), [2, 1, 1, 1, 0], '5 passages');
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(masteryApportion(w, 10))', Object.assign(ctx, { w: cpw }))), [3, 3, 3, 1, 0], '10 single questions');
// Tests are built from the Practice Exam cards (modeled one-for-one on the AAMC practice exams, with their
// drawings and graphs), split by AAMC's discipline weights; the question bank is only a fallback.
assert(src.includes('const pool = masteryPracticePool(subj), passages = [];') && src.includes("const items = shuffled(picked).map(q => ({ view: makeView(q), passage: null }));"), 'tests from Practice Exam cards');
// Passage questions count toward their passage's content category, so weak topics use the whole test; a question
// the clock never reached counts toward none (it is "not reached").
assert(src.includes("cat = r.view.q.cat || (p ? ((p.cats && p.cats[0]) || 'other') : masteryCategory(r.view.q));") && src.includes("if (r.chosen == null) { notReached[cat] = (notReached[cat] || 0) + 1; return; }") && src.includes('tally(cats, cat, r.right);'));
// A section with no Practice Exam cards (B/B, P/S for now) has no Practice Exam step.
{ const mb = apply({ current: 'bb' }, test('bb', '2026-11-15', 'diagnostic', 122, { cats: { '1A': { c: 2, t: 9 } } }));
  assert.deepEqual(ids(plan(mb, '2026-11-16', { guided: 0 })), ['diagnostic', 'flashcards', 'test']); }
// The diagnostic is a full AAMC section (59 questions, 10 passages, 95 minutes); daily tests are half of one.
assert.equal(vm.runInContext('MASTERY.diagSize', ctx), 59, 'the diagnostic is a full section'); assert.equal(vm.runInContext('MASTERY.diagPassages', ctx), 10);
assert.equal(vm.runInContext('MASTERY.testSize', ctx), 30); assert.equal(vm.runInContext('MASTERY.secondsPerItem', ctx), 95);
// Wiring: TODAY leads with the path; tests are scored by the app's raw-to-scaled table; actions are allowlisted.
const app = fs.readFileSync(root + '/js/app.js', 'utf8'), dp = fs.readFileSync(root + '/js/daily-plan.js', 'utf8'), sp = fs.readFileSync(root + '/js/study-path.js', 'utf8');
assert(dp.includes("masteryCard() + '<details class=\"today-dateplan\"><summary>Test date &amp; full-length calendar</summary>' + testDateCard()") && !/el\.innerHTML = [^;]*dailyPlanCard\(\)/.test(dp.slice(dp.indexOf('function renderDailyPlan'))), 'TODAY leads with the mastery path');
assert(app.includes("subjectPath: 'mcat2_subject_path'") && app.includes('masteryNoteAnswer(view.q, right)'), 'answers feed the path');
assert(sp.includes('if (mini.mastery) {') && src.includes('rawToScaled(pctRight)'), 'mastery tests are scored on the 118–132 table');
const actions = fs.readFileSync(root + '/js/actions.js', 'utf8');
assert(app.includes('masteryNoteLesson(view.q)') && app.includes("(quiz.mastery === 'guided' || quiz.mastery === 'lessons' || quiz.mastery === 'followup' || isNew) && teachOf(q)) teachStep(1)"), 'finished lessons count; each Practice Exam card in the plan opens its lesson');
for (const a of ['startMasteryGuided', 'startMasteryFlashcards', 'startMasteryTest', 'setMasteryGoal', 'setMasteryPerDay', 'setMasterySubject']) assert(actions.includes("'" + a + "'"), a + ' allowlisted');
for (const page of ['index.html', 'recall-session.html']) assert(fs.readFileSync(root + '/' + page, 'utf8').includes('<script src="js/mastery.js?v='), page + ' loads the path');
assert(fs.readFileSync(root + '/sw.js', 'utf8').includes("'js/mastery.js'"), 'cached for offline use');
// After the quiz, below goal: the follow-up reviews the quiz's misses and weak categories with flashcards and
// guided cards only; it never sends the student to practice passages. Nothing locks: the quiz is open any time.
{ let mp = apply({}, test('cp', '2026-11-15', 'diagnostic', 122, { version: 'cp_diag' }));
  assert(plan(mp, '2026-11-15').steps[0].old, 'a diagnostic from the earlier version (cp_diag) is labeled as earlier');
  mp = apply({}, test('cp', '2026-11-15', 'diagnostic', 122, { version: 'cp_diag2' }));
  assert(!plan(mp, '2026-11-15').steps[0].old, 'the current diagnostic version is current');
  mp = apply(mp, test('cp', '2026-11-16', 'daily', 120, { version: 'cp_half_1' }));
  const f = plan(mp, '2026-11-16', { guided: 266, passages: 144 }).steps.at(-1);
  assert.equal(f.id, 'followup'); assert(!f.atGoal && !('passages' in f), 'below goal: no passage practice'); }
assert(src.includes("btn('Flashcards on these topics', 'startMasteryFollowup(\\'flashcards\\')')") && src.includes("btn('Guided cards on these topics', 'startMasteryFollowup(\\'guided\\')', false)"), 'the follow-up offers flashcards and guided cards');
assert(!/startMasteryPassages|masteryNextPractice|masteryNotePractice|masteryPassagePool|masteryPassageRank|startMasteryFollowup\('passages'\)/.test(src + actions + app), 'the passage step and its practice are gone');
assert(src.includes("if (kind !== 'diagnostic' && !masteryQuizUnlocked(plan))") && /function masteryQuizUnlocked\(plan\) \{\s*return plan\.status === 'study';\s*\}/.test(src), 'the quiz is open any time after the diagnostic');
assert(!src.includes('Unlocks when'), 'TODAY locks nothing');
// Results saved before the Chem/Phys Diagnostic existed (no version) are labeled as the old diagnostic.
assert(src.includes("version: mini.setId || 'cards'") && src.includes('<b>earlier version</b> of the diagnostic'), 'old diagnostic labeled');
// A retake button runs the full diagnostic again once the first one is done.
assert(src.includes("btn('Retake diagnostic', \"startMasteryTest('diagnostic')\", s.old)"), 'step 1 offers the retake (the main button while the old diagnostic is current)');
assert(src.includes('function startMasteryFollowup(kind)') && fs.readFileSync(root + '/js/actions.js', 'utf8').includes("'startMasteryFollowup'"), 'after-quiz practice wired and allowlisted');
// C/P flashcards are the Practice Test flashcards only (data/cp-test-cards.js); other sections keep the QBank cards.
assert(src.includes("if (!MASTERY_TEST_CARDS.includes(s)) return masteryExamPool(s);") && src.includes("const MASTERY_TEST_CARDS = ['cp', 'bb', 'ps', 'cars'];") && src.includes('return CPTQ.filter(q => cats.has(masteryCategory(q)) && masteryTierOk(q, mem) && masteryInCore(s, q));') && !/QB\.filter|AQB/.test(src.slice(src.indexOf('function masteryFlashPool'), src.indexOf('const masteryFlashReady'))), 'C/P flashcards are Practice Test flashcards only; no QBank card');
assert(src.includes("FLQ.filter(q => MASTERY_PE.test(q.src))") && src.includes('const MASTERY_PE = /^pe\\d-cp:/;'), 'guided cards are Practice Exam 1/3/4/5/6 cards only (no Sample Test)');
// Regression (review 2.3): the streak counts daily quizzes on consecutive calendar days only.
{ const d = (day, kind, scaled) => test('cp', day, kind, scaled);
  const gap = [d('2026-11-01', 'diagnostic', 120), d('2026-11-01', 'daily', 128), d('2026-11-09', 'daily', 128)];
  assert.equal(plan(gap.reduce(apply, {}), '2026-11-09').streak, 1, 'a calendar gap breaks the run');
  assert(!gap.reduce(apply, {}).passed.cp, 'Nov 1 + Nov 9 at goal is not 2 days in a row');
  const retakeHigh = [d('2026-11-01', 'diagnostic', 120), d('2026-11-02', 'daily', 128), d('2026-11-03', 'diagnostic', 129)];
  assert.equal(plan(retakeHigh.reduce(apply, {}), '2026-11-03').streak, 1, 'a diagnostic retake at goal does not add to the streak');
  assert(!retakeHigh.reduce(apply, {}).passed.cp);
  const retakeLow = [d('2026-11-01', 'diagnostic', 120), d('2026-11-02', 'daily', 128), d('2026-11-03', 'daily', 129), d('2026-11-03', 'diagnostic', 125)];
  assert.equal(retakeLow.reduce(apply, {}).passed.cp, '2026-11-03', 'a same-day diagnostic retake below goal does not break it');
  const anyQuiz = [d('2026-11-01', 'diagnostic', 120), d('2026-11-02', 'daily', 129), d('2026-11-03', 'daily', 125), d('2026-11-03', 'daily', 128)];
  assert.equal(anyQuiz.reduce(apply, {}).passed.cp, '2026-11-03', 'a day is at goal if any quiz that day reached it'); }
// Regression (review 3): saved results with non-numeric counts are dropped (they would reach the page as HTML).
{ const bad = { tests: [{ subj: 'cp', day: '2026-11-01', kind: 'diagnostic', scaled: 125, correct: '<img src=x onerror=alert(1)>', total: 59, pct: 50 },
    { subj: 'cp', day: '2026-11-01', kind: 'diagnostic', scaled: 125, correct: 30, total: 59, pct: '<b>' }, { subj: 'cp', day: '<x>', kind: 'daily', scaled: 125, correct: 1, total: 2, pct: 50 }] };
  assert.equal(plan(bad, '2026-11-02').status, 'diagnostic', 'malformed saved tests are ignored'); }
// Storage keys: the path has its own key (it once collided with the topic-mastery map), is reset with the rest,
// and no two KEYS entries share a name or a storage key.
const block = app.slice(app.indexOf('const KEYS = {'), app.indexOf('};', app.indexOf('const KEYS = {')));
const names = [...block.matchAll(/^\s*([A-Za-z]+)\s*:/gm)].map(x => x[1]), values = [...block.matchAll(/:\s*'(mcat2_[a-z_]+)'/g)].map(x => x[1]);
assert.equal(new Set(names).size, names.length, 'no duplicate KEYS names: ' + names.filter((n, i) => names.indexOf(n) !== i));
assert.equal(new Set(values).size, values.length, 'no two KEYS share a storage key: ' + values.filter((n, i) => values.indexOf(n) !== i));
assert(app.includes("subjectPath: 'mcat2_subject_path'") && app.includes('KEYS.studyPath, KEYS.subjectPath,'), 'own key, included in reset');
// Start a deck over (2026-11-29): a deck's restart time is kept per section and step; bad entries are dropped.
const norm = x => JSON.parse(JSON.stringify(vm.runInContext('masteryNormalize(x)', Object.assign(ctx, { x }))));
assert.deepEqual(norm({ deckFrom: { 'cp:flashcards': 5, 'cars:guided': 7, 'x:flashcards': 1, 'cp:other': 2, 'bb:flashcards': 'soon', 'ps:guided': -1 } }).deckFrom, { 'cp:flashcards': 5, 'cars:guided': 7 });
assert.deepEqual(norm({ deckFrom: [1] }).deckFrom, {}); assert.deepEqual(norm({}).deckFrom, {});
// Fixed misses (2026-12-06): {id: day}; bad entries are dropped.
assert.deepEqual(norm({ fixed: { 'bbt-a': '2026-12-06', '<x>': '2026-12-06', 'bbt-b': 'soon' } }).fixed, { 'bbt-a': '2026-12-06' }); assert.deepEqual(norm({}).fixed, {});
// Week-old cards (2026-12-07): right-on and review days are {id: day}; bad entries are dropped.
assert.deepEqual(norm({ rightOn: { 'bbt-a': '2026-12-01', 'bbt-b': 3 }, weekDone: ['x'] }).rightOn, { 'bbt-a': '2026-12-01' }); assert.deepEqual(norm({ weekDone: ['x'] }).weekDone, {});
{
  const day = n => new Date(Date.UTC(2026, 11, 7) - n * 86400000).toISOString().slice(0, 10);
  const c4 = vm.createContext({ Object, Set, Date, MASTERY: { topics: { bb: ['1A', '1B'] } }, masteryCategory: q => q.aamc, localDay: d => d.toISOString().slice(0, 10), masteryLoad: () => ({}),
    CPTQ: [{ id: 'b1', aamc: '1A' }, { id: 'b2', aamc: '1B' }, { id: 'b3', aamc: '1A' }, { id: 'b4', aamc: '1A' }, { id: 'c1', aamc: '4A' }] });
  vm.runInContext(src.slice(src.indexOf('function masteryWeekCards'), src.indexOf('function startWeekReview')), c4);
  const m = { rightOn: { b1: day(8), b2: day(7), b3: day(6), b4: day(9), c1: day(9) }, weekDone: { b4: day(1) } };
  const got = JSON.parse(JSON.stringify(vm.runInContext('masteryWeekCards("bb", m, n)', Object.assign(c4, { m, n: Date.UTC(2026, 11, 7) })))).map(q => q.id);
  assert.deepEqual(got, ['b1', 'b2'], 'right 7+ days ago, not yet reviewed, this section only, oldest first');
}
assert(src.includes("beginQuiz(list, 'Week-old cards', { adaptive: false, weekMode: true })") && src.includes("if (first && right && quiz.mastery === 'flashcards' && !(m.rightOn && m.rightOn[id]))")
  && src.includes('reviewStep + weekStep +') && app.includes('weekMode: !!opts.weekMode') && fs.readFileSync(root + '/js/actions.js', 'utf8').includes("'startWeekReview'"), 'week-old cards: recorded, reviewed once, shown on TODAY');
// Retry missed on the quiz results (2026-12-07): one button with the missed questions' twin sources; none when no misses.
{
  const c5 = vm.createContext({ esc: s => String(s) });
  vm.runInContext(src.slice(src.indexOf('function masteryRetryBtn'), src.indexOf('function startTestMisses')), c5);
  assert.equal(c5.masteryRetryBtn({ twinMisses: [] }), '');
  assert.equal(c5.masteryRetryBtn({ twinMisses: ['pe1-bb:113', "x'y", 'pe3-bb:120#2'] }), '<button class="new-quiz-btn" data-click="startTestMisses(\'pe1-bb:113,pe3-bb:120#2\')">Retry missed (2)</button>');
  assert.equal(c5.masteryRetryBtn({ twinMisses: ['pe1-bb:113'], twinMarks: ['pe1-bb:113', 'pe4-bb:130'] }), '<button class="new-quiz-btn" data-click="startTestMisses(\'pe1-bb:113,pe4-bb:130\')">Retry missed + marked (2)</button>');
  assert(src.includes("' + masteryRestBtn(test) + masteryRetryBtn(test) + '") && fs.readFileSync(root + '/js/actions.js', 'utf8').includes("'startRest'") && fs.readFileSync(root + '/js/actions.js', 'utf8').includes("'startTestMisses'"), 'retry missed: shown on results, allowlisted');
}
// Close your gaps (2026-12-07): missed or marked, any day, not fixed since; topic with most gaps first, then most-missed.
{
  const c6 = vm.createContext({ Object, Set, Array, MASTERY: { topics: { bb: ['1A', '1B'] } }, masteryCategory: q => q.aamc, masteryLoad: () => ({}),
    CPTQ: [{ id: 'b1', aamc: '1A' }, { id: 'b2', aamc: '1B', twinOf: ['pe1-bb:113'] }, { id: 'b3', aamc: '1B', twinOf: ['pe4-bb:130'] }, { id: 'b4', aamc: '1A' }, { id: 'b5', aamc: '1B' }, { id: 'c1', aamc: '4A' }] });
  vm.runInContext(src.slice(src.indexOf('function masteryGapCards'), src.indexOf('function startGapCards')), c6);
  const m = { days: { '2026-11-20': { misses: ['b1', 'b5', 'c1'] }, '2026-12-01': { misses: ['b4', 'b5'] } }, fixed: { b4: '2026-12-02', b1: '2026-11-19' },
    tests: [{ day: '2026-12-05', twinMisses: ['pe1-bb:113'], twinMarks: ['pe4-bb:130'] }] };
  const got = JSON.parse(JSON.stringify(vm.runInContext('masteryGapCards("bb", m)', Object.assign(c6, { m })))).map(q => q.id);
  assert.deepEqual(got, ['b5', 'b2', 'b3', 'b1'], 'gaps: fixed b4 out, other section out, 1B (4 gaps) before 1A, most-missed first');
  assert(src.includes("btn('Start (' + rvN + ')', 'startGapCards()')") && fs.readFileSync(root + '/js/actions.js', 'utf8').includes("'startGapCards'") && src.includes('...(twinMarks.length ? { twinMarks } : {})'), 'gaps: on TODAY, allowlisted, marks saved');
}
assert(src.includes("studied = q => masteryStudiedSince(mem[q.baseId || q.id], from) || avoid.has(q.id)") && src.includes('function masteryResetDeck(s, kind)'), 'Another set and the deck count use the restart; card memory is kept');
// CARS sets take whole passages (2026-11-29): each passage once, all its cards back to back in question order.
{
  vm.runInContext(src.slice(src.indexOf('function masteryWholePassages'), src.indexOf('function masteryStartQuiz')), ctx);
  const wp = (list, all, n) => JSON.parse(JSON.stringify(vm.runInContext('masteryWholePassages(l, a, n)', Object.assign(ctx, { l: list, a: all, n }))));
  const all = ['P1', 'P2', 'P3'].flatMap((pid, k) => [1, 2, 3].map(i => ({ id: 'c' + k + i, pid })));
  const got = wp([all[4], all[0], all[3], all[7]], all, 5).map(q => q.id);
  assert.deepEqual(got, ['c11', 'c12', 'c13', 'c01', 'c02', 'c03'], 'whole passages in the order their first card was picked, until the count is reached');
  assert(src.includes("if (plan.subj === 'cars' && list.length)"), 'CARS flashcard sets use whole passages');
}
// This week's misses (2026-11-29): cards missed in the last 7 days (day rows) and twins of missed test questions.
{
  const day = n => new Date(Date.UTC(2026, 10, 29) - n * 86400000).toISOString().slice(0, 10);
  const c2 = vm.createContext({ Object, Array, Set, Date, CPTQ: [{ id: 'cart-pe1-060a', twinOf: ['pe1-cars:60'] }, { id: 'cpt-pe1-001a', twinOf: ['pe1-cp:1'] }, { id: 'bbt-pe1-113a', twinOf: ['pe1-bb:113'] }, { id: 'pst-st-172a', twinOf: ['st-ps:172'] }],
    localDay: d => d.toISOString().slice(0, 10), masteryLoad: () => ({}) });
  vm.runInContext(src.slice(src.indexOf('function masteryWeekMissCards'), src.indexOf('function startWeekMisses')), c2);
  const m = { days: { [day(0)]: { misses: ['cpt-pe1-001a'] }, [day(6)]: { misses: ['bbt-pe1-113a'] }, [day(7)]: { misses: ['pst-st-172a'] } }, tests: [{ day: day(2), twinMisses: ['pe1-cars:60'] }] };
  const got = JSON.parse(JSON.stringify(vm.runInContext('masteryWeekMissCards(m, n)', Object.assign(c2, { m, n: Date.UTC(2026, 10, 29) })))).map(q => q.id);
  assert.deepEqual(got, ['bbt-pe1-113a', 'cart-pe1-060a', 'cpt-pe1-001a'], 'the last 7 days only, cards and test twins, every section');
  // A card fixed in a review on or after its last miss leaves the list (2026-12-06); one fixed before it stays.
  const fx = f => JSON.parse(JSON.stringify(vm.runInContext('masteryWeekMissCards(m, n)', Object.assign(c2, { m: { ...m, fixed: f }, n: Date.UTC(2026, 10, 29) })))).map(q => q.id);
  assert.deepEqual(fx({ 'cpt-pe1-001a': day(0), 'cart-pe1-060a': day(1) }), ['bbt-pe1-113a'], 'fixed cards leave the list');
  assert.deepEqual(fx({ 'bbt-pe1-113a': day(7) }), got, 'a fix before the last miss does not count');
}
// Unseen AAMC checks (2026-11-29): self-reported first looks at unseen AAMC questions; a check counts at the goal.
{
  const rows = [{ t: 1, day: '2026-11-28', subj: 'cp', source: 'Section Bank', n: 50, c: 45, first: true }, { t: 2, day: '2026-11-28', subj: 'cp', source: 'Question Pack Vol. 1', n: 40, c: 20, first: true },
    { t: 3, day: '2026-11-28', subj: 'cp', source: 'Section Bank', n: 50, c: 48, first: false }, { t: 4, day: 'x', subj: 'cp', source: 'a', n: 5, c: 5, first: true }, { t: 5, day: '2026-11-28', subj: 'cp', source: 'b', n: 5, c: 9, first: true }];
  const c3 = vm.createContext({ Object, Array, Number, MASTERY: vm.runInContext('MASTERY', ctx), KEYS: { unseenChecks: 'u' }, store: { get: () => rows }, rawToScaled: p => (p >= 84 ? 128 : 121) });
  vm.runInContext(src.slice(src.indexOf('const UNSEEN_NEED'), src.indexOf('function unseenLine')), c3);
  assert.equal(vm.runInContext('unseenChecks().length', c3), 3, 'bad rows are dropped');
  assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(unseenPassed("cp", 128).map(r => r.t))', c3)), [1], 'only a first look at goal counts');
}
console.log('Section mastery passed: C/P → B/B → P/S, each with its AAMC outline; diagnostic first, then the same day: 50 Practice Test flashcards → up to 20 guided Practice Exam cards → 30-question quiz (unlocked by the first two) → done at goal or practice the weak spots compared with the last; goal 128/129 on 2 separate days moves to the next subject and its diagnostic; manual subject choice; corrupt data tolerated.');
