// TODAY's 3 daily steps, run in the real app code: TODAY is the only C/P path (no passage step; the Passages tab
// and its C/P practice passages were removed); flashcards split exactly by AAMC weight, weak categories
// changing which cards (missed and due first, then weak sub-topics), never how many; nothing locks: the
// flashcards are the quiz's goal, and every step runs again as another set; the post-quiz follow-up reviews the quiz's misses and weak categories with
// flashcards and guided cards, never passages. (This file once tested the recall subject path, removed with the
// recall decks, and then TODAY's passage step, removed in favor of the 3-step day.)
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const root = __dirname + '/..';
const storage = new Map(), nodes = new Map();
function el(id) { if (!nodes.has(id)) nodes.set(id, { innerHTML: '', textContent: '', value: '', style: {}, dataset: {}, classList: { toggle() {}, add() {}, remove() {} }, setAttribute() {}, focus() {}, scrollIntoView() {}, remove() {}, querySelectorAll() { return []; } }); return nodes.get(id); }
const ctx = vm.createContext({ console, Date, Math, Map, Set, URLSearchParams, setInterval() { return 1; }, clearInterval() {}, setTimeout() {}, confirm() { return true; }, alert() {}, navigator: {}, location: { protocol: 'http:', search: '' }, window: { scrollTo() {} }, document: { getElementById: el, querySelectorAll() { return []; }, addEventListener() {} }, localStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v), removeItem: k => storage.delete(k) } });
const run = code => vm.runInContext(code, ctx);
// Banks the app loads on demand (BANKS in js/app.js), loaded first as the browser would have them.
for (const f of Object.values(new Function('return ' + /const BANKS = (\{[^\n]+\});/.exec(fs.readFileSync(root + '/js/app.js', 'utf8'))[1])()).flat()) run(fs.readFileSync(root + '/' + f, 'utf8'));
for (const [, file] of fs.readFileSync(root + '/index.html', 'utf8').matchAll(/<script src="([^"?]+)/g)) run(fs.readFileSync(root + '/' + file, 'utf8'));

// Approved content only: no recall decks, no app-written passages, exam CARS limited to passages 1–9 of each set.
assert.equal(run('QB.length'), 0);
assert.equal(run("typeof CP_PRACTICE"), 'undefined', 'the C/P practice passages (old Passages tab) are gone');
assert(!fs.existsSync(root + '/data/cp-practice.js') && !fs.readFileSync(root + '/index.html', 'utf8').includes('cp-practice.js') && !fs.readFileSync(root + '/sw.js', 'utf8').includes('cp-practice.js'), 'no file, script tag or cache entry');
assert(run("[...CP_DIAG.passages,...CP_POOL.flatMap(s=>s.passages)].every(p=>!PASSAGE_BY_ID.has(p.id))"), 'diagnostic and quiz passages run only from TODAY');
assert.equal(run("JSON.stringify(EXAM_CARS.map(p=>p.id))"), JSON.stringify([...Array(9)].map((_, i) => 'p_cars_' + (i + 1)).concat([...Array(9)].map((_, i) => 'p_e2cars_' + (i + 1)))));
assert(run('[...EXAM_PASSAGE_IDS].every(id=>PASSAGE_BY_ID.has(id))'), 'every exam CARS passage resolves');
run("setMode('passage', false)"); assert.equal(run('prefs.mode'), 'exam', 'a saved Passages mode opens Full-length');
run("setMode('recall', false)"); assert.equal(run('prefs.mode'), 'exam', 'a saved Recall mode opens Full-length');
assert.equal(typeof ctx.questionForms, 'function'); assert.equal(run('questionForms(AQB_QBANK[0]).length'), 1, 'cards are asked only as written');

