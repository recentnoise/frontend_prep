/* ============================================================
   js/app.js — инициализация, роутинг по вкладкам,
   экраны: План (roadmap), Конспекты (lessons), Ошибки и отчёт
   Global namespace: window.CDPApp
   ============================================================ */
(function (global) {
  'use strict';

  var UI = global.CDPUI;
  var S = global.CDPState;
  var T = global.CDPTrainer;
  var I = global.CDPi18n;
  var esc = UI.esc;
  var icon = UI.icon;
  var html = UI.html;
  var el = UI.el;

  function t(key, vars) { return I ? I.t(key, vars) : key; }
  function L(val, type) { return I ? I.L(val, type) : (val == null ? '' : val); }
  function Lq(q) { return (I ? I.Lq(q) : q) || {}; }
  function Ll(l) { return (I ? I.Ll(l) : l) || {}; }
  function Lw(w) { return (I ? I.Lw(w) : w) || {}; }
  function Ld(d) { return (I ? I.Ld(d) : d) || {}; }

  var currentTab = 'roadmap';

  /* ============================================================
     ROUTER
     ============================================================ */

  function go(tab, opts) {
    opts = opts || {};
    if (!UI.TABS.some(function (tb) { return tb.id === tab; })) tab = 'roadmap';
    currentTab = tab;
    S.setTab(tab);
    T.stopTimers();
    UI.renderTabs(tab);
    UI.syncLangSwitch();

    var root = el('app-root');
    root.innerHTML = '';

    switch (tab) {
      case 'roadmap':  renderRoadmap(root); break;
      case 'lessons':  renderLessons(root); break;
      case 'practice': T.renderPracticeSetup(root); break;
      case 'exam':     T.renderExamSetup(root); break;
      case 'resources': renderResources(root); break;
      case 'errors':   renderErrors(root); break;
    }
    if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /**
   * Redraw the tab that is open right now, at the current language.
   * Progress, the current question, the picked option and the exam clock all
   * live in CDPState / CDPTrainer, so nothing is lost here.
   */
  function rerenderCurrent() {
    // The tab strip and the deadline chip carry interface strings too.
    UI.renderTabs(currentTab);
    UI.syncLangSwitch();
    var root = el('app-root');
    switch (currentTab) {
      case 'roadmap':  renderRoadmap(root); break;
      case 'lessons':  renderLessons(root); break;
      case 'resources': renderResources(root); break;
      case 'errors':   renderErrors(root); break;
      default:         T.rerenderCurrent(currentTab); break;   // practice / exam
    }
    // A modal opened over the screen must follow the language too.
    if (global.CDPUI && UI.reopenModal) UI.reopenModal();
  }

  /** Does any question in the bank carry one of these topics? */
  function hasTaggedQuestions(topics) {
    var qs = S.data().questions;
    for (var i = 0; i < qs.length; i++) {
      if (topics.indexOf(L(qs[i].topic)) !== -1) return true;
    }
    return false;
  }

  /* ============================================================
     TAB 1 — ПЛАН (5 недель)
     ============================================================ */

  function renderRoadmap(root) {
    var prog = S.roadmapProgress();
    var acc = S.accuracyBySubject();
    var left = S.daysToDeadline();
    var errCount = S.errorBankCount();

    // Remember which weeks the user had expanded, so a language switch (or a
    // ticked checkbox) does not collapse the plan under their hands.
    var wasOpen = {};
    var hadAccordion = false;
    var prev = root.querySelectorAll ? root.querySelectorAll('.cdp-acc.open') : [];
    for (var pi = 0; pi < prev.length; pi++) {
      hadAccordion = true;
      wasOpen[prev[pi].getAttribute('data-week')] = true;
    }

    var stats =
      '<div class="grid grid-cols-2 lg:grid-cols-5 gap-3">' +
      UI.statTile(t('ap.stat.toExam'),
        left > 0 ? left + ' <span class="text-sm font-semibold text-slate-400">' + esc(t('ap.stat.days')) + '</span>' : '0',
        t('ap.stat.deadline'), left <= 14 ? 'rose' : 'brand') +
      UI.statTile(t('ap.stat.planDone'), prog.pct + '%',
        t('ap.stat.ofDays', { d: prog.done, t: prog.total }), 'emerald') +
      UI.statTile(t('ap.stat.ctAcc'),
        acc.CT.answered ? Math.round((acc.CT.correct / acc.CT.answered) * 100) + '%' : '—',
        acc.CT.answered ? t('ap.stat.ofAnswers', { c: acc.CT.correct, a: acc.CT.answered }) : t('ap.stat.noData'), 'brand') +
      UI.statTile(t('ap.stat.mathAcc'),
        acc.Math.answered ? Math.round((acc.Math.correct / acc.Math.answered) * 100) + '%' : '—',
        acc.Math.answered ? t('ap.stat.ofAnswers', { c: acc.Math.correct, a: acc.Math.answered }) : t('ap.stat.noData'), 'brand') +
      UI.statTile(t('ap.stat.bank'), errCount,
        errCount ? t('ap.stat.unsolved') : t('ap.stat.allDone'), errCount ? 'rose' : 'emerald') +
      '</div>';

    var weeks = S.data().roadmap;
    var openWeek = firstIncompleteWeek(weeks);

    var weeksHtml = weeks.map(function (rawWeek) {
      var w = Lw(rawWeek);
      var pw = prog.perWeek[rawWeek.week - 1] || { done: 0, total: rawWeek.days.length };
      var pct = UI.progressPct(pw.done, pw.total);
      // Keep an already-expanded week expanded; otherwise open the current one.
      var isOpen = hadAccordion ? !!wasOpen[String(rawWeek.week)] : rawWeek.week === openWeek;

      var daysHtml = rawWeek.days.map(function (rawDay) {
        var d = Ld(rawDay);
        var done = S.isDayDone(d.id);
        var hasLesson = d.lessons.length > 0;
        var hasQuestions = d.questionTags.length > 0;
        return '<div class="rounded-xl border ' +
          (done ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-white') +
          ' p-3.5 transition">' +
          '<div class="flex items-start gap-3">' +
          '<input type="checkbox" class="cdp-check mt-0.5" data-day="' + esc(d.id) + '"' + (done ? ' checked' : '') +
          ' aria-label="' + esc(t('ap.day.checkAria', { label: d.label })) + '">' +
          '<div class="flex-1 min-w-0">' +
          '<div class="flex items-center gap-2 flex-wrap">' +
          '<span class="text-sm font-semibold ' + (done ? 'text-emerald-800 line-through decoration-emerald-400' : 'text-slate-800') + '">' +
          esc(d.label) + '</span>' +
          UI.subjectBadge(d.subject) +
          (d.topic ? UI.badge(d.topic, 'bg-slate-100 text-slate-500 border-slate-200') : '') +
          (d.estMin ? '<span class="text-[10px] font-semibold text-slate-400">' + esc(t('ap.day.minutes', { n: d.estMin })) + '</span>' : '') +
          '</div>' +
          '<p class="text-xs text-slate-500 mt-1 leading-relaxed">' + esc(d.task) + '</p>' +
          ((hasLesson || hasQuestions) ?
            '<div class="mt-2.5 flex flex-wrap gap-1.5">' +
            (hasLesson ? d.lessons.map(function (lid) {
              var lRaw = S.lessonById(lid);
              var l = lRaw ? Ll(lRaw) : null;
              return '<button type="button" data-act="open-lesson" data-id="' + esc(lid) + '" ' +
                'class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 ' +
                'text-slate-600 text-[11px] font-semibold transition">' +
                icon('book', 'w-3 h-3') + esc(t('ap.day.lessonBtn')) +
                (l && l.topic ? ': ' + esc(l.topic) : '') + '</button>';
            }).join('') : '') +
            (hasQuestions ?
              '<button type="button" data-act="day-practice" data-tags="' + esc(d.questionTags.join('|')) + '" ' +
              'class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 ' +
              'text-brand-700 text-[11px] font-semibold transition">' +
              icon('target', 'w-3 h-3') + esc(t('ap.day.solveTest')) + '</button>' : '') +
            '</div>' : '') +
          '</div></div></div>';
      }).join('');

      return '<div class="cdp-acc ' + (isOpen ? 'open' : '') + '" data-week="' + rawWeek.week + '">' +
        '<button type="button" data-acc-toggle class="w-full text-left px-4 sm:px-5 py-4 flex items-center gap-3 ' +
        'hover:bg-slate-50 transition rounded-2xl">' +
        '<span class="shrink-0 w-10 h-10 rounded-xl flex flex-col items-center justify-center ' +
        (pct === 100 ? 'bg-emerald-100 text-emerald-700' : 'bg-brand-50 text-brand-700') + '">' +
        '<span class="text-[9px] font-bold uppercase leading-none opacity-70">' + esc(t('ap.week.word')) + '</span>' +
        '<span class="text-base font-bold leading-none">' + rawWeek.week + '</span></span>' +
        '<span class="flex-1 min-w-0">' +
        '<span class="flex items-center gap-2 flex-wrap">' +
        '<span class="font-bold text-slate-800 text-sm sm:text-base">' + esc(w.title) + '</span>' +
        (pct === 100 ? UI.badge(t('ap.week.done'), 'bg-emerald-100 text-emerald-700 border-emerald-200') : '') +
        '</span>' +
        '<span class="block text-xs text-slate-500 mt-0.5 truncate">' + esc(w.subtitle) + '</span>' +
        '<span class="block mt-2 max-w-xs">' + UI.progressBar(pct, pct === 100 ? 'bg-emerald-500' : 'bg-brand-500') + '</span>' +
        '</span>' +
        '<span class="shrink-0 text-right mr-1">' +
        '<span class="block text-xs font-bold text-slate-500">' + pw.done + '/' + pw.total + '</span>' +
        '<span class="block text-[10px] text-slate-400">' + pct + '%</span></span>' +
        '<span class="cdp-acc-chevron shrink-0 text-slate-400">' + icon('chevron', 'w-5 h-5') + '</span>' +
        '</button>' +
        '<div class="cdp-acc-body"><div>' +
        '<div class="px-4 sm:px-5 pb-4 pt-1">' +
        '<div class="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 mb-3 text-xs text-slate-600">' +
        '<strong class="text-slate-700">' + esc(t('ap.week.focus')) + '</strong> ' + esc(w.focus) + '</div>' +
        '<div class="space-y-2">' + daysHtml + '</div>' +
        '</div></div></div></div>';
    }).join('');

    html(root,
      '<div class="cdp-fade-up">' +
      UI.sectionTitle(t('ap.plan.title'), t('ap.plan.subtitle')) +
      stats +
      '<div class="mt-6 space-y-3">' + weeksHtml + '</div>' +
      '<div class="mt-6 text-center">' +
      '<button type="button" data-act="reset-progress" class="text-[11px] text-slate-400 hover:text-rose-500 transition">' +
      esc(t('ap.plan.reset')) + '</button></div>' +
      '</div>');

    // Fresh markup every time, so KaTeX re-runs over untouched $…$ delimiters.
    UI.renderMath(root);
  }

  function firstIncompleteWeek(weeks) {
    for (var i = 0; i < weeks.length; i++) {
      var all = weeks[i].days.every(function (d) { return S.isDayDone(d.id); });
      if (!all) return weeks[i].week;
    }
    return weeks.length ? weeks[weeks.length - 1].week : 1;
  }

  /* ============================================================
     TAB 2 — КОНСПЕКТЫ
     ============================================================ */

  var lessonFilter = 'all';
  var lessonTopic = null;   // null = every topic of the chosen subject

  /**
   * Trap counter with the correct word form: 1 ловушка / 2–4 ловушки /
   * 5+ ловушек (EN: 1 trap / 2+ traps). The inflection lives in js/i18n.js
   * (WORD_FORMS / wordForm) and t() fills the '{w}' placeholder from the
   * count — the same mechanism every other card/meta label uses now.
   */
  function trapsLabel(n) {
    return t('ap.plan.traps', { n: n });
  }

  /** Distinct topics of the lessons the current subject filter keeps, sorted. */
  function lessonTopics(lessons) {
    var out = [];
    var seen = {};
    lessons.forEach(function (l) {
      if (lessonFilter !== 'all' && l.subject !== lessonFilter) return;
      var tp = L(l.topic);
      if (tp && !seen[tp]) { seen[tp] = true; out.push(tp); }
    });
    return out.sort();
  }

  /** Does one lesson survive both filters? (`topic` null = every topic.) */
  function lessonMatches(l, topic) {
    if (lessonFilter !== 'all' && l.subject !== lessonFilter) return false;
    return !topic || L(l.topic) === topic;
  }

  function renderLessons(root) {
    var lessons = S.data().lessons;

    // The topic row mirrors the Тренажёр: chips built from the topics of the
    // loaded lessons, combinable with the subject filter, live counts.
    // A picked topic that leaves the visible set (a subject switch) resets to
    // «Все» — the chip it belongs to is no longer on the row.
    var topics = lessonTopics(lessons);
    if (lessonTopic && topics.indexOf(lessonTopic) === -1) lessonTopic = null;

    var shown = lessons.filter(function (l) { return lessonMatches(l, lessonTopic); });

    var filters = [
      { id: 'all', labelKey: 'ap.lessons.filterAll' },
      { id: 'CT', labelKey: 'ap.lessons.ct' },
      { id: 'Math', labelKey: 'ap.lessons.math' }
    ].map(function (f) {
      var active = lessonFilter === f.id;
      var count = f.id === 'all' ? lessons.length : lessons.filter(function (l) { return l.subject === f.id; }).length;
      return '<button type="button" data-lesson-filter="' + f.id + '" ' +
        'class="px-3.5 py-2 rounded-xl border text-sm font-semibold transition ' +
        (active ? 'border-brand-400 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300') +
        '">' + esc(t(f.labelKey)) + ' <span class="opacity-60 font-normal">· ' + count + '</span></button>';
    }).join('');

    var chip = function (id, label, active, count) {
      return '<button type="button" data-lesson-topic="' + esc(id) + '" ' +
        'class="px-3.5 py-2 rounded-xl border text-sm font-semibold transition ' +
        (active ? 'border-brand-400 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300') +
        '">' + esc(label) + ' <span class="opacity-60 font-normal">· ' + count + '</span></button>';
    };

    var topicRow =
      '<div class="mb-4 flex flex-wrap items-center gap-2">' +
      '<span class="text-[11px] font-bold uppercase tracking-wide text-slate-400 mr-1">' +
      esc(t('ap.lessons.filterTopic')) + '</span>' +
      chip('', t('ap.lessons.filterAll'), !lessonTopic,
        lessons.filter(function (l) { return lessonMatches(l, null); }).length) +
      topics.map(function (tp) {
        return chip(tp, tp, lessonTopic === tp,
          lessons.filter(function (l) { return lessonMatches(l, tp); }).length);
      }).join('') +
      '</div>';

    var cardsHtml = shown.map(function (rawLesson) {
      var l = Ll(rawLesson);
      var traps = (rawLesson.sections || []).filter(function (s) { return s.type === 'trap'; }).length;
      return '<button type="button" data-act="open-lesson" data-id="' + esc(l.id) + '" ' +
        'class="text-left rounded-2xl border border-slate-200 bg-white p-5 hover:border-brand-300 hover:shadow-md transition group">' +
        '<div class="flex items-center gap-2 flex-wrap mb-2.5">' +
        UI.subjectBadge(l.subject) +
        UI.badge(l.topic, 'bg-slate-100 text-slate-600 border-slate-200') +
        '<span class="ml-auto text-[11px] text-slate-400 font-semibold">' +
        esc(t('ui.readTime', { n: UI.lessonReadMin(l) })) + '</span>' +
        '</div>' +
        '<h3 class="font-bold text-slate-800 leading-snug">' + esc(l.title) + '</h3>' +
        '<p class="text-sm text-slate-500 mt-1.5 cdp-line-clamp-3">' + esc(l.summary) + '</p>' +
        '<div class="mt-3.5 flex items-center gap-3 text-[11px] font-semibold text-slate-400">' +
        '<span class="inline-flex items-center gap-1">' + icon('book', 'w-3.5 h-3.5') +
        esc(t('ap.plan.blocks', { n: (rawLesson.sections || []).length })) + '</span>' +
        (traps ? '<span class="inline-flex items-center gap-1 text-rose-500">' + icon('alert', 'w-3.5 h-3.5') +
          esc(trapsLabel(traps)) + '</span>' : '') +
        '<span class="ml-auto inline-flex items-center gap-1 text-brand-600 group-hover:gap-2 transition-all">' +
        esc(t('ap.lessons.open')) + ' ' + icon('arrowRight', 'w-3.5 h-3.5') + '</span>' +
        '</div></button>';
    }).join('');

    html(root,
      '<div class="cdp-fade-up">' +
      UI.sectionTitle(t('ap.lessons.title'), t('ap.lessons.subtitle'),
        '<div class="flex flex-wrap gap-2">' + filters + '</div>') +
      topicRow +
      (shown.length ?
        '<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 cdp-stagger">' + cardsHtml + '</div>' :
        UI.card(UI.emptyState(t('ap.lessons.emptyT'), t('ap.lessons.emptyS')))) +
      '</div>');

    UI.renderMath(root);
  }

  /* ============================================================
     TAB — БИБЛИОТЕКА И ВИДЕО
     ============================================================ */

  /* Two independent filters, like lessonFilter above: module state so a
     language switch (which redraws the tab) does not reset what the user
     picked. `resSubject` is 'all' | 'CT' | 'Math'; `resKind` is
     'all' | 'video' | 'books'. */
  var resSubject = 'all';
  var resKind = 'all';

  /**
   * YouTube ids whose preview has been swapped for an <iframe>.
   * Kept in a module-level map on purpose: the tab is redrawn on every
   * filter change and on every RU | MIX | EN switch, and an embed that
   * collapsed back to a thumbnail each time would be maddening.
   */
  var ytExpanded = Object.create(null);

  /** Badge label + colour per resource type. */
  var RES_BADGE = {
    Video:   { key: 'res.badgeVideo',   cls: 'bg-rose-100 text-rose-700 border-rose-200' },
    PDF:     { key: 'res.badgePdf',     cls: 'bg-violet-100 text-violet-700 border-violet-200' },
    Archive: { key: 'res.badgeArchive', cls: 'bg-sky-100 text-sky-700 border-sky-200' },
    Portal:  { key: 'res.badgePortal',  cls: 'bg-emerald-100 text-emerald-700 border-emerald-200' }
  };

  function resBadgeHtml(kind) {
    var b = RES_BADGE[kind] || RES_BADGE.Portal;
    return UI.badge(t(b.key), b.cls);
  }

  /** Does this resource group survive the current filters? */
  function resMatches(group) {
    // A group tagged "All" (the books) serves both subjects, so a subject
    // filter never hides it — only the type filter does.
    if (resKind !== 'all' && group.kind !== resKind) return false;
    if (resSubject === 'all') return true;
    return group.subject === 'All' || group.subject === resSubject;
  }

  /** Count of resource *items* behind one filter button. */
  function resCount(groups, subject, kind) {
    var prevS = resSubject, prevK = resKind;
    resSubject = subject; resKind = kind;
    var n = 0;
    groups.forEach(function (g) {
      if (resMatches(g)) n += (g.items || []).length;
    });
    resSubject = prevS; resKind = prevK;
    return n;
  }

  function resFilterBar(groups) {
    var mk = function (attr, id, labelKey, active, count) {
      return '<button type="button" ' + attr + '="' + esc(id) + '" ' +
        'class="px-3.5 py-2 rounded-xl border text-sm font-semibold transition ' +
        (active
          ? 'border-brand-400 bg-brand-600 text-white'
          : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300') +
        '">' + esc(t(labelKey)) +
        ' <span class="opacity-60 font-normal">· ' + count + '</span></button>';
    };

    var subject = [
      ['all', 'res.filterAll'], ['CT', 'res.filterCt'], ['Math', 'res.filterMath']
    ].map(function (f) {
      return mk('data-res-subject', f[0], f[1], resSubject === f[0], resCount(groups, f[0], resKind));
    }).join('');

    var kind = [
      ['all', 'res.filterAll'], ['video', 'res.filterVideo'], ['books', 'res.filterBooks']
    ].map(function (f) {
      return mk('data-res-kind', f[0], f[1], resKind === f[0], resCount(groups, resSubject, f[0]));
    }).join('');

    var row = function (labelKey, buttons) {
      return '<div class="flex flex-wrap items-center gap-2">' +
        '<span class="w-full text-[11px] font-bold uppercase tracking-wide text-slate-400 sm:w-auto sm:mr-1">' +
        esc(t(labelKey)) + '</span>' + buttons + '</div>';
    };

    // Its own panel under the heading: two filter levels do not fit into the
    // header row, and on a 375px screen they must wrap, not overflow.
    return '<div class="mb-5 flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">' +
      row('res.filterSubject', subject) +
      row('res.filterType', kind) +
      '</div>';
  }

  /* ---- video card: lazy thumbnail, iframe only on demand ---- */

  function ytThumb(item) {
    return '<img src="https://i.ytimg.com/vi/' + esc(item.yt) + '/hqdefault.jpg" alt="" ' +
      'loading="lazy" decoding="async" ' +
      'class="absolute inset-0 h-full w-full object-cover">';
  }

  function ytFrame(item) {
    return '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(item.yt) + '" ' +
      'title="' + esc(L(item.title)) + '" ' +
      'loading="lazy" allowfullscreen ' +
      'allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture" ' +
      'class="absolute inset-0 h-full w-full border-0"></iframe>';
  }

  /** yt id → item, rebuilt on every render so a card can repaint itself. */
  var ytIndex = Object.create(null);

  /** Swap one card's markup in place — the other embeds keep playing. */
  function repaintYtCard(card, yid) {
    var item = ytIndex[yid];
    if (!item || !card.parentNode) { renderResources(el('app-root')); return; }
    var holder = document.createElement('div');
    holder.innerHTML = resVideoCard(item);
    card.parentNode.replaceChild(holder.firstChild, card);
  }

  function resVideoCard(item) {
    var open = !!ytExpanded[item.yt];
    return '<div data-res-card="video" data-yt-card="' + esc(item.yt) + '" class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">' +
      '<div class="relative w-full aspect-video bg-slate-900">' +
      (open
        ? ytFrame(item)
        : ytThumb(item) +
          '<button type="button" data-act="yt-play" data-yt="' + esc(item.yt) + '" ' +
          'aria-label="' + esc(t('res.playAria')) + '" ' +
          'class="group absolute inset-0 flex items-center justify-center bg-slate-900/25 transition hover:bg-slate-900/40">' +
          '<span class="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-brand-600 shadow-lg transition group-hover:scale-110">' +
          icon('play', 'w-6 h-6') + '</span></button>') +
      '</div>' +
      '<div class="flex flex-1 flex-col p-4">' +
      '<div class="mb-2 flex flex-wrap items-center gap-2">' +
      resBadgeHtml(item.badge) + '</div>' +
      '<h3 class="font-bold leading-snug text-slate-800">' + esc(L(item.title)) + '</h3>' +
      '<p class="cdp-line-clamp-3 mt-1.5 text-sm text-slate-500">' + esc(L(item.desc)) + '</p>' +
      '<div class="mt-4 flex flex-wrap items-center gap-2 pt-1">' +
      (open
        ? '<button type="button" data-act="yt-stop" data-yt="' + esc(item.yt) + '" ' +
          'class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-brand-300">' +
          icon('x', 'w-3.5 h-3.5') + esc(t('res.hide')) + '</button>'
        : '<button type="button" data-act="yt-play" data-yt="' + esc(item.yt) + '" ' +
          'class="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-700">' +
          icon('play', 'w-3.5 h-3.5') + esc(t('res.watchHere')) + '</button>') +
      '<a href="' + esc(item.url) + '" target="_blank" rel="noopener" ' +
      'class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-brand-300 hover:text-brand-700">' +
      esc(t('res.openYouTube')) + icon('external', 'w-3.5 h-3.5') + '</a>' +
      '</div></div></div>';
  }

  /* ---- book / portal card ---- */

  function resBookCard(item) {
    return '<div data-res-card="book" class="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md">' +
      '<div class="mb-2 flex flex-wrap items-center gap-2">' +
      resBadgeHtml(item.badge) + '</div>' +
      '<h3 class="font-bold leading-snug text-slate-800">' + esc(L(item.title)) + '</h3>' +
      '<p class="cdp-line-clamp-3 mt-1.5 text-sm text-slate-500">' + esc(L(item.desc)) + '</p>' +
      '<a href="' + esc(item.url) + '" target="_blank" rel="noopener" ' +
      'class="mt-4 inline-flex items-center gap-1.5 self-start rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-100">' +
      esc(t('res.open')) + icon('external', 'w-3.5 h-3.5') + '</a>' +
      '</div>';
  }

  function renderResources(root) {
    var groups = S.data().resources || [];
    // A group with no items left is not a section — it is the empty state.
    var shown = groups.filter(function (g) {
      return resMatches(g) && (g.items || []).length > 0;
    });

    ytIndex = Object.create(null);
    var body = shown.length
      ? shown.map(function (g) {
          var items = (g.items || []).map(function (item) {
            if (g.kind === 'video') ytIndex[item.yt] = item;
            return g.kind === 'video' ? resVideoCard(item) : resBookCard(item);
          }).join('');
          return '<section class="mb-7">' +
            UI.sectionTitle(
              L(g.title) || t(g.kind === 'video' ? 'res.sectionVideo' : 'res.sectionBooks'),
              L(g.desc),
              '<span class="text-[11px] font-semibold text-slate-400">' +
              esc(t('res.itemsN', { n: (g.items || []).length })) + '</span>') +
            '<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 cdp-stagger">' +
            items + '</div></section>';
        }).join('')
      : UI.card(UI.emptyState(t('res.empty'), t('res.emptySub')));

    html(root,
      '<div class="cdp-fade-up">' +
      UI.sectionTitle(t('res.title'), t('res.subtitle')) +
      resFilterBar(groups) +
      body +
      '</div>');

    UI.renderMath(root);
  }

  /* ============================================================
     TAB 5 — БАНК ОШИБОК И ОТЧЁТ
     ============================================================ */

  /** Whether the tutor-report <details> is expanded — kept across re-renders. */
  var reportOpen = false;

  function renderErrors(root) {
    var bank = S.errorBankList();
    var report = S.buildReport();

    var bankHtml = bank.length
      ? bank.map(function (it, i) {
          var q = it.question ? Lq(it.question) : null;
          var info = it.info || {};
          var streak = info.correctStreak || 0;
          var masteredReady = streak >= 2;
          return '<div class="rounded-2xl border ' +
            (masteredReady ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-white') +
            ' p-4 transition">' +
            '<div class="flex items-start gap-3">' +
            '<span class="shrink-0 w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center ' +
            'text-xs font-bold">' + (i + 1) + '</span>' +
            '<div class="flex-1 min-w-0">' +
            '<div class="flex items-center gap-2 flex-wrap mb-1.5">' +
            (q ? UI.subjectBadge(q.subject) + UI.badge(q.topic, 'bg-slate-100 text-slate-500 border-slate-200') + UI.diffBadge(q.difficulty) : '') +
            '<span class="text-[10px] font-semibold text-slate-400">' + esc(it.qid) + '</span>' +
            '<span class="ml-auto text-[10px] font-semibold ' + (info.wrongCount > 2 ? 'text-rose-500' : 'text-slate-400') + '">' +
            esc(t('ap.errors.wrongN', { n: info.wrongCount || 0 })) + '</span>' +
            '</div>' +
            (q ? '<p class="text-sm text-slate-700 leading-relaxed cdp-line-clamp-3">' + q.question + '</p>' : '') +
            '<div class="mt-2.5 flex flex-wrap items-center gap-1.5">' +
            (q ? '<button type="button" data-act="open-q" data-id="' + esc(q.id) + '" ' +
              'class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 ' +
              'text-slate-600 text-[11px] font-semibold transition">' + icon('book', 'w-3 h-3') + esc(t('ap.errors.breakdown')) + '</button>' : '') +
            (q ? '<button type="button" data-act="drill-one" data-id="' + esc(q.id) + '" ' +
              'class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 ' +
              'text-brand-700 text-[11px] font-semibold transition">' + icon('target', 'w-3 h-3') + esc(t('ap.errors.solve')) + '</button>' : '') +
            (masteredReady ?
              '<button type="button" data-act="master-q" data-id="' + esc(it.qid) + '" ' +
              'class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 ' +
              'text-emerald-700 text-[11px] font-bold transition">' + icon('check', 'w-3 h-3') + esc(t('ap.errors.mastered')) + '</button>' +
              '<span class="text-[10px] font-semibold text-emerald-600">' + esc(t('ap.errors.streak2', { n: streak })) + '</span>'
              : streak === 1 ?
              '<span class="text-[10px] font-semibold text-amber-600">' + esc(t('ap.errors.streak1')) + '</span>' : '') +
            '</div></div></div></div>';
        }).join('')
      : UI.card(UI.emptyState(
          t('ap.errors.bankT'),
          t('ap.errors.bankS'),
          '<button type="button" data-act="go-tab" data-tab="practice" class="px-4 py-2 rounded-xl bg-brand-600 ' +
          'text-white text-sm font-semibold hover:bg-brand-700 transition">' + esc(t('ap.errors.openTrainer')) + '</button>'));

    var topics = S.accuracyByTopic();
    var topicsHtml = topics.length
      ? topics.map(function (row) {
          var pct = Math.round((row.correct / row.answered) * 100);
          var cls = pct >= 80 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-rose-500';
          // Fixed widths here add up to more than 375px minus the card padding,
          // so the topic name is the flexible column and the numbers stay put.
          return '<div class="flex items-center gap-2 py-2 border-b border-slate-100 last:border-0 sm:gap-3">' +
            UI.subjectBadge(row.subject) +
            '<span class="text-sm font-semibold text-slate-700 min-w-0 flex-1 truncate sm:w-32 sm:flex-none">' + esc(row.topic) + '</span>' +
            '<span class="w-16 shrink-0 sm:flex-1 sm:w-auto">' + UI.progressBar(pct, cls) + '</span>' +
            '<span class="text-xs font-bold text-slate-500 tabular-nums w-11 shrink-0 text-right">' + pct + '%</span>' +
            '<span class="text-[10px] text-slate-400 tabular-nums w-11 shrink-0 text-right">' + row.correct + '/' + row.answered + '</span>' +
            '</div>';
        }).join('')
      : '<p class="text-sm text-slate-500 py-3">' + esc(t('ap.errors.noTopicData')) + '</p>';

    html(root,
      '<div class="cdp-fade-up">' +
      UI.sectionTitle(t('ap.errors.title'), t('ap.errors.subtitle'),
        bank.length ? '<button type="button" data-act="start-error-run" class="px-4 py-2 rounded-xl bg-amber-500 ' +
          'hover:bg-amber-600 text-white text-sm font-bold shadow-sm transition">' +
          icon('refresh', 'w-4 h-4 inline -mt-0.5') + ' ' +
          esc(t('ap.errors.run')) + ' (' + bank.length + ')</button>' : '') +

      '<div class="grid lg:grid-cols-[1fr_360px] gap-5 items-start">' +

      // left: error bank
      '<div>' +
      '<h3 class="font-bold text-slate-700 text-sm mb-3 flex items-center gap-2">' +
      icon('errors', 'w-4 h-4 text-rose-500') + ' ' + esc(t('ap.errors.unsolved')) + ' · ' + bank.length + '</h3>' +
      '<div class="space-y-2.5 cdp-stagger">' + bankHtml + '</div>' +
      '</div>' +

      // right: stats + report
      '<div class="space-y-4">' +

      UI.card('<div class="p-4">' +
        '<h3 class="font-bold text-slate-700 text-sm mb-1 flex items-center gap-2">' +
        icon('target', 'w-4 h-4 text-brand-500') + ' ' + esc(t('ap.errors.byTopic')) + '</h3>' +
        '<p class="text-[11px] text-slate-400 mb-2">' + esc(t('ap.errors.weakFirst')) + '</p>' +
        topicsHtml + '</div>') +

      UI.card('<div class="p-4">' +
        '<h3 class="font-bold text-slate-700 text-sm mb-3 flex items-center gap-2">' +
        icon('download', 'w-4 h-4 text-brand-500') + ' ' + esc(t('ap.errors.coach')) + '</h3>' +
        '<div class="flex flex-col gap-2">' +
        '<button type="button" data-act="download-report" class="w-full inline-flex items-center justify-center gap-2 ' +
        'px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition">' +
        icon('download', 'w-4 h-4') + esc(t('ap.errors.download')) + '</button>' +
        '<button type="button" data-act="copy-report" class="w-full inline-flex items-center justify-center gap-2 ' +
        'px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition">' +
        icon('copy', 'w-4 h-4') + esc(t('ap.errors.copy')) + '</button>' +
        '</div>' +
        '<details class="mt-3 group"' + (reportOpen ? ' open' : '') + '>' +
        '<summary class="cursor-pointer text-[11px] font-semibold text-slate-400 hover:text-slate-600 transition ' +
        'list-none flex items-center gap-1">' + icon('chevron', 'w-3 h-3 cdp-acc-chevron') +
        esc(t('ap.errors.showReport')) + '</summary>' +
        '<pre class="cdp-report mt-2 rounded-xl bg-slate-900 text-slate-100 p-3.5 max-h-80 overflow-auto">' +
        esc(report) + '</pre>' +
        '</details>' +
        '</div>') +

      UI.card('<div class="p-4">' +
        '<h3 class="font-bold text-slate-700 text-sm mb-2 flex items-center gap-2">' +
        icon('exam', 'w-4 h-4 text-brand-500') + ' ' + esc(t('ap.errors.simulators')) + '</h3>' +
        mockSummaryHtml() + '</div>') +

      '</div></div></div>');

    UI.renderMath(root);
  }

  function mockSummaryHtml() {
    var mocks = S.load().mocks;
    if (!mocks.length) return '<p class="text-xs text-slate-500">' + esc(t('ap.errors.noMocks')) + '</p>';
    var best = S.bestMock(null);
    return '<div class="space-y-1.5 text-xs text-slate-600">' +
      '<div class="flex justify-between"><span>' + esc(t('ap.errors.mocksTotal')) + '</span>' +
      '<strong class="text-slate-800">' + mocks.length + '</strong></div>' +
      (best ? '<div class="flex justify-between"><span>' + esc(t('ap.errors.mocksBest')) + '</span>' +
        '<strong class="text-emerald-600">' + best.score + '/' + best.total + '</strong></div>' : '') +
      '<div class="flex justify-between"><span>' + esc(t('ap.errors.mocksLast')) + '</span>' +
      '<strong class="text-slate-800">' + mocks[mocks.length - 1].score + '/' + mocks[mocks.length - 1].total +
      ' · ' + esc(mocks[mocks.length - 1].kind) + '</strong></div>' +
      '</div>';
  }

  /* ============================================================
     EVENTS
     ============================================================ */

  UI.on(document, 'click', function (e) {

    // RU | MIX | EN — persist and repaint the open screen
    var langBtn = UI.closest(e.target, '[data-lang]');
    if (langBtn) {
      if (I) I.setLang(langBtn.getAttribute('data-lang'));
      else UI.syncLangSwitch();
      return;
    }

    // tabs
    var tabBtn = UI.closest(e.target, '[data-tab]');
    if (tabBtn) { go(tabBtn.getAttribute('data-tab')); return; }

    var logo = UI.closest(e.target, '#nav-logo');
    if (logo) { go('roadmap'); return; }


    // accordion toggle
    var accBtn = UI.closest(e.target, '[data-acc-toggle]');
    if (accBtn) {
      var acc = UI.closest(accBtn, '.cdp-acc');
      if (acc) acc.classList.toggle('open');
      return;
    }

    // lesson filter
    var lf = UI.closest(e.target, '[data-lesson-filter]');
    if (lf) {
      lessonFilter = lf.getAttribute('data-lesson-filter');
      renderLessons(el('app-root'));
      return;
    }

    // lesson topic filter — combinable with the subject filter above; an empty
    // id is the «Все» reset. renderLessons() drops a topic that the new
    // subject no longer offers.
    var lt = UI.closest(e.target, '[data-lesson-topic]');
    if (lt) {
      lessonTopic = lt.getAttribute('data-lesson-topic') || null;
      renderLessons(el('app-root'));
      return;
    }

    // Library filters — subject and type are independent, so a click on one
    // keeps the other and only redraws this tab.
    var rs = UI.closest(e.target, '[data-res-subject]');
    if (rs) {
      resSubject = rs.getAttribute('data-res-subject');
      renderResources(el('app-root'));
      return;
    }
    var rk = UI.closest(e.target, '[data-res-kind]');
    if (rk) {
      resKind = rk.getAttribute('data-res-kind');
      renderResources(el('app-root'));
      return;
    }

    // day checkbox
    var cb = UI.closest(e.target, '[data-day]');
    if (cb && cb.tagName === 'INPUT') {
      S.setDayDone(cb.getAttribute('data-day'), cb.checked);
      // re-render to update week progress + stats
      renderRoadmap(el('app-root'));
      UI.renderTabs(currentTab);
      return;
    }

    var actBtn = UI.closest(e.target, '[data-act]');
    if (!actBtn) return;
    var act = actBtn.getAttribute('data-act');

    switch (act) {
      case 'open-lesson':
        UI.openLesson(actBtn.getAttribute('data-id'));
        break;

      case 'day-practice': {
        // Keep every tag the day lists — a mixed CT+Math day must queue all of
        // its topics, not just the first one that happens to exist in the bank.
        var tags = (actBtn.getAttribute('data-tags') || '').split('|')
          .filter(Boolean).filter(function (t) { return t !== 'mock'; });

        // Open-Question days point at the essay, not at a multiple-choice queue.
        // Route them to the simulator, where the Open Question actually lives.
        if (tags.length && tags.indexOf('Open Question') !== -1 &&
            S.data().openQuestions.length && !hasTaggedQuestions(tags)) {
          go('exam');
          break;
        }

        // Land directly on Question 1 — the setup screen is one click away.
        currentTab = 'practice';
        S.setTab('practice');
        T.stopTimers();
        UI.renderTabs('practice');
        var root = el('app-root');
        root.innerHTML = '';
        T.startWithTopics(tags.length ? tags : null);
        break;
      }

      case 'start-error-run':
        go('practice');
        T.startPractice(true);
        break;

      /* Lazy YouTube embed: the click flips one card from thumbnail to iframe
         (yt-stop flips it back). Only that card is repainted, so any embed
         already playing keeps running. */
      case 'yt-play':
      case 'yt-stop': {
        var yid = actBtn.getAttribute('data-yt');
        if (act === 'yt-play') ytExpanded[yid] = true;
        else delete ytExpanded[yid];
        var card = UI.closest(actBtn, '[data-yt-card]');
        if (card) repaintYtCard(card, yid);
        else renderResources(el('app-root'));
        break;
      }

      case 'drill-one': {
        var qid = actBtn.getAttribute('data-id');
        var q = S.questionById(qid);
        if (q) {
          S.setLastPractice(q.subject, L(q.topic));
          go('practice');
          UI.toast(t('ap.errors.toastTopic', { topic: L(q.topic) }), 'info');
        }
        break;
      }

      case 'master-q':
        S.removeError(actBtn.getAttribute('data-id'));
        UI.toast(t('ap.errors.toastMastered'), 'ok');
        renderErrors(el('app-root'));
        UI.renderTabs(currentTab);
        break;

      case 'reset-progress': {
        var ok = global.confirm ? global.confirm(t('ap.plan.resetAsk')) : true;
        if (ok) {
          S.reset();
          // reset() also restores the default language; go() repaints with it.
          go('roadmap');
          UI.toast(t('ap.plan.resetDone'), 'info');
        }
        break;
      }
    }
  });

  /* Keep the tutor-report drawer state across re-renders. */
  UI.on(document, 'toggle', function (e) {
    var d = e.target;
    if (d && d.tagName === 'DETAILS' && d.querySelector && d.querySelector('.cdp-report')) {
      reportOpen = d.open;
    }
  });

  /* ============================================================
     INIT
     ============================================================ */

  function init() {
    var saved = S.load().ui && S.load().ui.tab;
    go(saved || 'roadmap');

    // Seasonal New Year greeting for the exam-prep student (once per season).
    if (UI && UI.showNewYearGreeting) UI.showNewYearGreeting();

    // RU | MIX | EN — repaint the tab that is open, keeping all progress.
    if (I) I.onChange(function () { rerenderCurrent(); });

    // KaTeX may load after scripts — re-render math when it arrives
    if (typeof global.renderMathInElement !== 'function') {
      var tries = 0;
      (function wait() {
        tries++;
        if (typeof global.renderMathInElement === 'function') {
          UI.renderMath(document.body);
        } else if (tries < 80) {
          setTimeout(wait, 100);
        }
      })();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.CDPApp = {
    go: go,
    currentTab: function () { return currentTab; },
    rerenderCurrent: rerenderCurrent,
    renderRoadmap: renderRoadmap,
    renderLessons: renderLessons,
    renderResources: renderResources,
    renderErrors: renderErrors
  };
})(window);