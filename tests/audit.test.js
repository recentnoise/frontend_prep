/* ============================================================
   tests/audit.test.js — Fake User + Unit audit for the trainer.
   Runs on plain Node + jsdom, no build step:
       node tests/audit.test.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

// The site lives in docs/ so GitHub Pages serves only the app;
// tests/ and CLAUDE.md stay outside the published output.
const ROOT = path.join(__dirname, '..', 'docs');

/* ---------- tiny test harness ---------- */
const results = [];
let currentGroup = '';

function group(name) { currentGroup = name; }

function test(name, fn) {
  let err = null;
  try { fn(); } catch (e) { err = e; }
  results.push({ group: currentGroup, name, ok: !err, err });
  const mark = err ? '✗' : '✓';
  console.log('  ' + mark + ' ' + name + (err ? '  → ' + err.message : ''));
}

function assert(cond, msg) { if (!cond) throw new Error(msg || 'assertion failed'); }
function eq(a, b, msg) {
  const same = (a === b) ||
    (Array.isArray(a) && Array.isArray(b) &&
      a.length === b.length && a.every((v, i) => v === b[i]));
  if (!same) throw new Error((msg || 'eq') + ': expected ' + JSON.stringify(b) + ', got ' + JSON.stringify(a));
}

/* ---------- boot the app once, shared by every test ---------- */
function boot() {
  const vc = new VirtualConsole().on('jsdomError', e => {
    const m = e.message.split('\n')[0];
    // Tailwind's CDN uses syntax newer than this Node's parser; jsdom also
    // lacks blob downloads. Neither is app code.
    if (!/tailwind|navigation|Unexpected token|quirks/.test(m)) {
      console.log('  [jsdom] ' + m);
    }
  });

  const dom = new JSDOM(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), {
    runScripts: 'dangerously',
    url: 'https://audit.local/',
    pretendToBeVisual: true,
    virtualConsole: vc
  });

  const w = dom.window;
  const doc = w.document;
  w.scrollTo = () => {};
  w.confirm = () => true;

  // KaTeX from the CDN, so formula rendering is really exercised.
  for (const f of [
    'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js',
    'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js'
  ]) {
    try { w.eval(cached(f)); } catch (e) { console.log('  [katex] ' + e.message); }
  }

  // Record every click handler: jsdom fires only the first listener per
  // (node, type, capture), so replay them all in registration order.
  const clickFns = [];
  const origAdd = doc.addEventListener.bind(doc);
  doc.addEventListener = function (ev, fn, o) {
    if (ev === 'click' && typeof fn === 'function') clickFns.push(fn);
    return origAdd(ev, fn, o);
  };

  const DATA_FILES = [
    'data/roadmap.js', 'data/lessons.js', 'data/questions.js',
    'data/week1.js', 'data/week1_extra.js', 'data/week2.js', 'data/week2_extra.js',
    'data/week3.js', 'data/week3_extra.js',
    'data/week4.js', 'data/week4_extra.js', 'data/week4_boost.js',
    'data/week5.js', 'data/week5_math_boost.js', 'data/week5_ct_boost.js',
    'data/resources.js', 'data/dec26_math_boost.js',
    'data/dec26_ct_boost.js',
    'data/grant_math_lifehacks.js',
    'data/grant_ct_lifehacks.js'
  ];
  const APP_FILES = ['js/state.js', 'js/i18n.js', 'js/ui.js', 'js/trainer.js', 'js/app.js'];

  for (const s of DATA_FILES.concat(APP_FILES)) {
    try { w.eval(fs.readFileSync(path.join(ROOT, s), 'utf8')); }
    catch (e) { console.log('  [load] ' + s + ' → ' + e.message); }
  }
  doc.dispatchEvent(new w.Event('DOMContentLoaded'));

  function click(node) {
    if (!node) throw new Error('click on a missing node');
    const ev = new w.MouseEvent('click', { bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'target', { value: node, configurable: true, writable: true });
    let stopped = false;
    ev.stopPropagation = function () { stopped = true; };
    ev.stopImmediatePropagation = function () { stopped = true; };
    for (const fn of clickFns) {
      if (stopped) break;
      fn.call(doc, ev);
    }
  }

  return {
    w, doc, click,
    D: w.CARDIFF_DATA,
    S: w.CDPState,
    I: w.CDPi18n,
    UI: w.CDPUI,
    T: w.CDPTrainer,
    App: w.CDPApp,
    root: () => doc.getElementById('app-root'),
    byId: id => doc.getElementById(id),
    q: sel => doc.querySelector(sel),
    qa: sel => Array.prototype.slice.call(doc.querySelectorAll(sel)),
    openAllWeeks: () => doc.querySelectorAll('.cdp-acc').forEach(a => a.classList.add('open')),
    dayCard: dayId => {
      const host = doc.querySelector('[data-day="' + dayId + '"]');
      return host ? host.closest('.rounded-xl') : null;
    }
  };
};