// Set up: the C/P diagnostic is done (weakest 5D, then 4E), so today is a study day.
const today = run('localDay()');
run(`store.set(KEYS.subjectPath, { tests: [{ subj: 'cp', day: '${today}', t: 1, kind: 'diagnostic', correct: 30, total: 59, pct: 51, scaled: 122, version: 'cp_diag', cats: { '5D': { c: 2, t: 14 }, '4E': { c: 4, t: 8 }, '5A': { c: 5, t: 6 } } }] })`);
let plan = JSON.parse(run('JSON.stringify(masteryPlanNow())'));
assert.deepEqual(plan.steps.map(s => s.id), ['diagnostic', 'rules', 'flashcards', 'guided', 'test'], 'after the diagnostic: exactly 3 daily steps');
run('renderHome()'); assert.doesNotMatch(el('today-plan').innerHTML, /Passage questions|startMasteryPassages/, 'no passage step on TODAY');
assert.doesNotMatch(el('today-plan').innerHTML, /Unlocks when/, 'nothing on TODAY is locked'); assert.match(el('today-plan').innerHTML, /startMasteryTest\('daily'\)|startPreQuiz\(\)/, 'the quiz (after its review) is open before the flashcards');
// Exact split: every step shows its per-category targets as chips at the AAMC weight; the two weak categories are
// marked "weak" with the same counts (5D 12 of 50, as with no weak category); no "+ extra".
assert.equal(plan.split, 'exact'); assert.deepEqual(plan.weakT, ['5D', '4E']);
assert.deepEqual(JSON.parse(run('JSON.stringify(masteryLoad().days[localDay()])')).split, 'exact', 'the day row carries the split marker');
assert.match(el('today-plan').innerHTML, /5D 0\/12 <b>weak<\/b>/); assert.match(el('today-plan').innerHTML, /4E 0\/7 <b>weak<\/b>/); assert.doesNotMatch(el('today-plan').innerHTML, /\+ extra/);
assert.match(el('today-plan').innerHTML, /5D × 7/, 'the quiz shows its AAMC mix');
assert(plan.steps.filter(s => s.topics).every(s => s.topics.every(t => t.extra === 0) && s.topics.reduce((n, t) => n + t.need, 0) === s.count), 'every step sums to its count, 0 extra on every category');
assert.match(el('hero-badge').textContent, /^1,203 Practice Test flashcards · 4 sections · \d full-length exams$/, 'the banner counts the four Practice Test decks');

// Weakness picks, never counts: within 5D (a weak category), a card missed today, one missed on the latest test
// and one due for review come first, then the weakest sub-topic's cards (by saved accuracy), then the rest.
const p5D = JSON.parse(run("JSON.stringify(masteryFlashPool('cp').filter(q => masteryCategory(q) === '5D' && disciplineOfRecall(q) === 'biochemistry').map(q => ({ id: q.id, key: q.key, tier: q.tier })))"));
const keys5D = [...new Set(p5D.map(q => q.key))], weakKey = keys5D.find(k => p5D.filter(q => q.key === k).length >= 2 && p5D.filter(q => q.key === k).length <= 4);
assert(weakKey, 'a small 5D biochemistry sub-topic to mark weak');
// A rare card, once shown, never comes back (not even as a miss or due), so the three picks are core or common cards.
const tier0 = p5D.filter(q => q.key !== weakKey && q.tier !== 'rare').slice(-3).map(q => q.id), weakIds = p5D.filter(q => q.key === weakKey).map(q => q.id);
run(`(() => { const m = masteryLoad(); masteryDayRow(m, 'cp').misses = ['${tier0[0]}']; m.tests[m.tests.length - 1].missIds = ['${tier0[1]}']; masterySave(m);
  store.set(KEYS.mem, { '${tier0[2]}': { S: 1, D: 5, last: Date.now() - 10 * DAY, seen: 1, right: 0, lapses: 1 } });
  store.set(KEYS.stats, { '${weakKey}': { c: 1, t: 5 }, ${JSON.stringify(keys5D.find(k => k !== weakKey))}: { c: 5, t: 5 } }); })()`);
assert.equal(run(`retrievability(loadMem()['${tier0[2]}']) < TARGET_RETENTION`), true, 'the card is due');
// Flashcards: Practice Test flashcards only, each category's target count, no card twice.
run("(() => { const m = masteryLoad(), r = masteryDayRow(m, masteryPlanNow().subj); r.rulesOk = ['r-a','r-b','r-c','r-d','r-e','r-f','r-g','r-h','r-i','r-j']; masterySave(m); })(); startMasteryFlashcards()");
{ const ids = JSON.parse(run('JSON.stringify(quiz.items.map(v => v.q.id))'));
  const next = JSON.parse(run("JSON.stringify(masteryFlashPool('cp').filter(q => !loadMem()[q.id]).slice(0, 50).map(q => q.id))"));
  // No repeats (the user, 2026-12-03): the deck in its own order; a card answered before never comes back.
  assert.deepEqual(ids, next, 'the next 50 cards not answered yet, in deck order');
  assert(!ids.includes(tier0[2]), 'a card answered before never comes back, even missed and due'); }
assert(run('quiz.items.length') === 50 && run('quiz.items.every(v=>CPTQ_BY_ID.has(v.q.id))'), '50 Practice Test flashcards');
assert.deepEqual(JSON.parse(run("JSON.stringify(quiz.items.reduce((o,v)=>{const c=quiz.topicOf[v.q.id]; o[c]=(o[c]||0)+1; return o;},{}))")),
  Object.fromEntries(plan.steps.find(s => s.id === 'flashcards').topics.filter(t => t.need).map(t => [t.code, t.need])), 'each category gets its AAMC target, weak or not');
