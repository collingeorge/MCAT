const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const root = __dirname + '/..';
async function main() {
 const nodes = new Map(), storage = new Map();
 let clock = Date.now();
 class TestDate extends Date { constructor(...args) { super(...(args.length ? args : [clock])); } static now() { return clock; } }
 function el(id) { if (!nodes.has(id)) nodes.set(id, {innerHTML:'',textContent:'',hidden:true,style:{},dataset:{},classList:{toggle(){},add(){}},setAttribute(){},focus(){},scrollIntoView(){},remove(){}}); return nodes.get(id); }
 const ctx = vm.createContext({console,Date:TestDate,Math,Map,Set,URLSearchParams,setInterval(){return 1},clearInterval(){},setTimeout(){},confirm(){return true},alert(){},navigator:{},location:{protocol:'http:',search:''},window:{scrollTo(){}},document:{getElementById:el,querySelectorAll(){return []},addEventListener(){}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}});
 const run = code => vm.runInContext(code,ctx);
 const index = fs.readFileSync(root+'/index.html','utf8');
 // Banks the app loads on demand (BANKS in js/app.js), loaded first as the browser would have them.
 for (const f of Object.values(new Function('return ' + /const BANKS = (\{[^\n]+\});/.exec(fs.readFileSync(root + '/js/app.js', 'utf8'))[1])()).flat()) run(fs.readFileSync(root + '/' + f, 'utf8'));
 for (const [,file] of index.matchAll(/<script src="([^"?]+)/g)) run(fs.readFileSync(root+'/'+file,'utf8'));
 // The app's own recall decks were removed: only the AAMC QBank and Practice Exam cards remain.
 assert.equal(run('QB.length'),0); assert(run('AQB_QBANK.length')>1000);
 assert.match(run('fmt('+JSON.stringify('<img src=x onerror=alert(1)> **safe** _____')+')'),/&lt;img/);
 assert.doesNotMatch(run('fmt('+JSON.stringify('<script>alert(1)</script>')+')'),/<script>/);
 assert.match(run("fmt('**safe** _____')"),/<strong>safe<\/strong>/);
 storage.set('bad','[]'); assert.equal(run("store.get('bad',null)"),null);
 storage.set('bad','not json'); assert.equal(run("store.get('bad',[]) .length"),0);
 assert.match(el('storage-notice').textContent,/could not be read/);
 const oldSet=ctx.localStorage.setItem; ctx.localStorage.setItem=()=>{throw Error('quota')}; run("store.set('x',1)"); assert.match(el('storage-notice').textContent,/could not be saved/); ctx.localStorage.setItem=oldSet;
 // Immediate repetitions cannot multiply long-term stability as if they were delayed retrievals.
 run("store.del(KEYS.mem); updateMemory(AQB_QBANK[1],false,null,1000); globalThis.beforeS=loadMem()[AQB_QBANK[1].id].S; updateMemory(AQB_QBANK[1],true,'knew',1000)");
 assert(run('loadMem()[AQB_QBANK[1].id].S <= beforeS*1.100001'));
 // Resuming an expired section must render its break/results, never the expired question.
 run("startExam(0); exam.phase='question'; ensureOrders(); exam.elapsed[0]=curSection().timeMin*60000; renderExam()");
 assert.equal(run('exam.phase'),'break'); assert.doesNotMatch(el('exam-body').innerHTML,/id="ec-0"/);
 const evidence=storage.get('mcat2_evidence'); run('endSection()'); assert.equal(storage.get('mcat2_evidence'),evidence);
 run("exam.si=examDef().sections.length-1; exam.phase='question'; ensureOrders(); exam.elapsed[exam.si]=curSection().timeMin*60000; renderExam()");
 assert.equal(run('exam.phase'),'complete'); assert.equal(run('activeScreen'),'screen-exam-results'); assert.doesNotMatch(el('exam-body').innerHTML,/id="ec-0"/);
 run("commitPending(); resetProgress()"); assert.equal(storage.has('mcat2_fluency'),false);
 // Same-origin cache operations must not delete another app's cache or intercept out-of-scope assets.
 const handlers={}, deleted=[], cleared=[]; let responseCount=0;
 const response={ok:true,clone(){return this}};
 const swctx=vm.createContext({URL,Request:function(){},location:{origin:'https://example.test'},self:{registration:{scope:'https://example.test/MCAT/'},addEventListener:(n,fn)=>handlers[n]=fn,skipWaiting(){},clients:{claim(){}}},caches:{open:async()=>({put:async()=>{throw Error('quota')},match:async()=>null,addAll:async()=>{}}),keys:async()=>['other-app','mcat-old'],delete:async k=>deleted.push(k)},fetch:async()=>response,setTimeout(){return 77},clearTimeout:id=>cleared.push(id)});
 vm.runInContext(fs.readFileSync(root+'/sw.js','utf8'),swctx);
 let activation; handlers.activate({waitUntil:p=>activation=p}); await activation;
 assert.deepEqual(deleted,['mcat-old']);
 handlers.fetch({request:{method:'GET',url:'https://example.test/another-app.js'},respondWith(){responseCount++}}); assert.equal(responseCount,0);
 swctx.req={method:'GET',url:'https://example.test/MCAT/js/app.js'};
 const result=await vm.runInContext('networkFirst(req)',swctx); assert.equal(result,response); assert.deepEqual(cleared,[77]);
 // Service worker (review 4.8): a failed file doesn't stop the install; drawings and the SDK are cached on first
 // use, not at install; data files answer from the cache; a cached page waits at most 1.5 s for the network.
 {
  const h={}, added=[], delays=[]; let skipped=false; const cached=new Map();
  const cache={add:async r=>{added.push(r.url);if(r.url.includes('exams.html'))throw Error('network');},put:async(r,v)=>{cached.set(typeof r==='string'?r:r.url,v)},match:async r=>cached.get(typeof r==='string'?r:r.url)||null};
  const fresh={ok:true,clone(){return this},tag:'network'};
  const sw=vm.createContext({URL,Request:function(u){this.url=u},location:{origin:'https://example.test'},self:{registration:{scope:'https://example.test/MCAT/'},addEventListener:(n,fn)=>h[n]=fn,skipWaiting(){skipped=true},clients:{claim(){}}},
    caches:{open:async()=>cache,keys:async()=>[],delete:async()=>{}},fetch:()=>new Promise(r=>setTimeout(()=>r(fresh),20)),setTimeout:(fn,ms,v)=>{delays.push(ms);return setTimeout(fn,ms,v)},clearTimeout,Promise});
  vm.runInContext(fs.readFileSync(root+'/sw.js','utf8'),sw);
  let inst;h.install({waitUntil:p=>inst=p});await inst;
  assert(skipped,'install completes although one file failed');
  assert(!added.some(u=>/structures\.js|supabase/.test(u)),'drawings and SDK are not precached');
  let responded=0;h.fetch({request:{method:'GET',url:'https://example.test/MCAT/data/structures.js'},respondWith(){responded++}});assert.equal(responded,1,'drawings are cached at runtime');
  const old={ok:true,tag:'cached'};cached.set('https://example.test/MCAT/data/exam1.js',old);
  sw.req={method:'GET',url:'https://example.test/MCAT/data/exam1.js'};
  assert.equal((await vm.runInContext('cacheFirst(req)',sw)).tag,'cached','data answers from the cache at once');
  cached.set('https://example.test/MCAT/js/app.js',old);sw.req={method:'GET',url:'https://example.test/MCAT/js/app.js'};delays.length=0;
  await vm.runInContext('networkFirst(req)',sw);assert(delays.includes(1500),'cached page: 1.5 s network timeout');
 }
 assert.match(index,/Content-Security-Policy/); assert.match(index,/object-src 'none'/);
  // ── Regressions from the code review (section 3) ──
  // Scaled scores: table points are thresholds (79% is the first 128); between points the score rounds down.
  assert.equal(run('rawToScaled(78)'), 127); assert.equal(run('rawToScaled(79)'), 128); assert.equal(run('rawToScaled(78.9)'), 127); assert.equal(run('rawToScaled(100)'), 132);
  // AAMC anchors out of 59: 31 → 123, 38 → 125, 41 → 126, 47 → 128.
  assert.deepEqual([31, 38, 41, 47].map(c => run('rawToScaled(' + (c / 59 * 100) + ')')), [123, 125, 126, 128]);
