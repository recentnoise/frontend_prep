/* ============================================================
   js/i18n.js — глобальный режим языка: RU | MIX | EN
   Global namespace: window.CDPi18n

   Загружается ДО js/ui.js (ui.js читает t()/L()).
   Хранится в том же localStorage-ключе 'cardiff_prep_state_v1',
   поле state.langMode — старые состояния читаются как есть.

   Режимы:
     'ru'  — всё по-русски
     'mix' — теория, ловушки и разборы по-русски,
             вопросы и варианты ответов по-английски (CLAUDE.md)
     'en'  — всё по-английски

   L(val, type) обратно-совместим: строка и массив строк проходят
   насквозь, поэтому week2..week5 и весь старый контент не меняется.
   ============================================================ */
(function (global) {
  'use strict';

  var LANGS = ['ru', 'mix', 'en'];
  var DEFAULT_LANG = 'mix';

  /* ================= state access ================= */

  function st() { return global.CDPState; }

  function getLang() {
    var s = st();
    var v = s && s.load ? s.load().langMode : null;
    return (v === 'ru' || v === 'mix' || v === 'en') ? v : DEFAULT_LANG;
  }

  /* ---------- subscriptions ---------- */

  var listeners = [];

  function onChange(fn) {
    if (typeof fn === 'function') listeners.push(fn);
    return fn;
  }

  function notify() {
    var lang = getLang();
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](lang); } catch (e) { /* one bad listener must not block the rest */ }
    }
  }

  /** Persist a new language and tell every screen to repaint. */
  function setLang(mode) {
    if (LANGS.indexOf(mode) === -1) return getLang();
    var s = st();
    if (!s || !s.load) return mode;
    s.load().langMode = mode;   // load() returns the live cached object
    s.save();                   // debounced (120 ms) write to localStorage
    notify();
    return getLang();
  }

  /* ================= the L() resolver ================= */

  function hasLangKeys(v) {
    return !!(v && typeof v === 'object' && !Array.isArray(v) &&
      ('ru' in v || 'en' in v || 'mix' in v));
  }

  /**
   * Resolve a content value for the current language.
   *
   * - string                → returned as is
   * - array                 → every element through L()
   * - { ru, en, mix }       → the field for the active language
   * - null / undefined      → ''
   *
   * @param {*}    val
   * @param {string} [type]  'question' biases a missing `mix` towards `en`
   * @returns {string|Array|''}
   */
  function L(val, type) {
    type = type || 'text';
    if (val == null) return '';
    if (typeof val === 'string') return val;
    if (Array.isArray(val)) {
      var out = [];
      for (var i = 0; i < val.length; i++) out.push(L(val[i], type));
      return out;
    }
    if (typeof val === 'object') {
      if (!hasLangKeys(val)) {
        // Not a localised object — fall back to a printable form.
        return val.text != null ? L(val.text, type) : '';
      }
      var lang = getLang();
      var pick;
      if (lang === 'ru') pick = val.ru || val.mix || val.en;
      else if (lang === 'en') pick = val.en || val.mix || val.ru;
      else pick = val.mix || (type === 'question' ? val.en : val.ru) || val.en || val.ru;
      if (pick == null) return '';
      // Nested localised objects still resolve (defensive, not common).
      if (typeof pick === 'object' && !Array.isArray(pick)) return L(pick, type);
      return pick;
    }
    return String(val);
  }

  /* ================= interface strings ================= */

  var STRINGS = {
    /* ---- units & shared ---- */
    'ui.sec':            { ru: 'с',  en: 's' },
    'ui.min':            { ru: 'м',  en: 'm' },
    'ui.allTopics':      { ru: 'Все темы', en: 'All topics' },

    /* ---- tabs / header ---- */
    'ui.tab.roadmap':    { ru: 'План · 5 недель', en: 'Plan · 5 weeks' },
    'ui.tab.lessons':    { ru: 'Конспекты',       en: 'Notes' },
    'ui.tab.practice':   { ru: 'Тренажёр',        en: 'Trainer' },
    'ui.tab.exam':       { ru: 'Симулятор',       en: 'Simulator' },
    'ui.tab.resources':  { ru: 'Библиотека и видео', en: 'Library & Videos' },
    'ui.tab.errors':     { ru: 'Ошибки и отчёт',  en: 'Errors & report' },
    /* Compact variants for the desktop tab strip. The header row (logo +
       deadline chip + language switch) leaves #tab-nav ~755px at every width
       ≥1280 (the container is capped by max-w-7xl), while the six full labels
       need ~930px in RU. The button shows the short label; the full one lives
       in its title / aria-label tooltip. The mobile strip scrolls by design. */
    'ui.tab.roadmap.short':   { ru: 'План',       en: 'Plan' },
    'ui.tab.resources.short': { ru: 'Библиотека', en: 'Library' },
    'ui.tab.errors.short':    { ru: 'Ошибки',     en: 'Errors' },
    'ui.lang.tooltip':   { ru: 'Русский / Комбо / English', en: 'Russian / Combo / English' },
    'ui.modal.close':    { ru: 'Закрыть', en: 'Close' },
    'ui.lang.label':     { ru: 'Язык интерфейса', en: 'Interface language' },
    'ui.deadline.days':  { ru: 'дн. до 1 фев', en: 'days to 1 Feb' },
    'ui.deadline.today': { ru: 'Сегодня экзамен', en: 'Exam today' },
    'ui.deadline.past':  { ru: 'Экзамен прошёл', en: 'Exam is over' },
    'ui.storageNote':    { ru: 'Этот браузер блокирует <strong>localStorage</strong> для <code class="text-[10px]">file://</code>. Прогресс сохранится, но только до закрытия вкладки. Откройте <code class="text-[10px]">index.html</code> через локальный сервер или разрешите хранилище для файлов, чтобы прогресс сохранялся навсегда.',
                           en: 'This browser blocks <strong>localStorage</strong> on <code class="text-[10px]">file://</code>. Progress will only survive until the tab closes. Open <code class="text-[10px]">index.html</code> through a local server, or allow storage for files, to keep it forever.' },

    /* ---- ui.js toasts / modals ---- */
    'ui.toast.noLesson':    { ru: 'Конспект не найден', en: 'Note not found' },
    'ui.toast.noQuestion':  { ru: 'Вопрос не найден', en: 'Question not found' },
    'ui.toast.reportDown':  { ru: 'Отчёт скачан', en: 'Report downloaded' },
    'ui.toast.reportCopied':{ ru: 'Отчёт скопирован', en: 'Report copied' },
    'ui.toast.copyFail':    { ru: 'Не удалось скопировать — выдели вручную', en: 'Copy failed — select the text manually' },
    'ui.q.whyCorrect':      { ru: 'Почему верный вариант {letter} —', en: 'Why the right answer is {letter} —' },
    'ui.q.whyOthers':       { ru: 'Разбор остальных вариантов', en: 'The other options, explained' },
    'ui.q.detailTitle':     { ru: 'Разбор вопроса', en: 'Question breakdown' },
    'ui.q.inErrorBank':     { ru: 'в банке ошибок', en: 'in the error bank' },
    'ui.section.theory':    { ru: 'Теория', en: 'Theory' },
    'ui.section.trap':      { ru: 'Ловушка', en: 'Trap' },
    'ui.section.algorithm': { ru: 'Алгоритм / пример', en: 'Method / worked example' },
    'ui.lesson.solveTopic': { ru: 'Решать вопросы по теме «{topic}»', en: 'Solve questions on “{topic}”' },
    /* The unit lives in the string, so it can never leak: ru/mix «мин», en «min». */
    'ui.readTime':          { ru: '≈ {n} мин', en: '≈ {n} min' },

    /* ---- ui.js: New Year greeting (seasonal dialog) ---- */
    'ny.greet.title':    { ru: 'С наступающим Новым годом!', en: 'Happy New Year!' },
    'ny.greet.titleNew': { ru: 'С Новым годом!', en: 'Happy New Year!' },
    'ny.greet.body':     { ru: 'Сестрёнка, поздравляю с праздником! 🎄 Пусть ЕНТ сдаётся легко и спокойно, а экзамен в Cardiff — на отличный балл. Учись в своём ритме, отдыхай без чувства вины — ты умница, всё получится!', en: 'Sister, congratulations — happy holidays! May the ENT go smoothly and the Cardiff exam bring a great score. Study at your own pace, rest without guilt — you will do great!' },
    'ny.greet.close':    { ru: 'Понятно', en: 'Got it!' },

    /* ---- app.js: PLAN ---- */
    'ap.plan.title':     { ru: 'План подготовки · 5 недель', en: 'Preparation plan · 5 weeks' },
    'ap.plan.subtitle':  { ru: 'Critical Thinking ≈ 70% времени, Mathematics ≈ 30%. Дедлайн — 1 февраля 2027.',
                           en: 'Critical Thinking ≈ 70% of your time, Mathematics ≈ 30%. Deadline: 1 February 2027.' },
    'ap.stat.toExam':    { ru: 'До экзамена', en: 'Until the exam' },
    'ap.stat.days':      { ru: 'дн.', en: 'days' },
    'ap.stat.deadline':  { ru: 'дедлайн 1 февраля 2027', en: 'deadline 1 February 2027' },
    'ap.stat.planDone':  { ru: 'План пройден', en: 'Plan completed' },
    'ap.stat.ofDays':    { ru: '{d} из {t} дней', en: '{d} of {t} days' },
    'ap.stat.ctAcc':     { ru: 'Точность CT', en: 'CT accuracy' },
    'ap.stat.mathAcc':   { ru: 'Точность Math', en: 'Math accuracy' },
    'ap.stat.ofAnswers': { ru: '{c} из {a} {w}', en: '{c} of {a} {w}' },
    'ap.stat.noData':    { ru: 'нет данных', en: 'no data yet' },
    'ap.stat.bank':      { ru: 'Банк ошибок', en: 'Error bank' },
    'ap.stat.unsolved':  { ru: 'нерешённых вопросов', en: 'unresolved questions' },
    'ap.stat.allDone':   { ru: 'всё освоено', en: 'everything mastered' },
    'ap.week.focus':     { ru: 'Фокус недели:', en: 'This week’s focus:' },
    'ap.week.done':      { ru: 'завершено', en: 'done' },
    'ap.week.word':      { ru: 'нед', en: 'wk' },
    'ap.day.minutes':    { ru: '≈{n} мин', en: '~{n} min' },
    'ap.day.lessonBtn':  { ru: 'Конспект', en: 'Notes' },
    'ap.day.solveTest':  { ru: 'Решить тест по теме', en: 'Solve the topic test' },
    'ap.day.checkAria':  { ru: 'Отметить «{label}» выполненным', en: 'Mark “{label}” as done' },
    'ap.plan.reset':     { ru: 'Сбросить весь прогресс', en: 'Reset all progress' },
    'ap.plan.resetAsk':  { ru: 'Сбросить весь прогресс? Отметки дней, Банк ошибок, статистика и симуляторы будут очищены.',
                           en: 'Reset all progress? Day ticks, the Error Bank, statistics and mocks will be cleared.' },
    'ap.plan.resetDone': { ru: 'Прогресс сброшен', en: 'Progress reset' },
    /* '{w}' = the counted noun in its right form (see WORD_FORMS / wordForm
       below); t() fills it automatically from the count in vars. */
    'ap.plan.blocks':    { ru: '{n} {w}', en: '{n} {w}' },
    'ap.plan.traps':     { ru: '{n} {w}', en: '{n} {w}' },

    /* ---- app.js: LESSONS ---- */
    'ap.lessons.title':    { ru: 'Конспекты и шпаргалки', en: 'Notes and cheat sheets' },
    'ap.lessons.subtitle': { ru: 'Теория на русском с английскими терминами. Формулы — KaTeX.',
                             en: 'Theory with the key terms kept in English. Formulas via KaTeX.' },
    'ap.lessons.filterAll':{ ru: 'Все', en: 'All' },
    'ap.lessons.filterTopic':{ ru: 'Тема', en: 'Topic' },
    'ap.lessons.ct':       { ru: 'Critical Thinking', en: 'Critical Thinking' },
    'ap.lessons.math':     { ru: 'Mathematics', en: 'Mathematics' },
    'ap.lessons.open':     { ru: 'Открыть', en: 'Open' },
    'ap.lessons.emptyT':   { ru: 'Здесь пока пусто', en: 'Nothing here yet' },
    'ap.lessons.emptyS':   { ru: 'Добавь конспекты в data/lessons.js.', en: 'Add notes to data/lessons.js.' },

    /* ---- app.js: RESOURCES (библиотека и видео) ---- */
    'res.title':        { ru: 'Библиотека и видео', en: 'Library and videos' },
    'res.subtitle':     { ru: 'Видеоразборы, книги, past papers и порталы — всё, что нужно к 1 фев.',
                          en: 'Video walkthroughs, books, past papers and portals — everything for 1 Feb.' },
    'res.sectionVideo': { ru: 'Видеоразборы', en: 'Video walkthroughs' },
    'res.sectionBooks': { ru: 'Книги, тесты и порталы', en: 'Books, papers and portals' },
    'res.filterSubject':{ ru: 'Предмет', en: 'Subject' },
    'res.filterType':   { ru: 'Тип', en: 'Type' },
    'res.filterAll':    { ru: 'Все', en: 'All' },
    'res.filterCt':     { ru: 'Critical Thinking', en: 'Critical Thinking' },
    'res.filterMath':   { ru: 'Mathematics', en: 'Mathematics' },
    'res.filterVideo':  { ru: 'Видео', en: 'Videos' },
    'res.filterBooks':  { ru: 'Книги и тесты', en: 'Books & papers' },
    'res.watchHere':    { ru: 'Смотреть здесь', en: 'Watch here' },
    'res.openYouTube':  { ru: 'Открыть на YouTube', en: 'Open on YouTube' },
    'res.open':         { ru: 'Открыть', en: 'Open' },
    'res.hide':         { ru: 'Свернуть видео', en: 'Hide the video' },
    'res.empty':        { ru: 'Здесь пока пусто', en: 'Nothing here yet' },
    'res.emptySub':     { ru: 'Смени фильтр — или добавь ресурсы в data/resources.js.',
                          en: 'Change the filter — or add resources to data/resources.js.' },
    'res.badgePdf':     { ru: 'PDF', en: 'PDF' },
    'res.badgeArchive': { ru: 'Archive', en: 'Archive' },
    'res.badgePortal':  { ru: 'Portal', en: 'Portal' },
    'res.badgeVideo':   { ru: 'Video', en: 'Video' },
    'res.playAria':     { ru: 'Смотреть видео', en: 'Play the video' },
    'res.itemsN':       { ru: '{n} {w}', en: '{n} {w}' },

    /* ---- app.js: ERRORS / REPORT ---- */
    'ap.errors.title':     { ru: 'Банк ошибок и отчёт', en: 'Error bank and report' },
    'ap.errors.subtitle':  { ru: 'Нерешённые вопросы, работа над ошибками и выгрузка для тренера.',
                             en: 'Unresolved questions, error drills and the file for your tutor.' },
    'ap.errors.run':       { ru: 'Работа над ошибками', en: 'Error drill' },
    'ap.errors.wrongN':    { ru: '{w}: {n}', en: 'wrong: {n}' },
    'ap.errors.breakdown': { ru: 'Разбор', en: 'Breakdown' },
    'ap.errors.solve':     { ru: 'Решить', en: 'Solve' },
    'ap.errors.mastered':  { ru: 'Освоено — удалить', en: 'Mastered — remove' },
    'ap.errors.streak2':   { ru: '{n} верных подряд ✓', en: '{n} correct in a row ✓' },
    'ap.errors.streak1':   { ru: '1 верный подряд — ещё один и уйдёт', en: '1 correct — one more and it leaves' },
    'ap.errors.bankT':     { ru: 'Банк ошибок пуст', en: 'The error bank is empty' },
    'ap.errors.bankS':     { ru: 'Здесь появятся вопросы, где ты ошиблась. Прогони тренажёр или симулятор — и они придут.',
                             en: 'Questions you get wrong will collect here. Run the trainer or a mock and they will appear.' },
    'ap.errors.openTrainer':{ ru: 'Открыть тренажёр', en: 'Open the trainer' },
    'ap.errors.unsolved':  { ru: 'Нерешённые вопросы', en: 'Unresolved questions' },
    'ap.errors.byTopic':   { ru: 'Точность по темам', en: 'Accuracy by topic' },
    'ap.errors.weakFirst': { ru: 'От слабых к сильным', en: 'Weakest first' },
    'ap.errors.noTopicData':{ ru: 'Пока нет данных — реши несколько вопросов.', en: 'No data yet — solve a few questions.' },
    'ap.errors.coach':     { ru: 'Отчёт тренеру', en: 'Report for your tutor' },
    'ap.errors.download':  { ru: 'Скачать отчёт (.txt)', en: 'Download report (.txt)' },
    'ap.errors.copy':      { ru: 'Скопировать для тренера', en: 'Copy for your tutor' },
    'ap.errors.showReport':{ ru: 'Показать текст отчёта', en: 'Show the report text' },
    'ap.errors.simulators':{ ru: 'Симуляторы', en: 'Mocks' },
    'ap.errors.noMocks':   { ru: 'Пока не проводились. Вкладка «Симулятор».', en: 'None yet. Use the Simulator tab.' },
    'ap.errors.mocksTotal':{ ru: 'Попыток всего:', en: 'Attempts total:' },
    'ap.errors.mocksBest': { ru: 'Лучший результат:', en: 'Best result:' },
    'ap.errors.mocksLast': { ru: 'Последний:', en: 'Most recent:' },
    'ap.errors.toastTopic':{ ru: 'Теперь решай вопросы темы «{topic}»', en: 'Now solve questions on “{topic}”' },
    'ap.errors.toastMastered':{ ru: 'Вопрос помечен как освоенный', en: 'Question marked as mastered' },

    /* ---- trainer: setup ---- */
    'tr.setup.title':    { ru: 'Тренажёр по темам', en: 'Topic trainer' },
    'tr.setup.subtitle': { ru: 'Мгновенный разбор каждого варианта. Время на вопрос показывается, но не ограничивает.',
                           en: 'Instant feedback on every option. Time is shown but not enforced.' },
    'tr.setup.mixed':    { ru: 'Смешанный набор тем', en: 'Mixed topic set' },
    'tr.setup.step1':    { ru: '1. Выбери предмет', en: '1. Pick a subject' },
    'tr.setup.step2':    { ru: '2. Выбери тему', en: '2. Pick a topic' },
    /* The surrounding «(…)» is added by trainer.js — the string must not
       carry its own brackets, or the caption renders «((или…))». */
    'tr.setup.step2Hint':{ ru: 'или оставь «Все темы»', en: 'or leave it on “All topics”' },
    'tr.setup.start':    { ru: 'Начать тренировку', en: 'Start training' },
    'tr.setup.queueN':   { ru: 'В очереди: {n} {w}', en: 'Queued: {n} {w}' },
    'tr.setup.queueEmpty':{ ru: 'По этим фильтрам вопросов нет', en: 'No questions match these filters' },
    'tr.setup.errorRun': { ru: 'Работа над ошибками', en: 'Error drill' },
    'tr.subject.ct':     { ru: 'Critical Thinking', en: 'Critical Thinking' },
    'tr.subject.ct.desc':{ ru: 'Assumptions, causal flaws, logic, analogies', en: 'Assumptions, causal flaws, logic, analogies' },
    'tr.subject.math':   { ru: 'Mathematics', en: 'Mathematics' },
    'tr.subject.math.desc':{ ru: 'Algebra, logs, combinatorics — без калькулятора', en: 'Algebra, logs, combinatorics — no calculator' },
    'tr.toast.bankEmpty':{ ru: 'Банк ошибок пуст', en: 'The error bank is empty' },
    'tr.toast.noQuestions':{ ru: 'По выбранным фильтрам нет вопросов', en: 'No questions match these filters' },
    'tr.toast.noTopics': { ru: 'По этим темам пока нет вопросов', en: 'No questions for these topics yet' },

    /* ---- trainer: question run ---- */
    'tr.q.settings':     { ru: 'Настройки', en: 'Settings' },
    'tr.q.settingsTip':  { ru: 'Настройки / сменить тему', en: 'Settings / change topic' },
    'tr.q.exitTip':      { ru: 'Выйти из тренажёра', en: 'Leave the trainer' },
    'tr.q.of':           { ru: 'Вопрос {i} из {n}', en: 'Question {i} of {n}' },
    'tr.q.errorMode':    { ru: 'работа над ошибками', en: 'error drill' },
    'tr.q.check':        { ru: 'Check Answer', en: 'Check Answer' },
    'tr.q.toBank':       { ru: 'В Банк ошибок', en: 'Add to error bank' },
    /* Label of the same button once the question IS in the bank (wrong
       answers are added automatically, manual adds flip the label too). */
    'tr.q.inBank':       { ru: 'Уже в Банке ошибок', en: 'Already in the Error Bank' },
    'tr.q.next':         { ru: 'Дальше', en: 'Next' },
    'tr.q.toResults':    { ru: 'К итогам', en: 'See results' },
    'tr.q.correct':      { ru: 'Верно!', en: 'Correct!' },
    'tr.q.wrong':        { ru: 'Неверно. Правильный ответ — {letter}.', en: 'Not quite. The right answer is {letter}.' },
    'tr.q.whyTraps':     { ru: 'Почему остальные — ловушки', en: 'Why the others are traps' },
    'tr.q.toastMastered':{ ru: 'Освоено — вопрос удалён из Банка ошибок', en: 'Mastered — removed from the Error Bank' },
    'tr.q.toastStreak':  { ru: 'Ещё один верный ответ — и вопрос уйдёт из ошибок', en: 'One more correct answer and it leaves the bank' },
    'tr.q.toastAdded':   { ru: 'Добавлено в Банк ошибок', en: 'Added to the Error Bank' },
    'tr.q.toastAlready': { ru: 'Уже в Банке ошибок', en: 'Already in the Error Bank' },
    'tr.q.toastAddManual':{ ru: 'Вопрос добавлен в Банк ошибок', en: 'Question added to the Error Bank' },

    /* ---- trainer: summary ---- */
    'tr.sum.title':      { ru: 'Тренировка завершена', en: 'Training complete' },
    'tr.sum.score':      { ru: '{c} из {t} верно · {p}%', en: '{c} of {t} correct · {p}%' },
    'tr.sum.mistakes':   { ru: 'Ошибки этой сессии', en: 'Mistakes in this session' },
    'tr.sum.perfect':    { ru: 'Ни одной ошибки — отлично!', en: 'No mistakes at all — excellent!' },
    'tr.sum.again':      { ru: 'Ещё раунд', en: 'Another round' },
    'tr.sum.toPlan':     { ru: 'К плану', en: 'Back to the plan' },
    'tr.sum.bank':       { ru: 'Банк ошибок', en: 'Error bank' },

    /* ---- exam: setup ---- */
    'ex.setup.title':    { ru: 'Симулятор экзамена', en: 'Exam simulator' },
    'ex.setup.subtitle': { ru: 'Полный прогон в реальных условиях: таймер, флажки, никаких подсказок.',
                           en: 'A full run under real conditions: a timer, flags and no hints.' },
    'ex.setup.how':      { ru: 'Как устроен прогон', en: 'How a run works' },
    'ex.setup.how1':     { ru: 'Общий таймер 60 минут. По итогам — экран с баллом, разборами и списком ошибок.',
                           en: 'One 60-minute timer. Afterwards you get a score, the breakdowns and the mistake list.' },
    'ex.setup.how2a':    { ru: 'Два прохода.', en: 'Two passes.' },
    'ex.setup.how2b':    { ru: ' Отвечай на то, что знаешь, сомнительное помечай флажком и возвращайся. Сетка вопросов показывает: синий — отвечено, жёлтый — флажок, серый — пусто.',
                           en: ' Answer what you know, flag the doubtful ones and come back. The grid shows: blue = answered, amber = flagged, grey = blank.' },
    'ex.setup.how3':     { ru: 'Ни подсказок, ни разборов до «Finish Exam» или истечения таймера.',
                           en: 'No hints and no explanations until you press Finish Exam or the timer runs out.' },
    'ex.setup.how4':     { ru: 'Все ошибки автоматически уходят в Банк ошибок.', en: 'Every mistake goes straight into the Error Bank.' },
    'ex.setup.history':  { ru: 'Прошлые попытки', en: 'Previous attempts' },
    'ex.setup.historyEmpty':{ ru: 'Пока нет попыток. Прогони симулятор — здесь появится динамика.',
                             en: 'No attempts yet. Run a mock and the trend will appear here.' },
    'ex.card.bankEnough':{ ru: 'В базе {a} вопросов — хватит на все {t}.', en: 'The bank holds {a} questions — enough for all {t}.' },
    'ex.card.bankShort': { ru: 'В базе только {a} из {t} — мок будет короче.', en: 'The bank holds only {a} of {t} — the mock will be shorter.' },
    'ex.card.best':      { ru: 'лучший: {s}/{t}', en: 'best: {s}/{t}' },
    'ex.card.oq':        { ru: 'Open Question: {n} на выбор, попадётся случайный.', en: 'Open Question: {n} to choose from, one is picked at random.' },
    'ex.card.start':     { ru: 'Начать', en: 'Start' },
    'ex.card.sub.ct':    { ru: '33 теста + Open Question', en: '33 tests + an Open Question' },
    'ex.card.sub.math':  { ru: '30 задач · без калькулятора', en: '30 problems · no calculator' },
    'ex.toast.noQuestions':{ ru: 'В базе нет вопросов по предмету {kind}', en: 'The bank has no {kind} questions' },
    'ex.toast.short':    { ru: 'В базе только {n} {w} по {kind} — мок короче настоящего', en: 'The bank holds only {n} {kind} {w} — this mock is shorter than the real one' },

    /* ---- exam: run ---- */
    'ex.run.question':   { ru: 'Вопрос {i}/{n}', en: 'Question {i}/{n}' },
    'ex.run.flag':       { ru: 'Flag', en: 'Flag' },
    'ex.run.finish':     { ru: 'Finish Exam', en: 'Finish Exam' },
    'ex.run.back':       { ru: 'Назад', en: 'Back' },
    'ex.run.clear':      { ru: 'Сбросить', en: 'Clear' },
    'ex.run.next':       { ru: 'Дальше', en: 'Next' },
    'ex.run.oq':         { ru: 'Open Question', en: 'Open Question' },
    'ex.run.toResults':  { ru: 'К итогам', en: 'See results' },
    'ex.run.flagged':    { ru: 'флажок', en: 'flagged' },
    'ex.run.noCalc':     { ru: 'Калькулятор и черновики запрещены — решай в уме или на полях.',
                           en: 'No calculator and no rough work — solve mentally or in the margin.' },
    'ex.run.ctTiming':   { ru: '<strong>45 минут на 33 теста + 15 минут на Open Question.</strong> Внимание на бланк: в тесте есть вопросы с 4 вариантами (A–D) и с 5 (A–E) — на реальном экзамене закрашенный кружок E в 4-вариантном вопросе обнуляется!',
                           en: '<strong>45 minutes for the 33 tests + 15 minutes for the Open Question.</strong> Watch the answer sheet: some tests offer 4 options (A–D) and some 5 (A–E) — shading E on a 4-option question voids it!' },
    'ex.run.nav':        { ru: 'Навигация', en: 'Navigation' },
    'ex.run.legendAnswered':{ ru: 'отвечено', en: 'answered' },
    'ex.run.legendFlagged': { ru: 'флажок / пропуск', en: 'flagged / skipped' },
    'ex.run.legendBlank':   { ru: 'неотвечено', en: 'not answered' },
    'ex.run.answeredOf':{ ru: 'Отвечено: {a} из {n}', en: 'Answered: {a} of {n}' },
    'ex.run.cp45':       { ru: '⏰ 45-я минута: освобождай время для Open Question — она идёт отдельно и весит много баллов.',
                           en: '⏰ 45 minutes in: free up time for the Open Question — it stands alone and carries heavy marks.' },
    'ex.run.cp45Toast':  { ru: '45 минут прошло. Осталось {n} вопросов — время на Open Question.',
                           en: '45 minutes gone. {n} questions still open — time for the Open Question.' },

    /* ---- exam: Open Question ---- */
    'ex.oq.recommended':{ ru: 'рекомендуется {n} мин', en: '{n} min recommended' },
    'ex.oq.yourAnswer': { ru: 'Твой ответ', en: 'Your answer' },
    'ex.oq.words':      { ru: '{n} {w}', en: '{n} {w}' },
    'ex.oq.advice':     { ru: 'рекомендация: 350–500 слов', en: 'recommended: 350–500 words' },
    'ex.oq.back':       { ru: 'Вернуться к вопросам', en: 'Back to the questions' },
    'ex.oq.placeholder':{ ru: 'Write your answer here…', en: 'Write your answer here…' },

    /* ---- state.js: coach report (.txt) ---- */
    'rep.title':      { ru: 'CARDIFF EXAM PREP — ОТЧЁТ ТРЕНЕРУ', en: 'CARDIFF EXAM PREP — TUTOR REPORT' },
    'rep.generated':  { ru: 'Сформирован: {d}', en: 'Generated: {d}' },
    'rep.deadline':   { ru: 'Дедлайн: 1 февраля 2027 · осталось {n} дн.', en: 'Deadline: 1 February 2027 · {n} days left' },
    'rep.s1':         { ru: '1. ПРОГРЕСС ПЛАНА', en: '1. PLAN PROGRESS' },
    'rep.daysDone':   { ru: '   Пройдено дней: {d} из {t} ({p}%)', en: '   Days completed: {d} of {t} ({p}%)' },
    'rep.week':       { ru: '   Неделя {n}: {d}/{t}', en: '   Week {n}: {d}/{t}' },
    'rep.s2':         { ru: '2. ТОЧНОСТЬ', en: '2. ACCURACY' },
    'rep.overall':    { ru: '   Общая точность:    {p}%', en: '   Overall accuracy:    {p}%' },
    'rep.avgTime':    { ru: '   Среднее время/вопрос: {v}', en: '   Average time per question: {v}' },
    'rep.totalAnswers':{ ru: '   Ответов всего: {n}', en: '   Answers total: {n}' },
    'rep.s3':         { ru: '3. ТОЧНОСТЬ ПО ТЕМАМ (от слабых к сильным)', en: '3. ACCURACY BY TOPIC (weakest first)' },
    'rep.noTopics':   { ru: '   (нет данных — нужны решения вопросов)', en: '   (no data yet — answer some questions)' },
    'rep.topicRow':   { ru: '   [{s}] {t}: {p}% ({c}/{a})', en: '   [{s}] {t}: {p}% ({c}/{a})' },
    'rep.s4':         { ru: '4. БАНК ОШИБОК — {n} нерешённых вопросов', en: '4. ERROR BANK — {n} unresolved questions' },
    'rep.bankEmpty':  { ru: '   Пусто — всё освоено.', en: '   Empty — everything is mastered.' },
    'rep.bankRow':    { ru: '   {i}. {id}{meta} — ошибок: {w}, верных подряд: {s}',
                        en: '   {i}. {id}{meta} — wrong: {w}, correct in a row: {s}' },
    'rep.bankMore':   { ru: '   ... и ещё {n}', en: '   ... and {n} more' },
    'rep.s5':         { ru: '5. СИМУЛЯТОРЫ ЭКЗАМЕНА (последние 6)', en: '5. EXAM MOCKS (the last 6)' },
    'rep.noMocks':    { ru: '   (ещё не проводились)', en: '   (none yet)' },
    'rep.best':       { ru: '   Лучший результат: {s}/{t} ({k})', en: '   Best result: {s}/{t} ({k})' },
    'rep.s6':         { ru: '6. ГДЕ НУЖНЫ НОВЫЕ ТЕСТЫ (слабые темы)', en: '6. WHERE NEW TESTS ARE NEEDED (weak topics)' },
    'rep.noWeak':     { ru: '   Пока нет тем с 2+ попытками.', en: '   No topic has 2+ attempts yet.' },
    'rep.weakRow':    { ru: '   {i}. [{s}] {t} — {p}%', en: '   {i}. [{s}] {t} — {p}%' },
    'rep.weakQs':     { ru: ' · вопросы: {ids}', en: ' · questions: {ids}' },
    'rep.footer':     { ru: 'Сгенерировано локально: Cardiff Exam Prep Trainer', en: 'Generated locally: Cardiff Exam Prep Trainer' },
    'rep.oqWords':    { ru: 'OQ {n} {w}', en: 'OQ {n} {w}' },
    'rep.of':         { ru: 'из {t}', en: 'of {t}' },

    /* ---- exam: results ---- */
    'ex.res.title':     { ru: '{title} — завершён', en: '{title} — complete' },
    'ex.res.timeout':   { ru: 'Таймер истёк — работа остановлена. ', en: 'The timer ran out — the paper was stopped. ' },
    'ex.res.spent':     { ru: 'Затрачено {used} из 60 мин', en: '{used} of the 60 minutes used' },
    'ex.res.oqWords':   { ru: ' · Open Question: {n} {w}', en: ' · Open Question: {n} {w}' },
    'ex.res.score':     { ru: 'Балл', en: 'Score' },
    'ex.res.accuracy':  { ru: 'Точность', en: 'Accuracy' },
    'ex.res.time':      { ru: 'Время', en: 'Time' },
    'ex.res.limit':     { ru: 'лимит 60 мин', en: '60-minute limit' },
    'ex.res.bank':      { ru: 'В Банк ошибок', en: 'To the Error Bank' },
    'ex.res.autoAdded': { ru: 'автодобавлено', en: 'added automatically' },
    'ex.res.correct':   { ru: '{p}% верно', en: '{p}% correct' },
    'ex.res.scoreOf':   { ru: '{c} из {t}', en: '{c} of {t}' },
    'ex.res.result':    { ru: 'Результат', en: 'Result' },
    'ex.res.oqModel':   { ru: 'Эталонный разбор Open Question', en: 'Model answer for the Open Question' },
    'ex.res.yourAnswer':{ ru: 'Твой ответ ({n} {w})', en: 'Your answer ({n} {w})' },
    'ex.res.openFull':  { ru: 'Открыть полный разбор', en: 'Open the full breakdown' },
    'ex.res.mistakes':  { ru: 'Ошибки', en: 'Mistakes' },
    'ex.res.allInBank': { ru: 'все в Банке ошибок', en: 'all in the Error Bank' },
    'ex.res.perfect':   { ru: 'Ни одной ошибки 🎉', en: 'A clean paper 🎉' },
    'ex.res.perfectSub':{ ru: 'Идеальный прогон.', en: 'A flawless run.' },
    'ex.res.again':     { ru: 'Пройти заново', en: 'Take it again' },
    'ex.res.errorRun':  { ru: 'Работа над ошибками', en: 'Error drill' },
    'ex.res.report':    { ru: 'Отчёт тренеру', en: 'Report for your tutor' }
  };

  /**
   * Interface string.
   * @param {string} key
   * @param {Object} [vars] — replaces {name} placeholders
   * @returns {string} the key itself when unknown (visible while translating)
   */
  function t(key, vars) {
    var e = STRINGS[key];
    var v;
    if (e == null) return key;
    if (typeof e === 'string') return vars ? interpolate(e, vars) : e;
    var lang = getLang();
    v = lang === 'en' ? (e.en || e.ru) : (e.ru || e.mix || e.en);
    if (v == null) return key;
    // Counted labels carry a {w} placeholder; fill it from the count in vars.
    return interpolate(String(v), withWord(key, v, vars));
  }

  function interpolate(s, vars) {
    return s.replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] != null ? String(vars[k]) : m;
    });
  }

  /* ================= word forms (plurals) ================= */

  /**
   * Noun forms for counted labels («{n} {w}» strings). RU has three forms
   * (1 / 2–4 / 5+), EN two (1 / 2+); MIX follows the Russian forms, like
   * every other interface string. `v` names the vars field that carries the
   * count when it is not `n` (e.g. «{c} из {a} …» pluralises on `a`).
   */
  var WORD_FORMS = {
    'ap.plan.blocks':    { ru: ['блок', 'блока', 'блоков'],      en: ['block', 'blocks'] },
    'ap.plan.traps':     { ru: ['ловушка', 'ловушки', 'ловушек'], en: ['trap', 'traps'] },
    'res.itemsN':        { ru: ['позиция', 'позиции', 'позиций'], en: ['item', 'items'] },
    'tr.setup.queueN':   { ru: ['вопрос', 'вопроса', 'вопросов'], en: ['question', 'questions'] },
    'ap.stat.ofAnswers': { v: 'a', ru: ['ответ', 'ответа', 'ответов'], en: ['answer', 'answers'] },
    'ap.errors.wrongN':  { ru: ['ошибка', 'ошибки', 'ошибок'],   en: ['wrong', 'wrong'] },
    'ex.toast.short':    { ru: ['вопрос', 'вопроса', 'вопросов'], en: ['question', 'questions'] },
    'ex.oq.words':       { ru: ['слово', 'слова', 'слов'],       en: ['word', 'words'] },
    'rep.oqWords':       { ru: ['слово', 'слова', 'слов'],       en: ['word', 'words'] },
    'ex.res.oqWords':    { ru: ['слово', 'слова', 'слов'],       en: ['word', 'words'] },
    'ex.res.yourAnswer': { ru: ['слово', 'слова', 'слов'],       en: ['word', 'words'] }
  };

  /**
   * The correctly inflected noun for a count — the same mechanism the trap
   * counter always used, now shared by every card/meta label:
   * RU 1 блок / 2–4 блока / 5+ блоков (11–14 → «блоков», 21 → «блок»),
   * EN 1 block / 2+ blocks.
   *
   * @param {number} n     the count
   * @param {Object} forms { ru: [one, few, many], en: [one, many] }
   * @returns {string}
   */
  function wordForm(n, forms) {
    n = Math.abs(Math.round(Number(n) || 0));
    if (getLang() === 'en') return n === 1 ? forms.en[0] : forms.en[1];
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return forms.ru[0];
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return forms.ru[1];
    return forms.ru[2];
  }

  /**
   * Fill the {w} placeholder of a count string from the count carried in
   * `vars`, so every existing t(key, { n: … }) call site pluralises by
   * itself. Returns a copy — the caller's vars object is left untouched.
   */
  function withWord(key, v, vars) {
    var f = WORD_FORMS[key];
    if (!f || vars == null || vars.w != null) return vars;
    if (String(v).indexOf('{w}') === -1) return vars;
    var cn = vars[f.v || 'n'];
    if (cn == null) return vars;
    var out = {};
    for (var k in vars) {
      if (Object.prototype.hasOwnProperty.call(vars, k)) out[k] = vars[k];
    }
    out.w = wordForm(cn, f);
    return out;
  }

  /* ================= record helpers ================= */

  /**
   * Explanation may arrive in two shapes across the data files:
   *   A) { correct, distractors }                 — flat (week1, boost files)
   *   B) { ru|en|mix: { correct, distractors } }  — per-language (week2+)
   * Normalise to shape A for the active language before resolving.
   */
  function pickExplanation(ex) {
    if (!ex) return { correct: '', distractors: [] };
    if (hasLangKeys(ex)) {
      var lang = getLang();
      // B: the language key wraps the whole record.
      if (ex[lang] && typeof ex[lang] === 'object') ex = ex[lang];
      else if (ex.mix) ex = ex.mix;
      else if (ex.en) ex = ex.en;
      else if (ex.ru) ex = ex.ru;
    }
    return {
      correct: L(ex.correct),
      distractors: L(ex.distractors || [], 'text')
    };
  }

  /** Question, resolved for the current language. */
  function Lq(q) {
    if (!q) return null;
    var ex = pickExplanation(q.explanation);
    return {
      id: q.id,
      subject: q.subject,
      topic: L(q.topic),
      difficulty: q.difficulty,
      isMock: q.isMock,
      question: L(q.question, 'question'),
      options: L(q.options, 'question'),
      correctIndex: q.correctIndex,
      explanation: ex
    };
  }

  /** Lesson, resolved for the current language. */
  function Ll(lesson) {
    if (!lesson) return null;
    return {
      id: lesson.id,
      subject: lesson.subject,
      topic: L(lesson.topic),
      readTime: L(lesson.readTime),
      title: L(lesson.title),
      summary: L(lesson.summary),
      sections: (lesson.sections || []).map(function (s) {
        return { type: s.type, title: L(s.title), content: L(s.content) };
      })
    };
  }

  /** Roadmap week, resolved for the current language. */
  function Lw(week) {
    if (!week) return null;
    return {
      id: week.id,
      week: week.week,
      title: L(week.title),
      subtitle: L(week.subtitle),
      focus: L(week.focus),
      days: week.days || []
    };
  }

  /** Roadmap day, resolved for the current language. */
  function Ld(day) {
    if (!day) return null;
    return {
      id: day.id,
      label: L(day.label),
      subject: day.subject,
      topic: L(day.topic),
      task: L(day.task),
      estMin: day.estMin,
      lessons: day.lessons || [],
      // Tags travel through the DOM as data-*, so resolve them too.
      questionTags: L(day.questionTags || [], 'text')
    };
  }

  /** Open-ended essay prompt, resolved for the current language. */
  function Loq(o) {
    if (!o) return null;
    return {
      id: o.id,
      title: L(o.title),
      prompt: L(o.prompt),
      modelAnswer: L(o.modelAnswer),
      timeRecommendedMin: o.timeRecommendedMin
    };
  }

  /* ================= exports ================= */

  global.CDPi18n = {
    LANGS: LANGS,
    DEFAULT_LANG: DEFAULT_LANG,
    getLang: getLang,
    setLang: setLang,
    onChange: onChange,
    notify: notify,
    t: t,
    wordForm: wordForm,
    WORD_FORMS: WORD_FORMS,
    L: L,
    Lq: Lq,
    Ll: Ll,
    Lw: Lw,
    Ld: Ld,
    Loq: Loq,
    /* exposed for tests and diagnostics */
    strings: STRINGS,
    hasLangKeys: hasLangKeys
  };
})(window);