assert(run('quiz.items.every(v=>quiz.topicOf[v.q.id])'), 'every card counts toward one of the day\'s categories');
assert.equal(run('new Set(quiz.items.map(v=>v.q.id)).size'), 50, 'no card twice');
run('goHome()');

run("store.set(KEYS.mem, {}); store.set(KEYS.stats, {})");
// Nothing locks: the quiz starts before the flashcards are done (they are its goal, not a lock).
// Review before the quiz (the user, 2026-12-08: "Review before test taking is mandatory"): Start quiz first opens the
// studied card behind each question of the coming quiz; the quiz opens once each one is answered today.
el('page-notice').hidden = true; run('renderHome()'); assert.match(el('today-plan').innerHTML, /startPreQuiz\(\)/, 'TODAY: Review first');
run("startMasteryTest('daily')");
assert.equal(run('quiz.label'), 'Review before the quiz', 'Start quiz opens the review first');
assert.equal(run('quiz.items.length'), run('masteryPreQuizCards("cp").length'));
assert(run(`(() => { const set = masteryNextSet(masteryLoad(), 'cp'), want = new Set(masterySetItems(set).map(x => twinCardOf(x.view.q.twin)).filter(Boolean).map(c => c.id));
  const ids = quiz.items.map(v => v.q.id), warm = new Set(masteryWarmupCards('cp').map(c => c.id));
  return want.size > 0 && [...want].every(id => ids.includes(id)) && ids.every(id => want.has(id) || warm.has(id)); })()`), 'the review is the cards the coming quiz twins, then the high-yield warm-up');
run('quiz.items.forEach(v => masteryNoteAnswer(v.q, true)); goHome()');
assert.equal(run('masteryPreQuizLeft("cp").length'), 0, 'every review card answered');
run("startMasteryTest('daily')");
assert.equal(run('pq.mini && pq.mini.mastery'), 'daily', 'then the quiz starts, early (the flashcards are its goal, not a lock)'); run('stopPassageTimer(); pq.mini = null; goHome()');
run(`(() => { const m = masteryLoad(), row = masteryDayRow(m, 'cp'), p = masteryPlanNow(m);
  row.flashT = Object.fromEntries(p.steps.find(s => s.id === 'flashcards').topics.map(t => [t.code, t.need])); masterySave(m); })()`);
run('renderHome()'); assert.match(el('today-plan').innerHTML, /startMasteryTest\('daily'\)/, 'the quiz button shows once the flashcards are done too');
assert.equal(run("masteryPlanNow().steps.find(s => s.id === 'guided').done"), false, 'guided cards still open');
run("startMasteryTest('daily')"); assert.equal(run('pq.mini.mastery'), 'daily'); run('stopPassageTimer(); pq.mini = null; goHome()');
run(`(() => { const m = masteryLoad(), row = masteryDayRow(m, 'cp'); row.flashT = {}; row.guidedT = {}; row.lessonsN = 0; masterySave(m); })()`);
// A passage run on its own (a full-length's CARS passage) counts toward no TODAY step.
run('startPassage(EXAM_CARS[0])'); run('answerPassage(pq.views[0].ans)');
assert.equal(run('masteryLoad().days[localDay()].prac'), undefined, 'passage answers do not count toward TODAY'); run('goHome()');

// After the quiz (below goal): the follow-up reviews the quiz's misses and weak categories with flashcards (and
// guided cards, below); the quiz's missed card comes first; never practice passages.
// (A biology card, 2% of the AAMC discipline mix, gets no slot in a 5-card drill, so the missed card is a physics one.)
{ const miss = run("masteryFlashPool('cp').filter(q => masteryCategory(q) === '4C' && q.disc === 'physics' && q.tier !== 'rare').at(-1).id");
  run(`(() => { const m = masteryLoad(); m.tests.push({ subj: 'cp', day: localDay(), t: 2, kind: 'daily', correct: 12, total: 30, pct: 40, scaled: 120, version: 'cp_half_1', cats: { '4C': { c: 0, t: 3 } }, missIds: ['${miss}'] }); masterySave(m); })()`);
  run('renderHome()'); const html = el('today-plan').innerHTML;
  assert.match(html, /startMasteryFollowup\('flashcards'\)/); assert.match(html, /startMasteryFollowup\('guided'\)/); assert.doesNotMatch(html, /startMasteryFollowup\('passages'\)|Practice passages/);
  run("startMasteryFollowup('flashcards')");
  assert.equal(run('quiz.mastery'), 'followup'); assert.equal(run('activeScreen'), 'screen-quiz');
  // The weak category's cards first (all of them when it has fewer than the follow-up's 5), every card a Practice Test
  // flashcard.
  { const n4C = run("masteryFlashPool('cp').filter(q => masteryCategory(q) === '4C').length"), k = Math.min(5, n4C);
    assert(run("quiz.items.every(v => CPTQ_BY_ID.has(v.q.id))"), 'Practice Test flashcards only');
    assert.equal(run(`quiz.items.filter(v => masteryCategory(v.q) === '4C').length`), k, 'the quiz weak category\'s cards (' + k + ')'); }
  assert(run(`quiz.items.some(v => v.q.id === '${miss}')`), 'the quiz\'s missed card comes first');
  const flash0 = run('masteryPlanNow().steps.find(s=>s.id==="flashcards").progress');
  run('pick(quiz.items[0].ans)');
  assert.equal(run('masteryPlanNow().steps.find(s=>s.id==="flashcards").progress'), flash0, 'follow-up answers do not count toward step 1');
  assert.equal(run('masteryLoad().days[localDay()].fixQ'), 1);
  run('goHome()'); }

