// CARS Practice Test flashcards (data/cars-test-cards.js): one twin card per CARS question of AAMC Practice Exams 1, 3,
// 4, 5, 6 and the Sample Test (Q60–112), asked the AAMC way about a new passage. Each AAMC passage has one original twin
// passage of about its length (same area, genre and argument shape; new subject, names and claims), shared by every card
// of that passage, with Rule out cuts, a shortcut, an explanation, a walkthrough (how), a lesson (teach) and a tell.
// TODAY's CARS flashcard step uses only these (masteryFlashPool).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const root = __dirname + '/..';
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(root + '/data/cars-test-cards.js', 'utf8').replace(/^const /mg, 'var '), ctx);
const CARDS = ctx.CARS_TEST_CARDS;
assert(Array.isArray(CARDS) && CARDS.length >= 300, 'CARS cards: ' + (CARDS && CARDS.length));
const CATS = ['CMP', 'RWT', 'RBT'];
const SKILLS = { CMP: 'Foundations of Comprehension', RWT: 'Reasoning Within the Text', RBT: 'Reasoning Beyond the Text' };
const REF = /^(pe[13456]|st)-cars:(6\d|[7-9]\d|10\d|11[0-2])$/;
const words = s => String(s).trim().split(/\s+/).length;
const ids = new Set(), byPid = new Map();
for (const c of CARDS) {
  const w = (c.id || '?') + ': ';
  assert(/^cart-(pe[13456]|st)-\d{3}[a-z]$/.test(c.id) && !ids.has(c.id), w + 'id'); ids.add(c.id);
  assert(CATS.includes(c.aamc) && c.disc === 'cars' && c.skill === SKILLS[c.aamc], w + 'aamc / disc / skill');
  assert(typeof c.s === 'string' && c.s && typeof c.method === 'string' && c.method.trim(), w + 'topic and method');
  assert(Array.isArray(c.twinOf) && c.twinOf.length >= 1 && c.twinOf.every(r => REF.test(r)), w + 'twinOf');
  assert(Array.isArray(c.from) && c.from.length >= 1 && c.from.every(r => REF.test(String(r).split('#')[0])), w + 'from');
  assert(typeof c.q === 'string' && c.q.trim().length > 10, w + 'stem');
  assert(!/\bchoice [A-D]\b|\b(first|last) choice\b/i.test(c.q + ' ' + c.exp), w + 'never names a choice by letter or position');
  assert(Array.isArray(c.choices) && c.choices.length === 4 && new Set(c.choices).size === 4 && c.choices.every(x => typeof x === 'string' && x.trim()), w + '4 different choices');
  assert(Number.isInteger(c.ans) && c.ans >= 0 && c.ans < 4, w + 'answer');
  // Every CARS question reads a passage: an AAMC-length twin (AAMC runs about 495–732 words).
  assert(typeof c.pid === 'string' && /^(pe[13456]|st)-cars:P\d$/.test(c.pid), w + 'passage id');
  const passage = typeof c.passage === 'string' ? c.passage : '';
  assert(words(passage) >= 430 && words(passage) <= 810, w + 'passage of AAMC length: ' + words(passage) + ' words');
  if (!byPid.has(c.pid)) byPid.set(c.pid, passage);
  assert.equal(passage, byPid.get(c.pid), w + 'every card of ' + c.pid + ' shares one passage');
  // Rule out: every wrong choice is cut, the key never.
  assert(Array.isArray(c.cut) && c.cut.length >= 1, w + 'cuts');
  const cut = new Set(c.cut.flatMap(x => x.c));
  assert(!cut.has(c.ans) && [0, 1, 2, 3].filter(i => i !== c.ans).every(i => cut.has(i)), w + 'cuts strike the 3 wrong choices, never the key');
  assert(c.cut.every(x => typeof x.f === 'string' && x.f.trim() && words(x.f) <= 8), w + 'each cut is a short fact');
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
// The six exams: 53 questions each, every question twinned once.
for (const ex of ['pe1', 'pe3', 'pe4', 'pe5', 'pe6', 'st']) assert.equal(CARDS.filter(c => c.id.startsWith('cart-' + ex + '-')).length, 53, ex + ': 53 CARS cards');
// 🔍 Spot the tell: CARS moves are about wording and voice (no math).
const MOVES = ['extreme', 'scope', 'voice', 'keyword', 'data'];
for (const c of CARDS) assert(c.tell && typeof c.tell.spot === 'string' && c.tell.spot.trim() && words(c.tell.spot) <= 10 && typeof c.tell.why === 'string' && c.tell.why.trim() && words(c.tell.why) <= 22 && MOVES.includes(c.tell.move), c.id + ': tell is a short spot, a short why and one of the CARS moves');
// CARS tests: a 53-question diagnostic (twin of the Sample Test: 9 passages, 90 minutes) and six daily quizzes (halves
// of Practice Exams 1, 3 and 4; two halves make an untimed section). Every question twins one CARS flashcard.
{
  const sctx2 = vm.createContext({});
  vm.runInContext(['cars-diagnostic', 'cars-pool'].map(f => fs.readFileSync(root + '/data/' + f + '.js', 'utf8').replace(/^const /mg, 'var ')).join('\n'), sctx2);
  const DIAG = sctx2.CARS_DIAG, POOL = sctx2.CARS_POOL, twins = new Set(CARDS.flatMap(c => c.twinOf));
  assert(DIAG && DIAG.id === 'cars_diag1' && DIAG.timeMin === 90 && Array.isArray(POOL) && POOL.length === 6, 'CARS diagnostic and six quizzes');
  const seenQ = new Set();
  for (const set of [DIAG, ...POOL]) {
    const byId = new Map(set.passages.map(p => [p.id, p]));
    let n = 0;
    for (const step of set.order) { assert(typeof step === 'string' && byId.has(step), set.id + ': CARS has passages only: ' + step); n += byId.get(step).questions.length; }
    assert.equal((set.standalones || []).length, 0, set.id + ': no stand-alones');
    assert(set === DIAG ? n === 53 && set.passages.length === 9 : n >= 20 && n <= 33, set.id + ': ' + n + ' questions');
    for (const p of set.passages) assert(typeof p.passage === 'string' && words(p.passage) >= 430 && words(p.passage) <= 810 && p.questions.length >= 5, set.id + ' ' + p.id + ': an AAMC-length passage with its questions');
    for (const q of set.passages.flatMap(p => p.questions)) {
      const w = set.id + ' ' + q.id + ': ';
      assert(!seenQ.has(q.id), w + 'unique id'); seenQ.add(q.id);
      assert(twins.has(q.twin), w + 'twins a studied CARS card');
      assert(Array.isArray(q.choices) && q.choices.length === 4 && new Set(q.choices).size === 4 && Number.isInteger(q.ans) && q.ans >= 0 && q.ans < 4, w + '4 choices and a key');
      assert(CATS.includes(q.cat) && q.skill === SKILLS[q.cat], w + 'category and skill');
      assert(/\*\*Rule to reuse:\*\*/.test(q.exp), w + 'explanation ends with the rule');
    }
  }
}
for (const cat of CATS) assert(CARDS.some(c => c.aamc === cat), 'skill ' + cat + ' has cards');
// The home page's card total (BANK_COUNTS.cpt) matches the four Practice Test decks.
{
  const app = fs.readFileSync(root + '/js/app.js', 'utf8'), n = Number((app.match(/BANK_COUNTS = \{[^}]*\bcpt: (\d+)/) || [])[1]);
  const total = ['cp', 'bb', 'ps', 'cars'].reduce((t, s) => { const c = vm.createContext({}); vm.runInContext(fs.readFileSync(root + '/data/' + s + '-test-cards.js', 'utf8').replace(/^const /mg, 'var '), c); return t + c[s.toUpperCase() + '_TEST_CARDS'].filter(q => !(c.PS_RETIRED || {})[q.id]).length; }, 0);
  assert.equal(n, total, 'BANK_COUNTS.cpt is the number of Practice Test flashcards');
}
console.log('CARS Practice Test flashcards: ' + CARDS.length + ' cards, ' + byPid.size + ' passages, ' + new Set(CARDS.map(c => c.method)).size + ' methods; diagnostic and six quizzes twin them');
