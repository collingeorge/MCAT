// Past quizzes, the quiz clock and a score that tells the whole story (TODAY's C/P quiz and diagnostic), run in the
// real app code: a finished quiz saves its setId and every answer; Past quizzes reopens it ("not reached" for the
// questions the clock ended; filters); a quiz taken before answers were saved is rebuilt from the mistake log; the
// clock counts down, warns at 10/5/1 minute left, pauses while the app is hidden and ends with "Time's up"; the score
// shows answered, right and not reached; weak categories count only answered questions; synced rows are checked.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const root = __dirname + '/..';
const storage = new Map(), nodes = new Map(), listeners = {};
function el(id) { if (!nodes.has(id)) nodes.set(id, { id, innerHTML: '', textContent: '', value: '', hidden: false, style: {}, dataset: {}, classList: { toggle() {}, add() {}, remove() {} }, setAttribute() {}, focus() {}, scrollIntoView() {}, remove() {}, querySelectorAll() { return []; } }); return nodes.get(id); }
const doc = { visibilityState: 'visible', getElementById: el, querySelector() { return null; }, querySelectorAll() { return []; }, addEventListener(t, f) { (listeners[t] = listeners[t] || []).push(f); }, createElement: () => el('x' + Math.random()), body: { classList: { toggle() {}, add() {}, remove() {} }, appendChild() {} } };
const ctx = vm.createContext({ console, Date, Math, Map, Set, URLSearchParams, setInterval() { return 1; }, clearInterval() {}, setTimeout() { return 1; }, clearTimeout() {}, confirm() { return true; }, alert() {}, navigator: {}, location: { protocol: 'http:', search: '' }, window: { scrollTo() {} }, document: doc,
  localStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v), removeItem: k => storage.delete(k) } });
const run = code => vm.runInContext(code, ctx);
for (const f of Object.values(new Function('return ' + /const BANKS = (\{[^\n]+\});/.exec(fs.readFileSync(root + '/js/app.js', 'utf8'))[1])()).flat()) run(fs.readFileSync(root + '/' + f, 'utf8'));
for (const [, file] of fs.readFileSync(root + '/index.html', 'utf8').matchAll(/<script src="([^"?]+)/g)) if (!/account|cloud-config|pages/.test(file)) run(fs.readFileSync(root + '/' + file, 'utf8'));
const today = run('localDay()');
run(`store.set(KEYS.subjectPath, { tests: [{ subj: 'cp', day: '${today}', t: 1, kind: 'diagnostic', correct: 30, total: 59, pct: 51, scaled: 122, version: 'cp_diag', cats: { '5D': { c: 2, t: 14 } } }] })`);

// Before it starts, TODAY says the quiz is timed.
run('renderHome()');
assert.match(el('today-plan').innerHTML, /Timed: 30 questions · 47½ min · it ends on its own when time runs out, like the real test\./, 'TODAY says the quiz is timed');

// ── A quiz the clock ends: 18 answered (10 right, 8 wrong), 12 not reached ──
run("masteryRunSet('cp', 'daily', CP_POOL[0])");
assert.equal(run('pq.views.length'), 30);
assert.match(el('pp-timer').textContent, /^4[67]:\d\d left$/, 'the clock shows time left: ' + el('pp-timer').textContent);
for (let i = 0; i < 18; i++) { run(`finishPassageAnswer(${i < 10 ? 'pq.views[pq.idx].ans' : '(pq.views[pq.idx].ans + 1) % pq.views[pq.idx].choices.length'})`); run('nextPassageQ()'); }
// Notices at 10, 5 and 1 minute left.
for (const [left, msg] of [[9.5, '10 minutes left'], [4.5, '5 minutes left'], [0.5, '1 minute left']]) {
  run(`pq.startedAt = Date.now() - pq.targetMs + ${left * 60000}; updatePassageTimer()`);
  assert.equal(el('time-notice').textContent, '⏰ ' + msg, 'a notice at ' + msg);
}
// Leaving the app pauses the clock: 20 hidden minutes don't count.
run(`pq.startedAt = Date.now() - 600000; pq.qStart = Date.now()`);
doc.visibilityState = 'hidden'; listeners.visibilitychange.forEach(f => f());
// 20 minutes pass (the clock moves on: shift every stamp back by 20 minutes).
run('pq.hiddenAt -= 20 * 60000; pq.startedAt -= 20 * 60000; pq.qStart -= 20 * 60000; updatePassageTimer()');
assert.equal(run('pq.mini.completed'), false, 'no time runs out while the app is hidden');
doc.visibilityState = 'visible'; listeners.visibilitychange.forEach(f => f());
const used = run('Date.now() - pq.startedAt');
assert(used >= 600000 && used < 601000, 'the hidden time is not counted: ' + used);
// Time runs out.
run('pq.startedAt = Date.now() - pq.targetMs - 1; updatePassageTimer()');
assert.equal(run('pq.mini.completed'), true, 'at 0:00 the quiz ends on its own');
const html = el('pp-question-box').innerHTML;
assert(html.indexOf('Time’s up') >= 0 && html.indexOf('Time’s up') < html.indexOf('score-pct'), '"Time\'s up" before the score');
assert(html.includes('Answered 18 of 30 · 10 of 18 right (56%) · 12 not reached'), 'the score tells the whole story');
assert(html.includes('You ran out of time.') && html.includes('Accuracy on what you answered: 56%') && html.includes('guess on any question you can’t finish; there’s no penalty'), 'the pacing note');

