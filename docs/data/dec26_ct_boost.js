/* ============================================================
   data/dec26_ct_boost.js — Усиление под формат пробника Cardiff Dec26 (CT)
   3 углублённых конспекта + 20 задач-клонов в стиле Dec26 (ru / mix / en)
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= LESSONS (DEC26 CT BOOST) =================
  D.lessons.push(
    {
      id: "d26ct-lesson-1",
      subject: "CT",
      topic: "Data & Number Traps",
      title: {
        ru: "Пробник Dec26: 6 числовых ловушек (графики, медиана, база и проценты)",
        mix: "Пробник Dec26: 6 Data & Number Traps (графики, median vs mean, база и %)",
        en: "Dec26 Mock Focus: 6 Data & Number Traps (Axes, Median, Per Capita & Percentages)"
      },
      readTime: "7 мин",
      summary: {
        ru: "Разбор всех 6 числовых ловушек из декабрьского пробника (№7–10, №12–13): обрезанная ось графика, медиана против среднего, абсолютные числа против подушевых и рост на 50% с базы в 2 случая.",
        mix: "Разбор 6 числовых ловушек пробника (№7–10, №12–13): truncated axis, median vs mean, per capita и процентные пункты.",
        en: "Complete breakdown of all 6 data traps in the Dec26 Mock (#7–10, #12–13): truncated axes, median vs mean, per-capita rates, and percentage points vs tiny bases."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Графики, медиана и подушевой расчёт (№8–10)",
            mix: "1. Truncated Axis, Median vs Mean и Per Capita (№8–10)",
            en: "1. Truncated Axes, Median vs Mean & Per-Capita Rates (#8–10)"
          },
          content: {
            ru: "<p><strong>Обрезанная ось Y (№8):</strong> если столбцы визуально выглядят в 3 раза выше, а числа выросли со 100 до 104, причина одна — <strong>ось значений начинается не с 0</strong>.</p>" +
                "<p><strong>Медиана против среднего (№9):</strong> медиана 50 гарантирует, что <em>не менее половины</em> класса набрали $\\ge 50$. Среднее арифметическое 70 <strong>не гарантирует</strong>, что половина набрала $\\ge 70$ — один-два очень высоких балла могут тянуть среднее вверх.</p>" +
                "<p><strong>Абсолютные числа против подушевых (№10):</strong> 45 аварий на 3 000 жителей ($1.5\\%$) — это <em>выше на одного жителя</em>, чем 300 аварий на 30 000 жителей ($1.0\\%$). Всегда дели на численность группы!</p>",
            mix: "<p><strong>Truncated Y-axis (№8):</strong> если столбец кажется в 3 раза выше при росте со 100 до 104 — <strong>the vertical axis does not start at 0</strong>.</p>" +
                "<p><strong>Median vs Mean (№9):</strong> median $= 50$ гарантирует, что $\\ge 50\\%$ класса набрали 50 и выше. Mean $= 70$ <strong>не гарантирует</strong> половину класса $\\ge 70$.</p>" +
                "<p><strong>Total vs Per Capita (№10):</strong> 45 аварий на 3,000 жителей ($0.015$ на человека) &gt; 300 аварий на 30,000 ($0.010$ на человека). Не смотри только на абсолютный итог.</p>",
            en: "<p><strong>Truncated Y-axis (#8):</strong> if one bar looks three times taller when values rose from 100 to 104, <strong>the vertical axis does not start at 0</strong>.</p>" +
                "<p><strong>Median vs Mean (#9):</strong> a median of 50 guarantees that at least half scored $\\ge 50$. A mean of 70 <strong>does not</strong> guarantee that half scored $\\ge 70$ — high outliers pull the mean up.</p>" +
                "<p><strong>Totals vs Per Capita (#10):</strong> 45 accidents per 3,000 people ($1.5\\%$) is higher per inhabitant than 300 per 30,000 ($1.0\\%$). Always divide by population.</p>"
          }
        },
        {
          type: "example",
          title: {
            ru: "2. Процентные пункты против относительного роста (№12–13)",
            mix: "2. Percentage Points vs Relative Growth & Tiny Base (№12–13)",
            en: "2. Percentage Points vs Relative Growth & Tiny Bases (#12–13)"
          },
          content: {
            ru: "<p><strong>Процентные пункты ≠ кратный рост (№12):</strong> рост с $10\\%$ до $20\\%$ и с $80\\%$ до $90\\%$ — это одинаковый прирост в <strong>10 процентных пунктов</strong>, но в первом случае доля <strong>удвоилась</strong> ($+100\\%$), а во втором выросла лишь на $\\frac{10}{80} = 12.5\\%$.</p>" +
                "<p><strong>Малая база (№13):</strong> заголовок «Преступность выросла на 50%!» при росте краж с 2 до 3 формально математически верен, но <strong>вводит в заблуждение из-за крошечных чисел</strong>.</p>",
            mix: "<p><strong>Percentage points ≠ relative % (№12):</strong> рост $10\\% \\to 20\\%$ и $80\\% \\to 90\\%$ даёт одинаковые $+10$ percentage points, но в первом случае доля удвоилась ($+100\\%$), а во втором выросла всего на $12.5\\%$.</p>" +
                "<p><strong>Tiny base (№13):</strong> «Crime up 50%» при переходе $2 \\to 3$ математически <em>true as a percentage, but misleading as the numbers are tiny</em>.</p>",
            en: "<p><strong>Percentage points vs relative growth (#12):</strong> rising from $10\\%$ to $20\\%$ vs $80\\%$ to $90\\%$ are both $+10$ percentage points, yet the first doubled ($+100\\%$) while the second grew by only $12.5\\%$.</p>" +
                "<p><strong>Tiny base (#13):</strong> a headline saying 'Crime up 50%' when thefts rise from 2 to 3 is <em>true as a percentage, but misleading because the numbers are tiny</em>.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Ловушка «не та группа в знаменателе» (№7)",
            mix: "3. Ловушка Wrong Denominator (№7)",
            en: "3. The Wrong Denominator Trap (#7)"
          },
          content: {
            ru: "<p>Если «80% всех опозданий приходится на старшеклассников», это <strong>не означает</strong>, что 80% старшеклассников опаздывают!</p>" +
                "<p>Проверяй знаменатель: $P(\\text{Senior} \\mid \\text{Late}) = 80\\%$ — это доля среди <em>опоздавших</em>, а не доля среди <em>всех старшеклассников</em>.</p>",
            mix: "<p>Если «80% of all late arrivals are seniors», это <strong>не значит</strong>, что 80% seniors опаздывают!</p>" +
                "<p>Смотри на знаменатель: $80\\%$ от <em>late arrivals</em> $\\ne 80\\%$ от <em>all seniors</em>.</p>",
            en: "<p>'80% of all late arrivals are seniors' does <strong>not</strong> mean 80% of seniors arrive late.</p>" +
                "<p>Always check the denominator: $80\\%$ of <em>late arrivals</em> is completely different from $80\\%$ of <em>all seniors</em>.</p>"
          }
        }
      ]
    },
    {
      id: "d26ct-lesson-2",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      title: {
        ru: "Пробник Dec26: Контрпримеры к «Все A — это B» и таблицы критериев",
        mix: "Пробник Dec26: Counterexamples к 'All A are B' и Criteria Tables",
        en: "Dec26 Mock Focus: Counterexamples to 'All A are B' & Multi-Criteria Tables"
      },
      readTime: "6 мин",
      summary: {
        ru: "Как мгновенно опровергать общие утверждения вроде №17 («Все быстрые бегуны высокие») и без ошибок решать многокритериальные таблицы с тай-брейкером (№32).",
        mix: "Как опровергать 'All A are B' одним контрпримером (№17) и решать таблицы выбора с tie-breaker (№32).",
        en: "How to refute 'All A are B' with a single counterexample (#17) and solve multi-criteria decision tables with tie-breakers (#32)."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Опровержение утверждения «Все A суть B» (№17)",
            mix: "1. Disproving 'All A are B' (№17)",
            en: "1. Disproving 'All A are B' (#17)"
          },
          content: {
            ru: "<p>Утверждение <strong>«Все A являются B»</strong> ($A \\implies B$) опровергается <strong>ровно одним</strong> объектом, который является <strong>$A$, но НЕ $B$</strong>.</p>" +
                "<p><strong>Пример из пробника (№17):</strong> «Все быстрые бегуны высокие».</p>" +
                "<ul><li>Опровергает: <em>Дана невысокая, но бегает быстро</em> ($A$ и не-$B$). ✓</li>" +
                "<li>НЕ опровергает: <em>Аида высокая, но бегает медленно</em> ($B$ и не-$A$ — это путаница обратного утверждения!).</li></ul>",
            mix: "<p>Утверждение <strong>'All A are B'</strong> ($A \\implies B$) опровергается ровно одним фактом: объект является <strong>$A$, но NOT $B$</strong>.</p>" +
                "<p><strong>Пример (№17):</strong> 'All fast runners are tall.'</p>" +
                "<ul><li>Опровергает: <em>Dana is short, and she is a fast runner</em> ($A$ and not-$B$). ✓</li>" +
                "<li>НЕ опровергает: <em>Aida is tall, and she is a slow runner</em> ($B$ and not-$A$ — классическая ловушка).</li></ul>",
            en: "<p>The claim <strong>'All A are B'</strong> ($A \\implies B$) is disproved by a single instance that is <strong>$A$ and NOT $B$</strong>.</p>" +
                "<p><strong>Mock example (#17):</strong> 'All fast runners are tall.'</p>" +
                "<ul><li>Refutes it: <em>Dana is short and a fast runner</em> ($A$ and not-$B$). ✓</li>" +
                "<li>Does NOT refute it: <em>Aida is tall and a slow runner</em> ($B$ and not-$A$ — classic converse trap).</li></ul>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Многокритериальные таблицы и тай-брейкер (№32)",
            mix: "2. Decision Tables & Tie-Breakers (№32)",
            en: "2. Multi-Criteria Tables & Tie-Breakers (#32)"
          },
          content: {
            ru: "<p>В задачах на выбор компании/кандидата по таблице (№32) всегда задана <strong>строгая иерархия правил</strong>:</p>" +
                "<ol><li>Выдели <strong>главный критерий №1</strong> (например, «безопасность важнее всего») и отбрось всех, кто не на максимуме (даже если они дешёвые и пунктуальные!).</li>" +
                "<li>Если лидеры по №1 сравнялись, применяй <strong>правило №2 (tie-breaker)</strong> — и игнорируй лишние столбцы, про которые в условии не сказано (например, опоздания).</li></ol>",
            mix: "<p>В таблицах выбора (№32) строго следуй <strong>иерархии критериев</strong>:</p>" +
                "<ol><li>Фильтр по <strong>Criterion #1</strong> (например, Safety matters most) — сразу вычеркни тех, кто ниже максимума.</li>" +
                "<li>При равенстве применяй <strong>Tie-breaker #2</strong> (cheaper one) и не отвлекайся на лишний столбец (late arrivals), если о нём нет правила.</li></ol>",
            en: "<p>In decision-table questions (#32), follow the exact <strong>priority hierarchy</strong>:</p>" +
                "<ol><li>Filter by <strong>Criterion #1</strong> (e.g., highest safety rating) — eliminate lower-scoring rows immediately, no matter how cheap they are.</li>" +
                "<li>Among tied leaders, apply <strong>Tie-breaker #2</strong> (e.g., lower cost) and ignore unmentioned columns (e.g., late arrivals).</li></ol>"
          }
        },
        {
          type: "example",
          title: {
            ru: "3. Полный числовой прогон таблицы с тай-брейкером, шаг за шагом",
            mix: "3. Полный числовой прогон таблицы критериев с tie-breaker, шаг за шагом",
            en: "3. A full numeric walkthrough of a criteria table with a tie-breaker"
          },
          content: {
            ru: "<p><strong>Задача.</strong> Университет выбирает одного стипендиата из трёх кандидатов. Правила: <strong>критерий №1 (главный)</strong> — балл за исследовательский проект (максимум 10); <strong>тай-брейкер №2</strong> — при равенстве по №1 выигрывает кандидат с более высоким GPA. Столбец «конференции» в правилах не упомянут вовсе.</p>" +
                "<p><strong>Данные кандидатов:</strong></p>" +
                "<ul><li><strong>Арман:</strong> проект 9/10 | GPA 3.6 | конференций: 2</li>" +
                "<li><strong>Дина:</strong> проект 9/10 | GPA 3.9 | конференций: 0</li>" +
                "<li><strong>Тимур:</strong> проект 8/10 | GPA 4.0 | конференций: 5</li></ul>" +
                "<p><strong>Шаг 1 — оцени строки по главному критерию:</strong> Арман $9$, Дина $9$, Тимур $8$.</p>" +
                "<p><strong>Шаг 2 — отсев по №1:</strong> Тимур выбывает ($8 \\lt 9$), даже если у него лучший GPA и больше всех конференций: этих столбцов в правилах нет, а лишний столбец — ловушка.</p>" +
                "<p><strong>Шаг 3 — тай-брейкер:</strong> Арман и Дина сравнялись по №1 $\\to$ применяем правило №2: GPA $3.9 \\gt 3.6$, выигрывает Дина.</p>" +
                "<p><strong>Шаг 4 — вердикт:</strong> стипендию получает <strong>Дина</strong>. Колонка «конференции» не влияет на решение ни на одном шаге.</p>" +
                "<p><strong>Как это работает в задачах №14/№32 пробника:</strong> те же два хода — сначала фильтр по главному критерию (качество уборки: 8/10 отсекает компанию с 6/10), затем tie-breaker по цене среди сравнявшихся лидеров; жалобы игнорируются, потому что о них в условии нет правила.</p>",
            mix: "<p><strong>Задача.</strong> Университет выбирает одного стипендиата из трёх кандидатов. Правила: <strong>Criterion #1 (главный)</strong> — балл за исследовательский проект (максимум 10); <strong>Tie-breaker #2</strong> — при равенстве по №1 выигрывает кандидат с более высоким GPA. Столбец «конференции» в правилах не упомянут вовсе.</p>" +
                "<p><strong>Данные кандидатов:</strong></p>" +
                "<ul><li><strong>Арман:</strong> проект 9/10 | GPA 3.6 | конференций: 2</li>" +
                "<li><strong>Дина:</strong> проект 9/10 | GPA 3.9 | конференций: 0</li>" +
                "<li><strong>Тимур:</strong> проект 8/10 | GPA 4.0 | конференций: 5</li></ul>" +
                "<p><strong>Шаг 1 — оцени строки по главному критерию:</strong> Арман $9$, Дина $9$, Тимур $8$.</p>" +
                "<p><strong>Шаг 2 — отсев по №1:</strong> Тимур выбывает ($8 \\lt 9$), даже если у него лучший GPA и больше всех конференций: этих столбцов в правилах нет, а лишний столбец — ловушка.</p>" +
                "<p><strong>Шаг 3 — tie-breaker:</strong> Арман и Дина сравнялись по №1 $\\to$ применяем правило №2: GPA $3.9 \\gt 3.6$, выигрывает Дина.</p>" +
                "<p><strong>Шаг 4 — вердикт (winner):</strong> стипендию получает <strong>Дина</strong>. Колонка «конференции» не влияет на решение ни на одном шаге.</p>" +
                "<p><strong>Как это работает в задачах №14/№32 пробника:</strong> те же два хода — сначала фильтр по главному критерию (качество уборки: 8/10 отсекает компанию с 6/10), затем tie-breaker по цене среди сравнявшихся лидеров; жалобы игнорируются, потому что о них в условии нет правила.</p>",
            en: "<p><strong>The task.</strong> A university must pick one scholarship winner from three candidates. Rules: <strong>criterion #1 (primary)</strong> — the research-project score (out of 10); <strong>tie-breaker #2</strong> — on a tie at #1, the higher GPA wins. The 'conferences' column is never mentioned in the rules.</p>" +
                "<p><strong>The data:</strong></p>" +
                "<ul><li><strong>Arman:</strong> project 9/10 | GPA 3.6 | conferences: 2</li>" +
                "<li><strong>Dana:</strong> project 9/10 | GPA 3.9 | conferences: 0</li>" +
                "<li><strong>Timur:</strong> project 8/10 | GPA 4.0 | conferences: 5</li></ul>" +
                "<p><strong>Step 1 — score every row on the primary criterion:</strong> Arman $9$, Dana $9$, Timur $8$.</p>" +
                "<p><strong>Step 2 — eliminate on #1:</strong> Timur is out ($8 \\lt 9$) even though he has the best GPA and the most conferences: those columns appear in no rule, and an extra column is a trap.</p>" +
                "<p><strong>Step 3 — tie-breaker:</strong> Arman and Dana tie at #1 $\\to$ apply rule #2: GPA $3.9 \\gt 3.6$, so Dana wins.</p>" +
                "<p><strong>Step 4 — verdict:</strong> <strong>Dana</strong> gets the scholarship. The conferences column never enters the decision at any step.</p>" +
                "<p><strong>How this maps onto the mock's #14/#32 tasks:</strong> the same two moves — first filter by the primary criterion (cleaning quality: 8/10 knocks out the 6/10 company), then the price tie-breaker among the tied leaders; complaints are ignored because no rule mentions them.</p>"
          }
        }
      ]
    },
    {
      id: "d26ct-lesson-3",
      subject: "CT",
      topic: "Argument Structure",
      title: {
        ru: "Пробник Dec26: Спор двух людей, усиление и «вывод станет точным»",
        mix: "Пробник Dec26: Point of Disagreement, Strengthen и Certain Conclusion",
        en: "Dec26 Mock Focus: Point of Disagreement, Strengthen & Making Conclusions Certain"
      },
      readTime: "8 мин",
      summary: {
        ru: "Разбор 3 ключевых форматов из блока аргументации пробника (№14–16, №19): как отделить факт, с которым согласны оба, от точки спора и какое звено делает вывод 100% неизбежным.",
        mix: "Разбор форматов №14–16 и №19: Point of Disagreement в диалоге, Strengthen и условие, делающее вывод certain.",
        en: "How to solve Dec26 argument items (#14–16, #19): isolating the true Point of Disagreement, choosing the strongest support, and closing logical gaps to make a conclusion certain."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Point of Disagreement: о чём на самом деле спорят двое (№16)",
            mix: "1. Point of Disagreement: о чём спорят два человека (№16)",
            en: "1. Point of Disagreement Between Two Speakers (#16)"
          },
          content: {
            ru: "<p>В диалоге двух людей правильный ответ — это утверждение, с которым <strong>один спикер согласен (ДА), а другой не согласен (НЕТ)</strong>.</p>" +
                "<p><strong>Полный разбор (Алина и Дамир — задача из банка тренажёра):</strong><br><em>Алина:</em> «Автоматические камеры скорости снизили число аварий на главной трассе на 35%. Поэтому город должен установить их на каждом перекрёстке».<br><em>Дамир:</em> «Камеры действительно помогли на трассе, но на жилых улицах они заставляют водителей тормозить перед камерой и резко разгоняться после. Вместо камер там нужны лежачие полицейские».</p>" +
                "<p><strong>Пошаговый отсев:</strong></p>" +
                "<ul><li>A) «Снизили ли камеры аварийность на трассе» — оба <strong>согласны</strong> (35%) → не предмет спора.</li>" +
                "<li>B) «Является ли превышение скорости проблемой города» — никто из них этого не обсуждает → не точка спора.</li>" +
                "<li>C) «Стоит ли устанавливать камеры на каждом перекрёстке» — Алина: <strong>ДА</strong>; Дамир: <strong>НЕТ</strong> (на жилых улицах — лежачие полицейские) → <strong>точка спора ✓</strong>.</li>" +
                "<li>D) «Могут ли лежачие полицейские повредить подвеску» — Дамир об этом не говорил → молчит.</li></ul>" +
                "<p><strong>Тест на отсев:</strong> если оба согласны с фактом или один спикер вообще не высказывался о детали — это не точка спора.</p>",
            mix: "<p>В диалоге точка спора (Point of Disagreement) — утверждение, где позиция первого = <strong>YES</strong>, а второго = <strong>NO</strong> (или наоборот).</p>" +
                "<p><strong>Полный разбор (Алина и Дамир):</strong> Алина: камеры на трассе помогли → ставить на каждом перекрёстке. Дамир: на трассе помогли, но на жилых улицах нужны лежачие полицейские. Отсев: A) снижение аварий на трассе — оба согласны → не спор; B) проблема превышения скорости — не обсуждается; C) ставить ли камеры на всех перекрёстках — Алина YES, Дамир NO → <strong>точка спора ✓</strong>; D) подвеска и лежачие полицейские — не обсуждалось.</p>" +
                "<p>Отсеивай сразу: факты, с которыми <em>оба согласны</em>, и темы, о которых один из спикеров вообще молчал.</p>",
            en: "<p>In a two-speaker dialogue, the Point of Disagreement is a claim where one speaker clearly says <strong>YES</strong> and the other says <strong>NO</strong>.</p>" +
                "<p><strong>Full walkthrough (Alina and Damir):</strong> Alina: 'speed cameras cut accidents on the main highway by 35%, so the city should install them at every crossroads.' Damir: 'they helped on the highway, but on residential streets they only make drivers brake before the camera and accelerate after; speed bumps are needed there instead.' Elimination: A) whether cameras cut highway accidents — both agree → not the dispute; B) whether speeding is a problem — never discussed; C) whether cameras should go at every crossroads — Alina YES, Damir NO → <strong>the point of disagreement</strong>; D) whether speed bumps damage suspensions — never discussed.</p>" +
                "<p>Eliminate claims that both speakers accept (shared background facts) or points that one speaker never addresses.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Сделать вывод 100% определённым (№19) и Strengthen (№14)",
            mix: "2. Making a Conclusion Certain (№19) & Strongest Support (№14)",
            en: "2. Making a Conclusion Certain (#19) & Strongest Support (#14)"
          },
          content: {
            ru: "<p><strong>«Which statement, if added, would make the conclusion certain?» (№19):</strong> здесь не подойдут слова <em>«often»</em>, <em>«most»</em> или <em>«likely»</em>. Чтобы вывод про <strong>«все автобусы опоздают»</strong> стал гарантированным, нужно универсальное правило без исключений: <em>«Каждая линия использует этот мост, и другого моста нет»</em>.</p>" +
                "<p><strong>Strongest support (№14):</strong> ищи ПРЯМОЙ факт, доказывающий нехватку/проблему, а не общие рассуждения о пользе экологии или стоимости билетов.</p>" +
                "<p><strong>Разобранный пример.</strong> План города: «заменить круговое движение в центре на светофоры». Какой факт сильнее всего поддержит план? A) «Установка займёт три недели» — срок работ, проблему не доказывает (скорее уступка); B) «В час пик у перекрёстка регулярно возникают опасные ситуации для пешеходов» — прямой факт о проблеме ✓ <strong>усиливает</strong>; C) «Светофоры дороже кругового движения» — минус плана, а не плюс; D) «Автомобилисты привыкли к круговому движению» — контраргумент. Усиление = конкретный факт, который делает проблему реальной и измеримой.</p>",
            mix: "<p><strong>Make conclusion certain (№19):</strong> слова <em>often / most / likely</em> никогда не дают 100% гарантии! Ищи абсолютное звено: <em>Every bus route uses the bridge, and there is no other bridge</em>.</p>" +
                "<p><strong>Strongest support (№14):</strong> выбирай прямое доказательство тезиса (переполненные автобусы в час пик), а не косвенные плюсы.</p>" +
                "<p><strong>Разобранный пример:</strong> план «заменить круговое движение на светофоры». A) три недели на установку — не про проблему; B) «в час пик у перекрёстка опасные ситуации для пешеходов» — прямой факт ✓ усиливает; C) дороговизна светофоров — минус; D) привычка автомобилистов — контраргумент.</p>",
            en: "<p><strong>Making a conclusion certain (#19):</strong> words like <em>often</em>, <em>most</em>, or <em>usually</em> cannot guarantee an 'all' conclusion. Look for an airtight link with no exceptions (e.g., <em>Every route uses the bridge, and no other bridge exists</em>).</p>" +
                "<p><strong>Strongest support (#14):</strong> pick direct evidence for the claim (e.g., passengers unable to board full rush-hour buses) rather than tangential benefits.</p>" +
                "<p><strong>Worked example:</strong> a city plans to replace a roundabout with traffic lights. A) 'installation takes three weeks' — a timeline, not proof of the problem; B) 'dangerous situations for pedestrians arise at the crossing at rush hour' — a direct fact ✓ strengthens; C) 'lights cost more than a roundabout' — a minus; D) 'drivers are used to roundabouts' — a counterpoint. Strengthening = a concrete fact that makes the problem real and measurable.</p>"
          }
        }
      ]
    }
  );

  // ================= QUESTIONS (20) =================
  D.questions.push(
    // --- Causal Flaws (4) ---
    {
      id: "d26ct-q-1",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В районах города с большим числом платных курсов выше средний балл на вступительных экзаменах. Журналист делает вывод: «Курсы напрямую повышают экзаменационные баллы». Какой наиболее серьёзный недостаток этого вывода?",
        mix: "Districts of a city with more private tutoring centres have higher average university entrance scores. A journalist concludes: 'Tutoring centres raise students' exam scores.' What is the main weakness of this argument?",
        en: "Districts of a city with more private tutoring centres have higher average university entrance scores. A journalist concludes: 'Tutoring centres raise students' exam scores.' What is the main weakness of this argument?"
      },
      options: {
        ru: [
          "A) Некоторые ученики готовятся самостоятельно и всё равно сдают хорошо.",
          "B) Общий третий фактор — например, более высокий доход семей в этих районах — может объяснять и число курсов, и баллы.",
          "C) Журналист не указал точное количество учеников в каждом районе.",
          "D) Платные курсы стоят дорого и доступны не всем школьникам."
        ],
        mix: [
          "A) Some students prepare on their own and still score highly.",
          "B) A common third factor (for example, higher family income and school level) may explain both the number of centres and the high scores.",
          "C) The journalist did not state the exact number of students.",
          "D) Tutoring centres are expensive and not available to everyone."
        ],
        en: [
          "A) Some students study on their own and still achieve high scores.",
          "B) A third factor, such as higher family income in those districts, could cause both more centres and higher scores.",
          "C) The journalist did not report the exact number of students in each district.",
          "D) Private tutoring is expensive and not affordable for every family."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — классическая ошибка смешения факторов (common cause / confounding variable): более богатые районы привлекают и больше курсов, и имеют более сильные школы и ресурсы.",
          mix: "B — common cause (confounding factor): высокий доход в районе влияет и на спрос на курсы, и на результаты экзаменов.",
          en: "B — classic confounding / third-factor flaw: wealthier districts can attract more tutoring centres and also have stronger schools and family support."
        },
        distractors: {
          ru: ["A, C, D — не объясняют корреляцию между районами."],
          mix: ["A, C, D — не объясняют саму связь между переменными."],
          en: ["A, C, D — do not address the observed correlation between districts."]
        }
      }
    },
    {
      id: "d26ct-q-2",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Исследование показало, что студенты, которые регулярно пьют зелёный чай, реже жалуются на стресс перед сессией. Автор статьи пишет: «Зелёный чай снижает уровень стресса». Какое утверждение показывает, что причина и следствие могут быть перепутаны местами?",
        mix: "A survey finds that students who regularly drink green tea report lower exam stress. The author concludes: 'Green tea reduces stress.' Which statement shows the causal link could be the wrong way round?",
        en: "A survey finds that students who regularly drink green tea report lower exam stress. The author concludes: 'Green tea reduces stress.' Which statement shows the causal link could be the wrong way round?"
      },
      options: {
        ru: [
          "A) Зелёный чай содержит кофеин, который бодрит перед учёбой.",
          "B) Многие студенты предпочитают кофе или обычную воду.",
          "C) Студенты, которые уже спокойнее и лучше планируют день, чаще заводят привычку неторопливо пить чай.",
          "D) Опрос проводился только среди первокурсников одного факультета."
        ],
        mix: [
          "A) Green tea contains caffeine.",
          "B) Many students prefer coffee.",
          "C) Calm and organised students are more likely to build a green-tea drinking habit.",
          "D) The survey was run at only one faculty."
        ],
        en: [
          "A) Green tea contains caffeine, which helps students stay awake.",
          "B) Many students prefer coffee or plain water during exams.",
          "C) Calm, well-organised students are more likely to adopt a relaxing habit like drinking green tea.",
          "D) The survey only included first-year students from a single faculty."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — обратная причинность (reverse causation): не чай делает студентов спокойными, а изначально спокойные студенты чаще пьют чай.",
          mix: "C — reverse causation: спокойный характер приводит к привычке пить чай, а не наоборот.",
          en: "C — reverse causation: being calm leads to drinking green tea, rather than green tea causing calmness."
        },
        distractors: {
          ru: ["A, B, D — не показывают обратную стрелу причинности."],
          mix: ["A, B, D — не описывают reverse causation."],
          en: ["A, B, D — do not reverse the direction of causation."]
        }
      }
    },
    {
      id: "d26ct-q-3",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Продуктивность сотрудников отдела продаж падает каждый год в декабре. Менеджер считает: «Причина — усталость от годовых отчётов». Аналитик возражает: «Причина — короткий световой день и предпраздничная суета». Какой факт лучше всего проверит правоту аналитика?",
        mix: "Productivity in the sales department falls every December. The manager blames annual reports; the analyst blames short daylight hours. Which finding would best test whether the analyst is right?",
        en: "Productivity in the sales department falls every December. The manager blames annual reports; the analyst blames short daylight hours. Which finding would best test whether the analyst is right?"
      },
      options: {
        ru: [
          "A) Продуктивность также падает в декабре у команд поддержки, которые не сдают годовые отчёты.",
          "B) Сотрудники отдела продаж работают дольше всех в компании.",
          "C) В январе продуктивность остаётся низкой у тех, кто ушёл в отпуск.",
          "D) Большинство сотрудников не любят заполнять годовые отчёты."
        ],
        mix: [
          "A) Productivity also falls in December among support teams that write no annual reports.",
          "B) The sales department works more hours than anyone else.",
          "C) In January, productivity stays low among staff on leave.",
          "D) Employees dislike annual reports."
        ],
        en: [
          "A) Productivity also drops in December among support teams that do not write annual reports.",
          "B) Sales staff work longer hours than any other department.",
          "C) In January, productivity remains low among staff who take leave.",
          "D) Most employees dislike completing annual reports."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — если падение происходит и у тех, кто вообще не делает годовые отчёты (как в №3 пробника), фактор отчётов исключается, что подтверждает сезонную гипотезу аналитика.",
          mix: "A — проверяет гипотезу на группе без отчётов (аналог №3 пробника): если спад есть и там, виноват сезон.",
          en: "A — checking a group without annual reports isolates the seasonal factor (identical to #3 in the Dec26 mock)."
        },
        distractors: {
          ru: ["B, C, D — не разделяют влияние отчётов и декабря."],
          mix: ["B, C, D — не разделяют две конкурирующие причины."],
          en: ["B, C, D — do not separate the two competing explanations."]
        }
      }
    },
    {
      id: "d26ct-q-4",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Тимур говорит: «Я надел новые синие кроссовки на тренировку и побил личный рекорд. Теперь я всегда буду бегать в них, потому что они приносят скорость». В чём главная ошибка Тимура?",
        mix: "Timur says: 'I wore my new blue shoes to training and broke my personal record. They clearly make me run faster.' What is the main flaw in Timur's reasoning?",
        en: "Timur says: 'I wore my new blue shoes to training and broke my personal record. They clearly make me run faster.' What is the main flaw in Timur's reasoning?"
      },
      options: {
        ru: [
          "A) Он считает, что синий цвет нравится всем спортсменам.",
          "B) Он не указал, сколько километров пробежал на тренировке.",
          "C) Он делает вывод о причине только потому, что одно событие произошло после другого.",
          "D) Он предполагает, что все новые кроссовки стоят одинаково."
        ],
        mix: [
          "A) He assumes everyone likes the colour blue.",
          "B) He never stated the exact distance.",
          "C) He confuses temporal sequence with causation (post hoc).",
          "D) He assumes all running shoes cost the same."
        ],
        en: [
          "A) He assumes everyone prefers the colour blue for running.",
          "B) He fails to state the exact distance he ran during training.",
          "C) He assumes the shoes caused the record simply because they came first.",
          "D) He assumes that all new running shoes are equally expensive."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — ошибка post hoc ergo propter hoc («после этого — значит вследствие этого»), аналог №18 пробника.",
          mix: "C — классический post hoc fallacy (после = вследствие).",
          en: "C — classic post hoc fallacy: assuming temporal sequence proves causation."
        },
        distractors: {
          ru: ["A, B, D — не описывают логическую ошибку вывода."],
          mix: ["A, B, D — не относятся к ошибке причины."],
          en: ["A, B, D — miss the causal reasoning flaw."]
        }
      }
    },

    // --- Sampling & Controls (4) ---
    {
      id: "d26ct-q-5",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Клиника разрешила пациентам самим выбирать, принимать ли новый витаминный комплекс от усталости. Через месяц у принимавших комплекс бодрость выросла. Какая находка лучше всего докажет, что помог именно сам комплекс?",
        mix: "A clinic let patients choose whether to take a new vitamin supplement for fatigue. Those who took it felt more energetic. Which finding would best show that the supplement itself helped?",
        en: "A clinic let patients choose whether to take a new vitamin supplement for fatigue. Those who took it felt more energetic. Which finding would best show that the supplement itself helped?"
      },
      options: {
        ru: [
          "A) Большинство пациентов сказали, что вкус витаминов им понравился.",
          "B) Среди пациентов с одинаковым исходным уровнем усталости принимавшие комплекс восстанавливались чаще.",
          "C) Почти все пациенты, которые почувствовали себя лучше, принимали комплекс.",
          "D) Врачи клиники рекомендовали этот комплекс своим родственникам."
        ],
        mix: [
          "A) Most patients liked the taste.",
          "B) Among equally fatigued patients, those taking the supplement recovered more often.",
          "C) Most who recovered had taken the supplement.",
          "D) Doctors recommended it to their own families."
        ],
        en: [
          "A) Most patients reported that they liked the taste of the supplement.",
          "B) Among patients with the same initial fatigue level, those taking the supplement recovered more often.",
          "C) Most of the patients who recovered had chosen to take the supplement.",
          "D) Doctors at the clinic recommended the supplement to their own families."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — контроль исходной тяжести состояния (как «equally ill patients» в №2 пробника) устраняет смещение от самоотбора.",
          mix: "B — сравнение среди одинаково уставших (baseline control) убирает self-selection bias.",
          en: "B — controlling for initial severity (just like 'equally ill patients' in Dec26 #2) removes self-selection bias."
        },
        distractors: {
          ru: ["A, D — нерелевантны; C — не учитывает долю отказавшихся."],
          mix: ["A, D — нерелевантны; C — путает доли без знаменателя."],
          en: ["A, D — irrelevant; C — ignores the denominator of non-takers."]
        }
      }
    },
    {
      id: "d26ct-q-6",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Блогер заявляет: «60 человек с простудой пили имбирный напиток, и через 5 дней 52 из них поправились. Значит, имбирный напиток лечит простуду». В чём главная слабость этого доказательства?",
        mix: "A blogger claims: 'Sixty people with a cold drank ginger tea, and five days later fifty-two had recovered, so ginger tea cures colds.' What is the most serious weakness of this evidence?",
        en: "A blogger claims: 'Sixty people with a cold drank ginger tea, and five days later fifty-two had recovered, so ginger tea cures colds.' What is the most serious weakness of this evidence?"
      },
      options: {
        ru: [
          "A) Выборка в 60 человек слишком мала для любых медицинских выводов.",
          "B) 52 из 60 — это недостаточно высокий процент для доказательства.",
          "C) Блогер не уточнил, сколько людей с простудой поправились бы за 5 дней без этого напитка.",
          "D) Не указано, покупали ли участники имбирь в одном и том же магазине."
        ],
        mix: [
          "A) A sample of 60 is too small.",
          "B) 52 out of 60 is too low a percentage.",
          "C) There is no control baseline: we do not know how many people with a cold would have recovered within 5 days without the drink.",
          "D) The store where the ginger was bought is not stated."
        ],
        en: [
          "A) A sample of sixty people is too small for any conclusion.",
          "B) Fifty-two out of sixty is too low a recovery rate.",
          "C) The figures do not show how many people who did not drink the tea also recovered in five days.",
          "D) The blogger does not state where the ginger was bought."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — отсутствие контрольной группы (базы сравнения), как в задаче №31 про травяной чай от кашля.",
          mix: "C — нет control group / baseline recovery rate (аналог №31 пробника).",
          en: "C — missing baseline / control group (identical to #31 on herbal tea)."
        },
        distractors: {
          ru: ["A, B, D — второстепенны по сравнению с полным отсутствием контрольной группы."],
          mix: ["A, B, D — не касаются отсутствия контроля."],
          en: ["A, B, D — miss the lack of a control comparison."]
        }
      }
    },
    {
      id: "d26ct-q-7",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Два исследования проверяют, повышает ли утренняя зарядка успеваемость. В Исследовании 1 (400 школ) школы сами решали, вводить ли зарядку, и оценки там выросли. В Исследовании 2 (50 школ) школы выбрали жребием (лотереей), и разницы не оказалось. Какой подход разумнее?",
        mix: "Two studies test whether morning exercise improves grades. In Study 1 (400 schools), each school chose whether to participate, and grades rose. In Study 2 (50 schools), a lottery decided which schools participated, and grades did not change. Which approach is most reasonable?",
        en: "Two studies test whether morning exercise improves grades. In Study 1 (400 schools), each school chose whether to participate, and grades rose. In Study 2 (50 schools), a lottery decided which schools participated, and grades did not change. Which approach is most reasonable?"
      },
      options: {
        ru: [
          "A) Больше доверять Исследованию 2, так как случайный жребий исключает самоотбор.",
          "B) Доверять Исследованию 1, потому что в нём участвовало в 8 раз больше школ.",
          "C) Взять среднее между двумя исследованиями.",
          "D) Игнорировать оба исследования, так как их выводы противоречат друг другу."
        ],
        mix: [
          "A) Rely more on Study 2, because the lottery rules out self-selection.",
          "B) Trust Study 1 because it has more schools.",
          "C) Average the results of the two studies.",
          "D) Ignore both studies."
        ],
        en: [
          "A) Rely more on Study 2, because random assignment avoids self-selection bias.",
          "B) Trust Study 1, because it included eight times as many schools.",
          "C) Average the results of the two studies.",
          "D) Ignore both studies because they disagree."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — рандомизация (лотерея) важнее большого размера смещённой выборки с самоотбором (аналог №33 пробника).",
          mix: "A — RCT / lottery всегда надёжнее большой, но self-selected выборки (№33 пробника).",
          en: "A — randomisation beats a larger self-selected sample (Dec26 #33 pattern)."
        },
        distractors: {
          ru: ["B — ловушка размера выборки; C, D — ненаучный подход."],
          mix: ["B — размер не спасает от self-selection; C, D — неверно."],
          en: ["B — large sample size cannot fix self-selection; C, D — flawed."]
        }
      }
    },
    {
      id: "d26ct-q-8",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Ученица проверяет, зависит ли скорость растворения соли от температуры воды (холодная, тёплая, горячая). Что сделает её эксперимент честным тестом (fair test)?",
        mix: "A student tests whether water temperature affects how fast salt dissolves using cold, warm, and hot water. Which procedure ensures a fair test?",
        en: "A student tests whether water temperature affects how fast salt dissolves using cold, warm, and hot water. Which procedure ensures a fair test?"
      },
      options: {
        ru: [
          "A) Размешивать горячую воду дольше, чтобы соль быстрее исчезла.",
          "B) Использовать одинаковые стаканы, одинаковый объём воды и одинаковую массу соли во всех трёх пробах.",
          "C) Взять крупную морскую соль для горячей воды и мелкую для холодной.",
          "D) Поставить все три стакана разного объёма на разное время."
        ],
        mix: [
          "A) Stir the hot water longer.",
          "B) Use the same amount of salt and water, and identical cups, in all trials.",
          "C) Use different salt crystal sizes.",
          "D) Use different volumes of water."
        ],
        en: [
          "A) Stir the hot water for longer so the salt dissolves completely.",
          "B) Use the same mass of salt, volume of water, and identical cups in all three tests.",
          "C) Use coarse crystals in hot water and fine crystals in cold water.",
          "D) Use different volumes of water for each temperature."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — правило одной переменной (fair test, №26 пробника): меняется только температура, всё остальное фиксируется.",
          mix: "B — fair test: фиксируем все контрольные переменные, меняя только температуру.",
          en: "B — fair test: hold all other variables constant while varying only temperature."
        },
        distractors: {
          ru: ["A, C, D — вводят посторонние переменные (размешивание, размер кристаллов, объём)."],
          mix: ["A, C, D — добавляют лишние переменные."],
          en: ["A, C, D — introduce confounding variables."]
        }
      }
    },

    // --- Data & Number Traps (4) ---
    {
      id: "d26ct-q-9",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "На столбчатой диаграмме продаж за март (198 000 тенге) и апрель (204 000 тенге) столбец апреля выглядит в 4 раза выше мартовского. Почему так получилось?",
        mix: "On a bar chart of sales for March (198,000 tenge) and April (204,000 tenge), April's bar appears four times taller than March's. Why does the chart look like this?",
        en: "On a bar chart of sales for March (198,000 tenge) and April (204,000 tenge), April's bar appears four times taller than March's. Why does the chart look like this?"
      },
      options: {
        ru: [
          "A) Продажи указаны в тысячах тенге.",
          "B) Вертикальная ось начинается не с нуля, поэтому небольшой рост кажется огромным.",
          "C) Столбцы раскрашены в разные цвета.",
          "D) Продажи в апреле действительно выросли в 4 раза."
        ],
        mix: [
          "A) The figures are given in thousands.",
          "B) The vertical axis does not start at 0 (a truncated axis), so a small growth looks enormous.",
          "C) The bars are different colours.",
          "D) Sales grew fourfold."
        ],
        en: [
          "A) The figures are shown in thousands of tenge.",
          "B) The vertical axis does not start at 0, exaggerating a small difference.",
          "C) The two bars are drawn in different colours.",
          "D) April sales were actually four times larger than March sales."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — обрезанная вертикальная ось (truncated axis, №8 пробника): если ось начинается, например, со 196 000, то высоты будут 2 и 8 (в 4 раза выше при реальном росте на 3%).",
          mix: "B — truncated Y-axis (№8 пробника): старт со 196,000 превращает $+3\\%$ в 4-кратную разницу столбцов.",
          en: "B — truncated axis (#8 pattern): starting at 196,000 makes a 3% increase look 4x taller."
        },
        distractors: {
          ru: ["A, C — не меняют пропорцию высот; D — арифметически неверно."],
          mix: ["A, C — не влияют на высоту; D — ложь."],
          en: ["A, C — do not distort bar ratios; D — mathematically false."]
        }
      }
    },
    {
      id: "d26ct-q-10",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "На олимпиаде медианный балл составил 42, а средний арифметический балл — 64. Наставник 1 утверждает: «Минимум половина участников набрала 42 балла или больше». Наставник 2 утверждает: «Минимум половина участников набрала 64 балла или больше». Кто прав?",
        mix: "In a contest, the median score is 42 and the mean score is 64. Coach 1 says: 'At least half the participants scored 42 or more.' Coach 2 says: 'At least half scored 64 or more.' Which statement is correct?",
        en: "In a contest, the median score is 42 and the mean score is 64. Coach 1 says: 'At least half the participants scored 42 or more.' Coach 2 says: 'At least half scored 64 or more.' Which statement is correct?"
      },
      options: {
        ru: [
          "A) Оба не правы, так как средний балл выше медианы.",
          "B) Оба правы, так как средний балл и медиана различаются.",
          "C) Наставник 2 прав, а Наставник 1 — не обязательно.",
          "D) Наставник 1 прав, а Наставник 2 — не обязательно."
        ],
        mix: [
          "A) Neither is right.",
          "B) Both are right.",
          "C) Coach 2 is right; Coach 1 is not.",
          "D) Coach 1 is right, but Coach 2 is not necessarily."
        ],
        en: [
          "A) Neither coach is correct, because the mean is higher than the median.",
          "B) Both coaches are correct, because the mean and median differ.",
          "C) Coach 2 is correct, but Coach 1 may not be.",
          "D) Coach 1 is correct, but Coach 2 may not be."
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — по определению медианы не менее половины значений $\\ge 42$. Среднее $64$ может быть завышено несколькими сверхвысокими баллами при большинстве оценок ниже $64$ (№9 пробника).",
          mix: "D — median $= 42$ гарантирует половину $\\ge 42$, а mean $= 64$ может быть перекошен выбросами (№9 пробника).",
          en: "D — the median guarantees at least half scored $\\ge 42$, whereas a skewed mean of 64 does not guarantee half scored $\\ge 64$."
        },
        distractors: {
          ru: ["A, B, C — путают свойства медианы и среднего арифметического."],
          mix: ["A, B, C — путают median и mean."],
          en: ["A, B, C — confuse median and mean properties."]
        }
      }
    },
    {
      id: "d26ct-q-11",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Доля семей с электромобилями выросла с 5% до 15% в Городе P и с 70% до 80% в Городе Q. В отчёте сказано: «Оба города прибавили одинаково». Какое утверждение точнее всего оценивает это заявление?",
        mix: "The share of households with electric cars rose from 5% to 15% in City P and from 70% to 80% in City Q. A report claims: 'Both cities gained the same.' Which statement is correct?",
        en: "The share of households with electric cars rose from 5% to 15% in City P and from 70% to 80% in City Q. A report claims: 'Both cities gained the same.' Which statement is correct?"
      },
      options: {
        ru: [
          "A) Оба города прибавили по 10 процентных пунктов, но в P доля утроилась, а в Q выросла гораздо слабее.",
          "B) Прирост вообще нельзя сравнивать из-за разных начальных точек.",
          "C) Оба прибавили по 10 пунктов, значит их доли выросли в одинаковое число раз.",
          "D) Город Q прибавил больше, потому что 80% намного больше 15%."
        ],
        mix: [
          "A) Both gained 10 percentage points, but P's share tripled ($\\times 3$) while Q grew only about $\\approx 14\\%$.",
          "B) The two cannot be compared because the starting points differ.",
          "C) The shares grew in the same proportion.",
          "D) Q gained more, since $80\\% > 15\\%$."
        ],
        en: [
          "A) Both gained 10 percentage points, but P's share tripled while Q's grew much less proportionally.",
          "B) The gains cannot be compared at all because the starting points differ.",
          "C) Both gained 10 points, so their shares grew by the same proportion.",
          "D) City Q gained more because 80% is much higher than 15%."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — различие между процентными пунктами ($+10$ п.п. в обоих случаях) и относительным ростом ($300\\%$ против $\\approx 14.3\\%$, аналог №12 пробника).",
          mix: "A — percentage points одинаковы ($+10$), а relative growth разный (№12 пробника).",
          en: "A — distinguishes absolute percentage-point gain (+10 pp) from relative growth (tripled vs ~14%, #12 pattern)."
        },
        distractors: {
          ru: ["B, C, D — смешивают абсолютный прирост, относительный рост и итоговый уровень."],
          mix: ["B, C, D — путают процентные пункты и относительный рост."],
          en: ["B, C, D — confuse percentage points, relative growth, and final levels."]
        }
      }
    },
    {
      id: "d26ct-q-12",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Местная газета вышла с заголовком: «АВАРИЙНОСТЬ В ПОСЁЛКЕ ПОДСКОЧИЛА НА 100%!». В самой заметке уточняется, что число ДТП выросло с 1 случая в прошлом году до 2 случаев в этом году. Какое описание заголовка самое точное?",
        mix: "A local newspaper runs the headline: 'ACCIDENTS SURGE BY 100%!' The article explains that crashes rose from 1 last year to 2 this year. Which statement best describes the headline?",
        en: "A local newspaper runs the headline: 'ACCIDENTS SURGE BY 100%!' The article explains that crashes rose from 1 last year to 2 this year. Which statement best describes the headline?"
      },
      options: {
        ru: [
          "A) Заголовок неверен, потому что рост составил всего 1 случай, а не 100%.",
          "B) Заголовок неверен, так как проценты нельзя применять к дорожным авариям.",
          "C) Заголовок верен математически как процент, но вводит в заблуждение из-за крошечных чисел.",
          "D) Заголовок верен и доказывает кризис на дорогах посёлка."
        ],
        mix: [
          "A) False, because the growth is 1 crash, not 100%.",
          "B) Percentages cannot be used for accidents.",
          "C) True as a percentage, but misleading because the base is tiny.",
          "D) True, and it proves a road crisis."
        ],
        en: [
          "A) It is false, because accidents rose by only 1 crash, not by 100%.",
          "B) It is false, because percentages should not be used for road accidents.",
          "C) It is true as a percentage, but misleading because the underlying numbers are tiny.",
          "D) It is true and proves that the village faces a major road safety crisis."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — переход от 1 к 2 действительно равен $+100\\%$, но при единичных событиях такой процент создаёт ложное ощущение масштаба (№13 пробника).",
          mix: "C — true mathematically, misleading due to tiny base (№13 пробника).",
          en: "C — mathematically $1 \\to 2$ is $+100\\%$, but presenting it as a headline surge is misleading on tiny counts."
        },
        distractors: {
          ru: ["A, B — отрицают корректную арифметику; D — преувеличение."],
          mix: ["A, B — неверная математика; D — попадается в ловушку заголовка."],
          en: ["A, B — deny valid arithmetic; D — falls for the sensational framing."]
        }
      }
    },

    // --- Counterexamples & Criteria (4) ---
    {
      id: "d26ct-q-13",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Преподаватель утверждает: «Все отличники нашего курса сдают домашние задания вовремя». Какой единичный факт опровергнет это утверждение?",
        mix: "A lecturer claims: 'All top-grade students in this course submit their homework on time.' Which single fact would show that the lecturer is wrong?",
        en: "A lecturer claims: 'All top-grade students in this course submit their homework on time.' Which single fact would show that the lecturer is wrong?"
      },
      options: {
        ru: [
          "A) Алия сдаёт домашние задания вовремя, но получает средние оценки.",
          "B) Санжар — отличник курса, но сдал домашнее задание на два дня позже срока.",
          "C) Большинство студентов, сдающих задания вовремя, учатся хорошо.",
          "D) Некоторые студенты и не отличники, и не сдают задания вовремя."
        ],
        mix: [
          "A) Aliya submits homework on time but gets average grades.",
          "B) Sanzhar is a top-grade student, yet he submitted his homework late.",
          "C) Most students who submit on time study well.",
          "D) Some students are neither top-grade nor punctual."
        ],
        en: [
          "A) Aliya submits her homework on time, and she gets average grades.",
          "B) Sanzhar is a top-grade student, and he submitted his homework two days late.",
          "C) Most students who submit homework on time earn high grades.",
          "D) Some students are neither top-grade nor punctual with homework."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — единственный контрпример к «Все A суть B» — это случай «A, но не B» (отличник, сдавший с опозданием, №17 пробника).",
          mix: "B — контрпример к 'All A are B' = 'A and NOT B' (отличник + не вовремя).",
          en: "B — 'All A are B' is disproved by one case of 'A and not B' (top-grade + late)."
        },
        distractors: {
          ru: ["A — это «B, но не A» (не опровергает); C, D — не противоречат правилу."],
          mix: ["A — 'B and not A' не опровергает; C, D — мимо."],
          en: ["A — 'B and not A' does not refute 'All A are B'; C, D — irrelevant."]
        }
      }
    },
    {
      id: "d26ct-q-14",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Университет выбирает одну из трёх клининговых компаний. Главный критерий — рейтинг качества уборки. Если две компании имеют одинаковый рейтинг качества, выбирается более дешёвая. У Компании X: качество 8/10, цена 90 000 тг, жалобы 1. У Компании Y: качество 8/10, цена 75 000 тг, жалобы 5. У Компании Z: качество 6/10, цена 45 000 тг, жалобы 0. Кого выберет университет?",
        mix: "A university must choose one of three cleaning companies. Quality rating matters most. If two companies have the same quality rating, the university chooses the cheaper one. Company X: Quality 8/10, Cost 90,000, Complaints 1. Company Y: Quality 8/10, Cost 75,000, Complaints 5. Company Z: Quality 6/10, Cost 45,000, Complaints 0. Which should it choose?",
        en: "A university must choose one of three cleaning companies. Quality rating matters most. If two companies have the same quality rating, the university chooses the cheaper one. Company X: Quality 8/10, Cost 90,000, Complaints 1. Company Y: Quality 8/10, Cost 75,000, Complaints 5. Company Z: Quality 6/10, Cost 45,000, Complaints 0. Which should it choose?"
      },
      options: {
        ru: [
          "A) Компанию X, потому что у неё меньше жалоб, чем у Y.",
          "B) Компанию Z, потому что она самая дешёвая и без жалоб.",
          "C) Компанию Y, потому что при максимальном качестве 8/10 она дешевле, чем X.",
          "D) Нельзя выбрать, так как у X и Y одинаковое качество."
        ],
        mix: [
          "A) Company X, because it has fewer complaints.",
          "B) Company Z, because it is the cheapest.",
          "C) Company Y: the top quality rating (8/10) and cheaper than X.",
          "D) It cannot be decided because the quality ratings tie."
        ],
        en: [
          "A) Company X, because it has fewer complaints than Company Y.",
          "B) Company Z, because it is the cheapest and has zero complaints.",
          "C) Company Y, because it matches the highest quality rating and costs less than X.",
          "D) The university cannot decide, because X and Y have the same quality rating."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — сначала отсеиваем Z (качество 6 < 8), затем среди равных лидеров X и Y выбираем более дешёвую Y; жалобы в правилах вообще не упоминаются (№32 пробника).",
          mix: "C — фильтр по качеству (8/10) отсекает Z, tie-breaker по цене выбирает Y (№32 пробника).",
          en: "C — quality 8/10 eliminates Z; the cost tie-breaker selects Y over X (complaints are irrelevant)."
        },
        distractors: {
          ru: ["A — опирается на лишний столбец жалоб; B — нарушает главный критерий; D — игнорирует тай-брейкер."],
          mix: ["A — лишний столбец; B — слабее по качеству; D — забыт tie-breaker."],
          en: ["A — uses an unmentioned criterion; B — fails the primary criterion; D — ignores the tie-breaker."]
        }
      }
    },
    {
      id: "d26ct-q-15",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Критик утверждает: «Ни один фильм, снятый за менее чем 30 дней, не становился кассовым хитом». Какой факт полностью опровергнет слова критика?",
        mix: "A critic states: 'No film shot in under 30 days has ever become a box-office hit.' Which fact completely refutes the critic's statement?",
        en: "A critic states: 'No film shot in under 30 days has ever become a box-office hit.' Which fact completely refutes the critic's statement?"
      },
      options: {
        ru: [
          "A) Фильм, который снимали 45 дней, провалился в прокате.",
          "B) Некоторые дешёвые фильмы окупаются только на стриминге.",
          "C) Большинство кассовых хитов снимались более трёх месяцев.",
          "D) Фильм, снятый за 21 день, стал одним из главных кассовых хитов года."
        ],
        mix: [
          "A) A film shot in 45 days flopped.",
          "B) Cheap films break even on streaming.",
          "C) Most hits take longer than 3 months to shoot.",
          "D) A film shot in 21 days became a box-office hit."
        ],
        en: [
          "A) A film shot in 45 days failed at the box office.",
          "B) Some low-budget films only break even on streaming platforms.",
          "C) Most box-office hits took more than three months to shoot.",
          "D) A film shot in 21 days became one of the year's biggest box-office hits."
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — утверждение «Ни один A не является B» опровергается одним объектом, который одновременно и A (меньше 30 дней), и B (кассовый хит).",
          mix: "D — 'No A is B' опровергается одним 'A and B' (21 день + хит).",
          en: "D — 'No A is B' is refuted by a single 'A and B' instance."
        },
        distractors: {
          ru: ["A, B, C — не противоречат исходному запрету: A (45 дней) и C (более трёх месяцев) — это съёмка не менее 30 дней, а B вообще не о сроках съёмки и не о хитах."],
          mix: ["A, B, C — совместимы с утверждением критика: A (45 дней) и C (более трёх месяцев) — съёмка не менее 30 дней; B — не о сроках съёмки и не о хитах."],
          en: ["A, B and C are consistent with the critic's claim: A (45 days) and C (more than three months) are shoots of at least 30 days, and B says nothing about shooting time or hits."]
        }
      }
    },
    {
      id: "d26ct-q-16",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Грант выдаётся только при одновременном соблюдении двух условий: средний балл не ниже 4.5 И участие минимум в одном научном проекте. У студента Дамира средний балл 4.8, но он ещё не участвовал ни в одном проекте. Какой вывод точен?",
        mix: "A grant is awarded only if a student has both a GPA of at least 4.5 AND at least one research project. Damir has a GPA of 4.8 but zero research projects. Which conclusion is valid?",
        en: "A grant is awarded only if a student has both a GPA of at least 4.5 AND at least one research project. Damir has a GPA of 4.8 but zero research projects. Which conclusion is valid?"
      },
      options: {
        ru: [
          "A) Дамир не может получить грант, так как выполнено только одно из обязательных условий.",
          "B) Дамир получит грант, потому что высокий GPA компенсирует отсутствие проекта.",
          "C) Если Дамир получит грант, значит условие о GPA необязательно.",
          "D) Невозможно определить, не зная курс обучения Дамира."
        ],
        mix: [
          "A) Damir cannot get the grant: the second necessary condition is not met.",
          "B) A high GPA compensates for the missing project.",
          "C) The GPA condition is optional.",
          "D) It cannot be decided without his year of study."
        ],
        en: [
          "A) Damir cannot receive the grant because one of the necessary conditions is not met.",
          "B) Damir will receive the grant because his high GPA compensates for no project.",
          "C) If Damir receives the grant, the GPA rule is optional.",
          "D) It cannot be determined without knowing Damir's year of study."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — при связке «И» оба условия являются необходимыми: отсутствие одного делает получение гранта невозможным.",
          mix: "A — логическое AND требует выполнения обоих условий; провал одного = отказ.",
          en: "A — with AND, both conditions are necessary; failing one disqualifies the candidate."
        },
        distractors: {
          ru: ["B, C, D — игнорируют строгую связку «И» в правиле."],
          mix: ["B, C, D — нарушают правило 'both ... AND'."],
          en: ["B, C, D — ignore the strict AND requirement."]
        }
      }
    },

    // --- Logic Puzzles (4, 5 options A-E like #23-25) ---
    {
      id: "d26ct-q-17",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В IT-клубе 15 участников. Минимум 10 из них пишут на Python, и минимум 9 пишут на JavaScript. Какое утверждение обязательно верно?",
        mix: "A coding club has 15 members. At least 10 of them code in Python, and at least 9 code in JavaScript. Which statement must be true?",
        en: "A coding club has 15 members. At least 10 of them code in Python, and at least 9 code in JavaScript. Which statement must be true?"
      },
      options: {
        ru: [
          "A) Не более 4 человек знают оба языка.",
          "B) Минимум 5 человек знают оба языка.",
          "C) Ровно 4 человека знают оба языка.",
          "D) Минимум 4 человека знают оба языка.",
          "E) Ни один участник не знает оба языка."
        ],
        mix: [
          "A) At most 4 know both languages.",
          "B) At least 5 know both languages.",
          "C) Exactly 4 know both languages.",
          "D) At least 4 know both languages.",
          "E) No one knows both."
        ],
        en: [
          "A) At most 4 members code in both languages.",
          "B) At least 5 members code in both languages.",
          "C) Exactly 4 members code in both languages.",
          "D) At least 4 members code in both languages.",
          "E) No member codes in both languages."
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — минимальное пересечение множеств: $10 + 9 - 15 = 4$ (причём их может быть и больше, если не все 15 входят в эти языки или если участников ещё больше 10 и 9). Значит, точно «не менее 4» (как №23 пробника).",
          mix: "D — min overlap $= 10 + 9 - 15 = 4$, но может быть больше $\\implies$ 'at least 4' (№23 пробника).",
          en: "D — minimum overlap is $10 + 9 - 15 = 4$, and it could be larger, so 'at least 4' must be true (#23 pattern)."
        },
        distractors: {
          ru: ["C — «ровно 4» не обязательно (может быть и 9); A, B, E — неверны."],
          mix: ["C — 'exactly 4' слишком узко; A, B, E — ложь."],
          en: ["C — 'exactly 4' is not forced; A, B, E — false."]
        }
      }
    },
    {
      id: "d26ct-q-18",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Каждый из трёх друзей — Али, Берик и Гаухар — либо всегда говорит правду, либо всегда лжёт. Али говорит: «Берик лжёт». Берик говорит: «Гаухар лжёт». Гаухар говорит: «Али и Берик оба лгут». Кто говорит правду?",
        mix: "Each of three friends, Ali, Berik and Gaukhar, either always tells the truth or always lies. Ali says: 'Berik is lying.' Berik says: 'Gaukhar is lying.' Gaukhar says: 'Ali and Berik are both lying.' Who is telling the truth?",
        en: "Each of three friends, Ali, Berik and Gaukhar, either always tells the truth or always lies. Ali says: 'Berik is lying.' Berik says: 'Gaukhar is lying.' Gaukhar says: 'Ali and Berik are both lying.' Who is telling the truth?"
      },
      options: {
        ru: [
          "A) Только Берик",
          "B) Только Али",
          "C) Только Гаухар",
          "D) Али и Гаухар",
          "E) Невозможно определить"
        ],
        mix: [
          "A) Only Berik",
          "B) Only Ali",
          "C) Only Gaukhar",
          "D) Ali and Gaukhar",
          "E) Cannot be determined"
        ],
        en: [
          "A) Only Berik",
          "B) Only Ali",
          "C) Only Gaukhar",
          "D) Ali and Gaukhar",
          "E) It cannot be worked out"
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — если правдив Берик: тогда Гаухар лжёт, а Али лжёт (так как сказал, что Берик лжёт). Проверим слова Гаухар: «Али и Берик оба лгут» — это ложь, потому что Берик правдив. Все три условия сходятся! (Аналог №24 пробника.)",
          mix: "A — при Берик=Truth: Али=Lie, Гаухар=Lie; тогда фраза Гаухар «оба лгут» ложна, противоречий нет (№24 пробника).",
          en: "A — if Berik tells the truth, both Ali and Gaukhar lie; Gaukhar's claim that 'both Ali and Berik lie' is indeed false. Consistent!"
        },
        distractors: {
          ru: ["B — если Али правдив, то Берик лжёт, значит Гаухар правдива, но тогда её слова «Али лжёт» противоречат старту."],
          mix: ["B, C, D — приводят к логическому противоречию."],
          en: ["B, C, D — all lead to contradictions."]
        }
      }
    },
    {
      id: "d26ct-q-19",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Пять учеников — Арман, Дина, Марат, Олег и Сабина — выиграли по одному разному призу: атлас, блокнот, глобус, рюкзак или термос. Известно:\n• Марат не выиграл ни атлас, ни блокнот, ни глобус, ни термос.\n• Арман не выиграл ни атлас, ни блокнот, ни рюкзак.\n• Сабина не выиграла ни атлас, ни рюкзак, ни термос, ни глобус.\n• Олег не выиграл ни глобус, ни рюкзак, ни термос.\n• Дина не выиграла ни блокнот, ни глобус, ни рюкзак.\nЧто выиграла Дина?",
        mix: "Five students — Arman, Dina, Marat, Oleg and Sabina — each win a different prize: an atlas, a notebook, a globe, a backpack, or a thermos.\n• Marat wins neither the atlas, the notebook, the globe nor the thermos.\n• Arman wins neither the atlas, the notebook nor the backpack.\n• Sabina wins neither the atlas, the backpack, the thermos nor the globe.\n• Oleg wins neither the globe, the backpack nor the thermos.\n• Dina wins neither the notebook, the globe nor the backpack.\nWhat does Dina win?",
        en: "Five students — Arman, Dina, Marat, Oleg and Sabina — each win a different prize: an atlas, a notebook, a globe, a backpack, or a thermos.\n• Marat wins neither the atlas, the notebook, the globe nor the thermos.\n• Arman wins neither the atlas, the notebook nor the backpack.\n• Sabina wins neither the atlas, the backpack, the thermos nor the globe.\n• Oleg wins neither the globe, the backpack nor the thermos.\n• Dina wins neither the notebook, the globe nor the backpack.\nWhat does Dina win?"
      },
      options: {
        ru: [
          "A) Атлас",
          "B) Блокнот",
          "C) Глобус",
          "D) Рюкзак",
          "E) Термос"
        ],
        mix: [
          "A) Atlas",
          "B) Notebook",
          "C) Globe",
          "D) Backpack",
          "E) Thermos"
        ],
        en: [
          "A) The atlas",
          "B) The notebook",
          "C) The globe",
          "D) The backpack",
          "E) The thermos"
        ]
      },
      correctIndex: 4,
      explanation: {
        correct: {
          ru: "E — методом исключения: Марату остаётся только рюкзак; Сабине — блокнот; Олегу (блокнот уже занят Сабиной) — атлас; Дине (не блокнот/глобус/рюкзак, а атлас уже у Олега) остаётся термос, а Арману — глобус.",
          mix: "E — цепочка исключений: Марат = рюкзак; Сабина = блокнот; Олег = атлас; Дина = термос; Арман = глобус.",
          en: "E — by elimination: Marat = backpack; Sabina = notebook; Oleg = atlas; Dina (not notebook/globe/backpack, and atlas is taken) = thermos; Arman = globe."
        },
        distractors: {
          ru: ["A, B, C, D — заняты другими участниками или исключены условием."],
          mix: ["A, B, C, D — исключены или заняты."],
          en: ["A, B, C, D — eliminated by the clues or taken by others."]
        }
      }
    },
    {
      id: "d26ct-q-20",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "«Поездка в горы состоится, если не пойдёт сильный дождь или не закроют перевал». Поездка в горы НЕ состоялась. Если исходное правило верно, что обязательно произошло?",
        mix: "'The mountain trip will go ahead unless there is heavy rain or the mountain pass is closed.' The trip did NOT go ahead. Assuming the statement is true, which conclusion must be true?",
        en: "'The mountain trip will go ahead unless there is heavy rain or the mountain pass is closed.' The trip did NOT go ahead. Assuming the statement is true, which conclusion must be true?"
      },
      options: {
        ru: [
          "A) Пошёл сильный дождь и одновременно закрыли перевал.",
          "B) Пошёл сильный дождь, так как это более вероятная причина отмены.",
          "C) Закрыли перевал, потому что дождь не мог остановить поездку.",
          "D) Случилось хотя бы одно из двух: сильный дождь или закрытие перевала.",
          "E) Ни одно из этих двух событий не произошло."
        ],
        mix: [
          "A) Both happened: heavy rain and a closed pass.",
          "B) There was heavy rain, as the more likely reason.",
          "C) The pass was closed.",
          "D) At least one happened: heavy rain OR pass closed.",
          "E) Neither of these happened."
        ],
        en: [
          "A) There was heavy rain and the mountain pass was also closed.",
          "B) There was heavy rain, as this is the more likely reason.",
          "C) The mountain pass was closed, because rain would not stop the trip.",
          "D) At least one of the two happened: heavy rain or a closed mountain pass.",
          "E) Neither heavy rain nor a closed pass occurred."
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — логика «unless (A or B)»: если поездка не состоялась, значит выполнилось «A или B», то есть хотя бы одно из двух событий (№21 пробника).",
          mix: "D — 'unless A or B' при отмене означает 'at least one of A or B' (№21 пробника).",
          en: "D — 'unless A or B' when the trip fails means at least one of A or B occurred (#21 pattern)."
        },
        distractors: {
          ru: ["A — требует оба события сразу («И» вместо «ИЛИ»); B, C — догадки."],
          mix: ["A — путает OR с AND; B, C — спекуляции."],
          en: ["A — confuses OR with AND; B, C — unsupported guesses."]
        }
      }
    }
  );
})();
