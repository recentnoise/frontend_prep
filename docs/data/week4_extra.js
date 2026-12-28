/* ============================================================
   data/week4_extra.js — Неделя 4 (Расширение):
   - 3 углублённых практикума (Комбинаторика/турниры, Оптимизация, TSA Principles/Parallel/Credibility)
   - 18 новых 3-язычных задач (w4x-q-1 .. w4x-q-18)
   - 3 новых Open Questions №34 (w4x-oq-1 .. w4x-oq-3) с модельными ответами 20/20
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  D.lessons.push(...[
  {
    "id": "w4x-math-1",
    "subject": "Math",
    "topic": "Combinatorics",
    "title": {
      "ru": "Практикум: все 5 типов комбинаторики и турниров Cardiff",
      "mix": "Практикум: 5 типов Combinatorics & Tournaments из пробника",
      "en": "Workshop: All 5 Combinatorics & Tournament Patterns"
    },
    "readTime": "10 мин",
    "summary": {
      "ru": "Пошаговый разбор 5 экзаменационных механик: метод склейки соседей, чётные числа с нулём, комитеты, фигуры на доске и турниры с выбывшими.",
      "mix": "Пошаговый разбор 5 механик: метод склейки, 0 на конце, комитеты 'at least k', доска 8x8 и турниры с выбывшими.",
      "en": "Step-by-step guide to the 5 mock patterns: glued neighbours, even numbers with zero, 'at least k' committees, chessboard placements, and drop-out tournaments."
    },
    "sections": [
      {
        "type": "theory",
        "title": {
          "ru": "1. «Метод склейки» и чётные числа с цифрой 0",
          "mix": "1. «Метод склейки» и чётные числа с цифрой 0",
          "en": "1. Glued Neighbours and Even Numbers with Zero"
        },
        "content": {
          "ru": "<p><strong>Тип 1 (Соседи рядом):</strong> 6 студентов садятся в ряд на 6 мест. Найдите вероятность, что Алия и Борис <em>НЕ</em> сядут рядом.</p><p>Сначала проще найти обратную вероятность — что они <strong>сядут рядом</strong>. «Склеиваем» Алию и Бориса в один блок: тогда у нас 5 объектов (4 остальных + 1 двойной блок) — $5!$ расстановок. Внутри блока двое могут меняться местами ($2!$ способа).<br>$P(\\text{рядом}) = \\frac{5! \\cdot 2!}{6!} = \\frac{2}{6} = \\frac{1}{3}$.<br>Тогда $P(\\text{не рядом}) = 1 - \\frac{1}{3} = \\frac{2}{3}$.</p><p><strong>Тип 2 (Чётные числа с нулём без повторений):</strong> Сколько чётных 4-значных чисел можно составить из цифр $\\{0, 1, 2, 3, 4, 5\\}$ без повторений?</p><p><strong>Критическое правило:</strong> если среди цифр есть $0$, <em>всегда</em> разбивайте задачу на 2 случая по последней цифре, потому что $0$ не может стоять первым!</p><ul><li><strong>Случай А (в конце $0$):</strong> последняя цифра занята ($1$ способ). На первое место подходят все $5$ оставшихся цифр, далее $4$ и $3$: $5 \\cdot 4 \\cdot 3 \\cdot 1 = 60$.</li><li><strong>Случай Б (в конце $2$ или $4$):</strong> для конца $2$ варианта. Для первой цифры нельзя брать ни $0$, ни уже занятую последнюю цифру — остаётся $6 - 2 = 4$ варианта. На второе место возвращается $0$, поэтому снова $4$ варианта, на третье — $3$. Итого: $4 \\cdot 4 \\cdot 3 \\cdot 2 = 96$.</li></ul><p><strong>Ответ:</strong> $60 + 96 = 156$ чисел.</p>",
          "mix": "<p><strong>Тип 1 (Neighbours):</strong> 6 студентов садятся в ряд на 6 мест. Вероятность, что Алия и Борис <em>НЕ</em> сядут рядом: сначала считаем $P(\\text{рядом})$ методом склейки.<br>5 объектов (4 + склеенная пара) дают $5! \\cdot 2!$ вариантов. $P(\\text{рядом}) = \\frac{5! \\cdot 2!}{6!} = \\frac{1}{3} \\implies P(\\text{не рядом}) = \\frac{2}{3}$.</p><p><strong>Тип 2 (Even 4-digit numbers with 0):</strong> Цифры $\\{0, 1, 2, 3, 4, 5\\}$ без повторений. Всегда делим на 2 случая:</p><ul><li><strong>Ends in $0$:</strong> $5 \\cdot 4 \\cdot 3 \\cdot 1 = 60$.</li><li><strong>Ends in $2$ or $4$ ($2$ ways):</strong> первая цифра $\\ne 0$ и $\\ne$ последней ($4$ способа), вторая ($4$ способа — ноль вернулся!), третья ($3$). Итого $4 \\cdot 4 \\cdot 3 \\cdot 2 = 96$.</li></ul><p>Всего: $60 + 96 = 156$.</p>",
          "en": "<p><strong>Pattern 1 (Glued neighbours):</strong> 6 students sit in a row of 6 seats. Find the probability that Aliya and Boris do <em>NOT</em> sit next to each other.</p><p>Compute the complement first: glue them into one block. Now we arrange 5 items ($5!$) and swap the pair inside ($2!$).<br>$P(\\text{together}) = \\frac{5! \\cdot 2!}{6!} = \\frac{1}{3} \\implies P(\\text{apart}) = 1 - \\frac{1}{3} = \\frac{2}{3}$.</p><p><strong>Pattern 2 (Even numbers with 0):</strong> How many 4-digit even numbers without repeated digits can be formed from $\\{0, 1, 2, 3, 4, 5\\}$? Always split by the last digit:</p><ul><li><strong>Case A (ends in $0$):</strong> $5 \\cdot 4 \\cdot 3 \\cdot 1 = 60$.</li><li><strong>Case B (ends in $2$ or $4$ — 2 choices):</strong> first digit cannot be $0$ or the last digit ($4$ choices); second digit ($4$ choices, since $0$ is now allowed); third ($3$). Total: $4 \\cdot 4 \\cdot 3 \\cdot 2 = 96$.</li></ul><p>Total: $60 + 96 = 156$.</p>"
        }
      },
      {
        "type": "example",
        "title": {
          "ru": "2. Комитеты «минимум k» и доска 8×8",
          "mix": "2. Комитеты «at least k» и фигуры на доске",
          "en": "2. 'At Least k' Committees and Chessboard Zones"
        },
        "content": {
          "ru": "<p><strong>Тип 3 (Комитет):</strong> Из 5 мужчин и 4 женщин выбирают группу из 3 человек так, чтобы в ней было <em>минимум 2 женщины</em>. Порядок не важен — используем сочетания $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$:</p><ul><li>2 женщины и 1 мужчина: $\\binom{4}{2} \\cdot \\binom{5}{1} = 6 \\cdot 5 = 30$.</li><li>3 женщины и 0 мужчин: $\\binom{4}{3} \\cdot \\binom{5}{0} = 4 \\cdot 1 = 4$.</li></ul><p><strong>Ответ:</strong> $30 + 4 = 34$ способа.</p><p><strong>Тот же ответ через complement:</strong> всего троек из 9 человек $\\binom{9}{3} = 84$; вычти «плохие» — без женщин $\\binom{5}{3} = 10$ и ровно с одной женщиной $\\binom{4}{1} \\cdot \\binom{5}{2} = 40$: $84 - 10 - 40 = 34$ ✓. Оба пути подробно разобраны в конспекте w4-math-1 (раздел 3).</p><p><strong>Тип 4 (Два короля на доске $6\\times 6$, не бьющих друг друга):</strong> Белый король стоит на одной из $36$ клеток. Сколько клеток остаётся для чёрного короля? Зависит от <strong>зоны</strong> белого короля:</p><ul><li><strong>4 угловые клетки:</strong> король бьёт себя + 3 соседние клетки (4 клетки). Остаётся $36 - 4 = 32$ клетки. Вклад: $4 \\cdot 32 = 128$.</li><li><strong>16 крайних (не угловых) клеток:</strong> король бьёт себя + 5 соседей (6 клеток). Остаётся $36 - 6 = 30$. Вклад: $16 \\cdot 30 = 480$.</li><li><strong>16 внутренних клеток:</strong> король бьёт себя + 8 соседей (9 клеток). Остаётся $36 - 9 = 27$. Вклад: $16 \\cdot 27 = 432$.</li></ul><p><strong>Ответ (если короли разных цветов, порядок важен):</strong> $128 + 480 + 432 = 1040$.</p>",
          "mix": "<p><strong>Pattern 3 (Committee 'at least 2 women' from 5M, 4W, size 3):</strong><br>$\\binom{4}{2}\\binom{5}{1} + \\binom{4}{3}\\binom{5}{0} = 6 \\cdot 5 + 4 \\cdot 1 = 34$.</p><p>Complement-проверка: $\\binom{9}{3} - \\binom{5}{3} - \\binom{4}{1}\\binom{5}{2} = 84 - 10 - 40 = 34$ ✓ (вывод — в w4-math-1).</p><p><strong>Pattern 4 (White & Black king on $6\\times 6$, non-attacking):</strong> Делим $36$ клеток белого короля на 3 зоны:</p><ul><li><strong>4 corners:</strong> бьёт 4 клетки (себя + 3) $\\implies 4 \\cdot 32 = 128$.</li><li><strong>16 edge non-corners:</strong> бьёт 6 клеток $\\implies 16 \\cdot 30 = 480$.</li><li><strong>16 interior:</strong> бьёт 9 клеток $\\implies 16 \\cdot 27 = 432$.</li></ul><p>Итого: $128 + 480 + 432 = 1040$ (если короли неразличимы — делим на $2$).</p>",
          "en": "<p><strong>Pattern 3 (Committee):</strong> Choose 3 people from 5 men and 4 women with <em>at least 2 women</em>:<br>$\\binom{4}{2}\\binom{5}{1} + \\binom{4}{3}\\binom{5}{0} = 6 \\cdot 5 + 4 \\cdot 1 = 34$.</p><p>Complement check: $\\binom{9}{3} - \\binom{5}{3} - \\binom{4}{1}\\binom{5}{2} = 84 - 10 - 40 = 34$ — the same answer (full derivation in w4-math-1).</p><p><strong>Pattern 4 (Non-attacking White & Black kings on a $6\\times 6$ board):</strong> Split the White king's 36 squares into 3 zones:</p><ul><li><strong>4 corners:</strong> attacks 4 squares (itself + 3 neighbours) $\\implies 4 \\cdot 32 = 128$.</li><li><strong>16 non-corner edges:</strong> attacks 6 squares $\\implies 16 \\cdot 30 = 480$.</li><li><strong>16 interior squares:</strong> attacks 9 squares $\\implies 16 \\cdot 27 = 432$.</li></ul><p>Total ordered placements: $128 + 480 + 432 = 1040$.</p>"
        }
      },
      {
        "type": "example",
        "title": {
          "ru": "3. Круговой турнир с выбывшими игроками",
          "mix": "3. Round-robin турнир с выбывшими",
          "en": "3. Round-Robin Tournaments with Drop-Outs"
        },
        "content": {
          "ru": "<p><strong>Тип 5 (Турнир):</strong> В круговом турнире каждый должен был сыграть с каждым по 1 партии. Один игрок выбыл после 2 партий, а остальные доиграли все партии между собой. Всего было сыграно $30$ партий. Сколько игроков начинало турнир?</p><p><strong>Решение:</strong> Пусть начинало $n$ игроков. Оставшиеся $(n-1)$ игроков сыграли полный круговой турнир между собой: $\\frac{(n-1)(n-2)}{2}$ партий. Плюс $2$ партии выбывшего игрока:</p><p>$\\frac{(n-1)(n-2)}{2} + 2 = 30 \\implies \\frac{(n-1)(n-2)}{2} = 28 \\implies (n-1)(n-2) = 56$.</p><p><strong>Почему именно $+2$?</strong> Выбывший игрок успел сыграть ровно 2 партии — и обе с оставшимися игроками. Дробь $\\frac{(n-1)(n-2)}{2}$ считает партии ИСКЛЮЧИТЕЛЬНО между выжившими $(n-1)$; его 2 партии в этот счёт не входят, поэтому прибавляем их отдельно. <strong>Числовая проверка ($n = 9$):</strong> выжившие 8 игроков сыграли между собой $\\binom{8}{2} = 28$ партий, плюс 2 партии выбывшего — ровно $28 + 2 = 30$ ✓.</p><p>Подбираем два соседних целых числа с произведением $56$: это $8 \\cdot 7$. Значит $n - 1 = 8 \\implies n = 9$ игроков.</p><p><strong>Ловушка:</strong> Если выбыли <em>двое</em> игроков (как в декабрьском пробнике), сначала проверьте, могли ли они сыграть между собой или не успели (в пробнике Cardiff сказано «сыграли по 3 партии и выбыли до встречи друг с другом» — значит их вклад ровно $3 + 3 = 6$).</p>",
          "mix": "<p><strong>Pattern 5 (Drop-out tournament):</strong> $n$ игроков стартовали. 1 игрок выбыл после 2 партий, остальные $(n-1)$ доиграли все партии между собой. Всего 30 партий:<br>$\\frac{(n-1)(n-2)}{2} + 2 = 30 \\implies (n-1)(n-2) = 56 = 8 \\cdot 7 \\implies n = 9$.</p><p><strong>Почему $+2$:</strong> 2 партии выбывшего играются только с выжившими, а $\\frac{(n-1)(n-2)}{2}$ считает партии лишь между ними — поэтому прибавляем отдельно. При $n=9$: $\\binom{8}{2} = 28 + 2 = 30$ ✓.</p><p><strong>Ловушка:</strong> Если выбыли 2 игрока, всегда проверяйте условие: сыграли ли они между собой! Если нет — просто прибавляйте сумму их партий к $\\frac{(n-2)(n-3)}{2}$.</p>",
          "en": "<p><strong>Pattern 5 (Drop-out tournament):</strong> $n$ players started a single round-robin tournament. One player withdrew after playing 2 games, and the remaining $(n-1)$ players completed all games among themselves. Total games = 30.</p><p>$\\frac{(n-1)(n-2)}{2} + 2 = 30 \\implies (n-1)(n-2) = 56 = 8 \\times 7 \\implies n = 9$.</p><p><strong>Why exactly $+2$?</strong> The withdrawn player's 2 games were played against the survivors only, and $\\frac{(n-1)(n-2)}{2}$ counts games AMONG the survivors — so they are added by hand. Numeric check at $n = 9$: the 8 survivors play $\\binom{8}{2} = 28$ games among themselves, plus his 2 games $= 30$.</p><p><strong>Trap:</strong> When two players withdraw early, always check whether they played each other before dropping out. If not, total games = $\\frac{(n-2)(n-3)}{2} + g_1 + g_2$.</p>"
        }
      }
    ]
  },
  {
    "id": "w4x-math-2",
    "subject": "Math",
    "topic": "Optimization & Logic Math",
    "title": {
      "ru": "Практикум: парабола выручки и задачи на среднее/медиану/моду",
      "mix": "Практикум: Revenue Parabola и Mean/Median/Mode",
      "en": "Workshop: Revenue Optimization & Mean/Median/Mode Constraints"
    },
    "readTime": "8 мин",
    "summary": {
      "ru": "Как находить максимум прибыли за 15 секунд через нули произведения и решать граничные задачи со средним, медианой и модой.",
      "mix": "Метод нулей для квадратичной оптимизации и граничные задачи на Mean / Median / Mode.",
      "en": "Finding quadratic maxima in 15 seconds via roots and solving boundary problems on mean, median, and mode."
    },
    "sections": [
      {
        "type": "theory",
        "title": {
          "ru": "1. Оптимизация прибыли за 15 секунд (без раскрытия скобок)",
          "mix": "1. Метод нулей для максимума выручки",
          "en": "1. Finding the Vertex in 15 Seconds (Zero-Midpoint Method)"
        },
        "content": {
          "ru": "<p><strong>Задача:</strong> Кинотеатр продаёт $200$ билетов по $1000$ тг. На каждые $+100$ тг к цене продаётся на $10$ билетов меньше. При какой цене выручка максимальна?</p><p>Пусть цену подняли на $k$ шагов по $100$ тг. Выручка:<br>$R(k) = (1000 + 100k)(200 - 10k)$.</p><p><strong>Быстрый приём:</strong> НЕ раскрывайте скобки! Найдите значения $k$, при которых каждая скобка равна нулю:</p><ul><li>$1000 + 100k = 0 \\implies k_1 = -10$</li><li>$200 - 10k = 0 \\implies k_2 = 20$</li></ul><p>Вершина параболы лежит ровно посередине между корнями:<br>$k_{\\max} = \\frac{-10 + 20}{2} = 5$.<br>Оптимальная цена: $1000 + 100 \\cdot 5 = 1500$ тг.</p>",
          "mix": "<p><strong>Задача:</strong> $200$ билетов по $1000$ тг. Каждые $+100$ тг дают $-10$ билетов.<br>$R(k) = (1000 + 100k)(200 - 10k)$. Находим нули скобок: $k_1 = -10$, $k_2 = 20$.<br>Вершина параболы — среднее арифметическое нулей: $k_{\\max} = \\frac{-10 + 20}{2} = 5 \\implies 1500$ тг.</p>",
          "en": "<p><strong>Example:</strong> A cinema sells 200 tickets at 1000 tenge each. Every 100-tenge price increase reduces sales by 10 tickets. What price maximises revenue?</p><p>Let $k$ be the number of 100-tenge steps: $R(k) = (1000 + 100k)(200 - 10k)$.<br>Do <strong>not</strong> expand! Set each bracket to zero: $k_1 = -10$, $k_2 = 20$.<br>The parabola's vertex is the midpoint: $k_{\\max} = \\frac{-10 + 20}{2} = 5 \\implies \\text{Price} = 1500$.</p>"
        }
      },
      {
        "type": "example",
        "title": {
          "ru": "2. Граничные задачи на Mean, Median и Unique Mode",
          "mix": "2. Граничные задачи: Mean, Median, Unique Mode",
          "en": "2. Extreme-Value Problems: Mean, Median, Unique Mode"
        },
        "content": {
          "ru": "<p><strong>Задача:</strong> Даны 5 натуральных чисел $a \\le b \\le c \\le d \\le e$. Среднее равно $12$, медиана $13$, единственная мода $15$. Найдите <strong>наименьшее</strong> возможное значение $a$.</p><ol><li>Сумма всех пяти чисел: $a + b + c + d + e = 5 \\cdot 12 = 60$.</li><li>Медиана (среднее по порядку число $c$) равна $13$.</li><li>Единственная мода — $15$, значит $15$ встречается минимум дважды. Так как $c = 13$, два числа справа должны быть $d = 15, e = 15$.</li><li>Чтобы сделать $a$ как можно <em>меньше</em>, нужно сделать $b$ как можно <em>больше</em>. Но $b \\le c = 13$, причём $b$ НЕ может быть равно $13$ (иначе чисел $13$ станет два, и $15$ перестанет быть <em>единственной</em> модой!). Значит максимум $b = 12$.</li><li>Считаем минимум: $a = 60 - (12 + 13 + 15 + 15) = 5$.</li></ol>",
          "mix": "<p>5 натуральных чисел $a \\le b \\le c \\le d \\le e$: Mean $= 12$ ($\\Sigma = 60$), Median $c = 13$, Unique Mode $= 15$. Найти $\\min(a)$:</p><ul><li>$d = e = 15$ (иначе мода не 15).</li><li>Чтобы минимизировать $a$, максимизируем $b$: $b < 13$ (иначе 13 станет второй модой!), значит $\\max(b) = 12$.</li><li>$\\min(a) = 60 - 12 - 13 - 15 - 15 = 5$.</li></ul>",
          "en": "<p>Five positive integers $a \\le b \\le c \\le d \\le e$ have mean $12$, median $13$, and a unique mode of $15$. Find the <strong>smallest</strong> possible value of $a$.</p><ol><li>Total sum $= 5 \\times 12 = 60$, and median $c = 13$.</li><li>Since $15$ is the unique mode, it appears at least twice: $d = 15, e = 15$.</li><li>To minimise $a$, we must maximise $b$. Since $b \\le 13$ and $b = 13$ would create a second mode, $\\max(b) = 12$.</li><li>Thus $\\min(a) = 60 - (12 + 13 + 15 + 15) = 5$.</li></ol>"
        }
      }
    ]
  },
  {
    "id": "w4x-ct-1",
    "subject": "CT",
    "topic": "TSA Mixed",
    "title": {
      "ru": "Практикум TSA & 9694: Принципы, Параллельная логика и Надёжность источников",
      "mix": "Практикум TSA & 9694: Principles, Parallel Reasoning & Source Credibility",
      "en": "Workshop (TSA & 9694): Principles, Parallel Reasoning & Source Credibility"
    },
    "readTime": "10 мин",
    "summary": {
      "ru": "Разбор 3 важных типов заданий из британских тестов (Oxford TSA и Cambridge 9694), которые часто встречаются на реальных экзаменах, + сквозной пример RAVEN.",
      "mix": "Разбор 3 ключевых механик из TSA и Cambridge 9694: Principles, Parallel Reasoning/Flaw и RAVEN (Source Credibility).",
      "en": "Mastering 3 high-frequency TSA & Cambridge 9694 question types: Principles, Parallel Reasoning/Flaw, and Source Credibility."
    },
    "sections": [
      {
        "type": "theory",
        "title": {
          "ru": "1. Поиск общего принципа (Principles)",
          "mix": "1. Поиск принципа (Principles)",
          "en": "1. Identifying Principles"
        },
        "content": {
          "ru": "<p>В вопросах на <strong>Principle</strong> нужно найти общее правило («закон»), на которое опирается конкретный совет или вывод автора.</p><p><strong>Пример:</strong> «Магазин ввёл штраф за возврат открытых наушников, но продажи упали, потому что покупатели боялись ошибиться с выбором. Лучше разрешить бесплатный возврат в течение 7 дней».</p><p><strong>Правильный принцип:</strong> «Правила возврата должны снижать риск покупателя, если это увеличивает общие продажи» (точно обобщает текст).<br><strong>Ловушка:</strong> «Компании обязаны всегда возвращать деньги за любой товар» — слишком категорично (<em>always / any</em>), в тексте речь шла только о стимулировании продаж.</p>",
          "mix": "<p><strong>Principle</strong> — общее правило, которое оправдывает вывод автора без добавления крайностей (<em>always, never, must in all cases</em>).</p><p><strong>Пример:</strong> Магазин теряет продажи из-за запрета возврата наушников → лучше разрешить возврат в течение 7 дней. Правильный принцип связывает снижение риска покупателя с ростом продаж, а не требует «всегда возвращать деньги за любой товар».</p>",
          "en": "<p>A <strong>Principle</strong> question asks for the general rule that justifies the specific conclusion in the passage.</p><p><strong>Rule of thumb:</strong> match the exact scope and reasoning of the author. Avoid options with extreme words like <em>always</em> or <em>all</em> unless the passage itself supports an unconditional rule.</p>"
        }
      },
      {
        "type": "example",
        "title": {
          "ru": "2. Параллельная логика (Parallel Reasoning / Parallel Flaw)",
          "mix": "2. Параллельная логика (Parallel Reasoning & Flaw)",
          "en": "2. Parallel Reasoning and Parallel Flaws"
        },
        "content": {
          "ru": "<p>Забудьте про тему (поезда, врачи, книги) — переведите аргумент в <strong>формулу из букв</strong>:</p><p><strong>Пример:</strong> «Все лицензированные пилоты прошли медосмотр ($A \\to B$). У Алии нет медосмотра ($\\neg B$), значит у неё нет лицензии ($\\neg A$)». Это <strong>верный контрапозитив</strong>.</p><p><strong>Типичная ошибка (Parallel Flaw):</strong> «Когда идёт дождь, трава мокрая ($A \\to B$). Трава мокрая ($B$), значит шёл дождь ($A$)». Ошибка: траву могли полить из шланга! В вариантах ответа ищите точно такой же «прыжок в обратную сторону» ($A \\to B$, дано $B$, вывод $A$).</p>",
          "mix": "<p>Игнорируйте сюжет — смотрите на скелет (буквы $A, B$):</p><ul><li><strong>Valid Contrapositive:</strong> $A \\to B$; $\\neg B \\implies \\neg A$.</li><li><strong>Affirming the Consequent (Flaw):</strong> $A \\to B$; $B \\implies A$ (трава мокрая $\\implies$ шёл дождь — хотя её могли полить!).</li></ul>",
          "en": "<p>Ignore the surface topic and map the argument into symbols:</p><ul><li><strong>Valid Contrapositive:</strong> All $A$ are $B$; not $B \\implies$ not $A$.</li><li><strong>Parallel Flaw (Affirming the Consequent):</strong> If $A$ then $B$; $B$ is true $\\implies A$ must be true (ignores alternative causes of $B$).</li></ul>"
        }
      },
      {
        "type": "example",
        "title": {
          "ru": "3. Надёжность свидетелей и источников (метод RAVEN)",
          "mix": "3. Надёжность источников — метод RAVEN (Cambridge 9694)",
          "en": "3. Evaluating Source Credibility (RAVEN Framework)"
        },
        "content": {
          "ru": "<p>Когда в задании сравнивают 4 свидетелей или экспертов, проверяйте 5 критериев <strong>RAVEN</strong>:</p><ul><li><strong>R — Reputation:</strong> репутация и проверка фактов (научный отчёт vs анонимный блог).</li><li><strong>A — Ability to observe:</strong> мог ли человек реально видеть событие (стоял рядом vs услышал от знакомого).</li><li><strong>V — Vested interest:</strong> личная выгода (директор строительной фирмы хвалит своё здание — конфликт интересов!).</li><li><strong>E — Expertise:</strong> профильная квалификация (инженер по безопасности vs случайный прохожий).</li><li><strong>N — Neutrality / Corroboration:</strong> отсутствие предвзятости и совпадение с независимыми данными.</li></ul>",
          "mix": "<p>Критерии оценки источника <strong>RAVEN</strong> (Cambridge 9694):</p><ul><li><strong>R (Reputation)</strong> — репутация;</li><li><strong>A (Ability to observe)</strong> — возможность лично наблюдать;</li><li><strong>V (Vested interest)</strong> — финансовая или личная заинтересованность (главная причина снижения доверия!);</li><li><strong>E (Expertise)</strong> — профильный опыт;</li><li><strong>N (Neutrality)</strong> — независимость от сторон спора.</li></ul>",
          "en": "<p>Use the <strong>RAVEN</strong> checklist to compare witness or source credibility:</p><ul><li><strong>R — Reputation:</strong> track record for accuracy.</li><li><strong>A — Ability to observe:</strong> direct witness vs hearsay.</li><li><strong>V — Vested interest:</strong> financial, political, or personal gain reduces reliability.</li><li><strong>E — Expertise:</strong> relevant professional qualification.</li><li><strong>N — Neutrality:</strong> absence of bias or emotional stake.</li></ul>"
        }
      },
      {
        "type": "example",
        "title": {
          "ru": "4. Сквозной пример RAVEN: четыре свидетеля моста",
          "mix": "4. RAVEN в действии: четыре свидетеля моста (сквозной разбор)",
          "en": "4. RAVEN End to End: Four Witnesses of a Bridge"
        },
        "content": {
          "ru": "<p><strong>Задача.</strong> Оценивается безопасность нового пешеходного моста. Чей отзыв НАИБОЛЕЕ надёжен?</p><ul><li>A) Гендиректор компании-подрядчика: «конструкция безупречна».</li><li>B) Анонимный пост в соцсети: «мост дрожит от ветра».</li><li>C) Отчёт независимого инженера-строителя после замеров нагрузки датчиками.</li><li>D) Опрос 30 местных жителей: нравится ли им дизайн моста.</li></ul><p><strong>Сквозной прогон по RAVEN:</strong></p><ul><li><strong>A</strong> — валится на <strong>V (Vested interest)</strong>: подрядчик хвалит собственный мост, конфликт интересов.</li><li><strong>B</strong> — нет <strong>R (Reputation)</strong>: аноним, проверять некого; нет и <strong>A (Ability to observe)</strong>: человек ничего не замерял.</li><li><strong>C</strong> — набирает максимум: <strong>E (Expertise)</strong> — профильный инженер; <strong>A</strong> — прямые замеры датчиками; <strong>N (Neutrality)</strong> — не связан с подрядчиком. <strong>Побеждает C.</strong></li><li><strong>D</strong> — не тот критерий: опрос про <em>дизайн</em>, а вопрос про <em>конструктивную безопасность</em>; ни экспертизы, ни наблюдений.</li></ul><p><strong>Вывод:</strong> прогоняй каждого свидетеля по всем пяти буквам и отмечай, на какой из них он валится. Побеждает тот, кто сочетает максимум <em>релевантных именно этому вопросу</em> критериев.</p>",
          "mix": "<p><strong>Задача:</strong> безопасность пешеходного моста; чей отзыв надёжнее? A) гендиректор подрядчика; B) анонимный пост; C) независимый инженер с замерами датчиков; D) опрос 30 жителей о дизайне.</p><p><strong>RAVEN end to end:</strong> A — <strong>V (vested interest)</strong>: хвалит свой мост; B — нет <strong>R</strong> (аноним) и нет <strong>A</strong> (ничего не замерял); C — <strong>E + A + N</strong>: профильная экспертиза, прямые наблюдения, нейтральность → победа; D — не тот критерий (дизайн ≠ безопасность конструкции).</p><p>Прогоняй каждого свидетеля по всем пяти буквам: выигрывает сочетающий максимум релевантных критериев.</p>",
          "en": "<p><strong>The task.</strong> Safety of a new pedestrian bridge is assessed. Whose review is the MOST reliable? A) the contractor's CEO calling the design flawless; B) an anonymous post about shaking; C) an independent engineer's report after sensor measurements; D) a poll of 30 locals about the design.</p><p><strong>RAVEN end to end:</strong> A fails on <strong>V (vested interest)</strong> — the contractor praises his own bridge; B has no <strong>R (reputation)</strong> (anonymous) and no <strong>A (ability to observe)</strong> (nothing was measured); C scores on <strong>E (expertise)</strong> + <strong>A</strong> + <strong>N (neutrality)</strong> — professional qualification, direct observation, no conflict of interest → C wins; D tests the wrong criterion (design, not structural safety).</p><p>Run every witness through all five letters and mark the one that knocks them down; the winner combines the most criteria relevant to this exact question.</p>"
        }
      }
    ]
  }
]);
  D.questions.push(...[
  {
    "id": "w4x-q-1",
    "subject": "Math",
    "topic": "Combinatorics",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Шесть студентов случайным образом садятся на шесть мест в один ряд. Какова вероятность того, что Алия и Борис НЕ окажутся на соседних местах?",
      "mix": "Six students sit at random in a row of 6 seats. What is the probability that Aliya and Boris do NOT sit next to each other?",
      "en": "Six students sit at random in a row of 6 seats. What is the probability that Aliya and Boris do NOT sit next to each other?"
    },
    "options": {
      "ru": [
        "A) $1/3$",
        "B) $1/2$",
        "C) $2/3$",
        "D) $5/6$",
        "E) $1/6$"
      ],
      "mix": [
        "A) $1/3$",
        "B) $1/2$",
        "C) $2/3$",
        "D) $5/6$",
        "E) $1/6$"
      ],
      "en": [
        "A) $1/3$",
        "B) $1/2$",
        "C) $2/3$",
        "D) $5/6$",
        "E) $1/6$"
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — вероятность, что они сядут рядом: $P = \\frac{5! \\cdot 2!}{6!} = \\frac{2}{6} = \\frac{1}{3}$. Значит, НЕ рядом: $1 - \\frac{1}{3} = \\frac{2}{3}$.",
        "mix": "C — $P(\\text{рядом}) = \\frac{5! \\cdot 2!}{6!} = \\frac{1}{3}$, поэтому $P(\\text{не рядом}) = 1 - \\frac{1}{3} = \\frac{2}{3}$.",
        "en": "C — $P(\\text{together}) = \\frac{5! \\cdot 2!}{6!} = \\frac{1}{3}$, so $P(\\text{not together}) = 1 - \\frac{1}{3} = \\frac{2}{3}$."
      },
      "distractors": {
        "ru": [
          "A — нашли вероятность того, что они сядут рядом, а не отдельно.",
          "D — забыли умножить на $2!$ (перестановку пары внутри блока)."
        ],
        "mix": [
          "A — вероятность сесть рядом, а не отдельно.",
          "D — забыли $2!$ внутри склеенного блока."
        ],
        "en": [
          "A — probability of sitting together rather than apart.",
          "D — forgot the $2!$ internal permutations of the pair."
        ]
      }
    }
  },
  {
    "id": "w4x-q-2",
    "subject": "Math",
    "topic": "Combinatorics",
    "difficulty": "hard",
    "isMock": true,
    "question": {
      "ru": "Сколько различных чётных четырёхзначных чисел без повторяющихся цифр можно составить из множества цифр $\\{0, 1, 2, 3, 4, 5\\}$?",
      "mix": "How many different 4-digit even numbers with no repeated digits can be formed from the set $\\{0, 1, 2, 3, 4, 5\\}$?",
      "en": "How many different 4-digit even numbers with no repeated digits can be formed from the set $\\{0, 1, 2, 3, 4, 5\\}$?"
    },
    "options": {
      "ru": [
        "A) $120$",
        "B) $144$",
        "C) $180$",
        "D) $156$",
        "E) $96$"
      ],
      "mix": [
        "A) $120$",
        "B) $144$",
        "C) $180$",
        "D) $156$",
        "E) $96$"
      ],
      "en": [
        "A) $120$",
        "B) $144$",
        "C) $180$",
        "D) $156$",
        "E) $96$"
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — делим на 2 случая по последней цифре: 1) в конце $0$: $5 \\cdot 4 \\cdot 3 \\cdot 1 = 60$; 2) в конце $2$ или $4$: $4 \\cdot 4 \\cdot 3 \\cdot 2 = 96$. Всего $60 + 96 = 156$.",
        "mix": "D — случай $0$ в конце: $5 \\cdot 4 \\cdot 3 = 60$; случай $2$ или $4$ в конце: $4 \\cdot 4 \\cdot 3 \\cdot 2 = 96$. Сумма: $60 + 96 = 156$.",
        "en": "D — split by the last digit: ends in $0$ gives $5 \\cdot 4 \\cdot 3 = 60$; ends in $2$ or $4$ gives $4 \\cdot 4 \\cdot 3 \\cdot 2 = 96$. Total $= 60 + 96 = 156$."
      },
      "distractors": {
        "ru": [
          "C — не учли, что $0$ не может стоять на первом месте ($5 \\cdot 4 \\cdot 3 \\cdot 3 = 180$).",
          "E — посчитали только числа, оканчивающиеся на $2$ или $4$, забыв $0$."
        ],
        "mix": [
          "C — разрешили $0$ на первом месте ($5 \\cdot 4 \\cdot 3 \\cdot 3$).",
          "E — забыли случай с $0$ на конце."
        ],
        "en": [
          "C — allowed $0$ as the leading digit.",
          "E — counted only numbers ending in $2$ or $4$, omitting $0$."
        ]
      }
    }
  },
  {
    "id": "w4x-q-3",
    "subject": "Math",
    "topic": "Combinatorics",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Из 5 мужчин и 4 женщин нужно сформировать делегацию из 3 человек так, чтобы в ней было как минимум 2 женщины. Сколькими способами это можно сделать?",
      "mix": "A committee of 3 people is to be chosen from 5 men and 4 women. How many committees contain at least 2 women?",
      "en": "A committee of 3 people is to be chosen from 5 men and 4 women. How many committees contain at least 2 women?"
    },
    "options": {
      "ru": [
        "A) $34$",
        "B) $30$",
        "C) $40$",
        "D) $64$",
        "E) $84$"
      ],
      "mix": [
        "A) $34$",
        "B) $30$",
        "C) $40$",
        "D) $64$",
        "E) $84$"
      ],
      "en": [
        "A) $34$",
        "B) $30$",
        "C) $40$",
        "D) $64$",
        "E) $84$"
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — два случая: (2Ж + 1М) или (3Ж + 0М). $\\binom{4}{2} \\cdot \\binom{5}{1} + \\binom{4}{3} \\cdot \\binom{5}{0} = 6 \\cdot 5 + 4 \\cdot 1 = 30 + 4 = 34$.",
        "mix": "A — $\\binom{4}{2} \\cdot \\binom{5}{1} + \\binom{4}{3} = 6 \\cdot 5 + 4 = 34$.",
        "en": "A — $\\binom{4}{2}\\binom{5}{1} + \\binom{4}{3}\\binom{5}{0} = 6 \\cdot 5 + 4 \\cdot 1 = 34$."
      },
      "distractors": {
        "ru": [
          "B — посчитали только «ровно 2 женщины», забыв вариант с 3 женщинами.",
          "E — общее число всех комитетов из 9 человек ($\\binom{9}{3} = 84$) без ограничения."
        ],
        "mix": [
          "B — учли только ровно 2 женщин.",
          "E — все $\\binom{9}{3} = 84$ комитеты без фильтра."
        ],
        "en": [
          "B — counted exactly 2 women, missing the 3-women case.",
          "E — total unconstrained committees $\\binom{9}{3} = 84$."
        ]
      }
    }
  },
  {
    "id": "w4x-q-4",
    "subject": "Math",
    "topic": "Combinatorics",
    "difficulty": "hard",
    "isMock": true,
    "question": {
      "ru": "Сколькими способами можно расставить на доске $6\\times 6$ одного белого короля и одного чёрного короля так, чтобы они НЕ били друг друга (то есть не стояли на соседних по стороне или диагонали клетках и не совпадали)?",
      "mix": "In how many ways can a white king and a black king be placed on a $6\\times 6$ chessboard so that they do NOT attack each other?",
      "en": "In how many ways can a white king and a black king be placed on a $6\\times 6$ chessboard so that they do NOT attack each other?"
    },
    "options": {
      "ru": [
        "A) $972$",
        "B) $1008$",
        "C) $520$",
        "D) $1080$",
        "E) $1040$"
      ],
      "mix": [
        "A) $972$",
        "B) $1008$",
        "C) $520$",
        "D) $1080$",
        "E) $1040$"
      ],
      "en": [
        "A) $972$",
        "B) $1008$",
        "C) $520$",
        "D) $1080$",
        "E) $1040$"
      ]
    },
    "correctIndex": 4,
    "explanation": {
      "correct": {
        "ru": "E — делим 36 клеток для белого короля на 3 зоны: 4 угла ($4 \\cdot 32 = 128$), 16 крайних ($16 \\cdot 30 = 480$) и 16 центральных ($16 \\cdot 27 = 432$). Сумма: $128 + 480 + 432 = 1040$.",
        "mix": "E — $4 \\cdot 32 + 16 \\cdot 30 + 16 \\cdot 27 = 128 + 480 + 432 = 1040$.",
        "en": "E — split the white king's 36 squares into 4 corners ($4 \\cdot 32 = 128$), 16 non-corner edges ($16 \\cdot 30 = 480$), and 16 interior squares ($16 \\cdot 27 = 432$). Total $= 1040$."
      },
      "distractors": {
        "ru": [
          "A — вычли 9 клеток для каждой из 36 позиций ($36 \\cdot 27 = 972$), не учтя углы и края.",
          "C — разделили на 2 (как для двух одинаковых королей)."
        ],
        "mix": [
          "A — взяли $36 \\cdot 27$, забыв про края и углы.",
          "C — разделили на 2, хотя короли разных цветов."
        ],
        "en": [
          "A — used $36 \\cdot 27$, forgetting fewer attacked squares on edges and corners.",
          "C — divided by 2, treating distinct white and black kings as identical."
        ]
      }
    }
  },
  {
    "id": "w4x-q-5",
    "subject": "Math",
    "topic": "Combinatorics",
    "difficulty": "hard",
    "isMock": true,
    "question": {
      "ru": "В круговом шахматном турнире каждый должен был сыграть с каждым по 1 партии. Один участник заболел и выбыл после 2 сыгранных партий, а остальные доиграли все партии между собой. Всего в турнире было сыграно $30$ партий. Сколько игроков начинало турнир?",
      "mix": "In a round-robin chess tournament (every player plays every other once), one player withdrew after playing 2 games, and the remaining players completed all their games. A total of $30$ games were played. How many players started?",
      "en": "In a round-robin chess tournament (every player plays every other once), one player withdrew after playing 2 games, and the remaining players completed all their games. A total of $30$ games were played. How many players started?"
    },
    "options": {
      "ru": [
        "A) $7$",
        "B) $8$",
        "C) $9$",
        "D) $10$",
        "E) $11$"
      ],
      "mix": [
        "A) $7$",
        "B) $8$",
        "C) $9$",
        "D) $10$",
        "E) $11$"
      ],
      "en": [
        "A) $7$",
        "B) $8$",
        "C) $9$",
        "D) $10$",
        "E) $11$"
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — 2 партии выбывшего не входят в круговой турнир оставшихся, поэтому они сыграли $\\frac{(n-1)(n-2)}{2} = 30 - 2 = 28$ партий. Значит $(n-1)(n-2) = 56 = 8 \\cdot 7 \\implies n - 1 = 8 \\implies n = 9$.",
        "mix": "C — $\\frac{(n-1)(n-2)}{2} + 2 = 30 \\implies (n-1)(n-2) = 56 = 8 \\cdot 7 \\implies n = 9$.",
        "en": "C — $\\frac{(n-1)(n-2)}{2} + 2 = 30 \\implies (n-1)(n-2) = 56 = 8 \\times 7 \\implies n - 1 = 8 \\implies n = 9$."
      },
      "distractors": {
        "ru": [
          "B — нашли $n - 1 = 8$ (число доигравших), забыв прибавить выбывшего игрока.",
          "A — спутали сумму партий с полным турниром $\\frac{n(n-1)}{2}$."
        ],
        "mix": [
          "B — это $n-1 = 8$, забыли добавить выбывшего игрока.",
          "A — неверно составили уравнение."
        ],
        "en": [
          "B — gave $n - 1 = 8$ (remaining players), forgetting the drop-out.",
          "A — miscalculated the round-robin formula."
        ]
      }
    }
  },
  {
    "id": "w4x-q-6",
    "subject": "Math",
    "topic": "Combinatorics",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "В коробке лежат 4 красных и 6 синих шаров. Наугад вынимают 2 шара одновременно (без возвращения). Какова вероятность того, что шары окажутся разного цвета?",
      "mix": "A box contains 4 red and 6 blue balls. Two balls are drawn at random without replacement. What is the probability that they are of different colours?",
      "en": "A box contains 4 red and 6 blue balls. Two balls are drawn at random without replacement. What is the probability that they are of different colours?"
    },
    "options": {
      "ru": [
        "A) $4/15$",
        "B) $8/15$",
        "C) $12/25$",
        "D) $2/5$",
        "E) $7/15$"
      ],
      "mix": [
        "A) $4/15$",
        "B) $8/15$",
        "C) $12/25$",
        "D) $2/5$",
        "E) $7/15$"
      ],
      "en": [
        "A) $4/15$",
        "B) $8/15$",
        "C) $12/25$",
        "D) $2/5$",
        "E) $7/15$"
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — число благоприятных пар: $4 \\cdot 6 = 24$. Всего пар из 10 шаров: $\\binom{10}{2} = 45$. Вероятность: $\\frac{24}{45} = \\frac{8}{15}$.",
        "mix": "B — $\\frac{4 \\cdot 6}{\\binom{10}{2}} = \\frac{24}{45} = \\frac{8}{15}$.",
        "en": "B — $\\frac{4 \\times 6}{\\binom{10}{2}} = \\frac{24}{45} = \\frac{8}{15}$."
      },
      "distractors": {
        "ru": [
          "A — забыли, что можно вытащить сначала красный-синий ИЛИ синий-красный ($4/15$ в 2 раза меньше).",
          "C — посчитали как с возвращением ($2 \\cdot \\frac{4}{10} \\cdot \\frac{6}{10} = \\frac{12}{25}$)."
        ],
        "mix": [
          "A — забыли умножить на 2 порядка вынимания.",
          "C — посчитали с возвращением шаров."
        ],
        "en": [
          "A — missed the second order (blue then red).",
          "C — computed with replacement instead of without replacement."
        ]
      }
    }
  },
  {
    "id": "w4x-q-7",
    "subject": "Math",
    "topic": "Optimization & Logic Math",
    "difficulty": "medium",
    "isMock": true,
    "question": {
      "ru": "Кинотеатр продаёт $200$ билетов на сеанс по цене $1000$ тг. На каждые $100$ тг повышения цены число проданных билетов падает на $10$. При какой цене билета выручка будет максимальной?",
      "mix": "A cinema sells $200$ tickets at $1000$ tenge each. For every $100$-tenge increase in price, $10$ fewer tickets are sold. What ticket price maximises total revenue?",
      "en": "A cinema sells $200$ tickets at $1000$ tenge each. For every $100$-tenge increase in price, $10$ fewer tickets are sold. What ticket price maximises total revenue?"
    },
    "options": {
      "ru": [
        "A) $1500$ тг",
        "B) $1400$ тг",
        "C) $1200$ тг",
        "D) $1600$ тг",
        "E) $2000$ тг"
      ],
      "mix": [
        "A) $1500$ tenge",
        "B) $1400$ tenge",
        "C) $1200$ tenge",
        "D) $1600$ tenge",
        "E) $2000$ tenge"
      ],
      "en": [
        "A) $1500$ tenge",
        "B) $1400$ tenge",
        "C) $1200$ tenge",
        "D) $1600$ tenge",
        "E) $2000$ tenge"
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — $R(k) = (1000 + 100k)(200 - 10k)$. Нули скобок: $k_1 = -10$, $k_2 = 20$. Середина: $k = \\frac{-10 + 20}{2} = 5$. Цена: $1000 + 500 = 1500$ тг.",
        "mix": "A — нули $(1000 + 100k)(200 - 10k)$: $k_1 = -10$, $k_2 = 20 \\implies k = 5 \\implies 1500$ тг.",
        "en": "A — $R(k) = (1000 + 100k)(200 - 10k)$ has roots $k_1 = -10$ and $k_2 = 20$. Midpoint $k = 5 \\implies 1000 + 500 = 1500$ tenge."
      },
      "distractors": {
        "ru": [
          "E — при $2000$ тг ($k=10$) продадут 100 билетов ($200\\,000$ тг), что меньше $1500 \\cdot 150 = 225\\,000$ тг.",
          "C — ошибка в знаке при нахождении вершины."
        ],
        "mix": [
          "E — даёт $200\\,000$ тг вместо максимальных $225\\,000$ тг.",
          "C — слишком маленькое повышение."
        ],
        "en": [
          "E — yields $200,000$ instead of the maximum $225,000$.",
          "C — sign error in the vertex formula."
        ]
      }
    }
  },
  {
    "id": "w4x-q-8",
    "subject": "Math",
    "topic": "Optimization & Logic Math",
    "difficulty": "hard",
    "isMock": true,
    "question": {
      "ru": "Даны 5 натуральных чисел. Их среднее арифметическое равно $12$, медиана равна $13$, а единственная мода равна $15$. Какое наименьшее значение может принимать самое маленькое из этих пяти чисел?",
      "mix": "Five positive integers have a mean of $12$, a median of $13$, and a unique mode of $15$. What is the smallest possible value of the least of these five numbers?",
      "en": "Five positive integers have a mean of $12$, a median of $13$, and a unique mode of $15$. What is the smallest possible value of the least of these five numbers?"
    },
    "options": {
      "ru": [
        "A) $1$",
        "B) $4$",
        "C) $5$",
        "D) $6$",
        "E) $7$"
      ],
      "mix": [
        "A) $1$",
        "B) $4$",
        "C) $5$",
        "D) $6$",
        "E) $7$"
      ],
      "en": [
        "A) $1$",
        "B) $4$",
        "C) $5$",
        "D) $6$",
        "E) $7$"
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — сумма $= 60$. Порядок: $a \\le b \\le 13 \\le 15 \\le 15$. Чтобы $15$ оставалось единственной модой, $b < 13$, значит $\\max(b) = 12$. Тогда $\\min(a) = 60 - 12 - 13 - 15 - 15 = 5$.",
        "mix": "C — $\\Sigma = 60$, справа $15, 15$, медиана $13$. $\\max(b) = 12$ (иначе 13 — вторая мода). $\\min(a) = 60 - 55 = 5$.",
        "en": "C — sum $= 60$, median $= 13$, and $15$ must appear at least twice ($15, 15$). Since $b < 13$ (to keep $15$ the unique mode), $\\max(b) = 12$, giving $\\min(a) = 60 - (12 + 13 + 15 + 15) = 5$."
      },
      "distractors": {
        "ru": [
          "B — получили бы при $b = 13$, но тогда $13$ и $15$ обе встречаются по 2 раза (мода не единственная).",
          "A — невозможно: сумма остальных 4 чисел не может быть $59$ при $b \\le 12$ и $d=e=15$."
        ],
        "mix": [
          "B — возникает при $b = 13$, но это нарушает единственность моды.",
          "A — нарушает условия медианы и моды."
        ],
        "en": [
          "B — requires $b = 13$, which creates a second mode ($13$).",
          "A — impossible under the median and mode constraints."
        ]
      }
    }
  },
  {
    "id": "w4x-q-9",
    "subject": "Math",
    "topic": "Optimization & Logic Math",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "Автомобиль проехал первую половину пути со скоростью $60$ км/ч, а вторую половину пути — со скоростью $40$ км/ч. Какова средняя скорость автомобиля на всём пути?",
      "mix": "A car travels the first half of a journey at $60$ km/h and the second half of the distance at $40$ km/h. What is its average speed for the entire journey?",
      "en": "A car travels the first half of a journey at $60$ km/h and the second half of the distance at $40$ km/h. What is its average speed for the entire journey?"
    },
    "options": {
      "ru": [
        "A) $48$ км/ч",
        "B) $50$ км/ч",
        "C) $52$ км/ч",
        "D) $45$ км/ч",
        "E) $46$ км/ч"
      ],
      "mix": [
        "A) $48$ km/h",
        "B) $50$ km/h",
        "C) $52$ km/h",
        "D) $45$ km/h",
        "E) $46$ km/h"
      ],
      "en": [
        "A) $48$ km/h",
        "B) $50$ km/h",
        "C) $52$ km/h",
        "D) $45$ km/h",
        "E) $46$ km/h"
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — при равных участках пути средняя скорость равна гармоническому среднему: $v_{\\text{ср}} = \\frac{2 \\cdot 60 \\cdot 40}{60 + 40} = \\frac{4800}{100} = 48$ км/ч.",
        "mix": "A — гармоническое среднее: $\\frac{2 \\cdot 60 \\cdot 40}{60 + 40} = 48$ km/h.",
        "en": "A — for equal distances, average speed is the harmonic mean: $\\frac{2 \\times 60 \\times 40}{60 + 40} = 48$ km/h."
      },
      "distractors": {
        "ru": [
          "B — ловушка! $50$ км/ч было бы, если бы машина ехала по половине времени, а не пути."
        ],
        "mix": [
          "B — среднее арифметическое верно только для равного времени, а не расстояния."
        ],
        "en": [
          "B — arithmetic mean trap; applies to equal time intervals, not equal distances."
        ]
      }
    }
  },
  {
    "id": "w4x-q-10",
    "subject": "Math",
    "topic": "Optimization & Logic Math",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "У фермера есть $40$ м сетки, чтобы огородить прямоугольный загон, примыкающий одной стороной к длинной стене сарая (вдоль стены сетка не нужна). Какова максимальная возможная площадь такого загона?",
      "mix": "A farmer has $40$ m of fencing to enclose a rectangular pen against a long barn wall (no fencing needed along the wall). What is the maximum possible area of the pen?",
      "en": "A farmer has $40$ m of fencing to enclose a rectangular pen against a long barn wall (no fencing needed along the wall). What is the maximum possible area of the pen?"
    },
    "options": {
      "ru": [
        "A) $100$ м$^2$",
        "B) $150$ м$^2$",
        "C) $160$ м$^2$",
        "D) $200$ м$^2$",
        "E) $400$ м$^2$"
      ],
      "mix": [
        "A) $100\\text{ m}^2$",
        "B) $150\\text{ m}^2$",
        "C) $160\\text{ m}^2$",
        "D) $200\\text{ m}^2$",
        "E) $400\\text{ m}^2$"
      ],
      "en": [
        "A) $100\\text{ m}^2$",
        "B) $150\\text{ m}^2$",
        "C) $160\\text{ m}^2$",
        "D) $200\\text{ m}^2$",
        "E) $400\\text{ m}^2$"
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — если две боковые стороны равны $x$, то параллельная стене сторона равна $40 - 2x$. Площадь $S(x) = x(40 - 2x)$. Нули: $0$ и $20$, вершина $x = 10 \\implies S = 10 \\cdot 20 = 200$ м$^2$.",
        "mix": "D — $S(x) = x(40 - 2x)$, вершина при $x = 10 \\implies 10 \\cdot 20 = 200\\text{ m}^2$.",
        "en": "D — $S(x) = x(40 - 2x)$ has roots $0$ and $20$, so maximum occurs at $x = 10 \\implies S = 10 \\times 20 = 200\\text{ m}^2$."
      },
      "distractors": {
        "ru": [
          "A — это квадрат $10\\times 10$ (если бы забор шёл со всех 4 сторон)."
        ],
        "mix": [
          "A — площадь квадрата, если бы стена не экономила 4-ю сторону."
        ],
        "en": [
          "A — assumes fencing on all 4 sides ($10 \\times 10$)."
        ]
      }
    }
  },
  {
    "id": "w4x-q-11",
    "subject": "Math",
    "topic": "Optimization & Logic Math",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "Четыре года назад сумма возрастов трёх братьев составляла $24$ года. Через сколько лет (считая от сегодняшнего дня) сумма их возрастов станет равна $60$ годам?",
      "mix": "Four years ago, the sum of the ages of three brothers was $24$. In how many years from today will the sum of their ages be $60$?",
      "en": "Four years ago, the sum of the ages of three brothers was $24$. In how many years from today will the sum of their ages be $60$?"
    },
    "options": {
      "ru": [
        "A) $6$",
        "B) $8$",
        "C) $10$",
        "D) $12$",
        "E) $20$"
      ],
      "mix": [
        "A) $6$",
        "B) $8$",
        "C) $10$",
        "D) $12$",
        "E) $20$"
      ],
      "en": [
        "A) $6$",
        "B) $8$",
        "C) $10$",
        "D) $12$",
        "E) $20$"
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — за 4 года каждый из 3 братьев стал старше на 4 года, значит сейчас сумма их возрастов: $24 + 3 \\cdot 4 = 36$. До $60$ не хватает $24$ лет на троих: $24 / 3 = 8$ лет.",
        "mix": "B — сейчас сумма $24 + 3 \\cdot 4 = 36$. Осталось добавить $60 - 36 = 24$ года на троих $\\implies 8$ лет.",
        "en": "B — today the sum is $24 + 3(4) = 36$. To reach $60$, we need $24$ more combined years, which takes $24 / 3 = 8$ years."
      },
      "distractors": {
        "ru": [
          "D — забыли умножить 4 года на 3 братьев ($24 + 4 = 28$, затем $32/3$ или ошибка расчёта)."
        ],
        "mix": [
          "D — забыли, что стареют все трое."
        ],
        "en": [
          "D — forgot to multiply the years elapsed by all 3 brothers."
        ]
      }
    }
  },
  {
    "id": "w4x-q-12",
    "subject": "Math",
    "topic": "Optimization & Logic Math",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Натуральное число $N$ при делении на $6$ даёт остаток $5$, а при делении на $4$ — остаток $3$. Какой остаток даст число $N$ при делении на $12$?",
      "mix": "A positive integer $N$ leaves a remainder of $5$ when divided by $6$, and a remainder of $3$ when divided by $4$. What is the remainder when $N$ is divided by $12$?",
      "en": "A positive integer $N$ leaves a remainder of $5$ when divided by $6$, and a remainder of $3$ when divided by $4$. What is the remainder when $N$ is divided by $12$?"
    },
    "options": {
      "ru": [
        "A) $1$",
        "B) $5$",
        "C) $7$",
        "D) $11$",
        "E) $9$"
      ],
      "mix": [
        "A) $1$",
        "B) $5$",
        "C) $7$",
        "D) $11$",
        "E) $9$"
      ],
      "en": [
        "A) $1$",
        "B) $5$",
        "C) $7$",
        "D) $11$",
        "E) $9$"
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — заметим, что $N + 1$ делится нацело и на $6$, и на $4$, то есть $N + 1$ кратно $\\text{НОК}(6, 4) = 12$. Значит $N = 12k - 1 = 12(k-1) + 11$, остаток равен $11$.",
        "mix": "D — $N + 1$ делится на $6$ и на $4 \\implies$ делится на $12 \\implies$ остаток $11$.",
        "en": "D — $N + 1$ is divisible by both $6$ and $4$, hence divisible by $\\text{lcm}(6, 4) = 12$. Thus $N$ leaves remainder $11$."
      },
      "distractors": {
        "ru": [
          "B — $5$ при делении на 4 даёт остаток 1, а не 3.",
          "C — $7$ при делении на 6 даёт остаток 1, а не 5."
        ],
        "mix": [
          "B, C — не удовлетворяют обоим остаткам."
        ],
        "en": [
          "B, C — fail to satisfy both remainder conditions."
        ]
      }
    }
  },
  {
    "id": "w4x-q-13",
    "subject": "CT",
    "topic": "TSA Mixed",
    "difficulty": "medium",
    "isMock": true,
    "question": {
      "ru": "Городской совет отменил бесплатную парковку в центре и направил все собранные средства на новые ночные автобусы. Хотя водители недовольны, число ночных поездок выросло на 40%, а пробки в центре снизились. Какой общий ПРИНЦИП лучше всего оправдывает решение совета?",
      "mix": "A city council ended free downtown parking and used the fees to fund new night buses. Although drivers complained, night transit trips rose by 40% and central congestion fell. Which principle BEST justifies the council's decision?",
      "en": "A city council ended free downtown parking and used the fees to fund new night buses. Although drivers complained, night transit trips rose by 40% and central congestion fell. Which principle BEST justifies the council's decision?"
    },
    "options": {
      "ru": [
        "A) Местные власти должны прислушиваться к мнению автовладельцев при планировании дорог.",
        "B) Бесплатную парковку необходимо запретить во всех жилых районах каждого города.",
        "C) Все виды общественного транспорта должны стать полностью бесплатными для населения.",
        "D) Политика, создающая неудобства для одной группы, оправдана, если она приносит измеримую пользу всему городу."
      ],
      "mix": [
        "A) Local authorities must always follow drivers' preferences when planning roads.",
        "B) Free parking must be banned in every residential district of every city.",
        "C) All forms of public transport should be made completely free for everyone.",
        "D) A policy that inconveniences one group is justified if it produces a measurable benefit for the wider city."
      ],
      "en": [
        "A) Local authorities must always follow drivers' preferences when planning roads.",
        "B) Free parking must be banned in every residential district of every city.",
        "C) All forms of public transport should be made completely free for everyone.",
        "D) A policy that inconveniences one group is justified if it produces a measurable benefit for the wider city."
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — точно обобщает логику текста: неудобство одной группы (водителей) оправдано измеримым эффектом для города (+40% поездок и меньше пробок).",
        "mix": "D — связывает компромисс (неудобство водителей) с измеримой выгодой для города.",
        "en": "D — captures the exact trade-off in the passage: inconveniencing one group (drivers) is justified by measurable city-wide gains."
      },
      "distractors": {
        "ru": [
          "A — противоречит решению совета.",
          "C, B — содержат крайние обобщения ('все виды', 'во всех районах'), которых нет в аргументе."
        ],
        "mix": [
          "A — противоречит решению совета.",
          "C, B — экстремальные слова ('all', 'every')."
        ],
        "en": [
          "A — opposes the council's decision.",
          "C, B — overgeneralise with extreme terms ('all', 'every')."
        ]
      }
    }
  },
  {
    "id": "w4x-q-14",
    "subject": "CT",
    "topic": "TSA Mixed",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "«Все сертифицированные врачи в этой клинике говорят на двух языках. Доктор Нурлан говорит только на одном языке. Следовательно, доктор Нурлан не является сертифицированным врачом этой клиники». Какое рассуждение имеет ТОЧНО ТАКУЮ ЖЕ логическую структуру?",
      "mix": "'All certified doctors in this clinic are bilingual. Dr Nurlan speaks only one language. Therefore, Dr Nurlan is not a certified doctor in this clinic.' Which argument has the EXACT SAME logical structure?",
      "en": "'All certified doctors in this clinic are bilingual. Dr Nurlan speaks only one language. Therefore, Dr Nurlan is not a certified doctor in this clinic.' Which argument has the EXACT SAME logical structure?"
    },
    "options": {
      "ru": [
        "A) Каждый участник клуба бега тренируется по утрам. Тимур никогда не бегает по утрам. Значит, Тимур не состоит в клубе бега.",
        "B) Все финалисты олимпиады получили дипломы. Сауле получила диплом. Значит, Сауле — финалист олимпиады.",
        "C) Некоторые студенты этого курса сдали тест досрочно. Марат — студент этого курса. Значит, Марат сдал тест досрочно.",
        "D) Ни один старый компьютер не поддерживает новую программу. Этот ноутбук новый. Значит, он поддерживает программу."
      ],
      "mix": [
        "A) Every member of the running club trains in the morning. Timur never runs in the morning. So Timur is not a member of the running club.",
        "B) All Olympiad finalists received certificates. Saule received a certificate. So Saule is an Olympiad finalist.",
        "C) Some students on this course passed early. Marat is on this course. So Marat passed early.",
        "D) No old computer runs the new software. This laptop is new. So it runs the software."
      ],
      "en": [
        "A) Every member of the running club trains in the morning. Timur never runs in the morning. So Timur is not a member of the running club.",
        "B) All Olympiad finalists received certificates. Saule received a certificate. So Saule is an Olympiad finalist.",
        "C) Some students on this course passed early. Marat is on this course. So Marat passed early.",
        "D) No old computer runs the new software. This laptop is new. So it runs the software."
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — точный верный контрапозитив: «Все A — это B; X не B → X не A».",
        "mix": "A — идентичная структура контрапозитива: All A are B; not B → not A.",
        "en": "A — identical valid contrapositive structure: All A are B; X is not B → X is not A."
      },
      "distractors": {
        "ru": [
          "B — ошибка подтверждения следствия (All A are B; B → A).",
          "C — ошибка перехода от 'Some' ко всем студентам.",
          "D — ошибка отрицания антецедента."
        ],
        "mix": [
          "B — affirming the consequent.",
          "C — invalid jump from 'Some'.",
          "D — denying the antecedent."
        ],
        "en": [
          "B — affirms the consequent (invalid).",
          "C — invalidly generalises from 'some'.",
          "D — denies the antecedent (invalid)."
        ]
      }
    }
  },
  {
    "id": "w4x-q-15",
    "subject": "CT",
    "topic": "TSA Mixed",
    "difficulty": "hard",
    "isMock": true,
    "question": {
      "ru": "«Если на сервере происходит сбой, сайт перестаёт открываться. Сейчас сайт не открывается, значит, на сервере произошёл сбой». В каком из вариантов допущена ТОЧНО ТАКАЯ ЖЕ логическая ошибка?",
      "mix": "'Whenever the server crashes, the website goes offline. Right now the website is offline, so the server must have crashed.' Which option commits the EXACT SAME logical flaw?",
      "en": "'Whenever the server crashes, the website goes offline. Right now the website is offline, so the server must have crashed.' Which option commits the EXACT SAME logical flaw?"
    },
    "options": {
      "ru": [
        "A) Если идёт сильный дождь, трава мокрая. Сейчас трава сухая, значит, сильного дождя не было.",
        "B) Если ученик списывал, работа аннулируется. Работа Даны аннулирована, значит, Дана списывала.",
        "C) Все кошки — млекопитающие. Все тигры — кошки. Значит, все тигры — млекопитающие.",
        "D) Ни один трамвай не ездит в полночь. Сейчас полночь, значит, трамваи не ходят."
      ],
      "mix": [
        "A) If it rains heavily, the grass gets wet. The grass is dry, so it did not rain heavily.",
        "B) If a student cheats, their paper is voided. Dana's paper was voided, so Dana must have cheated.",
        "C) All cats are mammals. All tigers are cats. So all tigers are mammals.",
        "D) No trams run at midnight. It is midnight, so no trams are running."
      ],
      "en": [
        "A) If it rains heavily, the grass gets wet. The grass is dry, so it did not rain heavily.",
        "B) If a student cheats, their paper is voided. Dana's paper was voided, so Dana must have cheated.",
        "C) All cats are mammals. All tigers are cats. So all tigers are mammals.",
        "D) No trams run at midnight. It is midnight, so no trams are running."
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — та же ошибка «подтверждения следствия» ($A \\to B$, дано $B$, вывод $A$): работу могли аннулировать и по другой причине (например, просроченный бланк), как и сайт мог не открываться из-за плановых работ.",
        "mix": "B — $A \\to B$, дано $B \\implies A$ (работу могли аннулировать и без списывания).",
        "en": "B — commits the identical flaw of affirming the consequent ($A \\to B$; $B \\implies A$), ignoring other causes for voiding a paper."
      },
      "distractors": {
        "ru": [
          "A, C, D — это логически верные рассуждения без ошибок."
        ],
        "mix": [
          "A, C, D — все три рассуждения логически верны."
        ],
        "en": [
          "A, C, D — all three are logically valid arguments."
        ]
      }
    }
  },
  {
    "id": "w4x-q-16",
    "subject": "CT",
    "topic": "TSA Mixed",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Оценивается безопасность нового пешеходного моста через трассу. Чей отзыв является НАИБОЛЕЕ надёжным согласно критериям оценки источников (RAVEN)?",
      "mix": "A town evaluates the safety of a new pedestrian bridge over a highway. Which source is MOST reliable for assessing its structural safety?",
      "en": "A town evaluates the safety of a new pedestrian bridge over a highway. Which source is MOST reliable for assessing its structural safety?"
    },
    "options": {
      "ru": [
        "A) Генеральный директор компании-подрядчика, построившей мост, уверяющий, что конструкция безупречна.",
        "B) Анонимный пост в соцсети о том, что мост дрожит от ветра.",
        "C) Отчёт независимого инженера-строителя, не связанного с подрядчиком, после замеров нагрузки датчиками.",
        "D) Опрос 30 местных жителей о том, нравится ли им дизайн моста."
      ],
      "mix": [
        "A) The CEO of the construction firm that built the bridge, claiming the design is flawless.",
        "B) An anonymous social-media post claiming the bridge shakes in the wind.",
        "C) A load-test report by an independent structural engineer with no ties to the contractor.",
        "D) A poll of 30 local residents on whether they like the bridge's appearance."
      ],
      "en": [
        "A) The CEO of the construction firm that built the bridge, claiming the design is flawless.",
        "B) An anonymous social-media post claiming the bridge shakes in the wind.",
        "C) A load-test report by an independent structural engineer with no ties to the contractor.",
        "D) A poll of 30 local residents on whether they like the bridge's appearance."
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — сочетает профильную экспертизу (Expertise), прямые измерения (Ability to observe) и отсутствие конфликта интересов (Neutrality / no Vested interest).",
        "mix": "C — есть Expertise, прямые замеры и нет Vested interest.",
        "en": "C — combines technical expertise, direct empirical testing, and independence (no vested interest)."
      },
      "distractors": {
        "ru": [
          "A — сильный конфликт интересов (vested interest).",
          "B — нет проверки репутации и экспертизы.",
          "D — оценивает дизайн, а не конструктивную безопасность."
        ],
        "mix": [
          "A — прямой vested interest.",
          "B — аноним без экспертизы.",
          "D — опрос о красоте, а не о безопасности."
        ],
        "en": [
          "A — strong vested interest.",
          "B — unverified anonymous claim without expertise.",
          "D — measures aesthetics, not structural safety."
        ]
      }
    }
  },
  {
    "id": "w4x-q-17",
    "subject": "CT",
    "topic": "TSA Mixed",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "«Переход школ полностью на планшеты снизит вес рюкзаков и сэкономит бумагу. Однако исследования показывают, что чтение длинных текстов с экрана ухудшает запоминание, а ремонт гаджетов обходится дорого. Поэтому школам следует использовать планшеты только для коротких заданий, сохранив бумажные учебники для основного чтения». Что является ГЛАВНЫМ выводом (Main Conclusion) аргумента?",
      "mix": "'Switching schools entirely to tablets would lighten backpacks and save paper. However, studies show screen reading reduces retention of long texts, and device repairs are costly. Therefore, schools should use tablets only for short drills while keeping printed textbooks for core reading.' What is the MAIN CONCLUSION?",
      "en": "'Switching schools entirely to tablets would lighten backpacks and save paper. However, studies show screen reading reduces retention of long texts, and device repairs are costly. Therefore, schools should use tablets only for short drills while keeping printed textbooks for core reading.' What is the MAIN CONCLUSION?"
    },
    "options": {
      "ru": [
        "A) Чтение с экрана снижает запоминание длинных текстов.",
        "B) Ремонт электронных устройств обходится образовательным учреждениям слишком дорого.",
        "C) Полный отказ от бумаги уменьшит вес школьных рюкзаков.",
        "D) Школам стоит применять планшеты лишь для коротких упражнений и оставить бумажные учебники для основного чтения."
      ],
      "mix": [
        "A) Reading long texts on screens reduces retention.",
        "B) Repairing digital devices is expensive for schools.",
        "C) Going completely paperless would make school backpacks lighter.",
        "D) Schools should use tablets only for short drills and keep printed textbooks for core reading."
      ],
      "en": [
        "A) Reading long texts on screens reduces retention.",
        "B) Repairing digital devices is expensive for schools.",
        "C) Going completely paperless would make school backpacks lighter.",
        "D) Schools should use tablets only for short drills and keep printed textbooks for core reading."
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — итоговая рекомендация после слова-индикатора «Поэтому» ('Therefore'), ради которой приведены плюсы и минусы.",
        "mix": "D — итоговая позиция после индикатора 'Therefore'.",
        "en": "D — the final recommendation introduced by 'Therefore', supported by the preceding pros and cons."
      },
      "distractors": {
        "ru": [
          "A, B — предпосылки (причины против полного перехода).",
          "C — уступка (контраргумент о плюсах планшетов)."
        ],
        "mix": [
          "A, B — premises; C — concession."
        ],
        "en": [
          "A, B — supporting premises; C — a conceded advantage."
        ]
      }
    }
  },
  {
    "id": "w4x-q-18",
    "subject": "CT",
    "topic": "TSA Mixed",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Студент ездит в университет на автобусе 5 дней в неделю (туда и обратно — 2 поездки в день) в течение 4-недельного семестра (20 учебных дней). Разовый билет стоит $120$ тг. Есть проездной на 7 дней за $1000$ тг (безлимитные поездки, действует 7 дней подряд) и проездной на 30 дней за $4200$ тг. Какой вариант оплаты самый дешёвый на весь 4-недельный период?",
      "mix": "A student takes the bus to university 5 days a week (2 rides per day) for a 4-week block (20 study days). A single ticket costs $120$ tenge. A 7-day unlimited pass costs $1000$ tenge, and a 30-day unlimited pass costs $4200$ tenge. What is the cheapest way to cover the 4 weeks?",
      "en": "A student takes the bus to university 5 days a week (2 rides per day) for a 4-week block (20 study days). A single ticket costs $120$ tenge. A 7-day unlimited pass costs $1000$ tenge, and a 30-day unlimited pass costs $4200$ tenge. What is the cheapest way to cover the 4 weeks?"
    },
    "options": {
      "ru": [
        "A) Покупать только разовые билеты ($4800$ тг)",
        "B) Купить четыре 7-дневных проездных ($4000$ тг)",
        "C) Купить один 30-дневный проездной ($4200$ тг)",
        "D) Купить три 7-дневных проездных и 5 дней ездить по разовым билетам ($4200$ тг)"
      ],
      "mix": [
        "A) Single tickets only ($4800$ tenge)",
        "B) Four 7-day passes ($4000$ tenge)",
        "C) One 30-day pass ($4200$ tenge)",
        "D) Three 7-day passes + 5 days of single tickets ($4200$ tenge)"
      ],
      "en": [
        "A) Single tickets only ($4800$ tenge)",
        "B) Four 7-day passes ($4000$ tenge)",
        "C) One 30-day pass ($4200$ tenge)",
        "D) Three 7-day passes + 5 days of single tickets ($4200$ tenge)"
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — 20 дней × 2 поездки = 40 поездок. Разовые билеты: $40 \\cdot 120 = 4800$ тг. Один 30-дневный: $4200$ тг. Четыре 7-дневных (на каждую из 4 недель): $4 \\cdot 1000 = 4000$ тг (самый дешёвый вариант!).",
        "mix": "B — разовые: $4800$; 30-дневный: $4200$; четыре 7-дневных: $4 \\cdot 1000 = 4000$ тг.",
        "en": "B — 40 rides cost $4800$ with singles, $4200$ with a 30-day pass, and only $4 \\times 1000 = 4000$ tenge with four 7-day passes."
      },
      "distractors": {
        "ru": [
          "A, C, D — дороже $4000$ тг."
        ],
        "mix": [
          "A, C, D — все дороже $4000$ тг."
        ],
        "en": [
          "A, C, D — all cost more than $4000$ tenge."
        ]
      }
    }
  }
]);
  D.openQuestions.push(...[
  {
    "id": "w4x-oq-1",
    "title": "City Transport: Free Student Bus Passes vs Discounted Rail Cards",
    "timeRecommendedMin": 12,
    "prompt": "A city council has a budget of 25 million tenge per year to improve student commuting and must choose ONE of two schemes.<br><br>\n      <table class=\"w-full text-sm border-collapse border border-slate-300 my-2\">\n        <thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-2 text-left\">Option</th><th class=\"border border-slate-300 p-2 text-left\">Cost</th><th class=\"border border-slate-300 p-2 text-left\">Expected Impact</th><th class=\"border border-slate-300 p-2 text-left\">Limitation / Risk</th></tr></thead>\n        <tbody>\n          <tr><td class=\"border border-slate-300 p-2\"><b>Option A:</b> Free off-peak bus passes for all university students</td><td class=\"border border-slate-300 p-2\">25M tenge/year</td><td class=\"border border-slate-300 p-2\">Available to 100% of 15,000 students. Survey: 70% say they would take buses more often.</td><td class=\"border border-slate-300 p-2\">Valid only between 10:00 and 16:00, whereas 80% of university classes start at 08:30 or 09:00.</td></tr>\n          <tr><td class=\"border border-slate-300 p-2\"><b>Option B:</b> 50% discount on peak-hour commuter rail passes</td><td class=\"border border-slate-300 p-2\">25M tenge/year</td><td class=\"border border-slate-300 p-2\">Valid during morning and evening rush hours. Pilot in one district showed a 35% drop in car drop-offs.</td><td class=\"border border-slate-300 p-2\">Rail stations reach only 30% of student residential areas; students still pay 50% of the fare.</td></tr>\n        </tbody>\n      </table>\n      Recommend ONE option and justify your decision using the 6-step rubric (20 marks tie-breaker).",
    "modelAnswer": "<b>Model Answer (20/20 structure):</b><br><br>\n      I recommend <b>Option B (a 50% discount on peak-hour commuter rail passes)</b>, because it directly helps students travel at the times they actually attend classes.<br><br>\n      First, Option B is valid during morning and evening rush hours and already achieved a real 35% drop in car drop-offs during a district pilot. Second, Option A's strongest-looking figure is weak when examined critically: although it covers 100% of 15,000 students and 70% said in a survey they would ride buses more, the pass is restricted to 10:00–16:00 while 80% of classes start at 08:30 or 09:00, meaning most students could not use it for their daily commute.<br><br>\n      A clear weakness of Option B is that rail lines reach only 30% of student residential areas, leaving 70% without rail access, and students must still pay half the fare. However, Option B is preferable because real behavioural change in a pilot outweighs an unverified survey about off-peak travel that clashes with class timetables.<br><br>\n      In conclusion, Option B delivers proven peak-hour relief for the same 25M tenge budget, whereas Option A pays for hours when most students are already in lectures."
  },
  {
    "id": "w4x-oq-2",
    "title": "Rural Healthcare: Mobile Clinics vs Telemedicine App",
    "timeRecommendedMin": 12,
    "prompt": "A regional health authority has 40 million tenge to improve medical access in remote villages and must select ONE option.<br><br>\n      <table class=\"w-full text-sm border-collapse border border-slate-300 my-2\">\n        <thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-2 text-left\">Option</th><th class=\"border border-slate-300 p-2 text-left\">Cost</th><th class=\"border border-slate-300 p-2 text-left\">Key Data</th><th class=\"border border-slate-300 p-2 text-left\">Limitation / Risk</th></tr></thead>\n        <tbody>\n          <tr><td class=\"border border-slate-300 p-2\"><b>Option A:</b> Two mobile diagnostic vans visiting 20 villages</td><td class=\"border border-slate-300 p-2\">40M tenge/year</td><td class=\"border border-slate-300 p-2\">Provides physical blood tests and ultrasound on site. Reaches 100% of elderly residents without requiring smartphones.</td><td class=\"border border-slate-300 p-2\">Each village is visited only once every 3 weeks; winter road closures may delay visits.</td></tr>\n          <tr><td class=\"border border-slate-300 p-2\"><b>Option B:</b> 24/7 video-consultation telemedicine app</td><td class=\"border border-slate-300 p-2\">40M tenge/year</td><td class=\"border border-slate-300 p-2\">Same-day doctor advice 365 days a year. Urban trial showed 85% patient satisfaction.</td><td class=\"border border-slate-300 p-2\">Only 55% of remote villages have stable 4G internet, and video calls cannot perform physical tests.</td></tr>\n        </tbody>\n      </table>\n      Recommend ONE option and justify your decision using the 6-step rubric (20 marks tie-breaker).",
    "modelAnswer": "<b>Model Answer (20/20 structure):</b><br><br>\n      I recommend <b>Option A (two mobile diagnostic vans visiting 20 villages)</b>, because it delivers physical healthcare to residents who cannot use online services.<br><br>\n      First, Option A provides on-site blood tests and ultrasound and reaches 100% of elderly residents without needing smartphones or internet access. Second, Option B's 85% satisfaction figure must be viewed critically: that trial took place in urban areas with fast internet, whereas only 55% of remote villages have stable 4G, meaning 45% of villages would be excluded from reliable video calls.<br><br>\n      A clear weakness of Option A is that each village is visited only once every three weeks, and severe winter weather could delay schedules, leaving urgent cases unaddressed between visits. Nevertheless, Option A is preferable because physical diagnostic tests detect conditions that video consultations cannot, and it does not depend on missing 4G infrastructure.<br><br>\n      In conclusion, Option A guarantees practical diagnostic coverage across all 20 villages for the same 40M tenge budget."
  },
  {
    "id": "w4x-oq-3",
    "title": "University Admissions: Take-Home Essay vs Proctored Logic Test",
    "timeRecommendedMin": 12,
    "prompt": "An admissions committee wants to add a fair screening step for 2,000 applicants and must choose ONE option.<br><br>\n      <table class=\"w-full text-sm border-collapse border border-slate-300 my-2\">\n        <thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-2 text-left\">Option</th><th class=\"border border-slate-300 p-2 text-left\">Cost & Time</th><th class=\"border border-slate-300 p-2 text-left\">Key Data</th><th class=\"border border-slate-300 p-2 text-left\">Limitation / Risk</th></tr></thead>\n        <tbody>\n          <tr><td class=\"border border-slate-300 p-2\"><b>Option A:</b> 1,000-word take-home motivation essay</td><td class=\"border border-slate-300 p-2\">Low software cost; 4 weeks of staff grading</td><td class=\"border border-slate-300 p-2\">Shows writing style and personal goals. Survey: 80% of applicants prefer take-home essays.</td><td class=\"border border-slate-300 p-2\">High risk of AI-generated text or paid tutors; subjective grading across markers.</td></tr>\n          <tr><td class=\"border border-slate-300 p-2\"><b>Option B:</b> 45-minute proctored online logic test</td><td class=\"border border-slate-300 p-2\">Moderate platform fee; instant auto-grading</td><td class=\"border border-slate-300 p-2\">Internal audit: logic scores correlated twice as strongly with first-year grades as essays did.</td><td class=\"border border-slate-300 p-2\">Penalises students with slow home internet or test anxiety under strict timing.</td></tr>\n        </tbody>\n      </table>\n      Recommend ONE option and justify your decision using the 6-step rubric (20 marks tie-breaker).",
    "modelAnswer": "<b>Model Answer (20/20 structure):</b><br><br>\n      I recommend <b>Option B (a 45-minute proctored online logic test)</b>, because it predicts university performance more accurately and prevents outside assistance.<br><br>\n      First, an internal audit showed that logic test scores correlated twice as strongly with first-year university grades as essays did, and instant auto-grading avoids four weeks of subjective staff marking. Second, Option A's 80% figure is weak when examined critically: applicant preference does not measure fairness or academic validity, and take-home essays carry a high risk of AI-generated writing or paid tutoring.<br><br>\n      A genuine drawback of Option B is that strict 45-minute online timing can unfairly penalise applicants with unstable home internet or high test anxiety. Even so, Option B is preferable because proctored testing ensures the work belongs to the applicant, and internet issues can be mitigated by offering test-centre slots.<br><br>\n      In conclusion, Option B provides an objective, fraud-resistant predictor of academic success."
  }
]);
})();