// ── Regressions from the code review ──
// 1.1: every card done but lessons short → "Continue" brings new cards, each with its lesson, never today's cards
// again (the user, 2026-11-30).
{ const d = run('localDay()'), pool = JSON.parse(run('JSON.stringify(masteryPracticePool("cp").map(q=>q.id))'));
  run(`(() => { const m = masteryLoad(); const row = masteryDayRow(m, 'cp'); const t = row.topics; row.guidedT = Object.fromEntries(masteryPlanNow().steps.find(s=>s.id==='guided').topics.map(x => [x.code, x.need])); row.lessonsN = 10;
    row.guidedIds = ${JSON.stringify(pool.slice(0, 20))}; row.lessonIds = ${JSON.stringify(pool.slice(0, 10))}; masterySave(m); })()`);
  let g = JSON.parse(run('JSON.stringify(masteryPlanNow().steps.find(s=>s.id==="guided"))'));
  assert(!g.done && g.progress === 20 && g.lessons === 10, 'stuck state: 20/20 cards, 10/20 lessons (C/P: up to 20 guided cards a day)');
  run('startMasteryGuided()');
  assert.equal(run('quiz.mastery'), 'guided', 'new Practice Exam cards, not a replay of today\'s');
  assert.match(run('quiz.label'), /another set/);
  run('while (quiz.items[quiz.idx].teachCur < teachOf(quiz.items[quiz.idx].q).length) teachStep(1); pick(quiz.items[0].ans)');
  g = JSON.parse(run('JSON.stringify(masteryPlanNow().steps.find(s=>s.id==="guided"))'));
  assert.equal(g.lessons, 11, 'finishing a lesson counts'); assert.equal(g.progress, 20, 'finishing lessons adds no cards');
  run('teachStep(0)'); // replaying a lesson on the same card never counts twice
  run('goHome()');
  // Cards 20/20 with lessons still open: Continue (finishes the lessons) and Another set, as on the flashcards.
  // (Continue's new card above counted beyond the set: back to exactly the set.)
  run(`(() => { const m = masteryLoad(); const row = masteryDayRow(m, 'cp'); row.lessonsN = 0; row.lessonIds = []; row.guidedT = Object.fromEntries(masteryPlanNow().steps.find(s=>s.id==='guided').topics.map(x => [x.code, x.need])); masterySave(m); })()`);
  run('renderHome()'); { const html = el('today-plan').innerHTML, gi = html.indexOf('Guided Practice Exam cards'), gs = html.slice(gi, html.indexOf('</li>', gi));
    assert.match(gs, /20 \/ 20 cards · 0 \/ 20 lessons/); assert.match(gs, /class="new-quiz-btn today-start" data-click="startMasteryGuided\(\)">Continue</, 'Continue stays the primary button');
    assert.match(gs, /data-click="startMasteryGuided\(true\)">Another set \(20\)</, 'Another set (20) beside it'); assert.doesNotMatch(gs, /more done today/, 'nothing beyond the set yet'); }
  el('page-notice').hidden = true; run('startMasteryGuided(true)');
  assert.equal(el('page-notice').hidden, true, 'no "This step is done" notice'); assert.equal(run('quiz.mastery'), 'guided'); assert.equal(run('quiz.items.length'), 20, 'a second set of 20');
  run('quiz.items.forEach(v => masteryNoteAnswer(v.q, true))'); run('goHome(); renderHome()');
  assert.equal(run('masteryPlanNow().steps.find(s=>s.id==="guided").extra'), 20, 'the second set counts beyond the set');
  { const html = el('today-plan').innerHTML, gi = html.indexOf('Guided Practice Exam cards'), gs = html.slice(gi, html.indexOf('</li>', gi));
    // Answers alone add nothing (the user, 2026-11-30: "count actual new cards, not repeated answers").
    assert.doesNotMatch(gs, /more done today/, 'tallies without new cards studied add nothing beyond the set'); assert.match(gs, /startMasteryGuided\(\)">Continue</); }
  // Different cards studied today count once each, beyond the set.
  run(`(() => { const mem = store.get(KEYS.mem, {}) || {}; masteryDeck('cp', 'guided').slice(0, 30).forEach(q => { mem[q.id] = { ...(mem[q.id] || {}), seen: 1, right: 1, last: Date.now() }; }); store.set(KEYS.mem, mem); })()`); run('renderHome()');
  { const html = el('today-plan').innerHTML, gi = html.indexOf('Guided Practice Exam cards'), gs = html.slice(gi, html.indexOf('</li>', gi)), x = run('masteryTodayN("cp", "guided")') - 20;
    assert.ok(x >= 10, 'at least 30 different cards today'); assert.match(gs, new RegExp('\\+' + x + ' more done today, beyond the set\\.'), 'different cards past the set, each once'); }
  // A step already done today starts another set (nothing locks).
  run(`(() => { const m = masteryLoad(); const row = masteryDayRow(m, 'cp'); row.flashT = Object.fromEntries(masteryPlanNow().steps.find(s=>s.id==='flashcards').topics.map(x => [x.code, x.need])); masterySave(m); })()`);
  el('page-notice').hidden = true; run("(() => { const m = masteryLoad(), r = masteryDayRow(m, masteryPlanNow().subj); r.rulesOk = ['r-a','r-b','r-c','r-d','r-e','r-f','r-g','r-h','r-i','r-j']; masterySave(m); })(); startMasteryFlashcards()");
  assert.equal(run('quiz.mastery'), 'flashcards', 'a done step starts another set'); assert.doesNotMatch(el('page-notice').hidden ? '' : el('page-notice').textContent, /done for today/); run('goHome()'); }
// 2.2: only the first answer to a card in a session counts toward the step.
{ run(`(() => { const m = masteryLoad(); const row = masteryDayRow(m, 'cp'); row.flashT = {}; masterySave(m); })()`);
  run("(() => { const m = masteryLoad(), r = masteryDayRow(m, masteryPlanNow().subj); r.rulesOk = ['r-a','r-b','r-c','r-d','r-e','r-f','r-g','r-h','r-i','r-j']; masterySave(m); })(); startMasteryFlashcards()"); const q0 = 'quiz.items[0].q';
  const before = run('Object.values(masteryLoad().days[localDay()].flashT||{}).reduce((a,b)=>a+b,0)');
  run(`masteryNoteAnswer(${q0}, false); masteryNoteAnswer(${q0}, true); masteryNoteAnswer(${q0}, true)`);
  assert.equal(run('Object.values(masteryLoad().days[localDay()].flashT||{}).reduce((a,b)=>a+b,0)') - before, 1, 're-asked card counted once');
  run('goHome()'); }
// Follow-up Practice Exam cards have their own mode: they count as follow-up practice, not toward step 3.
{ const before = JSON.parse(run('JSON.stringify(masteryPlanNow().steps.find(s=>s.id==="guided"))'));
  run(`(() => { const m = masteryLoad(); m.tests.push({ subj: 'cp', day: localDay(), t: 9, kind: 'daily', correct: 12, total: 30, pct: 40, scaled: 120, version: 'cp_half_2', cats: { '4C': { c: 0, t: 3 } } }); masterySave(m); })()`);
  run("startMasteryFollowup('guided')"); assert.equal(run('quiz.mastery'), 'followup');
  const fix0 = run('masteryLoad().days[localDay()].fixQ || 0');
  run('pick(quiz.items[0].ans)');
  const after = JSON.parse(run('JSON.stringify(masteryPlanNow().steps.find(s=>s.id==="guided"))'));
  assert.equal(after.progress, before.progress); assert.equal(after.lessons, before.lessons);
  assert.equal(run('masteryLoad().days[localDay()].fixQ') - fix0, 1);
  run('goHome()'); }
// Midnight: answers in a session started yesterday count toward yesterday.
{ const y = run('localDay(new Date(Date.now()-DAY))');
  run('startMasteryFlashcards(true)'); run(`quiz.masteryDay = '${y}'`);
  run('pick(quiz.items[0].ans)');
  assert(run(`Object.values(masteryLoad().days['${y}']?.flashT||{}).reduce((a,b)=>a+b,0)`) >= 1, 'counted on the day the session started');
  run('goHome()'); }
// 2.5: "Study my mistakes from this exam" builds a card set from the approved cards (it used the removed decks).
{ run(`examReviewState.attempt = { ei: 0, date: Date.now(), answers: FULL_EXAMS[0].sections.map(() => []), marked: [], orders: [], results: FULL_EXAMS[0].sections.map(() => ({ correct: 0, total: 1, pct: 0, scaled: 118 })) }`);
  run('studyExamMistakes()');
  assert.equal(run('activeScreen'), 'screen-quiz'); assert.equal(run('quiz.label'), 'Exam mistakes');
  assert(run('quiz.items.length') >= 15 && run('quiz.items.every(v => AQB_BY_ID.has(v.q.id) || FLQ_BY_ID.has(v.q.id))'), 'QBank and Practice Exam cards only');
  run('goHome()'); }
// 2.6: past days drop their card-id lists from the saved (synced) copy; today and yesterday keep them.
{ run(`(() => { const m = masteryLoad(); m.days['2026-01-01'] = { subj: 'cp', topics: ['5D'], seen: ['a','b'], guidedIds: ['a'], lessonIds: ['a'], pracUsed: ['p'], flashT: { '5D': 3 } }; masterySave(m); })()`);
  const old = JSON.parse(run(`JSON.stringify(masteryLoad().days['2026-01-01'])`));
  assert(!old.seen && !old.guidedIds && !old.lessonIds && !old.pracUsed && old.flashT['5D'] === 3, 'lists dropped, counts kept');
  assert(Array.isArray(JSON.parse(run('JSON.stringify(masteryLoad().days[localDay()].seen)'))), 'today keeps its lists'); }
console.log('TODAY steps passed: 3 daily steps after the diagnostic (no passage step); the Passages tab and C/P practice passages are gone; Practice Test flashcards only (no QBank) in the exact AAMC split, missed, due and weak sub-topics first; nothing locks (the quiz and every step run any time, as many sets as wanted); the follow-up uses flashcards and guided cards on the quiz misses and weak categories; lessons, first-answer counting, midnight and synced-list regressions.');

// ── January plan (the user, 2026-12-31): Day 1's eight hours, each notes, cards, then 10 new questions ──
{
  const J = JSON.parse(run('JSON.stringify(JANUARY)')), sets = JSON.parse(run('JSON.stringify(JANUARY_SETS)')), hours = J.flatMap(d => d.hours), ids = new Set();
  assert.deepEqual(sets.map(s => s.id).sort(), hours.map(h => h.id).sort(), 'every hour has its notes and quiz');
  const words = x => x.trim().split(/\s+/).length;
  for (const s of sets) {
    const h = hours.find(x => x.id === s.id), qs = [...s.passages.flatMap(p => p.questions), ...s.standalones], cars = s.subj === 'cars', spots = [0, 0, 0, 0];
    assert.equal(s.subj, h.subj); assert.equal(qs.length, 10, s.id); assert.equal(run(`masterySetItems(januarySet('${s.id}')).length`), 10, s.id + ' lays out all 10');
    assert(s.notes.length && s.notes.every(([t, l]) => t && l.length), s.id + ' has notes');
    s.passages.forEach(p => assert(cars ? words(p.passage) >= 457 : words(p.passage) >= 214 && words(p.passage) <= 303, s.id + ' passage at the real length: ' + words(p.passage)));
    const known = new Map(JSON.parse(run(`JSON.stringify(${cars ? '[]' : `masteryDeck('${s.subj}', 'flashcards').filter(q => ${JSON.stringify(h.cats)}.includes(masteryCategory(q))).map(q => [String(q.choices[q.ans]).toLowerCase().replace(/\\.$/, ''), q.id])`})`)));
    qs.forEach(q => {
      assert(!ids.has(q.id), 'one id each: ' + q.id); ids.add(q.id);
      assert(new Set(q.choices).size === 4 && q.ans >= 0 && q.ans < 4, q.id); spots[q.ans]++;
      assert(cars ? ['CMP', 'RWT', 'RBT'].includes(q.cat) : h.cats.includes(q.cat), q.id + ' is on this hour’s topics');
      assert(/\*\*Rule to reuse:\*\* \S/.test(q.exp) && /^1\. /.test(q.exp) && !/\bchoice [A-D]\b/.test(q.exp), q.id + ' explains itself');
      const twin = known.get(q.choices[q.ans].toLowerCase().replace(/\.$/, '')); if (twin) (globalThis.janSame = globalThis.janSame || []).push(q.id + ' = ' + twin + ' (' + q.choices[q.ans] + ')');
    });
    assert(Math.max(...spots) <= 4, s.id + ' spreads its answers: ' + spots);
  }
  assert.equal(ids.size, 80);
  if (globalThis.janSame) console.log('January answers also on a card: ' + globalThis.janSame.join('; '));
  // Today: hour 1 is next; its cards are on its topics, only first answers count, and misses join Fix your misses.
  run("store.set(KEYS.subjectPath, { current: 'ps' }); goHome()");
  assert.match(run('homeTodayHtml()'), /Final 30 days before your MCAT[\s\S]*Start here: Day 1, hour 1[\s\S]*data-click="openHour\('jan1_cp1'\)"[\s\S]*Or study one section/);
  assert.match(run('homeFinal30Html()'), /Start here · Day 1[\s\S]*openHour\('jan1_cp1'\)[\s\S]*Hours 1 to 4[\s\S]*Hour 5: take a break[\s\S]*Hours 6 to 9[\s\S]*openHour\('jan1_ps2'\)/);
  // The countdown uses the saved test date, else the plan's own.
  assert.equal(run('januaryTest().day'), '2027-01-29');
  assert.equal(JSON.parse(run("(() => { const old = store.get(KEYS.plan, null); store.set(KEYS.plan, { date: dpAddDays(localDay(), 3) }); const t = januaryTest(); old ? store.set(KEYS.plan, old) : store.del(KEYS.plan); return JSON.stringify(t); })()")).left, 3);
  // The hours' own cards (data/january-cards.js): whole, in no deck, and never a quiz answer given away.
  const own = JSON.parse(run('JSON.stringify(JANUARY_CARDS)')), quizAns = new Map(sets.map(s => [s.id, [...s.passages.flatMap(p => p.questions), ...s.standalones]]));
  assert.equal(own.length, 51); assert.equal(new Set(own.map(q => q.id)).size, 51); assert.equal(new Set(own.map(q => q.q)).size, 51);
  own.forEach(q => {
    const h = hours.find(x => x.id === q.hour); assert(h && h.cats.includes(q.aamc), q.id + ' is on its hour’s topics');
    assert(new Set(q.choices).size === 4 && q.ans >= 0 && q.ans < 4 && q.cut.length === 3 && q.cut.every(c => c.f && c.c[0] >= 0 && c.c[0] !== q.ans), q.id);
    assert(q.disc && q.tell.spot && /\*\*Rule to reuse:\*\* \S/.test(q.teach.at(-1).text) && /\*\*Correct: /.test(q.exp), q.id + ' explains itself');
    // Show me how: before answering, the idea, an example and a start (never the answer); after it, the working.
    const [idea, example, start] = q.teach, steps = JSON.parse(run(`JSON.stringify(lessonSteps(lookupQ('${q.id}')))`)), sol = steps.filter(s => /^\*\*Step \d/.test(s.text));
    assert(q.teach.length === 4 && /^\*\*The idea/.test(idea.text) && /^\*\*Example/.test(example.text) && example.calc.length >= 2 && /^\*\*Your turn/.test(start.text), q.id + ' teaches before answering');
    const answer = q.choices[q.ans].toLowerCase().replace(/\.$/, ''), shown = JSON.stringify([example, start]).toLowerCase();
    assert(/^[\d.]+ ?\S*$/.test(answer) ? !example.calc.at(-1).endsWith('= ' + q.choices[q.ans]) : !shown.includes(answer), q.id + ' does not give the answer away');
    assert(sol.length >= 2 && sol.every(s => s.calc.length) && sol.at(-1).calc.at(-1).includes('Answer: ' + q.choices[q.ans]), q.id + ' is solved step by step');
    assert(steps.at(-1).rule && steps.at(-2).strike.length === 3 && steps.indexOf(sol[0]) === 1, q.id + ' lesson order');
    assert.equal(run(`CPTQ.some(c => c.id === '${q.id}')`), false, q.id + ' is in no deck'); assert.equal(run(`lookupQ('${q.id}').q`), q.q);
    quizAns.get(q.hour).forEach(z => assert.notEqual(z.choices[z.ans].toLowerCase().replace(/\.$/, ''), q.choices[q.ans].toLowerCase().replace(/\.$/, ''), q.id + ' has the same answer as ' + z.id));
  });
  for (const h of hours) {
    const n = run(`januaryCards('${h.id}').length`); assert(h.pids ? n >= 10 && n <= 14 : n === h.n, h.id + ' cards: ' + n);
    if (!h.pids) { const list = JSON.parse(run(`JSON.stringify(januaryCards('${h.id}').map(q => q.id))`)); h.must.forEach(x => assert(list.includes(x), h.id + ' reviews ' + x)); own.filter(q => q.hour === h.id).forEach(q => assert(list.includes(q.id), h.id + ' reviews ' + q.id)); }
    run(`openHour('${h.id}')`); assert(el('results-body').innerHTML.includes('1. Read the notes') && el('results-body').innerHTML.includes(`startHourQuiz('${h.id}')`));
  }
  run("startHourCards('jan1_cp1')");
  // In an hour, a deck card's lesson gives the idea before it crosses out a choice; outside the hours nothing changes.
  const deckLessons = JSON.parse(run("JSON.stringify(CPTQ.map(q => ({ id: q.id, psg: !!q.passage, wrong: q.choices.filter((c, i) => i !== q.ans), steps: lessonSteps(q) })))"));
  deckLessons.forEach(c => { const idea = c.steps.findIndex(x => /^\*\*The idea/.test(x.text)), struck = c.steps.flatMap(x => x.strike || []);
    assert(idea >= 0 && idea <= 1 && c.steps.slice(0, idea).every(x => !x.strike) && c.steps.at(-1).rule && c.wrong.every(w => struck.includes(w)), c.id + ' lesson in an hour'); });
  assert.equal(run("(() => { const m = quiz.mastery, q = CPTQ.find(x => x.cut && x.cut.length && !x.passage); quiz.mastery = 'flashcards'; const t = lessonSteps(q)[0].text; quiz.mastery = m; return /Rule out at a glance/.test(t); })()"), true);
  assert.equal(run('quiz.items.length'), 30); assert.equal(run("quiz.items.every(v => ['5A', '4A'].includes(v.q.aamc))"), true);
  const [c1, c2] = JSON.parse(run('JSON.stringify(quiz.items.slice(0, 2).map(v => v.q.id))'));
  run('masteryNoteAnswer(quiz.items[0].q, false); masteryNoteAnswer(quiz.items[0].q, true); masteryNoteAnswer(quiz.items[1].q, true)');
  assert.equal(run("januaryRow('jan1_cp1').n"), 2); assert.equal(run("januaryCards('jan1_cp1').length"), 28);
  assert.equal(run(`januaryCards('jan1_cp1').some(q => ['${c1}', '${c2}'].includes(q.id))`), false, 'answered cards do not come back');
  assert.equal(run(`masteryGapCards('cp').some(q => q.id === '${c1}')`), true, 'a miss joins Fix your misses'); assert.equal(run(`masteryGapCards('cp').some(q => q.id === '${c2}')`), false);
  // The quiz: 7 of 10. It is kept apart from the section's tests, reopens, and its misses come back word for word.
  run("startHourQuiz('jan1_cp1')");
  assert.equal(run('pq.mini.mastery'), 'block'); assert.equal(run('pq.targetMs'), 16 * 60000);
  for (let i = 0; i < 10; i++) { run(`finishPassageAnswer(${i < 7 ? 'pq.views[pq.idx].ans' : '(pq.views[pq.idx].ans + 1) % 4'})`); if (i < 9) run('nextPassageQ()'); }
  run('finishSubjectMini()');
  assert.equal(run('masteryLoad().tests.length'), 0, 'no section score'); assert.equal(run("januaryResult('jan1_cp1').correct"), 7);
  const out = el('pp-question-box').innerHTML, bt = run("januaryResult('jan1_cp1').t");
  assert(out.includes('7 of 10') && out.includes('Retry missed (3)') && out.includes("openHour('jan1_cars1')") && !/goal|end-of-day/.test(out.split('Review every question')[0]), 'the hour’s own result page');
  assert.equal(run("masteryQuizMissCards(masteryLoad(), { subj: 'cp' }).length"), 3);
  run(`masteryReview(${bt}, 'missed')`); assert(el('results-body').innerHTML.includes('7 of 10'));
  assert.match(run('homeTodayHtml()'), /1 of 8 hours done/); assert.match(run('homeFinal30Html()'), /7 of 10/); assert.match(run('homeTodayHtml()'), /Start hour 2/);
  // Synced rows are checked.
  const bad = run(`JSON.stringify(masteryNormalize({ blocks: [{ kind: 'block', subj: 'cp', day: '2027-01-01', t: 1, correct: 1, total: 10, setId: '<b>' }], hours: { '<i>': { day: '2027-01-01' }, jan1_cp1: { day: '2027-01-01', seen: ['<b>'], n: '<b>' } } }))`);
  assert(!bad.includes('<'), 'nothing unchecked reaches the page');
  run('stopPassageTimer(); pq.mini = null; store.set(KEYS.subjectPath, {}); goHome()');
}
