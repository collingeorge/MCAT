// ── The site's menu pages: Today, Practice, Help and Settings (the user, 2026-12-12: easy to find, explained simply) ──
// Today shows one next step and a short list. Practice groups every study tool by what the student wants to do.
// These pages only link to the study tools: the cards, quizzes and exams themselves live in mastery.js and app.js.
// Every function here reads saved progress and renders; none of them changes it.
const HOME_SECTIONS = { cp: 'Chem/Phys', bb: 'Bio/Biochem', ps: 'Psych/Soc', cars: 'CARS' };
const homeMins = n => '~' + Math.max(1, Math.round(n)) + ' min';
const homeBtn = (label, fn, cls = 'home-small') => `<button type="button" class="${cls}" data-click="${fn}">${label}</button>`;
// One row: a name, one plain line, how long or how many, and its button(s).
const homeRow = r => `<li><div class="home-grow"><b>${r.name}</b><span>${r.line}</span></div>${r.meta ? `<span class="home-time">${r.meta}</span>` : ''}<span class="home-btns">${r.btns}</span></li>`;
const homeCards = n => n + (n === 1 ? ' card' : ' cards');
// The section buttons, on Today and on Practice.
function homePicks(plan) {
  return `<div class="home-pick" role="group" aria-label="Section to study">${plan.order.map(s => `<button type="button" aria-pressed="${s === plan.subj}" data-click="setMasterySubject('${s}')">${HOME_SECTIONS[s]}${plan.passed[s] ? ' ✓' : ''}</button>`).join('')}</div>`;
}
// CARS reminders (the user, 2026-12-23): how to read, how to answer and what to cross out. One line until tapped; it stays
// open once opened. On Today, on Practice and above every untimed CARS card; never in a timed quiz, like the real test.
const CARS_TIPS = [
  ['While reading (about 4 minutes)', ['Ask one thing: what does the author think, and why?', 'Keep one sentence in your head: the main idea, plus how the author feels. Update it after each new idea.', 'Slow down at “but,” “however” and “yet.” The author’s real point often follows.', 'Notice opinion words, such as “unfortunately” or “rightly.” They show the author’s attitude.', 'Don’t get stuck on details or names. You can go back for them.']],
  ['While answering (about 1 minute each)', ['Reword the question in simple words.', 'Predict the answer before you read the choices, if you can.', 'Cross out wrong choices. That’s often easier than spotting the right one.', 'Down to two? Look for the one word that makes one of them wrong.']],
  ['Cross out choices that are', [['Too strong', '“Always,” “never,” “only,” “proves,” unless the author is that strong too.'], ['Half right', 'One wrong part makes the whole choice wrong.'], ['Not in the passage', 'True in real life, but the author never said it.'], ['Backwards', 'Uses the passage’s words but flips the meaning.'], ['Someone else’s view', 'A critic said it, not the author.'], ['Off the question', 'True, but it answers something else.']]],
  ['When you review', ['Most of a passage wrong? You missed the main idea. Reread it with no timer.', 'Only 1 or 2 wrong? It was a detail or a trap choice. Find the line that proves the right answer.', 'Mark answers you’re unsure of. Review those too, even the ones you got right.']]
];
function carsTipsHtml(where) {
  const open = !!document.querySelector('#' + where + ' .cars-tips[open]');
  const item = (t, i) => Array.isArray(t) ? `<li><span class="home-num" aria-hidden="true">✕</span><div class="home-grow"><b>${t[0]}</b><span>${t[1]}</span></div></li>` : `<li><span class="home-num" aria-hidden="true">${i + 1}</span><div class="home-grow">${t}</div></li>`;
  return `<details class="home-group cars-tips"${open ? ' open' : ''}><summary><div class="home-grow"><b>CARS reminders</b><span>The right answer is the one you can prove from the passage.</span></div></summary>` +
    CARS_TIPS.map(([h, list]) => `<ul class="home-list"><li><div class="home-grow"><b role="heading" aria-level="3">${h}</b></div></li>${list.map(item).join('')}</ul>`).join('') + '</details>';
}
// How many cards are left to review before the quiz; null until the card banks have loaded.
function homeQuizReview(subj) {
  if (!masteryPoolSets(subj).length && bankReady('cp')) return 0;
  return bankReady('cp') && bankReady('fl') && bankReady('cpt') ? masteryPreQuizLeft(subj).length : null;
}
// The section's latest test, when the clock ended it: its unreached questions can still be done (startRest).
function homeRest(subj) {
  const t = masteryLoad().tests.filter(x => x.subj === subj).at(-1), n = masteryLeft(t);
  return n ? { name: 'Finish your ' + (t.kind === 'diagnostic' ? 'starting test' : 'quiz'), line: 'The ' + n + ' question' + (n === 1 ? '' : 's') + ' you didn’t reach. Timed.', meta: homeMins(masteryRestMinutes(subj, n)), fn: 'startRest(' + t.t + ')', label: 'Start', diag: t.kind === 'diagnostic' } : null;
}
// Today's steps in order, the same ones as the full plan (masteryCard): { name, line, meta, done, fn, label }.
function homeSteps(plan) {
  if (plan.status === 'diagnostic') return [{ name: 'Starting test', line: 'One full timed section. It finds your weak topics.', meta: homeMins(plan.subj === 'cars' ? 90 : MASTERY.diagSize * MASTERY.secondsPerItem / 60), fn: "startMasteryTest('diagnostic')", label: 'Start' }];
  const out = [], loaded = typeof CPTQ !== 'undefined' && CPTQ.length > 0, rest = homeRest(plan.subj);
  // An unfinished starting test comes first: it sets the weak topics.
  if (rest && rest.diag) out.push(rest);
  // High-yield warm-up first (the user, 2026-12-19: on TODAY too), until today's cards are all answered.
  const warm = loaded ? masteryWarmupProgress(plan.subj) : null;
  if (warm && warm.n) {
    const wDone = warm.done >= warm.n, cars = plan.subj === 'cars';
    out.push({ name: 'High-yield warm-up', line: (warm.done && !wDone ? warm.done + ' of ' : '') + warm.n + (cars ? ' questions on the most-tested question types.' : ' cards on the most-tested topics.'),
      meta: homeMins((warm.n - warm.done) * (cars ? 2 : 0.6)), done: wDone, fn: wDone ? 'startWarmup(true)' : 'startWarmup()', label: warm.done ? 'Continue' : 'Start' });
  }
  const gaps = loaded ? masteryGapCards(plan.subj).length + masteryQuizMissCards(masteryLoad(), { subj: plan.subj }).length : 0;
  if (gaps) out.push({ name: 'Fix your misses', line: homeCards(gaps) + ' to fix. Get one right and it goes away.', meta: homeMins(Math.min(gaps, MASTERY.reviewPerRun) * 0.6), fn: 'startGapCards()', label: 'Start' });
  const old = loaded ? masteryWeekCards(plan.subj).length : 0;
  if (old) out.push({ name: 'Cards from last week', line: homeCards(old) + ' you got right. See them once more.', meta: homeMins(Math.min(old, MASTERY.reviewPerRun) * 0.6), fn: 'startWeekReview()', label: 'Start' });
  for (const s of plan.steps) {
    const label = s.progress ? 'Continue' : 'Start', left = Math.max(0, s.count - s.progress);
    if (s.id === 'rules') out.push({ name: 'Rules warm-up', line: s.count + ' quick cards. One rule each.', meta: homeMins(left * 0.5 + 2), done: s.done, fn: s.done ? 'startMasteryRules(true)' : 'startMasteryRules()', label });
    if (s.id === 'flashcards') out.push({ name: 'Flashcards', line: (s.progress ? s.progress + ' of ' : '') + s.count + (plan.subj === 'cars' ? ' questions, weakest skills first.' : ' cards, weakest topics first.'), meta: homeMins(left * 0.6), done: s.done, fn: s.done ? 'startMasteryFlashcards(true)' : 'startMasteryFlashcards()', label });
    if (s.id === 'guided') out.push({ name: 'Guided cards', line: (s.progress ? s.progress + ' of ' : '') + s.count + ' exam questions with step-by-step help.', meta: homeMins(left * 1.2 + Math.max(0, s.lessonCount - s.lessons) * 2), done: s.done, fn: s.done ? 'startMasteryGuided(true)' : 'startMasteryGuided()', label: s.progress || s.lessons ? 'Continue' : 'Start' });
    if (s.id === 'test') {
      const review = homeQuizReview(plan.subj), next = plan.subj === 'cars' ? masteryNextSet(masteryLoad(), 'cars') : null;
      out.push({ name: 'Quiz', line: s.done ? 'You scored ' + s.result.scaled + '.' : review === 0 ? 'Timed, like the real test.' : 'A short review first. Then the timed quiz.',
        meta: homeMins((next && next.timeMin ? next.timeMin : MASTERY.testSize * MASTERY.secondsPerItem / 60) + (s.done ? 0 : (review || 0) * 0.6)), done: s.done, fn: review === 0 ? "startMasteryTest('daily')" : 'startPreQuiz()', label: review === 0 ? 'Start' : 'Review first' });
    }
    if (s.id === 'followup' && !s.atGoal) out.push({ name: 'Work on what you missed', line: 'Flashcards on your weakest quiz topics.', fn: "startMasteryFollowup('flashcards')", label: 'Start', extra: s.practiced > 0 });
  }
  return out;
}
// The score bar (estimated MCAT and each section) always shows on Today and Practice (the user, 2026-12-20).
function homeScoreBar() { try { return scoreStrip(); } catch (e) { return ''; } }
function homeTodayHtml() {
  const plan = masteryPlanNow();
  const top = `<h1 class="home-h1">What to study today</h1>${homeJanuaryHtml()}<h2 class="home-h2">Or study one section</h2><p class="home-lead">Pick a section. Then press Start.</p>${homePicks(plan)}${plan.subj === 'cars' ? carsTipsHtml('today-simple') : ''}${homePretestHtml(plan.subj)}${homeScoreBar()}`;
  const inProgress = FULL_EXAMS.findIndex(e => store.get(KEYS.examProgress(e.id), null));
  const resume = inProgress >= 0 ? `<ul class="home-list home-resume">${homeRow({ name: 'Finish your full-length exam', line: 'You saved it part way.', btns: homeBtn('Resume', `startExam(${inProgress})`) })}</ul>` : '';
  const big = (k, t, d, btn) => `<div class="home-next"><div><p class="home-next-k">${k}</p><p class="home-next-t">${t}</p><p class="home-next-d">${d}</p></div>${btn}</div>`;
  const more = '<a class="home-go" data-study-page="practice" href="practice.html">Practice more</a>';
  if (plan.status === 'complete') return top + resume + big('Every section is at your goal', 'Great work', 'Keep your scores up with a full-length exam.', more);
  const steps = homeSteps(plan), i = steps.findIndex(s => !s.done && !s.extra), next = steps[i];
  const list = steps.map((s, k) => `<li class="${s.done ? 'done' : ''}"><span class="home-num">${s.done ? '✓' : k + 1}</span><div class="home-grow"><b>${s.name}</b><span>${s.line}</span></div>${s.done || !s.meta ? '' : `<span class="home-time">${s.meta}</span>`}<span class="home-btns">${k === i ? '<span class="home-up">Up next</span>' : homeBtn(s.done ? 'Do more' : s.label, s.fn)}</span></li>`).join('');
  const last = plan.latest ? `Last ${HOME_SECTIONS[plan.subj]} score: <b>${plan.latest.scaled}</b>. Goal: <b>${plan.goal}</b>.` : `No ${HOME_SECTIONS[plan.subj]} score yet. Goal: <b>${plan.goal}</b>.`;
  return top + resume + (next ? big('Do this next' + (next.meta ? ' · ' + next.meta : ''), next.name, next.line, homeBtn(next.label, next.fn, 'home-go')) : big('All steps finished', 'You’re done for today', 'Rest, or pick something extra.', more)) +
    `<h2 class="home-h2">Today’s steps</h2><ol class="home-list">${list}</ol>` + homeExtraHtml(plan.subj) + `<p class="home-score">${last} <a data-study-page="score-report" href="score-report.html">See my progress</a></p>`;
}
// Final 30 days (the user, 2026-12-31): first on Today, one button to the next hour; the whole plan has its own page.
function homeJanuaryNow() {
  const m = masteryLoad(), d = JANUARY.find(x => januaryNext(x, m)) || JANUARY.at(-1), next = januaryNext(d, m), { day, left } = januaryTest();
  return { m, d, next, left, date: new Date(day + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }), days: left === 0 ? 'Today is test day' : left === 1 ? '1 day left' : left + ' days left', done: d.hours.filter(h => januaryResult(h.id, m)).length };
}
const HOME_FINAL30 = 'Final 30 days before your MCAT';
function homeJanuaryHtml() {
  const { d, next, left, days, done } = homeJanuaryNow();
  if (left < 0) return '';
  return `<section class="home-ask" aria-label="${HOME_FINAL30}"><div><h2>${HOME_FINAL30}</h2><p>${days}. ${next ? 'Start here: Day ' + d.day + ', hour ' + next.h + ' (' + HOME_SECTIONS[next.subj] + ').' : 'Day ' + d.day + ' is done. Rest now.'}</p><p class="home-ask-note">${done} of ${d.hours.length} hours done · <a data-study-page="final30" href="final30.html">See the whole plan</a></p></div>${next ? homeBtn('Start hour ' + next.h, `openHour('${next.id}')`, 'home-go home-ask-go') : ''}</section>`;
}
function homeFinal30Html() {
  const { m, d, next, left, date, days, done } = homeJanuaryNow();
  const row = h => { const r = januaryResult(h.id, m), n = januaryRow(h.id, m).n; return `<li class="${r ? 'done' : ''}"><span class="home-num">${r ? '✓' : h.h}</span><div class="home-grow"><b>${HOME_SECTIONS[h.subj]}</b><span>${h.line}</span></div><span class="home-time">${r ? r.correct + ' of ' + r.total : n ? homeCards(n) + ' done' : '1 hour'}</span><span class="home-btns">${next && next.id === h.id ? '<span class="home-up">Up next</span>' : homeBtn('Open', `openHour('${h.id}')`)}</span></li>`; };
  const part = (t, list) => `<h2 class="home-h2">${t}</h2><ul class="home-list">${list.map(row).join('')}</ul>`;
  return `<h1 class="home-h1">${HOME_FINAL30}</h1><p class="home-lead">${left < 0 ? 'Your test day has passed. You can still use this plan.' : `<b>${days}.</b> Test day: ${date}.`}</p>` +
    `<div class="home-next"><div><p class="home-next-k">${next ? 'Start here · Day ' + d.day : 'Day ' + d.day}</p><p class="home-next-t">${next ? 'Hour ' + next.h + ': ' + HOME_SECTIONS[next.subj] : 'All ' + d.hours.length + ' hours are done'}</p><p class="home-next-d">${next ? 'Read the notes. Do the cards. Take the 10-question quiz.' : 'Rest now. You earned it.'}</p></div>${next ? homeBtn('Start hour ' + next.h, `openHour('${next.id}')`, 'home-go') : ''}</div>` +
    `<p class="home-score">Day ${d.day}: <b>${done} of ${d.hours.length}</b> hours done.</p>` +
    part('Hours 1 to 4: topics to build', d.hours.filter(h => h.h < 5)) + '<p class="home-score"><b>Hour 5: take a break.</b> Eat, walk, no studying.</p>' + part('Hours 6 to 9: topics to keep strong', d.hours.filter(h => h.h > 5));
}
// Extra review (the user, 2026-12-20): under Today's steps, this section's twin cards from a scored AAMC test. Not a step.
const homeExtraRows = subj => (typeof masteryExtraSets === 'function' ? masteryExtraSets(subj) : []).map(([k, x]) => ({ name: x.title, line: x.line, meta: homeCards(x.n), btns: homeBtn('Start', `startExtraReview('${k}')`) }));
function homeExtraHtml(subj) {
  const rows = homeExtraRows(subj);
  return rows.length ? `<h2 class="home-h2">Extra review</h2><ul class="home-list">${rows.map(homeRow).join('')}</ul>` : '';
}
// Before a practice test (the user, 2026-12-20): one set per section, always the same cards; one Start button, no test to pick.
function homePretest(subj) {
  const cars = subj === 'cars', n = cars ? MASTERY_CARS_WARMUP_N : MASTERY_PRETEST_N, ready = bankReady('cpt') && typeof CPTQ !== 'undefined' && CPTQ.length > 0;
  const left = ready ? masteryPretestProgress(subj).left.length : n, done = n - left;
  return { n, left, done, mins: homeMins((left || n) * (cars ? 2 : 0.6)), label: !left ? 'Do them again' : done > 0 ? 'Continue' : 'Start' };
}
const homePretestRow = subj => { const p = homePretest(subj); return { name: 'Before a practice test', line: 'The ' + HOME_SECTIONS[subj] + ' cards to do right before an AAMC practice test.', meta: homeCards(p.n), btns: homeBtn(p.label, 'startPretest()') }; };
// Get ready for the AAMC exam (the user, 2026-12-21): two sets that cover every AAMC test, then the 75 cards for test day.
function homeReadyHtml(subj) {
  const sets = masteryReadyProgress(subj), all = sets[0].n + sets[1].n, done = sets[0].done + sets[1].done, loaded = sets[0].list.length > 0;
  const next = loaded && !sets[0].left.length && sets[1].left.length ? 2 : 1, finished = loaded && done === all, p = homePretest(subj);
  const row = (s, i) => homeRow({ name: 'Set ' + (i + 1), line: 'Cards from all 7 AAMC tests.', meta: loaded ? (s.left.length ? s.done + ' of ' + s.n + ' ready' : '✓ All ' + s.n + ' ready') : homeCards(s.n), btns: homeBtn(!loaded || !s.done ? 'Start' : s.left.length ? 'Continue' : 'Do again', `startReady(${i + 1})`) });
  const test = homeRow({ name: 'Test day review', line: 'Do this right before the practice test.', meta: p.done > 0 && p.left ? p.done + ' of ' + p.n + ' done' : !p.left ? '✓ Done today' : homeCards(p.n), btns: homeBtn(p.label, 'startPretest()') });
  return `<section class="home-ask" aria-label="Get ready for the AAMC exam"><div><h2>Get ready for the AAMC exam</h2><p>${all} ${HOME_SECTIONS[subj]} cards in two sets. They cover every topic asked on all 7 AAMC tests. Finish both before your next test.</p><p class="home-ask-note">${finished ? '✓ Both sets are ready.' : (loaded && done ? done + ' of ' + all + ' ready · ' : '') + MASTERY_READY.perSession + ' cards at a time · ' + homeMins(MASTERY_READY.perSession * MASTERY_READY.minPerCard)}</p></div>${homeBtn(finished ? 'Do again' : done ? 'Continue' : 'Start', `startReady(${next})`, 'home-go home-ask-go')}</section><ul class="home-list home-resume">${sets.map(row).join('')}${test}</ul>`;
}
// Near the top of Today and of the full plan, as a question nobody can miss.
const homePretestHtml = subj => { if (MASTERY_READY.subjs.includes(subj)) return homeReadyHtml(subj); const p = homePretest(subj); return `<section class="home-ask" aria-label="Before a practice test"><div><h2>Are you taking an AAMC practice test today?</h2><p>If so, do these ${p.n} ${HOME_SECTIONS[subj]} flashcards first. They cover what the test asks most.</p><p class="home-ask-note">${!p.left ? '✓ All ' + p.n + ' done. You’re ready.' : (p.done > 0 ? p.done + ' of ' + p.n + ' done · ' : '') + p.mins}</p></div>${homeBtn(p.label, 'startPretest()', 'home-go home-ask-go')}</section>`; };
// Practice: every tool, in four groups named for what the student wants to do.
function homePracticeGroups() {
  const plan = masteryPlanNow(), subj = plan.subj || 'cp', study = plan.status === 'study', sec = HOME_SECTIONS[subj];
  const go = (label, fn) => homeBtn(label, fn), ready = bankReady('cpt');
  // A drill's card count for this section; null until the cards load. Rows with 0 cards stay hidden (each section shows only its own work).
  const fc = k => { if (!ready) return null; try { return masteryFocusCards(subj, k).length; } catch (e) { return null; } };
  const learn = [], test = [], fix = [], tips = [];
  if (study) learn.push({ name: 'High-yield warm-up', line: subj === 'cars' ? 'The most-tested CARS question types.' : 'The most-tested ' + sec + ' topics.', meta: homeCards(subj === 'cars' ? MASTERY_CARS_WARMUP_N : MASTERY_WARMUP_N), btns: go('Start', 'startWarmup()') });
  if (study) learn.push({ name: 'Flashcards', line: 'More ' + sec + ' cards, like real AAMC questions.', meta: '', btns: go('Start', 'startMasteryFlashcards(true)') });
  if (study && masteryPracticeCount(subj)) learn.push({ name: 'Guided cards', line: 'Exam questions with step-by-step help.', meta: '', btns: go('Start', 'startMasteryGuided(true)') });
  learn.push({ name: 'Cards by topic', line: 'You choose the topics.', meta: homeCards(AQB_QBANK.length), btns: go('Open', "openAamcView('qbank')") });
  learn.push({ name: 'Cards by exam', line: 'You choose an AAMC practice exam.', meta: homeCards(flCount()), btns: go('Open', "openAamcView('exam')") });
  if (study && subj === 'cars') learn.push({ name: 'Prove each word', line: 'Two close choices. Find the word with no proof.', meta: ready ? homeCards(masteryProveCards().length) : '', btns: go('Start', 'startProveDrill()') });
  if (study && subj !== 'cars' && fc('graphs') !== 0) learn.push({ name: sec + ' graph drill', line: 'Read a graph or table, then answer.', meta: '', btns: go('Start', "startFocus('graphs')") });
  if (study && subj === 'bb' && MASTERY_FOCUS.aminos && fc('aminos') !== 0) learn.push({ name: 'Amino acid side chains', line: 'Read the side chain: charge and bonds.', meta: '', btns: go('Start', "startFocus('aminos')") });
  if (study && subj === 'bb' && MASTERY_FOCUS.aa && fc('aa') !== 0) learn.push({ name: 'Amino acids and proteins', line: 'Side chains, charge and enzymes.', meta: '', btns: go('Start', "startFocus('aa')") });
  if (study) {
    const review = homeQuizReview(subj), rest = homeRest(subj);
    if (rest) test.push({ name: rest.name, line: rest.line, meta: rest.meta, btns: go(rest.label, rest.fn) });
    test.push({ name: sec + ' quiz', line: review === 0 ? 'Timed, like the real test.' : 'A short review first. Then the timed quiz.', meta: '', btns: go('Start', review === 0 ? "startMasteryTest('daily')" : 'startPreQuiz()') });
    if (MASTERY_SET_SUBJS.includes(subj)) test.push({ name: 'Full ' + sec + ' section', line: 'No timer. Go at your own pace.', meta: '', btns: [1, 2, 3].map(k => { const saved = masterySavedSection(k, subj); return go((saved ? 'Resume ' : 'Set ') + k, `startCpSection(${k},false,'${subj}')`); }).join('') });
  } else if (plan.status === 'diagnostic') test.push({ name: sec + ' starting test', line: 'Take this first. It finds your weak topics.', meta: '', btns: go('Start', "startMasteryTest('diagnostic')") });
  if (MASTERY_READY.subjs.includes(subj)) test.push({ name: 'Get ready for the AAMC exam', line: 'Two sets that cover all 7 AAMC tests.', meta: homeCards(MASTERY_READY.sizes[0] + MASTERY_READY.sizes[1]), btns: go('Set 1', 'startReady(1)') + go('Set 2', 'startReady(2)') });
  test.push(homePretestRow(subj));
  test.push({ name: 'Full-length exam', line: 'All four sections, timed, with breaks.', meta: FULL_EXAMS.length + ' exams', btns: go('Open', "setMode('exam')") });
  const flags = Object.keys(flaggedIds() || {}).length;
  fix.push({ name: 'This week’s ' + sec + ' misses', line: 'Every ' + sec + ' card you missed in 7 days.', meta: '', btns: go('Start', 'startWeekMisses()') });
  // Tell-apart sets: only this section's, once its cards have loaded.
  const sets = Object.keys(MASTERY_FOCUS).filter(k => /^pairs/.test(k) && fc(k) > 0);
  if (sets.length) fix.push({ name: 'Look-alikes', line: sec + ' cards that are easy to mix up.', meta: '', btns: sets.map((k, i) => go('Set ' + (i + 1), `startFocus('${k}')`)).join('') });
  homeExtraRows(subj).forEach(r => fix.push({ ...r, name: 'Extra review: ' + r.name }));
  fix.push({ name: 'Flagged cards', line: 'Cards you flagged.', meta: flags ? homeCards(flags) : 'None yet', btns: go('Open', 'showFlags()') });
  tips.push({ name: 'Rules and passage guides', line: 'Quick rules, and where to look in a passage.', meta: '', btns: go('Open', "openAamcView('rules')") });
  if (study && subj === 'cp') tips.push({ name: 'Rules warm-up', line: 'Short problems. One rule each.', meta: homeCards(MASTERY.rulesPerDay), btns: go('Start', 'startMasteryRules(true)') });
  tips.push({ name: 'Spot the tell', line: 'Find the clue that gives the answer. 10 seconds a card.', meta: '', btns: go('Start', `startTellDrill('${subj}')`) });
  tips.push({ name: 'Periodic table', line: 'The same one you get on the MCAT.', meta: '', btns: go('Open', 'togglePeriodicTable()') });
  return { plan, groups: [['Learn with flashcards', 'New topics and quick review', learn], ['Test yourself', 'Quizzes, sections and full exams', test], ['Fix your mistakes', 'Only cards you missed, mix up or flagged', fix], ['Learn the shortcuts', 'Faster ways to find the answer', tips]] };
}
function homePracticeHtml(open = []) {
  const { plan, groups } = homePracticeGroups();
  return `<h1 class="home-h1">What do you want to do?</h1><p class="home-lead">Pick a section. Then open a group.</p>${homePicks(plan)}${plan.subj === 'cars' ? carsTipsHtml('practice-home') : ''}${homeScoreBar()}` +
    groups.map(([name, line, rows], i) => `<details class="home-group"${open[i] ? ' open' : ''}><summary><div class="home-grow"><b>${name}</b><span>${line}</span></div></summary><ul class="home-list">${rows.map(homeRow).join('')}</ul></details>`).join('');
}
function homeSettingsHtml() {
  const plan = masteryPlanNow(), m = masteryLoad(), timer = studyTimerState();
  const pick = (label, fn, list, cur, text) => `<label>${label} <select data-change="${fn}(this.value)">${list.map(v => `<option value="${v}"${v === cur ? ' selected' : ''}>${text ? text(v) : v}</option>`).join('')}</select></label>`;
  const rows = [
    { name: 'Test date', line: 'Plans your full-length exams.', btns: homeBtn('Set date', 'showPlan()') },
    { name: 'My AAMC scores', line: 'Save your official practice exam scores.', btns: homeBtn('Open', 'showOfficialScores()') },
    ...(plan.status === 'study' ? [{ name: 'Retake the starting test', line: 'Finds your weak ' + HOME_SECTIONS[plan.subj] + ' topics again.', btns: homeBtn('Retake', "startMasteryTest('diagnostic')") }] : []),
    { name: 'Erase my progress', line: 'This can’t be undone. It asks first.', btns: homeBtn('Erase', 'resetProgress()') },
  ];
  return `<div class="home-form">${pick('Score goal', 'setMasteryGoal', MASTERY.goals, m.goal)}${pick('Cards a day', 'setMasteryPerDay', MASTERY.perDay, m.perDay)}${pick('Remind me to take a break', 'setStudyTimerGoal', [25, 45, 60], timer.goal, v => 'Every ' + v + ' min')}</div><ul class="home-list">${rows.map(homeRow).join('')}</ul>`;
}
// Help: shown above the sources, terms and privacy text (showAbout in app.js).
function homeHelpHtml() {
  const words = [['High yield', 'Asked most on the 6 AAMC tests we counted.'], ['The tell', 'The clue in a question that points to the answer.'], ['Guided card', 'An exam question with step-by-step help.'], ['Section', 'One of the MCAT’s four parts.'], ['Score', 'Each section is scored from 118 to 132.']];
  const steps = [['Learn', 'Do your flashcards.'], ['Practice', 'Fix the cards you missed.'], ['Test', 'Take a timed quiz. Your misses come back later.']];
  const find = [['today', 'index', 'What should I do now?', 'Today'], ['final30', 'final30', 'My test is in 30 days or less.', 'Final 30 days'], ['practice', 'practice', 'I want to pick what to study.', 'Practice'], ['progress', 'score-report', 'How am I doing?', 'Progress'], ['settings', 'settings', 'I want to sign in or change my goal.', 'Settings']];
  return `<h1 class="home-h1">How this works</h1><p class="home-lead">Three steps a day. One section at a time.</p>
    <ol class="home-list">${steps.map((s, i) => `<li><span class="home-num">${i + 1}</span><div class="home-grow"><b>${s[0]}</b><span>${s[1]}</span></div></li>`).join('')}</ol>
    <h2 class="home-h2">Where do I go?</h2>
    <ul class="home-list">${find.map(f => `<li><div class="home-grow"><b>${f[2]}</b></div><a class="home-small" data-study-page="${f[1]}" href="${f[1]}.html">${f[3]}</a></li>`).join('')}</ul>
    <h2 class="home-h2">Words you’ll see</h2>
    <dl class="home-words">${words.map(w => `<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join('')}</dl>
    <h2 class="home-h2">Sources and rules</h2>`;
}
// Progress: each section's newest test next to the goal, and the topics to study next.
function homeProgressHtml() {
  const m = masteryLoad(), plan = masteryPlanNow(), pct = v => ((Math.min(132, Math.max(118, v)) - 118) / 14 * 100).toFixed(1);
  const rows = MASTERY.order.map(s => {
    const t = m.tests.filter(x => x.subj === s && Number.isFinite(x.scaled)).at(-1), v = t ? t.scaled : null;
    return `<div class="home-bar"><span>${HOME_SECTIONS[s]}</span><div class="home-track">${v ? `<div class="home-fill" data-css="width:${pct(v)}%"></div>` : ''}<div class="home-goal" data-css="left:${pct(m.goal)}%"></div></div><strong>${v || '–'}</strong></div>`;
  }).join('');
  const weak = (plan.weak || []).slice(0, 4);
  return `<h1 class="home-h1">How am I doing?</h1><p class="home-lead">Your newest test in each section. The gold line is your goal: ${m.goal}.</p><div class="home-panel">${rows}</div>` +
    (weak.length ? `<h2 class="home-h2">Weakest ${HOME_SECTIONS[plan.subj]} topics</h2><ul class="home-list">${weak.map(w => `<li><div class="home-grow"><b>${esc(AAMC_CAT_LABEL(w.code))}</b><span>${w.pct}% right on your last test</span></div></li>`).join('')}</ul><p class="home-score">Today’s flashcards start with these.</p>` : '');
}
// Today, Practice and Settings are drawn together (renderDailyPlan calls this), so a section change shows everywhere.
// A bad synced record never takes down a page: the full plan below Today still works.
function renderHomePages() {
  const draw = (id, html) => { const el = $(id); if (!el) return; try { el.innerHTML = html(el); } catch (e) { el.innerHTML = '<h1 class="home-h1">What to study today</h1><p class="home-lead">Some saved progress could not be read. Open “See the full plan” below to keep studying.</p>'; } };
  draw('today-simple', homeTodayHtml);
  draw('practice-home', el => homePracticeHtml(typeof el.querySelectorAll === 'function' ? [...el.querySelectorAll('.home-group:not(.cars-tips)')].map(d => d.open) : []));
  draw('settings-form', homeSettingsHtml);
  draw('final30-home', homeFinal30Html);
}
