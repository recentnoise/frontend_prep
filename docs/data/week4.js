/* ============================================================
   data/week4-v2.js — Неделя 4: Open Question (тай-брейкер 20 б.),
   TSA-микс, Комбинаторика и Оптимизация
   Полная 3-язычная версия (ru / mix / en) с подробными примерами.
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= LESSONS (WEEK 4) =================
  D.lessons.push(
    {
      id: "w4-ct-1",
      subject: "CT",
      topic: "Open Question",
      title: {
        ru: "Неделя 4: Open Question — матрица 20 баллов за 12 минут",
        mix: "Неделя 4: Open Question (тай-брейкер на 20 баллов)",
        en: "Week 4: Open Question — Scoring 20/20 in 12 Minutes"
      },
      readTime: "7 мин",
      summary: {
        ru: "По официальному регламенту Cardiff вопрос №34 — это тай-брейкер при равенстве баллов. Учимся набирать 18–20/20 по жёсткой 6-шаговой матрице.",
        mix: "По регламенту Cardiff вопрос №34 — тай-брейкер. Разбираем официальную 6-шаговую матрицу и готовый шаблон на 4 абзаца.",
        en: "Under Cardiff's official policy, Question 34 acts as a 20-mark tie-breaker. Master the 6-step rubric and 4-paragraph template."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. За что именно ставят 20 баллов (официальная рубрика)",
            mix: "1. Официальная 6-шаговая рубрика (20 баллов)",
            en: "1. Official 6-Step Marking Rubric (20 Marks)"
          },
          content: {
            ru: "<p>Красивый литературный английский и длина текста <strong>не оцениваются</strong>. Проверяющие ставят баллы строго по 6 пунктам:</p>" +
                "<ol>" +
                "<li><strong>Чёткий выбор (2 балла):</strong> выбрать ОДИН вариант в первом же предложении.</li>" +
                "<li><strong>Первая цифра из таблицы (4 балла):</strong> точно процитировать число и объяснить, как оно поддерживает ваш выбор.</li>" +
                "<li><strong>Вторая цифра + критика (4 балла):</strong> взять вторую цифру и <strong>критически оценить её</strong> (например, опрос отражает только <em>намерения</em>, а не реальные действия; или эффект работает лишь на 40% охвата → перемножаем охват на эффективность!).</li>" +
                "<li><strong>Аргумент ПРОТИВ вашего выбора (4 балла):</strong> честно назвать реальный минус <strong>именно выбранного вами</strong> варианта.</li>" +
                "<li><strong>Контраргумент (3 балла):</strong> объяснить с опорой на таблицу, почему при этом минусе ваш выбор всё равно выгоднее.</li>" +
                "<li><strong>Итоговый баланс (3 балла):</strong> взвешенный финал без арифметических ошибок.</li>" +
                "</ol>",
            mix: "<p>Красивый английский <strong>не оценивается</strong>. Баллы дают строго за 6 шагов:</p>" +
                "<ol>" +
                "<li><strong>Clear recommendation (2 б.):</strong> чётко выбрать ОДИН вариант в 1-м предложении.</li>" +
                "<li><strong>First piece of data (4 б.):</strong> точная цифра из таблицы + объяснение.</li>" +
                "<li><strong>Second piece of data + критика (4 б.):</strong> перемножь <em>охват × эффект</em> или отметь, что опрос ≠ реальное поведение.</li>" +
                "<li><strong>Argument against YOUR choice (4 б.):</strong> реальный минус <strong>именно твоего</strong> выбора.</li>" +
                "<li><strong>Counter-argument (3 б.):</strong> почему твой выбор всё равно выигрывает.</li>" +
                "<li><strong>Judgement & balance (3 б.):</strong> взвешенный вывод без ошибок в расчётах.</li>" +
                "</ol>",
            en: "<p>Fluency and essay length are <strong>not</strong> graded. Marks are awarded strictly for six analytical steps:</p>" +
                "<ol>" +
                "<li><strong>Clear recommendation (2 marks):</strong> state ONE choice immediately in sentence 1.</li>" +
                "<li><strong>First piece of data (4 marks):</strong> cite an exact figure and explain how it supports your choice.</li>" +
                "<li><strong>Second piece of data + critical analysis (4 marks):</strong> test another number critically (e.g., survey intentions vs actual behaviour, or multiplying coverage × effectiveness).</li>" +
                "<li><strong>Weakness of YOUR choice (4 marks):</strong> identify a genuine drawback of the option you picked.</li>" +
                "<li><strong>Counter-argument (3 marks):</strong> explain why your option still wins despite that drawback.</li>" +
                "<li><strong>Balanced judgement (3 marks):</strong> concise conclusion free of arithmetic errors.</li>" +
                "</ol>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "2. Три ошибки, сжигающие баллы",
            mix: "2. Три главные ошибки",
            en: "2. Three Score-Killing Mistakes"
          },
          content: {
            ru: "<ul>" +
                "<li>Тратить 20+ минут и не успеть доделать 33 тестовых вопроса (а именно тесты дают основной балл!).</li>" +
                "<li>Критиковать <em>чужой</em> вариант вместо того, чтобы честно назвать минус <em>своего</em> выбора (теряются сразу 4 балла!).</li>" +
                "<li>Забыть перемножить <strong>охват × эффективность</strong>: например, экономия 25% у 40% жителей даёт лишь $25\\% \\times 40\\% = 10\\%$ общей экономии!</li>" +
                "</ul>",
            mix: "<ul>" +
                "<li>Тратить 20+ минут на эссе и бросать 33 тестовых вопроса.</li>" +
                "<li>Критиковать чужой вариант вместо минуса СВОЕГО выбора (−4 балла).</li>" +
                "<li>Забывать перемножить <strong>охват × эффект</strong> ($25\\% \\times 40\\% = 10\\%$).</li>" +
                "</ul>",
            en: "<ul>" +
                "<li>Spending 20+ minutes on Q34 and leaving multiple-choice questions unfinished.</li>" +
                "<li>Attacking the rejected option instead of stating a genuine weakness of YOUR chosen option (−4 marks).</li>" +
                "<li>Forgetting to multiply <strong>coverage × effect</strong> (e.g., 25% savings across 40% of households = 10% total savings).</li>" +
                "</ul>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Готовый шаблон на 4 абзаца (12–15 минут)",
            mix: "3. Готовый шаблон на 4 абзаца (12–15 минут)",
            en: "3. Ready 4-Paragraph Template (12–15 Minutes)"
          },
          content: {
            ru: "<p><strong>Абзац 1 (Выбор):</strong> <em>I recommend Option [A/B], because for the same budget it delivers greater reliable impact.</em></p>" +
                "<p><strong>Абзац 2 (Цифры + критика):</strong> <em>First, [Option] achieves [цифра 1]... Second, [другая цифра] must be viewed critically because surveys measure intentions rather than behaviour / multiplying [охват] by [эффект] gives only [реальный %].</em></p>" +
                "<p><strong>Абзац 3 (Минус моего выбора + ответ):</strong> <em>However, a clear weakness of my chosen option is [реальный минус]. Even so, [почему это приемлемо по сравнению с риском другого варианта].</em></p>" +
                "<p><strong>Абзац 4 (Итог):</strong> <em>Overall, despite [краткий минус], Option [A/B] is the stronger and more reliable choice.</em></p>",
            mix: "<p><strong>Тайминг:</strong> 45–48 минут на 33 теста + 12–15 минут на Open Question.</p>" +
                "<p><strong>Каркас:</strong> 1) <em>I recommend Option...</em> 2) <em>First, [data 1]... Second, [data 2 + critical check / coverage × effect]...</em> 3) <em>However, a weakness of my choice is... Even so...</em> 4) <em>Overall...</em></p>",
            en: "<p><strong>Timing:</strong> 45–48 mins for the 33 MCQs + 12–15 mins for Question 34.</p>" +
                "<p><strong>Structure:</strong> 1) <em>I recommend Option [A/B]...</em> 2) <em>First, [data 1]... Second, [data 2 + critical check / coverage × effect]...</em> 3) <em>However, a weakness of my choice is... Nevertheless...</em> 4) <em>Overall...</em></p>"
          }
        }
      ]
    },
    {
      id: "w4-ct-2",
      subject: "CT",
      topic: "TSA Mixed",
      title: {
        ru: "Неделя 4: Формат TSA — параллельная логика, принципы и таблицы",
        mix: "Неделя 4: Формат TSA — Parallel Reasoning, Principles и таблицы",
        en: "Week 4: TSA Mixed — Parallel Reasoning, Principles and Tables"
      },
      readTime: "9 мин",
      summary: {
        ru: "Сложные задания финальной части теста: поиск аналогичной логической ошибки без привязки к сюжету, оправдание принципа, быстрые таблицы и целочисленные уравнения в деньгах.",
        mix: "Parallel Reasoning через буквы A/B/C, выбор общего принципа, быстрые таблицы цен/скорости и целые уравнения в деньгах.",
        en: "Tackling late-section TSA questions: parallel logical flaws, justifying principles, fast rate/table problems, and integer money equations."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Параллельная логика (Parallel Reasoning)",
            mix: "1. Параллельная логика (Parallel Reasoning)",
            en: "1. Parallel Reasoning"
          },
          content: {
            ru: "<p>В вопросах вида «Какой аргумент имеет самую близкую логическую структуру / ошибку?» <strong>отбрось сюжет</strong> и замени понятия на буквы $A, B, C$.</p>" +
                "<p><strong>Пример:</strong> «Каждый раз, когда город строит трамвай ($A$), растёт выручка кафе ($B$). Выручка кафе выросла ($B$), значит, построили трамвай ($A$)».</p>" +
                "<p>Схема ошибки: $A \\to B$, дано $B \\implies A$. Ищи среди ответов <strong>точно такую же перевёрнутую стрелку</strong> (например, про «Оскар» и продажи билетов), даже если сюжет совсем про другое!</p>",
            mix: "<p>В <em>Parallel Reasoning</em> заменяй слова на буквы $A, B, C$: $A \\to B$, дано $B \\implies A$. Ищи ту же схему, игнорируя тему текста.</p>",
            en: "<p>For <em>Parallel Reasoning</em>, strip away the topic and map the structure to letters: $A \\to B$, observed $B$, therefore $A$. Match the exact logical form, not the subject matter.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "2. Ловушка «похожей темы»",
            mix: "2. Ловушка «похожей темы»",
            en: "2. The Same-Topic Trap"
          },
          content: {
            ru: "<p>Если исходный текст про медицину, авторы теста специально вставляют один неверный вариант ответа тоже про врачей или лекарства. Структура и сюжет — разные вещи! Правильный ответ почти всегда из другой сферы (кино, спорт, транспорт).</p>",
            mix: "<p>Если исходный текст про медицину, неверный дистрактор часто тоже про больницы. Сравнивай скелет логики, а не слова.</p>",
            en: "<p>If the stimulus is about medicine, a trap answer will often also be about hospitals while using the wrong logical structure. Match structure, not keywords.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Таблицы на цену чистого вещества и задачи на время",
            mix: "3. Таблицы на цену чистого вещества и задачи на скорость",
            en: "3. Unit-Cost Tables and Relative-Time Problems"
          },
          content: {
            ru: "<p><strong>Пример (Цена чистого белка):</strong> Батончик A: 100 г, 40% белка, 800 тг → белка $40$ г, цена $800/40 = 20$ тг/г. Батончик B: 100 г, 50% белка, 900 тг → белка $50$ г, цена $900/50 = 18$ тг/г (выгоднее!). Сразу отбрасывай варианты, которые дороже и содержат меньше белка.</p>" +
                "<p><strong>Пример (Кто бежал дольше?):</strong> Иман стартовала на 2 сек позже Майи и финишировала на 3 сек раньше неё. Значит, время Иман меньше времени Майи на $2 + 3 = 5$ секунд (а не $3 - 2 = 1$!). Всегда рисуй прямую времени.</p>" +
                "<p><strong>Полная цепочка «скорость выше ⇒ время меньше»:</strong> скорость Иман выше на $25\\%$, то есть $v_I = 1.25 \\cdot v_M = \\frac{5}{4} v_M$. Дистанция одна, а время обратно пропорционально скорости: $t_I = \\frac{4}{5} t_M$, значит $t_M = \\frac{5}{4} t_I$. Подставь в разницу: $t_M - t_I = \\frac{5}{4} t_I - t_I = \\frac{1}{4} t_I = 5$ ⇒ $t_I = 20$ секунд. Не обрывай на половине «время меньше на 5 секунд» — доведи до уравнения!</p>" +
                "<p><strong>Перевод м/с в минуты:</strong> $t = \\frac{S}{v}$ даёт время в секундах; чтобы получить минуты, дели на $60$. Luiz: $900 / 1.5 = 600$ с $= 10$ мин; Bianca: $1500 / 5 = 300$ с $= 5$ мин. Сравнивай времена только в одинаковых единицах.</p>",
            mix: "<p><strong>Цена за 1 г:</strong> сначала вычисляй массу чистого вещества ($100 \\times 50\\% = 50$ г), потом дели цену на неё. В задачах на старт/финиш рисуй таймлайн: «позже на 2 с и раньше на 3 с» = разница $2 + 3 = 5$ секунд.</p>" +
                "<p><strong>Полная цепочка speed → time:</strong> скорость выше на $25\\%$ = $v_I = 1.25 \\cdot v_M = \\frac{5}{4} v_M$; при одинаковой дистанции время обратно пропорционально скорости: $t_I = \\frac{4}{5} t_M$ и $t_M = \\frac{5}{4} t_I$. Разница в $5$ с даёт $\\frac{1}{4} t_I = 5$ ⇒ $t_I = 20$ с. Не обрывай цепочку на середине!</p>" +
                "<p><strong>Метры и секунды в минуты:</strong> $t = S/v$ — это секунды; дели на $60$, чтобы получить минуты (900 м при 1.5 м/с = 600 с = 10 мин). Сравнивай только одинаковые единицы.</p>",
            en: "<p><strong>Pure-ingredient cost:</strong> compute pure grams first ($100 \\times 50\\% = 50\\text{ g}$), then divide price by pure grams. For staggered race times, 'started 2s later and finished 3s earlier' means $2 + 3 = 5\\text{ s}$ faster.</p>" +
                "<p><strong>The full speed → time chain:</strong> a speed $25\\%$ higher means $v_I = 1.25 \\cdot v_M = \\frac{5}{4} v_M$; over the same distance time is inversely proportional to speed, so $t_I = \\frac{4}{5} t_M$ and $t_M = \\frac{5}{4} t_I$. The $5$-second gap gives $\\frac{1}{4} t_I = 5$ ⇒ $t_I = 20$ s. Never stop at half the chain.</p>" +
                "<p><strong>m/s to minutes:</strong> $t = S/v$ yields seconds; divide by $60$ for minutes (900 m at 1.5 m/s = 600 s = 10 min). Compare times only in the same units.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "4. Целочисленные уравнения в деньгах, бюджет и тарифы",
            mix: "4. Целые уравнения в деньгах, бюджет и тарифы (Integer Equations)",
            en: "4. Integer Money Equations, Budgets and Tariff Plans"
          },
          content: {
            ru: "<p><strong>Правило 1 — целочисленные уравнения в деньгах.</strong> Билеты по $1100$ и $900$ тг, кассир собрал ровно $12\\,400$ тг. Сократи на $100$: $11A + 9S = 124$. Перебирай <strong>меньший множитель</strong> ($S = 1, 2, 3, \\ldots$) и проверяй делимость: $(124 - 9S)$ должно делиться на $11$ нацело и давать целое $A > 0$. Единственное решение: $A = 8$, $S = 4$. В таких задачах ищи <strong>единственный положительный целочисленный корень</strong> — второго обычно просто нет.</p>" +
                "<p><strong>Правило 2 — максимум количества при фиксированном бюджете.</strong> Чай $300$, кофе $500$, шоколад $600$; потрачено ровно $6400$ тг, чая и кофе поровну. Сгруппируй два дешёвых напитка в <strong>пару</strong> (чай + кофе = $800$ тг) и перебирай число пар $k \\ge 1$: остаток $6400 - 800k$ должен делиться на $600$ и быть не меньше $600$. При $k = 5$ остаток $2400$ = $4$ шоколада → всего $5 + 5 + 4 = 14$ напитков — это максимум.</p>" +
                "<p><strong>Правило 3 — сравнение тарифов в четыре варианта.</strong> Не останавливайся на первом похожем ответе! Посчитай <strong>все</strong> варианты и сравни: $40$ поездок по $120$ = $4800$ тг; четыре 7-дневных проездных = $4000$ тг; один 30-дневный = $4200$ тг; три 7-дневных + 5 дней по разовым ($1200$ тг) = $4200$ тг. Дешевле всего четыре 7-дневных ($4000$ тг).</p>",
            mix: "<p><strong>Правило 1 — integer equations в деньгах.</strong> $1100A + 900S = 12400$ → делим на $100$: $11A + 9S = 124$. Перебирай <strong>меньший множитель</strong> и проверяй делимость: $(124 - 9S)$ должно быть положительно и кратно $11$. Единственный корень: $A = 8$, $S = 4$ (аналогично $13A + 7C = 100$ → $A = 5$, $C = 5$).</p>" +
                "<p><strong>Правило 2 — maximum quantity при бюджете.</strong> Сгруппируй дешёвое в пару (чай + кофе = $800$ тг) и перебирай число пар $k$: остаток должен делиться на цену третьего напитка. При $k = 5$ остаток $2400$ = $4$ шоколада → максимум $14$ напитков.</p>" +
                "<p><strong>Правило 3 — tariff comparison.</strong> Считай ВСЕ четыре варианта: $40 \\times 120 = 4800$; четыре 7-дневных = $4000$; 30-дневный = $4200$; микс = $4200$. Дешевле — четыре 7-дневных проездных.</p>",
            en: "<p><strong>Rule 1 — integer money equations.</strong> Tickets at $1100$ and $900$ tenge, total exactly $12400$: divide by $100$ to get $11A + 9S = 124$. Enumerate the <strong>smaller factor</strong> and check divisibility: $(124 - 9S)$ must be a positive multiple of $11$. The unique positive integer root is $A = 8$, $S = 4$ (same move as $13A + 7C = 100$ → $A = 5$, $C = 5$).</p>" +
                "<p><strong>Rule 2 — maximum quantity on a fixed budget.</strong> Group the two cheap items into a pair (tea + coffee = $800$) and try the number of pairs $k$: the remainder must divide evenly by the third price. At $k = 5$ the remainder $2400$ buys $4$ chocolates → the maximum is $14$ drinks.</p>" +
                "<p><strong>Rule 3 — compare all four tariff plans.</strong> Never stop at the first plausible option: $40 \\times 120 = 4800$; four 7-day passes = $4000$; one 30-day pass = $4200$; a mix = $4200$. Four 7-day passes win.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "5. Сетка расписания: «два дня не подряд»",
            mix: "5. Сетка расписания: «два дня не подряд» (Grid Logic)",
            en: "5. Schedule Grids: Two Non-Adjacent Days"
          },
          content: {
            ru: "<p><strong>Шаг 1.</strong> Впиши сначала <strong>точные</strong> условия: История — в пятницу; Физика — во вторник и ещё в один день. Осталось Пн, Ср, Чт.</p>" +
                "<p><strong>Шаг 2.</strong> Наложи ограничение «два дня Math <strong>не подряд</strong>». Если бы Физика забрала Понедельник, Математике достались бы Ср + Чт — а это <strong>соседние</strong> дни, значит так нельзя. Единственный выход: Понедельник забирает Математика (второй день Math — Ср или Чт, Физика — оставшийся).</p>" +
                "<p><strong>Приём для «ОБЯЗАНО / must be true»:</strong> ищи день, который остаётся единственным возможным <strong>при любом допустимом раскладе</strong>. Здесь это Понедельник — математика стоит там при любом варианте, а Ср и Чт возможны лишь выборочно.</p>",
            mix: "<p><strong>Шаг 1.</strong> Впиши точные условия: History = Friday, Physics = Tuesday + one more day. Осталось Пн, Ср, Чт.</p>" +
                "<p><strong>Шаг 2.</strong> Ограничение «два дня Math не подряд»: если Physics заберёт Monday, то Математике достанутся Ср + Чт — соседние дни, нельзя. Значит Monday обязана забрать Математика.</p>" +
                "<p><strong>Приём для «must be true»:</strong> ищи день, единственный возможный при любом допустимом раскладе — здесь это Monday.</p>",
            en: "<p><strong>Step 1.</strong> Fill the fixed conditions first: History = Friday, Physics = Tuesday plus one more day. Monday, Wednesday and Thursday remain.</p>" +
                "<p><strong>Step 2.</strong> Apply 'the two Math days are not adjacent'. If Physics took Monday, Math would be stuck on Wednesday + Thursday — adjacent, impossible. So Monday must be a Math day (the second Math day is Wednesday or Thursday, and Physics takes the other).</p>" +
                "<p><strong>For 'must be true' items:</strong> find the day that stays possible in every valid arrangement — here, Monday.</p>"
          }
        },
        {
          type: "theory",
          title: {
            ru: "6. Индикаторы главного вывода (в т.ч. «Поэтому»)",
            mix: "6. Индикаторы главного вывода (Main Conclusion Indicators)",
            en: "6. Main-Conclusion Indicators (Including 'Therefore')"
          },
          content: {
            ru: "<p>Вопрос «What is the main conclusion?» встречается и в TSA-секции. Главный вывод часто стоит сразу после слова-индикатора или в самом начале текста:</p>" +
                "<ul><li><strong>Русские индикаторы:</strong> <em>поэтому, следовательно, значит, итак, таким образом, выходит, что</em>.</li>" +
                "<li><strong>English indicators:</strong> <code>therefore</code>, <code>so</code>, <code>thus</code>, <code>consequently</code>, <code>it follows that</code>.</li></ul>" +
                "<p><strong>Пример:</strong> «Планшеты облегчают рюкзаки, но экран хуже запоминает длинные тексты, а ремонт гаджетов дорог. <strong>Поэтому</strong> школам следует использовать планшеты только для коротких заданий…» — рекомендация после «Поэтому» и есть главный вывод; всё до него — предпосылки и уступки. Полная схема разбора — в конспекте «Скелет аргумента» (тема Argument Structure).</p>",
            mix: "<p>Main Conclusion в TSA тоже ищется по индикаторам: <code>therefore</code>, <code>so</code>, <code>thus</code>, <code>consequently</code>; по-русски — «поэтому», «следовательно», «значит», «итак».</p>" +
                "<p><strong>Пример:</strong> плюсы и минусы планшетов → «<strong>Поэтому</strong> школам следует использовать планшеты только для коротких заданий» — рекомендация после индикатора и есть главный вывод; остальное — premises и уступки. Полная схема — в конспекте «Скелет аргумента».</p>",
            en: "<p>Main-conclusion questions appear in the TSA section too. The main conclusion often sits right after an indicator word or at the very start: <code>therefore</code>, <code>so</code>, <code>thus</code>, <code>consequently</code>, <code>it follows that</code>.</p>" +
                "<p><strong>Example:</strong> pros and cons of tablets → 'Therefore, schools should use tablets only for short tasks' — the recommendation after the indicator is the main conclusion; everything before it is premises or a concession. The full breakdown lives in the Argument Structure lesson.</p>"
          }
        }
      ]
    },
    {
      id: "w4-math-1",
      subject: "Math",
      topic: "Combinatorics",
      title: {
        ru: "Неделя 4: Комбинаторика и вероятность (5 задач в пробнике!)",
        mix: "Неделя 4: Комбинаторика и вероятность (5 задач из пробника)",
        en: "Week 4: Combinatorics and Probability (5 Exam Templates)"
      },
      readTime: "10 мин",
      summary: {
        ru: "В пробнике Cardiff сразу 5 задач на подсчёт вариантов и вероятность: метод склейки, чётные числа без нуля впереди, комитеты и шахматная доска — теперь с полными выводами каждой формулы (разделы 2–3).",
        mix: "Метод склейки, чётные/нечётные числа без нуля в начале, сочетания «хотя бы 2» и фигуры на шахматной доске — с полными выводами (разделы 2–3).",
        en: "Glue method for adjacent seating, even/odd digits avoiding leading zero, 'at least 2' committees, and chessboard placements — now with every formula derived in full (sections 2–3)."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Пять главных шаблонов экзамена",
            mix: "1. Пять главных шаблонов",
            en: "1. Five Core Exam Templates"
          },
          content: {
            ru: "<ol>" +
                "<li><strong>«Сидят рядом» (Метод склейки):</strong> если 2 человека из $n$ должны сидеть рядом, склей их в 1 блок. Блоков становится $(n-1)$, способов переставить блоки $(n-1)!$, а внутри пары $2!$ перестановок. Итого: $(n-1)! \\cdot 2!$ <em>(вывод — в разделе 2)</em>.</li>" +
                "<li><strong>«Хотя бы 2» (Комитеты):</strong> складывай случаи (2, 3, 4…) или вычитай запрещённые из общего числа $\\binom{n}{k} = \\frac{n(n-1)\\dots(n-k+1)}{k!}$ <em>(оба пути разобраны в разделе 3)</em>.</li>" +
                "<li><strong>Чётные/нечётные числа без повторений:</strong> всегда начинай заполнять с <strong>последней цифры</strong>, а затем проверяй первую (чтобы туда не попал $0$!).</li>" +
                "<li><strong>Две фигуры на доске $8 \\times 8$:</strong><br>• для <strong>ладей</strong>: белая — $64$ клетки, она бьёт строку (8) + столбец (8) − 1 = $15$ клеток, для чёрной остаётся $64 - 15 = 49$ клеток ($64 \\times 49 = 3\\,136$);<br>• для <strong>королей</strong>: дели белые клетки на 4 угловых ($60$ мест), 24 крайних ($58$ мест) и 36 центральных ($55$ мест)! <em>(вывод — в разделе 2)</em></li>" +
                "<li><strong>Турнир на выбывание (нокаут):</strong> в каждом матче выбывает ровно один игрок. Чтобы из $N$ игроков остался один чемпион, должно выбыть $N - 1$ — значит, сыграно ровно $N - 1$ матчей, и раунды считать не нужно. <em>Пример:</em> 64 теннисиста → $64 - 1 = 63$ матча.</li>" +
                "</ol>",
            mix: "<ol>" +
                "<li><strong>Метод склейки:</strong> $(n-1)! \\cdot 2!$ способов <em>(вывод — раздел 2)</em>.</li>" +
                "<li><strong>«Хотя бы k»:</strong> $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ — сумма нужных случаев или $\\text{Всего} - \\text{Запрещённые}$ <em>(раздел 3)</em>.</li>" +
                "<li><strong>Чётные числа:</strong> сначала ставь последнюю цифру, и <strong>отдельно</strong> считай $0$ в конце!</li>" +
                "<li><strong>Шахматы:</strong> ладьи $64 \\times 49 = 3\\,136$; короли $4\\cdot 60 + 24\\cdot 58 + 36\\cdot 55 = 3\\,612$ <em>(вывод — раздел 2)</em>.</li>" +
                "<li><strong>Нокаут-турнир (knockout):</strong> каждый матч выбывает ровно $1$ игрок → чемпион определяется среди $N$ игроков за $N - 1$ матчей. <em>Пример:</em> 64 игрока → $63$ матча.</li>" +
                "</ol>",
            en: "<ol>" +
                "<li><strong>Adjacent seating (Glue method):</strong> $(n-1)! \\cdot 2!$ arrangements (derivation in section 2).</li>" +
                "<li><strong>'At least k' committees:</strong> sum valid cases using $\\binom{n}{k}$ or subtract unwanted cases from total (both routes worked in section 3).</li>" +
                "<li><strong>Even digits without repetition:</strong> fill the units digit first, splitting '$0$ at the end' from '$2, 4, \\dots$ at the end'.</li>" +
                "<li><strong>Chessboard placements:</strong> non-attacking rooks $= 64 \\times 49 = 3,136$; non-attacking kings $= 4(60) + 24(58) + 36(55) = 3,612$ (derivation in section 2).</li>" +
                "<li><strong>Knockout tournaments:</strong> every match eliminates exactly one player, so a champion is decided among $N$ players after exactly $N - 1$ matches — no need to count rounds. <em>Example:</em> 64 tennis players $\\to 64 - 1 = 63$ matches.</li>" +
                "</ol>"
          }
        },
        {
          type: "example",
          title: {
            ru: "2. Выводы, которых не хватало: метод склейки и короли 8×8",
            mix: "2. Выводы: метод склейки и короли 8×8",
            en: "2. Missing Derivations: the Glue Method and Kings on 8×8"
          },
          content: {
            ru: "<p><strong>Откуда $(n-1)! \\cdot 2!$ (метод склейки)?</strong> Пусть $n$ человек садятся в ряд, и двое из них (А и Б) обязаны сидеть рядом.</p>" +
                "<ul>" +
                "<li><strong>Шаг 1 — склейка.</strong> Склеиваем А и Б в один блок. Объектов становится не $n$, а $n - 1$: это $(n - 2)$ отдельных людей плюс $1$ блок. Расставить $n - 1$ объектов в ряд — $(n-1)!$ способов.</li>" +
                "<li><strong>Шаг 2 — содержимое блока.</strong> Внутри блока А и Б могут стоять как А-Б, так и Б-А — это $2! = 2$ способа.</li>" +
                "<li><strong>Шаг 3 — правило произведения.</strong> Два независимых выбора перемножаем: $(n-1)! \\cdot 2!$.</li>" +
                "</ul>" +
                "<p><strong>Пример на 6 человек:</strong> 6 студентов садятся в ряд на 6 мест. Сколькими способами это можно сделать, если Алия и Борис обязаны сидеть рядом?</p>" +
                "<p>Блоков после склейки: $6 - 1 = 5$ → расстановок блоков $5! = 120$; внутри блока — $2! = 2$ варианта. Итого: $5! \\cdot 2! = 120 \\cdot 2 = 240$ благоприятных расстановок из $6! = 720$ всех. <em>Вероятностная версия этой же задачи («Алия и Борис НЕ рядом», ответ $\\frac{2}{3}$) разобрана в практикуме w4x-math-1.</em></p>" +
                "<p><strong>Откуда берутся 60, 58 и 55 (короли на доске $8 \\times 8$)?</strong> Белый король занимает клетку и «бьёт» её плюс соседние по шагу короля. Чёрному королю запрещены клетка белого и все битые клетки. Сколько разрешено — зависит от <strong>зоны</strong>, в которой стоит белый король (всего на доске $64$ клетки):</p>" +
                "<ul>" +
                "<li><strong>4 угловые клетки:</strong> белый король в углу бьёт себя и 3 соседние — под запретом $4$ клетки, разрешено $64 - 4 = 60$. Вклад: $4 \\cdot 60 = 240$.</li>" +
                "<li><strong>24 крайние, не угловые</strong> — по $6$ клеток на каждую из 4 сторон: король бьёт себя и 5 соседей — под запретом $6$, разрешено $58$. Вклад: $24 \\cdot 58 = 1392$.</li>" +
                "<li><strong>36 внутренних клеток</strong> — центральное поле $6 \\times 6$: король бьёт себя и 8 соседей — под запретом $9$, разрешено $55$. Вклад: $36 \\cdot 55 = 1980$.</li>" +
                "</ul>" +
                "<p><strong>Ответ:</strong> $240 + 1392 + 1980 = 3612$ расстановок (короли разного цвета, поэтому пары упорядочены). Проверка зон: $4 + 24 + 36 = 64$ ✓. Зональный разбор для доски $6 \\times 6$ (ответ $1040$) — в практикуме w4x-math-1.</p>",
            mix: "<p><strong>Вывод $(n-1)! \\cdot 2!$:</strong> склеиваем пару в 1 блок → объектов $n - 1$ → $(n-1)!$ расстановок блоков; внутри блок даёт $2!$ перестановок. Правило произведения: $(n-1)! \\cdot 2!$.</p>" +
                "<p><strong>Пример (6 человек):</strong> Алия и Борис должны сидеть рядом: $5! \\cdot 2! = 120 \\cdot 2 = 240$ расстановок из $6! = 720$ всех. Вероятность «рядом» $= \\frac{240}{720} = \\frac{1}{3}$.</p>" +
                "<p><strong>Короли 8×8 — вывод 60/58/55:</strong> чёрному королю запрещены клетка белого и все битые им. Зоны: 4 угловые (бьёт 4 клетки → $64 - 4 = 60$); 24 крайних не угловых (бьёт 6 → $58$); 36 внутренних (бьёт 9 → $55$).</p>" +
                "<p>Итого: $4 \\cdot 60 + 24 \\cdot 58 + 36 \\cdot 55 = 240 + 1392 + 1980 = 3612$. Проверка зон: $4 + 24 + 36 = 64$ ✓. Доска $6 \\times 6$ — в w4x-math-1.</p>",
            en: "<p><strong>Deriving $(n-1)! \\cdot 2!$ (glue method):</strong> $n$ people sit in a row and two of them (A and B) must be adjacent. Glue the pair into one block: instead of $n$ objects we arrange $n - 1$ (the other $n-2$ people plus $1$ block) — that is $(n-1)!$ ways. Inside the block the pair can swap — $2! = 2$ ways. Product rule: $(n-1)! \\cdot 2!$.</p>" +
                "<p><strong>Worked example (6 people):</strong> six students sit in a row; Aliya and Boris must be adjacent. Blocks: $6 - 1 = 5$ → $5! = 120$ block orders, times $2! = 2$ internal swaps: $5! \\cdot 2! = 240$ favourable arrangements out of $6! = 720$. (The probability version — \"not adjacent\", answer $\\frac{2}{3}$ — is worked in workshop w4x-math-1.)</p>" +
                "<p><strong>Deriving 60, 58 and 55 (kings on an $8 \\times 8$ board):</strong> the White king occupies a square and attacks it plus the squares around it; the Black king cannot stand on the White square or on any attacked square. Zones (the board has $64$ squares):</p>" +
                "<ul>" +
                "<li><strong>4 corner squares:</strong> the king attacks $4$ squares → $64 - 4 = 60$ allowed. Contribution: $4 \\cdot 60 = 240$.</li>" +
                "<li><strong>24 edge (non-corner) squares</strong> — $6$ per side: attacks $6$ squares → $58$ allowed. Contribution: $24 \\cdot 58 = 1392$.</li>" +
                "<li><strong>36 interior squares</strong> — the central $6 \\times 6$ field: attacks $9$ → $55$ allowed. Contribution: $36 \\cdot 55 = 1980$.</li>" +
                "</ul>" +
                "<p><strong>Total:</strong> $240 + 1392 + 1980 = 3612$ placements (the kings differ in colour, so the pairs are ordered). Zone check: $4 + 24 + 36 = 64$ ✓. The $6 \\times 6$ version (answer $1040$) is in workshop w4x-math-1.</p>"
          }
        },
        {
          type: "example",
          title: {
            ru: "3. Шары одного и разного цвета; комитет «хотя бы 2» через complement",
            mix: "3. Шары: произведение вместо суммы; комитет «at least 2» через complement",
            en: "3. Ball Colours and the 'At Least 2' Committee via Complement"
          },
          content: {
            ru: "<p><strong>Шары: считайте пары.</strong> В коробке 4 красных и 6 синих шара; вытаскивают 2 шара одновременно. Всего пар из 10 шаров: $\\binom{10}{2} = 45$ — это знаменатель любой вероятности.</p>" +
                "<ul>" +
                "<li><strong>Разный цвет = ПРОИЗВЕДЕНИЕ количеств</strong> (каждый красный можно спарить с каждым синим): $4 \\cdot 6 = 24$ пары. Это НЕ сумма $4 + 6 = 10$!</li>" +
                "<li><strong>Одинаковый цвет = сумма сочетаний внутри одного цвета:</strong> $\\binom{4}{2} + \\binom{6}{2} = 6 + 15 = 21$.</li>" +
                "</ul>" +
                "<p>Контроль полноты: $24 + 21 = 45 = \\binom{10}{2}$ ✓. Тогда $P(\\text{разный цвет}) = \\frac{24}{45} = \\frac{8}{15}$, а $P(\\text{одинаковый}) = \\frac{21}{45} = \\frac{7}{15}$.</p>" +
                "<p><strong>Второй тип (оба шара одного цвета):</strong> 4 красных и 5 синих → $\\frac{\\binom{4}{2} + \\binom{5}{2}}{\\binom{9}{2}} = \\frac{6 + 10}{36} = \\frac{16}{36} = \\frac{4}{9}$.</p>" +
                "<p><strong>Комитет «хотя бы 2» — путь через complement.</strong> Из 5 мальчиков и 4 девочек выбирают комитет из 4 человек; в нём должно быть хотя бы 2 девочки. Оба пути дают один ответ:</p>" +
                "<ul>" +
                "<li><strong>Путь 1 — сумма случаев:</strong> $(2\\text{Д}, 2\\text{М}) = \\binom{4}{2}\\binom{5}{2} = 60$; $(3\\text{Д}, 1\\text{М}) = 20$; $(4\\text{Д}, 0\\text{М}) = 1$. Итого $60 + 20 + 1 = 81$.</li>" +
                "<li><strong>Путь 2 — complement (вычти запрещённое из общего):</strong> всего комитетов $\\binom{9}{4} = 126$; запрещены «меньше 2 девочек»: ни одной девочки $\\binom{5}{4} = 5$ и ровно одна девочка $\\binom{4}{1}\\binom{5}{3} = 4 \\cdot 10 = 40$. Итого $126 - 5 - 40 = 81$ ✓.</li>" +
                "</ul>" +
                "<p><strong>Когда какой путь:</strong> считай «плохие» случаи — если их меньше, чем «хороших» (здесь 2 против 3), complement короче и надёжнее. Нотация одна на всю тему: $C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$.</p>",
            mix: "<p><strong>Шары (4 красных, 6 синих, вынимают 2):</strong> всего пар $\\binom{10}{2} = 45$. Разный цвет = ПРОИЗВЕДЕНИЕ количеств $4 \\cdot 6 = 24$ (не сумма $4+6$!); одинаковый цвет = $\\binom{4}{2} + \\binom{6}{2} = 21$. Контроль: $24 + 21 = 45$ ✓ → $P(\\text{разный}) = \\frac{24}{45} = \\frac{8}{15}$.</p>" +
                "<p><strong>Комитет из 4 из 5М + 4Д, «хотя бы 2 девочки» — два пути:</strong> 1) случаи: $\\binom{4}{2}\\binom{5}{2} + \\binom{4}{3}\\binom{5}{1} + \\binom{4}{4} = 60 + 20 + 1 = 81$. 2) Complement: $\\binom{9}{4} - \\binom{5}{4} - \\binom{4}{1}\\binom{5}{3} = 126 - 5 - 40 = 81$ ✓.</p>" +
                "<p>Правило: если «плохих» случаев меньше, чем «хороших», считай через complement (Всего − Запрещённые). Нотация одна: $C(n,r) = \\binom{n}{r}$.</p>",
            en: "<p><strong>Balls (4 red, 6 blue, draw 2):</strong> count PAIRS — total $\\binom{10}{2} = 45$. Different colours = PRODUCT of the counts: $4 \\cdot 6 = 24$ (not the sum $4 + 6$!); same colour = $\\binom{4}{2} + \\binom{6}{2} = 21$. Check: $24 + 21 = 45$, so $P(\\text{different}) = \\frac{24}{45} = \\frac{8}{15}$.</p>" +
                "<p><strong>Committee of 4 from 5 boys and 4 girls, AT LEAST 2 girls — two routes:</strong> 1) case sum: $\\binom{4}{2}\\binom{5}{2} + \\binom{4}{3}\\binom{5}{1} + \\binom{4}{4} = 60 + 20 + 1 = 81$. 2) complement: $\\binom{9}{4} - \\binom{5}{4} - \\binom{4}{1}\\binom{5}{3} = 126 - 5 - 40 = 81$.</p>" +
                "<p>Rule of thumb: when the 'bad' cases are fewer than the 'good' ones, use the complement (Total − Forbidden). One notation throughout: $C(n,r) = \\binom{n}{r}$.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "4. Подробный разбор задачи с нулём (3-значные чётные из $\\{0,1,2,3,4,5\\}$)",
            mix: "4. Разбор ловушки с нулём в начале числа",
            en: "4. Worked Example: Leading-Zero Trap"
          },
          content: {
            ru: "<p>Сколько трёхзначных чётных чисел без повторения цифр можно составить из $\\{0, 1, 2, 3, 4, 5\\}$?</p>" +
                "<ul>" +
                "<li><strong>Случай 1 (на конце 0):</strong> последняя цифра зафиксирована (1 вариант). На 1-е место можно любую из 5 оставшихся, на 2-е — любую из 4. Итого: $5 \\times 4 \\times 1 = 20$.</li>" +
                "<li><strong>Случай 2 (на конце 2 или 4):</strong> на конце 2 варианта. На 1-е место <strong>нельзя 0</strong> и нельзя последнюю цифру → остаётся 4 варианта. На 2-е место возвращается 0 → снова 4 варианта! Итого: $4 \\times 4 \\times 2 = 32$.</li>" +
                "<li><strong>Ответ:</strong> $20 + 32 = 52$ числа.</li>" +
                "</ul>",
            mix: "<p>3-значные чётные из $\\{0,1,2,3,4,5\\}$ без повторений:</p>" +
                "<p>1) На конце $0$: $5 \\times 4 \\times 1 = 20$. 2) На конце $2$ или $4$: $4 \\times 4 \\times 2 = 32$. Всего $20 + 32 = 52$.</p>",
            en: "<p>3-digit even numbers from $\\{0,1,2,3,4,5\\}$ without repetition:</p>" +
                "<p>Case 1 (ends in $0$): $5 \\times 4 \\times 1 = 20$. Case 2 (ends in $2$ or $4$): $4 \\times 4 \\times 2 = 32$ (avoiding $0$ first). Total $= 52$.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "5. Частые ошибки",
            mix: "5. Частые ошибки",
            en: "5. Common Traps"
          },
          content: {
            ru: "<ul>" +
                "<li>Забыть умножить на $2!$ в задаче «сидят рядом» (Амина и Тимур могут сидеть как АТ, так и ТА).</li>" +
                "<li>Считать $3 \\times 5 \\times 4 = 60$ для чётных чисел с нулём в наборе (туда попадают несуществующие числа вроде «024»).</li>" +
                "</ul>",
            mix: "<ul>" +
                "<li>Забыть $2!$ внутри склеенной пары.</li>" +
                "<li>Забыть запрет на 0 в первой цифре числа.</li>" +
                "</ul>",
            en: "<ul>" +
                "<li>Forgetting the internal $2!$ factor when two people sit together.</li>" +
                "<li>Allowing $0$ in the leading digit position.</li>" +
                "</ul>"
          }
        }
      ]
    },
    {
      id: "w4-math-2",
      subject: "Math",
      topic: "Optimization & Logic Math",
      title: {
        ru: "Неделя 4: Максимум прибыли (парабола), турниры и статистика",
        mix: "Неделя 4: Парабола прибыли, турниры и статистика (№27–30 пробника)",
        en: "Week 4: Profit Maximisation, Tournaments and Statistics Puzzles"
      },
      readTime: "10 мин",
      summary: {
        ru: "Самые дорогие задачи из конца математического теста: вершина параболы за 15 секунд без производной, круговые турниры и поиск чисел по моде/медиане. Плюс восемь мини-выводов редких приёмов: телескоп, гармоническое среднее, возрастная сумма, остатки и НОК, двое выбывших, AM-GM, максимум наименьшего и загон у стены.",
        mix: "Середина между корнями параболы, круговые турниры и задачи на Mean + Median + Unique Mode. Плюс мини-выводы восьми редких приёмов.",
        en: "Midpoint-of-roots profit optimisation, round-robin tournaments, and Mean/Median/Mode integer puzzles. Plus eight mini-derivations of rarer techniques: telescoping, harmonic mean, age sums, LCM remainders, two drop-outs, AM-GM, the largest possible minimum, and the wall enclosure."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Три шаблона конца варианта",
            mix: "1. Три шаблона конца варианта",
            en: "1. Three End-of-Paper Templates"
          },
          content: {
            ru: "<ol>" +
                "<li><strong>Максимум прибыли (Отель / Кинотеатр):</strong> пусть $x$ — число повышений цены. Тогда:<br>$$\\Pi(x) = (\\text{прибыль с 1 места}) \\times (\\text{число мест})$$<br><strong>Не раскрывай скобки!</strong> Найди корни $x_1$ и $x_2$, где каждая скобка равна 0. Максимум параболы всегда ровно посередине:<br>$$x_{\\max} = \\frac{x_1 + x_2}{2}$$</li>" +
                "<li><strong>Круговой турнир:</strong> $m$ игроков играют каждый с каждым по 1 разу — всего $\\frac{m(m-1)}{2}$ партий. Если кто-то выбыл, отдели его партии от полного турнира оставшихся игроков.</li>" +
                "<li><strong>Среднее + Медиана + Уникальная мода:</strong> расставь числа по возрастанию $a \\le b \\le M \\le d \\le e$, зафиксируй медиану $M$ и поставь минимум два одинаковых числа для уникальной моды.</li>" +
                "</ol>",
            mix: "<ol>" +
                "<li><strong>Парабола прибыли:</strong> не раскрывай скобки! Найди корни $x_1, x_2$ и бери $x_{\\max} = \\frac{x_1 + x_2}{2}$.</li>" +
                "<li><strong>Турнир:</strong> $m$ игроков → $\\frac{m(m-1)}{2}$ партий.</li>" +
                "<li><strong>Mean + Median + Unique Mode:</strong> упорядочи $a \\le b \\le M \\le d \\le e$ и учти уникальность моды.</li>" +
                "</ol>",
            en: "<ol>" +
                "<li><strong>Profit parabola:</strong> never expand the product! Find roots $x_1, x_2$ and take $x_{\\max} = \\frac{x_1 + x_2}{2}$.</li>" +
                "<li><strong>Round-robin:</strong> $m$ players play $\\frac{m(m-1)}{2}$ games in total.</li>" +
                "<li><strong>Mean + Median + Unique Mode:</strong> order $a \\le b \\le M \\le d \\le e$ and enforce mode uniqueness.</li>" +
                "</ol>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Два подробно разобранных примера",
            mix: "2. Два подробно разобранных примера",
            en: "2. Two Worked Examples"
          },
          content: {
            ru: "<p><strong>Пример 1 (Отель с расходом на уборку):</strong> 50 номеров, цена 18 000 тг, расход 2 000 тг за занятый номер. За каждую +1 000 тг к цене уходят 2 клиента.</p>" +
                "<p>Прибыль с номера: $(18000 + 1000x) - 2000 = 16000 + 1000x = 1000(16 + x)$. Число номеров: $50 - 2x = 2(25 - x)$. Корни: $x_1 = -16$ и $x_2 = 25$. Середина: $x_{\\max} = \\frac{-16 + 25}{2} = 4.5$. Цена: $18000 + 4.5 \\cdot 1000 = 22\\,500$ тг.</p>" +
                "<p><strong>Пример 2 (Турнир с выбывшим игроком):</strong> Один игрок выбыл после 2 партий, всего сыграно 47 партий. Оставшиеся $(n-1)$ сыграли $\\frac{(n-1)(n-2)}{2} = 47 - 2 = 45$ партий $\\implies (n-1)(n-2) = 90 = 10 \\cdot 9 \\implies n - 1 = 10 \\implies n = 11$.</p>",
            mix: "<p><strong>Пример 1 (Отель):</strong> $(16 + x)(25 - x) \\implies x_{\\max} = \\frac{-16 + 25}{2} = 4.5 \\implies 22\\,500$ тг.</p>" +
                "<p><strong>Пример 2 (Турнир):</strong> $\\frac{(n-1)(n-2)}{2} + 2 = 47 \\implies (n-1)(n-2) = 90 \\implies n - 1 = 10 \\implies n = 11$.</p>",
            en: "<p><strong>Example 1 (Hotel with a cleaning cost):</strong> 50 rooms; at 18,000 tenge per night all are occupied; every +1,000 tenge in price loses 2 clients; servicing an occupied room costs 2,000 tenge.</p>" +
                "<p>Profit per room: $(18000 + 1000x) - 2000 = 16000 + 1000x = 1000(16 + x)$. Rooms occupied: $50 - 2x = 2(25 - x)$. Roots: $x_1 = -16$ and $x_2 = 25$. Midpoint: $x_{\\max} = \\frac{-16 + 25}{2} = 4.5$. Price: $18000 + 4.5 \\cdot 1000 = 22,500$ tenge.</p>" +
                "<p><strong>Example 2 (Tournament):</strong> $\\frac{(n-1)(n-2)}{2} + 2 = 47 \\implies (n-1)(n-2) = 90 \\implies n - 1 = 10 \\implies n = 11$.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Мини-выводы: восемь приёмов конца варианта",
            mix: "3. Мини-выводы восьми приёмов (к трём шаблонам выше)",
            en: "3. Mini-Derivations: Eight End-of-Paper Techniques"
          },
          content: {
            ru: "<p><strong>Мини-вывод 1 — телескопическая разность:</strong> для $T_n = \\frac{1}{n(n+2)}$ найдите $T_n - T_{n+1}$. Общий знаменатель — все четыре множителя подряд: $T_n - T_{n+1} = \\frac{1}{n(n+2)} - \\frac{1}{(n+1)(n+3)} = \\frac{(n+1)(n+3) - n(n+2)}{n(n+1)(n+2)(n+3)}$. Числитель: $(n^2+4n+3) - (n^2+2n) = 2n+3$. Ответ: $\\frac{2n+3}{n(n+1)(n+2)(n+3)}$.</p>" +
                "<p><strong>Мини-вывод 2 — гармоническое среднее:</strong> половину пути ехали $60$ км/ч, половину — $40$ км/ч. Средняя скорость НЕ среднее арифметическое ($50$), а весь путь, делённый на всё время: $v_{\\text{ср}} = \\frac{2s}{\\frac{s}{60} + \\frac{s}{40}} = \\frac{2 \\cdot 60 \\cdot 40}{60 + 40} = \\frac{4800}{100} = 48$ км/ч. При равных отрезках пути работает формула $\\frac{2v_1v_2}{v_1+v_2}$.</p>" +
                "<p><strong>Мини-вывод 3 — сумма возрастов:</strong> четыре года назад сумма возрастов троих братьев была $24$. Сейчас она выросла на $3 \\cdot 4 = 12$: это $24 + 12 = 36$ (каждый брат повзрослел на $4$). Дальше сумма растёт на $3$ за каждый год (по одному на каждого брата): до $60$ не хватает $60 - 36 = 24$, значит $(60 - 36)/3 = 8$ лет.</p>" +
                "<p><strong>Мини-вывод 4 — остатки и НОК:</strong> $N$ при делении на $6$ даёт остаток $5$, а при делении на $4$ — остаток $3$. В обоих случаях «не хватает один»: $N + 1$ делится и на $6$, и на $4$, значит $N+1$ кратно $\\text{НОК}(6, 4) = 12$. Отсюда $N = 12k - 1 = 12(k-1) + 11$ — остаток от деления на $12$ равен $11$.</p>" +
                "<p><strong>Мини-вывод 5 — двое выбывших:</strong> стартовало $n$ игроков, двое выбыли, сыграв по $3$ партии и НЕ сыграв друг с другом. Оставшиеся $(n-2)$ доиграли круговой турнир: $\\frac{(n-2)(n-3)}{2}$ партий, плюс $3 + 3 = 6$ партий выбывших. Если всего $61$: $\\frac{(n-2)(n-3)}{2} = 55 \\Rightarrow (n-2)(n-3) = 110 = 11 \\cdot 10 \\Rightarrow n - 2 = 11 \\Rightarrow n = 13$. (Один выбывший — та же схема: $\\frac{(n-1)(n-2)}{2} + g$.)</p>" +
                "<p><strong>Мини-вывод 6 — AM-GM, максимум произведения:</strong> при фиксированной сумме $a + b = S$ произведение максимально, когда $a = b$. Вывод: $ab = \\left(\\frac{a+b}{2}\\right)^2 - \\left(\\frac{a-b}{2}\\right)^2 = \\frac{S^2}{4} - \\left(\\frac{a-b}{2}\\right)^2$ — вычитаемое минимально (равно нулю) ровно при $a = b$. Пример: $a + b = 18 \\Rightarrow \\max(ab) = 9 \\cdot 9 = 81$.</p>" +
                "<p><strong>Мини-вывод 7 — наибольшее значение наименьшего:</strong> пять натуральных чисел: среднее $8$, медиана $9$, единственная мода $10$; найдите НАИБОЛЬШЕЕ возможное наименьшее число. Сумма $= 5 \\cdot 8 = 40$; медиана $c = 9$; уникальная мода $10$ встречается минимум дважды $\\Rightarrow d = e = 10$; остаётся $a + b = 40 - 9 - 20 = 11$. Два ограничения: $a < b$ (иначе $a$ продублируется и мода перестанет быть единственной) и $b \\ne 9$ (иначе $9$ тоже задвоится). Из $a < b = 11 - a$ получаем $2a < 11$, то есть $a \\le 5$; при $a = 5$ имеем $b = 6$ — все условия выполнены (числа $5, 6, 9, 10, 10$). Ответ: $5$.</p>" +
                "<p><strong>Мини-вывод 8 — загон у стены:</strong> $40$ м сетки, одна сторона загона примыкает к стене — сеткой огораживаются только ТРИ стороны. Пусть каждая из двух боковых сторон равна $x$; тогда третья сторона (параллельная стене) равна $40 - 2x$, а площадь $S(x) = x(40 - 2x)$. Нули параболы: $x = 0$ и $x = 20$; вершина посередине: $x = 10$. Максимальная площадь: $S = 10 \\cdot (40 - 20) = 200$ м². Ключевое отличие от четырёхстороннего периметра: одна сторона не огораживается, поэтому вычитается $2x$, а не $x$.</p>",
            mix: "<p><strong>1. Телескоп:</strong> $T_n - T_{n+1} = \\frac{1}{n(n+2)} - \\frac{1}{(n+1)(n+3)} = \\frac{(n+1)(n+3) - n(n+2)}{n(n+1)(n+2)(n+3)} = \\frac{2n+3}{n(n+1)(n+2)(n+3)}$.</p>" +
                "<p><strong>2. Гармоническое среднее:</strong> равные отрезки пути — $v_{\\text{ср}} = \\frac{2v_1v_2}{v_1+v_2} = \\frac{2 \\cdot 60 \\cdot 40}{100} = 48$ км/ч (не $50$!).</p>" +
                "<p><strong>3. Возрасты:</strong> сумма за 4 года выросла на $3 \\cdot 4 = 12$: сейчас $36$. До $60$: $(60-36)/3 = 8$ лет (каждый год сумма растёт на $3$).</p>" +
                "<p><strong>4. Остатки/НОК:</strong> «остаток $5$ при делении на $6$» и «остаток $3$ при делении на $4$» — это «$N+1$ делится нацело» на оба: $N+1$ кратно $\\text{НОК}(6, 4) = 12$ $\\Rightarrow$ остаток $11$.</p>" +
                "<p><strong>5. Двое выбывших:</strong> $\\frac{(n-2)(n-3)}{2} + 6 = 61 \\Rightarrow (n-2)(n-3) = 110 = 11 \\cdot 10 \\Rightarrow n = 13$.</p>" +
                "<p><strong>6. AM-GM:</strong> $ab = \\frac{S^2}{4} - \\left(\\frac{a-b}{2}\\right)^2$ — максимум при $a = b$: $a+b = 18 \\Rightarrow 9 \\cdot 9 = 81$.</p>" +
                "<p><strong>7. Максимум наименьшего:</strong> $a + b = 11$, $a < b$ (иначе мода не единственная) $\\Rightarrow 2a < 11 \\Rightarrow \\max(a) = 5$ (при $b = 6$).</p>" +
                "<p><strong>8. Загон у стены:</strong> огораживаются три стороны: $S(x) = x(40 - 2x)$, вершина $x = 10$, $S_{\\max} = 200$ м².</p>",
            en: "<p><strong>Mini-derivation 1 — telescoping difference:</strong> for $T_n = \\frac{1}{n(n+2)}$, the common denominator is all four factors in a row: $T_n - T_{n+1} = \\frac{(n+1)(n+3) - n(n+2)}{n(n+1)(n+2)(n+3)} = \\frac{(n^2+4n+3) - (n^2+2n)}{n(n+1)(n+2)(n+3)} = \\frac{2n+3}{n(n+1)(n+2)(n+3)}$.</p>" +
                "<p><strong>Mini-derivation 2 — harmonic mean:</strong> half the distance at $60$ km/h and half at $40$ km/h. The average speed is total distance over total time: $v = \\frac{2s}{\\frac{s}{60} + \\frac{s}{40}} = \\frac{2 \\cdot 60 \\cdot 40}{60 + 40} = 48$ km/h — for equal legs the formula is $\\frac{2v_1v_2}{v_1+v_2}$, never the arithmetic mean ($50$).</p>" +
                "<p><strong>Mini-derivation 3 — age sums:</strong> four years ago the three brothers' ages summed to $24$; today the sum grew by $3 \\cdot 4 = 12$, so it is $36$. Each further year adds $3$ to the sum (one per brother), so reaching $60$ takes $(60 - 36)/3 = 8$ years.</p>" +
                "<p><strong>Mini-derivation 4 — remainders and LCM:</strong> $N$ leaves remainder $5$ modulo $6$ and remainder $3$ modulo $4$ — in both cases «one short». So $N + 1$ is divisible by both $6$ and $4$, hence by $\\text{lcm}(6, 4) = 12$: $N = 12k - 1 = 12(k-1) + 11$, and the remainder modulo $12$ is $11$.</p>" +
                "<p><strong>Mini-derivation 5 — two eliminated players:</strong> $n$ players started; two withdrew after $3$ games each without playing each other. The remaining $(n-2)$ completed a full round-robin: $\\frac{(n-2)(n-3)}{2}$ games, plus $3 + 3 = 6$ games by the withdrawers. With $61$ in total: $\\frac{(n-2)(n-3)}{2} = 55 \\Rightarrow (n-2)(n-3) = 110 = 11 \\cdot 10 \\Rightarrow n = 13$.</p>" +
                "<p><strong>Mini-derivation 6 — AM-GM (max product):</strong> with a fixed sum $a + b = S$, the product is maximal when $a = b$, because $ab = \\left(\\frac{a+b}{2}\\right)^2 - \\left(\\frac{a-b}{2}\\right)^2 = \\frac{S^2}{4} - \\left(\\frac{a-b}{2}\\right)^2$ and the subtracted term is minimal ($0$) exactly at $a = b$. Example: $a + b = 18 \\Rightarrow \\max(ab) = 9 \\cdot 9 = 81$.</p>" +
                "<p><strong>Mini-derivation 7 — the largest possible minimum:</strong> five positive integers with mean $8$, median $9$ and unique mode $10$; find the LARGEST possible smallest. Sum $= 5 \\times 8 = 40$; median $c = 9$; the unique mode $10$ appears at least twice, so $d = e = 10$ and $a + b = 40 - 9 - 20 = 11$. Two constraints: $a < b$ (otherwise $a$ would tie with $10$ and the mode would stop being unique) and $b \\ne 9$ (otherwise $9$ would repeat too). From $a < b = 11 - a$ we get $2a < 11$, so $a \\le 5$; at $a = 5$ we have $b = 6$ and all conditions hold ($5, 6, 9, 10, 10$). Answer: $5$.</p>" +
                "<p><strong>Mini-derivation 8 — pen against a wall:</strong> $40$ m of fencing with one side against a wall — only THREE sides get fenced. Let each of the two side lengths be $x$; the side parallel to the wall is then $40 - 2x$ and the area is $S(x) = x(40 - 2x)$. The zeros are $x = 0$ and $x = 20$; the vertex sits in the middle at $x = 10$, giving the maximum area $S = 10 \\cdot (40 - 20) = 200$ m². The key difference from a four-sided perimeter: one side is not fenced, so $2x$ (not $x$) is subtracted.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "4. Две главные ловушки",
            mix: "4. Две главные ловушки",
            en: "4. Two Main Traps"
          },
          content: {
            ru: "<ul>" +
                "<li>Забыть вычесть себестоимость (обслуживание номера/билета) из цены <strong>до</strong> поиска корней параболы!</li>" +
                "<li>В турнире ответить $(n-1) = 10$ (число оставшихся), когда вопрос спрашивает, сколько игроков <strong>стартовало</strong> ($n = 11$).</li>" +
                "</ul>",
            mix: "<ul>" +
                "<li>Забыть вычесть расход с каждого места перед составлением $\\Pi(x)$.</li>" +
                "<li>В турнире перепутать $(n-1)$ оставшихся с $n$ стартовавшими.</li>" +
                "</ul>",
            en: "<ul>" +
                "<li>Forgetting to subtract per-unit cost before forming $\\Pi(x)$.</li>" +
                "<li>Answering $(n-1)$ remaining players instead of $n$ starting players.</li>" +
                "</ul>"
          }
        }
      ]
    }
  );

  // ================= QUESTIONS (WEEK 4 — 17 вопросов: 6 CT + 11 Math; дубль «короли 8×8» = w5m-q-18 удалён) =================
  D.questions.push(
    // --- CT: TSA Mixed (6) ---
    {
      id: "w4-q-ct-1",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "«Каждый раз, когда город строит новую трамвайную линию, доходы местных кафе растут. В этом году доходы кафе резко выросли — значит, город построил новую трамвайную линию». Какой аргумент содержит такую же логическую ошибку?",
        en: "Whenever the city builds a new tram line, local café revenues increase. Café revenues have risen sharply this year, so the city must have built a new tram line. Which argument has the closest logical flaw to the one above?"
      },
      options: {
        ru: [
          "A) Все студенты, которые учатся допоздна, устают. Сара учится допоздна, значит, она устанет.",
          "B) Каждый раз, когда фильм получает «Оскар», продажи билетов растут. Продажи билетов этого фильма резко выросли — значит, он получил «Оскар».",
          "C) Большинство любителей эспрессо любят тёмный шоколад. Тимур не любит тёмный шоколад, значит, он, вероятно, не любит эспрессо.",
          "D) Если библиотека закрыта, студенты учатся дома. Сегодня библиотека открыта, значит, никто не учится дома."
        ],
        en: [
          "A) All students who study late get tired. Sara is studying late, so she will get tired.",
          "B) Whenever a film wins an Oscar, its ticket sales rise. This film's ticket sales rose dramatically, so it must have won an Oscar.",
          "C) Most people who drink espresso enjoy dark chocolate. Timur dislikes dark chocolate, so he probably dislikes espresso.",
          "D) If the library is closed, students study at home. The library is open today, so no students are studying at home."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — та же ошибка утверждения следствия: $A \\to B$, дано $B \\implies A$. Продажи билетов могли вырасти и без «Оскара» (например, из-за рекламы).",
          en: "B shares the exact flaw (affirming the consequent): $A \\to B$, observed $B$, concluding $A$."
        },
        distractors: {
          ru: ["A — логически верный вывод.", "C — вероятностное рассуждение со словом «большинство».", "D — отрицание условия ($\\neg A \\implies \\neg B$), другая ошибка."],
          en: ["A — valid deduction.", "C — probabilistic ('most').", "D — denying the antecedent, a different flaw."]
        }
      }
    },
    {
      id: "w4-q-ct-2",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Директор школы говорит: «Ученикам нужно разрешить один раз пересдать любой проваленный экзамен, потому что каждый может случайно ошибиться из-за волнения, и один неудачный день не должен ломать будущее ученика». Какой общий принцип лучше всего оправдывает аргумент директора?",
        en: "A school principal says: 'Students should be allowed to retake any failed exam once, because everyone makes occasional mistakes under pressure, and a single bad day should not ruin a student's future.' Which general principle would MOST justify the principal's argument?"
      },
      options: {
        ru: [
          "A) Экзамены нужно полностью отменить, так как они вызывают лишний стресс.",
          "B) Система оценивания должна гарантировать, что разовые сбои не наказывают способных учеников навсегда.",
          "C) Ученики, провалившие экзамен один раз, всегда набирают больше баллов со второй попытки.",
          "D) Учителя должны давать более лёгкие задания на итоговых экзаменах."
        ],
        en: [
          "A) Exams should be abolished completely because they cause unnecessary stress.",
          "B) Assessment systems should ensure that one-off lapses do not permanently penalize capable learners.",
          "C) Students who fail an exam once will always score higher on their second attempt.",
          "D) Teachers should give easier questions on final exams."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — выражает именно тот общий принцип справедливости оценивания, на который опирается директор.",
          en: "B states the exact underlying fairness principle justifying a single retake policy."
        },
        distractors: {
          ru: ["A, D — не относятся к праву на одну пересдачу.", "C — фактическое предсказание, а не принцип."],
          en: ["A, D — unrelated to a single retake.", "C — a factual prediction, not a principle."]
        }
      }
    },
    {
      id: "w4-q-ct-3",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Иман и Майя бежали дистанцию 100 метров. Иман стартовала на 2 секунды позже Майи и финишировала на 3 секунды раньше неё. Обе бежали с постоянной скоростью, причём скорость Иман была на 25% выше скорости Майи. Сколько секунд бежала Иман?",
        en: "Iman and Maya ran a 100-metre race. Iman started 2 seconds after Maya and finished 3 seconds before her. Both ran at constant speeds, and Iman's speed was 25% faster than Maya's. For how many seconds did Iman run?"
      },
      options: ["A) 15", "B) 18", "C) 20", "D) 22", "E) 25"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — время Иман меньше времени Майи на $2 + 3 = 5$ секунд. Скорость Иман в $1.25 = 5/4$ раза больше, значит её время равно $4/5$ от времени Майи: $\\frac{1}{4} t_I = 5 \\implies t_I = 20$ секунд.",
          en: "C — Iman ran for $2 + 3 = 5$ seconds less than Maya. Since her speed ratio is $5/4$, $t_M = \\frac{5}{4} t_I \\implies \\frac{1}{4}t_I = 5 \\implies t_I = 20$ s."
        },
        distractors: {
          ru: ["E — 25 секунд бежала Майя, а вопрос про Иман."],
          en: ["E — 25 s is Maya's time, not Iman's."]
        }
      }
    },
    {
      id: "w4-q-ct-4",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В кафе чай стоит 300 тенге, кофе — 500 тенге, а горячий шоколад — 600 тенге. Алия купила хотя бы по одному напитку каждого вида и потратила ровно 6 400 тенге. Если чая она купила столько же, сколько и кофе, какое МАКСИМАЛЬНОЕ общее число напитков она могла купить?",
        en: "A café sells tea at 300 tenge, coffee at 500 tenge, and hot chocolate at 600 tenge. Aliya bought at least one of each drink and spent exactly 6,400 tenge. If she bought the same number of teas as coffees, what is the MAXIMUM total number of drinks she could have bought?"
      },
      options: ["A) 12", "B) 13", "C) 14", "D) 15", "E) 16"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — пара (чай 300 + кофе 500) стоит 800 тг, то есть в среднем по 400 тг за напиток — дешевле шоколада (600 тг)! Ищем максимум пар $k \\ge 1$, при котором остаток $6400 - 800k$ делится на 600 и $\\ge 600$. При $k = 5$: остаток $2400$ (4 шоколада). Итого $5 + 5 + 4 = 14$ напитков.",
          en: "C — each (tea 300 + coffee 500) pair costs 800 tenge, i.e. 400 per drink on average — cheaper than chocolate (600). Maximise pairs $k \\ge 1$ so the remainder $6400 - 800k$ is divisible by 600 and $\\ge 600$: $k = 5$ leaves $2400 = 4$ chocolates, total $5 + 5 + 4 = 14$."
        },
        distractors: {
          ru: ["E — при $k=8$ получается 0 шоколада, что нарушает условие «хотя бы по одному»."],
          en: ["E — $k=8$ leaves zero hot chocolates."]
        }
      }
    },
    {
      id: "w4-q-ct-5",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Сравниваются 4 марки протеинового батончика. Какая марка даёт наименьшую цену за 1 грамм чистого белка?<br>• Brand A: 100 г, 40% белка, 800 тг<br>• Brand B: 100 г, 50% белка, 900 тг<br>• Brand C: 150 г, 40% белка, 1 200 тг<br>• Brand D: 50 г, 60% белка, 600 тг",
        en: "Four brands of protein bar are compared. Which brand gives the lowest cost per gram of pure protein?<br>• Brand A: 100 g bar, 40% protein, 800 tenge<br>• Brand B: 100 g bar, 50% protein, 900 tenge<br>• Brand C: 150 g bar, 40% protein, 1,200 tenge<br>• Brand D: 50 g bar, 60% protein, 600 tenge"
      },
      options: ["A) Brand A", "B) Brand B", "C) Brand C", "D) Brand D"],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — цена за 1 г белка: A = $800/40 = 20$ тг/г; B = $900/50 = 18$ тг/г; C = $1200/60 = 20$ тг/г; D = $600/30 = 20$ тг/г. Самый выгодный — Brand B.",
          en: "B — pure protein costs: A = 20, B = 18, C = 20, D = 20 tenge/g. Brand B is lowest."
        },
        distractors: {
          ru: ["A, C, D — все дают 20 тг/г."],
          en: ["A, C, D — all cost 20 tenge/g."]
        }
      }
    },
    {
      id: "w4-q-ct-6",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Музей продаёт взрослый билет за 1 100 тенге, а студенческий — за 900 тенге. За час кассир собрал ровно 12 400 тенге. Известно, что были проданы билеты обоих видов. Сколько продано студенческих билетов?",
        en: "A museum charges 1,100 tenge for an adult ticket and 900 tenge for a student ticket. At the end of the hour, the cashier counts 12,400 tenge in total. Assuming both types of tickets were sold, how many student tickets were sold?"
      },
      options: ["A) 2", "B) 3", "C) 4", "D) 5", "E) 6"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $11A + 9S = 124$. Единственное решение в положительных целых числах: $A = 8$ ($88$) и $S = 4$ ($36$), так как $88 + 36 = 124$.",
          en: "C — $11A + 9S = 124$ has the unique positive integer solution $A = 8, S = 4$."
        },
        distractors: {
          ru: ["A, B, D, E — не дают целое число взрослых билетов."],
          en: ["A, B, D, E — do not yield an integer number of adult tickets."]
        }
      }
    },

    // --- MATH: Combinatorics (5; дубль королей 8x8 = w5m-q-18 удалён) ---
    {
      id: "w4-q-m-1",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Пятеро друзей — Амина, Тимур, Дана, Руслан и Сара — случайным образом садятся в ряд на 5 стульев. Какова вероятность, что Амина и Тимур окажутся рядом?",
        en: "Five friends — Amina, Timur, Dana, Ruslan, and Sara — sit in a row of 5 chairs in a random order. What is the probability that Amina and Timur sit next to each other?"
      },
      options: ["A) 1/10", "B) 1/5", "C) 2/5", "D) 3/5", "E) 4/5"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — склеиваем Амину и Тимура в 1 блок: благоприятных исходов $4! \\cdot 2! = 48$, всего исходов $5! = 120$. Вероятность $\\frac{48}{120} = \\frac{2}{5}$.",
          en: "C — treat Amina and Timur as one block: $4! \\cdot 2! = 48$ out of $5! = 120$, so $\\frac{48}{120} = \\frac{2}{5}$."
        },
        distractors: {
          ru: ["B — забыли умножить на $2!$ (перестановки внутри пары)."],
          en: ["B — forgot the $2!$ internal permutations."]
        }
      }
    },
    {
      id: "w4-q-m-2",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Комитет из 4 учеников выбирают из 5 мальчиков и 4 девочек. Сколькими способами можно выбрать комитет, если в нём должно быть ХОТЯ БЫ 2 девочки?",
        en: "A committee of 4 students is chosen from 5 boys and 4 girls. In how many ways can the committee be chosen if it must include at least 2 girls?"
      },
      options: ["A) 60", "B) 80", "C) 81", "D) 120", "E) 126"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $(2\\text{Д}, 2\\text{М}) = \\binom{4}{2}\\binom{5}{2} = 6 \\cdot 10 = 60$; $(3\\text{Д}, 1\\text{М}) = 4 \\cdot 5 = 20$; $(4\\text{Д}, 0\\text{М}) = 1$. Всего $60 + 20 + 1 = 81$.",
          en: "C — $\\binom{4}{2}\\binom{5}{2} + \\binom{4}{3}\\binom{5}{1} + \\binom{4}{4} = 60 + 20 + 1 = 81$."
        },
        distractors: {
          ru: ["A — только ровно 2 девочки.", "E — все комитеты без ограничений $\\binom{9}{4} = 126$."],
          en: ["A — only 'exactly 2 girls'.", "E — unrestricted total $\\binom{9}{4} = 126$."]
        }
      }
    },
    {
      id: "w4-q-m-3",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Сколько трёхзначных чётных чисел можно составить из цифр $0, 1, 2, 3, 4, 5$, если цифры в числе не повторяются?",
        en: "How many three-digit even numbers can be formed using the digits $0, 1, 2, 3, 4,$ and $5$ if no digit is repeated?"
      },
      options: ["A) 48", "B) 52", "C) 60", "D) 75", "E) 100"],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — 1) На конце $0$: $5 \\cdot 4 = 20$. 2) На конце $2$ или $4$: $2 \\cdot 4 \\cdot 4 = 32$. Всего $20 + 32 = 52$.",
          en: "B — ends in $0$: $5 \\times 4 = 20$; ends in $2$ or $4$: $2 \\times 4 \\times 4 = 32$. Total $= 52$."
        },
        distractors: {
          ru: ["C — забыли запрет на 0 в начале ($3 \\cdot 5 \\cdot 4 = 60$)."],
          en: ["C — allowed $0$ in the leading digit ($60$)."]
        }
      }
    },
    {
      id: "w4-q-m-4",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Сколькими способами можно расставить на стандартной шахматной доске $8 \\times 8$ белую и чёрную ладьи так, чтобы они НЕ били друг друга (не стояли на одной горизонтали или вертикали)?",
        en: "In how many ways can a white rook and a black rook be placed on different squares of a standard $8 \\times 8$ chessboard so that they do NOT attack each other (not in the same row or column)?"
      },
      options: ["A) 3,136", "B) 3,200", "C) 3,584", "D) 4,032", "E) 4,096"],
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — белая ладья занимает 1 из 64 клеток и закрывает свою строку и столбец ($8 + 8 - 1 = 15$ клеток). Для чёрной остаётся $64 - 15 = 49$ клеток. Всего $64 \\times 49 = 3\\,136$.",
          en: "A — $64$ choices for white rook, leaving $64 - (8 + 8 - 1) = 49$ safe squares for black rook: $64 \\times 49 = 3,136$."
        },
        distractors: {
          ru: ["D — все пары разных клеток без ограничений ($64 \\times 63 = 4,032$)."],
          en: ["D — unrestricted pairs ($64 \\times 63 = 4,032$)."]
        }
      }
    },
    {
      id: "w4-q-m-6",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В коробке 4 красных и 5 синих шаров. Наугад вытаскивают 2 шара без возвращения. Какова вероятность, что оба шара одного цвета?",
        en: "A box contains 4 red balls and 5 blue balls. Two balls are drawn at random without replacement. What is the probability that both balls are the same colour?"
      },
      options: ["A) 4/9", "B) 5/18", "C) 16/81", "D) 2/9", "E) 7/18"],
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — всего пар $\\binom{9}{2} = 36$. Оба красных: $\\binom{4}{2} = 6$; оба синих: $\\binom{5}{2} = 10$. Вероятность $(6+10)/36 = 16/36 = 4/9$.",
          en: "A — $(\\binom{4}{2} + \\binom{5}{2}) / \\binom{9}{2} = (6 + 10)/36 = 4/9$."
        },
        distractors: {
          ru: ["B — только два синих ($10/36 = 5/18$)."],
          en: ["B — only two blue balls ($10/36 = 5/18$)."]
        }
      }
    },

    // --- MATH: Optimization & Logic Math (6) ---
    {
      id: "w4-q-m-7",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "В кинотеатре 100 мест. При цене билета 2 000 тг заняты все 100 мест. На каждые +200 тг к цене продаётся на 5 билетов меньше. Обслуживание каждого занятого места обходится в 400 тг. При какой цене билета прибыль максимальна?",
        en: "A cinema has 100 seats. At 2,000 tenge per ticket, all 100 seats are sold. For every 200 tenge increase in price, 5 fewer tickets are sold. Each occupied seat costs 400 tenge for service. What ticket price gives the maximum profit?"
      },
      options: {
        ru: ["A) 2 800 тг", "B) 3 000 тг", "C) 3 200 тг", "D) 3 400 тг", "E) 3 600 тг"],
        en: ["A) 2,800 tenge", "B) 3,000 tenge", "C) 3,200 tenge", "D) 3,400 tenge", "E) 3,600 tenge"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — прибыль с места $(2000 + 200x) - 400 = 1600 + 200x$. Зрителей $100 - 5x$. Корни скобок: $-8$ и $20$, вершина $x = \\frac{-8+20}{2} = 6$. Цена: $2000 + 200 \\cdot 6 = 3\\,200$ тг.",
          en: "C — $\\Pi(x) = 1000(8+x)(20-x) \\implies x_{\\max} = \\frac{-8+20}{2} = 6 \\implies 2,000 + 1,200 = 3,200$ tenge."
        },
        distractors: {
          ru: ["B — забыли вычесть расход 400 тг."],
          en: ["B — forgot to subtract the 400 tenge per-seat cost."]
        }
      }
    },
    {
      id: "w4-q-m-8",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "В шахматном турнире каждый должен был сыграть с каждым по 1 разу. Один игрок выбыл, сыграв ровно 2 партии, а остальные партии были доиграны. Всего сыграли 47 партий. Сколько игроков стартовало в турнире?",
        en: "In a round-robin chess tournament, every player was due to play every other player once. One player withdrew after playing 2 games, and all other games were played. A total of 47 games were played. How many players started?"
      },
      options: ["A) 9", "B) 10", "C) 11", "D) 12", "E) 13"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $\\frac{(n-1)(n-2)}{2} + 2 = 47 \\implies (n-1)(n-2) = 90 = 10 \\cdot 9 \\implies n - 1 = 10 \\implies n = 11$.",
          en: "C — $\\frac{(n-1)(n-2)}{2} + 2 = 47 \\implies (n-1)(n-2) = 90 \\implies n - 1 = 10 \\implies n = 11$."
        },
        distractors: {
          ru: ["B — 10 это число оставшихся игроков, а спрашивают стартовавших."],
          en: ["B — 10 is the number of remaining players, not starting players."]
        }
      }
    },
    {
      id: "w4-q-m-9",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Пять натуральных чисел имеют среднее 8, медиану 9 и единственную моду 10. Какое наибольшее значение может принимать наименьшее из этих пяти чисел?",
        en: "Five positive integers have a mean of 8, a median of 9, and a unique mode of 10. What is the largest possible value of the smallest integer?"
      },
      options: ["A) 1", "B) 4", "C) 5", "D) 6", "E) 7"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — сумма $5 \\cdot 8 = 40$; медиана $9$ — это третье число, а уникальная мода $10$ встречается минимум дважды → последние два числа равны $10, 10$, значит $a + b = 40 - 9 - 20 = 11$. Почему $a < b$: если $a = b$, то это число повторится дважды — наравне с $10$, и мода перестанет быть единственной. Почему $b \\ne 9$: тогда $9$ тоже повторилось бы дважды. Итого $a < b \\le 8$ и $a + b = 11$ → максимум $a = 5$ (при $b = 6$): числа $5, 6, 9, 10, 10$ подходят.",
          en: "C — sum $= 5 \\times 8 = 40$; the median $9$ is the third number and the unique mode $10$ appears at least twice, so the last two numbers are $10, 10$ and $a + b = 40 - 9 - 20 = 11$. Why $a < b$: if $a = b$, that value would repeat twice — tying with $10$ — and the mode would stop being unique; why $b \\ne 9$: then $9$ would repeat twice as well. With $a + b = 11$ and $a < b \\le 8$, the largest possible $a$ is $5$ (with $b = 6$): the numbers $5, 6, 9, 10, 10$ work."
        },
        distractors: {
          ru: [
            "A — при $a = 1$ получилось бы $b = 10 > 9$ — нарушается порядок $a \\le b \\le 9$.",
            "B — $a = 4, b = 7$ подходит, но это не максимум: при $a = 5, b = 6$ наименьшее число больше.",
            "D — при $a = 6$ было бы $b = 5 < a$."
          ],
          en: [
            "A — $a = 1$ forces $b = 10 > 9$, breaking the order $a \\le b \\le 9$.",
            "B — $a = 4, b = 7$ works but is not the maximum: $a = 5, b = 6$ beats it.",
            "D — $a = 6$ forces $b = 5 < a$."
          ]
        }
      }
    },
    {
      id: "w4-q-m-10",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Общий член последовательности задан формулой $T_n = \\frac{1}{n(n+2)}$. Упростите разность $T_n - T_{n+1}$.",
        en: "The $n$-th term of a sequence is $T_n = \\frac{1}{n(n+2)}$. What is a simplified expression for $T_n - T_{n+1}$?"
      },
      options: [
        "A) $\\frac{2}{n(n+1)(n+2)}$",
        "B) $\\frac{2n+3}{n(n+1)(n+2)(n+3)}$",
        "C) $\\frac{1}{n(n+1)(n+3)}$",
        "D) $\\frac{-2n-3}{n(n+1)(n+2)(n+3)}$",
        "E) $\\frac{2n+1}{n(n+1)(n+2)(n+3)}$"
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $\\frac{(n+1)(n+3) - n(n+2)}{n(n+1)(n+2)(n+3)} = \\frac{n^2 + 4n + 3 - n^2 - 2n}{n(n+1)(n+2)(n+3)} = \\frac{2n+3}{n(n+1)(n+2)(n+3)}$.",
          en: "B — common denominator $n(n+1)(n+2)(n+3)$ gives numerator $(n^2+4n+3)-(n^2+2n) = 2n+3$."
        },
        distractors: {
          ru: ["D — вычли в обратном порядке."],
          en: ["D — subtracted in reverse order."]
        }
      }
    },
    {
      id: "w4-q-m-11",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "В отеле 50 номеров. При цене 18 000 тг за ночь заняты все 50 номеров. При повышении цены на каждые 1 000 тг освобождаются 2 номера. Обслуживание каждого занятого номера стоит 2 000 тг. При какой цене прибыль максимальна?",
        en: "A hotel has 50 rooms. At 18,000 tenge per night, all 50 rooms are occupied. For every 1,000 tenge increase in price, 2 fewer rooms are occupied. Each occupied room costs 2,000 tenge per night for service. What price per night gives maximum profit?"
      },
      options: {
        ru: ["A) 21 000 тг", "B) 22 000 тг", "C) 22 500 тг", "D) 23 000 тг", "E) 25 000 тг"],
        en: ["A) 21,000 tenge", "B) 22,000 tenge", "C) 22,500 tenge", "D) 23,000 tenge", "E) 25,000 tenge"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $\\Pi(x) = 2000(16+x)(25-x)$. Вершина посередине между корнями $-16$ и $25$: $x = 4.5$. Дробный шаг допустим: цена вырастет на $4\\,500$ тг, а число занятых номеров $50 - 2 \\cdot 4.5 = 41$ — целое. Цена $18000 + 4.5 \\cdot 1000 = 22\\,500$ тг.",
          en: "C — $\\Pi(x) = 2000(16+x)(25-x)$; the vertex lies midway between the roots $-16$ and $25$, so $x_{\\max} = 4.5$. A fractional step is fine: the price rises by $4{,}500$ tenge and the occupied-room count $50 - 2(4.5) = 41$ is a whole number. Price $= 18{,}000 + 4.5 \\times 1{,}000 = 22{,}500$ tenge."
        },
        distractors: {
          ru: [
            "B — округлили шаг вниз до $x = 4$: прибыль $840\\,000$ тг вместо $840\\,500$ тг.",
            "D — округлили шаг вверх до $x = 5$: та же потеря прибыли.",
            "A — забыли вычесть себестоимость $2\\,000$ тг: вершина сместилась бы к $x = 3.5$, а ответ ещё и округлили вниз до $21\\,000$.",
            "E — приняли ноль параболы $x = 25$ (все номера пусты, прибыль ноль) за цену."
          ],
          en: [
            "B — rounded the step down to $x = 4$: profit $840{,}000$ instead of $840{,}500$ tenge.",
            "D — rounded the step up to $x = 5$: the same loss.",
            "A — forgot the $2{,}000$-tenge cost (the vertex would shift to $x = 3.5$) and rounded down to $21{,}000$.",
            "E — took the parabola's zero $x = 25$ (all rooms empty, zero profit) as the price."
          ]
        }
      }
    },
    {
      id: "w4-q-m-12",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "В турнире двое игроков выбыли, сыграв по 3 партии каждый (и НЕ играли друг с другом). Остальные доиграли полный круговой турнир. Всего сыграно 61 партия. Сколько игроков стартовало?",
        en: "In a chess tournament, two players withdrew after playing 3 games each, and they did NOT play each other. All other games were played, giving 61 games in total. How many players started?"
      },
      options: ["A) 11", "B) 12", "C) 13", "D) 14", "E) 15"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $\\frac{(n-2)(n-3)}{2} + 6 = 61 \\implies (n-2)(n-3) = 110 = 11 \\cdot 10 \\implies n - 2 = 11 \\implies n = 13$.",
          en: "C — $\\frac{(n-2)(n-3)}{2} + 6 = 61 \\implies (n-2)(n-3) = 110 \\implies n - 2 = 11 \\implies n = 13$."
        },
        distractors: {
          ru: ["A — это число оставшихся игроков ($n - 2 = 11$)."],
          en: ["A — 11 is the remaining player count ($n - 2$)."]
        }
      }
    }
  );

  // ================= OPEN QUESTIONS (WEEK 4) =================
  D.openQuestions.push(
    {
      id: "w4-oq-2",
      title: "University Library: 24/7 Access vs Digital E-Book Expansion",
      timeRecommendedMin: 12,
      prompt: `A university has a budget of 30 million tenge to improve student study support and must choose ONE of two options.<br><br>
      <table class="w-full text-sm border-collapse border border-slate-300 my-2">
        <thead><tr class="bg-slate-100"><th class="border border-slate-300 p-2 text-left">Measure</th><th class="border border-slate-300 p-2 text-left">Cost</th><th class="border border-slate-300 p-2 text-left">Key Data</th><th class="border border-slate-300 p-2 text-left">Limitation / Risk</th></tr></thead>
        <tbody>
          <tr><td class="border border-slate-300 p-2"><b>Option A:</b> Keep main library open 24/7</td><td class="border border-slate-300 p-2">30M tenge/year (staff + heating)</td><td class="border border-slate-300 p-2">Survey: 65% of students say they would study at night during exams. Seating capacity: 400 seats (out of 4,000 students).</td><td class="border border-slate-300 p-2">Only 10% of students live within walking distance; night buses stop at 11 p.m.</td></tr>
          <tr><td class="border border-slate-300 p-2"><b>Option B:</b> Expand online e-book & database subscriptions</td><td class="border border-slate-300 p-2">30M tenge/year</td><td class="border border-slate-300 p-2">Accessible 24/7 from home to 100% of students. Usage logs show 80% of students already download digital materials weekly.</td><td class="border border-slate-300 p-2">Does not solve the shortage of quiet physical study space for students living in noisy dorms.</td></tr>
        </tbody>
      </table>
      Recommend ONE option and justify your choice using the 6-step rubric (20 marks tie-breaker).`,
      modelAnswer: `<b>Model Answer (20/20 structure):</b><br><br>
      I recommend <b>Option B (expanding online e-book and database subscriptions)</b>. Since both options cost 30 million tenge, the university should choose the option that reliably reaches more students.<br><br>
      First, Option B provides 24/7 access to 100% of the 4,000 students, and usage logs show 80% already download digital materials weekly. Second, Option A's main figure is weak when examined critically: although 65% said in a survey they would study at night, surveys measure intentions rather than actual behaviour, and Option A only seats 400 students (10% of the student body) while night buses stop at 11 p.m., making access impractical for the 90% who do not live nearby.<br><br>
      However, a real weakness of Option B is that it does not provide quiet physical study space for students who live in noisy dormitories or crowded homes. Even so, Option B remains stronger because it serves up to 4,000 students anytime without transport barriers, whereas Option A would leave 90% of students without seats or night transport.<br><br>
      Overall, while Option A helps a small local group during exams, Option B delivers far broader and more reliable value for the same budget.`
    },
    {
      id: "w4-oq-3",
      title: "School Cafeteria: Subsidised Healthy Meals vs New Vending Machines",
      timeRecommendedMin: 12,
      prompt: `A high school wants to improve student nutrition with a fixed grant of 10 million tenge and must pick ONE option.<br><br>
      <table class="w-full text-sm border-collapse border border-slate-300 my-2">
        <thead><tr class="bg-slate-100"><th class="border border-slate-300 p-2 text-left">Option</th><th class="border border-slate-300 p-2 text-left">Cost</th><th class="border border-slate-300 p-2 text-left">Expected Impact</th><th class="border border-slate-300 p-2 text-left">Limitation / Risk</th></tr></thead>
        <tbody>
          <tr><td class="border border-slate-300 p-2"><b>Option A:</b> 50% subsidy on hot healthy lunches</td><td class="border border-slate-300 p-2">10M tenge/year</td><td class="border border-slate-300 p-2">Pilot in Grade 9 increased healthy lunch orders by 30%. Currently 40% of students use the cafeteria.</td><td class="border border-slate-300 p-2">60% of students bring packed lunches from home or buy snacks outside school; queues may double.</td></tr>
          <tr><td class="border border-slate-300 p-2"><b>Option B:</b> Install 6 smart healthy snack & fruit machines</td><td class="border border-slate-300 p-2">10M tenge (one-off)</td><td class="border border-slate-300 p-2">Placed in all corridors; accessible between every class with no long queues. Survey: 75% of students say they want quick healthy snacks.</td><td class="border border-slate-300 p-2">Snacks are not a full hot meal, and regular restocking/maintenance fees are not included in the 10M grant.</td></tr>
        </tbody>
      </table>
      Recommend ONE option and justify your decision using the 6-step rubric.`,
      modelAnswer: `<b>Model Answer (20/20 structure):</b><br><br>
      I recommend <b>Option A (a 50% subsidy on hot healthy lunches)</b>, as it directly increases full-meal nutrition rather than just snacks.<br><br>
      First, Option A already demonstrated a proven 30% increase in healthy lunch orders during a real Grade 9 pilot, rather than relying on survey promises. Second, Option B's 75% figure must be viewed critically: it is only a survey of what students say they want, not proof they will buy fruit over cheaper snacks outside school; meanwhile, Option A's 30% increase among the 40% who use the cafeteria yields a concrete 12% net gain in healthy lunch uptake, and cheaper prices may attract some of the remaining 60%.<br><br>
      A clear weakness of Option A is that higher demand could double cafeteria queues, discouraging busy students during short breaks, and it initially misses the 60% who bring food from home. Nevertheless, Option A is preferable because hot balanced meals improve afternoon concentration more than corridor snacks, and Option B faces hidden ongoing maintenance costs not covered by the grant.<br><br>
      In conclusion, Option A is backed by pilot evidence and avoids unbudgeted future costs, making it the more sustainable choice.`
    }
  );
})();
