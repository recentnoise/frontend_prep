/* ============================================================
   data/roadmap.js — 5-недельный план подготовки к экзамену
   Cardiff University Kazakhstan (Critical Thinking + Mathematics)
   Deadline: 2027-02-01

   Структура: 5 недель × (6 рабочих дней + 1 день отдыха).
   Принцип: от лёгкого к сложному. Неделя 1 — «быстрые победы»
   (самые лёгкие баллы), к Неделе 5 — боевые симуляции.

   subject: "CT" | "Math" | "CT + Math" (смешанные дни) | "Rest"
   CT ≈ 70% учебного времени, Math ≈ 30%.

   Локализация: у каждой недели title/subtitle/focus и у каждого
   дня label/task — объект { ru, mix, en } (см. week1.js).
     ru  — всё по-русски, английские маркеры с переводом;
     mix — русский служебный текст плана с сохранением английских
           терминов тем (Assumptions, Negation Test, Fair Test и т.п.);
     en  — всё по-английски, ни одного кириллического символа.
   Читается через CDPi18n.Lw() / Ld(), которые вызывают L() на каждое
   поле, поэтому план работает во всех трёх режимах.
   Поля id, subject, topic, lessons, questionTags, estMin — примитивы.
   ============================================================ */
(function () {
  var D = window.CARDIFF_DATA;

  /* ---------- helper: день отдыха ----------
     label и task приходят уже локалинзованными объектами { ru, mix, en } —
     ровно так же, как у обычного дня, поэтому хелпер ничего не собирает
     сам и форма дня всегда одинаковая. */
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
    title: {
      ru: "Быстрые победы",
      mix: "Быстрые победы",
      en: "Quick Wins"
    },
    subtitle: {
      ru: "Самые лёгкие баллы: нейтральность, ловушки чисел, устный счёт",
      mix: "Самые лёгкие баллы: нейтральность, ловушки чисел, устный счёт",
      en: "The easiest marks: neutrality, number traps, mental arithmetic"
    },
    focus: {
      ru: "Темы, которые даются быстрее всего и уже несут баллы на экзамене. Никакой тяжёлой логики — только узнавание паттернов.",
      mix: "Темы, которые даются быстрее всего и уже несут баллы на экзамене. Никакой тяжёлой логики — только узнавание паттернов.",
      en: "The topics that come fastest and already carry exam marks. No heavy logic — only pattern recognition."
    },
    days: [
      {
        id: "w1-d1",
        label: {
          ru: "Нейтральность заголовков и формулировок",
          mix: "Нейтральность заголовков и формулировок",
          en: "Neutrality of headlines and phrasings"
        },
        subject: "CT",
        topic: "Tone & Neutrality",
        lessons: ["w1-ct-1", "gcl-lesson-1"],
        questionTags: ["Tone & Neutrality"],
        task: {
          ru: "Научиться вычёркивать эмоциональные варианты за 20 секунд. Прочитать конспект и решить все 6 вопросов темы — они должны уйти на «уверенно верно».",
          mix: "Научиться вычёркивать эмоциональные варианты за 20 секунд. Прочитать конспект и решить все 6 вопросов темы — они должны уйти на «уверенно верно».",
          en: "Learn to strike out the emotional options in twenty seconds. Read the note and solve all 6 questions on the topic — they must end up as confidently correct."
        },
        estMin: 30
      },
      {
        id: "w1-d2",
        label: {
          ru: "Ловушки графиков, среднее vs медиана, база процента",
          mix: "Ловушки графиков, среднее vs медиана, база процента",
          en: "Graph traps, mean vs median, the base of a percentage"
        },
        subject: "CT",
        topic: "Data & Number Traps",
        lessons: ["w1-ct-2", "d26ct-lesson-1"],
        questionTags: ["Data & Number Traps"],
        task: {
          ru: "Четыре приёма манипуляции числами: обрезанная ось, mean vs median, per capita, база процента. 9 вопросов темы.",
          mix: "Четыре приёма манипуляции числами: обрезанная ось, mean vs median, per capita, база процента. 9 вопросов темы.",
          en: "Four ways numbers get manipulated: a truncated axis, mean vs median, per capita, the base of a percentage. 9 questions on the topic."
        },
        estMin: 40
      },
      {
        id: "w1-d3",
        label: {
          ru: "Быстрый счёт без калькулятора: ФСУ и дроби",
          mix: "Быстрый счёт без калькулятора: ФСУ и дроби",
          en: "Fast mental arithmetic without a calculator: difference of squares and fractions"
        },
        subject: "Math",
        topic: "Mental Algebra",
        lessons: ["w1-m-1", "w5m-lesson-1", "d26m-lesson-1", "gml-lesson-2"],
        questionTags: ["Mental Algebra"],
        task: {
          ru: "Разность квадратов и её четвёртая степень, многоэтажные дроби методом раскрутки. Боевой буст: корни $\\sqrt[4]{x}$ и группировка дробей. Все задачи решаются в уме.",
          mix: "Разность квадратов и её четвёртая степень, многоэтажные дроби методом раскрутки. Боевой буст: корни $\\sqrt[4]{x}$ и группировка дробей. Все задачи решаются в уме.",
          en: "The difference of squares and its fourth power, and complex fractions unwound step by step. Exam boost: $\\sqrt[4]{x}$ roots and grouping fractions. Every problem is solved in your head."
        },
        estMin: 35
      },
      {
        id: "w1-d4",
        label: {
          ru: "Простые контрпримеры и выбор критерия оценки",
          mix: "Простые контрпримеры и выбор критерия оценки",
          en: "Simple counterexamples and choosing a criterion"
        },
        subject: "CT",
        topic: "Counterexamples & Criteria",
        lessons: ["w1-ct-3", "d26ct-lesson-2"],
        questionTags: ["Counterexamples & Criteria"],
        task: {
          ru: "Один контрпример рушит утверждение «All X are Y». Плюс таблицы решений с приоритетами. 7 вопросов.",
          mix: "Один контрпример рушит утверждение «All X are Y». Плюс таблицы решений с приоритетами. 7 вопросов.",
          en: "A single counterexample destroys an “All X are Y” claim. Plus decision tables with priorities. 7 questions."
        },
        estMin: 30
      },
      {
        id: "w1-d5",
        label: {
          ru: "Быстрые баллы: проценты, $f(a+1)$, $f^{-1}(x)$, 3D-векторы",
          mix: "Быстрые баллы: проценты, $f(a+1)$, $f^{-1}(x)$, 3D-векторы",
          en: "Quick marks: percentages, $f(a+1)$, $f^{-1}(x)$, 3D vectors"
        },
        subject: "Math",
        topic: "Quick Math Wins",
        lessons: ["w1-m-2", "d26m-lesson-2", "gml-lesson-1"],
        questionTags: ["Quick Math Wins"],
        task: {
          ru: "Четыре типа задач, которые решаются в две строчки: последовательные проценты, подстановка в функцию, обратная функция, перпендикулярные векторы.",
          mix: "Четыре типа задач, которые решаются в две строчки: последовательные проценты, подстановка в функцию, обратная функция, перпендикулярные векторы.",
          en: "Four types of problem that take two lines to solve: sequential percentages, substituting into a function, the inverse function, perpendicular vectors."
        },
        estMin: 35
      },
      {
        id: "w1-d6",
        label: {
          ru: "Закрепление Недели 1 — смешанный тест на скорость",
          mix: "Закрепление Недели 1 — смешанный тест на скорость",
          en: "Week 1 consolidation — a timed mixed test"
        },
        subject: "CT + Math",
        topic: "",
        lessons: [],
        questionTags: ["Tone & Neutrality", "Data & Number Traps", "Mental Algebra",
                       "Counterexamples & Criteria", "Quick Math Wins"],
        task: {
          ru: "Все вопросы Недели 1 вперемешку, на время: цель — 45 секунд на вопрос. Ошибки автоматически уходят в Банк ошибок.",
          mix: "Все вопросы Недели 1 вперемешку, на время: цель — 45 секунд на вопрос. Ошибки автоматически уходят в Банк ошибок.",
          en: "Every Week 1 question shuffled and timed: the target is 45 seconds per question. Mistakes go straight into the Error bank."
        },
        estMin: 55
      },
      restDay("w1-d7", {
        ru: "День отдыха",
        mix: "День отдыха",
        en: "Rest day"
      }, {
        ru: "Новых тем нет. По желанию — прогнать Банк ошибок за неделю или просто перечитать конспекты. Отдых тоже часть плана.",
        mix: "Новых тем нет. По желанию — прогнать Банк ошибок за неделю или просто перечитать конспекты. Отдых тоже часть плана.",
        en: "No new topics. If you feel like it, run through the week's Error bank, or simply re-read the notes. Rest is part of the plan too."
      })
    ]
  });

  /* ============================================================
     НЕДЕЛЯ 2 — «Скелет аргумента, эксперименты и базовая алгебра»
     ============================================================ */
  D.roadmap.push({
    id: "w2",
    week: 2,
    title: {
      ru: "Скелет аргумента, эксперименты и базовая алгебра",
      mix: "Скелет аргумента (Premise → Conclusion), эксперименты и базовая алгебра",
      en: "The Skeleton of an Argument, Experiments and Basic Algebra"
    },
    subtitle: {
      ru: "Premise → Conclusion, допущения, прогрессии, проверка доказательств",
      mix: "Premise → Conclusion, допущения (Assumptions), прогрессии, проверка доказательств",
      en: "Premise → Conclusion, assumptions, progressions, checking the evidence"
    },
    focus: {
      ru: "Переход от «узнать ловушку» к «разобрать аргумент по частям». Самая тестируемая неделя CT.",
      mix: "Переход от «узнать ловушку» к «разобрать аргумент по частям». Самая тестируемая неделя CT.",
      en: "Moving from spotting a trap to taking an argument apart piece by piece. The most heavily tested week of CT."
    },
    days: [
      {
        id: "w2-d8",
        label: {
          ru: "Структура аргумента (Premise → Conclusion) и слова-ловушки C1",
          mix: "Структура аргумента (Premise → Conclusion) и слова-ловушки C1",
          en: "Argument structure (Premise → Conclusion) and the C1 trap words"
        },
        subject: "CT",
        topic: "Argument Structure",
        lessons: ["w2-ct-1", "d26ct-lesson-3"],
        questionTags: ["Argument Structure"],
        task: {
          ru: "Индикаторы вывода (therefore, thus, so) и как не спутать посылку с выводом. Ловушки в формулировках вопросов.",
          mix: "Индикаторы вывода (therefore, thus, so) и как не спутать посылку с выводом. Ловушки в формулировках вопросов.",
          en: "Conclusion indicators (therefore, thus, so) and how not to confuse a premise with a conclusion. Traps in the way the questions are worded."
        },
        estMin: 45
      },
      {
        id: "w2-d9",
        label: {
          ru: "Скрытые допущения (Assumptions) и Тест отрицания",
          mix: "Скрытые допущения (Assumptions) и Тест отрицания (Negation Test)",
          en: "Hidden assumptions (Assumptions) and the Negation Test"
        },
        subject: "CT",
        topic: "Assumptions",
        lessons: ["w2-ct-2", "ct-1", "w2x-ct-1", "gcl-lesson-3"],
        questionTags: ["Assumptions"],
        task: {
          ru: "Negation Test: отрицаем вариант → вывод рассыпался? Тогда это necessary assumption. 2 вопроса из банка.",
          mix: "Negation Test: отрицаем вариант → вывод рассыпался? Тогда это necessary assumption. 2 вопроса из банка.",
          en: "The Negation Test: negate an option → does the conclusion collapse? Then it is a necessary assumption. 2 questions from the bank."
        },
        estMin: 45
      },
      {
        id: "w2-d10",
        label: {
          ru: "Арифметическая и геометрическая прогрессии",
          mix: "Арифметическая и геометрическая прогрессии (Progressions)",
          en: "Arithmetic and geometric progressions"
        },
        subject: "Math",
        topic: "Progressions",
        lessons: ["w2-math-1", "w2x-math-2"],
        questionTags: ["Progressions"],
        task: {
          ru: "$a_n = a_1 + (n-1)d$ и $a_n = a_1 q^{n-1}$, сумма n членов. Считать в уме через разложение на множители.",
          mix: "$a_n = a_1 + (n-1)d$ и $a_n = a_1 q^{n-1}$, сумма n членов. Считать в уме через разложение на множители.",
          en: "$a_n = a_1 + (n-1)d$ and $a_n = a_1 q^{n-1}$, and the sum of n terms. Work them out mentally by factorising."
        },
        estMin: 45
      },
      {
        id: "w2-d11",
        label: {
          ru: "Усиление/ослабление вывода и честный эксперимент",
          mix: "Усиление/ослабление вывода и честный эксперимент (Fair Test)",
          en: "Strengthening and weakening a conclusion, and the fair experiment"
        },
        subject: "CT",
        topic: "Evaluating Evidence",
        lessons: ["w2-ct-3", "w2x-ct-2"],
        questionTags: ["Evaluating Evidence"],
        task: {
          ru: "Вопросы «which most strengthens / weakens». Что делает эксперимент честным: контрольная группа, рандомизация, слепой метод.",
          mix: "Вопросы «which most strengthens / weakens». Что делает эксперимент честным (Fair Test): контрольная группа, рандомизация, слепой метод.",
          en: "The “which most strengthens / weakens” questions. What makes an experiment fair: a control group, randomisation, a blind method."
        },
        estMin: 50
      },
      {
        id: "w2-d12",
        label: {
          ru: "Степени и базовые логарифмы",
          mix: "Степени (Logs & Powers) и базовые логарифмы",
          en: "Powers and basic logarithms"
        },
        subject: "Math",
        topic: "Logs & Powers",
        lessons: ["w2-math-2", "math-2", "w2x-math-1"],
        questionTags: ["Logs & Powers", "Logarithms"],
        task: {
          ru: "Свойства степеней и три свойства логарифма. Якорные значения: $\\log_2 8 = 3$, $\\log_{10} 100 = 2$.",
          mix: "Свойства степеней и три свойства логарифма. Якорные значения: $\\log_2 8 = 3$, $\\log_{10} 100 = 2$.",
          en: "The laws of powers and the three laws of logarithms. Anchor values: $\\log_2 8 = 3$, $\\log_{10} 100 = 2$."
        },
        estMin: 45
      },
      {
        id: "w2-d13",
        label: {
          ru: "Мини-пробник по темам Недели 2",
          mix: "Мини-пробник по темам Недели 2",
          en: "A mini mock paper on the Week 2 topics"
        },
        subject: "CT + Math",
        topic: "",
        lessons: ["w2x-math-3", "gml-lesson-3"],
        questionTags: ["Argument Structure", "Assumptions", "Progressions",
                       "Evaluating Evidence", "Logs & Powers", "Coordinate & Quadratics"],
        task: {
          ru: "Смешанный пробник на 60 минут по всем темам Недели 2 (30 вопросов недели + вопросы с теми же темами из других недель). Замерить точность по каждой теме отдельно.",
          mix: "Смешанный пробник на 60 минут по всем темам Недели 2 (30 вопросов недели + вопросы с теми же темами из других недель). Замерить точность по каждой теме отдельно.",
          en: "A 60-minute mixed mock covering every Week 2 topic (the week's 30 questions plus questions on the same topics from other weeks). Measure your accuracy per topic, separately."
        },
        estMin: 65
      },
      restDay("w2-d14", {
        ru: "День отдыха",
        mix: "День отдыха",
        en: "Rest day"
      }, {
        ru: "Новых тем нет. По желанию — работа над ошибками недели. Выписать своими словами 2–3 свои главные ловушки.",
        mix: "Новых тем нет. По желанию — работа над ошибками недели. Выписать своими словами 2–3 свои главные ловушки.",
        en: "No new topics. If you feel like it, work through the week's mistakes. Write out your 2 or 3 main traps in your own words."
      })
    ]
  });

  /* ============================================================
     НЕДЕЛЯ 3 — «Главные ловушки теста: причинность, логика и ОДЗ»
     ============================================================ */
  D.roadmap.push({
    id: "w3",
    week: 3,
    title: {
      ru: "Главные ловушки теста: причинность, логика и ОДЗ",
      mix: "Главные ловушки теста: причинность, логика и ОДЗ (domain)",
      en: "The Test's Main Traps: Causality, Logic and Domains"
    },
    subtitle: {
      ru: "Correlation ≠ causation, смещение выборки, формальная логика, ОДЗ",
      mix: "Correlation ≠ causation, смещение выборки, формальная логика, ОДЗ (domain)",
      en: "Correlation is not causation, sampling bias, formal logic, domains"
    },
    focus: {
      ru: "Самые коварные типы заданий. Здесь теряется больше всего баллов — и здесь же их больше всего выигрывают.",
      mix: "Самые коварные типы заданий. Здесь теряется больше всего баллов — и здесь же их больше всего выигрывают.",
      en: "The most deceptive question types. This is where the most marks are lost — and where the most are won."
    },
    days: [
      {
        id: "w3-d15",
        label: {
          ru: "Корреляция vs Причинность и обратная причинность",
          mix: "Корреляция vs Причинность и обратная причинность (reverse causation)",
          en: "Correlation against causation, and reverse causation"
        },
        subject: "CT",
        topic: "Causal Flaws",
        lessons: ["w3-ct-1", "ct-2", "w3x-ct-1"],
        questionTags: ["Causal Flaws"],
        task: {
          ru: "Шесть типов причинно-следственных дефектов. Reverse causation и common cause — самые частые.",
          mix: "Шесть типов причинно-следственных дефектов (Causal Flaws). Reverse causation и common cause — самые частые.",
          en: "The six types of causal flaw. Reverse causation and the common cause are the ones that come up most often."
        },
        estMin: 50
      },
      {
        id: "w3-d16",
        label: {
          ru: "Смещение выборки, третья переменная и контрольная группа",
          mix: "Смещение выборки (sampling bias), третья переменная и контрольная группа",
          en: "Sampling bias, the third variable and the control group"
        },
        subject: "CT",
        topic: "Sampling & Controls",
        lessons: ["w3-ct-2", "w3x-ct-2"],
        questionTags: ["Sampling & Controls"],
        task: {
          ru: "Sampling bias, малая выборка, самоотчёт, третья переменная. Как эти дефекты ломают вывод о популяции.",
          mix: "Sampling bias, малая выборка, самоотчёт, третья переменная. Как эти дефекты ломают вывод о популяции.",
          en: "Sampling bias, a small sample, self-report, the third variable. How these flaws break a conclusion about the whole population."
        },
        estMin: 45
      },
      {
        id: "w3-d17",
        label: {
          ru: "Логарифмические неравенства (ОДЗ!) и модули",
          mix: "Логарифмические неравенства (ОДЗ / domain!) и модули",
          en: "Logarithmic inequalities (mind the domain!) and modulus"
        },
        subject: "Math",
        topic: "Inequalities & Modulus",
        lessons: ["w3-math-1", "w3x-math-1", "d26m-lesson-3"],
        questionTags: ["Inequalities & Modulus"],
        task: {
          ru: "ОДЗ: $\\log_b x$ существует только при $x > 0$. Модуль раскрывается через два случая. Проверка каждого корня.",
          mix: "ОДЗ (domain): $\\log_b x$ существует только при $x > 0$. Модуль раскрывается через два случая. Проверка каждого корня.",
          en: "The domain: $\\log_b x$ exists only when $x > 0$. A modulus opens up into two cases. Check every root."
        },
        estMin: 50
      },
      {
        id: "w3-d18",
        label: {
          ru: "Силлогизмы, условия «unless» и множества",
          mix: "Силлогизмы, условия «unless» и множества (Formal Logic)",
          en: "Syllogisms, “unless” conditions and sets"
        },
        subject: "CT",
        topic: "Formal Logic",
        lessons: ["w3-ct-3", "w3x-ct-3", "gcl-lesson-2"],
        questionTags: ["Formal Logic", "Logic"],
        task: {
          ru: "Валидность vs strength, modus ponens / tollens, affirming the consequent. «A unless B» как логическая связка.",
          mix: "Валидность vs strength, modus ponens / tollens, affirming the consequent. «A unless B» как логическая связка.",
          en: "Validity against strength, modus ponens and modus tollens, affirming the consequent. “A unless B” read as a logical connective."
        },
        estMin: 50
      },
      {
        id: "w3-d19",
        label: {
          ru: "Логические сетки и «рыцари/лжецы»",
          mix: "Логические сетки и «рыцари/лжецы» (Logic Puzzles)",
          en: "Logic grids and “knights and knaves”"
        },
        subject: "CT",
        topic: "Logic Puzzles",
        lessons: ["w3-ct-4", "w3x-ct-4"],
        questionTags: ["Logic Puzzles"],
        task: {
          ru: "Таблицы соответствий и метод предположения с проверкой на противоречие. Учиться не тонуть в переборах.",
          mix: "Таблицы соответствий и метод предположения с проверкой на противоречие. Учиться не тонуть в переборах.",
          en: "Matching tables and the assumption method, checked against contradiction. Learn not to drown in brute-force enumeration."
        },
        estMin: 50
      },
      {
        id: "w3-d20",
        label: {
          ru: "Геометрия (30-60-90, высота) и тригонометрия",
          mix: "Геометрия (30-60-90, высота) и тригонометрия",
          en: "Geometry (30-60-90, the altitude) and trigonometry"
        },
        subject: "Math",
        topic: "Geometry & Trig",
        lessons: ["w3-math-2", "w3x-math-2", "w4b-math-1"],
        questionTags: ["Geometry & Trig"],
        task: {
          ru: "Пропорции в специальных треугольниках (30-60-90, 45-45-90), высота как биссектриса, синус/косинус без калькулятора.",
          mix: "Пропорции в специальных треугольниках (30-60-90, 45-45-90), высота как биссектриса, синус/косинус без калькулятора.",
          en: "Ratios in the special triangles (30-60-90 and 45-45-90), the altitude read as a bisector, sine and cosine without a calculator."
        },
        estMin: 50
      },
      restDay("w3-d21", {
        ru: "День отдыха",
        mix: "День отдыха",
        en: "Rest day"
      }, {
        ru: "Новых тем нет. Тяжёлая неделя — восстановись. По желанию: 5 вопросов из Банка ошибок на лёгкие темы.",
        mix: "Новых тем нет. Тяжёлая неделя — восстановись. По желанию: 5 вопросов из Банка ошибок на лёгкие темы.",
        en: "No new topics. It is a heavy week — recover. If you feel like it: 5 questions from the Error bank on the easy topics."
      })
    ]
  });

  /* ============================================================
     НЕДЕЛЯ 4 — «Рывок: Open Question и комбинаторика»
     ============================================================ */
  D.roadmap.push({
    id: "w4",
    week: 4,
    title: {
      ru: "Рывок: Open Question (тай-брейкер) и комбинаторика",
      mix: "Рывок: Open Question (тай-брейкер) и комбинаторика (Combinatorics)",
      en: "The Final Push: the Open Question (Tie-breaker) and Combinatorics"
    },
    subtitle: {
      ru: "Эссе на 20 баллов, подсчёт вариантов, оптимизация, темп",
      mix: "Эссе на 20 баллов, подсчёт вариантов, оптимизация, темп",
      en: "The 20-mark essay, counting the options, optimisation, pace"
    },
    focus: {
      ru: "Open Question — самый недооценённый блок: 20 баллов за 12 минут при готовой структуре.",
      mix: "Open Question — самый недооценённый блок: 20 баллов за 12 минут при готовой структуре.",
      en: "The Open Question is the most underestimated block of all: 20 marks in twelve minutes, once the structure is ready."
    },
    days: [
      {
        id: "w4-d22",
        label: {
          ru: "Open Question: матрица 20 баллов за 12 минут",
          mix: "Open Question: матрица 20 баллов за 12 минут",
          en: "Open Question: the 20-mark matrix in twelve minutes"
        },
        subject: "CT",
        topic: "Open Question",
        lessons: ["w4-ct-1"],
        questionTags: ["Open Question"],
        task: {
          ru: "Разобрать критерии оценки и собрать жёсткий каркас ответа: тезис → расчёт → допущения → контрдовод. Таймер на 12 минут.",
          mix: "Разобрать критерии оценки и собрать жёсткий каркас ответа: тезис → расчёт → допущения → контрдовод. Таймер на 12 минут.",
          en: "Take the marking criteria apart and build a rigid frame for the answer: claim → calculation → assumptions → counter-argument. Set a twelve-minute timer."
        },
        estMin: 50
      },
      {
        id: "w4-d23",
        label: {
          ru: "Комбинаторика и вероятность (перестановки, сочетания, «хотя бы»)",
          mix: "Комбинаторика и вероятность (перестановки, сочетания, «хотя бы»)",
          en: "Combinatorics and probability (permutations, combinations, “at least one”)"
        },
        subject: "Math",
        topic: "Combinatorics",
        lessons: ["w4-math-1", "math-3", "w4x-math-1"],
        questionTags: ["Combinatorics"],
        task: {
          ru: "$P(n,r)$ vs $C(n,r)$ и когда что. Приём complement для задач «хотя бы один».",
          mix: "$P(n,r)$ vs $C(n,r)$ и когда что. Приём complement для задач «хотя бы один».",
          en: "$P(n,r)$ against $C(n,r)$, and when to use which. The complement trick for the “at least one” problems."
        },
        estMin: 50
      },
      {
        id: "w4-d24",
        label: {
          ru: "Практика Open Question + микс из формата TSA",
          mix: "Практика Open Question + микс из формата TSA",
          en: "Open Question practice, plus a TSA-format mix"
        },
        subject: "CT",
        topic: "TSA Mixed",
        lessons: ["w4-ct-2", "w4x-ct-1"],
        questionTags: ["TSA Mixed", "Open Question"],
        task: {
          ru: "Написать полный ответ на Open Question по таймеру, затем сверить с эталоном и чеклистом критериев.",
          mix: "Написать полный ответ на Open Question по таймеру, затем сверить с эталоном и чеклистом критериев.",
          en: "Write a complete Open Question answer against the clock, then check it against the model answer and the criteria checklist."
        },
        estMin: 55
      },
      {
        id: "w4-d25",
        label: {
          ru: "Задачи на максимум прибыли (парабола) и турниры",
          mix: "Задачи на максимум прибыли (парабола) и турниры",
          en: "Maximum-profit problems (the parabola) and tournaments"
        },
        subject: "Math",
        topic: "Optimization & Logic Math",
        lessons: ["w4-math-2", "w4x-math-2", "gml-lesson-4"],
        questionTags: ["Optimization & Logic Math"],
        task: {
          ru: "Вершина параболы $x = -\\frac{b}{2a}$ как максимум прибыли. Задачи на расписание матчей и раунды.",
          mix: "Вершина параболы $x = -\\frac{b}{2a}$ как максимум прибыли. Задачи на расписание матчей и раунды.",
          en: "The vertex of a parabola, $x = -\\frac{b}{2a}$, read as maximum profit. Problems on match schedules and rounds."
        },
        estMin: 50
      },
      {
        id: "w4-d26",
        label: {
          ru: "Отработка темпа: 33 вопроса за 45 минут + бланк A-D vs A-E",
          mix: "Отработка темпа: 33 вопроса за 45 минут + бланк A-D vs A-E",
          en: "Pace training: 33 questions in 45 minutes, and the A-D against A-E answer sheet"
        },
        subject: "CT",
        topic: "",
        lessons: ["w2-ct-1", "w2-ct-2", "w3-ct-1"],
        questionTags: ["Argument Structure", "Assumptions", "Causal Flaws", "Formal Logic"],
        task: {
          ru: "Ровно 80 секунд на вопрос. Отдельно потренироваться на бланках с 4 и с 5 вариантами — ловиться на «лишней» опции E.",
          mix: "Ровно 80 секунд на вопрос. Отдельно потренироваться на бланках с 4 и с 5 вариантами — ловиться на «лишней» опции E.",
          en: "Exactly eighty seconds per question. Practise on the 4-option and the 5-option sheets separately — do not get caught by the “extra” option E."
        },
        estMin: 50
      },
      {
        id: "w4-d27",
        label: {
          ru: "Стратегия двух проходов: 30 задач за 60 минут без черновиков",
          mix: "Стратегия двух проходов: 30 задач за 60 минут без черновиков",
          en: "The two-pass strategy: 30 problems in sixty minutes, with no scratch work"
        },
        subject: "Math",
        topic: "",
        lessons: ["w2-math-1", "w2-math-2", "w3-math-1", "w4-math-1"],
        questionTags: ["Progressions", "Logs & Powers", "Inequalities & Modulus", "Combinatorics"],
        task: {
          ru: "Первый проход — только то, что видно сразу; флажок на сомнительное; второй проход — по флажкам. Вкладка «Симулятор» это эмулирует.",
          mix: "Первый проход — только то, что видно сразу; флажок на сомнительное; второй проход — по флажкам. Вкладка «Симулятор» это эмулирует.",
          en: "First pass — only what is obvious at a glance; flag the doubtful ones; second pass — only the flagged ones. The Simulator tab reproduces exactly this."
        },
        estMin: 65
      },
      restDay("w4-d28", {
        ru: "День отдыха",
        mix: "День отдыха",
        en: "Rest day"
      }, {
        ru: "Новых тем нет. Перед боевой неделей — выспаться. По желанию: выгрузка отчёта тренеру.",
        mix: "Новых тем нет. Перед боевой неделей — выспаться. По желанию: выгрузка отчёта тренеру.",
        en: "No new topics. Sleep properly before the battle week. If you feel like it: export the report for your tutor."
      })
    ]
  });

  /* ============================================================
     НЕДЕЛЯ 5 — «Боевые симуляции и шлифовка»
     ============================================================ */
  D.roadmap.push({
    id: "w5",
    week: 5,
    title: {
      ru: "Боевые симуляции и шлифовка",
      mix: "Боевые симуляции (Mocks) и шлифовка",
      en: "Mock Simulations and Polishing"
    },
    subtitle: {
      ru: "Полные моки, закрытие Банка ошибок, лёгкое повторение",
      mix: "Полные моки, закрытие Банка ошибок, лёгкое повторение",
      en: "Full mocks, closing the Error bank, light revision"
    },
    focus: {
      ru: "Никаких новых тем. Только темп, уверенность и уборка глупых потерь баллов.",
      mix: "Никаких новых тем. Только темп, уверенность и уборка глупых потерь баллов.",
      en: "No new topics at all. Only pace, confidence, and clearing away the marks lost through carelessness."
    },
    days: [
      {
        id: "w5-d29",
        label: {
          ru: "БОЕВОЙ МОК #1 — Mathematics (60 мин)",
          mix: "БОЕВОЙ МОК #1 — Mathematics (60 мин)",
          en: "MOCK EXAM #1 — Mathematics (60 min)"
        },
        subject: "Math",
        topic: "",
        lessons: ["w5-math-1"],
        questionTags: ["mock"],
        task: {
          ru: "Вкладка «Симулятор» → Mathematics Mock. Калькулятора нет. Зафиксировать базовый балл.",
          mix: "Вкладка «Симулятор» → Mathematics Mock. Калькулятора нет. Зафиксировать базовый балл.",
          en: "The Simulator tab → Mathematics Mock. No calculator. Write down your baseline score."
        },
        estMin: 75
      },
      {
        id: "w5-d30",
        label: {
          ru: "БОЕВОЙ МОК #2 — Critical Thinking (60 мин + Open Question)",
          mix: "БОЕВОЙ МОК #2 — Critical Thinking (60 мин + Open Question)",
          en: "MOCK EXAM #2 — Critical Thinking (60 min + the Open Question)"
        },
        subject: "CT",
        topic: "",
        lessons: ["w5-ct-1"],
        questionTags: ["mock"],
        task: {
          ru: "CT Mock: 33 вопроса + Open Question. Выход к эссе ровно на 45-й минуте.",
          mix: "CT Mock: 33 вопроса + Open Question. Выход к эссе ровно на 45-й минуте.",
          en: "The CT Mock: 33 questions plus the Open Question. Move on to the essay at exactly minute forty-five."
        },
        estMin: 80
      },
      {
        id: "w5-d31",
        label: {
          ru: "Разбор моков + закрытие Банка ошибок (часть 1)",
          mix: "Разбор моков + закрытие Банка ошибок (часть 1)",
          en: "Reviewing the mocks, and closing the Error bank (part 1)"
        },
        subject: "CT + Math",
        topic: "",
        lessons: [],
        questionTags: [],
        task: {
          ru: "Вкладка «Ошибки и отчёт» → «Работа над ошибками». Освоить всё, что берётся двумя верными подряд.",
          mix: "Вкладка «Ошибки и отчёт» → «Работа над ошибками». Освоить всё, что берётся двумя верными подряд.",
          en: "The Errors & report tab → Error drill. Master everything you get right two answers in a row."
        },
        estMin: 55
      },
      {
        id: "w5-d32",
        label: {
          ru: "БОЕВОЙ МОК #3 — смешанный, цель превзойти рекорд",
          mix: "БОЕВОЙ МОК #3 — смешанный, цель превзойти рекорд",
          en: "MOCK EXAM #3 — mixed, with the aim of beating your record"
        },
        subject: "CT + Math",
        topic: "",
        lessons: [],
        questionTags: ["mock"],
        task: {
          ru: "Прогнать оба мока заново. Сравнить балл с моками d29–d30 — рост должен быть виден.",
          mix: "Прогнать оба мока заново. Сравнить балл с моками d29–d30 — рост должен быть виден.",
          en: "Run both mocks again. Compare the score with the d29 and d30 mocks — the improvement must be visible."
        },
        estMin: 80
      },
      {
        id: "w5-d33",
        label: {
          ru: "Закрытие Банка ошибок (часть 2) + отчёт тренеру",
          mix: "Закрытие Банка ошибок (часть 2) + отчёт тренеру",
          en: "Closing the Error bank (part 2), and the report for your tutor"
        },
        subject: "CT + Math",
        topic: "",
        lessons: [],
        questionTags: [],
        task: {
          ru: "Добить остаток Банка ошибок. Выгрузить отчёт: какие темы просели — под них новые тесты.",
          mix: "Добить остаток Банка ошибок. Выгрузить отчёт: какие темы просели — под них новые тесты.",
          en: "Finish off the rest of the Error bank. Export the report: whichever topics have slipped, build new tests around them."
        },
        estMin: 55
      },
      {
        id: "w5-d34",
        label: {
          ru: "Лёгкое повторение конспектов и отдых перед 1 февраля",
          mix: "Лёгкое повторение конспектов и отдых перед 1 февраля",
          en: "Light revision of the notes, and rest before 1 February"
        },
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
        task: {
          ru: "Только чтение конспектов — без таймера и без давления. Один лист-шпаргалка: типы ловушек CT + нужные формулы Math.",
          mix: "Только чтение конспектов — без таймера и без давления. Один лист-шпаргалка: типы ловушек CT + нужные формулы Math.",
          en: "Reading the notes only — no timer and no pressure. One cheat sheet: the types of CT trap plus the formulae you need for Math."
        },
        estMin: 30
      },
      {
        id: "w5-d35",
        label: {
          ru: "Экзамен. 1 февраля",
          mix: "Экзамен. 1 февраля",
          en: "The exam. 1 February"
        },
        subject: "CT",
        topic: "",
        lessons: [],
        questionTags: [],
        task: {
          ru: "Читай вопрос дважды. Не залипай — флажок и дальше. Ты готова.",
          mix: "Читай вопрос дважды. Не залипай — флажок и дальше. Ты готова.",
          en: "Read each question twice. Do not get stuck — flag it and move on. You are ready."
        },
        estMin: 120
      }
    ]
  });
})();