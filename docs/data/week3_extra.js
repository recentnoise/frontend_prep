/* ============================================================
   data/week3_extra.js — Неделя 3 (Расширение: практикумы с примерами + 24 задачи)
   Полная 3-язычная версия (ru / mix / en).
   Темы: Causal Flaws, Sampling & Controls, Formal Logic, Logic Puzzles,
         Inequalities & Modulus, Geometry & Trig.
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= EXTRA LESSONS (WEEK 3 — ПОШАГОВЫЕ ПРАКТИКУМЫ) =================
  D.lessons.push(
    {
      id: "w3x-ct-1",
      subject: "CT",
      topic: "Causal Flaws",
      title: {
        ru: "Неделя 3 (Практикум): Причинность — 4 главных кейса с разбором",
        mix: "Неделя 3 (Практикум): Causal Flaws — 4 главных кейса с разбором",
        en: "Week 3 (Workshop): Causal Flaws — 4 Core Worked Cases"
      },
      readTime: "8 мин",
      summary: {
        ru: "Разбираем на живых примерах из пробника и учебников: почему нельзя верить статистике без проверки альтернативных причин, обратной стрелки и совпадений.",
        mix: "Разбираем 4 реальных кейса: альтернативное объяснение, проверка конкурирующей гипотезы, третья причина (common cause) и post hoc.",
        en: "Step-by-step breakdown of four classic exam scenarios: alternative explanations, testing competing hypotheses, common causes, and post hoc."
      },
      sections: [
        {
          type: "algorithm",
          title: {
            ru: "Кейсы 1 и 2: Альтернативная причина и проверка гипотезы",
            mix: "Кейсы 1 и 2: Alternative Explanation & Testing Hypotheses",
            en: "Cases 1 & 2: Alternative Explanations and Testing Hypotheses"
          },
          content: {
            ru: "<p><strong>Кейс 1 (Главная больница города):</strong><br>" +
                "<em>Утверждение:</em> «В Центральной больнице умирает 8% пациентов, а в районной клинике — всего 2%. Значит, в Центральной больнице хуже лечат».<br>" +
                "<em>Где ошибка:</em> В Центральную больницу со всего региона везут <strong>самых тяжёлых пациентов</strong> после аварий и сложных операций, а в районную — с лёгкой простудой. Сравнивать их напрямую нельзя!<br>" +
                "<em>Как правильно сравнивать:</em> Нужно сравнивать смертность среди <strong>одинаково тяжёлых пациентов</strong> (например, только с одинаковым диагнозом и стадией).</p>" +
                "<p><strong>Кейс 2 (Усталость школьников в ноябре):</strong><br>" +
                "<em>Ситуация:</em> В ноябре старшеклассники жалуются на усталость. Директор говорит: «Это из-за подготовки к зимним экзаменам». Учитель возражает: «Нет, это из-за короткого светового дня и тёмного утра».<br>" +
                "<em>Как проверить спор:</em> Посмотрите на <strong>младшие классы</strong> (у которых в ноябре нет никаких экзаменов, но утро такое же тёмное). Если они тоже резко устают в ноябре — прав учитель про свет!</p>" +
                "<p><strong>Разбор вариантов (A–D):</strong> A) «Сколько часов спят одиннадцатиклассники летом» — не разделяет свет и экзамены; B) «Сонливость восьмиклассников в январе» — <strong>верный ход</strong>: у них нет экзаменов, но утро такое же тёмное; C) «Какой предмет кажется самым трудным» — не про причину; D) «Сколько кофе продано в буфете в декабре» — не про январь и не про причину.</p>",
            mix: "<p><strong>Кейс 1 (Главная больница):</strong><br>" +
                "<em>Утверждение:</em> «В Central Hospital умирает 8% пациентов, а в местной клинике — 2%. Значит, в Central Hospital лечат хуже».<br>" +
                "<em>Ошибка:</em> Сюда привозят <strong>самых тяжёлых пациентов</strong> со всего региона. Честное сравнение возможно только <em>among equally ill patients</em> (среди одинаково тяжёлых).</p>" +
                "<p><strong>Кейс 2 (Усталость в ноябре):</strong><br>" +
                "<em>Спор:</em> Директор винит ноябрьские экзамены, а учитель — короткий световой день.<br>" +
                "<em>Проверка (Testing a hypothesis):</em> Посмотреть на <strong>младшие классы без экзаменов</strong>. Если их усталость в ноябре тоже выросла — виноват световой день, а не экзамены.</p>" +
                "<p><strong>Разбор вариантов (A–D):</strong> A) летний сон 11 класса — не разделяет факторы; B) сонливость 8 класса в январе — <strong>верный ход</strong> (нет экзаменов, но то же тёмное утро); C) трудный предмет — не про причину; D) кофе в декабре — не про январь.</p>",
            en: "<p><strong>Case 1 (City Hospital Mortality):</strong><br>" +
                "<em>Claim:</em> 'Central Hospital has an 8% mortality rate, compared to 2% at local clinics. Therefore, Central Hospital provides worse care.'<br>" +
                "<em>The Flaw:</em> Central Hospital receives the <strong>most severely ill patients</strong> from the entire region.<br>" +
                "<em>Fair comparison:</em> You must compare outcomes <strong>among equally ill patients</strong>.</p>" +
                "<p><strong>Case 2 (November Fatigue):</strong><br>" +
                "<em>Dispute:</em> The principal blames November exam prep; a teacher blames dark mornings.<br>" +
                "<em>How to test:</em> Check <strong>younger students who have no exams</strong>. If they also become noticeably more tired in November, dark mornings are the likely cause.</p>" +
                "<p><strong>Option breakdown (A–D):</strong> A) how 11-graders sleep in summer — separates neither factor; B) January sleepiness of 8-graders — <strong>the right move</strong> (no exams, same dark mornings); C) the hardest subject — not about the cause; D) December coffee sales — not about January or the cause.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "Кейсы 3 и 4: Скрытая третья причина и совпадение (Post hoc)",
            mix: "Кейсы 3 и 4: Common Cause & Post Hoc",
            en: "Cases 3 & 4: Common Cause and Post Hoc"
          },
          content: {
            ru: "<p><strong>Кейс 3 (Репетиторы и баллы теста):</strong><br>" +
                "<em>Факт:</em> В районах, где больше центров подготовки к тестам, школьники получают более высокие баллы.<br>" +
                "<em>Вывод автора:</em> «Центры подготовки напрямую поднимают баллы».<br>" +
                "<em>Скрытая третья причина:</em> В <strong>более богатых районах</strong> родители и чаще открывают/оплачивают курсы, и дети там учатся в более сильных школах с лучшим питанием и условиями. Благосостояние семьи ($C$) объясняет и центры ($A$), и баллы ($B$).</p>" +
                "<p><strong>Кейс 4 (Красная футболка):</strong><br>" +
                "<em>Факт:</em> «Я впервые надел красную футболку на стадион, и наша команда выиграла! Буду надевать её всегда — она приносит удачу».<br>" +
                "<em>Ошибка (Post hoc):</em> То, что победа случилась <strong>после</strong> надевания футболки, не делает футболку причиной победы.</p>",
            mix: "<p><strong>Кейс 3 (Репетиторы и баллы):</strong><br>" +
                "В районах с большим числом курсов выше баллы. Вывод «курсы повышают баллы» упускает <strong>third factor (common cause)</strong>: более высокий доход семей позволяет и оплачивать курсы, и обеспечивать сильные школы/условия дома.</p>" +
                "<p><strong>Кейс 4 (Красная футболка):</strong><br>" +
                "«Надел красную футболку → команда победила → футболка приносит удачу». Это классический <strong>post hoc</strong>: событие $A$ произошло раньше $B$, но не вызвало его.</p>",
            en: "<p><strong>Case 3 (Tutoring Centres and Scores):</strong><br>" +
                "<em>Observation:</em> Districts with more tutoring centres achieve higher test scores.<br>" +
                "<em>Hidden third factor:</em> <strong>Higher household income</strong> in those districts drives both demand for tutoring centres and better school/home resources.</p>" +
                "<p><strong>Case 4 (The Lucky Red Shirt):</strong><br>" +
                "<em>Claim:</em> 'I wore my red shirt to the match and our team won, so the shirt brings victory.'<br>" +
                "<em>Flaw (Post hoc):</em> Simply occurring earlier in time does not prove causal influence.</p>"
          }
        }
      ]
    },
    {
      id: "w3x-ct-2",
      subject: "CT",
      topic: "Sampling & Controls",
      title: {
        ru: "Неделя 3 (Практикум): Дизайн эксперимента — 4 ловушки исследований",
        mix: "Неделя 3 (Практикум): Sampling & Controls — 4 ловушки исследований",
        en: "Week 3 (Workshop): Sampling & Controls — 4 Study Design Traps"
      },
      readTime: "9 мин",
      summary: {
        ru: "Как устроены задачи №26–33 пробника Cardiff: правило одной переменной, смещение отбора врачами, отсутствие базы сравнения, лотерея против добровольцев, доля бросивших и равные по тяжести подгруппы.",
        mix: "Разбор главных ловушек дизайна: fair test (одна переменная), selection bias, отсутствие baseline, lottery vs self-selection, survivorship и равные подгруппы.",
        en: "Mastering experiment design questions: fair tests (one variable), selection bias, missing baselines, randomised trials vs volunteers, survivorship and equal-severity subgroups."
      },
      sections: [
        {
          type: "algorithm",
          title: {
            ru: "1. Правило одной переменной (Fair Test) и объективная метрика",
            mix: "1. Fair Test (одна переменная) и объективная метрика",
            en: "1. Fair Test (One Variable) and Objective Metrics"
          },
          content: {
            ru: "<p><strong>Пример 1 (Растворение сахара):</strong><br>" +
                "Ученик хочет проверить, быстрее ли растворяется мелкий сахар, чем крупный. В стакан с мелким сахаром он налил <strong>горячую</strong> воду (200 мл), а в стакан с крупным — <strong>холодную</strong> воду (100 мл).<br>" +
                "<em>Почему тест провален:</em> Изменено сразу <strong>три переменные</strong> (размер частиц, температура воды, объём воды). Чтобы тест был честным (<em>fair test</em>), нужно менять только размер сахара, а температуру, объём и перемешивание сделать <strong>одинаковыми</strong>.</p>" +
                "<p><strong>Пример 2 (Объективная метрика):</strong><br>" +
                "Как лучше проверить, стал ли класс тише после новой рассадки? Спрашивать «как вам кажется, стало тише?» — плохо (субъективно). Объективная метрика — <strong>подсчитать, сколько раз за урок учителю пришлось останавливаться из-за шума</strong> (или измерить уровень шума в децибелах).</p>",
            mix: "<p><strong>Пример 1 (Fair test):</strong><br>" +
                "Проверяем, быстрее ли растворяется мелкий сахар. Если в один стакан налить горячую воду, а в другой холодную — эксперимент испорчен! В <em>fair test</em> меняется <strong>только одна переменная</strong> (тип сахара), а температура и объём воды обязаны быть одинаковыми.</p>" +
                "<p><strong>Пример 2 (Objective metric):</strong><br>" +
                "Чтобы измерить тишину на уроке, лучше считать конкретное наблюдаемое событие (сколько раз учитель прервал урок из-за шума), а не опрашивать субъективные ощущения.</p>",
            en: "<p><strong>Example 1 (Fair Test):</strong><br>" +
                "A student tests whether fine sugar dissolves faster than coarse sugar, but puts fine sugar in hot water (200 ml) and coarse sugar in cold water (100 ml). The test is invalid because <strong>temperature and volume were not kept constant</strong>.</p>" +
                "<p><strong>Example 2 (Objective Metric):</strong><br>" +
                "To measure whether a new seating plan reduces classroom noise, counting <strong>how many times the teacher had to pause for noise</strong> is far more objective than asking students how quiet they felt it was.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "2. Четыре ловушки: отбор врачами, база сравнения, лотерея и выжившие",
            mix: "2. Selection Bias, Baseline, Lottery и Survivorship",
            en: "2. Selection Bias, Missing Baseline, Randomisation and Survivorship"
          },
          content: {
            ru: "<p><strong>Ловушка 1 (Врачи сами выбирают лекарство):</strong><br>" +
                "В исследовании пациенты, получавшие новое лекарство, выздоравливали реже, чем пациенты на старом. Оказалось, что врачи сами решали, кому дать новое лекарство, и давали его только <strong>тем, кому уже ничего не помогало</strong>. Группы изначально неравны (<em>selection bias</em>)!</p>" +
                "<p><strong>Ловушка 2 (Нет базы сравнения / Baseline):</strong><br>" +
                "«85% людей с кашлем, пивших наш травяной чай, поправились за неделю → чай лечит кашель!».<br>" +
                "<em>Вопрос на засыпку:</em> А какой процент людей с обычным кашлем поправляется за неделю <strong>вообще без чая</strong>? Может, тоже 85% (или 90%)! Без контрольной группы вывода нет.</p>" +
                "<p><strong>Ловушка 3 (500 добровольцев vs 40 школ по лотерее):</strong><br>" +
                "Исследование A взяло 500 школ, которые <strong>сами вызвались</strong> внедрить новый метод. Исследование B взяло всего 40 школ, но разделило их <strong>случайной лотереей</strong> (20 с методом, 20 без). Какое надёжнее? <strong>Всегда B (лотерея)!</strong> Добровольцы изначально более мотивированы и организованы, поэтому даже большая выборка в 500 школ искажена самоотбором.</p>" +
                "<p><strong>Ловушка 4 (Выжившие и бросившие — Survivorship bias):</strong><br>" +
                "«90% пациентов, ПРОШЕДШИХ наш двухнедельный курс от бессонницы, начали спать лучше». А сколько человек бросили курс на полпути? Считали только дошедших — а именно они чаще всего и «успешны». Всегда спрашивай: (1) контрольная база (сколько спит лучше без курса) и (2) долю выбывших (drop-out share).</p>",
            mix: "<p><strong>Selection Bias:</strong> Если врачи сами назначают новое лекарство самым тяжёлым пациентам, низкий процент выздоровления может отражать тяжесть болезни, а не слабость лекарства.</p>" +
                "<p><strong>Missing Baseline:</strong> «85% пивших чай поправились за 7 дней». Без контрольной группы неизвестно, сколько людей с кашлем выздоравливают за 7 дней сами по себе.</p>" +
                "<p><strong>Lottery (40) vs Self-Selection (500):</strong> 40 школ, распределённых <strong>случайно (lottery / RCT)</strong>, надёжнее 500 школ-добровольцев, потому что лотерея убирает <em>self-selection bias</em>.</p>" +
                "<p><strong>Survivorship bias:</strong> «90% ПРОШЕДШИХ курс спят лучше» — а сколько бросили по пути? Считают только дошедших. Всегда спрашивай про baseline И drop-out share.</p>",
            en: "<p><strong>Selection Bias:</strong> If doctors choose who gets a new drug and give it mainly to the sickest patients, worse outcomes reflect patient severity rather than drug failure.</p>" +
                "<p><strong>Missing Baseline:</strong> '85% of cough sufferers who drank herbal tea recovered within a week.' Without knowing what percentage recover within a week <strong>without</strong> the tea, the claim proves nothing.</p>" +
                "<p><strong>Randomisation vs Self-Selection:</strong> A study of 40 schools assigned by <strong>random lottery</strong> is more reliable than 500 volunteer schools, because volunteers tend to be more motivated and better resourced.</p>" +
                "<p><strong>Survivorship bias:</strong> '90% of patients who COMPLETED the course sleep better' — how many dropped out midway? Only finishers are counted, and finishers are the ones who 'succeed'. Always ask for the baseline AND the drop-out share.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Равные подгруппы, placebo и два вида случайности",
            mix: "3. Равные подгруппы, placebo и два вида случайности",
            en: "3. Equal-Severity Subgroups, Placebo and Two Kinds of Randomness"
          },
          content: {
            ru: "<p><strong>Приём «равные по тяжести подгруппы».</strong> Когда пациенты (или врачи) сами выбирали лечение, сравнение «в лоб» ложное: принимавшие могли быть здоровее изначально. Приём: <strong>разбей на равные по тяжести подгруппы и сравнивай внутри каждой</strong>: «среди пациентов с одинаково тяжёлыми симптомами принимавшие препарат выздоравливали чаще» — вот доказательство, а не «принявшие в целом были здоровее». То же с витамином: «с одинаковым исходным уровнем усталости».</p>" +
                "<p><strong>Placebo и ослепление (blinding).</strong> Часть улучшения даёт сама вера в лечение — эффект плацебо (placebo effect). Поэтому часть группы получает «пустышку», а пациенты и/или врачи могут быть <strong>ослеплены</strong> (blind), чтобы не влиять на результат.</p>" +
                "<p><strong>Два вида случайности.</strong> <em>Random assignment</em> — жеребьёвка раздаёт участников по группам (лотерея делит одну и ту же выборку пополам). <em>Random sampling</em> — случайный отбор того, кто вообще попадает в исследование из популяции. В задачах «какое исследование надёжнее» решает именно random assignment: он убирает самоотбор даже в маленькой выборке.</p>",
            mix: "<p><strong>Приём «равные подгруппы».</strong> Когда лечение выбирали сами пациенты или врачи, сравнение «в лоб» ложное. Разбей на <strong>равные по тяжести подгруппы</strong> и сравнивай внутри: «among equally ill patients принимавшие препарат выздоравливали чаще» — доказательство.</p>" +
                "<p><strong>Placebo / blinding.</strong> Вера в лечение даёт placebo effect; часть группы получает «пустышку», участники и/или врачи могут быть ослеплены (blind).</p>" +
                "<p><strong>Два вида случайности:</strong> <em>random assignment</em> — жеребьёвка делит участников по группам; <em>random sampling</em> — отбор участников из популяции. В задачах про надёжность решает random assignment.</p>",
            en: "<p><strong>The equal-severity subgroup trick.</strong> When patients (or doctors) chose the treatment, a head-to-head comparison is false: the treated may simply have been healthier. Split the patients into <strong>subgroups of equal severity and compare within each</strong>: 'among patients with equally severe symptoms, the drug group still recovered more often' — that is the proof, not 'the treated were generally healthier'. Same with the vitamin: 'at the same initial level of fatigue'.</p>" +
                "<p><strong>Placebo and blinding.</strong> Part of the improvement comes from believing in the treatment — the placebo effect. That is why part of a group receives a 'sugar pill', and patients and/or doctors may be <strong>blinded</strong> so they cannot influence the result.</p>" +
                "<p><strong>Two kinds of randomness.</strong> <em>Random assignment</em> — a lottery deals participants into the groups (it splits one and the same sample in half). <em>Random sampling</em> — a random draw decides who enters the study from the population. In 'which study is more reliable' items, random assignment is what matters: it removes self-selection even in a small sample.</p>"
          }
        }
      ]
    },
    {
      id: "w3x-ct-3",
      subject: "CT",
      topic: "Formal Logic",
      title: {
        ru: "Неделя 3 (Практикум): Формальная логика — unless, стрелки и круги Эйлера",
        mix: "Неделя 3 (Практикум): Formal Logic — unless, контрапозитив и круги Эйлера",
        en: "Week 3 (Workshop): Formal Logic — Unless, Contrapositives, and Venn Diagrams"
      },
      readTime: "10 мин",
      summary: {
        ru: "Подробный разбор с примерами: как без ошибок переводить конструкцию 'unless', считать минимум пересечения в кругах Эйлера и проверять силлогизмы.",
        mix: "Пошаговый разбор конструкций unless, контрапозитива $A \\to B$, силлогизмов All/Some и формулы пересечения множеств.",
        en: "Detailed worked examples for translating 'unless', using contrapositives, checking All/Some syllogisms, and finding minimum Venn overlaps."
      },
      sections: [
        {
          type: "algorithm",
          title: {
            ru: "1. Как работает «unless» и правило стрелки",
            mix: "1. Конструкция unless и контрапозитив",
            en: "1. Translating 'Unless' and the Contrapositive"
          },
          content: {
            ru: "<p><strong>Золотое правило для <code>unless</code> («если не»):</strong> замени <code>unless</code> на <code>if not</code> («если НЕ»).</p>" +
                "<p><strong>Пример 1 (Поездка):</strong> <em>«Поездка состоится, если только не (unless) пойдёт дождь ИЛИ не сломается автобус»</em>.<br>" +
                "• Переводим: если дождя нет И автобус исправен $\\implies$ поездка состоится.<br>" +
                "• Обратный вывод (контрапозитив): если <strong>поездка НЕ состоялась</strong> $\\implies$ точно случилось <strong>хотя бы одно</strong> из двух: либо пошёл дождь, либо сломался автобус (возможно, и оба сразу).</p>" +
                "<p><strong>Пример 2 (Контрапозитив — что МОЖНО, а что НЕЛЬЗЯ переворачивать):</strong><br>" +
                "Дано: <em>«Если ученик сдал экзамен ($A$), то он получил сертификат ($B$)»</em> ($A \\to B$).<br>" +
                "• ✅ <strong>Верно всегда (контрапозитив):</strong> «Если сертификата НЕТ ($\\neg B$), то экзамен НЕ сдан ($\\neg A$)».<br>" +
                "• ❌ <strong>Ловушка (нельзя!):</strong> «Если сертификат ЕСТЬ ($B$), то он точно сдал экзамен ($A$)» — вдруг сертификат выдали ещё и за олимпиаду?</p>" +
                "<p><strong>Отрицание числового порога («более 3» ↔ «не более 3»):</strong> «пропустить <strong>более 3</strong> семинаров» — это $x > 3$; его отрицание — <strong>«не более 3»</strong>, то есть $x \\le 3$ (граничное значение 3 входит!). Так же: отрицание «не менее 5» ($x \\ge 5$) — «менее 5». В задачах «допущен → что следует?» контрапозитив сразу переворачивает порог: допущен $\\implies$ пропусков <strong>не более 3</strong> (0, 1, 2 или 3).</p>",
            mix: "<p><strong>Правило <code>unless</code>:</strong> заменяй <code>A unless B</code> на <code>If NOT B, then A</code> (контрапозитив: <code>If NOT A, then B</code>).</p>" +
                "<p><strong>Пример:</strong> <em>«The trip will go ahead unless it rains or the bus breaks down»</em>.<br>" +
                "Если поездка <strong>НЕ состоялась</strong> ($\\neg A$), значит сработало условие $B$: либо пошёл дождь, либо сломался автобус (at least one of them).</p>" +
                "<p><strong>Контрапозитив:</strong> из $A \\to B$ всегда следует $\\neg B \\to \\neg A$, но <strong>НЕ следует</strong> $B \\to A$!</p>" +
                "<p><strong>Отрицание порога (threshold negation):</strong> «more than 3» = $x > 3$; его отрицание — <strong>«at most 3»</strong>, $x \\le 3$ (граничное значение входит!). «At least 5» = $x \\ge 5$, отрицание — «fewer than 5». Допущен $\\implies$ пропусков <strong>не более 3</strong>.</p>",
            en: "<p><strong>Rule for <code>unless</code>:</strong> Replace <code>unless</code> with <code>if not</code>. Thus, <em>'A unless B'</em> means <code>If not B, then A</code>, whose contrapositive is <code>If not A, then B</code>.</p>" +
                "<p><strong>Example:</strong> <em>'The trip goes ahead unless it rains or the bus breaks down.'</em> If the trip did <strong>not</strong> go ahead, then <strong>at least one</strong> of those two things happened (rain, bus breakdown, or both).</p>" +
                "<p><strong>Contrapositive trap:</strong> From $A \\to B$, you can always conclude $\\neg B \\to \\neg A$, but you can <strong>NEVER</strong> conclude $B \\to A$.</p>" +
                "<p><strong>Negating a numeric threshold:</strong> 'more than 3' means $x > 3$, and its negation is <strong>'at most 3'</strong>, $x \\le 3$ — the boundary value counts. Likewise, the negation of 'at least 5' ($x \\ge 5$) is 'fewer than 5'. So the contrapositive flips the threshold: allowed $\\implies$ <strong>at most 3</strong> misses (0, 1, 2, or 3).</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Круги Эйлера: минимум и максимум пересечения + силлогизмы",
            mix: "2. Круги Эйлера (минимум/максимум пересечения) и силлогизмы",
            en: "2. Venn Diagrams (Min/Max Overlap) and Syllogisms"
          },
          content: {
            ru: "<p><strong>Пример 3 (Минимум пересечения — как в пробнике):</strong><br>" +
                "В группе <strong>12 студентов</strong>. <strong>7</strong> играют в баскетбол, <strong>8</strong> — в волейбол. Какое <strong>наименьшее</strong> число студентов обязательно играет в <strong>обе</strong> игры?<br>" +
                "<em>Решение в 1 действие:</em> Сложим любителей двух игр: $7 + 8 = 15$. Но всего в группе только $12$ человек! «Лишние» $15 - 12 = 3$ человека обязаны попасть в пересечение.<br>" +
                "• <strong>Минимум пересечения:</strong> $\\max(0,\\; |A| + |B| - N) = 7 + 8 - 12 = 3$.<br>" +
                "• <strong>Максимум пересечения:</strong> $\\min(|A|, |B|) = 7$ (если все баскетболисты заодно играют и в волейбол).</p>" +
                "<p><strong>Вариация «ни того ни другого» — вычти их из N ($N_{\\text{раб}} = N - k$):</strong> если часть людей не имеет ни одного из признаков, сначала убери её из общего числа и считай пересечение по остатку. <em>Задача:</em> в группе 20 школьников 14 изучают английский, 12 — китайский, а 3 — ни одного. Рабочее число: $N_{\\text{раб}} = 20 - 3 = 17$ — именно эти школьники изучают хотя бы один язык. Тогда оба языка: $14 + 12 - 17 = 9$.</p>" +
                "<p><strong>Пример 4 (Силлогизмы All / None / Some):</strong><br>" +
                "Дано: <em>«Все гимнастки учатся в 9 классе»</em> и <em>«Никто из 9 класса не ходит на вечернюю секцию»</em>.<br>" +
                "• Вывод: ни одна гимнастка не ходит на вечернюю секцию.<br>" +
                "• Но если сказано <em>«<strong>Некоторые</strong> девятиклассники любят физику»</em>, мы <strong>НЕ можем</strong> утверждать, что гимнастки любят физику (круги «гимнастки» и «любители физики» внутри 9 класса могут вообще не пересекаться!).</p>" +
                "<p><strong>А теперь положительная цепочка — вывод ЕСТЬ:</strong> «Все программисты отдела знают Python» и «Некоторые сотрудники отдела не знают Python». Контрапозитив первого утверждения: «не знает Python $\\to$ не программист» — значит, эти сотрудники точно не программисты. Итог: <strong>«Некоторые сотрудники отдела не являются программистами»</strong>. Общее правило цепочки: <em>«Все A — это B»</em> + <em>«Все B — это C»</em> $\\implies$ <em>«Все A — это C»</em>; следи, чтобы конец одной стрелки совпадал с началом другой.</p>",
            mix: "<p><strong>Формула пересечения для $N$ человек:</strong><br>" +
                "• Минимум в обеих группах: $\\max(0,\\; |A| + |B| - N)$. Пример: $7 + 8 - 12 = 3$.<br>" +
                "• Максимум в обеих группах: $\\min(|A|, |B|) = 7$.</p>" +
                "<p><strong>Вариация «ни того ни другого»:</strong> сначала вычти из $N$ тех, у кого нет ни одного признака: $N_{\\text{раб}} = N - k$. Пример: 20 школьников, 14 английский, 12 китайский, 3 — ни одного $\\implies N_{\\text{раб}} = 20 - 3 = 17$; оба языка $= 14 + 12 - 17 = 9$.</p>" +
                "<p><strong>Силлогизм:</strong> Если <em>All A are B</em> и <em>Some B are C</em>, то делать вывод о связи между $A$ и $C$ <strong>нельзя</strong> — части $A$ и $C$ могут лежать в разных половинах множества $B$.</p>" +
                "<p><strong>Положительная цепочка (вывод ЕСТЬ):</strong> «All programmers know Python» + «Some employees do not know Python». Контрапозитив первого: «не знает Python $\\to$ не программист» $\\implies$ <strong>Some employees are not programmers</strong>. Общее правило: <em>All A are B</em> + <em>All B are C</em> $\\implies$ <em>All A are C</em> — хвост одной стрелки должен быть началом другой.</p>",
            en: "<p><strong>Venn Overlap Formula (for total $N$):</strong><br>" +
                "• <strong>Minimum overlap:</strong> $\\max(0,\\; |A| + |B| - N)$. For 12 students with 7 in basketball and 8 in volleyball: $7 + 8 - 12 = 3$.<br>" +
                "• <strong>Maximum overlap:</strong> $\\min(|A|, |B|) = 7$.</p>" +
                "<p><strong>The 'neither' variation — subtract them from N first ($N_{\\text{work}} = N - k$):</strong> if some people have none of the two traits, remove them from the total and apply the overlap formula to the remainder. Example: 20 students, 14 study English, 12 Chinese, and 3 study neither $\\implies N_{\\text{work}} = 20 - 3 = 17$ study at least one language; both $= 14 + 12 - 17 = 9$.</p>" +
                "<p><strong>Syllogism rule:</strong> From <em>All A are B</em> and <em>Some B are C</em>, you <strong>cannot</strong> conclude that any $A$ are $C$.</p>" +
                "<p><strong>Now a positive chain — the conclusion EXISTS:</strong> 'All programmers in the department know Python' plus 'Some employees do not know Python'. The contrapositive of the first ('does not know Python $\\to$ not a programmer') means those employees cannot be programmers: <strong>'Some employees are not programmers'</strong>. General chain rule: <em>All A are B</em> + <em>All B are C</em> $\\implies$ <em>All A are C</em>; the end of one arrow must match the start of the next.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Паттерн уникальности: два совпали → хотя бы один нарушитель",
            mix: "3. Паттерн уникальности: два совпали → хотя бы один нарушитель",
            en: "3. The Uniqueness Pattern: Two Matches → At Least One Impostor"
          },
          content: {
            ru: "<p><strong>Правило уникальности:</strong> если у всех подлинных объектов признак различен («у настоящих банкнот серийные номера уникальны»), а у двух объектов этот признак <strong>совпал</strong>, то хотя бы один из них — не настоящий: «По крайней мере одна из двух банкнот — не настоящая».</p>" +
                "<p><strong>Разбор (паттерн задачи про банкноты):</strong> две найденные купюры имеют одинаковый серийный номер. Помогает ли вывод «обе фальшивые»? Нет: одна купюра может быть настоящей, а вторая — её точной копией. Железно только <em>«хотя бы одна не настоящая»</em> — две подлинные банкноты с одинаковым номером быть не могут. А «все банкноты в кассе фальшивые» — вывод ещё сильнее и из условия не следует.</p>",
            mix: "<p><strong>Uniqueness pattern:</strong> «Genuine banknotes always have unique serial numbers» + два совпавших номера $\\implies$ <strong>at least one is not genuine</strong> (хотя бы одна — не настоящая).</p>" +
                "<p><strong>Почему не «обе фальшивые»:</strong> одна купюра может быть настоящей, а вторая — её копией. Железна только слабая версия: «at least one is not genuine».</p>",
            en: "<p><strong>The uniqueness pattern:</strong> genuine banknotes always have unique serial numbers; two banknotes share the same number $\\implies$ <strong>at least one of them is not genuine</strong>.</p>" +
                "<p><strong>Why not 'both are counterfeit':</strong> one note may be genuine and the other its exact copy. Only the weak conclusion is forced — 'at least one is not genuine'; 'all notes in the register are counterfeit' goes further and does not follow.</p>"
          }
        }
      ]
    },
    {
      id: "w3x-ct-4",
      subject: "CT",
      topic: "Logic Puzzles",
      title: {
        ru: "Неделя 3 (Практикум): Рыцари и лжецы + сетки исключений 5×5",
        mix: "Неделя 3 (Практикум): Knights & Knaves + Таблицы исключений",
        en: "Week 3 (Workshop): Knights & Knaves and Elimination Grids"
      },
      readTime: "11 мин",
      summary: {
        ru: "Пошаговый метод решения головоломок пробника без угадывания: перебор гипотезы 'Кто говорит правду?' и заполнение таблиц сопоставления.",
        mix: "Пошаговый разбор Knights & Knaves (через проверку каждого кандидата на правду) и таблиц исключений $5\\times 5$.",
        en: "Systematic methods for truth-teller puzzles (case-testing) and 5×5 elimination logic grids without guesswork."
      },
      sections: [
        {
          type: "algorithm",
          title: {
            ru: "1. Алгоритм для «Рыцарей и лжецов» (Knights & Knaves)",
            mix: "1. Алгоритм для Knights & Knaves",
            en: "1. Algorithm for Truth-Teller Puzzles"
          },
          content: {
            ru: "<p><strong>Условие:</strong> Есть 4 ученика — Амир, Бекжан, Дана и Ерлан. Известно, что <strong>ровно один</strong> из них говорит правду, а трое лгут:</p>" +
                "<ul>" +
                "<li>Амир: «Это сделал Бекжан».</li>" +
                "<li>Бекжан: «Это сделал Ерлан».</li>" +
                "<li>Дана: «Это сделала не я».</li>" +
                "<li>Ерлан: «Бекжан лжёт».</li>" +
                "</ul>" +
                "<p><strong>Шаг 1: Ищи противоречащую пару!</strong><br>" +
                "Бекжан говорит «Это сделал Ерлан», а Ерлан отвечает «Бекжан лжёт». Один из них точно говорит правду, а другой лжёт! Так как правду говорит <strong>ровно один из всех четверых</strong>, значит Амир и Дана <strong>точно лгут</strong>!</p>" +
                "<p><strong>Шаг 2: Берём ложь Даны:</strong><br>" +
                "Дана сказала «Это сделала не я», и мы уже знаем, что она <strong>лжёт</strong>! Значит, <strong>это сделала Дана</strong>!</p>" +
                "<p><strong>Шаг 3: Проверка:</strong> Если сделала Дана, то Амир лжёт (✓), Бекжан лжёт (✓), Дана лжёт (✓), а Ерлан («Бекжан лжёт») говорит правду (✓). Всё сошлось за 20 секунд!</p>",
            mix: "<p><strong>Главный приём:</strong> Ищи два утверждения, которые <strong>противоречат друг другу</strong> (например, Бекжан: «Это Ерлан», Ерлан: «Бекжан лжёт»).</p>" +
                "<p>Если правдив <strong>ровно 1</strong> человек, то этот правдивый точно внутри противоречащей пары. Значит, <strong>все остальные гарантированно лгут</strong>!</p>" +
                "<p>Если Дана сказала «Не я» и она лжёт $\\implies$ виновна Дана. Проверяем оставшихся — ровно 1 правда и 3 лжи.</p>",
            en: "<p><strong>Key Trick:</strong> Look for a <strong>contradictory pair</strong> (e.g. Bekzhan says 'Erlan did it' and Erlan says 'Bekzhan is lying'). Exactly one of those two must be telling the truth.</p>" +
                "<p>If <strong>exactly one</strong> person out of four tells the truth, the truth-teller is inside that pair — so everyone else (Amir and Dana) must be <strong>lying</strong>. Since Dana lies when saying 'It wasn't me', <strong>Dana did it</strong>!</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Метод сетки для таблиц исключений",
            mix: "2. Сетка исключений для 4–5 объектов",
            en: "2. Elimination Grid Method"
          },
          content: {
            ru: "<p>В задачах «5 детей получили 5 разных призов» не держи всё в голове! Нарисуй на черновике маленькую таблицу (имена по строкам, призы по столбцам):</p>" +
                "<ol>" +
                "<li>Начинай с <strong>прямых фактов</strong> («Али не получил книгу» $\\to$ ставь $\\times$; «Мадина получила шахматы» $\\to$ ставь $\\checkmark$ и сразу вычёркивай крестиками $\\times$ всю строку Мадины и весь столбец «шахматы»).</li>" +
                "<li>Затем читай <strong>связки</strong> («Тот, кто получил глобус, старше Каната» $\\to$ значит Канат точно $\\times$ для глобуса).</li>" +
                "<li>Как только в строке или столбце остался <strong>один пустой квадрат</strong> — ставь $\\checkmark$ и снова вычёркивай остальную строку и столбец.</li>" +
                "</ol>" +
                "<p><strong>Готовая сетка 4×4 по шагам.</strong> Задача: Амир, Белла, Дастан и Карина заказали разные напитки — чай, кофе, сок, молоко. Амир — ни чай, ни кофе; Карина — ни сок, ни молоко; Белла — ни чай, ни кофе, ни сок; Дастан — ни кофе, ни молоко. Что заказал Дастан?</p>" +
                "<ol>" +
                "<li><strong>Шаг 1 — прямые запреты ($\\times$):</strong> Амир×чай, Амир×кофе; Карина×сок, Карина×молоко; Белла×чай, Белла×кофе, Белла×сок; Дастан×кофе, Дастан×молоко.</li>" +
                "<li><strong>Шаг 2 — строка с одним выжившим:</strong> у Беллы вычеркнуто 3 клетки из 4 — свободна только клетка «Молоко»: ставь $\\checkmark$ Белла×Молоко.</li>" +
                "<li><strong>Шаг 3 — каскад от $\\checkmark$:</strong> молоко занято — зачёркивай весь столбец «Молоко»: $\\times$ Амир×Молоко, $\\times$ Дастан×Молоко (Карина×Молоко уже вычеркнута).</li>" +
                "<li><strong>Шаг 4 — новый выживший:</strong> у Амира вычеркнуто всё, кроме «Сок»: $\\checkmark$ Амир×Сок; зачёркиваем столбец «Сок»: $\\times$ Дастан×Сок, $\\times$ Карина×Сок.</li>" +
                "<li><strong>Шаг 5 — остаток:</strong> Дастану остался только чай ($\\checkmark$ Дастан×Чай — кофе запрещён условием), Карине — кофе ($\\checkmark$ Карина×Кофе). <strong>Ответ: Дастан заказал чай.</strong></li>" +
                "</ol>" +
                "<p>Итоговая сетка ($\\times$ — невозможно, $\\checkmark$ — верно):</p>" +
                "<table class='w-full text-sm border border-slate-200 my-2'><thead class='bg-slate-100 text-slate-600'><tr><th class='px-2 py-1 text-left'></th><th class='px-2 py-1 text-center'>Чай</th><th class='px-2 py-1 text-center'>Кофе</th><th class='px-2 py-1 text-center'>Сок</th><th class='px-2 py-1 text-center'>Молоко</th></tr></thead><tbody class='divide-y divide-slate-100'>" +
                "<tr><td class='px-2 py-1'>Амир</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\checkmark$</td><td class='px-2 py-1 text-center'>$\\times$</td></tr>" +
                "<tr><td class='px-2 py-1'>Белла</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\checkmark$</td></tr>" +
                "<tr><td class='px-2 py-1'>Дастан</td><td class='px-2 py-1 text-center'>$\\checkmark$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td></tr>" +
                "<tr><td class='px-2 py-1'>Карина</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\checkmark$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td></tr>" +
                "</tbody></table>",
            mix: "<p>В задачах с 4–5 людьми и предметами рисуй мини-матрицу на черновике:</p>" +
                "<ol>" +
                "<li>Прямые запреты отмечай $\\times$, точные совпадения — $\\checkmark$.</li>" +
                "<li>После каждого $\\checkmark$ сразу зачёркивай крестиками всю строку и столбец.</li>" +
                "<li>Косвенные подсказки («владелец красной машины старше Саши») дают скрытый $\\times$ (Саша $\\neq$ красная машина).</li>" +
                "</ol>" +
                "<p><strong>Готовая сетка 4×4 (задача про напитки):</strong> Амир — ни чай, ни кофе; Карина — ни сок, ни молоко; Белла — ни чай, ни кофе, ни сок; Дастан — ни кофе, ни молоко.</p>" +
                "<ol>" +
                "<li>Прямые запреты — $\\times$. У Беллы вычеркнуто 3 клетки из 4 $\\implies$ $\\checkmark$ Белла×Молоко.</li>" +
                "<li>От $\\checkmark$ зачёркивай столбец «Молоко» (Амир, Дастан — $\\times$).</li>" +
                "<li>У Амира осталась только клетка «Сок» $\\implies$ $\\checkmark$ Амир×Сок; зачёркиваем столбец «Сок» (Дастан — $\\times$).</li>" +
                "<li>Дастану остался чай ($\\checkmark$), Карине — кофе ($\\checkmark$). <strong>Ответ: Дастан — чай.</strong></li>" +
                "</ol>" +
                "<table class='w-full text-sm border border-slate-200 my-2'><thead class='bg-slate-100 text-slate-600'><tr><th class='px-2 py-1 text-left'></th><th class='px-2 py-1 text-center'>Чай</th><th class='px-2 py-1 text-center'>Кофе</th><th class='px-2 py-1 text-center'>Сок</th><th class='px-2 py-1 text-center'>Молоко</th></tr></thead><tbody class='divide-y divide-slate-100'>" +
                "<tr><td class='px-2 py-1'>Амир</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\checkmark$</td><td class='px-2 py-1 text-center'>$\\times$</td></tr>" +
                "<tr><td class='px-2 py-1'>Белла</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\checkmark$</td></tr>" +
                "<tr><td class='px-2 py-1'>Дастан</td><td class='px-2 py-1 text-center'>$\\checkmark$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td></tr>" +
                "<tr><td class='px-2 py-1'>Карина</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\checkmark$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td></tr>" +
                "</tbody></table>",
            en: "<p>For matching 5 people to 5 items, draw a quick grid on scrap paper:</p>" +
                "<ol>" +
                "<li>Mark direct negatives with $\\times$ and direct matches with $\\checkmark$.</li>" +
                "<li>Whenever you place a $\\checkmark$, immediately fill the rest of that row and column with $\\times$.</li>" +
                "<li>Use indirect clues ('the chess winner is older than Sara' $\\implies$ Sara $\\times$ chess) to force the remaining cells.</li>" +
                "</ol>" +
                "<p><strong>A filled 4×4 grid, step by step.</strong> Amir, Bella, Dastan and Karina each order a different drink: tea, coffee, juice or milk. Amir orders neither tea nor coffee; Karina orders neither juice nor milk; Bella orders neither tea, coffee nor juice; Dastan orders neither coffee nor milk. What does Dastan order?</p>" +
                "<ol>" +
                "<li><strong>Step 1 — direct bans ($\\times$):</strong> Amir×tea, Amir×coffee; Karina×juice, Karina×milk; Bella×tea, Bella×coffee, Bella×juice; Dastan×coffee, Dastan×milk.</li>" +
                "<li><strong>Step 2 — the row with one survivor:</strong> Bella has 3 of 4 cells crossed out — only 'Milk' is free: place $\\checkmark$ on Bella×Milk.</li>" +
                "<li><strong>Step 3 — cascade from the $\\checkmark$:</strong> milk is taken, so cross out the whole Milk column: $\\times$ Amir×Milk, $\\times$ Dastan×Milk (Karina×Milk is already crossed).</li>" +
                "<li><strong>Step 4 — a new survivor:</strong> Amir has only 'Juice' left: $\\checkmark$ Amir×Juice; cross out the Juice column: $\\times$ Dastan×Juice, $\\times$ Karina×Juice.</li>" +
                "<li><strong>Step 5 — the remainder:</strong> only tea is left for Dastan ($\\checkmark$ Dastan×Tea — coffee was banned by the clues), and coffee for Karina ($\\checkmark$ Karina×Coffee). <strong>Answer: Dastan orders tea.</strong></li>" +
                "</ol>" +
                "<p>The final grid ($\\times$ — impossible, $\\checkmark$ — certain):</p>" +
                "<table class='w-full text-sm border border-slate-200 my-2'><thead class='bg-slate-100 text-slate-600'><tr><th class='px-2 py-1 text-left'></th><th class='px-2 py-1 text-center'>Tea</th><th class='px-2 py-1 text-center'>Coffee</th><th class='px-2 py-1 text-center'>Juice</th><th class='px-2 py-1 text-center'>Milk</th></tr></thead><tbody class='divide-y divide-slate-100'>" +
                "<tr><td class='px-2 py-1'>Amir</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\checkmark$</td><td class='px-2 py-1 text-center'>$\\times$</td></tr>" +
                "<tr><td class='px-2 py-1'>Bella</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\checkmark$</td></tr>" +
                "<tr><td class='px-2 py-1'>Dastan</td><td class='px-2 py-1 text-center'>$\\checkmark$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td></tr>" +
                "<tr><td class='px-2 py-1'>Karina</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\checkmark$</td><td class='px-2 py-1 text-center'>$\\times$</td><td class='px-2 py-1 text-center'>$\\times$</td></tr>" +
                "</tbody></table>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Пересечение множеств внутри Logic Puzzles: $\\max(0,\\; A + B - N)$",
            mix: "3. Пересечение множеств: $\\max(0,\\; A + B - N)$",
            en: "3. Set Overlap Inside Logic Puzzles: $\\max(0,\\; A + B - N)$"
          },
          content: {
            ru: "<p>Задача «В IT-клубе 15 участников. Минимум 10 пишут на Python и минимум 9 — на JavaScript» — это пересечение множеств, хотя тег у задачи Logic Puzzles. Формула (она же живёт в теме Formal Logic):</p>" +
                "$$\\text{Min}(A \\cap B) = \\max(0,\\; A + B - N)$$" +
                "<ul>" +
                "<li><strong>Считай:</strong> $10 + 9 - 15 = 4$ $\\implies$ «минимум 4 знают оба языка» — верный вариант «не менее 4».</li>" +
                "<li><strong>Отсечка:</strong> если бы $A + B < N$ (скажем, 5 и 4 при $N = 15$), формула дала бы минус — значит, пересечение может быть пустым, и гарантировано 0.</li>" +
                "<li><strong>«Минимум» ≠ «ровно»:</strong> гарантировано «at least 4», а не «exactly 4» — оба языка могут знать все 9 изучающих JavaScript.</li>" +
                "<li><strong>Максимум</strong> пересечения — $\\min(A, B)$: меньший круг целиком внутри большего.</li>" +
                "</ul>",
            mix: "<p>«15 участников, минимум 10 — Python, минимум 9 — JavaScript» — это пересечение множеств. Формула: $\\text{Min}(A \\cap B) = \\max(0,\\; A + B - N) = 10 + 9 - 15 = 4$ $\\implies$ «at least 4» (не «exactly 4»). Если $A + B < N$ — отсечка даёт 0: пересечение может быть пустым. Максимум пересечения — $\\min(A, B)$.</p>",
            en: "<p>'A coding club has 15 members; at least 10 code in Python and at least 9 in JavaScript' is a set-overlap question, even though the tag says Logic Puzzles. The formula (it also lives in the Formal Logic topic): $\\text{Min}(A \\cap B) = \\max(0,\\; A + B - N) = 10 + 9 - 15 = 4$, so the guarantee is 'at least 4', never 'exactly 4' — up to 9 members could know both. If $A + B < N$, the clamp gives 0: the overlap may be empty. The maximum overlap is $\\min(A, B)$.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "4. «Unless / если не A или не B»: перевод в $\\neg(A \\lor B)$",
            mix: "4. «Unless / если не A или не B» → $\\neg(A \\lor B)$",
            en: "4. 'Unless / if not A or not B' as $\\neg(A \\lor B)$"
          },
          content: {
            ru: "<p><strong>Перевод:</strong> «Поездка в горы состоится, если не пойдёт сильный дождь или не закроют перевал». Блокирующее условие — «дождь <em>или</em> закрытый перевал», то есть $R \\lor C$; поездка идёт, когда $\\neg(R \\lor C)$ (ни дождя, ни закрытия).</p>" +
                "<p><strong>Отказ условия → сработала хотя бы одна причина:</strong> если поездка НЕ состоялась, контрапозитив даёт $R \\lor C$ — случилось <strong>хотя бы одно</strong> из двух: дождь, закрытие перевала или оба сразу. Не «и оба»!</p>" +
                "<p><strong>Ловушка ответа:</strong> «дождь И перевал» — слишком сильно («или» не требует обоих); «только дождь» — слишком слабо (мог быть только перевал). Верен вариант «хотя бы одно из двух».</p>",
            mix: "<p><strong>Перевод:</strong> «The trip goes ahead unless heavy rain or a closed pass»: блокирующее условие — $R \\lor C$ (дождь <em>или</em> закрытый перевал); поездка идёт при $\\neg(R \\lor C)$.</p>" +
                "<p><strong>Отказ условия:</strong> поездка НЕ состоялась $\\implies R \\lor C$ — сработала <strong>хотя бы одна</strong> причина (или обе). «Обе сразу» — ловушка: «или» их не требует.</p>",
            en: "<p><strong>Translation:</strong> 'The trip goes ahead unless heavy rain or a closed pass' — the blocking condition is 'rain OR closed pass', $R \\lor C$; the trip happens exactly when $\\neg(R \\lor C)$ (no rain and no closure).</p>" +
                "<p><strong>Condition fails → at least one cause fired:</strong> if the trip did NOT go ahead, the contrapositive gives $R \\lor C$ — <strong>at least one</strong> of the two happened (rain, the closed pass, or both). 'Both happened' is too strong: 'or' does not require both; 'only rain' is too weak: the pass alone could explain it.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "5. Встречное движение: «окно встреч = 2 × время в пути»",
            mix: "5. Встречное движение: «окно встреч = 2 × время в пути»",
            en: "5. Head-On Motion: the Meeting Window = 2 × Travel Time"
          },
          content: {
            ru: "<p><strong>Задача (hard, трамваи):</strong> трамваи ходят между двумя конечными через равные интервалы; путь в каждую сторону занимает ровно 1 час. Трамвай выезжает из Whitesea и за час пути встречает 6 трамваев, идущих в обратную сторону (не считая трамваев на конечных). Как часто отправляются трамваи из Greylake?</p>" +
                "<p><strong>Вывод «окна встреч» — шаг за шагом:</strong></p>" +
                "<ol>" +
                "<li>Наш трамвай на линии с момента $t = 0$ до $t = 60$ минут: время в пути $T = 60$ мин.</li>" +
                "<li>Встречный трамвай может нас встретить, только пока оба на линии: он выехал из Greylake в момент $s$ и будет на линии до $s + T$.</li>" +
                "<li>Отрезки $[0; T]$ и $[s; s + T]$ пересекаются, когда $s > -T$ (иначе он выехал раньше и уже приехал на нашу конечную — трамваи на конечных не считаем) и $s < T$ (иначе он выехал после нашего приезда). Итого: $-T < s < T$.</li>" +
                "<li>Значит, встречными являются все трамваи, выехавшие из Greylake <strong>за час до нашего выезда И в течение нашего часа пути</strong>: окно встреч $= 2 \\times T = 2 \\times 60 = 120$ минут.</li>" +
                "<li>В это окно попадают 6 трамваев — шесть равных интервалов укладываются в 120 минут: $120 / 6 = 20$ минут. <strong>Ответ: каждые 20 минут.</strong></li>" +
                "</ol>" +
                "<p><strong>Ловушка:</strong> разделить $60 / 6 = 10$ — значит забыть трамваи, которые были на линии УЖЕ при нашем выезде (они нас тоже встречают). Отсюда и правило: <strong>окно встреч = 2 × время в пути</strong>.</p>",
            mix: "<p><strong>Правило «окно встреч = 2 × время в пути» (полный вывод):</strong> трамвай на линии $[0; T]$ встречает все встречные, выехавшие в окне $(-T; T)$: те, что уже были на линии при нашем выезде ($s > -T$), и те, что выедут за наш час пути ($s < T$). Окно $= 2T = 120$ минут.</p>" +
                "<p><strong>Трамваи (hard):</strong> 6 встречных трамваев заполняют окно 120 минут $\\implies 120 / 6 = 20$ минут. Ловушка $60 / 6 = 10$ — забыть трамваи, уже шедшие навстречу при нашем старте.</p>",
            en: "<p><strong>The meeting-window rule (= 2 × travel time), derived:</strong> a tram on the line during $[0, T]$ meets every oncoming tram that left the other terminus inside the window $(-T, T)$ — those already on the line when we depart ($s > -T$; the ones at the terminals don't count) and those leaving during our own hour ($s < T$). The window is $2T = 120$ minutes.</p>" +
                "<p><strong>Trams (hard):</strong> six oncoming trams fill the 120-minute window $\\implies 120 / 6 = 20$ minutes between departures. The trap is $60 / 6 = 10$ — forgetting the trams already heading our way when we set off.</p>"
          }
        }
      ]
    },
    {
      id: "w3x-math-1",
      subject: "Math",
      topic: "Inequalities & Modulus",
      title: {
        ru: "Неделя 3 (Практикум): Модули и логарифмические неравенства с ОДЗ",
        mix: "Неделя 3 (Практикум): Модули и логарифмические неравенства (ОДЗ)",
        en: "Week 3 (Workshop): Modulus Equations and Log Inequalities with Domain"
      },
      readTime: "8 мин",
      summary: {
        ru: "Три детально решённых примера из самых опасных номеров пробника (№15, №22, №23): модуль в степени, модуль от квадратного трёхчлена и основание логарифма меньше 1.",
        mix: "3 пошаговых примера: $25^{|x-2|}=5^{3x-1}$, $|x^2-6x+5|=5$ и $\\log_{1/2}(x^2-3x)\\ge -2$ с обязательной проверкой ОДЗ.",
        en: "Three fully solved exam-style problems: exponential equations with modulus, quadratic modulus equations, and log inequalities with base < 1."
      },
      sections: [
        {
          type: "algorithm",
          title: {
            ru: "Примеры 1 и 2: Уравнения с модулем (проверка корней обязательна!)",
            mix: "Примеры 1 и 2: Уравнения с модулем и проверка корней",
            en: "Examples 1 & 2: Modulus Equations and Root Checking"
          },
          content: {
            ru: "<p><strong>Пример 1 (Модуль в показателе степени):</strong> Решите $25^{|x - 2|} = 5^{3x - 1}$.</p>" +
                "<ol>" +
                "<li>Приводим к основанию $5$: $5^{2|x - 2|} = 5^{3x - 1} \\implies 2|x - 2| = 3x - 1$.</li>" +
                "<li>Так как $2|x-2| \\ge 0$, сразу видим условие: $3x - 1 \\ge 0 \\implies x \\ge \\frac{1}{3}$.</li>" +
                "<li><strong>Случай $x \\ge 2$:</strong> $2(x - 2) = 3x - 1 \\implies 2x - 4 = 3x - 1 \\implies x = -3$. Но $-3 < 2$ — <strong>посторонний корень</strong>!</li>" +
                "<li><strong>Случай $x < 2$:</strong> $2(2 - x) = 3x - 1 \\implies 4 - 2x = 3x - 1 \\implies 5x = 5 \\implies x = 1$. Проверяем: $1 < 2$ и $3(1)-1 = 2 \\ge 0$. <strong>Ответ: $x = 1$.</strong></li>" +
                "</ol>" +
                "<p><strong>Пример 2 (Модуль от квадратного выражения):</strong> Найдите сумму всех действительных корней $|x^2 - 6x + 5| = 5$.</p>" +
                "<ol>" +
                "<li>Раскрываем модуль на два уравнения: $x^2 - 6x + 5 = 5$ <strong>или</strong> $x^2 - 6x + 5 = -5$.</li>" +
                "<li>Первое: $x^2 - 6x = 0 \\implies x(x - 6) = 0 \\implies x_1 = 0,\\; x_2 = 6$ (оба действительные, сумма $= 6$).</li>" +
                "<li>Второе: $x^2 - 6x + 10 = 0$. Проверяем дискриминант: $\\Delta = 36 - 40 = -4 < 0$ — <strong>корней НЕТ!</strong></li>" +
                "<li><strong>Опасная ловушка!</strong> Если слепо применить Виета ко второму уравнению, получишь лишнюю сумму $+6$ и ошибёшься ($12$ вместо $6$). Всегда проверяй $\\Delta \\ge 0$! <strong>Ответ: $6$.</strong></li>" +
                "</ol>",
            mix: "<p><strong>Пример 1:</strong> $25^{|x - 2|} = 5^{3x - 1} \\implies 2|x - 2| = 3x - 1$.<br>" +
                "• При $x \\ge 2$: $2x - 4 = 3x - 1 \\implies x = -3$ (не подходит, т.к. $-3 < 2$).<br>" +
                "• При $x < 2$: $4 - 2x = 3x - 1 \\implies x = 1$ (подходит!). <strong>Ответ: $1$.</strong></p>" +
                "<p><strong>Пример 2:</strong> Сумма корней $|x^2 - 6x + 5| = 5$:<br>" +
                "• $x^2 - 6x + 5 = 5 \\implies x^2 - 6x = 0 \\implies x = 0, 6$ (сумма $6$).<br>" +
                "• $x^2 - 6x + 5 = -5 \\implies x^2 - 6x + 10 = 0$: $\\Delta = 36 - 40 < 0$ (корней нет!).<br>" +
                "<strong>Ответ: $6$</strong> (не попадись на теорему Виета при $\\Delta < 0$!).</p>",
            en: "<p><strong>Example 1:</strong> Solve $25^{|x - 2|} = 5^{3x - 1}$.<br>" +
                "Rewrite as $2|x - 2| = 3x - 1$.<br>" +
                "• For $x \\ge 2$: $2x - 4 = 3x - 1 \\implies x = -3$ (invalid, since $-3 < 2$).<br>" +
                "• For $x < 2$: $4 - 2x = 3x - 1 \\implies x = 1$ (valid!). <strong>Answer: $x = 1$.</strong></p>" +
                "<p><strong>Example 2:</strong> Sum of all real roots of $|x^2 - 6x + 5| = 5$.<br>" +
                "• $x^2 - 6x + 5 = 5 \\implies x(x - 6) = 0 \\implies x = 0, 6$.<br>" +
                "• $x^2 - 6x + 5 = -5 \\implies x^2 - 6x + 10 = 0$ has $\\Delta = 36 - 40 = -4 < 0$ (no real roots!).<br>" +
                "<strong>Answer: $6$.</strong> Never apply Vieta's sum without checking $\\Delta \\ge 0$!</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "Пример 3: Логарифмическое неравенство с основанием 1/2 и ОДЗ",
            mix: "Пример 3: $\\log_{1/2}(x^2 - 3x) \\ge -2$ — разворот знака + ОДЗ",
            en: "Example 3: Log Inequality with Base < 1 and Domain"
          },
          content: {
            ru: "<p><strong>Задача:</strong> Решите $\\log_{1/2}(x^2 - 3x) \\ge -2$.</p>" +
                "<ol>" +
                "<li><strong>Шаг 1 — ОДЗ (аргумент строго $> 0$):</strong> $x^2 - 3x > 0 \\implies x(x - 3) > 0 \\implies x \\in (-\\infty; 0) \\cup (3; +\\infty)$.</li>" +
                "<li><strong>Шаг 2 — Основание $\\frac{1}{2} < 1$, значит ЗНАК МЕНЯЕТСЯ:</strong><br>" +
                "$$x^2 - 3x \\le \\left(\\frac{1}{2}\\right)^{-2} = 4$$</li>" +
                "<li>Решаем $x^2 - 3x - 4 \\le 0 \\implies (x - 4)(x + 1) \\le 0 \\implies x \\in [-1; 4]$.</li>" +
                "<li><strong>Шаг 3 — Пересекаем с ОДЗ:</strong> вырезаем отрезок $[0; 3]$ из $[-1; 4]$:<br>" +
                "$$x \\in [-1; 0) \\cup (3; 4]$$</li>" +
                "</ol>" +
                "<p><em>Проверка граничных точек:</em> $x = 0$ и $x = 3$ обнуляют аргумент логарифма $\\to$ скобки обязательно <strong>круглые</strong>!</p>",
            mix: "<p>Решаем $\\log_{1/2}(x^2 - 3x) \\ge -2$ в 3 шага:</p>" +
                "<ol>" +
                "<li><strong>ОДЗ:</strong> $x^2 - 3x > 0 \\implies x < 0$ или $x > 3$.</li>" +
                "<li><strong>Основание $< 1$ (разворот знака!):</strong> $x^2 - 3x \\le (1/2)^{-2} = 4 \\implies x^2 - 3x - 4 \\le 0 \\implies -1 \\le x \\le 4$.</li>" +
                "<li><strong>Пересечение с ОДЗ:</strong> $[-1; 0) \\cup (3; 4]$.</li>" +
                "</ol>",
            en: "<p>Solve $\\log_{1/2}(x^2 - 3x) \\ge -2$ in 3 steps:</p>" +
                "<ol>" +
                "<li><strong>Domain:</strong> $x^2 - 3x > 0 \\implies x < 0$ or $x > 3$.</li>" +
                "<li><strong>Base $< 1$ (flip the inequality!):</strong> $x^2 - 3x \\le (1/2)^{-2} = 4 \\implies (x - 4)(x + 1) \\le 0 \\implies -1 \\le x \\le 4$.</li>" +
                "<li><strong>Intersect with domain:</strong> $[-1, 0) \\cup (3, 4]$.</li>" +
                "</ol>"
          }
        }
      ]
    },
    {
      id: "w3x-math-2",
      subject: "Math",
      topic: "Geometry & Trig",
      title: {
        ru: "Неделя 3 (Практикум): Прямоугольные треугольники и тригонометрия",
        mix: "Неделя 3 (Практикум): Geometry & Trig — 4 главных шаблона",
        en: "Week 3 (Workshop): Right Triangles and Trigonometry Templates"
      },
      readTime: "8 мин",
      summary: {
        ru: "Полный разбор геометрических и тригонометрических задач из пробника Cardiff: треугольник 30–60–90 (площадь и периметр), высота к гипотенузе (прямой и обратный ход), разность 4-х степеней и табличные значения без калькулятора.",
        mix: "Разбор задач №1, №21, №24: треугольник 30–60–90, $CH = \\sqrt{AH\\cdot HB}$, $\\cos^4 2\\alpha - \\sin^4 2\\alpha$ и табличные углы.",
        en: "Worked solutions for the exact geometry and trig patterns tested: 30-60-90 triangles, altitude to hypotenuse, double-angle identities, and exact values."
      },
      sections: [
        {
          type: "algorithm",
          title: {
            ru: "1. Треугольник 30–60–90 и высота к гипотенузе",
            mix: "1. Треугольник 30–60–90 и $CH = \\sqrt{AH \\cdot HB}$",
            en: "1. 30-60-90 Triangle and Altitude to the Hypotenuse"
          },
          content: {
            ru: "<p><strong>Пример 1 (Задача №21 пробника):</strong> В прямоугольном треугольнике $ABC$ ($\\angle C = 90^\\circ$) угол $A$ вдвое больше угла $B$, а гипотенуза $AB = 10$ см. Найдите площадь.</p>" +
                "<ol>" +
                "<li>$\\angle A + \\angle B = 90^\\circ$ и $\\angle A = 2\\angle B \\implies 3\\angle B = 90^\\circ \\implies \\angle B = 30^\\circ,\\; \\angle A = 60^\\circ$.</li>" +
                "<li>Катет напротив $30^\\circ$ равен половине гипотенузы: $AC = 10 / 2 = 5$.</li>" +
                "<li>Второй катет больше в $\\sqrt{3}$ раз: $BC = 5\\sqrt{3}$.</li>" +
                "<li>Площадь: $S = \\frac{1}{2} \\cdot 5 \\cdot 5\\sqrt{3} = \\frac{25\\sqrt{3}}{2}$.</li>" +
                "<li><strong>Периметр (его спрашивают не реже площади!):</strong> $P = AC + BC + AB = 5 + 5\\sqrt{3} + 10 = 15 + 5\\sqrt{3}$ см — складывают все три стороны.</li>" +
                "</ol>" +
                "<p><strong>Пример 2 (Задача №24 пробника):</strong> Высота $CH$ к гипотенузе $AB$ делит её на отрезки $AH = 4$ и $HB = 9$. Найдите $CH$ и катет $AC$.</p>" +
                "<ul>" +
                "<li><strong>Высота:</strong> $CH = \\sqrt{AH \\cdot HB} = \\sqrt{4 \\cdot 9} = 6$.</li>" +
                "<li><strong>Катет через проекцию:</strong> $AC = \\sqrt{AH \\cdot AB} = \\sqrt{4 \\cdot (4+9)} = \\sqrt{52} = 2\\sqrt{13}$.</li>" +
                "<li><strong>Обратный ход:</strong> если даны $CH$ и $HB$, а отрезки гипотенузы — нет, вырази $AH$ из той же формулы: $AH = \\frac{CH^2}{HB}$, затем $AB = AH + HB$. Пример: $CH = 6$, $HB = 9 \\Rightarrow AH = \\frac{36}{9} = 4 \\Rightarrow AB = 4 + 9 = 13$ см.</li>" +
                "</ul>",
            mix: "<p><strong>Пример 1 ($30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$):</strong> $AB = 10$, $\\angle A = 2\\angle B \\implies \\angle B = 30^\\circ$.<br>" +
                "Катеты: $AC = 5$ и $BC = 5\\sqrt{3} \\implies S = \\frac{1}{2} \\cdot 5 \\cdot 5\\sqrt{3} = \\frac{25\\sqrt{3}}{2}$; периметр $P = 5 + 5\\sqrt{3} + 10 = 15 + 5\\sqrt{3}$.</p>" +
                "<p><strong>Пример 2 (Высота к гипотенузе):</strong> $AH = 4,\\; HB = 9 \\implies CH = \\sqrt{4 \\cdot 9} = 6$, а катет $AC = \\sqrt{AH \\cdot AB} = \\sqrt{4 \\cdot 13} = 2\\sqrt{13}$. <strong>Обратный ход:</strong> даны $CH$ и $HB$? Тогда $AH = \\frac{CH^2}{HB}$ и $AB = AH + HB$ (пример: $CH = 6$, $HB = 9 \\Rightarrow AH = 4 \\Rightarrow AB = 13$).</p>",
            en: "<p><strong>Example 1 (30-60-90 Triangle):</strong> In right $\\triangle ABC$ with $AB = 10$ and $\\angle A = 2\\angle B$, we get $\\angle B = 30^\\circ$. Legs are $5$ and $5\\sqrt{3}$, so Area $= \\frac{1}{2}(5)(5\\sqrt{3}) = \\frac{25\\sqrt{3}}{2}$ and the perimeter is $P = 5 + 5\\sqrt{3} + 10 = 15 + 5\\sqrt{3}$ cm.</p>" +
                "<p><strong>Example 2 (Altitude to Hypotenuse):</strong> If $AH = 4$ and $HB = 9$, then $CH = \\sqrt{4 \\cdot 9} = 6$ and leg $AC = \\sqrt{AH \\cdot AB} = \\sqrt{4 \\cdot 13} = 2\\sqrt{13}$. <strong>Inverse route:</strong> when $CH$ and $HB$ are given instead of the segments, use $AH = \\frac{CH^2}{HB}$ and then $AB = AH + HB$ (e.g. $CH = 6$, $HB = 9$ give $AH = 4$ and $AB = 13$ cm).</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Тригонометрия двойного угла и табличные значения",
            mix: "2. $\\cos^4(2\\alpha) - \\sin^4(2\\alpha)$ и тупые углы",
            en: "2. Double-Angle Identities and Obtuse Angles"
          },
          content: {
            ru: "<p><strong>Пример 3 (Задача №1 пробника):</strong> Упростите $\\cos^4(2\\alpha) - \\sin^4(2\\alpha)$.</p>" +
                "<ol>" +
                "<li>Разность квадратов: $(\\cos^2 2\\alpha - \\sin^2 2\\alpha)(\\cos^2 2\\alpha + \\sin^2 2\\alpha)$.</li>" +
                "<li>Вторая скобка равна $1$ (основное тождество).</li>" +
                "<li>Первая скобка — косинус двойного угла для $2\\alpha$: $\\cos(2 \\cdot 2\\alpha) = \\cos(4\\alpha)$.</li>" +
                "</ol>" +
                "<p><strong>Таблица табличных значений (30°/45°/60°) — выучить наизусть:</strong><br>" +
                "• $\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}$; &nbsp;&nbsp; • $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$; &nbsp;&nbsp; • $\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$.<br>" +
                "Отсюда, например, $\\cos^2 45^\\circ = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{2}{4} = \\frac{1}{2}$ — именно это значение нужно в №24 пробника: $\\sin 120^\\circ \\cdot \\cos 150^\\circ + \\cos^2 45^\\circ = -\\frac{3}{4} + \\frac{1}{2} = -\\frac{1}{4}$.</p>" +
                "<p><strong>Быстрая таблица тупых углов (без калькулятора):</strong><br>" +
                "• $\\sin(180^\\circ - \\alpha) = +\\sin\\alpha$ (во 2-й четверти синус положительный: $\\sin 120^\\circ = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$).<br>" +
                "• $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$ (косинус отрицательный: $\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$).</p>",
            mix: "<p><strong>Пример 3:</strong> $\\cos^4(2\\alpha) - \\sin^4(2\\alpha) = (\\cos^2 2\\alpha - \\sin^2 2\\alpha)\\cdot 1 = \\cos(4\\alpha)$.</p>" +
                "<p><strong>Табличные значения:</strong> $\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}$; $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$; $\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$. Значит $\\cos^2 45^\\circ = \\frac{1}{2}$.</p>" +
                "<p><strong>Тупые углы:</strong> $\\sin 120^\\circ = +\\frac{\\sqrt{3}}{2}$, но $\\cos 120^\\circ = -\\frac{1}{2}$ и $\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$ (знак минус во II четверти!).</p>",
            en: "<p><strong>Example 3:</strong> $\\cos^4(2\\alpha) - \\sin^4(2\\alpha) = (\\cos^2 2\\alpha - \\sin^2 2\\alpha)(\\cos^2 2\\alpha + \\sin^2 2\\alpha) = \\cos(4\\alpha) \\cdot 1 = \\cos(4\\alpha)$.</p>" +
                "<p><strong>Standard values:</strong> $\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}$; $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$; $\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$. Hence $\\cos^2 45^\\circ = \\frac{1}{2}$.</p>" +
                "<p><strong>Obtuse angles:</strong> In Quadrant II, sine is positive ($\\sin 120^\\circ = \\frac{\\sqrt{3}}{2}$) while cosine is negative ($\\cos 120^\\circ = -\\frac{1}{2}$, $\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$).</p>"
          }
        }
      ]
    }
  );

  // ================= EXTRA QUESTIONS (WEEK 3 — 24 НОВЫЕ ЗАДАЧИ) =================
  D.questions.push(
    // --- CT: Causal Flaws (+4) ---
    {
      id: "w3x-q-1",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В стране X люди, живущие в городах с самым большим числом аптек на душу населения, чаще жалуются на хронические болезни. Автор делает вывод: «Открытие новых аптек заставляет людей чувствовать себя больными». Какая ошибка допущена в рассуждении?",
        mix: "In Country X, residents of cities with the most pharmacies per capita report chronic illnesses more often. Author: 'Opening more pharmacies makes people feel sicker.' What flaw does this argument make?",
        en: "In Country X, residents of cities with the most pharmacies per capita report chronic illnesses more often. Author: 'Opening more pharmacies makes people feel sicker.' What flaw does this argument make?"
      },
      options: {
        ru: [
          "A) Статистика по аптекам не учитывает стоимость лекарств.",
          "B) Обратная причинность: аптеки открываются там, где уже живут более пожилые или чаще болеющие люди.",
          "C) Не указано, какие именно хронические болезни лечат в этих городах.",
          "D) Выборка включает только крупные города без сельской местности."
        ],
        mix: [
          "A) Pharmacy statistics ignore the price of medicines.",
          "B) Reverse causation: pharmacies open where older or chronically ill populations already create high demand.",
          "C) It does not list which specific chronic illnesses are reported.",
          "D) The data covers only cities and excludes rural villages."
        ],
        en: [
          "A) Pharmacy statistics ignore the price of medicines.",
          "B) Reverse causation: pharmacies open where older or chronically ill populations already create high demand.",
          "C) It does not list which specific chronic illnesses are reported.",
          "D) The data covers only cities and excludes rural villages."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — обратная причинно-следственная связь: не аптеки вызывают болезни, а высокий спрос со стороны болеющих людей привлекает открытие аптек.",
          mix: "B — обратная причинность (reverse causation): спрос со стороны болеющих людей притягивает аптеки, а не наоборот.",
          en: "B — reverse causation: higher illness rates create demand that attracts pharmacies, rather than pharmacies causing illness."
        },
        distractors: {
          ru: [
            "A, C, D — второстепенные детали, не объясняющие перепутанную стрелку причины и следствия."
          ],
          mix: [
            "A, C, D — второстепенные детали, не затрагивающие логическую ошибку."
          ],
          en: [
            "A, C, D — minor details that do not address the reversed causal arrow."
          ]
        }
      }
    },
    {
      id: "w3x-q-2",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "За последние 10 лет количество домашних кондиционеров в городе выросло втрое, и за те же 10 лет заметно выросло число обращений с тепловым ударом. Что лучше всего объясняет эту связь?",
        mix: "Over the past 10 years, the number of home air conditioners in a city tripled, and hospital visits for heatstroke also rose sharply. What best explains this link?",
        en: "Over the past 10 years, the number of home air conditioners in a city tripled, and hospital visits for heatstroke also rose sharply. What best explains this link?"
      },
      options: {
        ru: [
          "A) Кондиционеры сами нагревают воздух на улицах и вызывают тепловые удары у всех прохожих.",
          "B) Люди стали чаще ходить в больницы из-за рекламы медицинских услуг.",
          "C) Общая причина: лето в городе стало значительно жарче, что вызвало и покупку кондиционеров, и тепловые удары.",
          "D) Врачи изменили правила записи обращений пациентов."
        ],
        mix: [
          "A) Air conditioners heat up street air and cause heatstroke in passers-by.",
          "B) People visit hospitals more often because of medical advertising.",
          "C) A common cause: summers became much hotter, driving both air-conditioner purchases and heatstroke cases.",
          "D) Doctors changed how hospital visits are recorded."
        ],
        en: [
          "A) Air conditioners heat up street air and cause heatstroke in passers-by.",
          "B) People visit hospitals more often because of medical advertising.",
          "C) A common cause: summers became much hotter, driving both air-conditioner purchases and heatstroke cases.",
          "D) Doctors changed how hospital visits are recorded."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — классическая скрытая третья переменная (common cause): более жаркое лето вызывает одновременно и рост покупок кондиционеров, и рост тепловых ударов.",
          mix: "C — классический common cause: аномальная жара вызывает и покупку кондиционеров, и тепловые удары.",
          en: "C — classic common cause: hotter summers independently drive both air-conditioner sales and heatstroke cases."
        },
        distractors: {
          ru: [
            "A — маловероятно как главная причина; B, D — не объясняют одновременный рост покупок кондиционеров."
          ],
          mix: [
            "A — крайнее предположение; B, D — не объясняют рост числа кондиционеров."
          ],
          en: [
            "A — implausible primary driver; B, D — fail to explain why air-conditioner purchases tripled."
          ]
        }
      }
    },
    {
      id: "w3x-q-3",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В январе ученики 11 класса жалуются на сильную сонливость. Школьный психолог считает, что причина — стресс от пробных экзаменов в январе. Медсестра утверждает, что причина — недостаток солнечного света зимой. Какое наблюдение поможет различить эти две версии?",
        mix: "In January, Year 11 students complain of extreme sleepiness. The counsellor blames January mock exams; the nurse blames lack of winter sunlight. Which observation best helps distinguish the two explanations?",
        en: "In January, Year 11 students complain of extreme sleepiness. The counsellor blames January mock exams; the nurse blames lack of winter sunlight. Which observation best helps distinguish the two explanations?"
      },
      options: {
        ru: [
          "A) Проверить, сколько часов спят ученики 11 класса в летние каникулы.",
          "B) Сравнить уровень сонливости в январе у учеников 8 класса, у которых нет никаких экзаменов.",
          "C) Спросить учеников 11 класса, какой предмет кажется им самым трудным.",
          "D) Посчитать количество чашек кофе, проданных в школьном буфете в декабре."
        ],
        mix: [
          "A) Check how many hours Year 11 students sleep during summer holidays.",
          "B) Check whether Year 8 students, who have no January exams, show the same January sleepiness.",
          "C) Ask Year 11 students which exam subject they find hardest.",
          "D) Count coffee sales in the school canteen during December."
        ],
        en: [
          "A) Check how many hours Year 11 students sleep during summer holidays.",
          "B) Check whether Year 8 students, who have no January exams, show the same January sleepiness.",
          "C) Ask Year 11 students which exam subject they find hardest.",
          "D) Count coffee sales in the school canteen during December."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — 8 класс испытывает тот же зимний недостаток света, но не сдаёт экзамены. Если они тоже сонливы в январе — причина в свете, если нет — в экзаменах.",
          mix: "B — у 8 класса есть зимняя темнота, но нет экзаменов: это идеальная проверка конкурирующих гипотез.",
          en: "B — Year 8 students share the winter darkness without having exams, cleanly separating the two competing hypotheses."
        },
        distractors: {
          ru: [
            "A, C, D — не разделяют фактор зимнего света и фактор январских экзаменов."
          ],
          mix: [
            "A, C, D — не разделяют две конкурирующие гипотезы."
          ],
          en: [
            "A, C, D — fail to isolate winter sunlight from exam stress."
          ]
        }
      }
    },
    {
      id: "w3x-q-4",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Футболист: «В этом сезоне я забил гол в трёх матчах подряд сразу после того, как перешёл на синие бутсы. Значит, синие бутсы улучшают точность удара». Какую ошибку совершает игрок?",
        mix: "A footballer says: 'I scored in three consecutive matches right after switching to blue boots. Clearly, blue boots improve shooting accuracy.' What flaw is this?",
        en: "A footballer says: 'I scored in three consecutive matches right after switching to blue boots. Clearly, blue boots improve shooting accuracy.' What flaw is this?"
      },
      options: {
        ru: [
          "A) Путает необходимость и достаточность условия.",
          "B) Использует круговое рассуждение, повторяя вывод в посылке.",
          "C) Опирается на мнение большинства вместо данных.",
          "D) Ошибка post hoc: принимает последовательность событий во времени за причинно-следственную связь."
        ],
        mix: [
          "A) Confuses necessary and sufficient conditions.",
          "B) Uses circular reasoning by restating the conclusion.",
          "C) Appeals to majority opinion instead of data.",
          "D) Post hoc fallacy: treats a chronological sequence as proof of causation."
        ],
        en: [
          "A) Confuses necessary and sufficient conditions.",
          "B) Uses circular reasoning by restating the conclusion.",
          "C) Appeals to majority opinion instead of data.",
          "D) Post hoc fallacy: treats a chronological sequence as proof of causation."
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — голы после смены бутс могут быть простым совпадением, лёгкими соперниками или результатом тренировок (ошибка post hoc).",
          mix: "D — классический post hoc: 'после этого' не равно 'вследствие этого'.",
          en: "D — classic post hoc fallacy: scoring after wearing blue boots does not prove the colour caused the goals."
        },
        distractors: {
          ru: [
            "A, B, C — это другие типы логических ошибок, не относящиеся к временному совпадению."
          ],
          mix: [
            "A, B, C — другие логические ошибки."
          ],
          en: [
            "A, B, C — describe different logical fallacies not present here."
          ]
        }
      }
    },

    // --- CT: Sampling & Controls (+5) ---
    {
      id: "w3x-q-5",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Больница проанализировала записи: 70% пациентов, которым назначили новое лекарство Z, выздоровели медленнее, чем те, кто получал старое лекарство Y. Позже выяснилось, что врачи сами решали, кому выписать Z, и назначали его в основном пациентам с самой тяжёлой формой болезни. Почему нельзя сделать вывод, что Z хуже Y?",
        mix: "Hospital records show 70% of patients given new drug Z recovered more slowly than those given old drug Y. However, doctors personally chose who received Z and gave it mainly to the most severe cases. Why is concluding 'Z is worse than Y' invalid?",
        en: "Hospital records show 70% of patients given new drug Z recovered more slowly than those given old drug Y. However, doctors personally chose who received Z and gave it mainly to the most severe cases. Why is concluding 'Z is worse than Y' invalid?"
      },
      options: {
        ru: [
          "A) Смещение отбора (selection bias): группы изначально различались по тяжести состояния пациентов.",
          "B) Лекарство Y дешевле лекарства Z, поэтому его чаще покупали.",
          "C) В исследовании не указано точное время приёма таблеток.",
          "D) 70% — это слишком маленький процент для медицинских выводов."
        ],
        mix: [
          "A) Selection bias: the two patient groups were not equal in initial illness severity.",
          "B) Drug Y is cheaper than drug Z, so it was bought more often.",
          "C) The exact time of day patients took the pills was not recorded.",
          "D) 70% is too small a percentage to draw medical conclusions."
        ],
        en: [
          "A) Selection bias: the two patient groups were not equal in initial illness severity.",
          "B) Drug Y is cheaper than drug Z, so it was bought more often.",
          "C) The exact time of day patients took the pills was not recorded.",
          "D) 70% is too small a percentage to draw medical conclusions."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — так как врачи отдавали новое лекарство самым тяжёлым больным, медленное выздоровление может объясняться тяжестью болезни, а не слабостью лекарства Z.",
          mix: "A — selection bias: группы не сопоставимы по исходной тяжести болезни.",
          en: "A — selection bias: because doctors assigned sicker patients to drug Z, slower recovery may reflect baseline severity rather than drug effectiveness."
        },
        distractors: {
          ru: [
            "B, C, D — не объясняют систематическую разницу между двумя группами пациентов."
          ],
          mix: [
            "B, C, D — не являются главной методологической проблемой."
          ],
          en: [
            "B, C, D — do not address the confounding difference between the two groups."
          ]
        }
      }
    },
    {
      id: "w3x-q-6",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "easy",
      isMock: true,
      question: {
        ru: "Реклама: «80% людей с сезонной простудой, которые пили наш витаминный напиток в течение недели, полностью поправились! Напиток ускоряет выздоровление». Какая информация нужнее всего для проверки этого заявления?",
        mix: "An advert claims: '80% of people with a seasonal cold who drank our vitamin tonic for a week recovered completely! Our tonic speeds up recovery.' What information is most needed to evaluate this claim?",
        en: "An advert claims: '80% of people with a seasonal cold who drank our vitamin tonic for a week recovered completely! Our tonic speeds up recovery.' What information is most needed to evaluate this claim?"
      },
      options: {
        ru: [
          "A) Какой вкус у этого витаминного напитка.",
          "B) Помогает ли этот напиток при головной боли.",
          "C) Сколько денег компания потратила на рекламу напитка.",
          "D) Какой процент людей с такой же простудой поправляется за неделю без приёма напитка."
        ],
        mix: [
          "A) What flavour the vitamin tonic has.",
          "B) Whether the tonic also relieves headaches.",
          "C) How much money the company spent on advertising.",
          "D) What percentage of people with the same cold recover within a week without taking the tonic."
        ],
        en: [
          "A) What flavour the vitamin tonic has.",
          "B) Whether the tonic also relieves headaches.",
          "C) How much money the company spent on advertising.",
          "D) What percentage of people with the same cold recover within a week without taking the tonic."
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — без контрольной группы (базы сравнения) мы не знаем, не выздоравливают ли 80% (или даже 90%) людей от простуды за 7 дней сами по себе.",
          mix: "D — отсутствует baseline / контрольная группа: обычная простуда часто проходит за неделю и без напитка.",
          en: "D — without a baseline control group, we cannot tell if 80% of cold sufferers would recover in a week anyway."
        },
        distractors: {
          ru: [
            "A, B, C — не проверяют эффективность напитка по сравнению с отсутствием лечения."
          ],
          mix: [
            "A, B, C — не дают базы для сравнения."
          ],
          en: [
            "A, B, C — are irrelevant to establishing whether the tonic speeds recovery."
          ]
        }
      }
    },
    {
      id: "w3x-q-7",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Чтобы проверить новую методику чтения, провели два исследования. Исследование P: 400 школ сами подали заявку и внедрили методику, и их баллы выросли. Исследование Q: 40 похожих школ случайно разделили жеребьёвкой — 20 применили методику, 20 работали по-старому. Какое исследование даёт более надёжное доказательство эффективности методики?",
        mix: "To test a new reading method, Study P let 400 schools volunteer to adopt it and measured their gains. Study Q randomly assigned 40 similar schools by lottery (20 using the method, 20 not). Which study provides stronger causal evidence?",
        en: "To test a new reading method, Study P let 400 schools volunteer to adopt it and measured their gains. Study Q randomly assigned 40 similar schools by lottery (20 using the method, 20 not). Which study provides stronger causal evidence?"
      },
      options: {
        ru: [
          "A) Исследование P, потому что в нём участвовало в 10 раз больше школ.",
          "B) Оба одинаково надёжны, потому что проверяли одну и ту же методику.",
          "C) Исследование Q, потому что случайное распределение с контрольной группой исключает самоотбор мотивированных школ.",
          "D) Ни одно из них, пока в тесте не поучаствуют все школы страны."
        ],
        mix: [
          "A) Study P, because 400 schools is ten times larger than 40.",
          "B) Both are equally reliable because they tested the same method.",
          "C) Study Q, because random assignment with a control group removes self-selection bias.",
          "D) Neither, unless every school in the country is included."
        ],
        en: [
          "A) Study P, because 400 schools is ten times larger than 40.",
          "B) Both are equally reliable because they tested the same method.",
          "C) Study Q, because random assignment with a control group removes self-selection bias.",
          "D) Neither, unless every school in the country is included."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — в исследовании P школы-добровольцы изначально могли иметь более сильных учителей и мотивацию. Случайная лотерея в Q с контрольной группой убирает это смещение.",
          mix: "C — рандомизация (lottery) в Q важнее большого размера самоотбора в P.",
          en: "C — random assignment in Study Q eliminates volunteer/self-selection bias, which outweighs Study P's larger sample."
        },
        distractors: {
          ru: [
            "A — попадается в ловушку «больше размер выборки = всегда лучше», игнорируя смещение самоотбора."
          ],
          mix: [
            "A — ловушка размера выборки при наличии self-selection bias."
          ],
          en: [
            "A — mistakes larger sample size for unbiased design."
          ]
        }
      }
    },
    {
      id: "w3x-q-8",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Учёный проверяет, какое удобрение лучше ускоряет рост томатов. На грядку A он внёс удобрение X и поливал её дважды в день на солнце. На грядку B он внёс удобрение Y и поливал её раз в два дня в тени. В чём главный недостаток эксперимента?",
        mix: "A scientist tests whether Fertiliser X or Y grows taller tomatoes. Plot A gets Fertiliser X, twice-daily watering, and full sun; Plot B gets Fertiliser Y, watering every two days, and shade. What is the main flaw?",
        en: "A scientist tests whether Fertiliser X or Y grows taller tomatoes. Plot A gets Fertiliser X, twice-daily watering, and full sun; Plot B gets Fertiliser Y, watering every two days, and shade. What is the main flaw?"
      },
      options: {
        ru: [
          "A) Не измерена итоговая масса плодов, только высота.",
          "B) Томаты не подходят для проверки удобрений.",
          "C) Изменено сразу несколько переменных (полив и освещение), поэтому нельзя выделить эффект самого удобрения.",
          "D) Не указан цвет упаковки удобрений."
        ],
        mix: [
          "A) Fruit weight was not measured alongside plant height.",
          "B) Tomatoes are unsuitable for testing fertilisers.",
          "C) Multiple variables (watering and sunlight) differ between plots, violating a fair test.",
          "D) The colour of the fertiliser bags was not recorded."
        ],
        en: [
          "A) Fruit weight was not measured alongside plant height.",
          "B) Tomatoes are unsuitable for testing fertilisers.",
          "C) Multiple variables (watering and sunlight) differ between plots, violating a fair test.",
          "D) The colour of the fertiliser bags was not recorded."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — нарушено правило одной переменной (fair test): полив и свет должны быть одинаковыми на обеих грядках.",
          mix: "C — нарушен fair test: меняться должен только тип удобрения.",
          en: "C — fails the fair-test principle: watering and sunlight must be held constant to isolate the fertiliser's effect."
        },
        distractors: {
          ru: [
            "A, B, D — не являются критической ошибкой дизайна эксперимента."
          ],
          mix: [
            "A, B, D — не касаются контроля переменных."
          ],
          en: [
            "A, B, D — do not address the lack of controlled variables."
          ]
        }
      }
    },
    {
      id: "w3x-q-9",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Школа хочет объективно проверить, снизился ли уровень шума в столовой после установки звукопоглощающих панелей. Какая метрика измерения будет самой надёжной?",
        mix: "A school wants an objective measure of whether acoustic panels reduced noise in the cafeteria. Which measurement is most reliable?",
        en: "A school wants an objective measure of whether acoustic panels reduced noise in the cafeteria. Which measurement is most reliable?"
      },
      options: {
        ru: [
          "A) Спросить директора, стало ли ему комфортнее заходить в столовую.",
          "B) Посчитать количество подносов, взятых на обеде.",
          "C) Провести опрос среди 10 случайных учеников через месяц.",
          "D) Замерять уровень шума шумомером (в децибелах) в одно и то же обеденное время до и после установки панелей."
        ],
        mix: [
          "A) Ask the principal whether the cafeteria feels more comfortable.",
          "B) Count the number of lunch trays used each day.",
          "C) Survey 10 random students a month later.",
          "D) Measure decibel levels with a sound meter at the same lunch hour before and after installation."
        ],
        en: [
          "A) Ask the principal whether the cafeteria feels more comfortable.",
          "B) Count the number of lunch trays used each day.",
          "C) Survey 10 random students a month later.",
          "D) Measure decibel levels with a sound meter at the same lunch hour before and after installation."
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — шумомер в одно и то же время до и после даёт точную, объективную и воспроизводимую метрику.",
          mix: "D — приборное измерение в децибелах в одинаковых условиях до/после максимально объективно.",
          en: "D — measuring decibels at the same time before and after gives an objective, comparable metric."
        },
        distractors: {
          ru: [
            "A, C — субъективные ощущения; B — не измеряет шум."
          ],
          mix: [
            "A, C — субъективны; B — измеряет посещаемость, а не шум."
          ],
          en: [
            "A, C — subjective impressions; B — measures attendance, not noise."
          ]
        }
      }
    },

    // --- CT: Formal Logic (+4) ---
    {
      id: "w3x-q-10",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В школе объявили: «Поездка в горы состоится, если только не (unless) пойдёт сильный снег ИЛИ не закроют перевал». Утром стало известно, что поездку отменили. Что можно утверждать с полной уверенностью?",
        mix: "A school announces: 'The mountain trip will go ahead unless there is heavy snow or the mountain pass is closed.' In the morning, the trip was cancelled. What MUST be true?",
        en: "A school announces: 'The mountain trip will go ahead unless there is heavy snow or the mountain pass is closed.' In the morning, the trip was cancelled. What MUST be true?"
      },
      options: {
        ru: [
          "A) Пошёл сильный снег и одновременно закрыли перевал.",
          "B) Перевал точно закрыли, даже если снега не было.",
          "C) Случилось хотя бы одно из двух: пошёл сильный снег или закрыли перевал.",
          "D) Сильный снег обязательно вызвал закрытие перевала."
        ],
        mix: [
          "A) Both heavy snow fell and the pass was closed.",
          "B) The pass was definitely closed, even without snow.",
          "C) At least one of the two happened: heavy snow fell or the pass was closed.",
          "D) Heavy snow definitely caused the pass to close."
        ],
        en: [
          "A) Both heavy snow fell and the pass was closed.",
          "B) The pass was definitely closed, even without snow.",
          "C) At least one of the two happened: heavy snow fell or the pass was closed.",
          "D) Heavy snow definitely caused the pass to close."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — 'Поездка состоится, если нет (A или B)' означает: раз поездка отменена, то условие (A или B) сработало, то есть случилось хотя бы одно из двух.",
          mix: "C — по правилу unless раз поездка не состоялась, сработало хотя бы одно из блокирующих условий.",
          en: "C — 'Trip unless (A or B)' means if the trip did not happen, at least one of A or B must have occurred."
        },
        distractors: {
          ru: [
            "A — необязательно оба сразу; B — мог быть только снег; D — причинной связи нет в условии."
          ],
          mix: [
            "A — 'или' не требует обоих сразу; B — мог быть только снег."
          ],
          en: [
            "A — 'or' does not require both; B — snow alone could explain it; D — unstated causation."
          ]
        }
      }
    },
    {
      id: "w3x-q-11",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В спортивной секции занимаются 15 человек. Из них 9 играют в настольный теннис, а 10 — в бадминтон. Какое НАИМЕНЬШЕЕ количество учеников обязательно занимается обоими видами спорта?",
        mix: "A sports club has 15 members: 9 play table tennis and 10 play badminton. What is the MINIMUM number of members who must play BOTH sports?",
        en: "A sports club has 15 members: 9 play table tennis and 10 play badminton. What is the MINIMUM number of members who must play BOTH sports?"
      },
      options: ["A) 2", "B) 3", "C) 4", "D) 5", "E) 9"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $9 + 10 - 15 = 4$. Минимум 4 человека обязательно попадают в пересечение двух множеств.",
          mix: "C — по формуле пересечения: $9 + 10 - 15 = 4$.",
          en: "C — minimum overlap is $|A| + |B| - N = 9 + 10 - 15 = 4$."
        },
        distractors: {
          ru: [
            "A — занижено: формула даёт гарантированный минимум 4 ($9 + 10 - 15$), меньше 4 пересечение быть не может.",
            "B — занижено по той же причине: минимум 4, а не 3.",
            "D — $15 - 10 = 5$: это ученики, не играющие в бадминтон (то есть только настольный теннис), а не играющие в оба.",
            "E — 9 это максимум пересечения ($\\min(9, 10)$), а не минимум."
          ],
          mix: [
            "A — занижено: минимум по формуле 4 ($9 + 10 - 15$), меньше быть не может.",
            "B — занижено по той же причине: минимум 4, а не 3.",
            "D — $15 - 10 = 5$: это «только настольный теннис», а не оба спорта.",
            "E — 9 это максимум пересечения, а спрашивают минимум."
          ],
          en: [
            "A — too low: the formula guarantees a minimum of 4 ($9 + 10 - 15$); the overlap cannot be smaller.",
            "B — too low for the same reason: the minimum is 4, not 3.",
            "D — $15 - 10 = 5$: these are the members who do not play badminton (table tennis only), not those playing both.",
            "E — 9 is the maximum possible overlap ($\\min(9, 10)$), not the minimum."
          ]
        }
      }
    },
    {
      id: "w3x-q-12",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Даны два утверждения: 1) «Все участники дебатного клуба учатся в старшей школе». 2) «Некоторые ученики старшей школы свободно говорят на трёх языках». Что из этого следует с необходимостью?",
        mix: "Given: (1) 'All members of the debate club are high-school students.' (2) 'Some high-school students speak three languages fluently.' Which statement MUST be true?",
        en: "Given: (1) 'All members of the debate club are high-school students.' (2) 'Some high-school students speak three languages fluently.' Which statement MUST be true?"
      },
      options: {
        ru: [
          "A) Некоторые участники дебатного клуба говорят на трёх языках.",
          "B) Все, кто говорит на трёх языках, состоят в дебатном клубе.",
          "C) Ни один участник дебатного клуба не говорит на трёх языках.",
          "D) Ни один из выводов A, B, C не следует с необходимостью."
        ],
        mix: [
          "A) Some debate club members speak three languages.",
          "B) Everyone who speaks three languages is in the debate club.",
          "C) No debate club member speaks three languages.",
          "D) None of A, B, or C follows with certainty."
        ],
        en: [
          "A) Some debate club members speak three languages.",
          "B) Everyone who speaks three languages is in the debate club.",
          "C) No debate club member speaks three languages.",
          "D) None of A, B, or C follows with certainty."
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — внутри большого круга 'старшая школа' круги 'дебатный клуб' и 'три языка' могут пересекаться, а могут и не пересекаться вообще. Гарантированного вывода нет.",
          mix: "D — 'All A are B' + 'Some B are C' не даёт обязательной связи между A и C.",
          en: "D — from 'All A are B' and 'Some B are C', the subsets A and C inside B may or may not overlap."
        },
        distractors: {
          ru: [
            "A, B, C — ошибочно предполагают либо обязательное пересечение, либо его отсутствие."
          ],
          mix: [
            "A, B, C — не гарантированы кругами Эйлера."
          ],
          en: [
            "A, B, C — assume a specific overlap (or lack of it) that is not guaranteed."
          ]
        }
      }
    },
    {
      id: "w3x-q-13",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Правило библиотеки: «Если студент потерял читательский билет, он должен заплатить штраф для перевыпуска». Сегодня Алина не платила штраф. Что из этого точно следует?",
        mix: "Library rule: 'If a student loses their library card, they must pay a replacement fee.' Today, Alina did not pay any fee. What MUST follow?",
        en: "Library rule: 'If a student loses their library card, they must pay a replacement fee.' Today, Alina did not pay any fee. What MUST follow?"
      },
      options: {
        ru: [
          "A) Алина не теряла читательский билет (при соблюдении правила).",
          "B) Алина сегодня не приходила в библиотеку.",
          "C) Алина потеряла билет, но забыла оплатить штраф.",
          "D) Все студенты, заплатившие штраф, потеряли свой билет."
        ],
        mix: [
          "A) Alina did not lose her library card (assuming the rule holds).",
          "B) Alina did not visit the library today.",
          "C) Alina lost her card but forgot to pay.",
          "D) Every student who paid a fee had lost their card."
        ],
        en: [
          "A) Alina did not lose her library card (assuming the rule holds).",
          "B) Alina did not visit the library today.",
          "C) Alina lost her card but forgot to pay.",
          "D) Every student who paid a fee had lost their card."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — прямой контрапозитив: из $A \\to B$ ('потерял -> платит') следует $\\neg B \\to \\neg A$ ('не платил -> не терял').",
          mix: "A — контрапозитив: $\\neg B \\to \\neg A$.",
          en: "A — valid contrapositive: from 'Lose $\\to$ Pay', 'Did not pay $\\to$ Did not lose'."
        },
        distractors: {
          ru: [
            "D — ошибка переворота стрелки ($B \\to A$ не следует из $A \\to B$)."
          ],
          mix: [
            "D — ошибка переворота стрелки ($B \\to A$)."
          ],
          en: [
            "D — affirms the consequent ($B \\to A$ is invalid)."
          ]
        }
      }
    },

    // --- CT: Logic Puzzles (+3) ---
    {
      id: "w3x-q-14",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Четверо друзей — Амир, Бекжан, Дана и Ерлан — обсуждают, кто разбил вазу. Известно, что ПРАВДУ говорит ровно один человек, а трое лгут:<br>• Амир: «Это сделал Бекжан».<br>• Бекжан: «Это сделал Ерлан».<br>• Дана: «Это сделала не я».<br>• Ерлан: «Бекжан лжёт».<br>Кто разбил вазу?",
        mix: "Four friends discuss who broke a vase. EXACTLY ONE tells the truth and three lie:<br>• Amir: 'Bekzhan did it.'<br>• Bekzhan: 'Erlan did it.'<br>• Dana: 'I didn't do it.'<br>• Erlan: 'Bekzhan is lying.'<br>Who broke the vase?",
        en: "Four friends discuss who broke a vase. EXACTLY ONE tells the truth and three lie:<br>• Amir: 'Bekzhan did it.'<br>• Bekzhan: 'Erlan did it.'<br>• Dana: 'I didn't do it.'<br>• Erlan: 'Bekzhan is lying.'<br>Who broke the vase?"
      },
      options: {
        ru: ["A) Амир", "B) Бекжан", "C) Дана", "D) Ерлан"],
        mix: ["A) Amir", "B) Bekzhan", "C) Dana", "D) Erlan"],
        en: ["A) Amir", "B) Bekzhan", "C) Dana", "D) Erlan"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — Бекжан и Ерлан противоречат друг другу, значит единственный правдивый среди них. Следовательно, Амир и Дана лгут. Раз Дана ('не я') лжёт, разбила вазу Дана!",
          mix: "C — противоречие между Бекжаном и Ерланом означает, что Дана лжёт ('не я' — ложь), значит виновна Дана.",
          en: "C — Bekzhan and Erlan contradict each other, so the single truth-teller is one of them. Thus Dana is lying when she says 'I didn't do it', so Dana broke the vase."
        },
        distractors: {
          ru: [
            "A, B, D — при любом из этих вариантов правду говорили бы минимум двое."
          ],
          mix: [
            "A, B, D — дают больше одного правдивого ответа."
          ],
          en: [
            "A, B, D — each would make at least two people tell the truth."
          ]
        }
      }
    },
    {
      id: "w3x-q-15",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Трое учеников — Тимур, Лера и Оскар — выбрали по одному разному кружку: робототехника, вокал, шахматы.<br>1) Тимур не ходит на вокал и не ходит на шахматы.<br>2) Лера не поёт.<br>На какой кружок ходит Оскар?",
        mix: "Timur, Lera, and Oscar each chose a different club: robotics, singing, or chess.<br>1) Timur does not attend singing or chess.<br>2) Lera does not attend singing.<br>Which club does Oscar attend?",
        en: "Timur, Lera, and Oscar each chose a different club: robotics, singing, or chess.<br>1) Timur does not attend singing or chess.<br>2) Lera does not attend singing.<br>Which club does Oscar attend?"
      },
      options: {
        ru: ["A) Робототехника", "B) Вокал", "C) Шахматы", "D) Определить невозможно"],
        mix: ["A) Robotics", "B) Singing", "C) Chess", "D) Cannot be determined"],
        en: ["A) Robotics", "B) Singing", "C) Chess", "D) Cannot be determined"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — из (1) Тимур ходит на робототехнику. Тогда Лере и Оскару остаются вокал и шахматы. Из (2) Лера не ходит на вокал $\\implies$ Лера на шахматах, а Оскар на вокале.",
          mix: "B — Тимур $\\to$ робототехника; Лера не поёт $\\to$ Лера на шахматах $\\implies$ Оскар на вокале.",
          en: "B — Timur must be in robotics. Since Lera is not in singing, Lera is in chess, leaving singing for Oscar."
        },
        distractors: {
          ru: [
            "A — робототехника занята Тимуром; C — шахматы у Леры."
          ],
          mix: [
            "A — робототехника у Тимура; C — шахматы у Леры."
          ],
          en: [
            "A — robotics is Timur's; C — chess is Lera's."
          ]
        }
      }
    },
    {
      id: "w3x-q-16",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Четыре бегуна (К, Л, М, Н) финишировали в разное время:<br>• К финишировал раньше М, но позже Н.<br>• Л не был ни первым, ни последним, и прибежал позже К.<br>Кто финишировал ВТОРЫМ?",
        mix: "Four runners (K, L, M, N) finished at different times:<br>• K finished ahead of M, but behind N.<br>• L was neither first nor last, and finished behind K.<br>Who finished SECOND?",
        en: "Four runners (K, L, M, N) finished at different times:<br>• K finished ahead of M, but behind N.<br>• L was neither first nor last, and finished behind K.<br>Who finished SECOND?"
      },
      options: ["A) K", "B) L", "C) M", "D) N"],
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — из первого условия порядок: $N > K > M$. Из второго условия $L$ стоит позже $K$, но не последний ($L$ между $K$ и $M$). Полный порядок: $N$ (1-й), $K$ (2-й), $L$ (3-й), $M$ (4-й). Второй — K.",
          mix: "A — порядок $N > K > L > M$, значит вторым финишировал K.",
          en: "A — $N > K > M$ and $L$ is behind $K$ without being last, giving the unique order $N, K, L, M$. Second place is K."
        },
        distractors: {
          ru: [
            "D — N первый; B — L третий; C — M четвёртый."
          ],
          mix: [
            "D — 1-й; B — 3-й; C — 4-й."
          ],
          en: [
            "D — 1st; B — 3rd; C — 4th."
          ]
        }
      }
    },

    // --- MATH: Inequalities & Modulus (+5) ---
    {
      id: "w3x-q-17",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Решите уравнение $25^{|x - 2|} = 5^{3x - 1}$.",
        mix: "Solve for $x$: $25^{|x - 2|} = 5^{3x - 1}$.",
        en: "Solve for $x$: $25^{|x - 2|} = 5^{3x - 1}$."
      },
      options: [
        "A) $x = 1$ only",
        "B) $x = -3$ only",
        "C) $x = 1$ and $x = -3$",
        "D) $x = 3$ only",
        "E) No real solutions"
      ],
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — приводим к основанию 5: $2|x-2| = 3x-1$. При $x \\ge 2$: $2x-4=3x-1 \\implies x=-3$ (не подходит, т.к. $-3 < 2$). При $x < 2$: $4-2x=3x-1 \\implies x=1$ (подходит).",
          mix: "A — $2|x-2| = 3x-1$. При $x \\ge 2$ корень $x=-3$ отпадает; при $x < 2$ получаем $x = 1$.",
          en: "A — $2|x-2| = 3x-1$. Case $x \\ge 2$ gives $x = -3$ (rejected); case $x < 2$ gives $x = 1$ (valid)."
        },
        distractors: {
          ru: [
            "B, C — забыли проверить условие $x \\ge 2$ и оставили посторонний корень $-3$."
          ],
          mix: [
            "B, C — забыли отбросить посторонний корень $x = -3$."
          ],
          en: [
            "B, C — failed to reject the extraneous root $x = -3$."
          ]
        }
      }
    },
    {
      id: "w3x-q-18",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Найдите сумму всех действительных корней уравнения $|x^2 - 6x + 5| = 5$.",
        mix: "Find the sum of all real roots of $|x^2 - 6x + 5| = 5$.",
        en: "Find the sum of all real roots of $|x^2 - 6x + 5| = 5$."
      },
      options: ["A) 0", "B) 5", "C) 6", "D) 12", "E) -6"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $x^2 - 6x + 5 = 5 \\implies x = 0$ или $x = 6$ (сумма $6$). Уравнение $x^2 - 6x + 5 = -5 \\implies x^2 - 6x + 10 = 0$ имеет $\\Delta = 36 - 40 < 0$ (действительных корней нет).",
          mix: "C — из $x^2-6x=0$ корни $0$ и $6$; $x^2-6x+10=0$ имеет $\\Delta < 0$. Сумма равна $6$.",
          en: "C — $x^2-6x=0$ gives $x=0, 6$, whereas $x^2-6x+10=0$ has $\\Delta = -4 < 0$ (no real roots). Sum $= 6$."
        },
        distractors: {
          ru: [
            "D — типичная ошибка: применили теорему Виета ко второму уравнению ($6+6=12$), не проверив отрицательный дискриминант."
          ],
          mix: [
            "D — применили Виета при $\\Delta < 0$."
          ],
          en: [
            "D — mistakenly applied Vieta's sum to $x^2-6x+10=0$ despite $\\Delta < 0$."
          ]
        }
      }
    },
    {
      id: "w3x-q-19",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Решите неравенство $\\log_{1/2}(x^2 - 3x) \\ge -2$.",
        mix: "Solve the inequality: $\\log_{1/2}(x^2 - 3x) \\ge -2$.",
        en: "Solve the inequality: $\\log_{1/2}(x^2 - 3x) \\ge -2$."
      },
      options: [
        "A) $[-1, 4]$",
        "B) $[-1, 0) \\cup (3, 4]$",
        "C) $(-\\infty, -1] \\cup [4, +\\infty)$",
        "D) $(0, 3)$",
        "E) $[-1, 0] \\cup [3, 4]$"
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — ОДЗ: $x^2-3x > 0 \\implies x < 0$ или $x > 3$. Основание $1/2 < 1$, меняем знак: $x^2-3x \\le 4 \\implies x \\in [-1, 4]$. Пересечение с ОДЗ: $[-1, 0) \\cup (3, 4]$.",
          mix: "B — ОДЗ $(x<0 \\text{ или } x>3)$ + разворот знака ($x^2-3x \\le 4 \\implies [-1, 4]$) дают $[-1, 0) \\cup (3, 4]$.",
          en: "B — domain $x<0$ or $x>3$, and flipping the inequality gives $x^2-3x \\le 4 \\implies [-1, 4]$. Intersection: $[-1, 0) \\cup (3, 4]$."
        },
        distractors: {
          ru: [
            "A — забыли ОДЗ; C — не перевернули знак при основании $1/2$; E — включили граничные точки $0$ и $3$, где аргумент равен $0$."
          ],
          mix: [
            "A — без ОДЗ; C — забыли смену знака; E — нестрогие скобки у $0$ и $3$."
          ],
          en: [
            "A — ignored domain; C — forgot to flip the sign; E — included $0$ and $3$ where argument is $0$."
          ]
        }
      }
    },
    {
      id: "w3x-q-20",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Сколько целых чисел удовлетворяют неравенству $|2x - 3| < 5$?",
        mix: "How many integers satisfy the inequality $|2x - 3| < 5$?",
        en: "How many integers satisfy the inequality $|2x - 3| < 5$?"
      },
      options: ["A) 3", "B) 6", "C) 5", "D) 4", "E) 7"],
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — $-5 < 2x - 3 < 5 \\implies -2 < 2x < 8 \\implies -1 < x < 4$. Целые решения: $0, 1, 2, 3$ — всего 4 числа.",
          mix: "D — $-1 < x < 4$, целые числа $0, 1, 2, 3$ (4 штуки).",
          en: "D — $-5 < 2x - 3 < 5 \\implies -1 < x < 4$. The integers are $0, 1, 2, 3$ (4 integers)."
        },
        distractors: {
          ru: [
            "B — ошибочно включили граничные точки $-1$ и $4$ при строгом неравенстве $<$."
          ],
          mix: [
            "B — включили концы $-1$ и $4$ при строгом знаке $<$."
          ],
          en: [
            "B — mistakenly included endpoints $-1$ and $4$ despite strict inequality $<$."
          ]
        }
      }
    },
    {
      id: "w3x-q-21",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Решите дробное неравенство $\\frac{x - 3}{x + 2} \\le 0$.",
        mix: "Solve the inequality: $\\frac{x - 3}{x + 2} \\le 0$.",
        en: "Solve the inequality: $\\frac{x - 3}{x + 2} \\le 0$."
      },
      options: [
        "A) $[-2, 3]$",
        "B) $(-2, 3]$",
        "C) $(-\\infty, -2) \\cup [3, +\\infty)$",
        "D) $(-2, 3)$",
        "E) $[-2, 3)$"
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — нули числителя и знаменателя: $x = 3$ (закрашенная, т.к. $\\le 0$) и $x = -2$ (выколотая, на ноль делить нельзя!). Знак «минус» на интервале $(-2, 3]$.",
          mix: "B — метод интервалов: знаменатель $x = -2$ выколот, $x = 3$ включён $\\implies (-2, 3]$.",
          en: "B — critical points are $x = 3$ (included) and $x = -2$ (excluded, division by zero). Negative on $(-2, 3]$."
        },
        distractors: {
          ru: [
            "A — забыли выколоть $x = -2$; C — взяли положительные интервалы."
          ],
          mix: [
            "A — включили $x = -2$; C — выбрали знаки '+'."
          ],
          en: [
            "A — included $x = -2$; C — picked the positive intervals."
          ]
        }
      }
    },

    // --- MATH: Geometry & Trig (+3) ---
    {
      id: "w3x-q-22",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В прямоугольном треугольнике $ABC$ ($\\angle C = 90^\\circ$) угол $A = 2\\angle B$, а гипотенуза $AB = 12$. Найдите площадь треугольника $ABC$.",
        mix: "In right-angled triangle $ABC$ ($\\angle C = 90^\\circ$), $\\angle A = 2\\angle B$ and hypotenuse $AB = 12$. Find the area of $\\triangle ABC$.",
        en: "In right-angled triangle $ABC$ ($\\angle C = 90^\\circ$), $\\angle A = 2\\angle B$ and hypotenuse $AB = 12$. Find the area of $\\triangle ABC$."
      },
      options: [
        "A) $18$",
        "B) $18\\sqrt{3}$",
        "C) $36\\sqrt{3}$",
        "D) $12\\sqrt{3}$",
        "E) $36$"
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $\\angle B = 30^\\circ$, $\\angle A = 60^\\circ$. Катеты: $AC = 12/2 = 6$ и $BC = 6\\sqrt{3}$. Площадь $S = \\frac{1}{2} \\cdot 6 \\cdot 6\\sqrt{3} = 18\\sqrt{3}$.",
          mix: "B — треугольник $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$: катеты $6$ и $6\\sqrt{3} \\implies S = 18\\sqrt{3}$.",
          en: "B — 30-60-90 triangle with legs $6$ and $6\\sqrt{3}$. Area $= \\frac{1}{2}(6)(6\\sqrt{3}) = 18\\sqrt{3}$."
        },
        distractors: {
          ru: [
            "C — забыли разделить произведение катетов на 2."
          ],
          mix: [
            "C — забыли множитель $1/2$ в формуле площади."
          ],
          en: [
            "C — forgot the $1/2$ in the area formula."
          ]
        }
      }
    },
    {
      id: "w3x-q-23",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В прямоугольном треугольнике $ABC$ ($\\angle C = 90^\\circ$) высота $CH$ к гипотенузе делит её на отрезки $AH = 3$ и $HB = 12$. Найдите длину высоты $CH$.",
        mix: "In right-angled triangle $ABC$ ($\\angle C = 90^\\circ$), altitude $CH$ divides hypotenuse $AB$ into $AH = 3$ and $HB = 12$. Find $CH$.",
        en: "In right-angled triangle $ABC$ ($\\angle C = 90^\\circ$), altitude $CH$ divides hypotenuse $AB$ into $AH = 3$ and $HB = 12$. Find $CH$."
      },
      options: ["A) 4.5", "B) 7.5", "C) 6", "D) 9", "E) 36"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $CH = \\sqrt{AH \\cdot HB} = \\sqrt{3 \\cdot 12} = \\sqrt{36} = 6$.",
          mix: "C — $CH = \\sqrt{3 \\cdot 12} = 6$.",
          en: "C — $CH = \\sqrt{AH \\cdot HB} = \\sqrt{3 \\cdot 12} = 6$."
        },
        distractors: {
          ru: [
            "B — нашли среднее арифметическое $(3+12)/2$ вместо среднего геометрического; E — забыли извлечь корень."
          ],
          mix: [
            "B — среднее арифметическое вместо геометрического; E — забыли корень."
          ],
          en: [
            "B — arithmetic mean instead of geometric mean; E — forgot the square root."
          ]
        }
      }
    },
    {
      id: "w3x-q-24",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Вычислите без калькулятора: $\\sin 120^\\circ \\cdot \\cos 150^\\circ + \\cos^2 45^\\circ$.",
        mix: "Evaluate without a calculator: $\\sin 120^\\circ \\cdot \\cos 150^\\circ + \\cos^2 45^\\circ$.",
        en: "Evaluate without a calculator: $\\sin 120^\\circ \\cdot \\cos 150^\\circ + \\cos^2 45^\\circ$."
      },
      options: ["A) -1/4", "B) 5/4", "C) 1/4", "D) -3/4", "E) 0"],
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — $\\sin 120^\\circ = \\frac{\\sqrt{3}}{2}$, $\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$, значит их произведение равно $-\\frac{3}{4}$. Прибавляем $\\cos^2 45^\\circ = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{1}{2} = \\frac{2}{4}$. Итого $-\\frac{3}{4} + \\frac{2}{4} = -\\frac{1}{4}$.",
          mix: "A — $\\frac{\\sqrt{3}}{2} \\cdot (-\\frac{\\sqrt{3}}{2}) + (\\frac{\\sqrt{2}}{2})^2 = -\\frac{3}{4} + \\frac{1}{2} = -\\frac{1}{4}$.",
          en: "A — $\\sin 120^\\circ = \\frac{\\sqrt{3}}{2}$, $\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$, and $\\cos^2 45^\\circ = \\frac{1}{2}$. Thus $-\\frac{3}{4} + \\frac{1}{2} = -\\frac{1}{4}$."
        },
        distractors: {
          ru: [
            "B — забыли знак минус у $\\cos 150^\\circ$ во II четверти ($+3/4 + 1/2 = 5/4$)."
          ],
          mix: [
            "B — забыли минус у $\\cos 150^\\circ$."
          ],
          en: [
            "B — forgot the negative sign for $\\cos 150^\\circ$ in Quadrant II."
          ]
        }
      }
    }
  );
})();