// Saved: setId and one answer per question; weak categories from answered questions only.
const t = JSON.parse(run('JSON.stringify(masteryLoad().tests.at(-1))'));
assert.equal(t.setId, 'cp_half_1'); assert.equal(t.answers.length, 30); assert.equal(t.answered, 18); assert.equal(t.correct, 10); assert.equal(t.timedOut, true);
assert.equal(t.answers.filter(a => a.chosen === null).length, 12, '12 not reached');
assert.equal(t.answers.filter(a => a.right).length, 10);
assert(run(`(() => { const t = masteryLoad().tests.at(-1), set = masterySetById(t.setId), qs = masterySetItems(set).map(x => x.view.q);
  return t.answers.every((a, i) => a.qid === String(qs[i].id) && (a.chosen === null || (a.chosen === qs[i].ans) === a.right)); })()`), 'each answer is the question\'s own choice index');
assert.equal(Object.values(t.cats).reduce((n, v) => n + v.t, 0), 18, 'only answered questions count toward categories');
assert.equal(Object.values(t.notReached).reduce((n, v) => n + v, 0), 12, 'the rest are not reached');
assert(run('masteryWeak(masteryLoad().tests.at(-1)).every(w => w.t > 0)'));
assert(t.twinMisses.length <= 8, 'tomorrow\'s twins come from answered misses only');
assert.equal(t.scaled, run('rawToScaled(100 * 10 / 30)'), 'the scaled score counts unanswered as wrong');

// ── Past quizzes and review ──
run('goHome(); renderHome()');
assert.match(el('today-plan').innerHTML, /Past C\/P quizzes \(1\)/); assert.match(el('today-plan').innerHTML, /answered 18 of 30/);
assert.match(el('today-plan').innerHTML, new RegExp('masteryReview\\(' + t.t + '\\)'));
run(`masteryReview(${t.t})`);
let r = el('results-body').innerHTML;
assert.equal(run('activeScreen'), 'screen-results');
assert.equal((r.match(/class="missed-item"/g) || []).length, 30, 'every question');
assert.equal((r.match(/— Not reached/g) || []).length, 12, '"not reached" for the 12');
assert.equal((r.match(/✗ Your answer:/g) || []).length, 8, 'your answer on the 8 missed');
assert(r.includes('Review passage') || r.includes('Passage: '), 'each passage'); assert(r.includes('Explanation'));
run(`masteryReview(${t.t}, 'missed')`); r = el('results-body').innerHTML;
assert.equal((r.match(/class="missed-item"/g) || []).length, 8, 'Missed only');
run(`masteryReview(${t.t}, 'notreached')`); r = el('results-body').innerHTML;
assert.equal((r.match(/class="missed-item"/g) || []).length, 12, 'Not reached only');
// Retry missed (the user, 2026-12-08: "I need the actual questions from the quiz"): the quiz's own 8 missed questions,
// word for word, each with its passage; they lead Close your gaps until fixed.
assert.match(r, new RegExp('startQuizMisses\\(' + t.t + '\\)">Retry missed \\(8\\)'), 'Retry missed on the review');
run(`startQuizMisses(${t.t})`);
assert.equal(run('quiz.label'), 'Retry quiz misses'); assert.equal(run('quiz.items.length'), 8, 'the 8 missed questions');
assert(run(`(() => { const qs = masterySetItems(CP_POOL[0]).map(x => x.view.q); return quiz.items.every(v => /^qz:cp_half_1:/.test(v.q.id) && qs.some(q => q.q === v.q.q && q.choices.join() === v.q.choices.join())); })()`), 'word for word, same choices');
assert(run('quiz.items.some(v => v.q.quizPsg && v.q.quizPsg.passage)') && run('cardPassageHtml(quiz.items.find(v => v.q.quizPsg).q).includes("passage-card")'), 'with the whole passage');
assert.equal(run('masteryQuizMissCards(masteryLoad(), { subj: "cp" }).length'), 8, 'they lead the gaps');
run('masteryNoteAnswer(quiz.items[0].q, true)');
assert.equal(run('masteryQuizMissCards(masteryLoad(), { subj: "cp" }).length'), 7, 'right on the first try fixes one');
run('goHome()');
run('showProgress()'); assert.match(el('results-body').innerHTML, /Past C\/P quizzes \(1\)/, 'on Progress too, this section only');