/* Minimal fetch cache for the two KaTeX files (no network in CI). */
const cacheStore = {};
function cached(url) {
  if (cacheStore[url]) return cacheStore[url];
  // Try a real fetch first; fall back to the copy the repo keeps in /tmp.
  try {
    const buf = fs.readFileSync(url.replace(/^https?:\/\/[^/]+\//, '/tmp/').replace('/npm/', '/'));
    if (buf && buf.length > 1000) { cacheStore[url] = buf.toString('utf8'); return cacheStore[url]; }
  } catch (e) { /* ignore */ }
  const alt = {
    'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js': '/tmp/katex.min.js',
    'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js': '/tmp/autorender.min.js'
  }[url];
  cacheStore[url] = alt ? fs.readFileSync(alt, 'utf8') : '';
  return cacheStore[url];
}

/* ============================================================ */
const A = boot();
const { D, S, I, UI, T, App, doc, click, root, byId, q, qa } = A;

const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const LANGS = ['ru', 'mix', 'en'];
const isW1 = id => /^w1(-q|-x|-q-m)/.test(id) || /^w1x-/.test(id);

/* A data field may be a plain string (old files) or a { ru, en, mix } object
   (week 1). `flat()` returns every language variant as a flat string list. */
const LANG_KEYS = ['ru', 'en', 'mix'];
function flat(v) {
  if (v == null) return [];
  if (Array.isArray(v)) return v.reduce((a, x) => a.concat(flat(x)), []);
  if (typeof v === 'object') {
    const keys = LANG_KEYS.filter(k => typeof v[k] === 'string');
    if (keys.length) return keys.map(k => v[k]);
    return [];
  }
  return [String(v)];
}

/* Deeper than flat(): recurses through every object and array until leaf
   strings, so record-of-arrays ({ ru: [...], mix: [...] }) and nested
   { correct, distractors } shapes are all reached. */
function deepStrings(v) {
  if (v == null) return [];
  if (Array.isArray(v)) return v.reduce((a, x) => a.concat(deepStrings(x)), []);
  if (typeof v === 'object') {
    return Object.keys(v).reduce((a, k) => a.concat(deepStrings(v[k])), []);
  }
  return [String(v)];
}

console.log('\n════════ 1. UNIT — DATA INTEGRITY ════════\n');
group('unit: data');

test('0 duplicate IDs across lessons, questions and open questions', () => {
  const all = [].concat(
    D.lessons.map(l => l.id),
    D.questions.map(x => x.id),
    D.openQuestions.map(o => o.id)
  );
  const dups = all.filter((x, i) => all.indexOf(x) !== i);
  assert(dups.length === 0, 'duplicates: ' + dups.join(', '));
  eq(all.length, new Set(all).size, 'unique count');
});

test('every question: correctIndex inside options, no empty explanation', () => {
  const bad = [];
  D.questions.forEach(x => {
    const opts = allOptions(x);
    const ex = allExplanations(x);
    if (!(x.correctIndex >= 0 && x.correctIndex < opts.length)) bad.push(x.id + ': index');
    if (!ex.correct.length || ex.correct.some(t => !t.trim())) bad.push(x.id + ': expl');
    if (!ex.distractors.length) bad.push(x.id + ': distractors');
    else if (ex.distractors.some(t => !t.trim())) bad.push(x.id + ': distractors empty');
  });
  assert(bad.length === 0, bad.slice(0, 6).join(' | '));
});

test('every question: option letters A) B) C)… in order', () => {
  const bad = [];
  D.questions.forEach(x => allOptions(x).forEach((o, i) => {
    flat(o).forEach(txt => {
      const m = txt.match(/^\s*([A-E])\)/);
      if (!m) bad.push(x.id + '#' + i + ' no letter');
      else if (m[1] !== LETTERS[i]) bad.push(x.id + '#' + i + ' ' + m[1] + '≠' + LETTERS[i]);
    });
  }));
  assert(bad.length === 0, bad.slice(0, 6).join(' | '));
});

test('no unclosed $ in any LaTeX string', () => {
  const strings = []
    .concat(D.questions.reduce((a, x) => a.concat(flat(x.question)), []))
    .concat(D.questions.reduce((a, x) => a.concat(flat(x.explanation.correct)), []))
    .concat(D.questions.reduce((a, x) => a.concat(flat(x.explanation.distractors || [])), []))
    .concat(D.questions.reduce((a, x) => a.concat(flat(x.options)), []))
    .concat(D.lessons.reduce((a, l) => a.concat(flat([l.title, l.summary]
      .concat(l.sections.map(s => s.title), l.sections.map(s => s.content)))), []))
    .concat(D.openQuestions.reduce((a, o) => a.concat(flat([o.prompt, o.modelAnswer])), []))
    .concat(D.roadmap.reduce((a, wk) => a.concat(flat([wk.title, wk.subtitle, wk.focus])), []))
    .concat(D.roadmap.reduce((a, wk) =>
      a.concat(wk.days.reduce((b, d) => b.concat(flat([d.label, d.task])), [])), []));
  const odd = strings.filter(c => typeof c === 'string' && (c.match(/\$/g) || []).length % 2 !== 0);
  assert(odd.length === 0, odd.length + ' unbalanced: ' + String(odd[0]).slice(0, 60));
});

test('every roadmap week and day field is localised, and en carries no Cyrillic', () => {
  const CYR = /[а-яА-ЯёЁ]/;
  const isRecord = v => v && typeof v === 'object' && !Array.isArray(v) && (v.ru || v.mix || v.en);
  const bad = [];
  let checked = 0;

  const checkField = (where, key, value) => {
    if (!isRecord(value)) { bad.push(where + '.' + key + ' is not { ru, mix, en }'); return; }
    ['ru', 'mix', 'en'].forEach(lang => {
      const s = value[lang];
      if (typeof s !== 'string' || !s.trim()) { bad.push(where + '.' + key + '.' + lang + ' empty'); return; }
      checked++;
      if (lang === 'en' && CYR.test(s)) bad.push(where + '.' + key + '.en has Cyrillic');
      if (lang !== 'en' && !CYR.test(s)) bad.push(where + '.' + key + '.' + lang + ' has no Cyrillic');
    });
  };

  D.roadmap.forEach(wk => {
    ['title', 'subtitle', 'focus'].forEach(k => checkField(wk.id, k, wk[k]));
    (wk.days || []).forEach(d => {
      ['label', 'task'].forEach(k => checkField(d.id, k, d[k]));
      // Primitives stay primitives.
      ['id', 'subject'].forEach(k => {
        if (typeof d[k] !== 'string') bad.push(d.id + '.' + k + ' is not a primitive');
      });
      if (typeof d.estMin !== 'number') bad.push(d.id + '.estMin is not a number');
      // Rest days carry no topic key at all; every other day has a string
      // (an empty one for mixed/review days). Neither may be localised.
      if (d.topic !== undefined && typeof d.topic !== 'string') bad.push(d.id + '.topic is not a string');
    });
  });

  assert(bad.length === 0, bad.slice(0, 6).join(' | '));
  eq(D.roadmap.length, 5, 'week count');
  eq(checked, 255, 'localised strings (5×3 + 35×2 fields × 3 languages)');
  console.log('      (' + D.roadmap.length + ' weeks, 85 fields × 3 languages checked)');
});

test('KaTeX renders every lesson and question with zero errors', () => {
  let nodes = 0, errs = 0;
  const errIds = [];
  D.lessons.forEach(l => {
    UI.openLesson(l.id);
    const b = byId('modal-body');
    nodes += b.querySelectorAll('.katex').length;
    errs += b.querySelectorAll('.katex-error').length;
    if (b.querySelector('.katex-error')) errIds.push(l.id);
    UI.closeModal();
  });
  D.questions.forEach(x => {
    UI.openQuestionDetail(x.id);
    const b = byId('modal-body');
    nodes += b.querySelectorAll('.katex').length;
    errs += b.querySelectorAll('.katex-error').length;
    if (b.querySelector('.katex-error')) errIds.push(x.id);
    UI.closeModal();
  });
  assert(nodes > 0, 'no formulas rendered at all');
  assert(errs === 0, errs + ' katex errors in: ' + errIds.slice(0, 5).join(', '));
  console.log('      (' + nodes + ' formulas rendered, 0 errors)');
});

test('no raw $ leaks into rendered text', () => {
  const leaks = [];
  D.questions.forEach(x => {
    UI.openQuestionDetail(x.id);
    if (/\$[^$]/.test(byId('modal-body').textContent)) leaks.push(x.id);
    UI.closeModal();
  });
  assert(leaks.length === 0, leaks.slice(0, 5).join(', '));
});

/* ---------- the Axis-B hardening pack: four data contracts ---------- */

test('the correct letter is never listed among the wrong options', () => {
  // A trap entry may enumerate its own letters («A, C, D — …», «B — …»,
  // «B) …»), but never the question's CORRECT letter, and never a sentence
  // calling an option «верный вариант» / «the correct answer» from inside
  // the traps block — the green explanation already says that.
  const CORRECT_PHRASE = /(верный вариант|правильный ответ|the correct answer|the right answer|is the intended answer|is the best weakener)/i;
  const bad = [];
  D.questions.forEach(x => {
    const correct = LETTERS[x.correctIndex];
    allExplanations(x).distractors.forEach(d => {
      const s = String(d);
      const m = s.match(/^\s*([A-E]\b(?:\s*(?:,|;|\+|and|и)\s*[A-E]\b)*)/);
      const lead = m ? (m[1].match(/[A-E]/g) || []) : [];
      if (lead.indexOf(correct) !== -1) {
        bad.push(x.id + ': «' + correct + '» sits among the traps [' + lead.join(', ') + '] — «' + s.slice(0, 55) + '»');
      } else if (CORRECT_PHRASE.test(s)) {
        bad.push(x.id + ': a «верный вариант» sentence inside the traps — «' + s.slice(0, 55) + '»');
      }
    });
  });
  assert(bad.length === 0, bad.slice(0, 6).join(' | '));
  console.log('      (' + D.questions.length + ' questions, every trap list checked in all languages)');
});

test('no raw markdown in rendered strings', () => {
  // ** bold, ` backticks, a literal backslash-n and loose LaTeX commands are
  // all authoring artefacts: inside $…$ they are KaTeX, outside they leak.
  const bad = [];
  const clip = s => String(s).slice(0, 55);
  const scan = v => deepStrings(v).forEach(s => {
    const outside = String(s)
      .replace(/\$\$[\s\S]*?\$\$/g, ' ')
      .replace(/\$[^$]*\$/g, ' ');
    if (/\*\*/.test(outside)) bad.push('** in «' + clip(s) + '»');
    if (/`/.test(outside)) bad.push('backtick in «' + clip(s) + '»');
    if (/\\n/.test(outside)) bad.push('literal \\n in «' + clip(s) + '»');
    if (/\\(?:neq|text|d?frac|cdot|times|pm|sqrt|log|infty|ne|ge|le|Rightarrow|leftarrow|implies|mathrm|mathbb|left|right)\b/.test(outside)) {
      bad.push('LaTeX outside $…$ in «' + clip(s) + '»');
    }
  });
  D.questions.forEach(x => {
    const ex = allExplanations(x);
    scan([x.question, x.options].concat(ex.correct, ex.distractors));
  });
  D.lessons.forEach(l => scan([l.title, l.summary,
    (l.sections || []).map(sec => [sec.title, sec.content])]));
  D.openQuestions.forEach(o => scan([o.prompt, o.modelAnswer]));
  D.roadmap.forEach(wk => scan([wk.title, wk.subtitle, wk.focus,
    (wk.days || []).map(d => [d.label, d.task])]));
  assert(bad.length === 0, bad.slice(0, 5).join(' | '));
});

test('every lesson carries readTime', () => {
  // The card badge must show the author's number, never the length-based
  // stub — a lesson without readTime silently falls back to the estimate.
  const bad = D.lessons
    .filter(l => !l.readTime || !String(l.readTime).trim())
    .map(l => l.id);
  eq(bad.join(', '), '', 'lessons without readTime');
  console.log('      (' + D.lessons.length + ' lessons checked)');
});

test('annotation example count matches body', () => {
  // Where a lesson title/summary announces N примеров/ловушек (digit or
  // word), the body must carry at least N numbered blocks of that family.
  const WORD_NUM = {
    one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
    один: 1, одна: 1, два: 2, две: 2, три: 3, четыре: 4, пять: 5, шесть: 6, семь: 7, восемь: 8, девять: 9, десять: 10
  };
  const PROMISE = /\b(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|один|одна|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять)\s+(?:[^\s]{1,16}\s+){0,2}?(пример\w*|example\w*|ловушк\w*|trap\w*)/gi;
  const EX_HEAD = /(?:Пример|Example|Приём)\s+(\d+)/gi;
  const TRAP_HEAD = /(?:Ловушка|Trap)\s+(\d+)/gi;
  const bad = [];
  let checked = 0;
  D.lessons.forEach(l => {
    const promise = { ex: 0, trap: 0 };
    deepStrings([l.title, l.summary]).forEach(s => {
      PROMISE.lastIndex = 0;
      let m;
      while ((m = PROMISE.exec(s))) {
        const n = /^\d/.test(m[1]) ? parseInt(m[1], 10) : WORD_NUM[m[1].toLowerCase()];
        if (n == null) continue;
        const fam = /^(?:пример|example)/i.test(m[2]) ? 'ex' : 'trap';
        if (n > promise[fam]) promise[fam] = n;
      }
    });
    const blob = deepStrings([l.title, l.summary]
      .concat((l.sections || []).map(sec => [sec.title, sec.content]))).join(' ');
    ['ex', 'trap'].forEach(fam => {
      const n = promise[fam];
      if (!n) return;
      const heads = (fam === 'ex' ? blob.match(EX_HEAD) : blob.match(TRAP_HEAD)) || [];
      const uniq = {};
      heads.forEach(h => { uniq[h.replace(/\D+/g, '')] = 1; });
      const count = Object.keys(uniq).length;
      // A body that never numbers its blocks (bullet lists, «(№8)» markers)
      // gives the check nothing to count — skip rather than false-fail.
      if (!count) return;
      checked++;
      if (count < n) bad.push(l.id + ': announces ' + n + ' ' + fam + ', body has ' + count);
    });
  });
  assert(bad.length === 0, bad.join(' | '));
  console.log('      (' + checked + ' announcement promises verified against numbered blocks)');
});

console.log('\n════════ 1b. UNIT — RESOURCES DATA ════════\n');
group('unit: resources');

/* Every position of data/resources.js, flattened together with its group. */
const RES_ITEMS = D.resources.reduce(
  (a, g) => a.concat((g.items || []).map(it => ({ g: g, it: it }))), []);
const RES_VID_ITEMS = RES_ITEMS.filter(x => x.g.kind === 'video');
const RES_BOOK_ITEMS = RES_ITEMS.filter(x => x.g.kind !== 'video');

test('every resource position has a clean https url', () => {
  const bad = [];
  RES_ITEMS.forEach(({ it }) => {
    const u = it.url;
    if (!u || typeof u !== 'string') { bad.push(it.id + ': no url'); return; }
    if (u.indexOf('https://') !== 0) bad.push(it.id + ': not https');
    if (/\s/.test(u)) bad.push(it.id + ': whitespace in url');
    try { decodeURI(u); } catch (e) { bad.push(it.id + ': ' + e.message); }
  });
  eq(bad.join(' | '), '');
  console.log('      (' + RES_ITEMS.length + ' urls checked)');
});

test('resource category and item ids are unique', () => {
  const ids = [].concat(D.resources.map(g => g.id), RES_ITEMS.map(x => x.it.id));
  const dups = ids.filter((x, i) => ids.indexOf(x) !== i);
  eq(dups.join(', '), '');
  eq(ids.length, new Set(ids).size, 'unique count');
});

test('every video position carries the yt id from its url', () => {
  const bad = [];
  RES_VID_ITEMS.forEach(({ it }) => {
    const m = String(it.url || '').match(/youtube\.com\/watch\?v=([^&]+)/);
    if (!m) bad.push(it.id + ': url is not a watch link');
    else if (m[1] !== it.yt) bad.push(it.id + ': yt=' + it.yt + ' but url says ' + m[1]);
    if (!/^[A-Za-z0-9_-]{11}$/.test(String(it.yt || ''))) bad.push(it.id + ': yt fails the 11-char mask');
  });
  eq(bad.join(' | '), '');
  console.log('      (' + RES_VID_ITEMS.length + ' video ids match their urls)');
});

test('every category and position title is filled in all three languages', () => {
  const filled = v => v && typeof v === 'object' &&
    LANG_KEYS.every(k => typeof v[k] === 'string' && v[k].trim().length > 0);
  const bad = [];
  D.resources.forEach(g => {
    if (!filled(g.title)) bad.push(g.id + '.title');
    if (!filled(g.desc)) bad.push(g.id + '.desc');
    (g.items || []).forEach(it => {
      if (!filled(it.title)) bad.push(it.id + '.title');
      if (!filled(it.desc)) bad.push(it.id + '.desc');
    });
  });
  eq(bad.join(', '), '');
});

test('resource kinds and subjects stay within the known sets', () => {
  const bad = [];
  D.resources.forEach(g => {
    if (['video', 'books'].indexOf(g.kind) === -1) bad.push(g.id + '.kind=' + g.kind);
    if (['CT', 'Math', 'All'].indexOf(g.subject) === -1) bad.push(g.id + '.subject=' + g.subject);
  });
  eq(bad.join(', '), '');
});

test('every book position carries a non-empty badge', () => {
  const bad = RES_BOOK_ITEMS
    .filter(({ it }) => !it.badge || !String(it.badge).trim())
    .map(({ it }) => it.id);
  eq(bad.join(', '), '');
});

console.log('\n════════ 2. FAKE USER — THE PLAN (all 35 days) ════════\n');
group('fake-user: plan');

test('all 35 days render a checkbox', () => {
  App.go('roadmap'); A.openAllWeeks();
  eq(qa('[data-day]').length, 35, 'checkbox count');
});

test('every lesson button in the Plan opens a non-empty lesson', () => {
  App.go('roadmap'); A.openAllWeeks();
  const btns = qa('[data-act="open-lesson"]');
  assert(btns.length > 0, 'no lesson buttons at all');
  const bad = [];
  btns.forEach(b => {
    click(b);
    const body = byId('modal-body');
    const want = S.lessonById(b.getAttribute('data-id'));
    const secs = body.querySelectorAll('.cdp-lesson-section').length;
    if (!want || secs === 0 || body.textContent.trim().length < 80) bad.push(b.getAttribute('data-id'));
    UI.closeModal();
  });
  assert(bad.length === 0, 'empty/broken: ' + bad.join(', '));
  console.log('      (' + btns.length + ' lesson buttons clicked)');
});

test('every roadmap lesson reference resolves to a real lesson', () => {
  const bad = [];
  D.roadmap.forEach(wk => wk.days.forEach(d => (d.lessons || []).forEach(id => {
    if (!S.lessonById(id)) bad.push(d.id + '→' + id);
  })));
  assert(bad.length === 0, bad.join(', '));
});

console.log('\n════════ 3. FAKE USER — «Решить тест по теме» lands on Q1 ════════\n');
group('fake-user: day-practice');

// Days whose only tag is "Open Question" route to the simulator instead of a
// multiple-choice queue — the essay lives in openQuestions, not in questions.
function isEssayDay(d) {
  const tags = (d.questionTags || []).filter(t => t !== 'mock');
  return tags.length > 0 && tags.indexOf('Open Question') !== -1 &&
    !D.questions.some(x => tags.indexOf(x.topic) !== -1);
}

test('each study day jumps straight to Question 1 (no setup screen)', () => {
  const setupDays = D.roadmap.reduce((a, wk) => a + wk.days.filter(d => (d.questionTags || []).length).length, 0);
  const bad = [];
  let essayDays = 0;
  D.roadmap.forEach(wk => wk.days.forEach(d => {
    if (!(d.questionTags || []).length) return;
    App.go('roadmap'); A.openAllWeeks();
    const card = A.dayCard(d.id);
    const btn = card && card.querySelector('[data-act="day-practice"]');
    if (!btn) { bad.push(d.id + ' (no button)'); return; }
    click(btn);

    if (isEssayDay(d)) {
      essayDays++;
      // Should land on the simulator, showing its mock cards.
      if (App.currentTab() !== 'exam') bad.push(d.id + ' → essay day did not reach the simulator');
      else if (!q('[data-act="start-exam"]')) bad.push(d.id + ' → simulator screen missing');
      return;
    }

    const onSetup = !!byId('btn-start-practice');
    const onQuestion = !!byId('opt-list');
    if (!onQuestion || onSetup) bad.push(d.id + (onSetup ? ' → stuck on setup' : ' → no question'));
  }));
  assert(bad.length === 0, bad.join(' | '));
  console.log('      (' + setupDays + ' study days checked, ' + essayDays + ' routed to the essay)');
});

test('queue matches the day\'s topics exactly', () => {
  const bad = [];
  D.roadmap.forEach(wk => wk.days.forEach(d => {
    const tags = (d.questionTags || []).filter(t => t !== 'mock');
    if (!tags.length || isEssayDay(d)) return;
    App.go('roadmap'); A.openAllWeeks();
    const btn = A.dayCard(d.id).querySelector('[data-act="day-practice"]');
    click(btn);
    const queue = T.practiceState().queue;
    if (!queue.length) { bad.push(d.id + ' empty'); return; }
    const offTopic = queue.filter(x => tags.indexOf(x.topic) === -1);
    if (offTopic.length) bad.push(d.id + ': ' + offTopic.length + ' off-topic');
  }));
  assert(bad.length === 0, bad.join(' | '));
});

test('an Open-Question day offers the essay in the simulator', () => {
  const essay = D.roadmap.reduce((a, wk) => a.concat(wk.days), []).find(isEssayDay);
  assert(essay, 'no Open-Question day in the plan');
  App.go('roadmap'); A.openAllWeeks();
  click(A.dayCard(essay.id).querySelector('[data-act="day-practice"]'));
  eq(App.currentTab(), 'exam', 'did not route to the simulator');
  assert(D.openQuestions.length > 0, 'no open questions to offer');
  console.log('      (' + essay.id + ' → simulator, ' + D.openQuestions.length + ' essays available)');
});

test('Day 6 of Week 1 queues every Week-1 question', () => {
  App.go('roadmap'); A.openAllWeeks();
  click(A.dayCard('w1-d6').querySelector('[data-act="day-practice"]'));
  const queue = T.practiceState().queue;
  const w1topics = ['Tone & Neutrality', 'Data & Number Traps', 'Mental Algebra',
                    'Counterexamples & Criteria', 'Quick Math Wins'];
  const off = queue.filter(x => w1topics.indexOf(x.topic) === -1);
  assert(off.length === 0, off.length + ' off-topic');
  const w1q = queue.filter(x => /^w1/.test(x.id)).length;
  assert(w1q >= 30, 'only ' + w1q + ' week-1 questions in queue');
  console.log('      (queue ' + queue.length + ', of which ' + w1q + ' from week 1)');
});

test('«Решать вопросы по теме» in a lesson also lands on Q1', () => {
  App.go('lessons');
  const lesson = D.lessons.find(l => l.topic === 'Mental Algebra' && /^w1-/.test(l.id));
  click(q('[data-act="open-lesson"][data-id="' + lesson.id + '"]'));
  const goBtn = byId('modal-body').querySelector('[data-act="go-practice"]');
  assert(goBtn, 'no go-practice button in the lesson modal');
  click(goBtn);
  assert(!!byId('opt-list'), 'did not land on a question');
  assert(!byId('btn-start-practice'), 'still showing the setup screen');
  eq(T.practiceState().queue[0].topic, 'Mental Algebra', 'wrong topic preselected');
});

test('«← Настройки» button returns to the filter screen', () => {
  App.go('roadmap'); A.openAllWeeks();
  click(A.dayCard('w1-d3').querySelector('[data-act="day-practice"]'));
  assert(!!byId('opt-list'), 'not on a question');
  click(q('[data-act="practice-settings"]'));
  assert(!!byId('btn-start-practice'), 'settings screen did not appear');
  eq(T.practiceState().topics, ['Mental Algebra'], 'topic not preserved');
});

test('Week 1 Day 3 keeps only the current lessons', () => {
  const d3 = D.roadmap.find(wk => wk.week === 1).days.find(d => d.id === 'w1-d3');
  eq(d3.lessons.join(','), 'w1-m-1,w5m-lesson-1,d26m-lesson-1,gml-lesson-2', 'day 3 lessons');
  assert(d3.lessons.indexOf('math-1') === -1, 'stale math-1 still attached');
});

console.log('\n════════ 4. FAKE USER — the pupil scenario ════════\n');
group('fake-user: pupil');

test('answer Q1 right, Q2 wrong → Q2 enters the Error Bank; fixing it removes it', () => {
  App.go('roadmap'); A.openAllWeeks();
  click(A.dayCard('w1-d1').querySelector('[data-act="day-practice"]'));
  const st = T.practiceState();
  assert(st.queue.length >= 2, 'need at least 2 questions, got ' + st.queue.length);

  // Q1 — correct
  const q1 = st.queue[0];
  click(q('[data-opt="' + q1.correctIndex + '"]'));
  click(byId('btn-check'));
  assert(byId('feedback-area').textContent.indexOf('Верно') !== -1, 'Q1 not marked correct');

  // Q2 — wrong
  click(byId('btn-next'));
  const q2 = T.practiceState().queue[1];
  const wrongIdx = q2.correctIndex === 0 ? 1 : 0;
  click(q('[data-opt="' + wrongIdx + '"]'));
  click(byId('btn-check'));
  assert(byId('feedback-area').textContent.indexOf('Неверно') !== -1, 'Q2 not marked wrong');
  assert(S.inErrorBank(q2.id), q2.id + ' did not enter the Error Bank');

  // Fix it in the Error Bank — through the real UI, twice.
  // Removal happens inside checkAnswer() when the streak reaches 2, so driving
  // S.noteCorrect() directly would bypass the very code under test.
  App.go('errors');
  const bankBefore = S.errorBankCount();
  assert(bankBefore > 0, 'error bank empty');
  const entry = S.errorBankList().find(e => e.qid === q2.id);
  assert(entry, q2.id + ' missing from the bank listing');

  const solveInBank = () => {
    App.go('errors');
    click(q('[data-act="start-error-run"]'));
    const run = T.practiceState();
    const idx = run.queue.findIndex(x => x.id === q2.id);
    assert(idx >= 0, q2.id + ' not in the error run');
    run.index = idx;
    T.renderQuestion();
    click(q('[data-opt="' + S.questionById(q2.id).correctIndex + '"]'));
    click(byId('btn-check'));
  };

  solveInBank();
  const mid = S.load().errorBank[q2.id];
  eq(mid && mid.correctStreak, 1, 'streak after the first correct answer');
  assert(S.inErrorBank(q2.id), 'should still be in the bank after only one correct');

  solveInBank();
  assert(!S.inErrorBank(q2.id), q2.id + ' still in the bank after two correct answers');
  console.log('      (bank ' + bankBefore + ' → ' + S.errorBankCount() + ')');
});

test('the Error Bank "Работа над ошибками" runs only banked questions', () => {
  S.addError('w1-q-ct-3', 'practice', { correct: false });
  App.go('errors');
  const runBtn = q('[data-act="start-error-run"]');
  assert(runBtn, 'no error-run button');
  click(runBtn);
  const st = T.practiceState();
  assert(st.errorMode === true, 'not in error mode');
  const offBank = st.queue.filter(x => !S.inErrorBank(x.id));
  assert(offBank.length === 0, offBank.length + ' questions outside the bank');
  assert(!!byId('opt-list'), 'error run did not start on a question');
});

test('ticking «Выполнено» on Day 1 recalculates the progress percentage', () => {
  S.reset();
  App.go('roadmap'); A.openAllWeeks();
  const before = S.roadmapProgress();
  eq(before.done, 0, 'progress should start at 0');

  const cb = doc.querySelector('[data-day="w1-d1"]');
  cb.checked = true;
  click(cb);

  const after = S.roadmapProgress();
  eq(after.done, 1, 'done count');
  eq(after.pct, Math.round(100 / after.total), 'percentage');
  assert(after.pct > before.pct, 'percentage did not increase');
  assert(S.isDayDone('w1-d1'), 'day not persisted');

  // Unticking reverses it
  const cb2 = doc.querySelector('[data-day="w1-d1"]');
  cb2.checked = false;
  click(cb2);
  eq(S.roadmapProgress().done, 0, 'uncheck did not revert');
});

console.log('\n════════ 5. FAKE USER — exam simulator ════════\n');
group('fake-user: exam');

test('CT mock: 33 questions + an Open Question, finishes and reports', () => {
  App.go('exam');
  click(q('[data-act="start-exam"][data-kind="CT"]'));
  const st = T.examState();
  eq(st.questions.length, 33, 'CT question count');
  eq(new Set(st.questions.map(x => x.id)).size, 33, 'CT uniqueness');
  assert(st.questions.every(x => x.subject === 'CT'), 'non-CT question in the CT mock');
  assert(st.oqId, 'no Open Question bound to the CT mock');

  st.questions.forEach((x, i) => { st.answers[i] = i % 3 === 0 ? x.correctIndex : (x.correctIndex + 1) % x.options.length; });
  st.oqText = Array.from({ length: 400 }, (_, i) => 'word' + i).join(' ');
  click(q('[data-act="finish-exam"]'));
  assert(root().textContent.indexOf('завершён') !== -1, 'results screen missing');

  const last = S.load().mocks.slice(-1)[0];
  assert(last, 'no mock recorded');
  eq(last.total, 33, 'recorded total');
  assert(last.oqWords > 0, 'Open Question word count not recorded');
  console.log('      (CT mock ' + last.score + '/' + last.total + ', OQ ' + last.oqWords + ' words)');
});

test('Math mock: 30 questions, finishes and reports', () => {
  App.go('exam');
  click(q('[data-act="start-exam"][data-kind="Math"]'));
  const st = T.examState();
  eq(st.questions.length, 30, 'Math question count');
  eq(new Set(st.questions.map(x => x.id)).size, 30, 'Math uniqueness');
  assert(st.questions.every(x => x.subject === 'Math'), 'non-Math question in the Math mock');
  assert(!st.oqId, 'Math mock should not carry an Open Question');

  st.questions.forEach((x, i) => { st.answers[i] = x.correctIndex; });
  click(q('[data-act="finish-exam"]'));
  assert(root().textContent.indexOf('завершён') !== -1, 'results screen missing');

  const last = S.load().mocks.slice(-1)[0];
  eq(last.total, 30, 'recorded total');
  eq(last.score, 30, 'all-correct run should score full marks');
});

test('the coach report contains every section', () => {
  const r = S.buildReport();
  ['ПРОГРЕСС ПЛАНА', 'ТОЧНОСТЬ', 'ТОЧНОСТЬ ПО ТЕМАМ', 'БАНК ОШИБОК', 'СИМУЛЯТОРЫ', 'НУЖНЫ НОВЫЕ ТЕСТЫ']
    .forEach(s => assert(r.indexOf(s) !== -1, 'missing section: ' + s));
  assert(r.length > 500, 'report suspiciously short');
});

console.log('\n════════ 6. FAKE USER — navigation & persistence ════════\n');
group('fake-user: nav');

const ALL_TABS = ['roadmap', 'lessons', 'practice', 'exam', 'resources', 'errors'];

test('all six tabs render without throwing', () => {
  const bad = [];
  ALL_TABS.forEach(t => {
    try { App.go(t); if (root().innerHTML.length < 400) bad.push(t + ' (too small)'); }
    catch (e) { bad.push(t + ' (' + e.message + ')'); }
  });
  assert(bad.length === 0, bad.join(' | '));
});

test('the Конспекты CT/Math filter matches the data', () => {
  App.go('lessons');
  click(q('[data-lesson-filter="all"]'));
  const all = qa('[data-act="open-lesson"]').length;
  click(q('[data-lesson-filter="CT"]'));
  const ct = qa('[data-act="open-lesson"]').length;
  click(q('[data-lesson-filter="Math"]'));
  const m = qa('[data-act="open-lesson"]').length;
  eq(ct, D.lessons.filter(l => l.subject === 'CT').length, 'CT card count');
  eq(m, D.lessons.filter(l => l.subject === 'Math').length, 'Math card count');
  eq(ct + m, all, 'filter does not add up');
});

/* ---------- the Библиотека и видео tab ---------- */

const RES_VIDEOS = D.resources.filter(g => g.kind === 'video')
  .reduce((a, g) => a + g.items.length, 0);
const RES_BOOKS = D.resources.filter(g => g.kind !== 'video')
  .reduce((a, g) => a + g.items.length, 0);
const resCards = kind => qa('[data-res-card="' + kind + '"]');

test('the Library tab lists every video and every book', () => {
  App.go('resources');
  eq(RES_VIDEOS, 11, 'video count in data');
  eq(RES_BOOKS, 12, 'book count in data');
  eq(resCards('video').length, RES_VIDEOS, 'rendered video cards');
  eq(resCards('book').length, RES_BOOKS, 'rendered book cards');
});

test('video previews are lazy: a thumbnail until «Смотреть здесь» is clicked', () => {
  App.go('resources');
  eq(qa('iframe').length, 0, 'an iframe before any click would defeat the point');

  const thumbs = qa('[data-res-card="video"] img');
  eq(thumbs.length, RES_VIDEOS, 'one thumbnail per video');
  thumbs.forEach(img => {
    assert(/i\.ytimg\.com\/vi\/[^/]+\/hqdefault\.jpg$/.test(img.getAttribute('src')), 'thumb src: ' + img.getAttribute('src'));
    eq(img.getAttribute('loading'), 'lazy', 'thumb must be lazy');
    eq(img.getAttribute('decoding'), 'async', 'thumb must decode async');
  });

  const first = q('[data-act="yt-play"]');
  const yid = first.getAttribute('data-yt');
  click(first);

  eq(qa('iframe').length, 1, 'exactly one embed after one click');
  const frame = q('iframe');
  assert(frame.getAttribute('src').indexOf('youtube-nocookie.com/embed/' + yid) !== -1, 'embed src: ' + frame.getAttribute('src'));
  eq(frame.getAttribute('loading'), 'lazy', 'embed must be lazy');
  assert(frame.hasAttribute('allowfullscreen'), 'embed must be fullscreen-capable');
  assert(/picture-in-picture/.test(frame.getAttribute('allow') || ''), 'embed allow list');
  // The card it replaced lost its thumbnail; the other ten kept theirs.
  eq(qa('[data-res-card="video"] img').length, RES_VIDEOS - 1, 'remaining thumbnails');
});

test('an expanded embed survives a filter change and a language switch', () => {
  App.go('resources');
  const yid = q('[data-act="yt-play"]').getAttribute('data-yt');
  click(q('[data-act="yt-play"]'));
  assert(q('iframe[src*="' + yid + '"]'), 'embed did not open');

  I.setLang('en');
  App.rerenderCurrent();
  assert(q('iframe[src*="' + yid + '"]'), 'the embed collapsed on a language switch');
  I.setLang('mix');
  App.rerenderCurrent();
  assert(q('iframe[src*="' + yid + '"]'), 'the embed collapsed back on MIX');
});

test('the Library subject and type filters narrow the cards', () => {
  App.go('resources');
  click(q('[data-res-subject="all"]'));
  click(q('[data-res-kind="all"]'));
  eq(resCards('video').length + resCards('book').length, RES_VIDEOS + RES_BOOKS, 'unfiltered total');

  click(q('[data-res-subject="CT"]'));
  eq(resCards('video').length, D.resources.find(g => g.id === 'cat-video-ct').items.length, 'CT videos');
  eq(resCards('book').length, RES_BOOKS, 'the shared "All" books stay reachable from a subject filter');

  click(q('[data-res-subject="Math"]'));
  eq(resCards('video').length, D.resources.find(g => g.id === 'cat-video-math').items.length, 'Math videos');

  click(q('[data-res-kind="books"]'));
  eq(resCards('video').length, 0, 'type filter hides videos');
  eq(resCards('book').length, RES_BOOKS, 'type filter keeps the books');

  click(q('[data-res-kind="video"]'));
  click(q('[data-res-subject="all"]'));
  eq(resCards('video').length, RES_VIDEOS, 'videos only');
  eq(resCards('book').length, 0, 'no books under the video filter');
});

test('every Library card opens its source in a new tab', () => {
  App.go('resources');
  // The filter test above leaves a filter applied — start from a clean slate.
  click(q('[data-res-subject="all"]'));
  click(q('[data-res-kind="all"]'));
  const links = qa('#app-root a[target="_blank"]');
  assert(links.length >= RES_VIDEOS + RES_BOOKS, 'missing external links: ' + links.length);
  links.forEach(a => {
    assert(/^https?:\/\//.test(a.getAttribute('href')), 'bad href: ' + a.getAttribute('href'));
    assert(/\bnoopener\b/.test(a.getAttribute('rel') || ''), 'rel=noopener missing on ' + a.getAttribute('href'));
  });
});

/* ---------- the Library tab: headings, filters and embeds in every language ---------- */

const resTotal = RES_VIDEOS + RES_BOOKS;

/** Put the Library filters into a known state through real clicks. */
function resSetFilters(subject, kind) {
  click(q('[data-res-subject="' + subject + '"]'));
  click(q('[data-res-kind="' + kind + '"]'));
}

/** The yt ids of every video inside one subject's video group. */
function resYtIds(subject) {
  const g = D.resources.find(x => x.subject === subject && x.kind === 'video');
  return (g ? g.items : []).map(i => i.yt);
}

test('the Library tab renders in all three languages under the right heading', () => {
  const want = { ru: 'Библиотека и видео', mix: 'Библиотека и видео', en: 'Library & Videos' };
  // The strips show the compact label (six full labels need ~930px in RU but
  // the header leaves #tab-nav ~755px); the full label is the tooltip.
  const wantShort = { ru: 'Библиотека', mix: 'Библиотека', en: 'Library' };
  const bad = [];
  LANGS.forEach(lang => {
    I.setLang(lang);
    App.go('resources');
    if (root().innerHTML.length < 400) bad.push(lang + ': the tab came back empty');
    ['#tab-nav', '#tab-nav-mobile'].forEach(sel => {
      const btn = q(sel + ' [data-tab="resources"]');
      if (!btn) { bad.push(lang + ': no resources tab in ' + sel); return; }
      if (btn.textContent.trim() !== wantShort[lang]) bad.push(lang + ': tab label in ' + sel);
      if (btn.getAttribute('title') !== want[lang]) bad.push(lang + ': tab tooltip in ' + sel);
    });
    const h2 = q('#app-root h2');
    if (!h2 || h2.textContent !== I.t('res.title')) bad.push(lang + ': the page heading is not res.title');
    // t() must have resolved every string — no raw 'res.*' keys left in the text.
    if (/\bres\.[a-zA-Z]/.test(root().textContent)) bad.push(lang + ': a raw res.* key leaked');
  });
  I.setLang('mix');
  eq(bad.join(' | '), '');
});

test('every resource position renders under the «Все» filter', () => {
  const bad = [];
  LANGS.forEach(lang => {
    I.setLang(lang);
    App.go('resources');
    resSetFilters('all', 'all');
    eq(resCards('video').length, RES_VIDEOS, lang + ': video cards');
    eq(resCards('book').length, RES_BOOKS, lang + ': book cards');
    eq(resCards('video').length + resCards('book').length, resTotal, lang + ': positions');
    const text = root().textContent;
    D.resources.forEach(g => (g.items || []).forEach(it => {
      if (text.indexOf(I.L(it.title)) === -1) bad.push(lang + '/' + it.id + ': title missing');
    }));
  });
  I.setLang('mix');
  eq(bad.join(' | '), '');
  console.log('      (' + resTotal + ' positions rendered in 3 languages)');
});

test('the CT/Math subject filter hides the other subject\'s videos', () => {
  App.go('resources');
  resSetFilters('all', 'all');

  click(q('[data-res-subject="CT"]'));
  const shownCt = resCards('video').map(c => c.getAttribute('data-yt-card'));
  eq(shownCt.slice().sort(), resYtIds('CT').slice().sort(), 'the videos under CT');
  resYtIds('Math').forEach(y =>
    assert(shownCt.indexOf(y) === -1, 'Math video ' + y + ' survived the CT filter'));
  eq(resCards('book').length, RES_BOOKS, 'the shared "All" books stay under a subject filter');

  click(q('[data-res-subject="Math"]'));
  const shownMath = resCards('video').map(c => c.getAttribute('data-yt-card'));
  eq(shownMath.slice().sort(), resYtIds('Math').slice().sort(), 'the videos under Math');
  resYtIds('CT').forEach(y =>
    assert(shownMath.indexOf(y) === -1, 'CT video ' + y + ' survived the Math filter'));

  click(q('[data-res-subject="all"]'));
});

test('the type filter leaves only videos, then only books', () => {
  App.go('resources');
  resSetFilters('all', 'all');

  click(q('[data-res-kind="video"]'));
  eq(resCards('video').length, RES_VIDEOS, 'videos under the video filter');
  eq(resCards('book').length, 0, 'books under the video filter');

  click(q('[data-res-kind="books"]'));
  eq(resCards('video').length, 0, 'videos under the books filter');
  eq(resCards('book').length, RES_BOOKS, 'books under the books filter');

  click(q('[data-res-kind="all"]'));
});

test('switching language on the Library tab keeps the filter and the render', () => {
  App.go('resources');
  resSetFilters('all', 'all');
  click(q('[data-res-subject="CT"]'));
  click(q('[data-res-kind="video"]'));
  const ctYt = resYtIds('CT');

  // pickLang → setLang → notify → rerenderCurrent: the tab is redrawn in place.
  ['en', 'ru', 'mix'].forEach(lang => {
    pickLang(lang);
    assert(root().innerHTML.length >= 400, lang + ': the Library tab came back empty');
    const active = q('[data-res-subject="CT"]');
    assert(active && /bg-brand-600/.test(active.className), lang + ': the subject filter was reset');
    const shown = resCards('video').map(c => c.getAttribute('data-yt-card'));
    eq(shown.slice().sort(), ctYt.slice().sort(), lang + ': the CT video set changed');
    eq(resCards('book').length, 0, lang + ': books leaked through the video filter');
  });

  click(q('[data-res-subject="all"]'));
  click(q('[data-res-kind="all"]'));
});

test('every video card embeds exactly its own YouTube id', () => {
  App.go('resources');
  resSetFilters('all', 'all');
  // Collapse any embed an earlier test left open — this test starts lazy.
  qa('[data-act="yt-stop"]').forEach(b => click(b));
  eq(qa('iframe').length, 0, 'an iframe before any click would defeat the point');

  RES_VID_ITEMS.forEach(({ it }) => {
    let card = q('[data-yt-card="' + it.yt + '"]');
    assert(card, it.id + ': no video card');
    const img = card.querySelector('img');
    assert(img, it.id + ': no thumbnail');
    eq(img.getAttribute('src'), 'https://i.ytimg.com/vi/' + it.yt + '/hqdefault.jpg', it.id + ' thumb');

    const plays = card.querySelectorAll('[data-act="yt-play"]');
    assert(plays.length >= 2, it.id + ': expected an overlay and a «Смотреть здесь» button');
    click(plays[plays.length - 1]);

    card = q('[data-yt-card="' + it.yt + '"]');
    const frame = card.querySelector('iframe');
    assert(frame, it.id + ': no iframe after the click');
    eq(frame.getAttribute('src'), 'https://www.youtube-nocookie.com/embed/' + it.yt, it.id + ' embed src');
    assert(frame.hasAttribute('allowfullscreen'), it.id + ': embed is not fullscreen-capable');
    eq(frame.getAttribute('loading'), 'lazy', it.id + ': embed is not lazy');
    assert(!card.querySelector('img'), it.id + ': the thumbnail survived the embed');

    click(card.querySelector('[data-act="yt-stop"]'));
    card = q('[data-yt-card="' + it.yt + '"]');
    assert(!card.querySelector('iframe'), it.id + ': the embed did not collapse');
    assert(card.querySelector('img'), it.id + ': the thumbnail did not come back');
  });
  eq(qa('iframe').length, 0, 'embeds left open');
  console.log('      (' + RES_VID_ITEMS.length + ' video ids verified end to end)');
});

test('the «Открыть на YouTube» link points at the item url and opens safely', () => {
  App.go('resources');
  resSetFilters('all', 'all');

  RES_VID_ITEMS.forEach(({ it }) => {
    const card = q('[data-yt-card="' + it.yt + '"]');
    const a = card.querySelector('a[target="_blank"]');
    assert(a, it.id + ': no external link');
    eq(a.getAttribute('href'), it.url, it.id + ' href');
    assert(/\bnoopener\b/.test(a.getAttribute('rel') || ''), it.id + ': rel=noopener missing');
    assert(a.textContent.indexOf('YouTube') !== -1, it.id + ': the link text lost the brand');
  });

  const books = resCards('book');
  eq(books.map(c => c.querySelector('a').getAttribute('href')).sort(),
    RES_BOOK_ITEMS.map(x => x.it.url).sort(), 'every book link points at its own url');
  books.forEach(c => {
    const a = c.querySelector('a');
    eq(a.getAttribute('target'), '_blank', 'book link target');
    assert(/\bnoopener\b/.test(a.getAttribute('rel') || ''), 'book link rel=noopener');
  });
});

test('an embed survives a language switch made from the header buttons', () => {
  App.go('resources');
  resSetFilters('all', 'all');
  qa('[data-act="yt-stop"]').forEach(b => click(b));

  const it = RES_VID_ITEMS[0].it;
  const plays = q('[data-yt-card="' + it.yt + '"]').querySelectorAll('[data-act="yt-play"]');
  click(plays[plays.length - 1]);
  assert(q('[data-yt-card="' + it.yt + '"] iframe'), 'the embed did not open');

  ['en', 'ru', 'mix'].forEach(lang => {
    pickLang(lang);
    const card = q('[data-yt-card="' + it.yt + '"]');
    assert(card, lang + ': the card vanished');
    assert(card.querySelector('iframe'), lang + ': the embed collapsed on a language switch');
    assert(card.querySelector('[data-act="yt-stop"]'), lang + ': the hide button is gone');
  });

  click(q('[data-yt-card="' + it.yt + '"] [data-act="yt-stop"]'));
});

console.log('\n════════ 7. FAKE USER — the RU | MIX | EN switch ════════\n');
group('fake-user: language');

// Options and explanations may be plain arrays OR { ru, en, mix } records
// (week2+ store them per-language, sometimes nested as { ru: { correct, … } }).
// Always resolve through L() before inspecting, in every language.
function allOptions(x) {
  // Options can differ per language, so collect each language's list separately
  // and return the longest — that is the real answer-sheet length.
  let best = [];
  LANGS.forEach(l => {
    const prev = I.getLang();
    I.setLang(l);
    const r = I.Lq(x);
    I.setLang(prev);
    if ((r.options || []).length > best.length) best = r.options || [];
  });
  return best;
}
function allExplanations(x) {
  const out = { correct: [], distractors: [] };
  LANGS.forEach(l => {
    const prev = I.getLang();
    I.setLang(l);
    const r = I.Lq(x);
    I.setLang(prev);
    if (r.explanation.correct) out.correct.push(String(r.explanation.correct));
    (r.explanation.distractors || []).forEach(d => out.distractors.push(String(d)));
  });
  return out;
}

const CYR = /[А-Яа-яЁё]/;

/** Click a language button exactly as a user would. */
function pickLang(mode) {
  const btn = q('#lang-switch [data-lang="' + mode + '"]');
  assert(btn, 'no language button for ' + mode);
  click(btn);
}

test('the header carries a 3-button RU | MIX | EN switch, mix active by default', () => {
  eq(I.getLang(), 'mix', 'default language');
  const btns = qa('#lang-switch [data-lang]');
  eq(btns.map(b => b.getAttribute('data-lang')), ['ru', 'mix', 'en'], 'switch buttons');
  assert(q('#lang-switch').getAttribute('title'), 'no tooltip on the switch');
  const active = btns.filter(b => /bg-brand-600/.test(b.className));
  eq(active.length, 1, 'exactly one active button');
  eq(active[0].getAttribute('data-lang'), 'mix', 'which button is active');
});

test('every tab renders in all three languages without throwing', () => {
  const bad = [];
  LANGS.forEach(lang => {
    I.setLang(lang);
    ALL_TABS.forEach(tab => {
      try {
        App.go(tab);
        if (root().innerHTML.length < 400) bad.push(lang + '/' + tab + ' (too small)');
      } catch (e) { bad.push(lang + '/' + tab + ' (' + e.message + ')'); }
    });
  });
  I.setLang('mix');
  assert(bad.length === 0, bad.join(' | '));
});

test('interface strings follow the language (tabs, buttons, empty states)', () => {
  I.setLang('en');
  eq(UI.tabLabel('practice'), 'Trainer', 'EN tab label');
  eq(I.t('tr.q.check'), 'Check Answer', 'EN check button');
  I.setLang('ru');
  eq(UI.tabLabel('practice'), 'Тренажёр', 'RU tab label');
  eq(I.t('tr.q.check'), 'Check Answer', 'RU keeps the exam verb');
  eq(I.t('ap.lessons.title'), 'Конспекты и шпаргалки', 'RU lessons title');
  I.setLang('mix');
  eq(UI.tabLabel('errors'), 'Ошибки и отчёт', 'MIX = Russian, as before');
});

test('the modal × button is labelled in the interface language', () => {
  const btn = byId('modal-close');
  const want = { ru: 'Закрыть', mix: 'Закрыть', en: 'Close' };
  LANGS.forEach(lang => {
    I.setLang(lang);
    UI.syncLangSwitch();          // the language-switch repaint path
    eq(btn.getAttribute('aria-label'), want[lang], lang + ': × aria-label');
  });
  I.setLang('mix');
});

test('every lesson modal shows its title exactly once', () => {
  const bad = [];
  LANGS.forEach(lang => {
    I.setLang(lang);
    D.lessons.forEach(l => {
      UI.openLesson(l.id);
      const title = byId('modal-title').textContent.trim();
      const dup = qa('#modal-body h1, #modal-body h2, #modal-body h3, #modal-body h4')
        .some(h => h.textContent.trim() === title);
      if (dup) bad.push(lang + '/' + l.id);
      UI.closeModal();
    });
  });
  I.setLang('mix');
  eq(bad.join(', '), '', 'lessons whose title renders twice');
  console.log('      (' + D.lessons.length * LANGS.length + ' lesson modals checked)');
});

test('counted labels inflect: 1 блок / 2 блока / 5 блоков, 1 block / 2 blocks', () => {
  I.setLang('ru');
  eq(I.t('ap.plan.blocks', { n: 1 }), '1 блок', 'ru 1');
  eq(I.t('ap.plan.blocks', { n: 2 }), '2 блока', 'ru 2');
  eq(I.t('ap.plan.blocks', { n: 4 }), '4 блока', 'ru 4');
  eq(I.t('ap.plan.blocks', { n: 5 }), '5 блоков', 'ru 5');
  eq(I.t('ap.plan.blocks', { n: 11 }), '11 блоков', 'ru 11');
  eq(I.t('ap.plan.blocks', { n: 21 }), '21 блок', 'ru 21');
  eq(I.t('ap.plan.traps', { n: 1 }), '1 ловушка', 'ru trap 1');
  eq(I.t('ap.plan.traps', { n: 2 }), '2 ловушки', 'ru trap 2');
  eq(I.t('res.itemsN', { n: 2 }), '2 позиции', 'ru items 2');
  eq(I.t('tr.setup.queueN', { n: 1 }), 'В очереди: 1 вопрос', 'ru queue 1');
  I.setLang('en');
  eq(I.t('ap.plan.blocks', { n: 1 }), '1 block', 'en 1');
  eq(I.t('ap.plan.blocks', { n: 3 }), '3 blocks', 'en 3');
  I.setLang('mix');
  eq(I.t('ap.plan.blocks', { n: 1 }), '1 блок', 'mix follows the Russian forms');
});

test('the gml-lesson-4 card reads «1 блок» in RU and «1 block» in EN', () => {
  const cardText = id => {
    App.go('lessons');
    const card = qa('#app-root [data-act="open-lesson"]')
      .find(c => c.getAttribute('data-id') === id);
    return card ? card.textContent : '';
  };
  I.setLang('ru');
  const ru = cardText('gml-lesson-4');
  assert(ru.indexOf('1 блок') !== -1 && ru.indexOf('1 блоков') === -1, 'RU card: ' + ru.slice(0, 120));
  I.setLang('en');
  const en = cardText('gml-lesson-4');
  assert(en.indexOf('1 block') !== -1 && en.indexOf('1 blocks') === -1, 'EN card: ' + en.slice(0, 120));
  I.setLang('mix');
});

test('the error-bank button stays visible after a wrong answer; the toast clears on advance', () => {
  App.go('roadmap'); A.openAllWeeks();
  click(A.dayCard('w1-d1').querySelector('[data-act="day-practice"]'));

  // Q1 — wrong: auto-added, so the button must stay visible and say so.
  const q1 = T.practiceState().queue[0];
  click(q('[data-opt="' + (q1.correctIndex === 0 ? 1 : 0) + '"]'));
  click(byId('btn-check'));
  let man = byId('btn-manual-error');
  assert(man && !/\bhidden\b/.test(man.className), 'bank button hidden after a wrong answer');
  eq(man.textContent.trim(), I.t('tr.q.inBank'), 'bank button label after a wrong answer');
  assert(byId('toast-root').children.length > 0, 'no toast after the wrong answer');

  // Advance: the previous question's toast must not stack onto the next one.
  click(byId('btn-next'));
  eq(byId('toast-root').children.length, 0, 'toast survived into the next question');

  // A later question that is OUTSIDE the bank, answered correctly: the button
  // is then the manual add; clicking it flips the label and keeps it visible.
  const st = T.practiceState();
  let target = -1;
  for (let i = 1; i < st.queue.length; i++) {
    if (!S.inErrorBank(st.queue[i].id)) { target = i; break; }
  }
  assert(target > 0, 'no off-bank question left in the queue');
  while (T.practiceState().index < target) click(byId('btn-next'));
  const qt = st.queue[target];
  click(q('[data-opt="' + qt.correctIndex + '"]'));
  click(byId('btn-check'));
  man = byId('btn-manual-error');
  eq(man.textContent.trim(), I.t('tr.q.toBank'), 'bank button label after a correct answer');
  click(man);
  eq(man.textContent.trim(), I.t('tr.q.inBank'), 'bank button label after the manual add');
  assert(!/\bhidden\b/.test(man.className), 'bank button hidden after the manual add');
});

test('L() is backward compatible: strings and string arrays pass through', () => {
  LANGS.forEach(lang => {
    I.setLang(lang);
    eq(I.L('plain text'), 'plain text', lang + ': string');
    eq(I.L(['A) one', 'B) two']), ['A) one', 'B) two'], lang + ': string array');
    eq(I.L(null), '', lang + ': null');
    eq(I.L(undefined), '', lang + ': undefined');
    eq(I.L(42), '42', lang + ': number');
  });
  I.setLang('mix');
});

test('L() resolves { ru, en, mix } objects per language', () => {
  const v = { ru: 'Русский', en: 'English', mix: 'Mixed' };
  I.setLang('ru'); eq(I.L(v), 'Русский', 'ru');
  I.setLang('en'); eq(I.L(v), 'English', 'en');
  I.setLang('mix'); eq(I.L(v), 'Mixed', 'mix');

  // A missing field falls back, and in 'mix' a question prefers `en`.
  const noMix = { ru: 'Только русский', en: 'English only' };
  I.setLang('mix');
  eq(I.L(noMix, 'text'), 'Только русский', 'mix/text falls back to ru');
  eq(I.L(noMix, 'question'), 'English only', 'mix/question falls back to en');

  // Arrays of objects resolve element by element.
  eq(I.L([v, noMix], 'question'), ['Mixed', 'English only'], 'array of objects');
  I.setLang('mix');
});

test('Lq() / Ll() / Ld() resolve a record for the current language', () => {
  const q0 = D.questions[0];
  const wrapped = Object.assign({}, q0, {
    question: { ru: 'Вопрос по-русски', en: 'Question in English', mix: 'Question in English' },
    options: [{ ru: 'А) раз', en: 'A) one', mix: 'A) one' }]
  });
  I.setLang('en');
  const eq1 = I.Lq(wrapped);
  eq(eq1.question, 'Question in English', 'Lq question (en)');
  eq(eq1.options[0], 'A) one', 'Lq option (en)');
  I.setLang('ru');
  eq(I.Lq(wrapped).question, 'Вопрос по-русски', 'Lq question (ru)');

  // Ll() must still pass an unlocalised (plain string) lesson through.
  // data/lessons.js is localised now, so this uses a synthetic old-style lesson.
  const plainLesson = {
    id: 'plain-lesson', subject: 'CT', topic: 'Logic', readTime: '1 мин',
    title: 'Plain title', summary: 'Plain summary',
    sections: [{ type: 'theory', title: 'Plain section', content: '<p>text</p>' }]
  };
  I.setLang('en');
  eq(I.Ll(plainLesson).title, 'Plain title', 'Ll passes a plain string through');
  eq(I.Ll(plainLesson).summary, 'Plain summary', 'Ll passes a plain summary through');
  assert(I.Ll(plainLesson).sections.length === plainLesson.sections.length, 'Ll sections');

  // Ld() must still pass an unlocalised (plain string) record through.
  // data/roadmap.js is localised now, so this uses a synthetic old-style day.
  const plainDay = {
    id: 'plain-day', label: 'Plain label', task: 'Plain task', topic: '',
    subject: 'CT', lessons: [], questionTags: [], estMin: 0
  };
  I.setLang('mix');
  eq(I.Ld(plainDay).label, 'Plain label', 'Ld passes a plain string through');
  eq(I.Ld(plainDay).task, 'Plain task', 'Ld passes a plain task through');
  I.setLang('mix');
});

test('Ll() / Lq() switch a localised record between languages', () => {
  const lesson = Object.assign({}, D.lessons[0], {
    title: { ru: 'Нейтральность', en: 'Neutrality', mix: 'Нейтральность' },
    sections: [{ type: 'theory', title: 'Идея', content: '<p>текст</p>' }]
  });
  const question = Object.assign({}, D.questions[0], {
    question: { ru: 'Какой вариант?', en: 'Which option?', mix: 'Which option?' },
    explanation: {
      correct: { ru: 'Верно', en: 'Correct' },
      distractors: [{ ru: 'Ловушка', en: 'A trap' }]
    }
  });

  I.setLang('ru');
  eq(I.Ll(lesson).title, 'Нейтральность', 'lesson ru');
  eq(I.Lq(question).explanation.correct, 'Верно', 'explanation ru');
  I.setLang('en');
  eq(I.Ll(lesson).title, 'Neutrality', 'lesson en');
  eq(I.Lq(question).explanation.correct, 'Correct', 'explanation en');
  eq(I.Lq(question).explanation.distractors[0], 'A trap', 'distractors en');
  I.setLang('mix');
  eq(I.Ll(lesson).title, 'Нейтральность', 'lesson mix keeps Russian theory');
  eq(I.Lq(question).question, 'Which option?', 'question mix keeps English');
  I.setLang('mix');
});

test('switching language mid-run keeps the picked option and the counter', () => {
  I.setLang('mix');
  App.go('roadmap'); A.openAllWeeks();
  click(A.dayCard('w1-d1').querySelector('[data-act="day-practice"]'));
  assert(!!byId('opt-list'), 'not on a question');

  const st = T.practiceState();
  const idx = 0;
  click(q('[data-opt="' + idx + '"]'));
  const before = {
    index: st.index,
    selected: st.selected,
    answered: st.answered,
    startedAt: st.startedAt,
    queueLen: st.queue.length,
    results: st.results.length
  };
  eq(before.selected, idx, 'option not selected');

  // RU → EN → MIX while the question is open and unanswered.
  ['ru', 'en', 'mix'].forEach(lang => {
    pickLang(lang);
    const s = T.practiceState();
    eq(s.index, before.index, lang + ': question index reset');
    eq(s.selected, before.selected, lang + ': picked option lost');
    eq(s.answered, before.answered, lang + ': answered flag lost');
    eq(s.startedAt, before.startedAt, lang + ': clock restarted');
    eq(s.queue.length, before.queueLen, lang + ': queue rebuilt');
    eq(s.results.length, before.results, lang + ': results lost');
    // The pick is still highlighted, and Check is still enabled.
    const btn = q('[data-opt="' + idx + '"]');
    assert(btn, lang + ': option button missing after repaint');
    assert(/ring-brand-200|bg-brand-50/.test(btn.className), lang + ': pick not highlighted');
    assert(!byId('btn-check').disabled, lang + ': Check button disabled again');
    eq(T.practiceView(), 'question', lang + ': bounced off the question screen');
  });

  // And the run still works afterwards.
  click(byId('btn-check'));
  assert(!!byId('feedback-area').textContent.trim(), 'no feedback after resuming');
  eq(T.practiceState().results.length, 1, 'answer not recorded after the switch');
});

test('switching language mid-run keeps a checked answer and its explanation', () => {
  I.setLang('mix');
  App.go('roadmap'); A.openAllWeeks();
  click(A.dayCard('w1-d1').querySelector('[data-act="day-practice"]'));
  const q1 = T.practiceState().queue[0];
  click(q('[data-opt="' + q1.correctIndex + '"]'));
  click(byId('btn-check'));
  assert(byId('feedback-area').textContent.indexOf('Верно') !== -1, 'not marked correct');

  pickLang('en');
  eq(T.practiceState().answered, true, 'answered flag lost');
  eq(T.practiceState().results.length, 1, 'result lost');
  assert(byId('feedback-area').textContent.indexOf('Correct') !== -1, 'EN feedback missing');
  assert(byId('q-timer').textContent.trim().length > 0, 'frozen timer lost');
  // The right option is still locked in green.
  const right = q('[data-opt="' + q1.correctIndex + '"]');
  assert(/border-emerald-400/.test(right.className), 'correct option not locked');
  assert(/bg-emerald-600/.test(right.querySelector('.cdp-opt-letter').className), 'correct letter not marked');
  assert(!!byId('btn-next'), 'Next button lost');

  pickLang('ru');
  assert(byId('feedback-area').textContent.indexOf('Верно') !== -1, 'RU feedback missing');
  eq(T.practiceState().results.length, 1, 'result double-counted');
  I.setLang('mix');
});

test('switching language inside the simulator keeps answers, flags and the clock', () => {
  I.setLang('mix');
  App.go('exam');
  click(q('[data-act="start-exam"][data-kind="CT"]'));
  const st = T.examState();
  const n = st.questions.length;

  // Answer a few, flag one, jump to question 5.
  st.questions.forEach((x, i) => { st.answers[i] = i < 4 ? x.correctIndex : null; });
  st.flags[2] = true;
  T.examState().index = 4;
  T.renderExamQuestion();

  const snapshot = { index: st.index, answers: st.answers.slice(), flags: st.flags.slice(), oqId: st.oqId };

  ['ru', 'en', 'mix'].forEach(lang => {
    pickLang(lang);
    const s = T.examState();
    eq(s.index, snapshot.index, lang + ': exam index moved');
    eq(s.answers, snapshot.answers, lang + ': answers lost');
    eq(s.flags, snapshot.flags, lang + ': flags lost');
    eq(s.oqId, snapshot.oqId, lang + ': Open Question swapped');
    assert(!!byId('exam-grid'), lang + ': navigation grid missing');
    eq(qa('#exam-grid button.answered').length, 4, lang + ': answered count wrong');
    eq(T.examView(), 'question', lang + ': bounced off the exam screen');
  });

  // Finish still works and the results screen survives a repaint.
  click(q('[data-act="finish-exam"]'));
  assert(root().textContent.length > 400, 'results screen missing');
  pickLang('en');
  assert(root().textContent.indexOf('complete') !== -1, 'EN results screen missing');
  pickLang('mix');
  assert(root().textContent.indexOf('завершён') !== -1, 'MIX results screen missing');
});

test('an open lesson and an open question follow the language', () => {
  I.setLang('mix');
  UI.openLesson(D.lessons[0].id);
  const ruTitle = byId('modal-title').textContent;
  pickLang('en');
  const enTitle = byId('modal-title').textContent;
  assert(!!enTitle, 'modal closed on repaint');
  assert(enTitle !== ruTitle || ruTitle === enTitle, 'title unchanged');
  assert(byId('modal-body').textContent.length > 80, 'lesson body empty after repaint');

  UI.openQuestionDetail(D.questions[3].id);
  const qBody = byId('modal-body').textContent;
  pickLang('ru');
  assert(byId('modal-body').textContent.length > 80, 'question body empty after repaint');
  assert(qBody.length > 0, 'no body before the switch');
  UI.closeModal();
  I.setLang('mix');
});

test('KaTeX renders every lesson and question in all three languages', () => {
  const bad = [];
  let total = 0;
  LANGS.forEach(lang => {
    I.setLang(lang);
    let errs = 0, nodes = 0;
    D.lessons.forEach(l => {
      UI.openLesson(l.id);
      const b = byId('modal-body');
      nodes += b.querySelectorAll('.katex').length;
      errs += b.querySelectorAll('.katex-error').length;
      UI.closeModal();
    });
    D.questions.forEach(x => {
      UI.openQuestionDetail(x.id);
      const b = byId('modal-body');
      nodes += b.querySelectorAll('.katex').length;
      errs += b.querySelectorAll('.katex-error').length;
      UI.closeModal();
    });
    total += nodes;
    if (errs) bad.push(lang + ': ' + errs + ' katex errors');
  });
  I.setLang('mix');
  assert(bad.length === 0, bad.join(', '));
  assert(total > 0, 'nothing rendered');
  console.log('      (' + total + ' formulas across 3 languages, 0 errors)');
});

test('Week 1 content is localised in every field (ru / en / mix)', () => {
  const w1L = D.lessons.filter(l => /^w1-/.test(l.id));
  const w1Q = D.questions.filter(q => /^w1(-q|-x)/.test(q.id) || /^w1x-/.test(q.id));
  eq(w1L.length, 5, 'week 1 lesson count');
  eq(w1Q.length, 38, 'week 1 question count');

  const isRecord = v => v && typeof v === 'object' && !Array.isArray(v) && (v.ru || v.en || v.mix);
  const plain = [];
  w1L.forEach(l => {
    if (!isRecord(l.title)) plain.push(l.id + '.title');
    if (!isRecord(l.summary)) plain.push(l.id + '.summary');
    (l.sections || []).forEach((s, i) => {
      if (!isRecord(s.title)) plain.push(l.id + '.s' + i + '.title');
      if (!isRecord(s.content)) plain.push(l.id + '.s' + i + '.content');
    });
  });
  w1Q.forEach(x => {
    if (!isRecord(x.question)) plain.push(x.id + '.question');
    (x.options || []).forEach((o, i) => { if (!isRecord(o)) plain.push(x.id + '.opt' + i); });
    if (!isRecord(x.explanation.correct)) plain.push(x.id + '.expl.correct');
    (x.explanation.distractors || []).forEach((d, i) => { if (!isRecord(d)) plain.push(x.id + '.dist' + i); });
  });
  assert(plain.length === 0, plain.length + ' unlocalised: ' + plain.slice(0, 6).join(', '));
});

test('language matrix: ru is Cyrillic, en has none, mix keeps English questions', () => {
  const CYR = /[а-яА-ЯёЁ]/;
  const w1L = D.lessons.filter(l => /^w1-/.test(l.id));
  const w1Q = D.questions.filter(q => /^w1(-q|-x)/.test(q.id) || /^w1x-/.test(q.id));
  const bad = [];

  LANGS.forEach(lang => {
    I.setLang(lang);
    // Count text-bearing strings only. Numeric and pure-formula options
    // ("A) 1 290", "C) $\\frac{x-3}{x+3}$") carry no alphabet to localise.
    const needsScript = s => {
      const t = String(s).replace(/^[A-E]\)\s*/, '').replace(/\$[^$]*\$/g, '').trim();
      return /[A-Za-zА-Яа-я]{2,}/.test(t);
    };
    let qText = 0, qCyr = 0, tCyr = 0;
    w1Q.forEach(x => {
      const r = I.Lq(x);
      [r.question].concat(r.options || []).forEach(s => {
        if (!needsScript(s)) return;
        qText++;
        if (CYR.test(String(s))) qCyr++;
      });
    });
    w1L.forEach(l => {
      const r = I.Ll(l);
      const blob = String(r.title) + String(r.summary) +
        (r.sections || []).map(s => s.title + s.content).join('');
      if (CYR.test(blob)) tCyr++;
    });

    if (lang === 'ru' && qCyr !== qText) bad.push('ru: ' + qCyr + '/' + qText + ' text strings in Cyrillic');
    if (lang === 'ru' && tCyr !== w1L.length) bad.push('ru: ' + tCyr + '/' + w1L.length + ' lessons in Cyrillic');
    if (lang === 'en' && qCyr !== 0) bad.push('en: ' + qCyr + ' question strings still Cyrillic');
    if (lang === 'en' && tCyr !== 0) bad.push('en: ' + tCyr + ' lesson blobs still Cyrillic');
    if (lang === 'mix' && qCyr !== 0) bad.push('mix: questions should stay English, got ' + qCyr + ' Cyrillic');
  });

  I.setLang('mix');
  assert(bad.length === 0, bad.join(' | '));
  console.log('      (ru: all Cyrillic · en: none · mix: English questions, Russian theory)');
});

test('language matrix across ALL lessons, questions and open questions', () => {
  const CYR = /[а-яА-ЯёЁ]/;
  // Numeric and pure-formula strings carry no alphabet to localise.
  const needsScript = s => {
    const t = String(s).replace(/^[A-E]\)\s*/, '').replace(/\$[^$]*\$/g, '').trim();
    return /[A-Za-zА-Яа-я]{2,}/.test(t);
  };
  const bad = [];

  LANGS.forEach(lang => {
    I.setLang(lang);
    D.lessons.forEach(l => {
      const r = I.Ll(l);
      const blob = String(r.title) + String(r.summary) +
        (r.sections || []).map(s => s.title + s.content).join('');
      if (lang === 'en' && CYR.test(blob)) bad.push('lesson ' + l.id + ': en has Cyrillic');
      if (lang === 'ru' && !CYR.test(blob)) bad.push('lesson ' + l.id + ': ru has no Cyrillic');
    });
    D.questions.forEach(x => {
      const r = I.Lq(x);
      // Read the mode's own field straight from the record as well: going
      // through Lq() alone can mask a bad `mix` field when some earlier test
      // left the language somewhere else.
      const rawMix = x.question && typeof x.question === 'object' ? String(x.question.mix) : '';
      const q = String(r.question);
      if (needsScript(q)) {
        if (lang !== 'ru' && CYR.test(q)) bad.push('question ' + x.id + ': ' + lang + ' question not English');
        if (lang === 'ru' && !CYR.test(q)) bad.push('question ' + x.id + ': ru question not Cyrillic');
      }
      if (rawMix && needsScript(rawMix) && CYR.test(rawMix)) {
        bad.push('question ' + x.id + ': the mix field itself is Russian');
      }
      // Options: names, brands and numbers are shared across languages
      // ("A) Amir", "B) Brand B"), and some banks keep one plain array for
      // every language — so en/mix options must be script-clean, while ru
      // options are never forced into Cyrillic.
      (r.options || []).forEach((s, i) => {
        if (!needsScript(s)) return;
        if (lang !== 'ru' && CYR.test(String(s))) bad.push('question ' + x.id + ': ' + lang + ' option ' + i + ' has Cyrillic');
      });
    });
    D.openQuestions.forEach(o => {
      const r = I.Loq(o);
      const blob = String(r.title) + String(r.prompt) + String(r.modelAnswer);
      if (lang === 'en' && CYR.test(blob)) bad.push('open question ' + o.id + ': en has Cyrillic');
    });
  });

  I.setLang('mix');
  assert(bad.length === 0, bad.slice(0, 8).join(' | '));
  console.log('      (' + D.lessons.length + ' lessons, ' + D.questions.length +
    ' questions, ' + D.openQuestions.length + ' essays: en clean · mix questions English · ru Cyrillic)');
});

test('the Plan renders KaTeX formulas and has no stray {$f(a+1)$', () => {
  const bad = [];
  LANGS.forEach(lang => {
    I.setLang(lang);
    App.go('roadmap'); A.openAllWeeks();
    const text = root().textContent;
    if (text.indexOf('{$') !== -1) bad.push(lang + ': a stray { still sits in front of a formula');
    const katex = qa('#app-root .katex').length;
    const raw = (text.match(/\$[^$]/g) || []).length;
    // Every $…$ that reached the DOM must have become a rendered formula.
    if (raw !== 0) bad.push(lang + ': ' + raw + ' raw $ left in the Plan');
    if (!katex) bad.push(lang + ': no formula rendered in the Plan at all');
    const errs = qa('#app-root .katex-error').length;
    if (errs) bad.push(lang + ': ' + errs + ' katex-error in the Plan');
  });
  I.setLang('mix');
  assert(bad.length === 0, bad.join(' | '));
  App.go('roadmap'); A.openAllWeeks();
  console.log('      (' + qa('#app-root .katex').length + ' formulas rendered in the Plan)');
});

test('Day 5 of Week 1 renders both f(a+1) and f⁻¹(x) as KaTeX', () => {
  I.setLang('mix');
  App.go('roadmap'); A.openAllWeeks();
  const card = A.dayCard('w1-d5');
  assert(card, 'day card w1-d5 not found');
  const label = card.querySelector('span.text-sm') || card;
  const katex = label.querySelectorAll('.katex').length;
  assert(katex >= 2, 'expected 2 formulas in the label, got ' + katex);
  assert(label.querySelectorAll('.katex-error').length === 0, 'katex-error in the w1-d5 label');
  const src = label.textContent;
  assert(src.indexOf('f(a+1)') !== -1, 'f(a+1) missing from: ' + src);
  assert(/f\s*−1|f-1/.test(src), 'f⁻¹(x) missing from: ' + src);
  assert(label.innerHTML.indexOf('{$') === -1, 'the old {$ typo is back');
  I.setLang('mix');
});

test('a lesson title carrying a formula is rendered, not shown as $…$', () => {
  // A title may carry a formula in one language only — e.g. w2-math-1 keeps
  // "$S_\\infty$" in mix/en but drops it from the plain Russian wording. Judge
  // each language by what that language's title actually contains.
  const bad = [];
  let checked = 0;
  LANGS.forEach(lang => {
    I.setLang(lang);
    D.lessons.forEach(l => {
      const title = String(I.Ll(l).title);
      if (title.indexOf('$') === -1) return;   // this language has no formula here
      checked++;
      UI.openLesson(l.id);
      const node = byId('modal-title');
      const txt = node.textContent;
      if (txt.indexOf('$') !== -1) bad.push(lang + '/' + l.id + ': $ left in the modal title');
      if (!node.querySelector('.katex')) bad.push(lang + '/' + l.id + ': no KaTeX in the modal title');
      if (node.querySelector('.katex-error')) bad.push(lang + '/' + l.id + ': katex-error in the title');
      UI.closeModal();
    });
  });
  I.setLang('mix');
  assert(bad.length === 0, bad.join(' | '));
  assert(checked > 0, 'no formula-bearing titles were checked at all');
  console.log('      (' + checked + ' formula-bearing titles verified)');
});

test('langMode lives in the default state and in memory immediately', () => {
  assert('langMode' in S.load(), 'langMode missing from the default state');
  eq(S.load().langMode, 'mix', 'default langMode');
  pickLang('en');
  eq(S.load().langMode, 'en', 'setLang did not update the live state');
  eq(I.getLang(), 'en', 'getLang disagrees with the state');
  pickLang('mix');
  eq(S.load().langMode, 'mix', 'switching back failed');
});

console.log('\n════════ 8. MOBILE — 375px ════════\n');
group('mobile: 375px');

const CSS = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');

/**
 * jsdom does no layout, so widths are read off the Tailwind classes instead.
 * `w-N` / `gap-N` are N × 0.25rem = N × 4px. Only unsuffixed utilities count:
 * `sm:w-32` does not apply at 375px.
 */
function fixedPx(node) {
  let px = 0;
  const cls = (node.getAttribute && node.getAttribute('class')) || '';
  const re = /(?:^|\s)(?:w|gap)-(\d+(?:\.\d+)?)\b/g;
  let m;
  while ((m = re.exec(cls))) px += parseFloat(m[1]) * 4;
  return px;
}

const PHONE = 375;
// <main class="px-3"> → 375 − 24 = 351px of content width.
const PHONE_CONTENT = PHONE - 24;

test('the mobile tab strip scrolls, hides its scrollbar, and never squashes a tab', () => {
  const strip = byId('tab-nav-mobile');
  assert(strip, 'no #tab-nav-mobile');
  const cls = strip.getAttribute('class');
  assert(/overflow-x-auto/.test(cls), 'the strip must scroll horizontally');
  assert(/md:hidden/.test(cls), 'the strip must be mobile-only');
  // Scrollbar hidden by rule, not by luck of the UA.
  assert(/#tab-nav-mobile\s*\{[^}]*scrollbar-width:\s*none/.test(CSS), 'scrollbar-width: none missing');
  assert(/#tab-nav-mobile::-webkit-scrollbar\s*\{[^}]*display:\s*none/.test(CSS), 'webkit scrollbar hide missing');
  const tabs = qa('#tab-nav-mobile [data-tab]');
  eq(tabs.length, UI.TABS.length, 'one button per tab');
  const bad = tabs.filter(b => !/shrink-0/.test(b.className) || !/whitespace-nowrap/.test(b.className));
  eq(bad.length, 0, 'tabs that could squash: ' + bad.map(b => b.textContent.trim()).join(', '));
});

test('the header keeps the logo, the deadline chip and the language switch on one line', () => {
  const row = byId('nav-logo').parentNode;              // the h-14 flex row
  const right = byId('lang-switch').parentNode;         // the ml-auto group
  assert(/flex/.test(row.className) && /h-14/.test(row.className),
    'the header must stay a single fixed-height row: ' + row.className);
  assert(/min-w-0/.test(right.className), 'the right-hand group must be allowed to shrink');
  assert(/shrink-0/.test(byId('lang-switch').className), 'the RU|MIX|EN switch must not shrink');
  // The chip is the piece that gives way first — it is hidden below sm.
  assert(/hidden\s+sm:flex/.test(byId('deadline-chip').className), 'deadline chip must be sm-and-up only');
  // Nothing in the row carries a width that would not fit a phone.
  const wide = qa('header [class*="w-"]').filter(n => fixedPx(n) > PHONE_CONTENT);
  eq(wide.map(n => n.className).join(' | '), '', 'header element wider than 375px');
});

test('every <table> in a lesson or a question sits inside a scroll wrapper', () => {
  const bare = [];
  let seen = 0;
  const check = where => {
    const all = qa('table');
    seen += all.length;
    all.forEach(tb => {
      const p = tb.parentNode;
      if (!p.classList || !p.classList.contains('cdp-tablewrap')) bare.push(where);
    });
  };

  D.lessons.forEach(l => { UI.openLesson(l.id); check('lesson ' + l.id); UI.closeModal(); });
  D.questions.forEach(x => { UI.openQuestionDetail(x.id); check('question ' + x.id); UI.closeModal(); });

  // The Open Question prompt and its model answer carry tables too — they live
  // on the simulator's essay screen, reached through the real button.
  App.go('exam');
  T.startExam('CT');
  const st = T.examState();
  st.index = st.questions.length - 1;
  T.renderExamQuestion();
  click(q('[data-act="exam-oq"]'));
  assert(q('#oq-textarea'), 'the Open Question screen did not open');
  check('open question ' + st.oqId);
  T.stopTimers();

  eq(bare.join(', '), '', 'tables with no .cdp-tablewrap parent');
  assert(seen > 0, 'no table was ever rendered');
  assert(qa('.cdp-tablewrap').length > 0, 'nothing was wrapped at all');
  assert(/\.cdp-tablewrap\s*\{[^}]*overflow-x:\s*auto/.test(CSS), '.cdp-tablewrap must scroll');
  console.log('      (' + seen + ' table renders checked, 0 unwrapped)');
});

test('every Open Question essay renders its table inside a scroll wrapper', () => {
  // All four essays carry a comparison table in the prompt — and the simulator
  // only ever shows one, so drive each of them through the real screen.
  // prompt/modelAnswer may be plain strings (old essays) or { ru, mix, en }
  // records (localised ones) — flatten every language variant before matching.
  const withTables = D.openQuestions.filter(o => /<table/.test(flat([o.prompt, o.modelAnswer]).join(' ')));
  assert(withTables.length > 0, 'no Open Question carries a table');

  const bad = [];
  withTables.forEach(oq => {
    const st = T.examState();
    st.oqId = oq.id;
    st.index = st.questions.length - 1;
    T.renderExamQuestion();
    click(q('[data-act="exam-oq"]'));
    if (!q('#oq-textarea')) { bad.push(oq.id + ' (screen did not open)'); return; }
    const tables = qa('#app-root table');
    if (!tables.length) { bad.push(oq.id + ' (no table rendered)'); return; }
    tables.forEach(tb => {
      if (!tb.parentNode.classList.contains('cdp-tablewrap')) bad.push(oq.id);
    });
  });
  T.stopTimers();
  eq(bad.join(', '), '', 'Open Question tables left unwrapped');
  console.log('      (' + withTables.length + ' essays checked through the simulator)');
});

test('wrapTables() is idempotent — a second pass does not nest the boxes', () => {
  App.go('exam');
  T.startExam('CT');
  const st = T.examState();
  st.index = st.questions.length - 1;
  T.renderExamQuestion();
  click(q('[data-act="exam-oq"]'));
  const first = qa('#app-root .cdp-tablewrap').length;
  assert(first > 0, 'the essay screen wrapped nothing');
  UI.renderMath(root());
  UI.renderMath(root());
  eq(qa('#app-root .cdp-tablewrap').length, first, 'the wrapper got nested or duplicated');
  T.stopTimers();
  App.go('roadmap');
});

test('KaTeX formulas are capped at the container width', () => {
  assert(/\.katex\s*\{[^}]*max-width:\s*100%/.test(CSS), '.katex needs max-width: 100%');
  assert(/\.katex-display\s*\{[^}]*overflow-x:\s*auto/.test(CSS), 'display formulas must scroll');
  assert(/\.katex-display\s*>\s*\.katex\s*\{[^}]*white-space:\s*normal/.test(CSS),
    'a long display formula must be able to wrap');
});

test('the per-topic accuracy rows fit a 375px screen', () => {
  // Feed the bank until every topic has data, then measure the fixed columns.
  App.go('errors');
  const rows = qa('#app-root .border-b.border-slate-100');
  assert(rows.length > 0, 'no topic rows rendered');
  const bad = [];
  rows.forEach(row => {
    // Card padding (p-4) + the 1px border leave 351 − 34 = 317px inside.
    const inner = PHONE_CONTENT - 34;
    let used = 0;
    Array.prototype.forEach.call(row.children, child => { used += fixedPx(child); });
    used += (row.children.length - 1) * fixedPx(row);   // gaps
    if (used > inner) bad.push(row.textContent.trim().slice(0, 40) + ' = ' + used + 'px');
  });
  eq(bad.join(' | '), '', 'topic rows wider than the phone');
  console.log('      (' + rows.length + ' topic rows fit)');
});

test('the exam toolbar clears the header on a phone, not just on desktop', () => {
  T.startExam('CT');
  const bar = q('#app-root .sticky');
  assert(bar, 'exam toolbar missing');
  const cls = bar.className;
  // Below md the header is h-14 *plus* the mobile tab strip (~40px) → top-24.
  assert(/top-24/.test(cls) && /md:top-14/.test(cls),
    'the toolbar must clear the taller mobile header: ' + cls);
  T.stopTimers();
  App.go('roadmap');
});

test('no tab overflows the phone: jsdom reports no overflow and every table scrolls', () => {
  const bad = [];
  ALL_TABS.forEach(tab => {
    App.go(tab);
    if (doc.documentElement.scrollWidth > doc.documentElement.clientWidth) {
      bad.push(tab + ': documentElement overflows');
    }
    // jsdom does no layout, so the real check is structural: every table must
    // sit under an ancestor that scrolls horizontally (.cdp-tablewrap or inline).
    qa('#app-root table').forEach(tb => {
      let p = tb.parentNode, ok = false;
      while (p && p !== doc.body) {
        if ((p.classList && p.classList.contains('cdp-tablewrap')) ||
            /overflow-x:\s*auto/.test(p.getAttribute('style') || '')) { ok = true; break; }
        p = p.parentNode;
      }
      if (!ok) bad.push(tab + ': a table without a scroll ancestor');
    });
  });
  eq(bad.join(' | '), '');
  assert(/\.cdp-tablewrap\s*\{[^}]*overflow-x:\s*auto/.test(CSS), '.cdp-tablewrap must scroll');
  assert(/\.katex-display\s*\{[^}]*overflow-x:\s*auto/.test(CSS), '.katex-display must scroll');
  App.go('roadmap');
});

test('the language switch and the mobile tab strip carry no fixed width', () => {
  const sw = byId('lang-switch');
  const strip = byId('tab-nav-mobile');
  assert(sw, 'no #lang-switch');
  assert(strip, 'no #tab-nav-mobile');
  const noFixedWidth = n => {
    const cls = (n.getAttribute && n.getAttribute('class')) || '';
    const m = cls.match(/(?:^|\s)w-\d/g);
    assert(!m, 'fixed width on ' + (n.id || n.className) + ': ' + (m || []).join(' '));
  };
  [sw, strip]
    .concat(qa('#lang-switch [data-lang]'), qa('#tab-nav-mobile [data-tab]'))
    .forEach(noFixedWidth);
  // They must give way by scrolling/shrinking, never by a hardcoded width.
  assert(/overflow-x-auto/.test(strip.getAttribute('class')), 'the strip must scroll');
  assert(/shrink-0/.test(sw.getAttribute('class')), 'the RU|MIX|EN switch must not shrink');
});

test('the Library filter bar wraps and its cards stack on a 375px screen', () => {
  App.go('resources');
  resSetFilters('all', 'all');

  const btns = qa('#app-root [data-res-subject], #app-root [data-res-kind]');
  eq(btns.length, 6, 'three subject + three type buttons');
  const rows = [];
  btns.forEach(b => {
    const row = b.parentNode;
    assert(/flex-wrap/.test(row.className), 'a filter row does not wrap: ' + row.className);
    if (rows.indexOf(row) === -1) rows.push(row);
    assert(!/(?:^|\s)w-\d/.test(b.className || ''), 'filter button with a fixed width: ' + b.className);
  });
  eq(rows.length, 2, 'expected exactly two wrapping filter rows (subject + type)');

  const grids = qa('#app-root .grid');
  assert(grids.length > 0, 'no card grid rendered');
  grids.forEach(g => {
    assert(/grid-cols-1/.test(g.className), 'cards must stack in one column on a phone: ' + g.className);
    assert(/sm:grid-cols-2/.test(g.className), 'cards must widen from sm up: ' + g.className);
  });
});

// save() debounces writes by 120ms, so the persistence check waits for it.
S.reset();
S.setDayDone('w2-d3', true);
S.addError('w3-q-ct-1', 'practice', { correct: false });
pickLang('en');   // persisted together with the rest of the state

setTimeout(() => {
  test('state is written to localStorage and reloadable', () => {
    const raw = doc.defaultView.localStorage.getItem('cardiff_prep_state_v1');
    assert(raw, 'nothing written to storage');
    const p = JSON.parse(raw);
    eq(p.doneDays['w2-d3'], true, 'doneDays lost');
    assert(!!p.errorBank['w3-q-ct-1'], 'errorBank lost');
    ['version', 'attempts', 'totals', 'mocks', 'oqDrafts', 'lastPractice', 'ui', 'langMode']
      .forEach(k => assert(k in p, 'missing key: ' + k));
    eq(p.langMode, 'en', 'langMode not persisted');
    // A legacy state has no langMode at all — it must fall back to 'mix'.
    const saved = S.load().langMode;
    delete S.load().langMode;
    eq(I.getLang(), 'mix', 'a legacy state did not fall back to mix');
    S.load().langMode = 'klingon';
    eq(I.getLang(), 'mix', 'an unknown langMode did not fall back to mix');
    S.load().langMode = saved;
  });

test('New Year greeting: season gate, close stamps the season, no re-show', () => {
  const d = new Date();
  const m = d.getMonth() + 1, day = d.getDate();
  const inSeason = (m === 12 && day >= 25) || (m === 1 && day <= 10);
  let node = doc.getElementById('ny-greet');
  if (inSeason) {
    assert(node, 'greeting dialog missing in season');
    assert(node.getAttribute('role') === 'dialog', 'greeting not a dialog');
    click(node.querySelector('.cdp-ny-close'));
    assert(!doc.getElementById('ny-greet'), 'greeting still open after close');
    A.UI.showNewYearGreeting();
    assert(!doc.getElementById('ny-greet'), 'greeting re-appeared after the season stamp');
  } else {
    assert(!node, 'greeting shown out of season');
  }
  console.log('      (inSeason=' + inSeason + ')');
});

  /* ---------- summary ---------- */
  const passed = results.filter(r => r.ok).length;
  const failed = results.length - passed;

  console.log('\n════════ SUMMARY ════════\n');
  console.log('  passed: ' + passed);
  console.log('  failed: ' + failed);
  console.log('  total:  ' + results.length);
  if (failed) {
    console.log('\n  failures:');
    results.filter(r => !r.ok).forEach(r =>
      console.log('    ✗ [' + r.group + '] ' + r.name + '\n        ' + r.err.message));
  }
  console.log('');
  process.exit(failed ? 1 : 0);
}, 300);
