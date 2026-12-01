// Subject progression uses transparent study heuristics, not validated MCAT cutoffs.
// Test mode (diagnostic, quizzes, untimed sections) moves like the real exam (the user, 2026-11-30: "skip ahead and
// revisit the question if they don't have time to calculate or they want to get the easy ones first"): answer in any
// order, change an answer until the end, skip, go back, mark for review, and a Review screen before ending.
// pq.results[i] is question i's answer, a hole until answered; finishSubjectMini scores the holes as unanswered.
function miniAnswer(chosen, other, ms) {
  if (!pq.mini || pq.mini.completed) return;
  const i = pq.idx, view = pq.views[i], prev = pq.results[i];
  pq.results[i] = { view, chosen, other, right: chosen === view.ans, ms: prev ? prev.ms || 0 : ms };
  pq.answered = true;
  miniMarkChoice(chosen); masterySaveSection(); miniNav();
}
function miniMarkChoice(chosen) {
  pq.views[pq.idx].choices.forEach((_, i) => { const b = $('pc-' + i); if (!b) return; b.classList.toggle('selected', i === chosen); b.setAttribute('aria-pressed', i === chosen ? 'true' : 'false'); });
}
const miniAnsweredN = () => pq.results.filter(Boolean).length;
function miniNav() {
  const el = $('pp-next');
  if (!el || !pq.mini || pq.mini.completed) return;
  const i = pq.idx, n = pq.views.length, marked = !!(pq.mini.marked && pq.mini.marked[i]);
  $('pp-score').textContent = miniAnsweredN() + '/' + n + ' answered · feedback at end';
  el.innerHTML = '<p class="muted-note">' + (pq.results[i] ? 'Answer recorded. You can change it until you end the test.' : 'Not answered yet: you can skip it and come back.') + ' Feedback follows the complete test.</p>' +
    '<div class="exam-nav mini-nav"><button class="next-btn secondary" data-click="miniGo(' + (i - 1) + ')"' + (i === 0 ? ' disabled' : '') + '>← Previous</button>' +
    '<button class="next-btn secondary" data-click="miniMark()" aria-pressed="' + marked + '">⚑ ' + (marked ? 'Marked' : 'Mark') + '</button>' +
    '<button class="next-btn secondary" data-click="miniReview()">Review</button>' +
    '<button class="next-btn" id="pp-next-btn" data-click="nextPassageQ()">' + (i + 1 === n ? 'Review &amp; end →' : 'Next →') + '</button></div>';
}
function miniGo(i) {
  if (!pq.mini || pq.mini.completed || !(i >= 0 && i < pq.views.length)) return;
  pq.idx = i; masterySaveSection(); renderPassageQuestion();
  const box = $('pp-question-box'); if (box && box.scrollIntoView) box.scrollIntoView({ block: 'start' });
}
function miniMark() {
  if (!pq.mini || pq.mini.completed) return;
  const m = pq.mini.marked = pq.mini.marked || {};
  if (m[pq.idx]) delete m[pq.idx]; else m[pq.idx] = true;
  masterySaveSection(); miniNav();
}
let miniEndArmed = false;
function miniReview() {
  if (!pq.mini || pq.mini.completed) return;
  miniEndArmed = false;
  const n = pq.views.length, marks = pq.mini.marked || {}, un = n - miniAnsweredN(), box = $('pp-passage-box');
  $('pp-counter').textContent = 'Review';
  box.innerHTML = '<p class="muted-note">Review: select a number to go back to that question.</p>';
  if (box.dataset) box.dataset.shown = '';
  $('pp-question-box').innerHTML = '<div class="interstitial left"><h2>Review</h2><p>' + (n - un) + ' answered · <b>' + un + ' unanswered</b> · ' + Object.keys(marks).length + ' marked. Select a number to go to that question.</p>' +
    '<div class="nav-grid">' + pq.views.map((_, i) => '<button class="nav-cell' + (pq.results[i] ? ' answered' : '') + (marks[i] ? ' marked' : '') + '" data-click="miniGo(' + i + ')" aria-label="Question ' + (i + 1) + (pq.results[i] ? ', answered' : ', unanswered') + (marks[i] ? ', marked' : '') + '">' + (i + 1) + '</button>').join('') + '</div>' +
    '<div class="legend"><span class="nav-cell answered">1</span> answered <span class="nav-cell">1</span> unanswered <span class="nav-cell marked">1</span> marked</div>' +
    (un ? '<p>No penalty for guessing: answer every question before you end.</p>' : '') +
    '<div class="btn-row"><button class="new-quiz-btn secondary" data-click="miniGo(' + pq.idx + ')">Return to question ' + (pq.idx + 1) + '</button>' +
    '<button class="new-quiz-btn" id="mini-end-btn" data-click="miniEnd()">End test and see results</button></div></div>';
}
// Ending with questions unanswered takes a second tap in the page (no browser pop-up: some app windows block them).
function miniEnd() {
  if (!pq.mini || pq.mini.completed) return;
  const un = pq.views.length - miniAnsweredN();
  if (un && !miniEndArmed) { miniEndArmed = true; const b = $('mini-end-btn'); if (b) b.textContent = '⚠ ' + un + ' unanswered · tap again to end'; return; }
  miniEndArmed = false;
  finishSubjectMini();
}
function logStudyWork(subj, kind, correct, total) {
  const history = store.get(KEYS.studyPath, []);
  history.push({ t: Date.now(), day: localDay(), subj, kind, correct, total });
  store.set(KEYS.studyPath, history.slice(-500));
}
function finishSubjectMini() {
  setTimeout(() => window.McatAccount?.flush?.(), 0);
  const mini = pq.mini;
  if (!mini || mini.completed) return;
  mini.completed = true;
  if (mini.sectionN) store.del(KEYS.cpSection);   // a finished section no longer resumes
  stopPassageTimer();
  if (typeof document !== 'undefined' && document.body) document.body.classList.remove('exam-mode');
  // A timed-out test includes all unattempted items as misses, once.
  // A timed-out or ended test scores every question not answered (skipped or not reached) as a miss, once.
  for (let i = 0; i < pq.views.length; i++) if (!pq.results[i]) pq.results[i] = { view: pq.views[i], chosen: null, other: null, right: false, ms: 0 };
  pq.results.length = pq.views.length;
  store.batch(() => {
  const ps = store.get(KEYS.passages, {});
  pq.results.forEach((r, i) => {
    const item = mini.items[i];
    countAnswerToday();
    // Keep this as passage/recall evidence, not a validated full-length score.
    if (item.passage) {
      recordEvidence('passage', disciplineOfPassage(item.passage, r.view.q), r.right);
      if (r.view.q.skill) recordEvidence('skill', r.view.q.skill, r.right);
    } else {
      // Test-only stand-alones (the C/P diagnostic and quizzes) have no flashcard behind them: no recall stats or memory.
      if (r.view.q.key) {
      const stats = store.get(KEYS.stats, {}), q = r.view.q, row = stats[q.key] || { c: 0, t: 0 };
      row.t++; if (r.right) row.c++; stats[q.key] = row; store.set(KEYS.stats, stats);
      if(r.chosen!=null)updateMemory(q, r.right, r.other == null ? null : 'unsure', r.ms);
      }
    }
    if (!r.right) logError({ id: r.view.q.id || 'mini_' + mini.subj + '#' + i, disc: mini.mastery ? (item.passage ? disciplineOfPassage(item.passage, r.view.q) : disciplineOfRecall(r.view.q)) : mini.subj, key: item.passage ? null : r.view.q.key, type: 'unlabeled', chosen: r.chosen == null ? '(unanswered)' : r.view.choices[r.chosen], answer: r.view.choices[r.view.ans], src: 'mini' });
  });
  mini.passages.forEach(p => {
    const results = pq.results.filter((_, i) => mini.items[i].passage?.id === p.id);
    recordPassageEvidence(p, results, mini.firstExposures[p.id], 'mini');
    const score = pct(results.filter(r => r.right).length, results.length), prev = ps[p.id] || { attempts: 0, best: 0 };
    ps[p.id] = { attempts: prev.attempts + 1, last: score, best: Math.max(prev.best, score), lastAt: Date.now() };
  });
  store.set(KEYS.passages, ps);
  });
  const correct = pq.results.filter(r => r.right).length, total = pq.results.length;
  logStudyWork(mini.subj, 'mini', correct, total);
  $('pp-fill').style.width = '100%'; $('pp-passage-box').innerHTML = '';
  $('pp-score').textContent = '✓ ' + correct + '/' + total;
  const reviewHtml = pq.results.map((r, i) => { const source = mini.items[i].passage; return (source && (i === 0 || mini.items[i - 1].passage?.id !== source.id) ? '<details class="results-card"><summary>Review passage: ' + esc(source.title) + '</summary>' + passageCard(source.topic || '', source.title, source.passage, source.figure, source.scheme, source.figures) + '</details>' : '') + reviewItem({ stem: r.view.q.q, choices: r.view.choices, ans: r.view.ans, chosen: r.chosen, other: r.other, exp: r.view.q.exp, otherHandler: 'setMiniReviewAlternative.bind(null,'+i+')', otherId: 'mini-other-'+i, tag: 'Q' + (i + 1), passageTitle: mini.items[i].passage?.title, twin: r.view.q.twin }); }).join('');
  if (mini.mastery) { $('pp-question-box').innerHTML = masteryFinishTest(mini, pq.results) + '<div class="results-card"><div class="section-label">Review every question</div></div>' + reviewHtml; snapshotEstimate(); return; }
  $('pp-question-box').innerHTML = '<div class="results-hero"><div class="r-label">Subject mini test complete</div><div class="score-pct">' + pct(correct, total) + '%</div><div class="score-sub">' + correct + '/' + total + ' · ' + esc(DISCIPLINES[mini.subj]) + ' · ' + fmtTime(Date.now() - pq.startedAt) + '</div></div><div class="results-card"><p>Review the explanations, then drill recall in this subject before the next passage. This mini test is practice, not a scaled MCAT score.</p><div class="btn-row">' + (mini.subj === 'cars' ? '' : '<button class="new-quiz-btn" data-click="leaveMiniForRecall()">Reinforce this subject</button>') + '<button class="new-quiz-btn secondary" data-click="goHome()">Home</button></div></div>' + reviewHtml;
  snapshotEstimate();
}
function leaveMiniForRecall() {
  if (!pq.mini?.completed) return;
  const subj = pq.mini.subj;
  const missed = pq.results.filter((r, i) => !r.right && !pq.mini.items[i].passage).map(r => r.view.q);
  const unique = [...new Map(missed.map(q => [q.baseId || q.id, q])).values()];
  const ids = new Set(unique.map(q => q.baseId || q.id));
  const extra = pickQuestions(QB.filter(q => disciplineOfRecall(q) === subj && !ids.has(q.id)), Math.max(0, 10 - unique.length));
  pq.mini = null;
  if (subj !== 'cars' && unique.length + extra.length) beginQuiz([...unique, ...extra], DISCIPLINES[subj] + ' · reinforce mini test');
}


