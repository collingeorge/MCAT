/* Static HTML page routes. No answers or personal study data are put in URLs. */
(() => {
  'use strict';
  // Clickjacking fallback (2026-11-29 security review): the proxy sends frame protection; if another site still
  // embeds the app, hide it so no click can be redirected.
  if (typeof window !== 'undefined' && typeof document !== 'undefined' && document.documentElement) {
    let framed = true;
    try { framed = window.top !== window.self; } catch (e) { /* a cross-origin parent: framed */ }
    if (framed) document.documentElement.hidden = true;
  }
  if (typeof history === 'undefined' || !location.pathname) return;
  const titles = {index:'Today',final30:'Final 30 days',practice:'Practice',settings:'Settings',exams:'Full-length exams',aamc:'Cards by topic',flprep:'Cards by exam','score-report':'Progress',about:'Help','recall-session':'Flashcard session','passage-session':'Passage session','exam-session':'Exam session',results:'Session results','exam-results':'Exam results'};
  // passages.html (the removed Passages tab) and recall.html have no route: old links open Today.
  const modes = {exams:'exam',aamc:'aamc',flprep:'flprep'};
  let applying = false;
  let current = 'index';
  const pageFromURL = () => location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  function context(page) {
    const params = new URLSearchParams();
    // A timed test (diagnostic or quiz) has no single passage: its URL names none.
    const testRunning = page === 'passage-session' && typeof pq !== 'undefined' && !!pq.mini;
    if (page === 'passage-session' && !testRunning && PASSAGE_BY_ID.has(selectedPassageId)) params.set('passage', selectedPassageId);
    if (['exam-session','exam-results'].includes(page) && exam) params.set('exam', FULL_EXAMS[exam.ei].id);
    return params.size ? '?' + params.toString() : '';
  }
  function paint(page) {
    current = page;
    const focused = ['exams','aamc','flprep'].includes(page);
    $('home-score').hidden = focused;
    $('home-actions').hidden = focused;
    if ($('today-plan')) $('today-plan').hidden = focused;
    const heading = document.querySelector('.hero-title');
    const rules = page === 'aamc' && typeof aamcView === 'function' && aamcView() === 'rules';
    heading.textContent = rules ? 'Rules and passage guides' : focused ? titles[page] : 'MCAT Study App';
    const sub = document.querySelector('.hero-sub');
    if (sub) sub.textContent = rules ? 'Learn a rule. Then try it.' : {exams:'Timed, like the real MCAT. Your progress is saved if you stop.',aamc:'You choose the topics.',flprep:'You choose the practice exam.'}[page] || '';
    // The page shown: css/portfolio-theme.css shows each page's own parts by it.
    if (document.body && document.body.dataset) document.body.dataset.view = page;
    document.title = titles[page] + ' | MCAT Study App';
    const parent = {'recall-session':'index','passage-session':'index','exam-session':'practice','exam-results':'practice',exams:'practice',aamc:'practice',flprep:'practice',results:'score-report'}[page] || page;
    document.querySelectorAll('[data-study-page]').forEach(a => {
      if (a.dataset.studyPage === parent) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    const skip = document.querySelector('.study-skip');
    if (skip) skip.href = '#' + activeScreen;
  }
  function write(page, replace = false) {
    if (applying || !titles[page]) return;
    $('page-notice').hidden = true;
    const href = page + '.html' + context(page);
    if (location.pathname.split('/').pop() !== page + '.html' || location.search !== context(page)) {
      history[replace ? 'replaceState' : 'pushState']({mcatPage:page}, '', href);
    }
    paint(page);
  }
  function screen(id, page) {
    const mapped = {'screen-home':'index','screen-quiz':'recall-session','screen-passage':'passage-session','screen-exam':'exam-session','screen-results':'results','screen-exam-results':'exam-results','screen-about':'about'};
    write(page || mapped[id]);
  }
  function apply(page, fromHistory = false) {
    const priorURL = current + '.html' + context(current);
    const params = new URLSearchParams(location.search);
    const examId = params.get('exam');
    applying = true;
    if (!goHome()) {
      applying = false;
      if (fromHistory) history.pushState({mcatPage:current}, '', priorURL);
      return;
    }
    let actual = titles[page] ? page : 'index';
    let notice = '';
    if (['recall-session','passage-session','exam-session','results','exam-results'].includes(actual)) {
      if (actual === 'exam-results') {
        const ei = FULL_EXAMS.findIndex(e => e.id === examId);
        const saved = ei >= 0 && store.get(KEYS.examLast(examId), null);
        if (saved) { openLastExamReview(ei); actual = 'exam-results'; }
        else { actual = 'exams'; notice = 'No completed exam for this link is saved in this browser. Choose an exam below.'; }
      } else {
        const fallback = {'recall-session':'index','passage-session':'index','exam-session':'exams',results:'score-report'};
        actual = fallback[actual];
        notice = 'That session has ended. Your progress is saved. Press Start to keep going.';
      }
    }
    if (modes[actual]) setMode(modes[actual], false);
    else if (actual === 'score-report') showProgress();
    else if (actual === 'about') showAbout();
    applying = false;
    $('page-notice').textContent = notice;
    $('page-notice').hidden = !notice;
    if (fromHistory || actual !== page) history.replaceState({mcatPage:actual}, '', actual + '.html' + context(actual));
    paint(actual);
    const main = $(activeScreen);
    main.setAttribute('tabindex','-1');
    main.focus({preventScroll:true});
  }
  window.McatPages = {screen, mode:(mode, replace = false) => { write({exam:'exams',aamc:'aamc',flprep:'flprep'}[mode],replace); if (window.scrollTo) window.scrollTo(0, 0); }, open:page => write(page)};
  document.addEventListener('click', e => {
    const link = e.target.closest('a[data-study-page]');
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const target = link.dataset.studyPage;
    // Resolve before changing history so a cancelled mini test leaves the URL intact.
    const previous = current;
    apply(target);
    if (current === target) {
      if (previous !== target) history.pushState({mcatPage:target}, '', target + '.html' + context(target));
      else history.replaceState({mcatPage:target}, '', target + '.html' + context(target));
    }
  });
  window.addEventListener('popstate', () => apply(pageFromURL(), true));
  const initial = pageFromURL();
  apply(initial, true);
})();