// ── High-yield warm-up (the user, 2026-12-08): 50 cards, every content category and topic, mostly the most-tested
// methods, 1–2 low-yield ones; a different card per method each day ──
for (const s of ['cp', 'bb', 'ps']) {
  const w = JSON.parse(run(`(() => { const d = masteryDeck('${s}', 'flashcards'), w = masteryWarmupCards('${s}'), top = Math.max(...d.map(q => Number(q.freq) || 1));
    return JSON.stringify({ n: w.length, ids: new Set(w.map(q => q.id)).size, cats: [new Set(w.map(masteryCategory)).size, new Set(d.map(masteryCategory)).size],
      topics: [new Set(w.map(q => q.s)).size, new Set(d.map(q => q.s)).size], top: w.filter(q => (Number(q.freq) || 1) === top).length, inDeck: w.every(q => d.includes(q)) }); })()`));
  assert.equal(w.n, 50, s + ': 50 cards'); assert.equal(w.ids, 50, s + ': no card twice'); assert(w.inDeck, s + ': from the core deck');
  assert.equal(w.cats[0], w.cats[1], s + ': every content category'); assert.equal(w.topics[0], w.topics[1], s + ': every topic');
  assert(w.top >= 1, s + ': the most-tested method is in');
}
// CARS (2026-12-19): 15 cards, one per most-tested question type, every CARS skill, same-passage cards together.
{
  const c = JSON.parse(run(`(() => { const d = masteryDeck('cars', 'flashcards'), w = masteryWarmupCards('cars'), top = Math.max(...d.map(q => Number(q.freq) || 1));
    const runs = w.filter((q, i) => i === 0 || w[i - 1].pid !== q.pid).length;
    return JSON.stringify({ n: w.length, ms: new Set(w.map(q => q.method)).size, cats: [new Set(w.map(masteryCategory)).size, new Set(d.map(masteryCategory)).size],
      top: w.some(q => (Number(q.freq) || 1) === top), pids: new Set(w.map(q => q.pid)).size, runs, inDeck: w.every(q => d.includes(q)) }); })()`));
  assert.equal(c.n, 15, 'CARS: 15 cards'); assert.equal(c.ms, 15, 'CARS: one per question type'); assert.equal(c.cats[0], c.cats[1], 'CARS: every skill');
  assert(c.top && c.inDeck, 'CARS: the most-tested type, from the deck'); assert.equal(c.runs, c.pids, 'CARS: same-passage cards sit together');
  assert(c.pids <= 8, 'CARS: few passages (' + c.pids + ')');
}
// CARS traps and Prove each word (the user, 2026-12-19): a wrong CARS pick names its trap and a rule to write down;
// the drill cuts each card to the answer and the closest wrong choice, whole passages.
{
  const t = JSON.parse(run(`JSON.stringify((() => { const q = masteryDeck('cars', 'flashcards').find(c => c.choices.includes('contingent disappointment.')); return carsTrapOf(q, 'contingent disappointment.'); })())`));
  assert.equal(t.name, 'Too weak'); assert.equal(t.note, 'No condition attached');
  assert(run(`(() => { const q = masteryDeck('cars', 'flashcards')[0], v = makeView(q), w = v.ans === 0 ? 1 : 0; return /Your pick’s trap/.test(carsTrapBox(v, w)) && carsTrapBox(v, v.ans) === ''; })()`), 'trap box on a CARS miss only');
  assert(run(`(() => { const l = masteryProveCards('2026-12-19'), ps = new Set(l.map(c => c.pid));
    return l.length >= 15 && ps.size <= 4 && l.every(c => c.choices.length === 2 && c.pw && lookupQ(c.baseId).choices[lookupQ(c.baseId).ans] === c.choices[c.ans]); })()`), 'prove each word: 2 choices, the right one kept, few passages');
  assert(run(`(() => { const c = masteryProveCards('2026-12-19')[0], v = makeView(c); return /Why the other choice fails/.test(carsTrapBox(v, v.ans)); })()`), 'the drill explains the other choice even when right');
  assert(run(`masteryProveCards('2026-12-19').map(c => c.id).join() !== masteryProveCards('2026-12-20').map(c => c.id).join()`), 'other passages the next day');
}
// Extra review (the user, 2026-12-20): the PE4 P/S twin cards, 20, one ask each, with a write-down rule; P/S only.
assert(run(`(() => { const l = masteryExtraCards('ps-pe4'); return l.length === 20 && new Set(l.map(q => q.id)).size === 20 && l.every(q => q.choices.length === 4 && q.choices[q.ans] && q.cut.length === 3 && q.cut.every(g => g.c[0] !== q.ans) && /Write down/.test(q.exp)); })()`), 'extra review: 20 PE4 P/S twins');
assert.deepEqual(JSON.parse(run(`JSON.stringify(masteryExtraSets('ps').map(([k, x]) => [k, x.n]))`)), [['ps-pe2', 25], ['ps-outline', 20], ['ps-pe4', 20]], 'extra review: P/S sets, Practice Exam 2 first');
// The outline set asks the next 20 not studied yet; the daily flashcards start with the gap cards (the user, 2026-12-21).
assert(run(`(() => { const a = masteryExtraCards('ps-outline'), mem = loadMem(), keep = JSON.stringify(mem); mem[a[0].id] = { seen: 1, last: 1 }; store.set(KEYS.mem, mem); const b = masteryExtraCards('ps-outline'); store.set(KEYS.mem, JSON.parse(keep)); return a.every(q => /^pst-gap-/.test(q.id) && !q.pe2) && b.length === 20 && b[0].id === a[1].id; })()`), 'extra review: the outline set moves on');
assert.match(run(`masteryDeck('ps', 'flashcards')[0].id`), /^pst-gap-/, 'P/S flashcards start with the missing topics');
assert.match(run(`yieldHtml(CPTQ_BY_ID.get('pst-gap-301'))`), /On AAMC’s list/, 'a gap card claims no question count'); assert.equal(run(`masteryExtraSets('cars').length`), 0, 'extra review: its own section only');
assert.match(run(`masteryExtraBtns('ps')`), /startExtraReview/, 'extra review: a button in the full plan'); assert.equal(run(`masteryExtraBtns('cars')`), '');
// The score bar shows on Today and Practice whenever there is a score; extra review is labeled P/S.
assert.equal(run('homeTodayHtml().includes(scoreStrip()) && homePracticeHtml().includes(scoreStrip())'), true, 'score bar on Today and Practice');
assert.equal(run(`subjLabel(masteryExtraCards('ps-pe4')[0])`), 'P/S Extra review');
// The exam's own terms stay in the question and choices, not only in the explanation (the user, 2026-12-20).
assert(run(`masteryExtraCards('ps-pe4').filter(q => q.from[0] === 'pe4-ps:187').every(q => /dispositional/.test(q.choices.join()) && /situational/.test(q.choices.join()))`), 'extra review: attribution cards use the exam terms');
// Test level, never easier: every topic that has a passage on the exam keeps its full passage (the user, 2026-12-20).
assert.equal(run(`masteryExtraCards('ps-pe4').filter(q => (q.passage || '').length > 1000).length`), 17, 'extra review: 17 cards with a full passage');
assert(run(`masteryExtraCards('ps-pe4').filter(q => q.from[0] === 'pe4-ps:226').every(q => q.figures && q.figures[0].rows.length)`), 'extra review: the table question has its table');
run(`startExtraReview('ps-pe4')`); assert.equal(run('quiz.items.length'), 20); assert.match(run('quiz.label'), /Extra review/); run('goHome()');
// Before a practice test (the user, 2026-12-20): one fixed set per section, the same cards whatever was studied, every
// category and every high- or moderate-yield topic, taken evenly from the 6 AAMC tests; no test to pick.
for (const s of ['cp', 'bb', 'ps', 'cars']) {
  const p = JSON.parse(run(`(() => { const l = masteryPretestCards('${s}'), d = masteryDeck('${s}', 'flashcards'), T = q => { const y = yieldOf(q); return y && y.level !== 'low' ? y.topic : ''; }, src = {};
    l.forEach(q => { const k = q.id.split('-')[1]; src[k] = (src[k] || 0) + 1; });
    return JSON.stringify({ ids: l.map(q => q.id), low: l.filter(q => { const y = yieldOf(q); return y && y.level === 'low'; }).length, methods: new Set(l.map(q => q.s + '|' + (q.method || q.id))).size,
      cats: d.every(q => l.some(c => masteryCategory(c) === masteryCategory(q))), topics: [...new Set(d.map(T))].filter(t => t && !l.some(q => T(q) === t)), src }); })()`));
  assert.equal(p.ids.length, s === 'cars' ? 15 : 75, s + ': the size of the set'); assert.equal(new Set(p.ids).size, p.ids.length, s + ': no repeats'); assert(p.cats, s + ': every category');
  if (s !== 'cars') { assert.equal(p.methods, 75, s + ': one card per method'); assert.deepEqual(p.topics, [], s + ': every high- and moderate-yield topic'); assert(p.low <= 3, s + ': low-yield cards ' + p.low); }
  if (s === 'ps') { const { gap, ...six } = p.src; assert(gap === 35 && Object.keys(six).length === 6 && Math.max(...Object.values(six)) <= 10, 'P/S: 35 outline cards and cards from all 6 tests ' + JSON.stringify(p.src)); }
}
{
  const ids = run(`masteryPretestCards('cp').map(q => q.id).join()`), mem = run('JSON.stringify(loadMem())'), path = run('JSON.stringify(store.get(KEYS.subjectPath, {}))');
  for (const h of ['homeTodayHtml()', 'homePracticeHtml()']) assert.equal((run(h).match(/data-click="startPretest\(\)"/g) || []).length, 1, h + ': one button, no test to pick');
  assert.match(run('homeTodayHtml()'), /Are you taking an AAMC practice test today\?/);
  // The question sits above the day's next step, and at the top of the full plan above the warm-up.
  { const h = run('homeTodayHtml()'), a = h.indexOf('home-ask'); assert(a > 0 && a < h.indexOf('home-next'), 'asked near the top of Today');
    run('renderHome()'); const f = el('today-plan').innerHTML, b = f.indexOf('home-ask'); assert(b > 0 && b < f.indexOf('startWarmup()'), 'asked at the top of the full plan'); }
  // Stopping part way: Continue asks the rest; the set itself never changes.
  run('startPretest()'); assert.equal(run('quiz.items.length'), 75); assert.equal(run('quiz.label'), 'Before a practice test');
  run('(() => { const [a, b] = quiz.items.map(v => v.q); updateMemory(a, true); masteryNoteAnswer(a, true); updateMemory(b, false); masteryNoteAnswer(b, false); })()'); run('goHome()');
  assert.equal(run(`masteryPretestCards('cp').map(q => q.id).join()`), ids, 'the same cards after studying');
  assert.match(run('homeTodayHtml()'), /2 of 75 done/); run('startPretest()'); assert.equal(run('quiz.items.length'), 73, 'continues with the 73 left'); run('goHome()');
  run(`store.set(KEYS.mem, ${mem}); store.set(KEYS.subjectPath, ${path})`);
}
// Retired P/S cards (the user, 2026-12-21: 399 cards): never studied, but a saved miss on one, or on a quiz question that
// twinned it, comes back as the kept card on the same idea, unless it was fixed already.
{
  const p = JSON.parse(run(`(() => { const [r, k] = Object.entries(PS_RETIRED).find(([id]) => CPTQ_BY_ID.get(id).twinOf.length), t = CPTQ_BY_ID.get(r).twinOf[0], day = localDay(), ids = m => [masteryGapCards('ps', m).map(q => q.id), masteryWeekMissCards(m, Date.now(), 'ps').map(q => q.id)];
    const miss = { days: { [day]: { misses: [r] } }, tests: [] };
    return JSON.stringify({ k, r, studied: CPTQ.some(q => PS_RETIRED[q.id]), found: lookupQ(r).id, twin: twinCardOf(t).id, a: ids(miss), b: ids({ days: {}, tests: [{ day, twinMisses: [t] }] }), c: ids({ ...miss, fixed: { [r]: day } }), d: ids({ ...miss, fixed: { [k]: day } }) }); })()`));
  assert.equal(p.studied, false, 'no retired card in a study pool'); assert.equal(p.found, p.r, 'saved history still opens a retired card'); assert.equal(p.twin, p.k, 'a quiz question shows the kept card');
  assert.deepEqual([p.a, p.b], [[[p.k], [p.k]], [[p.k], [p.k]]], 'a past miss comes back as the kept card'); assert.deepEqual([p.c, p.d], [[[], []], [[], []]], 'fixed stays fixed');
}
// Get ready for the AAMC exam (the user, 2026-12-21): two fixed sets that leave no test and no question out.
{
  const p = JSON.parse(run(`JSON.stringify(masteryReadySets('ps').map(l => l.map(q => ({ id: q.id, src: masteryReadySrc(q), cat: q.aamc, pid: q.pid || '', asks: [q, ...(q.covers || [])].flatMap(c => [...c.twinOf, ...(c.pe2 ? ['pe2-ps:' + c.pe2] : [])]) }))))`)), all = p.flat();
  assert.deepEqual(p.map(l => l.length), JSON.parse(run('JSON.stringify(MASTERY_READY.sizes)')), 'the two sizes'); assert.equal(new Set(all.map(q => q.id)).size, all.length, 'no card twice');
  assert.equal(all.length, run(`CPTQ.filter(q => /^pst-/.test(q.id)).length`), 'every P/S card is in a set');
  assert.equal(all.length, 399, 'the 399-card deck (the user, 2026-12-21)');
  // Every question (172 to 230) of all 7 tests has a card: its own twin, or the kept card on the same idea.
  const asked = new Set(all.flatMap(q => q.asks));
  for (const t of ['pe1', 'pe2', 'pe3', 'pe4', 'pe5', 'pe6', 'st']) for (let n = 172; n <= 230; n++) assert(asked.has(t + '-ps:' + n), 'no card for ' + t + ' question ' + n);
  for (const l of p) {
    const n = {}, cats = new Set(l.map(q => q.cat)); l.forEach(q => { n[q.src] = (n[q.src] || 0) + 1; });
    assert(cats.size === 12, 'every category in each set'); for (const t of ['pe1', 'pe2', 'pe3', 'pe4', 'pe5', 'pe6', 'st']) assert(n[t] >= 14, 'each set asks from ' + t + ': ' + n[t]);
    assert(new Set(l.slice(0, 50).map(q => q.src)).size === 8, 'the first 50 cards already mix every test');
  }
  assert(p[0].every(q => !q.pid || !p[1].some(x => x.pid === q.pid)), 'a passage stays in one set');
  const mem = run('JSON.stringify(loadMem())'), path = run('JSON.stringify(store.get(KEYS.subjectPath, {}))');
  run(`store.set(KEYS.mem, {}); setMasterySubject('ps')`);
  const h = run(`homeReadyHtml('ps')`); assert.match(h, /399 Psych\/Soc cards in two sets/); assert.match(h, /startReady\(1\)/); assert.match(h, /startReady\(2\)/); assert.equal((h.match(/startPretest\(\)/g) || []).length, 1);
  assert.equal(run(`homePretestHtml('cp').includes('startReady')`), false, 'P/S only until the other sections cover the outline');
  run('startReady(1)'); assert.equal(run('quiz.items.length'), 30); assert.match(run('quiz.label'), /Set 1/);
  // Right counts, a miss does not, and getting the re-asked miss right in the same session does not either.
  run('(() => { const [a, b] = quiz.items.map(v => v.q); updateMemory(a, true); masteryNoteAnswer(a, true); updateMemory(b, false); masteryNoteAnswer(b, false); updateMemory(b, true); masteryNoteAnswer(b, true); })()');
  assert.equal(run(`masteryReadyProgress('ps')[0].done`), 1, 'one ready, one missed');
  const missed = run('quiz.items[1].q.id'); run('goHome()');
  run('startReady()'); assert.equal(run(`quiz.items.some(v => v.q.id === '${missed}')`), false, 'new cards come before the missed one'); run('goHome()');
  // Right first try in a later session makes it ready; a later miss puts it back.
  run(`startReady(); masteryNoteAnswer(CPTQ_BY_ID.get('${missed}'), true)`); assert.equal(run(`masteryReadyProgress('ps')[0].done`), 2); run('goHome()');
  run(`startReady(); quiz.startedAt += 1; masteryNoteAnswer(CPTQ_BY_ID.get('${missed}'), false)`); assert.equal(run(`masteryReadyProgress('ps')[0].done`), 1); run('goHome()');
  run(`store.set(KEYS.mem, ${mem}); store.set(KEYS.subjectPath, ${path})`);
}
assert(run('(() => { const a = masteryWarmupCards("bb", 50, "2026-12-08").map(q => q.id), b = masteryWarmupCards("bb", 50, "2026-12-09").map(q => q.id); return a.some(id => !b.includes(id)); })()'), 'other cards the next day');
// Before the quiz: the last quiz's 8 misses word for word (the one fixed in Retry missed too), the quiz's cards, then
// the warm-up up to 60 with the quiz's cards, every topic.
assert(run(`(() => { const l = masteryPreQuizCards('cp'), rest = l.filter(c => !/^qz:/.test(c.id)), d = masteryDeck('cp', 'flashcards');
  return l.filter(c => /^qz:/.test(c.id)).length === 8 && l.slice(0, 8).every(c => /^qz:/.test(c.id)) && rest.length === 60 && d.every(q => rest.some(c => c.s === q.s)); })()`), 'the review before the quiz: all the last quiz\'s misses, then the warm-up');
