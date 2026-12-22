// B/B Practice Test flashcards (data/bb-test-cards.js): one twin card per B/B question of AAMC Practice Exams 1, 3, 4,
// 5, 6 and the Sample Test (Q113–171), asked the AAMC way with new nouns and numbers. Same card shape as the C/P cards
// (data/cp-test-cards.js): one AAMC-length twin passage with its tables and graphs, shared by every card of that
// passage, Rule out cuts, a shortcut, an explanation, a
// step-by-step walkthrough (how) and a lesson (teach). TODAY's B/B flashcard step uses only these (masteryFlashPool).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const root = __dirname + '/..';
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(root + '/data/bb-test-cards.js', 'utf8').replace(/^const /mg, 'var '), ctx);
const CARDS = ctx.BB_TEST_CARDS;
assert(Array.isArray(CARDS) && CARDS.length >= 250, 'B/B cards: ' + (CARDS && CARDS.length));
const CATS = ['1A', '1B', '1C', '1D', '2A', '2B', '2C', '3A', '3B'];
const DISCS = ['biology', 'biochemistry', 'gen_chem', 'organic_chem'];
const SKILLS = ['SIRS 1', 'SIRS 2', 'SIRS 3', 'SIRS 4'];
const REF = /^(pe[13456]|st)-bb:(1[1-6]\d|17[01])$/;
const ids = new Set();
for (const c of CARDS) {
  const w = (c.id || '?') + ': ';
  assert(/^bbt-(pe[13456]|st)-\d{3}[a-z]$/.test(c.id) && !ids.has(c.id), w + 'id'); ids.add(c.id);
  assert(CATS.includes(c.aamc) && DISCS.includes(c.disc) && SKILLS.includes(c.skill), w + 'aamc / disc / skill');
  assert(typeof c.s === 'string' && c.s && typeof c.method === 'string' && c.method.trim(), w + 'topic and method');
  assert(Array.isArray(c.twinOf) && c.twinOf.length >= 1 && c.twinOf.every(r => REF.test(r)), w + 'twinOf');
  assert(Array.isArray(c.from) && c.from.length >= 1 && c.from.every(r => REF.test(String(r).split('#')[0])), w + 'from');
  assert(typeof c.q === 'string' && c.q.trim().length > 10, w + 'stem');
  assert(Array.isArray(c.choices) && c.choices.length === 4 && new Set(c.choices).size === 4 && c.choices.every(x => typeof x === 'string' && x.trim()), w + '4 different choices');
  assert(Number.isInteger(c.ans) && c.ans >= 0 && c.ans < 4, w + 'answer');
  const passage = typeof c.passage === 'string' ? c.passage : '';
  if (c.pid) assert(passage.length > 80, w + 'a passage question carries its twin passage');
  // Rule out: every wrong choice is cut, the key never.
  assert(Array.isArray(c.cut) && c.cut.length >= 1, w + 'cuts');
  const cut = new Set(c.cut.flatMap(x => x.c));
  assert(!cut.has(c.ans) && [0, 1, 2, 3].filter(i => i !== c.ans).every(i => cut.has(i)), w + 'cuts strike the 3 wrong choices, never the key');
  assert(c.cut.every(x => typeof x.f === 'string' && x.f.trim() && x.f.split(/\s+/).length <= 8), w + 'each cut is a short fact');
  assert(c.fast && typeof c.fast.how === 'string' && c.fast.how.trim(), w + 'shortcut');
  assert(typeof c.exp === 'string' && c.exp.includes('**Answer:**') && c.exp.includes('**Correct:'), w + 'explanation');
  // Walkthrough: highlights quote the passage; each wrong choice is struck once.
  assert(c.how && Array.isArray(c.how.steps) && c.how.steps.length >= 2, w + 'walkthrough');
  for (const st of c.how.steps) if (st.hl) assert(passage.includes(st.hl), w + 'highlight is in the passage: ' + st.hl);
  const struck = c.how.steps.flatMap(st => st.strike || []);
  assert(struck.every(s => c.choices.includes(s) && s !== c.choices[c.ans]), w + 'struck choices are wrong choices');
  assert(Array.isArray(c.teach) && c.teach.length >= 1 && c.teach.every(t => typeof t.text === 'string'), w + 'lesson');
  for (const t of c.teach) for (const mk of t.marks || []) assert(passage.includes(mk.t), w + 'lesson mark is in the passage: ' + mk.t);
}
// Figures (v3.13): the app's table, line, bar and SVG formats. A card's chart is the figure its question reads;
// figures are the passage's other figures, shown in the passage box.
function figOk(f, w) {
  assert(f && typeof f === 'object' && typeof f.caption === 'string' && f.caption.trim(), w + 'figure caption');
  if (f.type === 'svg') {
    assert(typeof f.svg === 'string' && /^<svg[\s\S]*<\/svg>$/.test(f.svg) && !/<script|<foreignObject|\son\w+\s*=|javascript:|href=/i.test(f.svg), w + 'safe SVG');
    assert(typeof f.alt === 'string' && f.alt.trim(), w + 'SVG alt text');
  } else if (f.type === 'line' || f.type === 'bar') {
    for (const a of [f.y, ...(f.type === 'line' ? [f.x] : [])]) assert(a && typeof a.label === 'string' && a.min < a.max && a.step > 0, w + 'axis');
    assert(Array.isArray(f.series) && f.series.length >= 1 && f.series.length <= 4 && f.series.every(s => typeof s.name === 'string'), w + 'series');
    if (f.type === 'line') assert(f.series.every(s => Array.isArray(s.points) && s.points.length >= (s.line === 'none' ? 1 : 2) && s.points.every(p => p.length === 2 && p.every(Number.isFinite))), w + 'line points');
    else assert(Array.isArray(f.categories) && f.categories.length >= 1 && f.series.every(s => Array.isArray(s.values) && s.values.length === f.categories.length && s.values.every(Number.isFinite)), w + 'bar values');
  } else {
    assert(Array.isArray(f.columns) && f.columns.length >= 2 && Array.isArray(f.rows) && f.rows.length >= 1 && f.rows.every(r => Array.isArray(r) && r.length === f.columns.length), w + 'table rows fit the columns');
  }
}
const LABEL = /^(Table|Figure|Scheme) \d+/;
const sctx = vm.createContext({});
vm.runInContext(fs.readFileSync(root + '/data/structures.js', 'utf8').replace(/^const /mg, 'var '), sctx);
vm.runInContext(fs.readFileSync(root + '/data/choice-pics.js', 'utf8').replace(/^const /mg, 'var ') + ';Object.assign(STRUCT_SVG, CHOICE_SVG);', sctx);
for (const c of CARDS) for (const n of [...[].concat(c.fig == null ? [] : c.fig), ...(c.choiceFigs || [])]) assert(sctx.STRUCT_SVG && sctx.STRUCT_SVG[n], c.id + ': molecule drawing exists: ' + n);
for (const c of CARDS) assert(c.choiceFigs == null || (Array.isArray(c.choiceFigs) && c.choiceFigs.length === 4), c.id + ': one drawing per choice');
const byPid = new Map();
for (const c of CARDS) {
  const w = c.id + ': ', figs = [...(c.chart ? [c.chart] : []), ...(Array.isArray(c.figures) ? c.figures : [])];
  assert(c.figures == null || (Array.isArray(c.figures) && c.figures.length >= 1), w + 'figures is a non-empty list');
  if (c.figures) assert(c.pid, w + 'passage figures need a passage');
  figs.forEach(f => figOk(f, w));
  for (const st of c.how.steps) if (st.graph) assert(c.chart && (c.chart.type === 'line' || c.chart.type === 'bar'), w + 'graph highlights need a line or bar chart');
  if (/\b(graph|diagram|figure|table)\b/i.test(c.q)) assert(figs.length, w + 'a stem about a figure shows one');
  if (!c.pid) continue;
  // Labeled figures (Table 1, Figure 1) belong to the passage; an unlabeled chart belongs to this question only.
  assert((c.figures || []).every(f => LABEL.test(f.caption)), w + 'passage figures are labeled (Table 1, Figure 1)');
  const labels = figs.map(f => (f.caption.match(LABEL) || [''])[0]).filter(Boolean);
  assert(new Set(labels).size === labels.length, w + 'each passage figure is labeled once');
  for (const l of labels) assert(c.passage.includes(l), w + 'the passage points to ' + l);
  const key = JSON.stringify([c.passage, labels.slice().sort()]);
  if (!byPid.has(c.pid)) byPid.set(c.pid, key);
  assert.equal(key, byPid.get(c.pid), w + 'every card of ' + c.pid + ' shares one passage and one figure set');
}
assert(CARDS.filter(c => c.chart || c.figures).length >= 150, 'B/B cards show the AAMC tables and graphs');
// 🔍 Spot the tell (2026-11-29): the clue that gives the answer away, short and plain, naming one of the six moves.
const MOVES = ['ratio', 'steps', 'powers', 'units', 'keyword', 'data'];
for (const c of CARDS) if (c.tell != null) assert(typeof c.tell.spot === 'string' && c.tell.spot.trim() && c.tell.spot.split(/\s+/).length <= 10 && typeof c.tell.why === 'string' && c.tell.why.trim() && c.tell.why.split(/\s+/).length <= 22 && MOVES.includes(c.tell.move), c.id + ': tell is a short spot, a short why and one of the moves');
assert(CARDS.filter(c => c.tell).length >= CARDS.length * 0.9, 'most B/B cards carry a tell');
// B/B tests (2026-11-29): a 59-question diagnostic (twin of the Sample Test) and six daily quizzes (halves of Practice
// Exams 1, 3 and 4: 30 + 29 questions, two halves make an untimed section). Every question twins one B/B flashcard.
{
  const sctx2 = vm.createContext({});
  vm.runInContext(['bb-diagnostic', 'bb-pool'].map(f => fs.readFileSync(root + '/data/' + f + '.js', 'utf8').replace(/^const /mg, 'var ')).join('\n'), sctx2);
  const DIAG = sctx2.BB_DIAG, POOL = sctx2.BB_POOL, twins = new Set(CARDS.flatMap(c => c.twinOf));
  assert(DIAG && DIAG.id === 'bb_diag1' && Array.isArray(POOL) && POOL.length === 6, 'B/B diagnostic and six quizzes');
  const seenQ = new Set();
  for (const set of [DIAG, ...POOL]) {
    const byId = new Map(set.passages.map(p => [p.id, p]));
    let n = 0, sa = 0;
    for (const step of set.order) { if (typeof step === 'number') { n += step; sa += step; } else { assert(byId.has(step), set.id + ': passage ' + step); n += byId.get(step).questions.length; } }
    assert.equal(sa, set.standalones.length, set.id + ': stand-alones match the order');
    assert(set === DIAG ? n === 59 : n === 30 || n === 29, set.id + ': ' + n + ' questions');
    for (const p of set.passages) {
      assert(typeof p.passage === 'string' && p.passage.split(/\s+/).length >= 120 && p.questions.length >= 3, set.id + ' ' + p.id + ': an AAMC-length passage with its questions');
      for (const f of p.figures || []) { figOk(f, p.id + ': '); assert(p.passage.includes((f.caption.match(LABEL) || [''])[0]), p.id + ': the passage points to ' + f.caption.slice(0, 9)); }
    }
    for (const q of [...set.passages.flatMap(p => p.questions), ...set.standalones]) {
      const w = set.id + ' ' + q.id + ': ';
      assert(!seenQ.has(q.id), w + 'unique id'); seenQ.add(q.id);
      assert(twins.has(q.twin), w + 'twins a studied B/B card');
      assert(Array.isArray(q.choices) && q.choices.length === 4 && new Set(q.choices).size === 4 && Number.isInteger(q.ans) && q.ans >= 0 && q.ans < 4, w + '4 choices and a key');
      assert(CATS.includes(q.cat) && SKILLS.includes(q.skill), w + 'category and skill');
      assert(/\*\*Rule to reuse:\*\*/.test(q.exp), w + 'explanation ends with the rule');
      if (q.chart) figOk(q.chart, w);
    }
  }
}// The AAMC B/B mix: every category is present.
for (const cat of CATS) assert(CARDS.some(c => c.aamc === cat), 'category ' + cat + ' has cards');
// Gap cards (2026-12-05): stand-alone cards for B/B outline topics the twins miss. Same card shape, no passage, no twin.
{
  const GAP = ctx.BB_GAP_CARDS, gids = new Set();
  assert(Array.isArray(GAP) && GAP.length >= 20, 'B/B gap cards');
  for (const c of GAP) {
    const w = c.id + ': ';
    assert(/^bbt-gap-\d{2,3}$/.test(c.id) && !gids.has(c.id) && !ids.has(c.id), w + 'id'); gids.add(c.id);
    assert(CATS.includes(c.aamc) && DISCS.includes(c.disc) && SKILLS.includes(c.skill) && c.method && c.s, w + 'aamc / disc / skill / method');
    assert(!c.passage && !c.pid && !c.figures, w + 'no passage');
    assert(!/\b(Figure|Table) \d|\bpassage\b/i.test(c.q), w + 'a card with no passage never points to one');
    assert(Array.isArray(c.choices) && c.choices.length === 4 && new Set(c.choices).size === 4 && Number.isInteger(c.ans) && c.ans >= 0 && c.ans < 4, w + 'choices and key');
    const cut = new Set(c.cut.flatMap(x => x.c));
    assert(!cut.has(c.ans) && [0, 1, 2, 3].filter(i => i !== c.ans).every(i => cut.has(i)) && c.cut.every(x => x.f.split(/\s+/).length <= 8), w + 'cuts');
    assert(c.exp.includes('**Answer:**') && c.exp.includes('**Correct: ' + c.choices[c.ans] + '**'), w + 'explanation');
    assert(c.how.steps.flatMap(st => st.strike || []).every(s => c.choices.includes(s) && s !== c.choices[c.ans]), w + 'struck choices are wrong choices');
    assert(/^\*\*Rule to reuse:\*\*/.test(c.teach.at(-1).text), w + 'lesson ends with the rule');
    assert(c.tell && c.tell.spot.split(/\s+/).length <= 10 && c.tell.why.split(/\s+/).length <= 22 && MOVES.includes(c.tell.move), w + 'tell');
  }
}
// Card pictures (data/bb-pics.js, 2026-12-07: "a picture says 1,000 words"): every B/B card, gap cards too, has one
// drawing of a known kind, drawn by cardPic in js/app.js. A setup picture (q: true) never shows the answer.
vm.runInContext(fs.readFileSync(root + '/data/bb-pics.js', 'utf8').replace(/^const /mg, 'var '), ctx);
const PICS = ctx.BB_PICS;
const picIds = [...CARDS, ...(ctx.BB_GAP_CARDS || [])].map(c => c.id).sort();
assert.deepEqual(Object.keys(PICS).sort(), picIds, 'one picture per B/B card');
const appSrc = fs.readFileSync(root + '/js/app.js', 'utf8').replace(/\r\n/g, '\n');
const PIC_END = "console.error('card picture', e); return ''; }\n}";
const picSrc = appSrc.slice(appSrc.indexOf('// ── Card pictures'), appSrc.indexOf(PIC_END) + PIC_END.length);
const pctx = vm.createContext({ BB_PICS: PICS, console, esc: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') });
vm.runInContext(picSrc.replace(/^const /mg, 'var ').replace(/^let /mg, 'var ') + '\nthis.cardPic = cardPic; this.PIC_KINDS = PIC_KINDS;', pctx);
for (const [id, p] of Object.entries(PICS)) {
  assert(pctx.PIC_KINDS[p.k], id + ': picture kind ' + p.k);
  const a = pctx.cardPic({ id }, 'a');
  assert(a.startsWith('<figure class="card-pic card-pic-a">') && !/NaN|undefined/.test(a), id + ': answer picture draws');
  const q = pctx.cardPic({ id }, 'q');
  assert.equal(!!q, !!p.q, id + ': setup picture only when marked q');
  if (q) for (const secret of [p.res, p.out, p.note].filter(Boolean)) assert(!q.includes(pctx.esc(secret)), id + ': setup picture hides the answer');
}
// Flip it (data/bb-flips.js, 2026-12-07): one short line per card, keyed by a real B/B card id, shown under the answer.
vm.runInContext(fs.readFileSync(root + '/data/bb-flips.js', 'utf8').replace(/^const /mg, 'var '), ctx);
const FLIPS = ctx.BB_FLIPS;
assert(Object.keys(FLIPS).length >= 200 && Object.entries(FLIPS).every(([id, f]) => picIds.includes(id) && typeof f === 'string' && f.length > 10 && f.length <= 120), 'flip lines: real card ids, one short line each');
assert(appSrc.includes("cardPic(view.q, 'a') + flipBox(view.q) + (isLessonCard") && appSrc.includes("cardPic(view.q, 'a') + flipBox(view.q) + howBox"), 'flip line shown under the answer');
console.log('B/B Practice Test flashcards: ' + CARDS.length + ' cards, ' + new Set(CARDS.map(c => c.method)).size + ' methods, ' + Object.keys(PICS).length + ' pictures');
