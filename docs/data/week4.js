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
      readTime: "6 мин",
      summary: {
        ru: "Сложные задания финальной части теста: поиск аналогичной логической ошибки без привязки к сюжету, оправдание принципа и быстрые таблицы.",
        mix: "Parallel Reasoning через буквы A/B/C, выбор общего принципа и быстрые таблицы цен/скорости.",
        en: "Tackling late-section TSA questions: parallel logical flaws, justifying principles, and fast rate/table problems."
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
                "<p><strong>Пример (Кто бежал дольше?):</strong> Иман стартовала на 2 сек позже Майи и финишировала на 3 сек раньше неё. Значит, время Иман меньше времени Майи на $2 + 3 = 5$ секунд (а не $3 - 2 = 1$!). Всегда рисуй прямую времени.</p>",
            mix: "<p><strong>Цена за 1 г:</strong> сначала вычисляй массу чистого вещества ($100 \\times 50\\% = 50$ г), потом дели цену на неё. В задачах на старт/финиш рисуй таймлайн: «позже на 2 с и раньше на 3 с» = разница $2 + 3 = 5$ секунд.</p>",
            en: "<p><strong>Pure-ingredient cost:</strong> compute pure grams first ($100 \\times 50\\% = 50\\text{ g}$), then divide price by pure grams. For staggered race times, 'started 2s later and finished 3s earlier' means $2 + 3 = 5\\text{ s}$ faster.</p>"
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
      readTime: "7 мин",
      summary: {
        ru: "В пробнике Cardiff сразу 5 задач на подсчёт вариантов и вероятность: метод склейки, чётные числа без нуля впереди, комитеты и шахматная доска.",
        mix: "Метод склейки, чётные/нечётные числа без нуля в начале, сочетания «хотя бы 2» и фигуры на шахматной доске.",
        en: "Glue method for adjacent seating, even/odd digits avoiding leading zero, 'at least 2' committees, and chessboard placements."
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
                "<li><strong>«Сидят рядом» (Метод склейки):</strong> если 2 человека из $n$ должны сидеть рядом, склей их в 1 блок. Блоков становится $(n-1)$, способов переставить блоки $(n-1)!$, а внутри пары $2!$ перестановок. Итого: $(n-1)! \\cdot 2!$.</li>" +
                "<li><strong>«Хотя бы 2» (Комитеты):</strong> складывай случаи (2, 3, 4…) или вычитай запрещённые из общего числа $\\binom{n}{k} = \\frac{n(n-1)\\dots(n-k+1)}{k!}$.</li>" +
                "<li><strong>Чётные/нечётные числа без повторений:</strong> всегда начинай заполнять с <strong>последней цифры</strong>, а затем проверяй первую (чтобы туда не попал $0$!).</li>" +
                "<li><strong>Две фигуры на доске $8 \\times 8$:</strong><br>• для <strong>ладей</strong>: белая — $64$ клетки, она бьёт строку (8) + столбец (8) − 1 = $15$ клеток, для чёрной остаётся $64 - 15 = 49$ клеток ($64 \\times 49 = 3\\,136$);<br>• для <strong>королей</strong>: дели белые клетки на 4 угловых ($60$ мест), 24 крайних ($58$ мест) и 36 центральных ($55$ мест)!</li>" +
                "<li><strong>Турнир на выбывание (нокаут):</strong> в каждом матче выбывает ровно один игрок. Чтобы из $N$ игроков остался один чемпион, должно выбыть $N - 1$ — значит, сыграно ровно $N - 1$ матчей, и раунды считать не нужно. <em>Пример:</em> 64 теннисиста → $64 - 1 = 63$ матча.</li>" +
                "</ol>",
            mix: "<ol>" +
                "<li><strong>Метод склейки:</strong> $(n-1)! \\cdot 2!$ способов.</li>" +
                "<li><strong>«Хотя бы k»:</strong> $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ — сумма нужных случаев или $\\text{Всего} - \\text{Запрещённые}$.</li>" +
                "<li><strong>Чётные числа:</strong> сначала ставь последнюю цифру, и <strong>отдельно</strong> считай $0$ в конце!</li>" +
                "<li><strong>Шахматы:</strong> ладьи $64 \\times 49 = 3\\,136$; короли $4\\cdot 60 + 24\\cdot 58 + 36\\cdot 55 = 3\\,612$.</li>" +
                "<li><strong>Нокаут-турнир (knockout):</strong> каждый матч выбывает ровно $1$ игрок → чемпион определяется среди $N$ игроков за $N - 1$ матчей. <em>Пример:</em> 64 игрока → $63$ матча.</li>" +
                "</ol>",
            en: "<ol>" +
                "<li><strong>Adjacent seating (Glue method):</strong> $(n-1)! \\cdot 2!$ arrangements.</li>" +
                "<li><strong>'At least k' committees:</strong> sum valid cases using $\\binom{n}{k}$ or subtract unwanted cases from total.</li>" +
                "<li><strong>Even digits without repetition:</strong> fill the units digit first, splitting '$0$ at the end' from '$2, 4, \\dots$ at the end'.</li>" +
                "<li><strong>Chessboard placements:</strong> non-attacking rooks $= 64 \\times 49 = 3,136$; non-attacking kings $= 4(60) + 24(58) + 36(55) = 3,612$.</li>" +
                "<li><strong>Knockout tournaments:</strong> every match eliminates exactly one player, so a champion is decided among $N$ players after exactly $N - 1$ matches — no need to count rounds. <em>Example:</em> 64 tennis players $\\to 64 - 1 = 63$ matches.</li>" +
                "</ol>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Подробный разбор задачи с нулём (3-значные чётные из $\\{0,1,2,3,4,5\\}$)",
            mix: "2. Разбор ловушки с нулём в начале числа",
            en: "2. Worked Example: Leading-Zero Trap"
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
            ru: "3. Частые ошибки",
            mix: "3. Частые ошибки",
            en: "3. Common Traps"
          },
          content: {
            ru: "<ul>" +
                "<li>Забыть умножить на $2!$ в задаче «сидят рядом» (Амина и Тимур могут сидеть как АТ, так и ТА).</li>" +
                "<li>Считать $3 \\times 5 \\times 4 = 60$ для чётных чисел с нулём в наборе (туда попадают несуществующие числа вроде `024`).</li>" +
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
      readTime: "7 мин",
      summary: {
        ru: "Самые дорогие задачи из конца математического теста: вершина параболы за 15 секунд без производной, круговые турниры и поиск чисел по моде/медиане.",
        mix: "Середина между корнями параболы, круговые турниры и задачи на Mean + Median + Unique Mode.",
        en: "Midpoint-of-roots profit optimisation, round-robin tournaments, and Mean/Median/Mode integer puzzles."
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
          type: "trap",
          title: {
            ru: "3. Две главные ловушки",
            mix: "3. Две главные ловушки",
            en: "3. Two Main Traps"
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

  // ================= QUESTIONS (WEEK 4 — 18 вопросов: 6 CT + 12 Math) =================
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