// B/B giveaway: every B/B card gets one; one-time ids and lit table cells point at real cards and real cells.
assert.equal(run('BB_TEST_CARDS.filter(giveawayOf).length'), run('BB_TEST_CARDS.length'));
run(`(() => { const byId = new Map(BB_TEST_CARDS.map(c => [c.id, c]));
  for (const id of GIVEAWAY_ONCE) if (!byId.has(id)) throw new Error('giveaway once: ' + id);
  for (const [id, cells] of Object.entries(GIVEAWAY_CELLS)) { const c = byId.get(id); if (!c) throw new Error('giveaway cells: ' + id);
    for (const [f, r, k] of cells) { const t = f === 'c' ? c.chart : (c.figures || [])[f];
      if (!t || !Array.isArray(t.columns) || (r !== -1 && !t.rows[r]) || k < -1 || k >= t.columns.length) throw new Error('giveaway cell: ' + id + ' ' + [f, r, k]); } }
  return true; })()`);
assert.match(run("giveawayBox(BB_TEST_CARDS.find(c => c.id === 'bbt-pe1-113a'))"), /Universal rule[\s\S]*Write down:[\s\S]*mutant allele is dominant/);
assert.match(run("giveawayBox(BB_TEST_CARDS.find(c => c.id === 'bbt-st-149a'))"), /One-time rule/);
assert.equal(run("giveawayBox({ id: 'cpt-x', q: 'x' })"), '');
// 📝 Write this down (the user, 2026-12-16): a moderate- or high-yield C/P or P/S card shows its Rule to reuse and its
// tell once answered; a low-yield card shows none; B/B keeps its giveaway box.
run("bankReady('cpt')");
assert.match(run("writeDownBox(CPTQ.find(c => c.id === 'pst-pe1-172a'))"), /Write this down:[\s\S]*primacy and recency[\s\S]*Tell:/);
assert(run("(() => { const cs = CPTQ.filter(c => /^(cpt|pst|cart)-/.test(c.id)); return cs.length > 900 && cs.every(c => { const y = yieldOf(c); return !!writeDownBox(c) === !!(y && y.level !== 'low'); }); })()"), 'a write-down box on every moderate and high yield C/P, P/S and CARS card, none on low');
assert.match(run("writeDownBox(CPTQ.find(c => /^cart-/.test(c.id)))"), /Write this down:/, 'CARS cards too (the user, 2026-12-16: every section alike)');
assert(run("CPTQ.filter(c => /^bbt-/.test(c.id) && giveawayOf(c) && giveawayOf(c).kind === 'universal').every(c => { const y = yieldOf(c); return /Write down:/.test(giveawayBox(c)) === !(y && y.level === 'low'); })"), 'B/B: write down only on moderate and high yield');
assert(run("CPTQ.some(c => /^(cpt|pst)-/.test(c.id) && yieldOf(c) && yieldOf(c).level === 'low')"), 'some low-yield cards to leave out');
assert.equal(run("writeDownBox(CPTQ.find(c => /^bbt-/.test(c.id)))"), '', 'B/B keeps its giveaway box');
// B/B cards show key facts, not the passage (2026-12-05): only the marked sentences.
assert.equal(run("cardPassageText(BB_TEST_CARDS.find(c => c.id === 'bbt-pe1-115a'))"), 'People with this cancer have RΔ4 transcripts in tumor tissue only. Their healthy tissues make only normal RWT mRNA.');
assert.match(run("cardPassageHtml(BB_TEST_CARDS.find(c => c.id === 'bbt-pe1-115a'))"), /Key facts/);
assert.equal(run("BB_TEST_CARDS.filter(c => quickFactsOf(c) && cardPassageText(c).split(' ').length > 90).length"), 0, 'key facts stay short');
// B/B core deck: ~180 cards, each AAMC category about half its full count, no rare or one-time cards.
run(`(() => { const core = masteryCoreSet(BB_TEST_CARDS, 180, c => c.aamc), full = {}, got = {};
  if (core.size < 170 || core.size > 185) throw new Error('core size ' + core.size);
  for (const c of BB_TEST_CARDS) { full[c.aamc] = (full[c.aamc] || 0) + 1; if (core.has(c.id)) { got[c.aamc] = (got[c.aamc] || 0) + 1;
    if ((c.tier === 'rare' && !MASTERY_CORE_KEEP.has(c.method)) || GIVEAWAY_ONCE.has(c.id)) throw new Error('not core: ' + c.id); } }
  for (const k in full) if (Math.abs((got[k] || 0) - full[k] / 2) > 3) throw new Error('core mix ' + k + ' ' + got[k] + '/' + full[k]);
  return true; })()`);
