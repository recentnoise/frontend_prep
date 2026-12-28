/* ============================================================
   js/trainer.js — режим обучения (мгновенный разбор)
                   и режим экзамена (таймер, два прохода)
   Global namespace: window.CDPTrainer
   ============================================================ */
(function (global) {
  'use strict';

  var UI = global.CDPUI;
  var S = global.CDPState;
  var I = global.CDPi18n;
  var esc = UI.esc;
  var icon = UI.icon;
  var html = UI.html;

  /* ---- i18n shims (degrade to "as-is" if js/i18n.js is missing) ---- */

  function t(key, vars) { return I ? I.t(key, vars) : key; }
  function L(val, type) { return I ? I.L(val, type) : (val == null ? '' : val); }
  function Lq(q) { return (I ? I.Lq(q) : q) || {}; }
  function Loq(o) { return (I ? I.Loq(o) : o) || {}; }

  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  /* ============================================================
     PRACTICE MODE — обучение без жёсткого таймера
     ============================================================ */

  var practice = {
    subject: 'CT',
    topic: null,
    topics: null,         // multi-topic set (mixed CT+Math days); overrides subject/topic
    queue: [],
    index: 0,
    startedAt: 0,
    answered: false,
    answeredMs: 0,        // frozen elapsed time of an already-checked question
    selected: null,
    results: [],          // { qid, correct }
    errorMode: false      // «работа над ошибками»
  };

  /* Which screen the practice tab currently shows — needed so a language
     switch repaints the *same* screen instead of bouncing to the setup. */
  var practiceView = 'setup';   // 'setup' | 'question' | 'summary'

  /** Distinct topics of a subject, resolved for the current language. */
  function practiceTopics(subject) {
    var out = [];
    var seen = {};
    var qs = S.data().questions;
    for (var i = 0; i < qs.length; i++) {
      if (subject && qs[i].subject !== subject) continue;
      if (qs[i].topic === 'mock') continue;
      var tp = L(qs[i].topic);
      if (!seen[tp]) { seen[tp] = true; out.push(tp); }
    }
    return out.sort();
  }

  function buildQueue() {
    var qs = S.data().questions;
    var out = [];
    // Mixed days (e.g. "Закрепление Недели 1") carry several topics at once;
    // `practice.topics` holds that set, `practice.topic` the single-topic pick.
    var multi = practice.topics && practice.topics.length;
    for (var i = 0; i < qs.length; i++) {
      var q = qs[i];
      if (practice.errorMode) {
        if (S.inErrorBank(q.id)) out.push(q);
      } else {
        // Topics may be localised objects, so compare the resolved form.
        var tp = L(q.topic);
        if (multi) {
          if (practice.topics.indexOf(tp) === -1) continue;
        } else {
          if (practice.subject && q.subject !== practice.subject) continue;
          if (practice.topic && tp !== practice.topic) continue;
        }
        out.push(q);
      }
    }
    return out;
  }

  /**
   * Render the practice setup screen.
   * @param {Element} root
   * @param {boolean} [restoreSaved] — re-apply the saved subject/topic from
   *   localStorage. Pass false when re-rendering after the user just picked a
   *   filter, otherwise the pick is immediately overwritten.
   */
  function renderPracticeSetup(root, restoreSaved) {
    if (restoreSaved !== false) {
      var saved = S.getLastPractice();
      practice.subject = saved.subject || 'CT';
      practice.topic = saved.topic || null;
      practice.topics = null;
    }
    practice.errorMode = false;
    practiceView = 'setup';

    var subjects = [
      { id: 'CT', labelKey: 'tr.subject.ct', descKey: 'tr.subject.ct.desc', tone: 'violet' },
      { id: 'Math', labelKey: 'tr.subject.math', descKey: 'tr.subject.math.desc', tone: 'sky' }
    ];

    var subjectHtml = subjects.map(function (sb) {
      var active = practice.subject === sb.id;
      return '<button type="button" data-subject="' + sb.id + '" class="cdp-subject text-left rounded-2xl border p-4 transition ' +
        (active
          ? 'border-brand-400 bg-brand-50 ring-2 ring-brand-200'
          : 'border-slate-200 bg-white hover:border-brand-200 hover:bg-slate-50') + '">' +
        '<div class="flex items-center justify-between">' +
        '<span class="font-bold text-slate-800">' + esc(t(sb.labelKey)) + '</span>' +
        (active ? '<span class="text-brand-600">' + icon('check', 'w-4 h-4') + '</span>' : '') +
        '</div>' +
        '<p class="text-xs text-slate-500 mt-1">' + esc(t(sb.descKey)) + '</p>' +
        '</button>';
    }).join('');

    // Multi-topic mode (a mixed day): show which topics are active instead of
    // the single-subject picker, so the queue the user is about to run is legible.
    var multiBanner = '';
    if (practice.topics && practice.topics.length) {
      multiBanner =
        '<div class="mb-4 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3">' +
        '<div class="flex items-center gap-2 text-xs font-bold text-brand-800 mb-2">' +
        icon('target', 'w-4 h-4') + ' ' + esc(t('tr.setup.mixed')) + '</div>' +
        '<div class="flex flex-wrap gap-1.5">' +
        practice.topics.map(function (tp) {
          return '<span class="px-2 py-0.5 rounded-md bg-white border border-brand-200 text-[11px] font-semibold text-brand-700">' +
            esc(L(tp)) + '</span>';
        }).join('') +
        '</div></div>';
    }

    var topics = practiceTopics(practice.subject);
    var topicHtml = topics.map(function (tp) {
      var count = S.data().questions.filter(function (q) {
        return q.subject === practice.subject && L(q.topic) === tp;
      }).length;
      var active = !practice.topics && practice.topic === tp;
      return '<button type="button" data-topic="' + esc(tp) + '" class="cdp-topic px-3.5 py-2 rounded-xl border text-sm font-semibold transition ' +
        (active
          ? 'border-brand-400 bg-brand-600 text-white'
          : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700') + '">' +
        esc(L(tp)) + ' <span class="opacity-60 font-normal">· ' + count + '</span></button>';
    }).join('');

    var errCount = S.errorBankCount();
    var errBtn = errCount
      ? UI.btn(t('tr.setup.errorRun') + ' (' + errCount + ')', { act: 'start-error-run', kind: 'amber', icon: 'refresh', small: true })
      : '';

    UI.html(root,
      '<div class="cdp-fade-up">' +
      UI.sectionTitle(t('tr.setup.title'), t('tr.setup.subtitle'), errBtn) +
      multiBanner +

      UI.card('<div class="p-5">' +
        '<h3 class="font-bold text-slate-700 text-sm mb-3">' + esc(t('tr.setup.step1')) + '</h3>' +
        '<div class="grid sm:grid-cols-2 gap-3">' + subjectHtml + '</div>' +
        '</div>') +

      '<div class="mt-4">' + UI.card('<div class="p-5">' +
        '<h3 class="font-bold text-slate-700 text-sm mb-3">' + esc(t('tr.setup.step2')) +
        (practice.topic ? '' : ' <span class="font-normal text-slate-400">(' + esc(t('tr.setup.step2Hint')) + ')</span>') + '</h3>' +
        '<div class="flex flex-wrap gap-2">' +
        '<button type="button" data-topic="" class="cdp-topic px-3.5 py-2 rounded-xl border text-sm font-semibold transition ' +
        (!practice.topic ? 'border-brand-400 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300') +
        '">' + esc(t('ui.allTopics')) + '</button>' +
        topicHtml +
        '</div></div>') + '</div>' +

      '<div class="mt-5 flex flex-wrap items-center gap-3">' +
      UI.btn(t('tr.setup.start'), { act: 'start-practice', kind: 'primary', icon: 'play', id: 'btn-start-practice' }) +
      '<span class="text-xs text-slate-500" id="practice-queue-hint">' + esc(queueHint()) + '</span>' +
      '</div>' +
      '</div>');

    UI.renderMath(root);
  }

  function queueHint() {
    var n = buildQueue().length;
    return n ? t('tr.setup.queueN', { n: n }) : t('tr.setup.queueEmpty');
  }

  /** Start practice run with current filters. */
  function startPractice(errorMode) {
    practice.errorMode = !!errorMode;
    if (!practice.errorMode) S.setLastPractice(practice.subject, practice.topic);
    practice.queue = buildQueue();
    practice.index = 0;
    practice.results = [];
    if (!practice.queue.length) {
      UI.toast(practice.errorMode ? t('tr.toast.bankEmpty') : t('tr.toast.noQuestions'), 'warn');
      return;
    }
    renderQuestion();
  }

  /**
   * Move to the next question: reset the per-question state and paint it.
   * A language switch must NOT go through here — it calls paintQuestion(),
   * which keeps `selected`, `answered` and the clock untouched.
   */
  function renderQuestion() {
    var q = practice.queue[practice.index];
    if (!q) { renderPracticeSummary(); return; }

    // A toast belongs to the question that raised it («Добавлено в Банк
    // ошибок» after a wrong answer): drop it before the next one paints,
    // so Q2 never shows two stacked plaques.
    UI.clearToasts();

    practice.answered = false;
    practice.answeredMs = 0;
    practice.selected = null;
    practice.startedAt = Date.now();
    paintQuestion();
  }

  /** Paint the current question exactly as its state stands (language-safe). */
  function paintQuestion() {
    var root = UI.el('app-root');
    var q = practice.queue[practice.index];
    if (!q) { renderPracticeSummary(); return; }
    practiceView = 'question';

    var lq = Lq(q);
    var n = practice.queue.length;
    var i = practice.index;
    var optsHtml = (lq.options || []).map(function (o, idx) {
      var letter = o.match(/^\s*([A-E])\)/) ? o.match(/^\s*([A-E])\)/)[1] : LETTERS[idx];
      var text = o.replace(/^\s*[A-E]\)\s*/, '');
      return '<button type="button" data-opt="' + idx + '" class="cdp-opt w-full text-left rounded-xl border border-slate-200 bg-white px-4 py-3 ' +
        'flex gap-3 items-start">' +
        '<span class="cdp-opt-letter shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ' +
        'bg-slate-100 text-slate-500">' + esc(letter) + '</span>' +
        '<span class="min-w-0 break-words text-sm leading-relaxed text-slate-700">' + text + '</span>' +
        '</button>';
    }).join('');

    UI.html(root,
      '<div class="cdp-fade-up max-w-3xl mx-auto">' +

      // header
      '<div class="flex items-center gap-3 mb-4">' +
      '<button type="button" data-act="practice-settings" title="' + esc(t('tr.q.settingsTip')) + '" ' +
      'class="shrink-0 inline-flex items-center gap-1.5 px-2.5 h-9 rounded-xl border border-slate-200 bg-white ' +
      'text-xs font-semibold text-slate-500 hover:text-slate-700 hover:bg-slate-50 transition">' +
      icon('arrowLeft', 'w-3.5 h-3.5') + '<span class="hidden sm:inline">' + esc(t('tr.q.settings')) + '</span></button>' +
      '<button type="button" data-act="practice-exit" title="' + esc(t('tr.q.exitTip')) + '" ' +
      'class="w-9 h-9 rounded-xl border border-slate-200 bg-white ' +
      'flex items-center justify-center text-slate-500 hover:text-slate-700 hover:bg-slate-50">' +
      icon('x', 'w-4 h-4') + '</button>' +
      '<div class="flex-1">' +
      '<div class="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1.5">' +
      '<span>' + esc(t('tr.q.of', { i: i + 1, n: n })) +
      (practice.errorMode ? ' · <span class="text-amber-600">' + esc(t('tr.q.errorMode')) + '</span>' : '') + '</span>' +
      '<span id="q-timer" class="tabular-nums">' + (practice.answered ? esc(fmtQMs(practice.answeredMs)) : '0' + esc(t('ui.sec'))) + '</span></div>' +
      UI.progressBar(Math.round(((i) / n) * 100)) +
      '</div></div>' +

      // question card
      UI.card('<div class="p-5 sm:p-6">' +
        '<div class="flex flex-wrap items-center gap-2 mb-3">' +
        UI.subjectBadge(lq.subject) +
        UI.badge(lq.topic, 'bg-slate-100 text-slate-600 border-slate-200') +
        UI.diffBadge(lq.difficulty) +
        (S.inErrorBank(q.id) ? UI.badge(t('ui.q.inErrorBank'), 'bg-amber-100 text-amber-700 border-amber-200') : '') +
        '</div>' +
        '<p class="whitespace-pre-line text-base sm:text-[17px] leading-relaxed text-slate-800 font-medium mb-4">' + lq.question + '</p>' +
        '<div class="space-y-2" id="opt-list">' + optsHtml + '</div>' +
        '<div id="feedback-area" class="mt-4"></div>' +
        '</div>') +

      // actions
      '<div class="mt-4 flex flex-wrap items-center gap-2">' +
      '<button type="button" id="btn-check" data-act="check-answer"' + (practice.selected == null ? ' disabled' : '') +
      ' class="px-5 py-2.5 rounded-xl font-semibold text-sm ' +
      'bg-brand-600 text-white shadow-sm transition active:scale-[.98] disabled:opacity-40 disabled:cursor-not-allowed">' +
      esc(t('tr.q.check')) + '</button>' +
      '<button type="button" id="btn-manual-error" data-act="add-error-manual" class="' + (practice.answered ? '' : 'hidden ') +
      'px-4 py-2.5 rounded-xl font-semibold text-sm ' +
      'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition">' +
      icon('plus', 'w-4 h-4 inline -mt-0.5') + ' ' + esc(t('tr.q.toBank')) + '</button>' +
      '<button type="button" id="btn-next" data-act="next-question" class="' + (practice.answered ? '' : 'hidden ') +
      'ml-auto px-5 py-2.5 rounded-xl font-semibold text-sm ' +
      'bg-slate-800 text-white hover:bg-slate-900 transition">' +
      esc(practice.index === practice.queue.length - 1 ? t('tr.q.toResults') : t('tr.q.next')) +
      ' ' + icon('arrowRight', 'w-4 h-4 inline -mt-0.5') + '</button>' +
      '</div></div>');

    UI.renderMath(root);

    // Restore whatever state the question was already in.
    if (practice.answered) applyAnswerUI();
    else if (practice.selected != null) markSelected(practice.selected);
    startQuestionTimer();
  }

  /** "3с" / "1м 5с" in the active language. */
  function fmtQMs(ms) {
    var s = Math.round(ms / 1000);
    return s < 60
      ? Math.max(1, s) + t('ui.sec')
      : Math.floor(s / 60) + t('ui.min') + ' ' + (s % 60) + t('ui.sec');
  }

  var qTimerId = null;
  function startQuestionTimer() {
    if (qTimerId) { clearInterval(qTimerId); qTimerId = null; }
    var node = UI.el('q-timer');
    if (!node) return;
    if (practice.answered) {           // already checked — show the frozen time
      node.textContent = fmtQMs(practice.answeredMs);
      node.className = 'tabular-nums text-slate-400';
      return;
    }
    if (practice.selected == null) node.textContent = '0' + t('ui.sec');
    var t0 = practice.startedAt;
    qTimerId = setInterval(function () {
      if (!UI.el('q-timer')) { clearInterval(qTimerId); qTimerId = null; return; }
      if (practice.answered) { clearInterval(qTimerId); qTimerId = null; return; }
      var s = Math.round((Date.now() - t0) / 1000);
      node.textContent = (s < 60
        ? s + t('ui.sec')
        : Math.floor(s / 60) + t('ui.min') + ' ' + (s % 60) + t('ui.sec'));
    }, 500);
  }

  /** Highlight one option as picked (pure DOM — no state change). */
  function markSelected(idx) {
    var list = UI.el('opt-list');
    if (!list) return;
    var btns = list.querySelectorAll('[data-opt]');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var isSel = Number(b.getAttribute('data-opt')) === idx;
      b.className = 'cdp-opt w-full text-left rounded-xl border px-4 py-3 flex gap-3 items-start ' +
        (isSel
          ? 'border-brand-400 bg-brand-50 ring-2 ring-brand-200'
          : 'border-slate-200 bg-white');
      var letter = b.querySelector('.cdp-opt-letter');
      if (letter) {
        letter.className = 'cdp-opt-letter shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ' +
          (isSel ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-500');
      }
    }
    var check = UI.el('btn-check');
    if (check) check.disabled = false;
  }

  function selectOption(idx) {
    if (practice.answered) return;
    practice.selected = idx;
    markSelected(idx);
  }

  /** Check the picked option: state, records, toasts, then the DOM update. */
  function checkAnswer() {
    if (practice.answered || practice.selected == null) return;
    var q = practice.queue[practice.index];
    var correct = practice.selected === q.correctIndex;
    var ms = Date.now() - practice.startedAt;

    practice.answered = true;
    practice.answeredMs = ms;
    if (qTimerId) { clearInterval(qTimerId); qTimerId = null; }

    // record
    S.recordAttempt(q.id, correct, practice.errorMode ? 'error-run' : 'practice', ms);
    practice.results.push({ qid: q.id, correct: correct });

    if (correct) {
      var st = S.noteCorrect(q.id);
      if (st === 'mastered') {
        S.removeError(q.id);
        UI.toast(t('tr.q.toastMastered'), 'ok');
      } else if (st === 'streak') {
        UI.toast(t('tr.q.toastStreak'), 'ok');
      }
    } else {
      S.addError(q.id, practice.errorMode ? 'error-run' : 'practice', { correct: false });
      UI.toast(t('tr.q.toastAdded'), 'warn');
    }

    applyAnswerUI();
  }

  /**
   * Lock the options, freeze the clock and draw the explanation.
   * Reads only `practice` state, so a language switch can call it again.
   */
  function applyAnswerUI() {
    var q = practice.queue[practice.index];
    if (!q) return;
    var lq = Lq(q);
    var sel = practice.selected;
    var correct = sel === q.correctIndex;

    var timerNode = UI.el('q-timer');
    if (timerNode) {
      timerNode.textContent = fmtQMs(practice.answeredMs);
      timerNode.className = 'tabular-nums text-slate-400';
    }

    // lock + highlight options
    var list = UI.el('opt-list');
    if (list) {
      var btns = list.querySelectorAll('[data-opt]');
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        var idx = Number(b.getAttribute('data-opt'));
        b.classList.add('locked');
        var letter = b.querySelector('.cdp-opt-letter');
        if (idx === q.correctIndex) {
          b.className = 'cdp-opt locked w-full text-left rounded-xl border-2 border-emerald-400 bg-emerald-50 px-4 py-3 flex gap-3 items-start';
          if (letter) letter.className = 'cdp-opt-letter shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold bg-emerald-600 text-white';
        } else if (idx === sel) {
          b.className = 'cdp-opt locked sel-wrong w-full text-left rounded-xl border-2 border-rose-300 bg-rose-50 px-4 py-3 flex gap-3 items-start';
          if (letter) letter.className = 'cdp-opt-letter shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold bg-rose-500 text-white';
        } else {
          b.className = 'cdp-opt locked w-full text-left rounded-xl border border-slate-200 bg-white px-4 py-3 flex gap-3 items-start opacity-70';
        }
      }
    }

    // feedback
    var fa = UI.el('feedback-area');
    if (!fa) return;
    var verdict = correct
      ? '<div class="cdp-pop flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 ' +
        'text-emerald-800 font-bold text-sm">' + icon('check', 'w-5 h-5') + ' ' + esc(t('tr.q.correct')) + '</div>'
      : '<div class="cdp-pop flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 ' +
        'text-rose-800 font-bold text-sm">' + icon('x', 'w-5 h-5') + ' ' +
        esc(t('tr.q.wrong', { letter: LETTERS[q.correctIndex] })) + '</div>';

    var expl = lq.explanation || {};
    var distractors = (expl.distractors || []).map(function (d) {
      return '<li class="text-sm text-slate-600 leading-relaxed">' + d + '</li>';
    }).join('');

    UI.html(fa,
      verdict +
      '<div class="cdp-fade-up mt-3 space-y-3">' +
      '<div class="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">' +
      '<div class="flex items-center gap-2 mb-2 text-emerald-800 font-bold text-sm">' +
      icon('check', 'w-4 h-4') + ' ' + esc(t('ui.q.whyCorrect', { letter: UI.optLetter(lq, lq.correctIndex) })) + '</div>' +
      '<div class="text-sm text-emerald-900 leading-relaxed">' + UI.stripAnswerLabel(expl.correct) + '</div></div>' +
      (distractors ?
        '<div class="rounded-xl border border-slate-200 bg-slate-50 p-4">' +
        '<div class="flex items-center gap-2 mb-2 text-slate-700 font-bold text-sm">' +
        icon('alert', 'w-4 h-4') + ' ' + esc(t('tr.q.whyTraps')) + '</div>' +
        '<ul class="space-y-2 list-disc pl-4">' + distractors + '</ul></div>' : '') +
      '</div>');
    UI.mathTarget(fa);
    UI.renderMath(fa);

    // toggle buttons
    var check = UI.el('btn-check');
    if (check) check.classList.add('hidden');
    var next = UI.el('btn-next');
    if (next) {
      next.classList.remove('hidden');
      next.innerHTML = esc(practice.index === practice.queue.length - 1 ? t('tr.q.toResults') : t('tr.q.next')) +
        ' ' + icon('arrowRight', 'w-4 h-4 inline -mt-0.5');
    }
    var manual = UI.el('btn-manual-error');
    if (manual) { manual.classList.remove('hidden'); syncBankButton(q); }
  }

  /**
   * «В Банк ошибок» — one scheme, no inversion. The old logic hid the button
   * after a WRONG answer (the question was auto-added anyway) and showed it
   * after a CORRECT one, which read as «the bank button appears when you are
   * right». Now the label mirrors the bank state instead:
   *
   *   - before Check                     → hidden (nothing to decide yet);
   *   - after Check, question OUTSIDE   → amber «В Банк ошибок»: the manual
   *     add (a correct answer normally lands here);
   *   - after Check, question INSIDE    → muted «Уже в Банке ошибок»: a wrong
   *     answer auto-adds it, or the user just added it by hand; clicking only
   *     re-announces that (tr.q.toastAlready).
   *
   * So after any answer the button is visible and always tells the truth
   * about what the bank holds.
   */
  function syncBankButton(q) {
    var manual = UI.el('btn-manual-error');
    if (!manual || !q) return;
    if (S.inErrorBank(q.id)) {
      manual.className = 'px-4 py-2.5 rounded-xl font-semibold text-sm ' +
        'bg-slate-100 text-slate-500 border border-slate-200 transition';
      manual.innerHTML = icon('check', 'w-4 h-4 inline -mt-0.5') + ' ' + esc(t('tr.q.inBank'));
    } else {
      manual.className = 'px-4 py-2.5 rounded-xl font-semibold text-sm ' +
        'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition';
      manual.innerHTML = icon('plus', 'w-4 h-4 inline -mt-0.5') + ' ' + esc(t('tr.q.toBank'));
    }
  }

  function addErrorManually() {
    var q = practice.queue[practice.index];
    if (!q) return;
    if (S.inErrorBank(q.id)) { UI.toast(t('tr.q.toastAlready'), 'info'); return; }
    S.addError(q.id, 'manual', { correct: true });
    UI.toast(t('tr.q.toastAddManual'), 'ok');
    syncBankButton(q);   // flip to «Уже в Банке ошибок» — the button stays
  }

  function nextQuestion() {
    practice.index++;
    if (practice.index >= practice.queue.length) renderPracticeSummary();
    else renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderPracticeSummary() {
    var root = UI.el('app-root');
    practiceView = 'summary';
    var total = practice.results.length;
    var correct = practice.results.filter(function (r) { return r.correct; }).length;
    var pct = total ? Math.round((correct / total) * 100) : 0;
    var wrong = practice.results.filter(function (r) { return !r.correct; });

    var wrongList = wrong.map(function (r) {
      var raw = S.questionById(r.qid);
      if (!raw) return '';
      var q = Lq(raw);
      return '<button type="button" data-act="open-q" data-id="' + esc(q.id) + '" ' +
        'class="w-full text-left rounded-xl border border-rose-200 bg-rose-50/50 px-4 py-3 hover:bg-rose-50 transition">' +
        '<div class="flex items-center gap-2 text-xs font-semibold text-rose-600 mb-1">' +
        UI.subjectBadge(q.subject) + UI.badge(q.topic, 'bg-slate-100 text-slate-500 border-slate-200') + '</div>' +
        '<div class="text-sm text-slate-700 cdp-line-clamp-3">' + q.question + '</div></button>';
    }).join('');

    UI.html(root,
      '<div class="cdp-fade-up max-w-2xl mx-auto text-center">' +
      '<div class="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white shadow-lg">' +
      icon('sparkle', 'w-10 h-10') + '</div>' +
      '<h2 class="mt-4 text-2xl font-bold text-slate-800">' + esc(t('tr.sum.title')) + '</h2>' +
      '<p class="mt-1 text-slate-500 text-sm">' + esc(t('tr.sum.score', { c: correct, t: total, p: pct })) + '</p>' +

      '<div class="mt-5 max-w-xs mx-auto">' + UI.progressBar(pct,
        pct >= 80 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-rose-500') + '</div>' +

      (wrongList ?
        '<div class="mt-6 text-left">' +
        '<h3 class="font-bold text-slate-700 text-sm mb-2">' + esc(t('tr.sum.mistakes')) + ' (' + wrong.length + ')</h3>' +
        '<div class="space-y-2">' + wrongList + '</div></div>' :
        '<p class="mt-6 text-emerald-700 font-semibold text-sm">' + esc(t('tr.sum.perfect')) + '</p>') +

      '<div class="mt-7 flex flex-wrap justify-center gap-2">' +
      UI.btn(t('tr.sum.again'), { act: 'practice-again', kind: 'primary', icon: 'refresh' }) +
      UI.btn(t('tr.sum.toPlan'), { act: 'go-tab', tab: 'roadmap', kind: 'ghost' }) +
      UI.btn(t('tr.sum.bank'), { act: 'go-tab', tab: 'errors', kind: 'ghost' }) +
      '</div></div>');
    UI.renderMath(root);
  }

  /* ============================================================
     EXAM MODE — таймер, два прохода, итоги
     ============================================================ */

  var exam = {
    kind: null,            // 'CT' | 'Math'
    questions: [],
    answers: [],           // selected index or null
    flags: [],             // bool
    index: 0,
    limitMs: 60 * 60 * 1000,
    startedAt: 0,
    timerId: null,
    elapsedMs: 0,
    oqText: '',
    oqId: null,            // which Open Question this run uses
    oqWarned: false,
    finished: false,
    perQMs: [],
    lastResult: null       // { score, wrong, oqWords, usedMs, byTimeout } — for repaints
  };

  /* Which screen the simulator tab shows: 'setup' | 'question' | 'oq' | 'results'. */
  var examView = 'setup';

  /** Target question counts per mock, matching the real paper. */
  var EXAM_TARGET = { CT: 33, Math: 30 };

  /* Mock titles. Both are already English paper names, so `en` and `ru` share
     them; `titleRu` is the hook for a future Russian naming. */
  var EXAM_META = {
    CT:   { title: 'Critical Thinking Mock', titleRu: 'Critical Thinking Mock' },
    Math: { title: 'Mathematics Mock',       titleRu: 'Mathematics Mock' }
  };

  /** Mock title for the current language. */
  function examTitle(kind) {
    var m = EXAM_META[kind] || EXAM_META.CT;
    return (I && I.getLang() === 'ru' && m.titleRu) ? m.titleRu : m.title;
  }

  /**
   * Fisher–Yates shuffle on a copy, so repeated mocks feel different.
   * (Math.random is fine here — this is not a resumable workflow script.)
   */
  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }

  /**
   * Build the question set for a mock.
   * Mock-tagged questions for that subject come first (in bank order), then the
   * remainder is topped up with other unique questions of the same subject in
   * shuffled order, until EXAM_TARGET[kind] is reached or the bank runs dry.
   */
  function buildExamQuestions(kind) {
    var all = S.data().questions;
    var target = EXAM_TARGET[kind] || 30;

    var tagged = [];
    var rest = [];
    for (var i = 0; i < all.length; i++) {
      var q = all[i];
      if (q.subject !== kind) continue;
      if (q.isMock) tagged.push(q);
      else rest.push(q);
    }

    var picked = tagged.slice();
    var seen = {};
    picked.forEach(function (q) { seen[q.id] = true; });

    shuffle(rest).forEach(function (q) {
      if (picked.length >= target) return;
      if (seen[q.id]) return;
      seen[q.id] = true;
      picked.push(q);
    });

    return picked.slice(0, target);
  }

  function renderExamSetup(root) {
    examView = 'setup';
    var ctAvail = S.data().questions.filter(function (q) { return q.subject === 'CT'; }).length;
    var mathAvail = S.data().questions.filter(function (q) { return q.subject === 'Math'; }).length;
    var oqCount = S.data().openQuestions.length;

    UI.html(root,
      '<div class="cdp-fade-up max-w-3xl mx-auto">' +
      UI.sectionTitle(t('ex.setup.title'), t('ex.setup.subtitle')) +

      '<div class="grid sm:grid-cols-2 gap-4">' +
      examKindCard('CT', 'Critical Thinking', t('ex.card.sub.ct'), EXAM_TARGET.CT, ctAvail, oqCount, 'violet') +
      examKindCard('Math', 'Mathematics', t('ex.card.sub.math'), EXAM_TARGET.Math, mathAvail, 0, 'sky') +
      '</div>' +

      '<div class="mt-5">' + UI.card('<div class="p-5">' +
      '<h3 class="font-bold text-slate-700 text-sm mb-3">' + esc(t('ex.setup.how')) + '</h3>' +
      '<ul class="text-sm text-slate-600 space-y-2">' +
      '<li class="flex gap-2">' + icon('clock', 'w-4 h-4 shrink-0 text-brand-500 mt-0.5') +
      esc(t('ex.setup.how1')) + '</li>' +
      '<li class="flex gap-2">' + icon('flag', 'w-4 h-4 shrink-0 text-amber-500 mt-0.5') +
      '<span><strong>' + esc(t('ex.setup.how2a')) + '</strong>' + esc(t('ex.setup.how2b')) + '</span></li>' +
      '<li class="flex gap-2">' + icon('x', 'w-4 h-4 shrink-0 text-rose-500 mt-0.5') +
      esc(t('ex.setup.how3')) + '</li>' +
      '<li class="flex gap-2">' + icon('errors', 'w-4 h-4 shrink-0 text-rose-500 mt-0.5') +
      esc(t('ex.setup.how4')) + '</li>' +
      '</ul></div>') + '</div>' +

      '<div class="mt-5">' + UI.card('<div class="p-5">' +
      '<h3 class="font-bold text-slate-700 text-sm mb-3">' + esc(t('ex.setup.history')) + '</h3>' +
      mockHistoryHtml() + '</div>') + '</div>' +
      '</div>');
    UI.renderMath(root);
  }

  function examKindCard(kind, title, sub, target, avail, oqCount, tone) {
    var best = S.bestMock(kind);
    // Show whether the bank can actually fill a full-length paper.
    var ready = avail >= target;
    var fillNote = ready
      ? t('ex.card.bankEnough', { a: avail, t: target })
      : t('ex.card.bankShort', { a: avail, t: target });
    return '<button type="button" data-act="start-exam" data-kind="' + kind + '" ' +
      'class="text-left rounded-2xl border border-slate-200 bg-white p-5 hover:border-brand-300 hover:shadow-md transition group">' +
      '<div class="flex items-start justify-between">' +
      '<div class="w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-sm ' +
      (tone === 'violet' ? 'bg-gradient-to-br from-violet-500 to-violet-700' : 'bg-gradient-to-br from-sky-500 to-sky-700') + '">' +
      icon(tone === 'violet' ? 'target' : 'grid', 'w-5 h-5') + '</div>' +
      (best ? '<span class="text-[11px] font-bold text-slate-400">' + esc(t('ex.card.best', { s: best.score, t: best.total })) + '</span>' : '') +
      '</div>' +
      '<h3 class="mt-3 font-bold text-slate-800">' + esc(title) + '</h3>' +
      '<p class="text-xs text-slate-500 mt-1">' + esc(sub) + '</p>' +
      '<p class="mt-3 text-[11px] ' + (ready ? 'text-slate-400' : 'text-amber-600') + '">' + esc(fillNote) + '</p>' +
      (oqCount ? '<p class="mt-1 text-[11px] text-slate-400">' + esc(t('ex.card.oq', { n: oqCount })) + '</p>' : '') +
      '<div class="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 ' +
      'group-hover:gap-2 transition-all">' + esc(t('ex.card.start')) + ' ' + icon('arrowRight', 'w-4 h-4') + '</div>' +
      '</button>';
  }

  function mockHistoryHtml() {
    var mocks = S.load().mocks;
    if (!mocks.length) {
      return '<p class="text-sm text-slate-500">' + esc(t('ex.setup.historyEmpty')) + '</p>';
    }
    var recent = mocks.slice(-8).reverse();
    return '<div class="space-y-2">' + recent.map(function (m) {
      var pct = m.total ? Math.round((m.score / m.total) * 100) : 0;
      return '<div class="flex items-center gap-3 rounded-xl border border-slate-200 px-3.5 py-2.5">' +
        '<div class="w-9 h-9 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shrink-0 ' +
        (m.kind === 'CT' ? 'bg-violet-600' : 'bg-sky-600') + '">' + esc(m.kind) + '</div>' +
        '<div class="flex-1 min-w-0">' +
        '<div class="flex items-center gap-2 text-xs text-slate-500">' +
        '<span class="font-semibold text-slate-700">' + m.score + '/' + m.total + '</span>' +
        '<span>' + pct + '%</span>' +
        (m.oqWords ? '<span>· OQ ' + esc(t('ex.oq.words', { n: m.oqWords })) + '</span>' : '') +
        '<span>· ' + S.fmtSec(m.msUsed) + '</span></div>' +
        '<div class="mt-1">' + UI.progressBar(pct, pct >= 80 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-rose-500') + '</div>' +
        '</div>' +
        '<span class="text-[10px] text-slate-400 shrink-0">' + S.fmtDate(m.ts) + '</span>' +
        '</div>';
    }).join('') + '</div>';
  }

  /* ---------- exam run ---------- */

  function startExam(kind) {
    var qs = buildExamQuestions(kind);
    if (!qs.length) { UI.toast(t('ex.toast.noQuestions', { kind: kind }), 'warn'); return; }

    // Pick one Open Question per CT run; Math mocks have none.
    var oqs = S.data().openQuestions;
    var oq = null;
    if (kind === 'CT' && oqs.length) oq = oqs[Math.floor(Math.random() * oqs.length)];

    exam.kind = kind;
    exam.questions = qs;
    exam.answers = qs.map(function () { return null; });
    exam.flags = qs.map(function () { return false; });
    exam.index = 0;
    exam.limitMs = 60 * 60 * 1000;
    exam.startedAt = Date.now();
    exam.oqText = oq ? (S.getOqDraft(oq.id) || '') : '';
    exam.oqId = oq ? oq.id : null;
    exam.oqWarned = false;
    exam.finished = false;
    exam.perQMs = [];
    exam.lastResult = null;

    if (qs.length < (EXAM_TARGET[kind] || 30)) {
      UI.toast(t('ex.toast.short', { n: qs.length, kind: kind }), 'warn');
    }

    renderExamQuestion();
    startExamTimer();
  }

  /** The Open Question bound to the current run. */
  function currentOpenQuestion() {
    var oqs = S.data().openQuestions;
    for (var i = 0; i < oqs.length; i++) if (oqs[i].id === exam.oqId) return oqs[i];
    return oqs[0] || null;
  }

  function startExamTimer() {
    if (exam.timerId) clearInterval(exam.timerId);
    exam.timerId = setInterval(tickExamTimer, 1000);
    tickExamTimer();
  }

  function tickExamTimer() {
    var elapsed = Date.now() - exam.startedAt;
    exam.elapsedMs = elapsed;
    var left = Math.max(0, exam.limitMs - elapsed);

    var node = UI.el('exam-timer');
    if (node) {
      var mins = Math.floor(left / 60000);
      var secs = Math.floor((left % 60000) / 1000);
      node.textContent = (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;
      node.className = 'cdp-timer tabular-nums font-bold text-lg ' +
        (left <= 5 * 60000 ? 'danger' : left <= 15 * 60000 ? 'warn' : 'text-slate-700');
    }

    // 45-minute checkpoint for CT mock → Open Question
    if (exam.kind === 'CT' && !exam.oqWarned && elapsed >= 45 * 60 * 1000) {
      exam.oqWarned = true;
      var unanswered = exam.answers.filter(function (a) { return a == null; }).length;
      UI.toast(t('ex.run.cp45Toast', { n: unanswered }), 'warn');
      var cp = UI.el('cp-banner');
      if (cp) {
        cp.classList.remove('hidden');
        UI.renderMath(cp);
      }
    }

    if (left <= 0) finishExam(true);
  }

  /**
   * Paint the current exam question. Reads every bit of state
   * (answers, flags, index, clock) — safe to call again on a language switch.
   */
  function renderExamQuestion() {
    var root = UI.el('app-root');
    var q = exam.questions[exam.index];
    if (!q) return;
    examView = 'question';
    var lq = Lq(q);
    var n = exam.questions.length;

    var optsHtml = (lq.options || []).map(function (o, idx) {
      var letter = o.match(/^\s*([A-E])\)/) ? o.match(/^\s*([A-E])\)/)[1] : LETTERS[idx];
      var text = o.replace(/^\s*[A-E]\)\s*/, '');
      var sel = exam.answers[exam.index] === idx;
      return '<button type="button" data-exam-opt="' + idx + '" class="cdp-opt w-full text-left rounded-xl border px-4 py-3 flex gap-3 items-start ' +
        (sel ? 'border-brand-400 bg-brand-50 ring-2 ring-brand-200' : 'border-slate-200 bg-white hover:border-brand-200') + '">' +
        '<span class="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ' +
        (sel ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-500') + '">' + esc(letter) + '</span>' +
        '<span class="min-w-0 break-words text-sm leading-relaxed text-slate-700">' + text + '</span></button>';
    }).join('');

    UI.html(root,
      '<div class="cdp-fade-up">' +

      // top bar
      // top-24 below md: there the header is h-14 *plus* the mobile tab strip,
      // so top-14 would slide this bar under the tabs.
      '<div class="sticky top-24 md:top-14 z-30 -mx-3 sm:-mx-6 px-3 sm:px-6 py-2.5 bg-slate-50/95 backdrop-blur border-b border-slate-200 mb-4">' +
      '<div class="flex items-center gap-3 flex-wrap">' +
      '<div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200">' +
      icon('clock', 'w-4 h-4 text-slate-400') +
      '<span id="exam-timer" class="cdp-timer tabular-nums font-bold text-lg text-slate-700">60:00</span></div>' +
      UI.subjectBadge(exam.kind) +
      '<span class="text-xs font-semibold text-slate-500">' + esc(t('ex.run.question', { i: exam.index + 1, n: n })) + '</span>' +
      '<div class="ml-auto flex items-center gap-2">' +
      '<button type="button" data-act="exam-flag" class="px-3 py-1.5 rounded-lg border text-xs font-bold transition ' +
      (exam.flags[exam.index]
        ? 'bg-amber-100 border-amber-300 text-amber-800'
        : 'bg-white border-slate-200 text-slate-500 hover:border-amber-300 hover:text-amber-700') + '">' +
      icon('flag', 'w-3.5 h-3.5 inline -mt-0.5') + ' ' + esc(t('ex.run.flag')) + '</button>' +
      '<button type="button" data-act="finish-exam" class="px-3.5 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-bold ' +
      'hover:bg-slate-900 transition">' + esc(t('ex.run.finish')) + '</button>' +
      '</div></div>' +
      '<div id="cp-banner" class="' + (exam.oqWarned ? '' : 'hidden') + ' mt-2 text-[11px] font-semibold text-amber-700 ' +
      'bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">' +
      esc(t('ex.run.cp45')) +
      '</div></div>' +

      (exam.kind === 'Math' ?
        '<div class="mb-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs font-semibold text-sky-800 ' +
        'flex items-start gap-2">' + icon('alert', 'w-4 h-4 shrink-0 mt-0.5') +
        '<span>' + esc(t('ex.run.noCalc')) + '</span></div>' : '') +

      // CT mock: timing split + the A–D vs A–E answer-sheet trap
      (exam.kind === 'CT' && exam.index === 0 ?
        '<div class="mb-4 rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-xs leading-relaxed text-violet-900">' +
        '<div class="flex items-start gap-2">' +
        '<span class="shrink-0 mt-0.5 text-violet-500">' + icon('alert', 'w-4 h-4') + '</span>' +
        '<span>' + t('ex.run.ctTiming') + '</span>' +
        '</div></div>' : '') +

      '<div class="grid lg:grid-cols-[1fr_260px] gap-5 items-start">' +

      // question
      UI.card('<div class="p-5 sm:p-6">' +
        '<div class="flex flex-wrap items-center gap-2 mb-3">' +
        UI.subjectBadge(lq.subject) +
        UI.badge(lq.topic, 'bg-slate-100 text-slate-600 border-slate-200') +
        UI.diffBadge(lq.difficulty) +
        (exam.flags[exam.index] ? UI.badge(t('ex.run.flagged'), 'bg-amber-100 text-amber-700 border-amber-200') : '') +
        '</div>' +
        '<p class="whitespace-pre-line text-base sm:text-[17px] leading-relaxed text-slate-800 font-medium mb-4">' + lq.question + '</p>' +
        '<div class="space-y-2" id="exam-opts">' + optsHtml + '</div>' +
        '<div class="mt-5 flex items-center gap-2 pt-4 border-t border-slate-100">' +
        '<button type="button" data-act="exam-prev" ' + (exam.index === 0 ? 'disabled' : '') +
        ' class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 ' +
        'hover:bg-slate-50 disabled:opacity-40 transition">' + icon('arrowLeft', 'w-4 h-4 inline -mt-0.5') + ' ' + esc(t('ex.run.back')) + '</button>' +
        '<button type="button" data-act="exam-clear" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm ' +
        'font-semibold text-slate-500 hover:bg-slate-50 transition">' + esc(t('ex.run.clear')) + '</button>' +
        (exam.index < n - 1 ?
          '<button type="button" data-act="exam-next" class="ml-auto px-4 py-2 rounded-xl bg-brand-600 text-white ' +
          'text-sm font-semibold hover:bg-brand-700 transition">' + esc(t('ex.run.next')) + ' ' + icon('arrowRight', 'w-4 h-4 inline -mt-0.5') + '</button>'
          : (exam.kind === 'CT' ?
            '<button type="button" data-act="exam-oq" class="ml-auto px-4 py-2 rounded-xl bg-brand-600 text-white ' +
            'text-sm font-semibold hover:bg-brand-700 transition">' + esc(t('ex.run.oq')) + ' ' + icon('arrowRight', 'w-4 h-4 inline -mt-0.5') + '</button>'
            : '<button type="button" data-act="finish-exam" class="ml-auto px-4 py-2 rounded-xl bg-slate-800 text-white ' +
            'text-sm font-semibold hover:bg-slate-900 transition">' + esc(t('ex.run.toResults')) + '</button>')) +
        '</div></div>') +

      // navigation grid
      UI.card('<div class="p-4 lg:sticky lg:top-36">' +
        '<div class="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">' +
        icon('grid', 'w-3.5 h-3.5') + ' ' + esc(t('ex.run.nav')) + '</div>' +
        '<div class="grid grid-cols-6 lg:grid-cols-5 gap-1.5" id="exam-grid">' + examGridHtml() + '</div>' +
        '<div class="mt-4 space-y-1.5 text-[11px] text-slate-500">' +
        legendRow('answered', t('ex.run.legendAnswered')) +
        legendRow('flagged', t('ex.run.legendFlagged')) +
        legendRow('', t('ex.run.legendBlank')) +
        '</div>' +
        '<div class="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">' +
        esc(t('ex.run.answeredOf', {
          a: exam.answers.filter(function (a) { return a != null; }).length, n: n
        })) + '</div>' +
        '</div>') +

      '</div></div>');

    UI.renderMath(root);
    // The clock node was just rebuilt — refresh it instead of waiting a tick.
    if (exam.timerId) tickExamTimer();
  }

  function legendRow(cls, label) {
    return '<div class="flex items-center gap-2"><span class="cdp-qcell ' + cls + '" ' +
      'style="width:1.1rem;height:1.1rem;border-radius:.3rem;font-size:0"></span><span>' + esc(label) + '</span></div>';
  }

  function examGridHtml() {
    return exam.questions.map(function (q, i) {
      var cls = 'cdp-qcell';
      if (exam.answers[i] != null) cls += ' answered';
      if (exam.flags[i]) cls += ' flagged';
      if (i === exam.index) cls += ' current';
      return '<button type="button" data-goto="' + i + '" class="' + cls + '" title="' + esc(L(q.topic)) + '">' + (i + 1) + '</button>';
    }).join('');
  }

  function updateExamGrid() {
    var grid = UI.el('exam-grid');
    if (grid) grid.innerHTML = examGridHtml();
  }

  function examSelect(idx) {
    exam.answers[exam.index] = idx;
    var list = UI.el('exam-opts');
    if (list) {
      var btns = list.querySelectorAll('[data-exam-opt]');
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        var j = Number(b.getAttribute('data-exam-opt'));
        var sel = j === idx;
        b.className = 'cdp-opt w-full text-left rounded-xl border px-4 py-3 flex gap-3 items-start ' +
          (sel ? 'border-brand-400 bg-brand-50 ring-2 ring-brand-200' : 'border-slate-200 bg-white hover:border-brand-200');
        var letter = b.firstElementChild;
        if (letter) {
          letter.className = 'shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ' +
            (sel ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-500');
        }
      }
    }
    updateExamGrid();
  }

  function examGoTo(i) {
    if (i < 0 || i >= exam.questions.length) return;
    exam.index = i;
    renderExamQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function examToggleFlag() {
    exam.flags[exam.index] = !exam.flags[exam.index];
    // re-render so the flag badge and grid both update
    renderExamQuestion();
  }

  /* ---------- Open Question (CT mock) ---------- */

  function renderOpenQuestion() {
    var root = UI.el('app-root');
    var raw = currentOpenQuestion();
    if (!raw) { finishExam(false); return; }
    var oq = Loq(raw);
    examView = 'oq';

    var draft = exam.oqText || S.getOqDraft(oq.id) || '';
    exam.oqText = draft;

    UI.html(root,
      '<div class="cdp-fade-up max-w-3xl mx-auto">' +
      // top-24 below md: there the header is h-14 *plus* the mobile tab strip,
      // so top-14 would slide this bar under the tabs.
      '<div class="sticky top-24 md:top-14 z-30 -mx-3 sm:-mx-6 px-3 sm:px-6 py-2.5 bg-slate-50/95 backdrop-blur border-b border-slate-200 mb-4">' +
      '<div class="flex items-center gap-3 flex-wrap">' +
      '<div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200">' +
      icon('clock', 'w-4 h-4 text-slate-400') +
      '<span id="exam-timer" class="cdp-timer tabular-nums font-bold text-lg text-slate-700">--:--</span></div>' +
      UI.badge('Open Question', 'bg-brand-100 text-brand-700 border-brand-200') +
      '<span class="text-xs font-semibold text-slate-500">' +
      esc(t('ex.oq.recommended', { n: oq.timeRecommendedMin })) + '</span>' +
      '<button type="button" data-act="finish-exam" class="ml-auto px-3.5 py-1.5 rounded-lg bg-slate-800 text-white ' +
      'text-xs font-bold hover:bg-slate-900 transition">' + esc(t('ex.run.finish')) + '</button>' +
      '</div></div>' +

      UI.card('<div class="p-5 sm:p-6">' +
        '<h2 class="text-xl font-bold text-slate-800 mb-1">' + esc(oq.title) + '</h2>' +
        '<div class="text-sm text-slate-600 leading-relaxed mb-4">' + oq.prompt + '</div>' +
        '<label class="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2" for="oq-textarea">' +
        esc(t('ex.oq.yourAnswer')) + '</label>' +
        '<textarea id="oq-textarea" rows="16" placeholder="' + esc(t('ex.oq.placeholder')) + '" ' +
        'class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-relaxed ' +
        'text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400">' +
        esc(draft) + '</textarea>' +
        '<div class="mt-2 flex items-center justify-between text-xs">' +
        '<span id="oq-words" class="font-semibold text-slate-500">' + esc(t('ex.oq.words', { n: 0 })) + '</span>' +
        '<span class="text-slate-400">' + esc(t('ex.oq.advice')) + '</span>' +
        '</div>' +
        '</div>') +

      '<div class="mt-4 flex flex-wrap gap-2">' +
      '<button type="button" data-act="exam-back-to-q" class="px-4 py-2.5 rounded-xl border border-slate-200 bg-white ' +
      'text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">' +
      icon('arrowLeft', 'w-4 h-4 inline -mt-0.5') + ' ' + esc(t('ex.oq.back')) + '</button>' +
      '<button type="button" data-act="finish-exam" class="ml-auto px-5 py-2.5 rounded-xl bg-brand-600 text-white ' +
      'text-sm font-semibold hover:bg-brand-700 transition">' + esc(t('ex.run.finish')) + ' ' + icon('arrowRight', 'w-4 h-4 inline -mt-0.5') + '</button>' +
      '</div></div>');

    var ta = UI.el('oq-textarea');
    var wordNode = UI.el('oq-words');
    function updateWords() {
      var v = ta.value.trim();
      var words = v ? v.split(/\s+/).length : 0;
      exam.oqText = ta.value;
      S.setOqDraft(oq.id, ta.value);
      wordNode.textContent = t('ex.oq.words', { n: words });
      wordNode.className = 'font-semibold ' + (words >= 350 ? 'text-emerald-600' : words > 0 ? 'text-slate-500' : 'text-slate-400');
    }
    UI.on(ta, 'input', updateWords);
    updateWords();
    UI.renderMath(root);
  }

  /* ---------- exam results ---------- */

  function finishExam(byTimeout) {
    if (exam.finished) return;
    exam.finished = true;
    if (exam.timerId) { clearInterval(exam.timerId); exam.timerId = null; }

    var qs = exam.questions;
    var score = 0;
    var wrong = [];

    for (var i = 0; i < qs.length; i++) {
      var q = qs[i];
      var a = exam.answers[i];
      var ok = a === q.correctIndex;
      if (ok) score++;
      else wrong.push({ q: q, picked: a });
      S.recordAttempt(q.id, ok, 'exam:' + exam.kind, 0);
      if (!ok) S.addError(q.id, 'exam', { correct: false });
      else S.noteCorrect(q.id);
    }

    var words = exam.oqText && exam.oqText.trim()
      ? exam.oqText.trim().split(/\s+/).length : 0;

    var usedMs = Math.min(exam.elapsedMs, exam.limitMs);

    // Keep it so a language switch can redraw the results screen.
    exam.lastResult = { score: score, wrong: wrong, oqWords: words, usedMs: usedMs, byTimeout: byTimeout };

    S.recordMock({
      id: 'mock-' + Date.now(),
      kind: exam.kind + ' Mock',
      ts: Date.now(),
      score: score,
      total: qs.length,
      msUsed: usedMs,
      msLimit: exam.limitMs,
      oqWords: words || null
    });

    renderExamResults();
  }

  /**
   * Results screen. Reads `exam.lastResult`, so a language switch can call it
   * again and get the same numbers back.
   */
  function renderExamResults() {
    var root = UI.el('app-root');
    var r = exam.lastResult || { score: 0, wrong: [], oqWords: 0, usedMs: 0, byTimeout: false };
    var score = r.score, wrong = r.wrong, oqWords = r.oqWords, usedMs = r.usedMs, byTimeout = r.byTimeout;
    examView = 'results';
    var total = exam.questions.length;
    var pct = total ? Math.round((score / total) * 100) : 0;
    var oqRaw = currentOpenQuestion();
    var oq = oqRaw ? Loq(oqRaw) : null;

    var wrongHtml = wrong.map(function (w, i) {
      var q = Lq(w.q);
      var pickedLetter = w.picked != null ? LETTERS[w.picked] : '—';
      var rightLetter = LETTERS[w.q.correctIndex];
      return '<div class="rounded-xl border border-slate-200 bg-white overflow-hidden">' +
        '<button type="button" data-act="open-q" data-id="' + esc(q.id) + '" ' +
        'class="w-full text-left px-4 py-3.5 hover:bg-slate-50 transition">' +
        '<div class="flex items-center gap-2 mb-2 flex-wrap">' +
        '<span class="text-[11px] font-bold text-slate-400">#' + (i + 1) + '</span>' +
        UI.subjectBadge(q.subject) +
        UI.badge(q.topic, 'bg-slate-100 text-slate-500 border-slate-200') +
        '<span class="ml-auto text-[11px] font-bold">' +
        '<span class="text-rose-600">' + esc(pickedLetter) + '</span>' +
        '<span class="text-slate-300 mx-1">→</span>' +
        '<span class="text-emerald-600">' + esc(rightLetter) + '</span></span>' +
        '</div>' +
        '<div class="whitespace-pre-line text-sm text-slate-700">' + q.question + '</div>' +
        '<div class="mt-1.5 text-[11px] font-semibold text-brand-600 inline-flex items-center gap-1">' +
        esc(t('ex.res.openFull')) + ' ' + icon('arrowRight', 'w-3 h-3') + '</div>' +
        '</button></div>';
    }).join('');

    var tone = pct >= 80 ? 'emerald' : pct >= 50 ? 'amber' : 'rose';
    var barCls = tone === 'emerald' ? 'bg-emerald-500' : tone === 'amber' ? 'bg-amber-500' : 'bg-rose-500';

    UI.html(root,
      '<div class="cdp-fade-up max-w-3xl mx-auto">' +

      '<div class="text-center">' +
      '<div class="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-' + tone + '-400 to-' + tone + '-600 ' +
      'flex items-center justify-center text-white shadow-lg">' +
      icon(pct >= 80 ? 'sparkle' : pct >= 50 ? 'target' : 'refresh', 'w-10 h-10') + '</div>' +
      '<h2 class="mt-4 text-2xl font-bold text-slate-800">' +
      esc(t('ex.res.title', { title: examTitle(exam.kind) })) + '</h2>' +
      '<p class="mt-1 text-sm text-slate-500">' +
      esc(t('ex.res.timeout') + t('ex.res.spent', { used: S.fmtSec(usedMs) }) +
        (oqWords ? t('ex.res.oqWords', { n: oqWords }) : '')) + '</p>' +
      '</div>' +

      '<div class="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">' +
      UI.statTile(t('ex.res.score'), score + '<span class="text-base font-semibold text-slate-400">/' + total + '</span>',
        t('ex.res.correct', { p: pct }), tone) +
      UI.statTile(t('ex.res.accuracy'), pct + '%',
        t('ex.res.scoreOf', { c: score, t: total }), 'brand') +
      UI.statTile(t('ex.res.time'), S.fmtSec(usedMs), t('ex.res.limit'), 'slate') +
      UI.statTile(t('ex.res.bank'), String(wrong.length), t('ex.res.autoAdded'), wrong.length ? 'rose' : 'emerald') +
      '</div>' +

      '<div class="mt-4">' + UI.card('<div class="p-4">' +
      '<div class="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">' +
      '<span>' + esc(t('ex.res.result')) + '</span><span>' + pct + '%</span></div>' +
      UI.progressBar(pct, barCls) + '</div>') + '</div>' +

      (oq && oqWords ?
        '<div class="mt-4">' + UI.card('<div class="p-5">' +
        '<div class="flex items-center gap-2 mb-3 font-bold text-slate-700 text-sm">' +
        icon('book', 'w-4 h-4 text-brand-500') + ' ' + esc(t('ex.res.oqModel')) + '</div>' +
        '<div class="text-sm text-slate-600 leading-relaxed mb-3">' + oq.modelAnswer + '</div>' +
        (exam.oqText ?
          '<div class="rounded-xl border border-slate-200 bg-slate-50 p-4">' +
          '<div class="text-[11px] font-bold uppercase tracking-wide text-slate-400 mb-2">' +
          esc(t('ex.res.yourAnswer', { n: oqWords })) + '</div>' +
          '<div class="text-sm text-slate-700 whitespace-pre-wrap">' + esc(exam.oqText) + '</div></div>' : '') +
        '</div>') + '</div>' : '') +

      (wrongHtml ?
        '<div class="mt-6">' +
        '<h3 class="font-bold text-slate-700 mb-2 flex items-center gap-2">' +
        icon('errors', 'w-4 h-4 text-rose-500') + ' ' +
        esc(t('ex.res.mistakes')) + ' (' + wrong.length + ') — ' + esc(t('ex.res.allInBank')) + '</h3>' +
        '<div class="space-y-2 cdp-stagger">' + wrongHtml + '</div></div>'
        : '<div class="mt-6">' + UI.card('<div class="p-6 text-center">' +
          '<p class="font-bold text-emerald-700">' + esc(t('ex.res.perfect')) + '</p>' +
          '<p class="text-sm text-slate-500 mt-1">' + esc(t('ex.res.perfectSub')) + '</p></div>') + '</div>') +

      '<div class="mt-7 flex flex-wrap justify-center gap-2">' +
      UI.btn(t('ex.res.again'), { act: 'exam-again', kind: 'primary', icon: 'refresh' }) +
      UI.btn(t('ex.res.errorRun'), { act: 'go-errors-run', kind: 'amber', icon: 'target' }) +
      UI.btn(t('ex.res.report'), { act: 'go-tab', tab: 'errors', kind: 'ghost' }) +
      '</div></div>');

    UI.renderMath(root);
  }

  /* ============================================================
     EVENT DELEGATION
     ============================================================ */

  UI.on(document, 'click', function (e) {
    // practice option select
    var optBtn = UI.closest(e.target, '[data-opt]');
    if (optBtn && !practice.answered) { selectOption(Number(optBtn.getAttribute('data-opt'))); return; }

    // exam option select
    var examOpt = UI.closest(e.target, '[data-exam-opt]');
    if (examOpt) { examSelect(Number(examOpt.getAttribute('data-exam-opt'))); return; }

    // exam grid jump
    var goto = UI.closest(e.target, '[data-goto]');
    if (goto) { examGoTo(Number(goto.getAttribute('data-goto'))); return; }

    // practice subject / topic filters
    var subBtn = UI.closest(e.target, '.cdp-subject[data-subject]');
    if (subBtn) {
      practice.subject = subBtn.getAttribute('data-subject');
      practice.topic = null;
      practice.topics = null;   // picking a subject leaves mixed-day mode
      renderPracticeSetup(UI.el('app-root'), false);
      return;
    }
    var topicBtn = UI.closest(e.target, '.cdp-topic[data-topic]');
    if (topicBtn) {
      var tp = topicBtn.getAttribute('data-topic');
      practice.topic = tp || null;
      practice.topics = null;   // picking one topic leaves mixed-day mode
      renderPracticeSetup(UI.el('app-root'), false);
      return;
    }

    // generic data-act
    var actBtn = UI.closest(e.target, '[data-act]');
    if (!actBtn) return;
    var act = actBtn.getAttribute('data-act');

    switch (act) {
      case 'start-practice': startPractice(false); break;
      case 'start-error-run': startPractice(true); break;
      case 'check-answer': checkAnswer(); break;
      case 'add-error-manual': addErrorManually(); break;
      case 'next-question': nextQuestion(); break;
      case 'practice-exit':
        if (global.CDPApp && global.CDPApp.go) global.CDPApp.go('practice');
        break;
      // «← Настройки / Сменить тему» — back to the filter screen, keeping the
      // current topic preselected so the user can tweak rather than restart.
      case 'practice-settings':
        renderPracticeSetup(UI.el('app-root'), false);
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;
      case 'practice-again':
        startPractice(practice.errorMode);
        break;
      case 'go-tab':
        if (global.CDPApp && global.CDPApp.go) global.CDPApp.go(actBtn.getAttribute('data-tab'));
        break;
      case 'go-errors-run':
        if (global.CDPApp && global.CDPApp.go) global.CDPApp.go('errors');
        break;
      case 'go-practice': {
        var gpSubject = actBtn.getAttribute('data-subject') || 'CT';
        var gpTopic = actBtn.getAttribute('data-topic') || null;
        S.setLastPractice(gpSubject, gpTopic);
        UI.closeModal();
        // Straight to Question 1 of this lesson's topic.
        if (global.CDPApp && global.CDPApp.go) global.CDPApp.go('practice');
        startWithTopics(gpTopic ? [gpTopic] : null);
        break;
      }
      case 'open-q':
        UI.openQuestionDetail(actBtn.getAttribute('data-id'));
        break;

      case 'start-exam': startExam(actBtn.getAttribute('data-kind')); break;
      case 'exam-flag': examToggleFlag(); break;
      case 'exam-prev': examGoTo(exam.index - 1); break;
      case 'exam-next': examGoTo(exam.index + 1); break;
      case 'exam-clear': exam.answers[exam.index] = null; renderExamQuestion(); break;
      case 'exam-oq': renderOpenQuestion(); break;
      case 'exam-back-to-q': renderExamQuestion(); break;
      case 'finish-exam': finishExam(false); break;
      case 'exam-again': renderExamSetup(UI.el('app-root')); break;

      case 'download-report': UI.downloadReport(); break;
      case 'copy-report': UI.copyReport(); break;
    }
  });

  /* ============================================================
     exports
     ============================================================ */

  /**
   * Point the practice screen at a set of topics (mixed CT+Math days) and
   * re-render. Pass null to go back to normal single-topic filtering.
   */
  function setDayTopics(topics) {
    practice.topics = (topics && topics.length) ? topics.slice() : null;
    practice.topic = null;
    practice.errorMode = false;
    renderPracticeSetup(UI.el('app-root'), false);
  }

  /**
   * Jump straight into a run with a given topic set — no setup screen.
   * Used by "Решить тест по теме" (Plan) and "Решать вопросы по теме" (Lesson).
   * Falls back to the setup screen when the filter matches nothing.
   */
  function startWithTopics(topics) {
    practice.topics = (topics && topics.length) ? topics.slice() : null;
    practice.topic = null;
    practice.errorMode = false;
    practice.queue = buildQueue();
    if (!practice.queue.length) {
      renderPracticeSetup(UI.el('app-root'), false);
      UI.toast(t('tr.toast.noTopics'), 'warn');
      return;
    }
    practice.index = 0;
    practice.results = [];
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ============================================================
     RERENDER (language switch)
     ============================================================ */

  /**
   * Repaint whichever trainer screen the named tab is showing, at the current
   * language, without touching progress: the selected option, the answered
   * flag, the question index, the exam clock and the OQ draft all survive.
   *
   * @param {string} tab — 'practice' | 'exam' (the app passes its own currentTab)
   */
  function rerenderCurrent(tab) {
    var root = UI.el('app-root');

    if (tab === 'practice') {
      if (practiceView === 'question') {
        if (practice.queue[practice.index]) paintQuestion();
        else renderPracticeSummary();
        return;
      }
      if (practiceView === 'summary') { renderPracticeSummary(); return; }
      renderPracticeSetup(root, false);
      return;
    }

    if (examView === 'question') { renderExamQuestion(); return; }
    if (examView === 'oq') { renderOpenQuestion(); return; }
    if (examView === 'results') { renderExamResults(); return; }
    renderExamSetup(root);
  }

  global.CDPTrainer = {
    renderPracticeSetup: renderPracticeSetup,
    renderExamSetup: renderExamSetup,
    startWithTopics: startWithTopics,
    rerenderCurrent: rerenderCurrent,
    renderQuestion: renderQuestion,
    renderExamQuestion: renderExamQuestion,
    startExam: startExam,
    startPractice: startPractice,
    setDayTopics: setDayTopics,
    examState: function () { return exam; },
    practiceState: function () { return practice; },
    practiceView: function () { return practiceView; },
    examView: function () { return examView; },
    buildExamQuestions: buildExamQuestions,
    examTarget: function (kind) { return EXAM_TARGET[kind]; },
    stopTimers: function () {
      if (qTimerId) { clearInterval(qTimerId); qTimerId = null; }
      if (exam.timerId) { clearInterval(exam.timerId); exam.timerId = null; }
    }
  };
})(window);