run('renderHome()'); assert.match(el('today-plan').innerHTML, /data-click="startWarmup\(\)">🔥 C\/P high-yield warm-up \(50\)/, 'a warm-up button on TODAY, named for its section');
run('startWarmup()'); assert.equal(run('quiz.label'), 'High-yield warm-up'); assert.equal(run('quiz.items.length'), 50);
assert.equal(run('quiz.teachNew'), true, 'a new card in the warm-up opens its lesson first');
// The warm-up on TODAY (the user, 2026-12-19): answered cards count, and Start continues with the rest.
assert.equal(run('quiz.mastery'), 'warmup');
run('masteryNoteAnswer(quiz.items[0].q, true); masteryNoteAnswer(quiz.items[1].q, false)');
assert.equal(run('masteryWarmupProgress("cp").done'), 2, 'two warm-up cards answered today');
run('goHome()'); run('startWarmup()'); assert.equal(run('quiz.items.length'), 48, 'the warm-up continues with the 48 cards left');
run('goHome()'); run('startWarmup(true)'); assert.equal(run('quiz.items.length'), 50, 'again: the whole warm-up');
run('(() => { const m = masteryLoad(), r = m.days[localDay()]; if (r) delete r.warmIds; masterySave(m); })()');
run('goHome()');
// Focus drills (the user, 2026-12-08): a graph drill (a graph or table on every card) and B/B amino acids (1A only), one
// card per method; a new card opens its lesson first.
for (const s of ['cp', 'bb', 'ps']) assert(run(`(() => { const g = masteryFocusCards('${s}', 'graphs'); return g.length === 20 && new Set(g.map(q => q.method || q.id)).size === 20 && g.every(q => q.chart || Array.isArray(q.choiceFigs) || q.skill === 'SIRS 4'); })()`), s + ': graph drill');
assert(run(`(() => { const a = masteryFocusCards('bb', 'aa'); return a.length > 5 && a.every(q => masteryCategory(q) === '1A'); })()`), 'amino acid drill: 1A only');
assert.equal(run(`masteryFocusCards('cp', 'aa').length`), 0, 'amino acids only in B/B');
assert.match(run(`masteryFocusBtns('bb')`), /startFocus\('aa'\)">🧬 Amino acids &amp; proteins \(\d+\)/);
// Amino acid side chains (2026-12-17): all 20 read-the-side-chain cards, in id order.
assert(run(`(() => { const p = masteryFocusCards('bb', 'aminos'); return p.length === 20 && p.every((q, i) => q.id === 'bbt-gap-' + (185 + i)); })()`), 'amino acid side chain drill');
assert.match(run(`masteryFocusBtns('ps')`), /startFocus\('graphs'\)">📈 P\/S graph drill/, 'the graph drill names its section');
run(`startFocus('graphs')`); assert.equal(run('quiz.label'), 'Graph drill'); assert.equal(run('quiz.items.length'), 20); assert.equal(run('quiz.teachNew'), true);
run('goHome()');
// Tell-apart sets (the user, 2026-12-09): every B/B card with a pair, in set order. Their buttons show only on B/B (2026-12-16).
for (const s of ['bb']) assert(run(`(() => { const p = masteryFocusCards('${s}', 'pairs'), all = BB_GAP_CARDS.filter(c => c.pair && !c.round); return p.length === all.length && p.length >= 18 && p.every((q, i) => q.id === all[i].id); })()`), s + ': tell-apart sets');
// Tell-apart sets 2 (the user, 2026-12-10): the second section's cards, in number order (bbt-gap-100 after 99).
for (const s of ['bb']) assert(run(`(() => { const p = masteryFocusCards('${s}', 'pairs2'), all = BB_GAP_CARDS.filter(c => c.round === 2); return p.length === all.length && p.length >= 30 && p.every((q, i) => q.id === all[i].id); })()`), s + ': tell-apart sets 2');
assert.match(run(`masteryFocusBtns('bb')`), /startFocus\('pairs2'\)">🔀 Tell-apart sets 2 \(\d+\)/);
for (const s of ['bb']) assert(run(`(() => { const p = masteryFocusCards('${s}', 'pairs3'), all = BB_GAP_CARDS.filter(c => c.round === 3); return p.length === all.length && p.length >= 30 && p.every((q, i) => q.id === all[i].id); })()`), s + ': tell-apart sets 3');
assert.match(run(`masteryFocusBtns('bb')`), /startFocus\('pairs3'\)">🔀 Tell-apart sets 3 \(\d+\)/);
for (const s of ['bb']) assert(run(`(() => { const p = masteryFocusCards('${s}', 'pairs4'), all = BB_GAP_CARDS.filter(c => c.round === 4); return p.length === all.length && p.length >= 39 && p.every((q, i) => q.id === all[i].id); })()`), s + ': tell-apart sets 4');
assert.match(run(`masteryFocusBtns('bb')`), /startFocus\('pairs4'\)">🔀 Tell-apart sets 4 \(\d+\)/);
for (const s of ['cp', 'ps', 'cars']) assert.doesNotMatch(run(`masteryFocusBtns('${s}')`), /pairs/, s + ': no B/B tell-apart buttons');
// Any section shows its own tell-apart sets (the user, 2026-12-16): none yet outside B/B, so none on C/P, P/S or CARS.
for (const k of ['pairs', 'pairs2', 'pairs3', 'pairs4']) for (const s of ['cp', 'ps', 'cars']) assert.equal(run(`masteryFocusCards('${s}', '${k}').length`), 0, s + ': no ' + k);

// Yield labels (the user, 2026-12-12): every flashcard says high, moderate or low yield; the counts match the cards.
run("bankReady('cpt'); bankReady('fl')");
for (const pool of ['CPTQ', 'AQB_QBANK', 'FLQ']) {
  const none = JSON.parse(run(`JSON.stringify(${pool}.filter(q => !yieldOf(q)).map(q => q.id))`));
  assert(run(`${pool}.length`) > 300 && none.length === 0, pool + ' cards with no yield label: ' + none.slice(0, 5));
}
assert.equal(run('AQB_RULES.filter(q => yieldOf(q)).length'), 0, 'test-strategy rules carry no yield');
// Recount: distinct AAMC questions per topic, by method (a B/B skill card also counts for its question's topic).
for (const [s, re] of [['cp', '^[45][A-E]$'], ['ps', '^([6-9]|10)[A-C]$'], ['cars', '^(CMP|RWT|RBT)$']]) {
  const got = JSON.parse(run(`(() => { const by = {}; for (const q of [...CPTQ_BY_ID.values()].filter(c => new RegExp('${re}').test(c.aamc))) { const t = yieldOf(q).topic; for (const r of [...(q.from || []), ...(q.twinOf || [])]) (by[t] = by[t] || new Set()).add(String(r).split('#')[0]); } return JSON.stringify(Object.fromEntries(Object.entries(by).map(([t, x]) => [t, x.size]))); })()`));
  const want = JSON.parse(run(`JSON.stringify(YIELD_N['${s}'])`));
  for (const t of Object.keys(got)) assert.equal(want[t], got[t], s + ' yield count: ' + t);
}
assert.deepEqual(JSON.parse(run('JSON.stringify([0, 6, 7, 17, 18].map(yieldLevel))')), ['low', 'low', 'moderate', 'moderate', 'high']);
assert.match(run("yieldHtml(CPTQ.find(q => q.method === 'memory type'))"), /yield-high">🔥 High yield<.*Memory: \d+ questions on 6 AAMC tests\./, 'the label names its topic and count');
assert.match(run(`masteryFocusBtns('bb')`), /startFocus\('pairs'\)">🔀 Tell-apart sets \(\d+\)/);

// ── The score report scores a section from its quizzes (the user, 2026-12-08), graded like every other score: the last 3
// quizzes and diagnostics pooled (here the diagnostic 30/59 and the quiz 10/30), the same raw-to-scaled table, ± band
// and AAMC percentile; a line per section by day ──
{ const cp = JSON.parse(run('JSON.stringify(estimateScores().sections.find(s => s.id === "cp"))'));
  assert.equal(cp.scaled, run('Math.round(rawToScaled(100 * 40 / 89))'), 'C/P from the quizzes: 40/89 pooled');
  assert.equal(cp.band, run('scoreBand(89)')); assert.equal(cp.percentile, run(`SECTION_PERCENTILE.cp[${cp.scaled}]`));
  const rep = run('scoreReportCards()');
  assert.match(rep, /Last 2 quizzes: 40\/89 right/); assert.match(rep, /Quiz scores by day/); assert.match(rep, /From your quizzes:/); }

// ── Backfill: a quiz taken before answers were saved comes back from the mistake log ──
run(`(() => { const m = masteryLoad(), t = m.tests.at(-1); for (const k of ['answers', 'setId', 'answered', 'notReached', 'timedOut']) delete t[k]; masterySave(m); })()`);
assert.equal(run('masteryLoad().tests.at(-1).answers'), undefined);
run('renderHome()'); assert.match(el('today-plan').innerHTML, /Past C\/P quizzes \(1\)/, 'today\'s quiz reappears in Past quizzes');
const b = JSON.parse(run('JSON.stringify(masteryLoad().tests.at(-1))'));
assert.equal(b.backfilled, true); assert.equal(b.setId, 'cp_half_1'); assert.equal(b.answered, 18);
assert.deepEqual(b.answers.map(a => [a.chosen, a.right]), t.answers.map(a => [a.chosen, a.right]), 'every answer rebuilt');
// When the log doesn't match the score, unmatched questions show without "your answer".
run(`(() => { const m = masteryLoad(), t = m.tests.at(-1); delete t.answers; t.correct = 11; masterySave(m); })()`);
run(`masteryReview(${t.t})`); r = el('results-body').innerHTML;
assert(run('masteryLoad().tests.at(-1).answers.filter(a => a.u).length') === 10, 'the 10 unlogged questions are uncertain');
assert.equal((r.match(/class="missed-item"/g) || []).length, 30); assert.equal((r.match(/✗ Your answer:/g) || []).length, 8);

// ── Like the real exam (the user, 2026-11-30): skip ahead, go back, change an answer, mark, review, then end ──
run("goHome(); masteryRunSet('cp', 'daily', CP_POOL[0])");
run('nextPassageQ(); nextPassageQ()');
assert.equal(run('pq.idx'), 2, 'Next skips a question without an answer');
assert.match(el('pp-next').innerHTML, /← Previous[\s\S]*⚑ Mark[\s\S]*Review[\s\S]*Next →/, 'Previous, Mark, Review and Next on every question');
run('finishPassageAnswer(pq.views[2].ans)');
run('miniGo(0)'); assert.equal(run('pq.idx'), 0, 'a number or Previous goes back');
run('finishPassageAnswer((pq.views[0].ans + 1) % pq.views[0].choices.length); finishPassageAnswer(pq.views[0].ans)');
assert.equal(run('pq.results[0].right'), true, 'an answer can be changed until the end');
run('miniMark()'); assert.equal(run('!!pq.mini.marked[0]'), true, 'marked for review');
run('miniGo(2)'); assert.equal(run('pq.answered'), true, 'a returned-to answer shows again');
run('miniGo(pq.views.length - 1); nextPassageQ()');
const rv = el('pp-question-box').innerHTML;
assert.match(rv, /2 answered · <b>28 unanswered<\/b> · 1 marked/, 'after the last question, Review counts answered, unanswered and marked');
assert.equal((rv.match(/class="nav-cell[^"]*"/g) || []).length - 3, 30, 'a number for every question');
run('miniEnd()'); assert.equal(run('pq.mini.completed'), false, 'ending with questions unanswered takes a second tap');
run('miniEnd()'); assert.equal(run('pq.mini.completed'), true, 'the second tap ends it');
assert.equal(run('pq.results.length'), 30); assert.equal(run('pq.results.filter(r => r.chosen != null).length'), 2); assert.equal(run('pq.results.filter(r => r.right).length'), 2, 'skipped questions score as unanswered');

// ── Finish the rest: only the questions not reached, added to the saved test; the timed score never changes ──
run("store.set(KEYS.subjectPath, { tests: [], current: 'cars' }); masteryRunSet('cars', 'diagnostic', CARS_DIAG)");
for (let i = 0; i < 37; i++) { run(`finishPassageAnswer(${i < 26 ? 'pq.views[pq.idx].ans' : '(pq.views[pq.idx].ans + 1) % 4'})`); run('nextPassageQ()'); }
run('pq.startedAt = Date.now() - pq.targetMs - 1; updatePassageTimer()');
const row = () => JSON.parse(run('JSON.stringify(masteryLoad().tests.at(-1))')), t0 = row(), sum = o => Object.values(o || {}).reduce((n, v) => n + (v.t ?? v), 0);
assert(el('pp-question-box').innerHTML.includes('startRest(' + t0.t + ')') && el('pp-question-box').innerHTML.includes('Finish the rest (16)'), 'the results offer the rest');
assert.equal(run("homeSteps(masteryPlanNow())[0].fn"), 'startRest(' + t0.t + ')', 'Today puts the unfinished starting test first');
run(`masteryRunSet('cars', 'rest', masteryRestSet(masteryLoad().tests.at(-1)))`);
assert.equal(run('pq.views.length'), 16, 'only the 16 not reached'); assert.equal(run('pq.targetMs'), 28 * 60000, 'at the real pace');
assert.deepEqual(JSON.parse(run('JSON.stringify(pq.views.map(v => String(v.q.id)))')), t0.answers.filter(a => a.chosen === null).map(a => a.qid), 'in test order');
// Ten answered (7 right), then the clock ends it: six are still left.
for (let i = 0; i < 10; i++) { run(`finishPassageAnswer(${i < 7 ? 'pq.views[pq.idx].ans' : '(pq.views[pq.idx].ans + 1) % 4'})`); run('nextPassageQ()'); }
run('pq.startedAt = Date.now() - pq.targetMs - 1; updatePassageTimer()');
const t1 = row();
assert.equal(run('masteryLoad().tests.length'), 1, 'no new test is added');
for (const k of ['t', 'correct', 'total', 'scaled', 'answered', 'day']) assert.equal(t1[k], t0[k], 'the timed ' + k + ' stays');
assert.deepEqual(t1.rest, { correct: 7, total: 10 }); assert.equal(sum(t1.cats), 47); assert.equal(sum(t1.notReached), 6);
assert(el('pp-question-box').innerHTML.includes('Finish the rest (6)'));
run(`masteryRunSet('cars', 'rest', masteryRestSet(masteryLoad().tests.at(-1)))`);
for (let i = 0; i < 6; i++) { run('finishPassageAnswer(pq.views[pq.idx].ans)'); if (i < 5) run('nextPassageQ()'); }
run('miniEnd()');
const t2 = row();
assert.deepEqual(t2.rest, { correct: 13, total: 16 }); assert.equal(sum(t2.cats), 53); assert.equal(sum(t2.notReached), 0); assert.equal(t2.scaled, t0.scaled);
assert(el('pp-question-box').innerHTML.includes('39 of 53 (74%), about ' + run('rawToScaled(100 * 39 / 53)')) && !el('pp-question-box').innerHTML.includes('startRest('), 'the whole test with extra time');
assert(run(`masteryLoad().tests.at(-1).answers.every((a, i) => { const q = masterySetItems(CARS_DIAG)[i].view.q; return a.qid === String(q.id) && (a.chosen === q.ans) === a.right; })`), 'each later answer is the question\'s own choice index');
assert.equal(run('homeRest("cars")'), null, 'nothing left to finish');
assert(!/rest/.test(run(`JSON.stringify(masteryNormalize({ tests: [{ subj: 'cars', day: '${today}', t: 5, kind: 'daily', correct: 1, total: 30, pct: 3, scaled: 118, rest: { correct: '<b>', total: 2 } }] }).tests[0])`)), 'a bad rest field is dropped');

// ── Synced rows are checked ──
const bad = run(`JSON.stringify(masteryNormalize({ tests: [{ subj: 'cp', day: '${today}', t: 5, kind: 'daily', correct: 1, total: 30, pct: 3, scaled: 118, setId: '<b>', answered: 99, answers: [{ qid: '<img>', chosen: 1, right: true }], notReached: { '<x>': 2 } }] }).tests[0])`);
assert(!/setId|answers|answered|notReached/.test(bad), 'bad review fields are dropped: ' + bad);
console.log('Quiz review passed: answers saved (setId + 30), Past quizzes on TODAY and Progress, review with "not reached" and filters, backfill from the mistake log, a countdown with 10/5/1-minute notices, paused while hidden, "Time\'s up", answered/right/not reached, weak categories from answered questions only.');