// B/B gap cards load with the flashcards, carry a giveaway, and are always in the core deck.
assert.equal(run("buildCpt(), BB_GAP_CARDS.filter(c => CPTQ_BY_ID.get(c.id) === c && giveawayOf(c) && masteryInCore('bb', c)).length"), run('BB_GAP_CARDS.length'));
// A miss comes right back, then once more MISS_GAP cards later; both must be right (2026-12-06). A right card never
// comes back.
run(`(() => { const cards = BB_TEST_CARDS.slice(0, 8);
  Object.assign(quiz, { items: cards.map(c => makeView(c)), idx: 0, results: [], repeatMisses: true, adaptive: false, extras: 0, pending: null });
  const pick = right => { const v = quiz.items[quiz.idx]; quiz.results.push({ view: v, right, ms: 1000, chosen: 0 }); quiz.pending = { q: v.q, right, ms: 1000, chosen: 0, answer: 0, other: null }; commitPending(); quiz.idx++; };
  pick(false); if (quiz.items.length !== 10 || quiz.items[1].q.id !== cards[0].id || quiz.items[1].reason !== 'redo' || quiz.items[2 + MISS_GAP].q.id !== cards[0].id) throw new Error('miss not re-queued ' + quiz.items.length);
  pick(true); if (quiz.items.length !== 10) throw new Error('right redo re-queued');
  while (quiz.idx < 2 + MISS_GAP) pick(true);
  pick(false); if (quiz.items.length !== 12 || quiz.items[7].reason !== 'redo' || quiz.items.filter(v => v.q.id === cards[0].id).length !== 5) throw new Error('second miss not re-queued ' + quiz.items.length);
  while (quiz.idx < quiz.items.length) pick(true);
  if (stillMissedResults().length !== 0) throw new Error('right on both tries: done');
  return true; })()`);
