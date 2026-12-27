/* ============================================================
   js/state.js — localStorage, прогресс, Банк ошибок, отчёт
   Global namespace: window.CDPState
   ============================================================ */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'cardiff_prep_state_v1';
  var DEADLINE = '2027-02-01';

  /* ---------- defaults (backward compatible) ---------- */

  function defaultState() {
    return {
      version: 1,
      // langMode: 'ru' | 'mix' | 'en' — глобальный язык интерфейса и контента.
      // 'mix' = русский для теории и разборов, английский для вопросов (CLAUDE.md).
      langMode: 'mix',
      // doneDays: { "w1-d1": true, ... }
      doneDays: {},
      // errorBank: { "q-ct-1": { correctStreak: 0, wrongCount: 0, lastSeen: ts, addedAt: ts, source: 'practice'|'exam'|'manual' } }
      errorBank: {},
      // attempts: [ { qid, correct, ts, subject, topic, mode, ms } ]  — capped at 400
      attempts: [],
      // totals: { answered, correct, msTotal }
      totals: { answered: 0, correct: 0, msTotal: 0 },
      // mocks: [ { id, kind, ts, score, total, msUsed, msLimit, oqWords } ]  — capped at 20
      mocks: [],
      // oqDrafts: { "oq-1": "text" }
      oqDrafts: {},
      // practice: { subject, topic }
      lastPractice: { subject: 'CT', topic: null },
      ui: { tab: 'roadmap' }
    };
  }

  /* ---------- persistence ---------- */

  var cache = null;
  var memFallback = null;   // used when localStorage is unavailable (some file:// setups)
  var persistentOK = null;  // null = unknown, true = writes reach localStorage

  function storageAvailable() {
    if (persistentOK !== null) return persistentOK;
    try {
      var k = '__cdp_probe__';
      global.localStorage.setItem(k, '1');
      global.localStorage.removeItem(k);
      persistentOK = true;
    } catch (e) {
      persistentOK = false;
    }
    return persistentOK;
  }

  /** Safe storage access — some browsers block localStorage on file:// origins. */
  function storageGet(key) {
    try {
      var v = global.localStorage.getItem(key);
      return v == null ? memFallback : v;
    } catch (e) {
      return memFallback;
    }
  }

  function storageSet(key, value) {
    memFallback = value;
    try {
      global.localStorage.setItem(key, value);
    } catch (e) {
      /* quota or opaque origin — memory copy still serves this session */
    }
  }

  function storageRemove(key) {
    memFallback = null;
    try { global.localStorage.removeItem(key); } catch (e) {}
  }

  function load() {
    if (cache) return cache;
    var raw = storageGet(STORAGE_KEY);
    var s = defaultState();
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          var base = defaultState();
          // merge shallowly, key by key, so old states keep working
          for (var k in base) {
            if (Object.prototype.hasOwnProperty.call(parsed, k) && parsed[k] != null) {
              s[k] = parsed[k];
            }
          }
          s.totals = mergeObj(base.totals, parsed.totals);
          s.lastPractice = mergeObj(base.lastPractice, parsed.lastPractice);
          s.ui = mergeObj(base.ui, parsed.ui);
        }
      } catch (e) {
        /* corrupted → keep defaults */
      }
    }
    cache = s;
    return cache;
  }

  function mergeObj(base, over) {
    var out = {};
    for (var k in base) if (Object.prototype.hasOwnProperty.call(base, k)) out[k] = base[k];
    if (over && typeof over === 'object') {
      for (var k2 in over) if (Object.prototype.hasOwnProperty.call(over, k2)) out[k2] = over[k2];
    }
    return out;
  }

  var saveTimer = null;
  function save() {
    var snapshot = cache;
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      saveTimer = null;
      storageSet(STORAGE_KEY, JSON.stringify(snapshot));
    }, 120);
  }

  function reset() {
    cache = defaultState();
    storageRemove(STORAGE_KEY);
    save();
    return cache;
  }

  /* ---------- lookups over CARDIFF_DATA ---------- */

  function data() { return global.CARDIFF_DATA || { roadmap: [], lessons: [], questions: [], openQuestions: [], resources: [] }; }

  function questionById(id) {
    var qs = data().questions;
    for (var i = 0; i < qs.length; i++) if (qs[i].id === id) return qs[i];
    return null;
  }

  function lessonById(id) {
    var ls = data().lessons;
    for (var i = 0; i < ls.length; i++) if (ls[i].id === id) return ls[i];
    return null;
  }

  function allDays() {
    var out = [];
    var weeks = data().roadmap;
    for (var w = 0; w < weeks.length; w++) {
      for (var d = 0; d < weeks[w].days.length; d++) {
        out.push({ week: weeks[w], day: weeks[w].days[d] });
      }
    }
    return out;
  }

  function allTopics() {
    var seen = {}, out = [];
    var qs = data().questions;
    for (var i = 0; i < qs.length; i++) {
      var key = qs[i].subject + '::' + qs[i].topic;
      if (!seen[key]) {
        seen[key] = true;
        out.push({ subject: qs[i].subject, topic: qs[i].topic });
      }
    }
    out.sort(function (a, b) {
      if (a.subject !== b.subject) return a.subject < b.subject ? -1 : 1;
      return a.topic < b.topic ? -1 : 1;
    });
    return out;
  }

  /* ---------- roadmap progress ---------- */

  function setDayDone(dayId, done) {
    var s = load();
    if (done) s.doneDays[dayId] = true;
    else delete s.doneDays[dayId];
    save();
  }

  function isDayDone(dayId) { return !!load().doneDays[dayId]; }

  function roadmapProgress() {
    var days = allDays();
    var total = days.length;
    var done = 0;
    var perWeek = [];
    var weeks = data().roadmap;
    for (var w = 0; w < weeks.length; w++) {
      var wd = 0;
      for (var d = 0; d < weeks[w].days.length; d++) {
        if (load().doneDays[weeks[w].days[d].id]) { done++; wd++; }
      }
      perWeek.push({ week: weeks[w].week, done: wd, total: weeks[w].days.length });
    }
    return {
      done: done,
      total: total,
      pct: total ? Math.round((done / total) * 100) : 0,
      perWeek: perWeek
    };
  }

  /* ---------- deadline ---------- */

  function daysToDeadline() {
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var dl = new Date(DEADLINE + 'T00:00:00');
    var ms = dl.getTime() - today.getTime();
    return Math.round(ms / 86400000);
  }

  /* ---------- error bank ---------- */

  function inErrorBank(qid) { return !!load().errorBank[qid]; }

  function addError(qid, source, meta) {
    var s = load();
    var e = s.errorBank[qid];
    if (!e) {
      e = { wrongCount: 0, correctStreak: 0, addedAt: Date.now(), lastSeen: Date.now(), source: source || 'practice' };
      s.errorBank[qid] = e;
    }
    if (meta && meta.correct === false) {
      e.wrongCount++;
      e.correctStreak = 0;
    }
    e.lastSeen = Date.now();
    if (source) e.source = source;
    save();
  }

  function removeError(qid) {
    var s = load();
    delete s.errorBank[qid];
    save();
  }

  /**
   * Record a correct answer on an error-bank question.
   * Two correct answers in a row → mastered → offer removal.
   * Returns 'mastered' | 'streak' | 'none'.
   */
  function noteCorrect(qid) {
    var s = load();
    var e = s.errorBank[qid];
    if (!e) return 'none';
    e.correctStreak = (e.correctStreak || 0) + 1;
    e.lastSeen = Date.now();
    save();
    return e.correctStreak >= 2 ? 'mastered' : 'streak';
  }

  function errorBankList() {
    var s = load();
    var out = [];
    for (var qid in s.errorBank) {
      if (!Object.prototype.hasOwnProperty.call(s.errorBank, qid)) continue;
      var q = questionById(qid);
      out.push({
        qid: qid,
        question: q,
        info: s.errorBank[qid]
      });
    }
    out.sort(function (a, b) {
      var aw = (b.info && b.info.wrongCount) || 0;
      var bw = (a.info && a.info.wrongCount) || 0;
      if (aw !== bw) return aw - bw;
      return (b.info && b.info.lastSeen || 0) - (a.info && a.info.lastSeen || 0);
    });
    return out;
  }

  function errorBankCount() { return Object.keys(load().errorBank).length; }

  /* ---------- stats ---------- */

  function recordAttempt(qid, correct, mode, ms) {
    var s = load();
    var q = questionById(qid);
    s.totals.answered++;
    if (correct) s.totals.correct++;
    s.totals.msTotal += (ms || 0);
    s.attempts.push({
      qid: qid,
      correct: !!correct,
      ts: Date.now(),
      subject: q ? q.subject : '?',
      topic: q ? q.topic : '?',
      mode: mode || 'practice',
      ms: ms || 0
    });
    if (s.attempts.length > 400) s.attempts = s.attempts.slice(-400);
    save();
  }

  function accuracyBySubject() {
    var s = load();
    var out = { CT: { answered: 0, correct: 0 }, Math: { answered: 0, correct: 0 } };
    for (var i = 0; i < s.attempts.length; i++) {
      var a = s.attempts[i];
      var b = out[a.subject];
      if (!b) { b = out[a.subject] = { answered: 0, correct: 0 }; }
      b.answered++;
      if (a.correct) b.correct++;
    }
    return out;
  }

  function overallAccuracy() {
    var s = load();
    if (!s.totals.answered) return 0;
    return Math.round((s.totals.correct / s.totals.answered) * 100);
  }

  function avgMsPerQuestion() {
    var s = load();
    if (!s.totals.answered) return 0;
    return Math.round(s.totals.msTotal / s.totals.answered);
  }

  function accuracyByTopic() {
    var s = load();
    var map = {};
    for (var i = 0; i < s.attempts.length; i++) {
      var a = s.attempts[i];
      var key = a.subject + '::' + a.topic;
      if (!map[key]) map[key] = { subject: a.subject, topic: a.topic, answered: 0, correct: 0, wrongIds: {} };
      map[key].answered++;
      if (a.correct) map[key].correct++;
      else map[key].wrongIds[a.qid] = (map[key].wrongIds[a.qid] || 0) + 1;
    }
    var out = [];
    for (var k in map) if (Object.prototype.hasOwnProperty.call(map, k)) out.push(map[k]);
    out.sort(function (x, y) {
      var px = x.correct / x.answered, py = y.correct / y.answered;
      if (px !== py) return px - py;
      return y.answered - x.answered;
    });
    return out;
  }

  /** Worst topics by (low accuracy, enough attempts) — for the coach report. */
  function weakTopics(limit) {
    var rows = accuracyByTopic().filter(function (r) { return r.answered >= 2; });
    return rows.slice(0, limit || 5);
  }

  function recordMock(entry) {
    var s = load();
    s.mocks.push(entry);
    if (s.mocks.length > 20) s.mocks = s.mocks.slice(-20);
    save();
  }

  function bestMock(kind) {
    var s = load();
    var best = null;
    for (var i = 0; i < s.mocks.length; i++) {
      var m = s.mocks[i];
      if (kind && m.kind !== kind) continue;
      if (!best || m.score > best.score) best = m;
    }
    return best;
  }

  /* ---------- open question drafts ---------- */

  function setOqDraft(id, text) {
    var s = load();
    s.oqDrafts[id] = text;
    save();
  }
  function getOqDraft(id) { return load().oqDrafts[id] || ''; }

  function setLastPractice(subject, topic) {
    var s = load();
    s.lastPractice = { subject: subject, topic: topic || null };
    save();
  }
  function getLastPractice() { return load().lastPractice; }

  function setTab(tab) {
    var s = load();
    s.ui.tab = tab;
    save();
  }

  /* ---------- coach report ---------- */

  /**
   * js/i18n.js loads after this file, so reach it lazily — every call site
   * runs long after all scripts are in place.
   */
  function tt(key, vars) {
    var I = global.CDPi18n;
    return I ? I.t(key, vars) : key;
  }

  function fmtSec(ms) {
    var secs = Math.round(ms / 1000);
    var m = Math.floor(secs / 60), s = secs % 60;
    return m ? (m + tt('ui.min') + ' ' + s + tt('ui.sec')) : (s + tt('ui.sec'));
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function buildReport() {
    var s = load();
    var prog = roadmapProgress();
    var acc = accuracyBySubject();
    var topics = accuracyByTopic();
    var lines = [];

    function accStr(o) {
      if (!o.answered) return '—';
      return Math.round((o.correct / o.answered) * 100) + '% (' + o.correct + '/' + o.answered + ')';
    }

    lines.push(tt('rep.title'));
    lines.push(tt('rep.generated', { d: fmtDate(Date.now()) }));
    lines.push(tt('rep.deadline', { n: daysToDeadline() }));
    lines.push('='.repeat(58));
    lines.push('');
    lines.push(tt('rep.s1'));
    lines.push(tt('rep.daysDone', { d: prog.done, t: prog.total, p: prog.pct }));
    for (var i = 0; i < prog.perWeek.length; i++) {
      var pw = prog.perWeek[i];
      lines.push(tt('rep.week', { n: pw.week, d: pw.done, t: pw.total }) +
        ' ' + bar(pw.done, pw.total, 12));
    }
    lines.push('');
    lines.push(tt('rep.s2'));
    lines.push('   Critical Thinking: ' + accStr(acc.CT));
    lines.push('   Mathematics:       ' + accStr(acc.Math));
    lines.push(tt('rep.overall', { p: overallAccuracy() }));
    lines.push(tt('rep.avgTime', { v: fmtSec(avgMsPerQuestion()) }));
    lines.push(tt('rep.totalAnswers', { n: s.totals.answered }));
    lines.push('');
    lines.push(tt('rep.s3'));
    if (!topics.length) {
      lines.push(tt('rep.noTopics'));
    } else {
      for (var ti = 0; ti < topics.length; ti++) {
        var r = topics[ti];
        lines.push(tt('rep.topicRow', {
          s: r.subject, t: r.topic,
          p: Math.round((r.correct / r.answered) * 100),
          c: r.correct, a: r.answered
        }) + '  ' + bar(r.correct, r.answered, 14));
      }
    }
    lines.push('');
    lines.push(tt('rep.s4', { n: errorBankCount() }));
    var eb = errorBankList();
    if (!eb.length) {
      lines.push(tt('rep.bankEmpty'));
    } else {
      for (var b = 0; b < Math.min(eb.length, 25); b++) {
        var it = eb[b];
        var qq = it.question;
        lines.push(tt('rep.bankRow', {
          i: b + 1, id: it.qid,
          meta: qq ? ' [' + qq.subject + '/' + qq.topic + ']' : '',
          w: (it.info && it.info.wrongCount) || 0,
          s: (it.info && it.info.correctStreak) || 0
        }));
      }
      if (eb.length > 25) lines.push(tt('rep.bankMore', { n: eb.length - 25 }));
    }
    lines.push('');
    lines.push(tt('rep.s5'));
    if (!s.mocks.length) {
      lines.push(tt('rep.noMocks'));
    } else {
      var recent = s.mocks.slice(-6);
      for (var m = 0; m < recent.length; m++) {
        var mk = recent[m];
        lines.push('   ' + fmtDate(mk.ts) + ' · ' + mk.kind + ' · ' +
          mk.score + '/' + mk.total +
          (mk.oqWords ? ' · ' + tt('rep.oqWords', { n: mk.oqWords }) : '') +
          ' · ' + fmtSec(mk.msUsed) + ' ' + tt('rep.of', { t: fmtSec(mk.msLimit) }));
      }
      var bc = bestMock(null);
      if (bc) lines.push(tt('rep.best', { s: bc.score, t: bc.total, k: bc.kind }));
    }
    lines.push('');
    lines.push(tt('rep.s6'));
    var weak = weakTopics(6);
    if (!weak.length) {
      lines.push(tt('rep.noWeak'));
    } else {
      for (var w = 0; w < weak.length; w++) {
        var wk = weak[w];
        var ids = Object.keys(wk.wrongIds).sort(function (x, y) { return wk.wrongIds[y] - wk.wrongIds[x]; });
        lines.push(tt('rep.weakRow', {
          i: w + 1, s: wk.subject, t: wk.topic,
          p: Math.round((wk.correct / wk.answered) * 100)
        }) + (ids.length ? tt('rep.weakQs', { ids: ids.slice(0, 5).join(', ') }) : ''));
      }
    }
    lines.push('');
    lines.push('='.repeat(58));
    lines.push(tt('rep.footer'));
    return lines.join('\n');
  }

  function bar(done, total, width) {
    if (!total) return '[' + ' '.repeat(width) + ']';
    var f = Math.round((done / total) * width);
    if (f < 0) f = 0; if (f > width) f = width;
    return '[' + new Array(f + 1).join('█') + new Array(width - f + 1).join('·') + ']';
  }

  /* ---------- public API ---------- */

  global.CDPState = {
    STORAGE_KEY: STORAGE_KEY,
    DEADLINE: DEADLINE,
    storageAvailable: storageAvailable,
    load: load,
    save: save,
    reset: reset,
    data: data,
    questionById: questionById,
    lessonById: lessonById,
    allDays: allDays,
    allTopics: allTopics,
    setDayDone: setDayDone,
    isDayDone: isDayDone,
    roadmapProgress: roadmapProgress,
    daysToDeadline: daysToDeadline,
    inErrorBank: inErrorBank,
    addError: addError,
    removeError: removeError,
    noteCorrect: noteCorrect,
    errorBankList: errorBankList,
    errorBankCount: errorBankCount,
    recordAttempt: recordAttempt,
    accuracyBySubject: accuracyBySubject,
    accuracyByTopic: accuracyByTopic,
    weakTopics: weakTopics,
    overallAccuracy: overallAccuracy,
    avgMsPerQuestion: avgMsPerQuestion,
    recordMock: recordMock,
    bestMock: bestMock,
    setOqDraft: setOqDraft,
    getOqDraft: getOqDraft,
    setLastPractice: setLastPractice,
    getLastPractice: getLastPractice,
    setTab: setTab,
    buildReport: buildReport,
    fmtSec: fmtSec,
    fmtDate: fmtDate
  };
})(window);