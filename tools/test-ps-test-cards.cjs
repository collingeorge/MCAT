// P/S Practice Test flashcards (data/ps-test-cards.js): one twin card per P/S question of AAMC Practice Exams 1, 3, 4,
// 5, 6 and the Sample Test (Q172–230), asked the AAMC way with new nouns and numbers. Same card shape as the C/P cards
// (data/cp-test-cards.js): one AAMC-length twin passage with its tables and graphs, shared by every card of that
// passage, Rule out cuts, a shortcut, an explanation, a
// step-by-step walkthrough (how) and a lesson (teach). TODAY's P/S flashcard step uses only these (masteryFlashPool).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const root = __dirname + '/..';
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(root + '/data/ps-test-cards.js', 'utf8').replace(/^const /mg, 'var '), ctx);
const CARDS = ctx.PS_TEST_CARDS;
assert(Array.isArray(CARDS) && CARDS.length >= 250, 'P/S cards: ' + (CARDS && CARDS.length));
const CATS = ['6A', '6B', '6C', '7A', '7B', '7C', '8A', '8B', '8C', '9A', '9B', '10A'];
const DISCS = ['psychology', 'sociology', 'biology', 'biochemistry'];
const SKILLS = ['SIRS 1', 'SIRS 2', 'SIRS 3', 'SIRS 4'];
const REF = /^(pe[13456]|st)-ps:(17[2-9]|1[89]\d|2[0-2]\d|230)$/;
const ids = new Set();
for (const c of CARDS) {
  const w = (c.id || '?') + ': ';
  assert(/^pst-(pe[13456]|st)-\d{3}[a-z]$/.test(c.id) && !ids.has(c.id), w + 'id'); ids.add(c.id);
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
  // P/S scenarios use everyday words (a restaurant table), so only a labeled table counts.
  if (/\b(graph|diagram|figure)\b|\bTable \d/i.test(c.q)) assert(figs.length, w + 'a stem about a figure shows one');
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
assert(CARDS.filter(c => c.chart || c.figures).length >= 100, 'P/S cards show the AAMC tables and graphs (P/S passages use fewer figures than B/B)');
// 🔍 Spot the tell (2026-11-29): the clue that gives the answer away, short and plain, naming one of the six moves.
const MOVES = ['ratio', 'steps', 'powers', 'units', 'keyword', 'data'];
for (const c of CARDS) if (c.tell != null) assert(typeof c.tell.spot === 'string' && c.tell.spot.trim() && c.tell.spot.split(/\s+/).length <= 10 && typeof c.tell.why === 'string' && c.tell.why.trim() && c.tell.why.split(/\s+/).length <= 22 && MOVES.includes(c.tell.move), c.id + ': tell is a short spot, a short why and one of the moves');
assert(CARDS.filter(c => c.tell).length >= CARDS.length * 0.9, 'most P/S cards carry a tell');
// Gap cards (the user, 2026-12-21): AAMC's P/S content outline beyond what the six tests asked, and the topics missed on
// Practice Exam 2 (pe2). Same card shape; each carries its own picture (pic) and no twin.
const GAP = ctx.PS_GAP_CARDS;
{
  const gids = new Set(), methods = new Set(), byP = new Map(), words = s => s.trim().split(/\s+/).length;
  assert(Array.isArray(GAP) && GAP.length >= 200, 'P/S gap cards: ' + (GAP && GAP.length));
  for (const c of GAP) {
    const w = c.id + ': ', passage = c.passage || '';
    assert(/^pst-gap-\d{3}$/.test(c.id) && !gids.has(c.id) && !ids.has(c.id), w + 'id'); gids.add(c.id);
    assert(CATS.includes(c.aamc) && DISCS.includes(c.disc) && SKILLS.includes(c.skill) && c.s && c.method && !methods.has(c.method), w + 'aamc / disc / skill / its own method'); methods.add(c.method);
    assert(c.from.length === 0 && c.twinOf.length === 0, w + 'no twin, so the yield counts stay the six tests');
    assert(c.pe2 == null || (Number.isInteger(c.pe2) && c.pe2 >= 172 && c.pe2 <= 230), w + 'pe2');
    assert(c.choices.length === 4 && new Set(c.choices).size === 4 && Number.isInteger(c.ans) && c.ans >= 0 && c.ans < 4 && c.choices.every(x => typeof x === 'string' && x.trim()), w + 'choices and key');
    const cut = new Set(c.cut.flatMap(x => x.c));
    assert(!cut.has(c.ans) && [0, 1, 2, 3].filter(i => i !== c.ans).every(i => cut.has(i)) && c.cut.every(x => x.f.trim() && words(x.f) <= 12), w + 'cuts');
    assert(c.exp.includes('**Answer:**') && c.exp.includes('**Correct: ' + c.choices[c.ans] + '**') && c.choices.filter((x, i) => i !== c.ans).every(x => c.exp.includes('**Incorrect: ' + x + '**')) && !/undefined|\?\.|\.\./.test(c.exp), w + 'explanation');
    assert(c.how.steps.flatMap(st => st.strike || []).length === 3 && c.how.steps.flatMap(st => st.strike || []).every(s => c.choices.includes(s) && s !== c.choices[c.ans]), w + 'struck choices are the wrong choices');
    for (const st of c.how.steps) if (st.hl) assert(passage.includes(st.hl), w + 'highlight is in the passage');
    assert(/^\*\*Rule to reuse:\*\*/.test(c.teach.at(-1).text), w + 'lesson ends with the rule');
    assert(c.tell && words(c.tell.spot) <= 10 && words(c.tell.why) <= 22 && MOVES.includes(c.tell.move), w + 'tell');
    assert(c.pic && c.pic.k === 'label' && c.pic.big && c.pic.sub, w + 'picture');
    if (!c.pid) { assert(!passage && !c.figures && !/\b(Figure|Table) \d|\bpassage\b/i.test(c.q), w + 'a card with no passage never points to one'); continue; }
    { const n = words(passage); assert(n >= 250 && n <= 370, w + 'a passage of AAMC length: ' + n + ' words'); } (c.figures || []).forEach(f => figOk(f, w));
    for (const f of c.figures || []) assert(LABEL.test(f.caption) && passage.includes(f.caption.match(LABEL)[0]), w + 'the passage points to its table');
    const key = JSON.stringify([passage, c.figures]); if (!byP.has(c.pid)) byP.set(c.pid, key); assert.equal(key, byP.get(c.pid), w + 'one passage per set');
  }
  // Like the exam (the user, 2026-12-21): about 3 of 4 cards on a passage, at least 4 questions to each passage.
  { const n = {}; GAP.forEach(c => { if (c.pid) n[c.pid] = (n[c.pid] || 0) + 1; }); const on = Object.values(n).reduce((a, b) => a + b, 0); assert(on / GAP.length >= 0.7, 'P/S gap cards on a passage: ' + on); assert(Object.values(n).every(x => x >= 4), 'at least 4 questions a passage'); }
  for (const cat of CATS) assert(GAP.some(c => c.aamc === cat && c.pre), 'category ' + cat + ' has a gap card in the set before a practice test');
  assert(new Set(GAP.filter(c => c.pe2 && !c.pe2Right).map(c => c.pe2)).size === 29, 'all 29 topics missed on Practice Exam 2');
  assert(new Set(GAP.filter(c => c.pe2).map(c => c.pe2)).size === 59, 'all 59 Practice Exam 2 questions have a card');
  // AAMC's outline: each of these is in at least one P/S card.
  const text = [...CARDS, ...GAP].map(c => [c.passage, c.q, ...c.choices, c.exp].join(' ').toLowerCase());
  for (const term of ['difference threshold', 'signal detection', 'feature detection', 'parallel processing', 'top-down', 'basilar', 'gate control', 'olfact', 'pheromone', 'vestibular', 'divided attention', 'accommodation', 'proximal', 'crystallized', 'algorithm', 'mental set', 'availability', 'spearman', 'gardner', 'circadian', 'narcolepsy', 'hypnosis', 'activation-synthesis', 'depressant', 'opioid', 'nucleus accumbens', 'spacing', 'self-reference', 'encoding specificity', 'retroactive', 'anterograde', 'potentiation', 'nativist', 'broca', 'yerkes', 'primary appraisal', 'reflex arc', 'norepinephrine', 'basal ganglia', 'cortisol', 'heritab', 'temperament', 'epigenetic', 'teratogen', 'humanistic', 'reciprocal determinism', 'biopsychosocial', 'diathesis', 'compulsion', 'posttraumatic', 'conversion', 'bipolar', 'negative symptom', 'dissociative', 'borderline', 'alzheimer', 'drive reduction', 'foot-in-the-door', 'folkway', 'normative', 'obedience', 'mass hysteria', 'differential association', 'spontaneous recovery', 'variable-interval', 'negative punishment', 'instinctive drift', 'peripheral', 'generalized other', 'foreclosure', 'postconventional', 'just-world', 'halo', 'relativism', 'role exit', 'oligarchy', 'mcdonaldization', 'ambivalent', 'game theory', 'inclusive fitness', 'exchange', 'feminist', 'teacher expectancy', 'endogamy', 'sect', 'secularization', 'rational-legal', 'socialism', 'illness experience', 'organic solidarity', 'culture lag', 'counterculture', 'diffusion', 'ageism', 'racialization', 'malthus', 'demographic transition', 'pyramid', 'fertility rate', 'push factor', 'relative deprivation', 'resource mobilization', 'gentrification', 'dependency ratio', 'residential segregation', 'environmental justice', 'food desert', 'false consciousness', 'prestige', 'absolute poverty', 'social exclusion', 'intragenerational', 'periphery'])
    assert(text.some(x => x.includes(term)), 'AAMC outline topic has a card: ' + term);
}
// The 399-card deck (the user, 2026-12-21): 191 cards are retired; each has a kept card on the same idea, and the kept
// cards still cover every question of the 7 AAMC tests and every content category.
{
  const R = ctx.PS_RETIRED, all = [...CARDS, ...GAP], known = new Set(all.map(c => c.id)), kept = all.filter(c => !R[c.id]);
  assert(Object.keys(R).length === 191 && kept.length === 399, 'P/S study deck: ' + kept.length);
  for (const [id, k] of Object.entries(R)) assert(known.has(id) && known.has(k) && !R[k], id + ': its stand-in is a kept card');
  const reach = new Set([...kept, ...Object.keys(R).filter(id => R[id]).map(id => all.find(c => c.id === id))].flatMap(c => [...c.twinOf, ...(c.pe2 ? ['pe2-ps:' + c.pe2] : [])]));
  assert.equal(reach.size, 7 * 59, 'every question of the 7 tests');
  for (const cat of CATS) assert(kept.some(c => c.aamc === cat && c.pre), 'category ' + cat + ' stays in the set before a practice test');
}
// P/S tests (2026-11-29): a 59-question diagnostic (twin of the Sample Test) and six daily quizzes (halves of Practice
// Exams 1, 3 and 4: 30 + 29 questions, two halves make an untimed section). Every question twins one P/S flashcard.
{
  const sctx2 = vm.createContext({});
  vm.runInContext(['ps-diagnostic', 'ps-pool'].map(f => fs.readFileSync(root + '/data/' + f + '.js', 'utf8').replace(/^const /mg, 'var ')).join('\n'), sctx2);
  const DIAG = sctx2.PS_DIAG, POOL = sctx2.PS_POOL, twins = new Set(CARDS.flatMap(c => c.twinOf));
  assert(DIAG && DIAG.id === 'ps_diag1' && Array.isArray(POOL) && POOL.length === 6, 'P/S diagnostic and six quizzes');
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
      assert(twins.has(q.twin), w + 'twins a studied P/S card');
      assert(Array.isArray(q.choices) && q.choices.length === 4 && new Set(q.choices).size === 4 && Number.isInteger(q.ans) && q.ans >= 0 && q.ans < 4, w + '4 choices and a key');
      assert(CATS.includes(q.cat) && SKILLS.includes(q.skill), w + 'category and skill');
      assert(/\*\*Rule to reuse:\*\*/.test(q.exp), w + 'explanation ends with the rule');
      if (q.chart) figOk(q.chart, w);
    }
  }
}// The AAMC P/S mix: every category is present.
for (const cat of CATS) assert(CARDS.some(c => c.aamc === cat), 'category ' + cat + ' has cards');
// Card pictures for C/P, P/S (v3.72) and CARS (v3.73) ( data/cp-pics.js and data/ps-pics.js, the same kinds as B/B's data/bb-pics.js):
// every C/P, P/S and CARS card has one drawing that draws with cardPic in js/app.js, shown after answering only.
{
  const pctx0 = vm.createContext({});
  vm.runInContext(fs.readFileSync(root + '/data/cp-test-cards.js', 'utf8').replace(/^const /mg, 'var '), pctx0);
  vm.runInContext(fs.readFileSync(root + '/data/cars-test-cards.js', 'utf8').replace(/^const /mg, 'var '), pctx0);
  for (const [file, name, cards] of [['cp-pics.js', 'CP_PICS', pctx0.CP_TEST_CARDS], ['ps-pics.js', 'PS_PICS', CARDS], ['cars-pics.js', 'CARS_PICS', pctx0.CARS_TEST_CARDS]]) {
    vm.runInContext(fs.readFileSync(root + '/data/' + file, 'utf8').replace(/^const /mg, 'var '), pctx0);
    const PICS = pctx0[name];
    assert.deepEqual(Object.keys(PICS).sort(), Array.from(cards, c => c.id).sort(), 'one picture per card: ' + file);
    const appSrc = fs.readFileSync(root + '/js/app.js', 'utf8').replace(/\r\n/g, '\n');
    const PIC_END = "console.error('card picture', e); return ''; }\n}";
    const picSrc = appSrc.slice(appSrc.indexOf('// ── Card pictures'), appSrc.indexOf(PIC_END) + PIC_END.length);
    const pctx = vm.createContext({ [name]: PICS, console, esc: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') });
    vm.runInContext(picSrc.replace(/^const /mg, 'var ').replace(/^let /mg, 'var ') + '\nthis.cardPic = cardPic; this.PIC_KINDS = PIC_KINDS;', pctx);
    for (const [id, p] of Object.entries(PICS)) {
      assert(pctx.PIC_KINDS[p.k], id + ': picture kind ' + p.k);
      const a = pctx.cardPic({ id }, 'a');
      assert(a.startsWith('<figure class="card-pic card-pic-a">') && !/NaN|undefined/.test(a), id + ': answer picture draws');
      assert(!p.q && !pctx.cardPic({ id }, 'q'), id + ': no setup picture');
    }
  }
}
// Exam wording (the user, 2026-12-20): never easier than the test. Passages, stems and choices use the exam's terms; the
// plain meaning belongs in the explanation only. These are the simplified words the v3.81 pass removed.
{
  const PLAIN = /\b(good|bad) (outcome|event|result)s?\b|\b(feeling|thinking) skills?\b|\bbrain scans?\b|\bfake\b|\bmade-up\b|\bspeeding up\b|\bmistaken reading\b|\bone-by-one\b|\ball-at-once\b/i;
  const sctx3 = vm.createContext({});
  vm.runInContext(['ps-diagnostic', 'ps-pool'].map(f => fs.readFileSync(root + '/data/' + f + '.js', 'utf8').replace(/^const /mg, 'var ')).join('\n'), sctx3);
  const texts = [...CARDS, ...GAP].map(c => [c.id, [c.passage, c.q, ...c.choices]]);
  for (const set of [sctx3.PS_DIAG, ...sctx3.PS_POOL]) {
    for (const p of set.passages) texts.push([p.id, [p.passage]]);
    for (const q of [...set.passages.flatMap(p => p.questions), ...set.standalones]) texts.push([q.id, [q.q, ...q.choices]]);
  }
  for (const [id, parts] of texts) { const m = parts.filter(Boolean).join(' ').match(PLAIN); assert(!m, id + ': exam term, not the plain word: ' + (m && m[0])); }
  // A retest question sends the student to the passage's finding; it never names the old and new groups side by side
  // as if both were to be compared (the user, 2026-12-21).
  for (const [id, parts] of texts) for (const s of parts.filter(Boolean)) assert(!/finding about heterosexual/i.test(s), id + ': points to the finding, not to two groups');
  for (const id of ['pst-pe4-206a', 'p_psq6_2_q3']) assert(/^The passage reports a finding/.test(texts.find(t => t[0] === id)[1].find(s => s && /same-sex marriage\b/.test(s) && /finding/.test(s))), id + ': points to the passage');
  const all = texts.flatMap(t => t[1]).filter(Boolean).join(' ');
  for (const term of ['negative outcome', 'positive outcome', 'affective', 'aversive', 'neuroimaging', 'hypothetical', 'dispositional']) assert(all.includes(term), 'exam term used: ' + term);
}
// Picture answers (the user, 2026-12-21): "training for something textually is different than visually". These AAMC
// questions have pictures as their answer choices (all 7 tests, by question number only), so every flashcard and quiz
// question that mirrors one shows pictures too: a drawing in each choice, or one figure with Graphs I–IV.
{
  const PICTURE = { 'pe1-cp': [7, 38, 49], 'pe3-cp': [3, 4, 8, 25, 30, 35, 38], 'pe4-cp': [31], 'pe5-cp': [6, 19], 'pe6-cp': [3, 14], 'sample-cp': [5, 16, 35, 39, 45], 'pe3-bb': [120, 136, 154, 156], 'pe4-bb': [115, 119, 135, 150, 158], 'pe5-bb': [156], 'pe6-bb': [117, 120, 131, 170], 'pe1-ps': [184, 190], 'pe3-ps': [202], 'pe4-ps': [172], 'pe5-ps': [209], 'pe6-ps': [219] };
  const PE2 = [173, 181, 206];
  const keys = new Set(Object.entries(PICTURE).flatMap(([e, ns]) => ns.map(n => e + ':' + n)));
  const c4 = vm.createContext({});
  vm.runInContext(['cp-test-cards', 'bb-test-cards', 'cp-diagnostic', 'cp-pool', 'bb-diagnostic', 'bb-pool', 'ps-diagnostic', 'ps-pool'].map(f => fs.readFileSync(root + '/data/' + f + '.js', 'utf8').replace(/^const /mg, 'var ')).join('\n'), c4);
  const quiz = [c4.CP_DIAG, ...c4.CP_POOL, c4.BB_DIAG, ...c4.BB_POOL, c4.PS_DIAG, ...c4.PS_POOL].flatMap(s => [...s.passages.flatMap(p => p.questions), ...s.standalones]);
  const cards = [...c4.CP_TEST_CARDS, ...c4.BB_TEST_CARDS, ...CARDS], seen = new Set();
  const shown = q => Array.isArray(q.choiceFigs) || !!q.chart;
  for (const c of cards) if (keys.has(c.twinOf[0])) { seen.add(c.twinOf[0]); assert(shown(c), c.id + ': picture answers, as on the test'); }
  assert([...keys].filter(k => !seen.has(k)).length === 0, 'every picture question has its flashcard: ' + [...keys].filter(k => !seen.has(k)));
  for (const q of quiz) if (keys.has(q.twin)) assert(shown(q), q.id + ': picture answers, as on the test');
  for (const n of PE2) assert(GAP.some(c => c.pe2 === n && Array.isArray(c.choiceFigs)), 'Practice Exam 2 Q' + n + ': picture answers');
  // Four different drawings each, all of them drawn.
  for (const q of [...cards, ...GAP, ...quiz]) if (q.choiceFigs) { assert(q.choiceFigs.length === 4 && q.choiceFigs.every(n => sctx.STRUCT_SVG[n]), q.id + ': four drawings'); assert.equal(new Set(q.choiceFigs.map(n => sctx.STRUCT_SVG[n])).size, 4, q.id + ': four different drawings'); }
  for (const [n, svg] of Object.entries(sctx.CHOICE_SVG)) assert(/^<svg[\s\S]*<\/svg>$/.test(svg) && !/NaN|undefined/.test(svg), n + ': draws');
}
console.log('P/S Practice Test flashcards: ' + CARDS.length + ' cards, ' + GAP.length + ' gap cards, ' + new Set(CARDS.map(c => c.method)).size + ' methods');
