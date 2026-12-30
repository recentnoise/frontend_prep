/* ============================================================
   js/ui.js — рендеринг экранов, модалок, KaTeX auto-render
   Global namespace: window.CDPUI
   ============================================================ */
(function (global) {
  'use strict';

  var S = global.CDPState;
  var I = global.CDPi18n;
  var D = function () { return global.CARDIFF_DATA; };

  /* ---- i18n shims (degrade to "as-is" if js/i18n.js is missing) ---- */

  function t(key, vars) { return I ? I.t(key, vars) : key; }
  function L(val, type) { return I ? I.L(val, type) : (val == null ? '' : val); }
  function Lq(q) { return I ? I.Lq(q) : q; }
  function Ll(lesson) { return I ? I.Ll(lesson) : lesson; }
  function Loq(o) { return I ? I.Loq(o) : o; }

  /* ================= tiny helpers ================= */

  function esc(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Strip HTML tags → plain text (for word counts, summaries). */
  function stripHtml(html) {
    var d = document.createElement('div');
    d.innerHTML = html == null ? '' : String(html);
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function el(id) { return document.getElementById(id); }

  function html(node, markup) { node.innerHTML = markup; }

  function on(node, ev, fn) { if (node) node.addEventListener(ev, fn); }

  /** Delegate: find closest ancestor matching selector inside root. */
  function closest(node, selector) {
    while (node && node.nodeType === 1) {
      if (node.matches(selector)) return node;
      node = node.parentNode;
    }
    return null;
  }

  /* ================= KaTeX ================= */

  var katexPending = false;

  var MATH_OPTS = {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false },
      { left: '\\(', right: '\\)', display: false },
      { left: '\\[', right: '\\]', display: true }
    ],
    throwOnError: false,
    errorColor: '#b91c1c',
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
  };

  function renderNode(node) {
    try { global.renderMathInElement(node, MATH_OPTS); }
    catch (e) { /* ignore malformed formula */ }
  }

  /**
   * Wrap every <table> in a horizontally scrollable box.
   *
   * Lesson sections, Open Questions and the question breakdown write bare
   * `<table class="w-full …">` markup straight into the content. On a 375px
   * screen a four-column comparison table is wider than the viewport, and
   * without a wrapper it would drag `body` sideways. The wrapper lets the
   * table scroll inside itself instead.
   *
   * Idempotent: a table that already sits in a .cdp-tablewrap is skipped, so
   * repeated passes (language switch, re-render) do not nest the boxes.
   *
   * @param {Element} root container to scan (defaults to the document)
   * @returns {Element} the same root, for chaining
   */
  function wrapTables(root) {
    root = root || document.body;
    if (!root || !root.querySelectorAll) return root;
    var tables = root.querySelectorAll('table');
    for (var i = 0; i < tables.length; i++) {
      var tb = tables[i];
      var parent = tb.parentNode;
      if (!parent || !parent.insertBefore) continue;
      if (parent.classList && parent.classList.contains('cdp-tablewrap')) continue;
      var box = document.createElement('div');
      box.className = 'cdp-tablewrap';
      parent.insertBefore(box, tb);
      box.appendChild(tb);
    }
    return root;
  }

  /**
   * Run KaTeX auto-render over a container. Safe if the CDN is not loaded yet.
   * Idempotent: rendered formulas hold no `$`, so a second pass is a no-op —
   * which is exactly what a language switch needs.
   */
  function renderMath(root) {
    root = root || document.body;
    // Tables must be wrapped before the formula pass: auto-render walks the
    // same subtree, and a table that overflows would widen the page either way.
    wrapTables(root);
    if (typeof global.renderMathInElement !== 'function') {
      // KaTeX auto-render still loading — retry over the whole document.
      if (!katexPending) {
        katexPending = true;
        var tries = 0;
        (function retry() {
          tries++;
          if (typeof global.renderMathInElement === 'function') {
            katexPending = false;
            renderMath(document.body);
          } else if (tries < 60) {
            setTimeout(retry, 120);
          } else {
            katexPending = false;
          }
        })();
      }
      return;
    }
    renderNode(root);
    // Nodes registered through mathTarget() that live outside `root` too.
    renderTargets = renderTargets.filter(function (n) { return document.body.contains(n); });
    for (var i = 0; i < renderTargets.length; i++) {
      var n = renderTargets[i];
      if (n === root || root.contains(n) || n.contains(root)) continue;
      renderNode(n);
    }
  }

  var renderTargets = [];

  /** Register a node for math rendering on next pass. */
  function mathTarget(node) {
    if (!node) return;
    // Drop nodes that left the DOM — screens are rebuilt on every language
    // switch, and the list would otherwise grow without bound.
    renderTargets = renderTargets.filter(function (n) { return document.body.contains(n); });
    if (renderTargets.indexOf(node) === -1) renderTargets.push(node);
  }

  /* ================= toasts ================= */

  function toast(message, kind) {
    var root = el('toast-root');
    if (!root) return;
    var colors = {
      ok:   'bg-emerald-600 text-white',
      warn: 'bg-amber-500 text-white',
      err:  'bg-rose-600 text-white',
      info: 'bg-slate-800 text-white'
    };
    var n = document.createElement('div');
    n.className = 'cdp-pop px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium ' +
      (colors[kind] || colors.info) + ' max-w-[92vw]';
    n.innerHTML = esc(message);
    root.appendChild(n);
    setTimeout(function () {
      n.style.transition = 'opacity .3s, transform .3s';
      n.style.opacity = '0';
      n.style.transform = 'translateY(6px)';
      setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 320);
    }, 2600);
  }

  /**
   * Drop every visible toast at once. The trainer calls this when the
   * question changes, so a «Добавлено в Банк ошибок» plaque from Q1 never
   * sits stacked over Q2.
   */
  function clearToasts() {
    var root = el('toast-root');
    if (root) root.innerHTML = '';
  }

  /* ================= modal ================= */

  /* What is currently open in the modal, so a language switch can redraw it. */
  var modalCtx = null;   // { kind: 'lesson'|'question', id }

  /**
   * Put both modal scrollers back at the top.
   *
   * The old `body.scrollTop = 0` in openModal ran while #modal-root was still
   * `display:none` — a hidden element has no layout box, so the write was a
   * no-op, and Chrome then *restored* the previous scroll offset when the
   * overlay became visible again. That is why the second lesson opened
   * pre-scrolled. Resetting after the un-hide (and again after the KaTeX pass,
   * which can grow the content) is what actually sticks.
   */
  function resetModalScroll() {
    var b = el('modal-body');
    if (b) b.scrollTop = 0;
    var sc = el('modal-scroll');
    if (sc) sc.scrollTop = 0;
  }

  /* Pending hide from closeModal(): opening a modal again within the 190ms
     transition must cancel it, or the stale timeout would empty the fresh
     body and hide it right after it opened. */
  var modalHideTimer = null;

  function openModal(title, bodyHtml, opts) {
    opts = opts || {};
    if (modalHideTimer) { clearTimeout(modalHideTimer); modalHideTimer = null; }
    var root = el('modal-root');
    var titleNode = el('modal-title');
    titleNode.innerHTML = title;
    var body = el('modal-body');
    html(body, bodyHtml);
    body.scrollTop = 0;
    panelSize(opts.wide);
    root.classList.remove('hidden');
    resetModalScroll();               // only now does the body have layout
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () {
      root.classList.add('is-open');
      resetModalScroll();             // late layout (fonts, KaTeX) — once more
    });
    // Lesson titles carry formulas too ("Корни $\sqrt[4]{x}$"), so the heading
    // needs the same auto-render pass as the body.
    renderMath(titleNode);
    renderMath(body);
    resetModalScroll();
    return body;
  }

  /** Redraw the open modal in the new language (no-op when nothing is open). */
  function reopenModal() {
    if (!modalCtx) return;
    var root = el('modal-root');
    if (!root || root.classList.contains('hidden')) return;
    if (modalCtx.kind === 'lesson') openLesson(modalCtx.id);
    else openQuestionDetail(modalCtx.id);
  }

  function clearModalCtx() { modalCtx = null; }

  function panelSize(wide) {
    var p = el('modal-panel');
    p.className = p.className.replace(/max-w-\S+/, wide ? 'max-w-5xl' : 'max-w-3xl');
  }

  function closeModal() {
    modalCtx = null;
    var root = el('modal-root');
    root.classList.remove('is-open');
    document.body.style.overflow = '';
    if (modalHideTimer) clearTimeout(modalHideTimer);
    modalHideTimer = setTimeout(function () {
      modalHideTimer = null;
      root.classList.add('hidden');
      html(el('modal-body'), '');
      html(el('modal-title'), '');
    }, 190);
  }

  on(document, 'keydown', function (e) {
    if (e.key === 'Escape' && !el('modal-root').classList.contains('hidden')) closeModal();
  });
  on(el('modal-close'), 'click', closeModal);
  on(el('modal-backdrop'), 'click', closeModal);

  /* ================= SVG icons ================= */

  var ICONS = {
    roadmap: '<path d="M3 6h13M3 12h13M3 18h9"/><path d="M19 5v14"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    exam: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    errors: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 9v5"/><circle cx="12" cy="17.2" r=".9" fill="currentColor" stroke="none"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    download: '<path d="M12 3v12M7 11l5 5 5-5"/><path d="M4 20h16"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    trash: '<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M6 7l1 13h10l1-13"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><circle cx="12" cy="16.3" r=".9" fill="currentColor" stroke="none"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .9 1.6l.1.5h5l.1-.5c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3z"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V8a1.5 1.5 0 0 1 1.5-1.5H10"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };

  function icon(name, cls) {
    var body = ICONS[name] || '';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" class="' + (cls || 'w-5 h-5') + '" aria-hidden="true">' +
      body + '</svg>';
  }

  /* ================= design tokens ================= */

  var BADGE = {
    CT: 'bg-violet-100 text-violet-700 border-violet-200',
    Math: 'bg-sky-100 text-sky-700 border-sky-200',
    'CT + Math': 'bg-brand-100 text-brand-700 border-brand-200',
    Rest: 'bg-slate-100 text-slate-500 border-slate-200'
  };
  var DIFF = {
    easy: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    medium: 'bg-amber-50 text-amber-700 border-amber-200',
    hard: 'bg-rose-50 text-rose-700 border-rose-200'
  };
  var DIFF_LABEL = { easy: 'easy', medium: 'medium', hard: 'hard' };

  function badge(text, cls) {
    return '<span class="inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold ' +
      cls + '">' + esc(text) + '</span>';
  }
  /** Renders the subject tag. Handles "CT", "Math", "CT + Math" and "Rest". */
  function subjectBadge(subject) {
    var s = subject || '';
    return badge(s, BADGE[s] || BADGE.CT);
  }
  function diffBadge(diff) { return badge(DIFF_LABEL[diff] || diff, DIFF[diff] || DIFF.medium); }

  function progressPct(done, total) {
    return total ? Math.round((done / total) * 100) : 0;
  }

  function progressBar(pct, cls) {
    return '<div class="h-2 rounded-full bg-slate-200 overflow-hidden">' +
      '<div class="cdp-bar h-full rounded-full ' + (cls || 'bg-brand-500') + '" style="width:' + pct + '%"></div></div>';
  }

  function card(inner, cls) {
    return '<div class="bg-white rounded-2xl border border-slate-200 shadow-sm ' + (cls || '') + '">' + inner + '</div>';
  }

  function btn(label, opts) {
    opts = opts || {};
    var styles = {
      primary: 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm',
      ghost: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200',
      soft: 'bg-brand-50 hover:bg-brand-100 text-brand-700 border border-brand-100',
      danger: 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200',
      amber: 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'
    };
    var size = opts.small ? 'px-3 py-1.5 text-xs' : 'px-4 py-2.5 text-sm';
    // Any extra data-* / aria-* keys the caller passed get forwarded verbatim,
    // so `btn('x', { act: 'go-practice', 'data-topic': t })` works as expected.
    var RESERVED = { act: 1, id: 1, disabled: 1, kind: 1, icon: 1, small: 1 };
    var extra = '';
    for (var k in opts) {
      if (RESERVED[k]) continue;
      if (k.indexOf('data-') === 0 || k.indexOf('aria-') === 0) {
        extra += ' ' + k + '="' + esc(opts[k]) + '"';
      }
    }
    return '<button type="button" data-act="' + esc(opts.act || '') + '"' +
      (opts.id ? ' id="' + esc(opts.id) + '"' : '') +
      extra +
      (opts.disabled ? ' disabled' : '') +
      ' class="inline-flex items-center justify-center gap-2 ' + size + ' rounded-xl font-semibold ' +
      'transition active:scale-[.98] disabled:opacity-45 disabled:cursor-not-allowed ' +
      (styles[opts.kind] || styles.primary) + '">' +
      (opts.icon ? icon(opts.icon, 'w-4 h-4') : '') + esc(label) + '</button>';
  }

  function statTile(label, value, sub, tone) {
    var tones = {
      brand: 'from-brand-500 to-brand-700',
      emerald: 'from-emerald-500 to-emerald-700',
      amber: 'from-amber-500 to-amber-600',
      rose: 'from-rose-500 to-rose-600',
      slate: 'from-slate-500 to-slate-700'
    };
    return '<div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">' +
      '<div class="absolute -right-6 -top-6 w-20 h-20 rounded-full bg-gradient-to-br opacity-[.09] ' +
      (tones[tone] || tones.brand) + '"></div>' +
      '<div class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">' + esc(label) + '</div>' +
      '<div class="mt-1 text-2xl font-bold text-slate-800 leading-none">' + value + '</div>' +
      (sub ? '<div class="mt-1.5 text-[11px] text-slate-500">' + sub + '</div>' : '') +
      '</div>';
  }

  function sectionTitle(title, sub, rightHtml) {
    return '<div class="flex flex-wrap items-end justify-between gap-3 mb-3">' +
      '<div><h2 class="text-lg sm:text-xl font-bold text-slate-800">' + esc(title) + '</h2>' +
      (sub ? '<p class="text-xs sm:text-sm text-slate-500 mt-0.5">' + sub + '</p>' : '') + '</div>' +
      (rightHtml || '') + '</div>';
  }

  function emptyState(title, sub, actionHtml) {
    return '<div class="text-center py-12 px-4">' +
      '<div class="w-14 h-14 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">' +
      icon('sparkle', 'w-7 h-7') + '</div>' +
      '<h3 class="mt-3 font-bold text-slate-700">' + esc(title) + '</h3>' +
      (sub ? '<p class="mt-1 text-sm text-slate-500 max-w-sm mx-auto">' + esc(sub) + '</p>' : '') +
      (actionHtml ? '<div class="mt-4">' + actionHtml + '</div>' : '') +
      '</div>';
  }

  /* ================= TABS ================= */

  /* shortKey = compact label for the desktop strip (see i18n: the header row
     leaves #tab-nav ~755px at every width ≥1280, the six full labels need
     ~930px in RU). The full label always survives as the title/aria-label
     tooltip, and tabLabel() keeps returning it. */
  var TABS = [
    { id: 'roadmap', labelKey: 'ui.tab.roadmap', shortKey: 'ui.tab.roadmap.short', icon: 'roadmap' },
    { id: 'lessons', labelKey: 'ui.tab.lessons', icon: 'book' },
    { id: 'practice', labelKey: 'ui.tab.practice', icon: 'target' },
    { id: 'exam', labelKey: 'ui.tab.exam', icon: 'exam' },
    { id: 'resources', labelKey: 'ui.tab.resources', shortKey: 'ui.tab.resources.short', icon: 'book' },
    { id: 'errors', labelKey: 'ui.tab.errors', shortKey: 'ui.tab.errors.short', icon: 'errors' }
  ];

  /** Localised (full) label of a tab id. */
  function tabLabel(id) {
    for (var i = 0; i < TABS.length; i++) if (TABS[i].id === id) return t(TABS[i].labelKey);
    return id;
  }

  function renderTabs(active) {
    var markup = TABS.map(function (tb) {
      var isActive = tb.id === active;
      var full = t(tb.labelKey);
      var label = tb.shortKey ? t(tb.shortKey) : full;
      // shrink-0 + whitespace-nowrap: on a 375px screen the six tabs are wider
      // than the viewport, so the strip must scroll rather than squash labels.
      // On desktop the compact label + tighter padding/gaps make all six fit
      // inside the ~755px the header leaves for the nav.
      return '<button type="button" role="tab" data-tab="' + tb.id + '" aria-selected="' + isActive + '" ' +
        'title="' + esc(full) + '" aria-label="' + esc(full) + '" ' +
        'class="group inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-[13px] font-semibold transition ' +
        (isActive
          ? 'bg-brand-600 text-white shadow-sm'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800') + '">' +
        icon(tb.icon, 'w-4 h-4') + esc(label) + '</button>';
    }).join('');

    html(el('tab-nav'), markup);
    html(el('tab-nav-mobile'), markup);

    var chip = el('deadline-chip');
    var left = S.daysToDeadline();
    if (chip) {
      chip.innerHTML = icon('clock', 'w-3.5 h-3.5') +
        '<span>' + (left > 0 ? left + ' ' + esc(t('ui.deadline.days'))
          : (left === 0 ? esc(t('ui.deadline.today')) : esc(t('ui.deadline.past')))) + '</span>';
    }

    // If this browser blocks localStorage on file://, progress lives only for
    // this session — say so once instead of silently losing it.
    var note = el('storage-note');
    if (note && !S.storageAvailable()) {
      note.classList.remove('hidden');
      var noteText = el('storage-note-text');
      if (noteText) noteText.innerHTML = t('ui.storageNote');
    }
  }

  /* ================= LANGUAGE SWITCH (RU | MIX | EN) ================= */

  /** Paint the active state of the header's 3-button switch. */
  function syncLangSwitch() {
    var box = el('lang-switch');
    if (!box) return;
    var lang = I ? I.getLang() : 'mix';
    box.setAttribute('aria-label', t('ui.lang.label'));
    var btns = box.querySelectorAll('[data-lang]');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var on = b.getAttribute('data-lang') === lang;
      b.className = 'cdp-lang-btn px-2 py-1 rounded-md text-[11px] font-bold tracking-wide transition ' +
        (on
          ? 'bg-brand-600 text-white shadow-sm'
          : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (I) box.setAttribute('title', t('ui.lang.tooltip'));
    // The modal's × button is part of the interface too: «Закрыть» in RU/MIX,
    // «Close» in EN — and it must follow a language switch while the modal is
    // open (rerenderCurrent() calls this before reopening the modal).
    var mc = el('modal-close');
    if (mc) mc.setAttribute('aria-label', t('ui.modal.close'));
    // Screen readers should follow the interface language too.
    if (document.documentElement) document.documentElement.lang = lang;
  }

  /* ================= lesson rendering (shared) ================= */

  /**
   * Read-time in minutes, for the «≈ N мин» / «≈ N min» badge.
   *
   * Most lessons carry `readTime` ("5 мин") — parse the number out of it.
   * The grant/boost cards have no such field; for those, estimate from the
   * text volume (~1600 characters per minute) so no card ever renders a bare
   * «≈». The unit itself comes from i18n (ui.readTime), never from the data.
   *
   * @param {Object} lesson a lesson resolved with Ll()
   * @returns {number} minutes, always >= 1
   */
  function lessonReadMin(lesson) {
    var raw = lesson && lesson.readTime != null ? String(lesson.readTime) : '';
    var m = raw.match(/\d+/);
    var n = m ? parseInt(m[0], 10) : 0;
    if (n >= 1) return n;
    var chars = 0;
    chars += stripHtml(lesson && lesson.title).length;
    chars += stripHtml(lesson && lesson.summary).length;
    var secs = (lesson && lesson.sections) || [];
    for (var i = 0; i < secs.length; i++) {
      chars += stripHtml(secs[i].title).length + stripHtml(secs[i].content).length;
    }
    return Math.max(1, Math.round(chars / 1600));
  }

  var SECTION_STYLE = {
    theory: {
      labelKey: 'ui.section.theory', icon: 'book',
      wrap: 'bg-slate-50 border-slate-200', head: 'text-slate-700', badge: 'bg-slate-200 text-slate-600'
    },
    trap: {
      labelKey: 'ui.section.trap', icon: 'alert',
      wrap: 'bg-rose-50 border-rose-200', head: 'text-rose-800', badge: 'bg-rose-200 text-rose-700'
    },
    algorithm: {
      labelKey: 'ui.section.algorithm', icon: 'bulb',
      wrap: 'bg-brand-50 border-brand-200', head: 'text-brand-900', badge: 'bg-brand-200 text-brand-800'
    }
  };

  function lessonSectionsHtml(lesson) {
    // Ll() resolves { ru, en, mix } fields; plain strings pass through.
    return (lesson.sections || []).map(function (sec) {
      var st = SECTION_STYLE[sec.type] || SECTION_STYLE.theory;
      return '<div class="cdp-lesson-section rounded-xl border ' + st.wrap + ' p-4">' +
        '<div class="flex items-center gap-2 mb-2">' +
        '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide ' + st.badge + '">' +
        icon(st.icon, 'w-3 h-3') + esc(t(st.labelKey)) + '</span>' +
        '<h4 class="font-bold text-sm ' + st.head + '">' + esc(sec.title) + '</h4></div>' +
        '<div class="text-sm leading-relaxed text-slate-700">' + sec.content + '</div>' +
        '</div>';
    }).join('');
  }

  function openLesson(id) {
    var raw = S.lessonById(id);
    if (!raw) { toast(t('ui.toast.noLesson'), 'warn'); return; }
    var lesson = Ll(raw);
    var body =
      '<div class="flex flex-wrap items-center gap-2 mb-3">' +
      subjectBadge(lesson.subject) +
      badge(lesson.topic, 'bg-slate-100 text-slate-600 border-slate-200') +
      badge(t('ui.readTime', { n: lessonReadMin(lesson) }), 'bg-slate-100 text-slate-500 border-slate-200') +
      '</div>' +
      // The title lives in #modal-title — no second H1 inside the body.
      '<p class="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3 mb-4">' +
      icon('bulb', 'w-4 h-4 inline -mt-0.5 text-brand-500 ') + esc(lesson.summary) + '</p>' +
      '<div class="space-y-3">' + lessonSectionsHtml(lesson) + '</div>' +
      '<div class="mt-5 flex flex-wrap gap-2 pt-4 border-t border-slate-100">' +
      btn(t('ui.lesson.solveTopic', { topic: lesson.topic }), {
        act: 'go-practice', kind: 'primary', icon: 'arrowRight',
        id: 'modal-go-practice', 'data-subject': lesson.subject, 'data-topic': lesson.topic
      }) +
      '</div>';

    var node = openModal(esc(lesson.title), body, { wide: true });
    modalCtx = { kind: 'lesson', id: id };
    mathTarget(node);
    renderMath(node);
  }

  /* ================= question card (shared, read-only breakdown) ================= */

  var OPT_LETTERS = ['A', 'B', 'C', 'D', 'E'];

  /** The letter an option chip prints for option i — one rule everywhere. */
  function optLetter(q, i) {
    var o = q && q.options ? q.options[i] : null;
    var m = typeof o === 'string' ? o.match(/^\s*([A-E])\)/) : null;
    return m ? m[1] : (OPT_LETTERS[i] || '');
  }

  /**
   * Explanation texts open with the answer's own label — «C — …»,
   * «Вариант B …», «C) …», «Option C — …». The card heading now names the
   * letter itself («Почему верный вариант C —»), so the label is stripped
   * here instead of repeated («Почему верный вариант Вариант C —»).
   * A label that is part of the sentence ("B states the change…") stays.
   *
   * @param {string} text resolved explanation.correct
   * @returns {string} the text without its leading answer label
   */
  function stripAnswerLabel(text) {
    if (text == null) return '';
    var s = String(text);
    var m = s.match(/^\s*(?:Вариант|Option|Ответ|Answer)\s+\(?\s*[A-E]\s*\)?\s*/);
    if (m) return s.slice(m[0].length);
    m = s.match(/^\s*\(?\s*[A-E]\s*(?:\)|[—–\-:.])\s*/);
    if (m) return s.slice(m[0].length);
    return s;
  }

  function questionBodyHtml(rawQ, opts) {
    opts = opts || {};
    var q = Lq(rawQ) || rawQ;
    var options = q.options || [];
    var optsHtml = options.map(function (o, i) {
      var isCorrect = i === q.correctIndex;
      var letter = optLetter(q, i);
      var text = o.replace(/^\s*[A-E]\)\s*/, '');
      var cls = isCorrect
        ? 'border-emerald-300 bg-emerald-50'
        : 'border-slate-200 bg-white';
      return '<div class="rounded-xl border ' + cls + ' px-3.5 py-2.5 text-sm flex gap-2.5">' +
        '<span class="shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ' +
        (isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500') + '">' + esc(letter) + '</span>' +
        '<span class="min-w-0 break-words ' + (isCorrect ? 'text-emerald-900 font-medium' : 'text-slate-600') + '">' + text + '</span>' +
        (isCorrect ? '<span class="ml-auto shrink-0 text-emerald-600">' + icon('check', 'w-4 h-4') + '</span>' : '') +
        '</div>';
    }).join('');

    var expl = q.explanation || {};
    var distractors = (expl.distractors || []).map(function (d) {
      return '<li class="text-sm text-slate-600 leading-relaxed">' + d + '</li>';
    }).join('');

    return '<div class="space-y-4">' +
      '<div class="flex flex-wrap items-center gap-2">' +
      subjectBadge(q.subject) +
      badge(q.topic, 'bg-slate-100 text-slate-600 border-slate-200') +
      diffBadge(q.difficulty) +
      (q.isMock ? badge('mock', 'bg-indigo-100 text-indigo-700 border-indigo-200') : '') +
      '</div>' +
      '<p class="whitespace-pre-line text-[15px] leading-relaxed text-slate-800 font-medium">' + q.question + '</p>' +
      '<div class="space-y-2">' + optsHtml + '</div>' +
      '<div class="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">' +
      '<div class="flex items-center gap-2 mb-2 text-emerald-800 font-bold text-sm">' +
      icon('check', 'w-4 h-4') + ' ' + esc(t('ui.q.whyCorrect', { letter: optLetter(q, q.correctIndex) })) + '</div>' +
      '<div class="text-sm text-emerald-900 leading-relaxed">' + stripAnswerLabel(expl.correct) + '</div>' +
      '</div>' +
      (distractors ?
        '<div class="rounded-xl border border-slate-200 bg-slate-50 p-4">' +
        '<div class="flex items-center gap-2 mb-2 text-slate-700 font-bold text-sm">' +
        icon('alert', 'w-4 h-4') + ' ' + esc(t('ui.q.whyOthers')) + '</div>' +
        '<ul class="space-y-2 list-disc pl-4">' + distractors + '</ul></div>' : '') +
      '</div>';
  }

  function openQuestionDetail(id) {
    var raw = S.questionById(id);
    if (!raw) { toast(t('ui.toast.noQuestion'), 'warn'); return; }
    var node = openModal(t('ui.q.detailTitle'), questionBodyHtml(raw), { wide: true });
    modalCtx = { kind: 'question', id: id };
    mathTarget(node);
    renderMath(node);
  }

  /* ================= export ================= */

  function downloadReport() {
    var text = S.buildReport();
    var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    a.href = url;
    a.download = 'cardiff-report-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 500);
    toast(t('ui.toast.reportDown'), 'ok');
  }

  function copyReport() {
    var text = S.buildReport();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast(t('ui.toast.reportCopied'), 'ok'); }
      catch (e) { toast(t('ui.toast.copyFail'), 'warn'); }
      document.body.removeChild(ta);
    }
    if (global.navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(t('ui.toast.reportCopied'), 'ok'); }, fallback);
    } else {
      fallback();
    }
  }

  /* ================= exports ================= */

  /* ============================================================
     New Year greeting — seasonal dialog for the exam-prep student.
     Shows ONCE per season (Dec 25 – Jan 10), not every day: the close
     button stamps the season, so reloads and later days stay quiet.
     ============================================================ */
  var NY_SEEN_KEY = 'cardiff_ny_greet_seen';

  function nyInSeason(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return (m === 12 && day >= 25) || (m === 1 && day <= 10);
  }

  // Dec 25 – Jan 10 belongs to one season, labelled by the December year.
  function nySeasonTag() {
    var d = new Date();
    var y = d.getFullYear(), m = d.getMonth() + 1;
    return 'ny-greet-' + (m === 1 ? y - 1 : y);
  }

  function nySeasonSeen() {
    try { return localStorage.getItem(NY_SEEN_KEY) === nySeasonTag(); } catch (e) { return false; }
  }

  function showNewYearGreeting() {
    if (!nyInSeason() || nySeasonSeen() || global.document.getElementById('ny-greet')) return;
    var afterNewYear = new Date().getMonth() === 0;
    var title = I ? I.t(afterNewYear ? 'ny.greet.titleNew' : 'ny.greet.title') : '';
    var body = I ? I.t('ny.greet.body') : '';
    var close = I ? I.t('ny.greet.close') : 'OK';
    var snow = '';
    for (var i = 0; i < 6; i++) {
      snow += '<span class="cdp-ny-snow" aria-hidden="true" style="left:' + (8 + i * 16) +
        '%;font-size:' + (10 + (i % 3) * 5) + 'px;animation-duration:' + (7 + i * 2) +
        's;animation-delay:' + (i * 1.3) + 's">❄</span>';
    }
    var wrap = global.document.createElement('div');
    wrap.id = 'ny-greet';
    wrap.className = 'cdp-ny';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'ny-greet-title');
    wrap.innerHTML =
      '<div class="cdp-ny-panel">' + snow +
      '<div class="cdp-ny-emoji" aria-hidden="true">❄ ❅ ❄</div>' +
      '<h2 id="ny-greet-title">' + esc(title) + '</h2>' +
      '<p>' + esc(body) + '</p>' +
      '<button type="button" class="cdp-ny-close">' + esc(close) + '</button>' +
      '</div>';
    global.document.body.appendChild(wrap);
  }

  on(document, 'click', function (ev) {
    if (ev.target && closest(ev.target, '.cdp-ny-close')) {
      try { localStorage.setItem(NY_SEEN_KEY, nySeasonTag()); } catch (e) { /* blocked storage */ }
      var n = global.document.getElementById('ny-greet');
      if (n && n.parentNode) n.parentNode.removeChild(n);
    }
  });

  global.CDPUI = {
    showNewYearGreeting: showNewYearGreeting,
    esc: esc,
    stripHtml: stripHtml,
    el: el,
    html: html,
    on: on,
    closest: closest,
    renderMath: renderMath,
    wrapTables: wrapTables,
    mathTarget: mathTarget,
    toast: toast,
    clearToasts: clearToasts,
    openModal: openModal,
    closeModal: closeModal,
    icon: icon,
    badge: badge,
    subjectBadge: subjectBadge,
    diffBadge: diffBadge,
    progressPct: progressPct,
    progressBar: progressBar,
    card: card,
    btn: btn,
    statTile: statTile,
    sectionTitle: sectionTitle,
    emptyState: emptyState,
    renderTabs: renderTabs,
    tabLabel: tabLabel,
    syncLangSwitch: syncLangSwitch,
    reopenModal: reopenModal,
    t: t,
    L: L,
    Lq: Lq,
    Ll: Ll,
    Loq: Loq,
    lessonSectionsHtml: lessonSectionsHtml,
    lessonReadMin: lessonReadMin,
    openLesson: openLesson,
    optLetter: optLetter,
    stripAnswerLabel: stripAnswerLabel,
    questionBodyHtml: questionBodyHtml,
    openQuestionDetail: openQuestionDetail,
    downloadReport: downloadReport,
    copyReport: copyReport,
    TABS: TABS
  };
})(window);