// Back shows the card before as answered (read-only); Skip moves on without scoring (2026-12-06).
run(`(() => { beginQuiz(BB_TEST_CARDS.slice(0, 3), 'nav');
  pick(quiz.items[0].ans); nextQ(); skipQ();
  if (quiz.idx !== 2 || quiz.results.length !== 1) throw new Error('skip ' + quiz.idx);
  prevQ(); prevQ();
  if (quiz.idx !== 0 || !quiz.answered || quiz.results.length !== 1) throw new Error('back');
  pick(1); if (quiz.results.length !== 1) throw new Error('answered card cannot be redone');
  return true; })()`);
assert.match(el('quiz-body').innerHTML, /Already answered/);
  // The score history uses the local calendar day.
  run("store.set(KEYS.evidence,{gen_chem:{passage:{c:40,t:50}},physics:{passage:{c:40,t:50}},biochemistry:{passage:{c:40,t:50}},organic_chem:{passage:{c:40,t:50}},biology:{passage:{c:40,t:50}},psych_soc:{passage:{c:40,t:50}},cars:{passage:{c:40,t:50}}});snapshotEstimate()");
  assert.equal(run('store.get(KEYS.scoreHistory,[]).at(-1).day'), run('localDay()'));
  // Saved error rows with prototype keys or unknown types cannot break the score report.
  run(`store.set(KEYS.errors, [...Array(6)].map((_, i) => ({ t: i, disc: i % 2 ? '__proto__' : 'biology', type: i % 3 ? 'knowledge' : 'constructor', src: 'recall' })))`);
  assert.doesNotThrow(() => run('mistakeCard()')); assert.match(run('mistakeCard()'), /Mistake patterns/);
  assert.equal(run('Object.prototype.knowledge'), undefined);
  // Drawings that fail to load show a retry instead of a blank space, and the failed script tag is removed.
  run("structsFailed = true"); assert.match(run("structImg('aspirin')"), /Drawing unavailable[\s\S]*retryStructs\(\)/);
  run("structsFailed = false"); assert.equal(run("structImg('aspirin')"), '', 'still loading: nothing yet');
  run('store.del(KEYS.errors);store.del(KEYS.evidence);store.del(KEYS.scoreHistory)');
  // ── Efficiency (review 4.1) ──
  // store.batch writes each key once; reads inside the batch see the pending values.
  { let writes = 0; const realSet = ctx.localStorage.setItem; ctx.localStorage.setItem = (k, v) => { if (k === 'mcat2_evidence') writes++; return realSet(k, v); };
    run("store.del(KEYS.evidence); store.batch(() => { for (let i = 0; i < 50; i++) recordEvidence('exam', 'biology', i % 2 === 0); })");
    ctx.localStorage.setItem = realSet;
    assert.equal(writes, 1, '50 answers, one write'); assert.equal(run("store.get(KEYS.evidence,{}).biology.exam.t"), 50); assert.equal(run("store.get(KEYS.evidence,{}).biology.exam.c"), 25); }
  // After a memory write, the next read uses the cache instead of re-parsing the large record.
  { run("const m0 = loadMem(); m0['x-test'] = { S: 1, D: 5, last: 1, seen: 1, right: 1, lapses: 0 }; store.set(KEYS.mem, m0)");
    run("globalThis.__parses = 0; globalThis.__jp = JSON.parse; JSON.parse = function (t, ...a) { if (typeof t === 'string' && t.includes('x-test')) __parses++; return __jp.call(this, t, ...a); }");
    assert.equal(run("loadMem()['x-test'].seen"), 1); run('JSON.parse = __jp'); assert.equal(run('__parses'), 0, 'no re-parse after a write'); }
  // Wording rotation never repeats the wording just shown, nor the one before it when another exists.
 {
  const draws = JSON.parse(run("JSON.stringify(Array.from({length:1000},()=>pickNextForm([{id:'A'},{id:'B'},{id:'C'}],'A','B').id))"));
  assert(draws.every(id => id === 'C'), 'with [A,B,C], current A and last B, only C may follow');
  const two = JSON.parse(run("JSON.stringify(Array.from({length:500},()=>pickNextForm([{id:'A'},{id:'B'}],'A','B').id))"));
  assert(two.every(id => id === 'B'), 'two forms: the other one, never the current');
  assert.equal(run("pickNextForm([{id:'A'}],'A','A').id"), 'A', 'a single form is reused');
  const four = JSON.parse(run("JSON.stringify(Array.from({length:3000},()=>pickNextForm([{id:'A'},{id:'B'},{id:'C'},{id:'D'}],'A','B').id))"));
  const c = four.filter(x => x === 'C').length; assert(four.every(id => id === 'C' || id === 'D') && c > 1300 && c < 1700, 'uniform over the eligible forms: ' + c);
  assert.doesNotMatch(fs.readFileSync(root + '/js/app.js', 'utf8'), /sort\(\(\)\s*=>\s*Math\.random\(\)\s*-\s*0\.5\)/, 'no biased sort-based shuffles');
 }
console.log('Audit regressions passed: HTML escaping, storage warnings, stable final-review phase, conservative repeats, expired exam resume, duplicate scoring and cache isolation/quota handling.');
}
main();
