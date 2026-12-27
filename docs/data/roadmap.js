/* ============================================================
   data/roadmap.js — 5-недельный план подготовки к экзамену
   Cardiff University Kazakhstan (Critical Thinking + Mathematics)
   Deadline: 2027-02-01

   Структура: 5 недель × (6 рабочих дней + 1 день отдыха).
   Принцип: от лёгкого к сложному. Неделя 1 — «быстрые победы»
   (самые лёгкие баллы), к Неделе 5 — боевые симуляции.

   subject: "CT" | "Math" | "CT + Math" (смешанные дни) | "Rest"
   CT ≈ 70% учебного времени, Math ≈ 30%.
   ============================================================ */
(function () {
  var D = window.CARDIFF_DATA;

  /* ---------- helper: день отдыха ---------- */
  function restDay(id, label, task) {
    return {
      id: id,
      label: label,
      subject: "Rest",
      lessons: [],
      questionTags: [],
      task: task,
      estMin: 0
    };
  }

  /* ============================================================
     НЕДЕЛЯ 1 — «Быстрые победы» (самые лёгкие баллы)
     ============================================================ */
  D.roadmap.push({
    id: "w1",
    week: 1,
    title: "Быстрые победы",
    subtitle: "Самые лёгкие баллы: нейтральность, ловушки чисел, устный счёт",
    focus: "Темы, которые даются быстрее всего и уже несут баллы на экзамене. Никакой тяжёлой логики — только узнавание паттернов.",
    days: [
      {
        id: "w1-d1",
        label: "Нейтральность заголовков и формулировок",
        subject: "CT",
        topic: "Tone & Neutrality",
        lessons: ["w1-ct-1"],
        questionTags: ["Tone & Neutrality"],
        task: "Научиться вычёркивать эмоциональные варианты за 20 секунд. Прочитать конспект и решить все 6 вопросов темы — они должны уйти на «уверенно верно».",
        estMin: 30
      },
      {
        id: "w1-d2",
        label: "Ловушки графиков, среднее vs медиана, база процента",
        subject: "CT",
        topic: "Data & Number Traps",
        lessons: ["w1-ct-2"],
        questionTags: ["Data & Number Traps"],
        task: "Четыре приёма манипуляции числами: обрезанная ось, mean vs median, per capita, база процента. 9 вопросов темы.",
        estMin: 40
      },
      {
        id: "w1-d3",
        label: "Быстрый счёт без калькулятора: ФСУ и дроби",
        subject: "Math",
        topic: "Mental Algebra",
        lessons: ["w1-m-1", "w5m-lesson-1"],
        questionTags: ["Mental Algebra"],
        task: "Разность квадратов и её четвёртая степень, многоэтажные дроби методом раскрутки. Боевой буст: корни $\\sqrt[4]{x}$ и группировка дробей. Все задачи решаются в уме.",
        estMin: 35
      },
      {
        id: "w1-d4",
        label: "Простые контрпримеры и выбор критерия оценки",
        subject: "CT",
        topic: "Counterexamples & Criteria",
        lessons: ["w1-ct-3"],
        questionTags: ["Counterexamples & Criteria"],
        task: "Один контрпример рушит утверждение «All X are Y». Плюс таблицы решений с приоритетами. 7 вопросов.",
        estMin: 30
      },
      {
        id: "w1-d5",
        label: "Быстрые баллы: проценты, $f(a+1)$, $f^{-1}(x)$, 3D-векторы",
        subject: "Math",
        topic: "Quick Math Wins",
        lessons: ["w1-m-2"],
        questionTags: ["Quick Math Wins"],
        task: "Четыре типа задач, которые решаются в две строчки: последовательные проценты, подстановка в функцию, обратная функция, перпендикулярные векторы.",
        estMin: 35
      },
      {
        id: "w1-d6",
        label: "Закрепление Недели 1 — смешанный тест на скорость",
        subject: "CT + Math",
        topic: "",
        lessons: [],
        questionTags: ["Tone & Neutrality", "Data & Number Traps", "Mental Algebra",
                       "Counterexamples & Criteria", "Quick Math Wins"],
        task: "Все вопросы Недели 1 вперемешку, на время: цель — 45 секунд на вопрос. Ошибки автоматически уходят в Банк ошибок.",
        estMin: 55
      },
      restDay("w1-d7", "День отдыха",
        "Новых тем нет. По желанию — прогнать Банк ошибок за неделю или просто перечитать конспекты. Отдых тоже часть плана.")
    ]
  });

  /* ============================================================
     НЕДЕЛЯ 2 — «Скелет аргумента, эксперименты и базовая алгебра»
     ============================================================ */
  D.roadmap.push({
    id: "w2",
    week: 2,
    title: "Скелет аргумента, эксперименты и базовая алгебра",
    subtitle: "Premise → Conclusion, допущения, прогрессии, проверка доказательств",
    focus: "Переход от «узнать ловушку» к «разобрать аргумент по частям». Самая тестируемая неделя CT.",
    days: [
      {
        id: "w2-d8",
        label: "Структура аргумента (Premise → Conclusion) и слова-ловушки C1",
        subject: "CT",
        topic: "Argument Structure",
        lessons: ["w2-ct-1"],
        questionTags: ["Argument Structure"],
        task: "Индикаторы вывода (therefore, thus, so) и как не спутать посылку с выводом. Ловушки в формулировках вопросов.",
        estMin: 45
      },
      {
        id: "w2-d9",
        label: "Скрытые допущения (Assumptions) и Тест отрицания",
        subject: "CT",
        topic: "Assumptions",
        lessons: ["w2-ct-2", "ct-1"],
        questionTags: ["Assumptions"],
        task: "Negation Test: отрицаем вариант → вывод рассыпался? Тогда это necessary assumption. 2 вопроса из банка.",
        estMin: 45
      },
      {
        id: "w2-d10",
        label: "Арифметическая и геометрическая прогрессии",
        subject: "Math",
        topic: "Progressions",
        lessons: ["w2-math-1"],
        questionTags: ["Progressions"],
        task: "$a_n = a_1 + (n-1)d$ и $a_n = a_1 q^{n-1}$, сумма n членов. Считать в уме через разложение на множители.",
        estMin: 45
      },
      {
        id: "w2-d11",
        label: "Усиление/ослабление вывода и честный эксперимент",
        subject: "CT",
        topic: "Evaluating Evidence",
        lessons: ["w2-ct-3"],
        questionTags: ["Evaluating Evidence"],
        task: "Вопросы «which most strengthens / weakens». Что делает эксперимент честным: контрольная группа, рандомизация, слепой метод.",
        estMin: 50
      },
      {
        id: "w2-d12",
        label: "Степени и базовые логарифмы",
        subject: "Math",
        topic: "Logs & Powers",
        lessons: ["w2-math-2", "math-2"],
        questionTags: ["Logs & Powers", "Logarithms"],
        task: "Свойства степеней и три свойства логарифма. Якорные значения: $\\log_2 8 = 3$, $\\log_{10} 100 = 2$.",
        estMin: 45
      },
      {
        id: "w2-d13",
        label: "Мини-пробник по темам Недели 2",
        subject: "CT + Math",
        topic: "",
        lessons: [],
        questionTags: ["Argument Structure", "Assumptions", "Progressions",
                       "Evaluating Evidence", "Logs & Powers"],
        task: "Смешанный пробник на 60 минут по всем темам Недели 2 (30 вопросов недели + вопросы с теми же темами из других недель). Замерить точность по каждой теме отдельно.",
        estMin: 65
      },
      restDay("w2-d14", "День отдыха",
        "Новых тем нет. По желанию — работа над ошибками недели. Выписать своими словами 2–3 свои главные ловушки.")
    ]
  });

  /* ============================================================
     НЕДЕЛЯ 3 — «Главные ловушки теста: причинность, логика и ОДЗ»
     ============================================================ */
  D.roadmap.push({
    id: "w3",
    week: 3,
    title: "Главные ловушки теста: причинность, логика и ОДЗ",
    subtitle: "Correlation ≠ causation, смещение выборки, формальная логика, ОДЗ",
    focus: "Самые коварные типы заданий. Здесь теряется больше всего баллов — и здесь же их больше всего выигрывают.",
    days: [
      {
        id: "w3-d15",
        label: "Корреляция vs Причинность и обратная причинность",
        subject: "CT",
        topic: "Causal Flaws",
        lessons: ["w3-ct-1", "ct-2"],
        questionTags: ["Causal Flaws"],
        task: "Шесть типов причинно-следственных дефектов. Reverse causation и common cause — самые частые.",
        estMin: 50
      },
      {
        id: "w3-d16",
        label: "Смещение выборки, третья переменная и контрольная группа",
        subject: "CT",
        topic: "Sampling & Controls",
        lessons: ["w3-ct-2"],
        questionTags: ["Sampling & Controls"],
        task: "Sampling bias, малая выборка, самоотчёт, третья переменная. Как эти дефекты ломают вывод о популяции.",
        estMin: 45
      },
      {
        id: "w3-d17",
        label: "Логарифмические неравенства (ОДЗ!) и модули",
        subject: "Math",
        topic: "Inequalities & Modulus",
        lessons: ["w3-math-1"],
        questionTags: ["Inequalities & Modulus"],
        task: "ОДЗ: $\\log_b x$ существует только при $x > 0$. Модуль раскрывается через два случая. Проверка каждого корня.",
        estMin: 50
      },
      {
        id: "w3-d18",
        label: "Силлогизмы, условия «unless» и множества",
        subject: "CT",
        topic: "Formal Logic",
        lessons: ["w3-ct-3"],
        questionTags: ["Formal Logic", "Logic"],
        task: "Валидность vs strength, modus ponens / tollens, affirming the consequent. «A unless B» как логическая связка.",
        estMin: 50
      },
      {
        id: "w3-d19",
        label: "Логические сетки и «рыцари/лжецы»",
        subject: "CT",
        topic: "Logic Puzzles",
        lessons: ["w3-ct-4"],
        questionTags: ["Logic Puzzles"],
        task: "Таблицы соответствий и метод предположения с проверкой на противоречие. Учиться не тонуть в переборах.",
        estMin: 50
      },
      {
        id: "w3-d20",
        label: "Геометрия (30-60-90, высота) и тригонометрия",
        subject: "Math",
        topic: "Geometry & Trig",
        lessons: ["w3-math-2"],
        questionTags: ["Geometry & Trig"],
        task: "Пропорции в специальных треугольниках (30-60-90, 45-45-90), высота как биссектриса, синус/косинус без калькулятора.",
        estMin: 50
      },
      restDay("w3-d21", "День отдыха",
        "Новых тем нет. Тяжёлая неделя — восстановись. По желанию: 5 вопросов из Банка ошибок на лёгкие темы.")
    ]
  });

  /* ============================================================
     НЕДЕЛЯ 4 — «Рывок: Open Question и комбинаторика»
     ============================================================ */
  D.roadmap.push({
    id: "w4",
    week: 4,
    title: "Рывок: Open Question (тай-брейкер) и комбинаторика",
    subtitle: "Эссе на 20 баллов, подсчёт вариантов, оптимизация, темп",
    focus: "Open Question — самый недооценённый блок: 20 баллов за 12 минут при готовой структуре.",
    days: [
      {
        id: "w4-d22",
        label: "Open Question: матрица 20 баллов за 12 минут",
        subject: "CT",
        topic: "Open Question",
        lessons: ["w4-ct-1"],
        questionTags: ["Open Question"],
        task: "Разобрать критерии оценки и собрать жёсткий каркас ответа: тезис → расчёт → допущения → контрдовод. Таймер на 12 минут.",
        estMin: 50
      },
      {
        id: "w4-d23",
        label: "Комбинаторика и вероятность (перестановки, сочетания, «хотя бы»)",
        subject: "Math",
        topic: "Combinatorics",
        lessons: ["w4-math-1", "math-3"],
        questionTags: ["Combinatorics"],
        task: "$P(n,r)$ vs $C(n,r)$ и когда что. Приём complement для задач «хотя бы один».",
        estMin: 50
      },
      {
        id: "w4-d24",
        label: "Практика Open Question + микс из формата TSA",
        subject: "CT",
        topic: "TSA Mixed",
        lessons: ["w4-ct-2"],
        questionTags: ["TSA Mixed", "Open Question"],
        task: "Написать полный ответ на Open Question по таймеру, затем сверить с эталоном и чеклистом критериев.",
        estMin: 55
      },
      {
        id: "w4-d25",
        label: "Задачи на максимум прибыли (парабола) и турниры",
        subject: "Math",
        topic: "Optimization & Logic Math",
        lessons: ["w4-math-2"],
        questionTags: ["Optimization & Logic Math"],
        task: "Вершина параболы $x = -\\frac{b}{2a}$ как максимум прибыли. Задачи на расписание матчей и раунды.",
        estMin: 50
      },
      {
        id: "w4-d26",
        label: "Отработка темпа: 33 вопроса за 45 минут + бланк A-D vs A-E",
        subject: "CT",
        topic: "",
        lessons: ["w2-ct-1", "w2-ct-2", "w3-ct-1"],
        questionTags: ["Argument Structure", "Assumptions", "Causal Flaws", "Formal Logic"],
        task: "Ровно 80 секунд на вопрос. Отдельно потренироваться на бланках с 4 и с 5 вариантами — ловиться на «лишней» опции E.",
        estMin: 50
      },
      {
        id: "w4-d27",
        label: "Стратегия двух проходов: 30 задач за 60 минут без черновиков",
        subject: "Math",
        topic: "",
        lessons: ["w2-math-1", "w2-math-2", "w3-math-1", "w4-math-1"],
        questionTags: ["Progressions", "Logs & Powers", "Inequalities & Modulus", "Combinatorics"],
        task: "Первый проход — только то, что видно сразу; флажок на сомнительное; второй проход — по флажкам. Вкладка «Симулятор» это эмулирует.",
        estMin: 65
      },
      restDay("w4-d28", "День отдыха",
        "Новых тем нет. Перед боевой неделей — выспаться. По желанию: выгрузка отчёта тренеру.")
    ]
  });

  /* ============================================================
     НЕДЕЛЯ 5 — «Боевые симуляции и шлифовка»
     ============================================================ */
  D.roadmap.push({
    id: "w5",
    week: 5,
    title: "Боевые симуляции и шлифовка",
    subtitle: "Полные моки, закрытие Банка ошибок, лёгкое повторение",
    focus: "Никаких новых тем. Только темп, уверенность и уборка глупых потерь баллов.",
    days: [
      {
        id: "w5-d29",
        label: "БОЕВОЙ МОК #1 — Mathematics (60 мин)",
        subject: "Math",
        topic: "",
        lessons: ["w5-math-1"],
        questionTags: ["mock"],
        task: "Вкладка «Симулятор» → Mathematics Mock. Калькулятора нет. Зафиксировать базовый балл.",
        estMin: 75
      },
      {
        id: "w5-d30",
        label: "БОЕВОЙ МОК #2 — Critical Thinking (60 мин + Open Question)",
        subject: "CT",
        topic: "",
        lessons: ["w5-ct-1"],
        questionTags: ["mock"],
        task: "CT Mock: 33 вопроса + Open Question. Выход к эссе ровно на 45-й минуте.",
        estMin: 80
      },
      {
        id: "w5-d31",
        label: "Разбор моков + закрытие Банка ошибок (часть 1)",
        subject: "CT + Math",
        topic: "",
        lessons: [],
        questionTags: [],
        task: "Вкладка «Ошибки и отчёт» → «Работа над ошибками». Освоить всё, что берётся двумя верными подряд.",
        estMin: 55
      },
      {
        id: "w5-d32",
        label: "БОЕВОЙ МОК #3 — смешанный, цель превзойти рекорд",
        subject: "CT + Math",
        topic: "",
        lessons: [],
        questionTags: ["mock"],
        task: "Прогнать оба мока заново. Сравнить балл с моками d29–d30 — рост должен быть виден.",
        estMin: 80
      },
      {
        id: "w5-d33",
        label: "Закрытие Банка ошибок (часть 2) + отчёт тренеру",
        subject: "CT + Math",
        topic: "",
        lessons: [],
        questionTags: [],
        task: "Добить остаток Банка ошибок. Выгрузить отчёт: какие темы просели — под них новые тесты.",
        estMin: 55
      },
      {
        id: "w5-d34",
        label: "Лёгкое повторение конспектов и отдых перед 1 февраля",
        subject: "Rest",
        topic: "",
        lessons: [
          "w1-ct-1", "w1-ct-2", "w1-ct-3", "w1-m-1", "w1-m-2",
          "w2-ct-1", "w2-ct-2", "w2-ct-3", "w2-math-1", "w2-math-2",
          "w3-ct-1", "w3-ct-2", "w3-ct-3", "w3-ct-4", "w3-math-1", "w3-math-2",
          "w4-ct-1", "w4-ct-2", "w4-math-1", "w4-math-2",
          "w5-ct-1", "w5-math-1"
        ],
        questionTags: [],
        task: "Только чтение конспектов — без таймера и без давления. Один лист-шпаргалка: типы ловушек CT + нужные формулы Math.",
        estMin: 30
      },
      {
        id: "w5-d35",
        label: "Экзамен. 1 февраля",
        subject: "CT",
        topic: "",
        lessons: [],
        questionTags: [],
        task: "Читай вопрос дважды. Не залипай — флажок и дальше. Ты готова.",
        estMin: 120
      }
    ]
  });
})();