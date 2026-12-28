/* ============================================================
   data/dec26_math_boost.js — Усиление под формат пробника Cardiff Dec26 (Math)
   3 углублённых конспекта + 18 задач-клонов (ru / mix / en, 5 вариантов A-E)
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= LESSONS (DEC26 MATH BOOST) =================
  D.lessons.push(
    {
      id: "d26m-lesson-1",
      subject: "Math",
      topic: "Mental Algebra",
      title: {
        ru: "Пробник Dec26: обратные функции f⁻¹(x), подстановки f(a+1), многоэтажные дроби и уравнения с дробями",
        mix: "Пробник Dec26: Inverse Functions f⁻¹(x), f(a+1) и f(a+1) − f(a), compound fractions и линейные уравнения с дробными коэффициентами",
        en: "Dec26 Mock Focus: Inverse Functions f⁻¹(x), Substitutions f(a+1), Compound Fractions & Fractional Equations"
      },
      readTime: "9 мин",
      summary: {
        ru: "Разбор 5 обязательных механик пробника: быстрый поиск f⁻¹(k) без лишней алгебры, подстановка f(a+1), её разность f(a+1) − f(a) по шагам, сворачивание многоэтажных дробей снизу вверх и линейные уравнения с дробными коэффициентами через НОК знаменателей.",
        mix: "Разбор механик пробника: быстрый поиск f⁻¹(k), подстановка f(a+1) и её разность f(a+1) − f(a), compound fractions снизу вверх и линейные уравнения с дробными коэффициентами (умножение на НОК).",
        en: "Step-by-step mastery of the Dec26 Mock mechanics: finding f⁻¹(k) directly, the substitutions f(a+1) and their difference f(a+1) − f(a), bottom-up simplification of compound fractions, and clearing fractional linear equations with the LCM."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Обратная функция f⁻¹(k) за 10 секунд",
            mix: "1. Inverse Function f⁻¹(k) за 10 секунд",
            en: "1. Finding f⁻¹(k) in 10 Seconds"
          },
          content: {
            ru: "<p>Если в задаче дана формула $f(x)$ и нужно найти число $f^{-1}(k)$ (как в №28 пробника), <strong>не обязательно выражать $f^{-1}(x)$ в общем виде</strong>.</p>" +
                "<p>Достаточно решить уравнение $f(x) = k$ относительно $x$ — найденный $x$ и есть ответ!</p>" +
                "<p><strong>Пример:</strong> Пусть $f(x) = \\frac{3x - 1}{x + 2}$. Найдите $f^{-1}(2)$.</p>" +
                "<p>Приравниваем: $\\frac{3x - 1}{x + 2} = 2 \\implies 3x - 1 = 2x + 4 \\implies x = 5$. Ответ: $5$.</p>",
            mix: "<p>Если нужно найти конкретное значение $f^{-1}(k)$ (как в №28 пробника), <strong>не трать время на поиск общей формулы $f^{-1}(x)$</strong>.</p>" +
                "<p>Просто реши $f(x) = k$ — найденный $x$ и будет значением $f^{-1}(k)$.</p>" +
                "<p><strong>Пример:</strong> $f(x) = \\frac{3x - 1}{x + 2}$, найти $f^{-1}(2)$. Решаем $\\frac{3x - 1}{x + 2} = 2 \\implies 3x - 1 = 2x + 4 \\implies x = 5$.</p>",
            en: "<p>When asked for a specific value $f^{-1}(k)$ (like #28 in the mock), <strong>you do not need to derive the full inverse formula $f^{-1}(x)$</strong>.</p>" +
                "<p>Simply solve $f(x) = k$ for $x$ — that value of $x$ is $f^{-1}(k)$.</p>" +
                "<p><strong>Example:</strong> Given $f(x) = \\frac{3x - 1}{x + 2}$, find $f^{-1}(2)$. Solve $\\frac{3x - 1}{x + 2} = 2 \\implies 3x - 1 = 2x + 4 \\implies x = 5$.</p>"
          }
        },
        {
          type: "example",
          title: {
            ru: "2. Подстановка f(a + 1) и многоэтажные дроби",
            mix: "2. Подстановка f(a + 1) и compound fractions",
            en: "2. Substitutions f(a + 1) & Compound Fractions"
          },
          content: {
            ru: "<p><strong>Правило скобок для $f(a+1)$:</strong> везде, где в формуле стоит $x$, ставь <strong>$(a+1)$ в скобках</strong>. Например, если $f(x) = x^2 - 3x$, то:</p>" +
                "<p>$f(a+1) = (a+1)^2 - 3(a+1) = a^2 + 2a + 1 - 3a - 3 = a^2 - a - 2$.</p>" +
                "<p><strong>Разность $f(a+1) - f(a)$ по шагам (тип задачи №16):</strong> подставь $(a+1)$ вместо каждого $x$, отдельно выпиши $f(a)$, вычти его и приведи подобные (combine like terms). Например, $f(x) = 2x^2 - 5x + 1$:</p>" +
                "<p>$f(a+1) = 2(a+1)^2 - 5(a+1) + 1 = 2a^2 + 4a + 2 - 5a - 4 = 2a^2 - a - 2$;</p>" +
                "<p>$f(a+1) - f(a) = (2a^2 - a - 2) - (2a^2 - 5a + 1) = -a - 2 + 5a - 1 = 4a - 3$ — квадратичные члены $2a^2$ взаимно уничтожились, ответ линеен по $a$.</p>" +
                "<p><strong>Многоэтажные дроби (№13):</strong> сворачивай строго <strong>снизу вверх</strong> по одному этажу за шаг. Не перескакивай через знак деления, пока знаменатель не стал одной дробью $\\frac{A}{B}$.</p>" +
                "<p><strong>Пример сворачивания:</strong> $\\frac{1}{1 + \\frac{1}{2 + \\frac{1}{3}}}$: нижний этаж $2 + \\frac{1}{3} = \\frac{7}{3}$; следующий этаж $1 + \\frac{3}{7} = \\frac{10}{7}$; финальный переворот $\\frac{1}{10/7} = \\frac{7}{10}$.</p>",
            mix: "<p><strong>Правило скобок для $f(a+1)$:</strong> заменяй каждый $x$ на $(a+1)$ в скобках, чтобы не потерять минусы и квадраты.</p>" +
                "<p>Если $f(x) = x^2 - 3x$, то $f(a+1) = (a+1)^2 - 3(a+1) = a^2 - a - 2$.</p>" +
                "<p><strong>Разность $f(a+1) - f(a)$ по шагам:</strong> подставь $(a+1)$, выпиши $f(a)$, вычти и приведи подобные. Для $f(x) = 2x^2 - 5x + 1$: $f(a+1) = 2(a+1)^2 - 5(a+1) + 1 = 2a^2 - a - 2$, значит $f(a+1) - f(a) = (2a^2 - a - 2) - (2a^2 - 5a + 1) = 4a - 3$ — члены $2a^2$ сокращаются.</p>" +
                "<p><strong>Compound fractions:</strong> сворачивай строго <strong>снизу вверх</strong>, превращая каждый уровень в одну дробь $\\frac{A}{B}$, прежде чем переворачивать.</p>" +
                "<p><strong>Пример:</strong> $\\frac{1}{1 + \\frac{1}{2 + \\frac{1}{3}}}$: $2 + \\frac{1}{3} = \\frac{7}{3} \\implies 1 + \\frac{3}{7} = \\frac{10}{7} \\implies \\frac{1}{10/7} = \\frac{7}{10}$.</p>",
            en: "<p><strong>Bracket rule for $f(a+1)$:</strong> replace every $x$ with $(a+1)$ inside parentheses so signs and squares are never lost.</p>" +
                "<p>If $f(x) = x^2 - 3x$, then $f(a+1) = (a+1)^2 - 3(a+1) = a^2 - a - 2$.</p>" +
                "<p><strong>The difference $f(a+1) - f(a)$, step by step (the #16 pattern):</strong> substitute $(a+1)$ for every $x$, write $f(a)$ down separately, subtract it, and combine like terms. For $f(x) = 2x^2 - 5x + 1$: $f(a+1) = 2(a+1)^2 - 5(a+1) + 1 = 2a^2 + 4a + 2 - 5a - 4 = 2a^2 - a - 2$, so $f(a+1) - f(a) = (2a^2 - a - 2) - (2a^2 - 5a + 1) = 4a - 3$ — the quadratic terms $2a^2$ cancel each other, leaving an answer linear in $a$.</p>" +
                "<p><strong>Compound fractions:</strong> simplify strictly <strong>from bottom to top</strong>, turning each denominator into a single fraction $\\frac{A}{B}$ before inverting.</p>" +
                "<p><strong>Worked unwinding:</strong> $\\frac{1}{1 + \\frac{1}{2 + \\frac{1}{3}}}$: bottom floor $2 + \\frac{1}{3} = \\frac{7}{3}$; next floor $1 + \\frac{3}{7} = \\frac{10}{7}$; final flip $\\frac{1}{10/7} = \\frac{7}{10}$.</p>"
          }
        },
        {
          type: "example",
          title: {
            ru: "3. Линейное уравнение с дробными коэффициентами (№19)",
            mix: "3. Линейное уравнение с дробными коэффициентами (умножение на НОК)",
            en: "3. Linear Equations with Fractional Coefficients (Clear by the LCM)"
          },
          content: {
            ru: "<p><strong>Приём:</strong> если в уравнении дроби с числовыми знаменателями, умножь <strong>обе части</strong> на наименьшее общее кратное (НОК) знаменателей — дроби исчезают за один шаг, и остаётся обычное линейное уравнение.</p>" +
                "<p><strong>Пример (тип задачи №19):</strong> $\\frac{2x - 1}{3} - \\frac{x + 2}{4} = 1$. НОК(3, 4) = 12. Умножаем обе части на 12: $4(2x - 1) - 3(x + 2) = 12$.</p>" +
                "<p>Раскрываем скобки, следим за минусом: $8x - 4 - 3x - 6 = 12 \\implies 5x - 10 = 12 \\implies 5x = 22 \\implies x = \\frac{22}{5}$.</p>" +
                "<p><strong>Ловушка:</strong> правая часть тоже умножается на 12 (единица превращается в 12), а $-3(x + 2)$ даёт $-3x - 6$, а не $-3x + 6$.</p>",
            mix: "<p><strong>Приём:</strong> дроби с числовыми знаменателями — умножь <strong>обе части</strong> на НОК (LCM) знаменателей, и дроби исчезнут за один шаг.</p>" +
                "<p><strong>Пример:</strong> $\\frac{2x - 1}{3} - \\frac{x + 2}{4} = 1$. НОК(3, 4) = 12: $4(2x - 1) - 3(x + 2) = 12 \\implies 8x - 4 - 3x - 6 = 12 \\implies 5x = 22 \\implies x = \\frac{22}{5}$.</p>" +
                "<p><strong>Ловушка:</strong> правая часть тоже умножается на 12, а $-3(x + 2) = -3x - 6$, а не $-3x + 6$.</p>",
            en: "<p><strong>Trick:</strong> when an equation carries fractions with numeric denominators, multiply <strong>both sides</strong> by the least common multiple (LCM) of those denominators — the fractions vanish in one step and an ordinary linear equation remains.</p>" +
                "<p><strong>Example:</strong> $\\frac{2x - 1}{3} - \\frac{x + 2}{4} = 1$. The LCM of 3 and 4 is 12, so $4(2x - 1) - 3(x + 2) = 12 \\implies 8x - 4 - 3x - 6 = 12 \\implies 5x = 22 \\implies x = \\frac{22}{5}$.</p>" +
                "<p><strong>Trap:</strong> the right-hand side gets multiplied by 12 as well (the one becomes twelve), and $-3(x + 2)$ becomes $-3x - 6$, never $-3x + 6$.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "4. Ловушка систем с корнями (№16)",
            mix: "4. Ловушка систем с корнями (№16)",
            en: "4. Trap in Radical Systems (#16)"
          },
          content: {
            ru: "<p>В системах вида $\\sqrt{x} + \\sqrt{y} = 7$ и $x - y = 21$ не возводи первое уравнение в квадрат!</p>" +
                "<p>Разложи второе уравнение как разность квадратов: $x - y = (\\sqrt{x} - \\sqrt{y})(\\sqrt{x} + \\sqrt{y}) = 21$.</p>" +
                "<p>Сразу получаем $\\sqrt{x} - \\sqrt{y} = \\frac{21}{7} = 3$. Складываем с первым: $2\\sqrt{x} = 10 \\implies \\sqrt{x} = 5 \\implies x = 25, y = 4$.</p>",
            mix: "<p>В системах вида $\\sqrt{x} + \\sqrt{y} = 7$ и $x - y = 21$ <strong>не возводи в квадрат</strong>!</p>" +
                "<p>Используй разность квадратов: $x - y = (\\sqrt{x} - \\sqrt{y})(\\sqrt{x} + \\sqrt{y}) = 21 \\implies \\sqrt{x} - \\sqrt{y} = 3$.</p>" +
                "<p>Дальше устно: $2\\sqrt{x} = 10 \\implies x = 25, y = 4$.</p>",
            en: "<p>For systems like $\\sqrt{x} + \\sqrt{y} = 7$ and $x - y = 21$, <strong>do not square the first equation</strong>.</p>" +
                "<p>Factor the second equation as a difference of squares: $x - y = (\\sqrt{x} - \\sqrt{y})(\\sqrt{x} + \\sqrt{y}) = 21 \\implies \\sqrt{x} - \\sqrt{y} = 3$.</p>" +
                "<p>Adding gives $2\\sqrt{x} = 10 \\implies x = 25, y = 4$ in seconds.</p>"
          }
        }
      ]
    },
    {
      id: "d26m-lesson-2",
      subject: "Math",
      topic: "Quick Math Wins",
      title: {
        ru: "Пробник Dec26: Разность 4-х степеней, кубы, дроби с x, y и сложные проценты",
        mix: "Пробник Dec26: x⁴-y⁴, кубы, сокращение дробей и сложные проценты",
        en: "Dec26 Mock Focus: x⁴-y⁴, Cubes, Two-Variable Fractions & Compound Percentages"
      },
      readTime: "8 мин",
      summary: {
        ru: "Быстрые алгебраические шаблоны из номеров №4, №7, №8, №10 и №14 пробника, плюс тождество для куба суммы и два повышения процента подряд: счёт без калькулятора за 20–30 секунд.",
        mix: "Алгебраические шаблоны №4, №7, №8, №10 и №14 пробника, тождество x³ + 1/x³ и два повышения процента подряд: решаем без калькулятора за 20–30 секунд.",
        en: "No-calculator algebraic shortcuts matching #4, #7, #8, #10, and #14 of the Dec26 Mock, plus the cube-of-a-sum identity and two consecutive percentage increases."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Главные формулы быстрого счёта",
            mix: "1. Главные формулы быстрого счёта",
            en: "1. Core No-Calculator Shortcuts"
          },
          content: {
            ru: "<ul>" +
                "<li><strong>Разность 4-х степеней:</strong> $a^4 - b^4 = (a^2 - b^2)(a^2 + b^2) = (a-b)(a+b)(a^2+b^2)$. Никогда не возводи в 4-ю степень в лоб!</li>" +
                "<li><strong>Разность кубов симметричных скобок (№10):</strong> $(x+a)^3 - (x-a)^3 = 2a(3x^2 + a^2)$. Для $a=1$: $(x+1)^3 - (x-1)^3 = 6x^2 + 2$.</li>" +
                "<li><strong>Куб суммы (тип задачи «найдите $x^3 + \\frac{1}{x^3}$»):</strong> $x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right)$ — куб раскрывать не нужно, подставь известное $x + \\frac{1}{x}$ (разбор в §3).</li>" +
                "<li><strong>Сложные проценты в 2 шага (№4):</strong> если цена дважды менялась на $+p\\%$ и $-q\\%$, итоговый множитель равен $(1 + 0{,}01p)(1 - 0{,}01q)$; если оба изменения — повышения, множитель $(1 + 0{,}01p)(1 + 0{,}01q)$. Проценты <strong>нельзя просто складывать</strong>!</li>" +
                "</ul>",
            mix: "<ul>" +
                "<li><strong>Разность 4-х степеней:</strong> $a^4 - b^4 = (a-b)(a+b)(a^2+b^2)$.</li>" +
                "<li><strong>Кубы вида $(x+1)^3 - (x-1)^3$:</strong> всегда равно $6x^2 + 2$ (нечётные степени с $x$ взаимно уничтожаются).</li>" +
                "<li><strong>Куб суммы:</strong> $x^3 + \\frac{1}{x^3} = (x + \\frac{1}{x})^3 - 3(x + \\frac{1}{x})$ — подставляй известное значение, не раскрывая куб (разбор в §3).</li>" +
                "<li><strong>Compound percentages (№4):</strong> рост на $+20\\%$, затем падение на $-20\\%$ даёт $1{,}2 \\times 0{,}8 = 0{,}96$ (итого $-4\\%$, а не $0\\%$); два повышения подряд — множители тоже перемножаются: $+15\\%$ затем $+20\\%$ дают $1{,}15 \\times 1{,}20 = 1{,}38$ (рост $+38\\%$, а не $+35\\%$).</li>" +
                "</ul>",
            en: "<ul>" +
                "<li><strong>Difference of 4th powers:</strong> $a^4 - b^4 = (a-b)(a+b)(a^2+b^2)$. Never compute 4th powers directly.</li>" +
                "<li><strong>Symmetric cube difference:</strong> $(x+1)^3 - (x-1)^3 = 6x^2 + 2$ (even powers of $x$ cancel out).</li>" +
                "<li><strong>Cube of a sum:</strong> $x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right)$ — substitute the known value of $x + \\frac{1}{x}$ instead of expanding the cube (worked example in section 3).</li>" +
                "<li><strong>Compound percentages:</strong> a $+20\\%$ rise followed by a $-20\\%$ drop gives $1.2 \\times 0.8 = 0.96$ (net $-4\\%$, never $0\\%$); two increases in a row multiply their factors too: $+15\\%$ then $+20\\%$ gives $1.15 \\times 1.20 = 1.38$ (a net $+38\\%$, never $+35\\%$).</li>" +
                "</ul>"
          }
        },
        {
          type: "example",
          title: {
            ru: "2. Сокращение дробей с двумя переменными (№14)",
            mix: "2. Сокращение дробей с x и y (№14)",
            en: "2. Simplifying Two-Variable Fractions (#14)"
          },
          content: {
            ru: "<p><strong>Пример:</strong> Упростите $\\frac{x^2 - 4y^2}{x^2 + 4xy + 4y^2}$.</p>" +
                "<p>Числитель: $(x - 2y)(x + 2y)$. Знаменатель: $(x + 2y)^2$.</p>" +
                "<p>Сокращаем $(x + 2y)$ и получаем $\\frac{x - 2y}{x + 2y}$. Совет: если забыла формулу, подставь $x=3, y=1$ и проверь варианты!</p>",
            mix: "<p><strong>Пример:</strong> $\\frac{x^2 - 4y^2}{x^2 + 4xy + 4y^2} = \\frac{(x - 2y)(x + 2y)}{(x + 2y)^2} = \\frac{x - 2y}{x + 2y}$.</p>" +
                "<p><strong>Лайфхак проверки:</strong> подставь простые числа (например, $x=3, y=1$) в условие и сравни с вариантами A–E.</p>",
            en: "<p><strong>Example:</strong> $\\frac{x^2 - 4y^2}{x^2 + 4xy + 4y^2} = \\frac{(x - 2y)(x + 2y)}{(x + 2y)^2} = \\frac{x - 2y}{x + 2y}$.</p>" +
                "<p><strong>Sanity check:</strong> plug in small numbers (e.g. $x=3, y=1$) into the expression and match against options A–E.</p>"
          }
        },
        {
          type: "example",
          title: {
            ru: "3. Куб суммы и два повышения подряд",
            mix: "3. Куб суммы и два повышения подряд (разборы)",
            en: "3. The Cube of a Sum & Two Consecutive Increases (Worked)"
          },
          content: {
            ru: "<p><strong>Куб суммы (тип задачи «найдите $x^3 + \\frac{1}{x^3}$»):</strong> если $x + \\frac{1}{x} = 4$, то по тождеству $x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right)$ получаем $4^3 - 3 \\cdot 4 = 64 - 12 = 52$. Сам $x$ искать не нужно — тождество работает сразу!</p>" +
                "<p><strong>Два повышения процента подряд:</strong> цену подняли на $15\\%$, затем ещё на $20\\%$. Итоговый множитель: $1{,}15 \\times 1{,}20 = 1{,}38$, то есть рост на $38\\%$ (а не $15 + 20 = 35\\%$). Зеркальная задача: если новая цена $552{,}000$, то старая равна $552{,}000 / 1{,}38 = 400{,}000$ (проверка: $138 \\times 4 = 552$).</p>",
            mix: "<p><strong>Куб суммы:</strong> дано $x + \\frac{1}{x} = 4$, найти $x^3 + \\frac{1}{x^3}$. Тождество: $x^3 + \\frac{1}{x^3} = (x + \\frac{1}{x})^3 - 3(x + \\frac{1}{x}) = 4^3 - 3 \\cdot 4 = 64 - 12 = 52$ — сам $x$ не нужен!</p>" +
                "<p><strong>Два повышения подряд:</strong> $+15\\%$, затем $+20\\%$ — итоговый множитель $1{,}15 \\times 1{,}20 = 1{,}38$ (рост $+38\\%$, а не $+35\\%$). Обратно: новая цена $552{,}000 \\implies$ старая $552{,}000 / 1{,}38 = 400{,}000$.</p>",
            en: "<p><strong>Cube of a sum (the find-$x^3 + \\frac{1}{x^3}$ pattern):</strong> if $x + \\frac{1}{x} = 4$, then the identity $x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right)$ gives $4^3 - 3 \\cdot 4 = 64 - 12 = 52$ — you never need $x$ itself.</p>" +
                "<p><strong>Two percentage increases in a row:</strong> a price rises by $15\\%$ and then by another $20\\%$. The combined factor is $1.15 \\times 1.20 = 1.38$, a net $+38\\%$ (never $15 + 20 = 35\\%$). The mirror task: a new price of $552{,}000$ means the old one was $552{,}000 / 1.38 = 400{,}000$ (check: $138 \\times 4 = 552$).</p>"
          }
        }
      ]
    },
    {
      id: "d26m-lesson-3",
      subject: "Math",
      topic: "Inequalities & Modulus",
      title: {
        ru: "Пробник Dec26: Логарифмические неравенства (основание < 1) и модули",
        mix: "Пробник Dec26: Log Inequalities (base < 1) & Modulus Equations",
        en: "Dec26 Mock Focus: Log Inequalities (Base < 1) & Modulus Equations"
      },
      readTime: "8 мин",
      summary: {
        ru: "Две самые дорогие ловушки №15, №22 и №23 пробника: забытое ОДЗ в логарифмах с основанием 1/2 и проверка знака правой части в модулях. Плюс замена $t = 2^x$ (ответ записываем для $x$!) и смена основания $\\log_4 x = \\frac{1}{2}\\log_2 x$.",
        mix: "Ловушки №15, №22 и №23 пробника: ОДЗ + разворот знака при основании < 1 и модули в степенях; замена $t = 2^x$ и смена основания $\\log_4 x = \\frac{1}{2}\\log_2 x$.",
        en: "Avoiding the two costliest errors in #15, #22, and #23: domain restrictions in base < 1 log inequalities and extraneous roots in modulus equations — plus the substitution $t = 2^x$ (the answer is written for $x$!) and the base change $\\log_4 x = \\frac{1}{2}\\log_2 x$."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Чек-лист логарифмического неравенства (№23)",
            mix: "1. Чек-лист Log Inequality (№23)",
            en: "1. Log Inequality Checklist (#23)"
          },
          content: {
            ru: "<p>Для $\\log_{1/2}(f(x)) > c$ делай <strong>ровно два шага</strong>:</p>" +
                "<ol>" +
                "<li><strong>ОДЗ:</strong> $f(x) > 0$ (строго больше нуля!).</li>" +
                "<li><strong>Разворот знака:</strong> так как основание $\\frac{1}{2} < 1$, при снятии логарифма знак неравенства <strong>переворачивается</strong>: $f(x) < \\left(\\frac{1}{2}\\right)^c$.</li>" +
                "</ol>" +
                "<p>Пересечение двух условий даёт $0 < f(x) < \\left(\\frac{1}{2}\\right)^c$.</p>",
            mix: "<p>Для $\\log_{1/2}(f(x)) > c$ выполняй 2 шага одновременно:</p>" +
                "<ol>" +
                "<li><strong>Domain (ОДЗ):</strong> $f(x) > 0$.</li>" +
                "<li><strong>Flip the sign:</strong> основание $\\frac{1}{2} < 1 \\implies$ знак меняется на противоположный: $f(x) < \\left(\\frac{1}{2}\\right)^c$.</li>" +
                "</ol>" +
                "<p>Итог: $0 < f(x) < \\left(\\frac{1}{2}\\right)^c$.</p>",
            en: "<p>For $\\log_{1/2}(f(x)) > c$, always combine two conditions:</p>" +
                "<ol>" +
                "<li><strong>Domain:</strong> $f(x) > 0$ (strictly positive).</li>" +
                "<li><strong>Flip the inequality:</strong> since the base $\\frac{1}{2} < 1$, reversing the log gives $f(x) < \\left(\\frac{1}{2}\\right)^c$.</li>" +
                "</ol>" +
                "<p>Combined: $0 < f(x) < \\left(\\frac{1}{2}\\right)^c$.</p>"
          }
        },
        {
          type: "theory",
          title: {
            ru: "2. Посторонние корни в модулях (№15 и №22)",
            mix: "2. Посторонние корни в модулях (№15, №22)",
            en: "2. Extraneous Roots in Modulus Equations (#15, #22)"
          },
          content: {
            ru: "<p><strong>В показательном уравнении</strong> $9^{|x-1|} = 3^{x+2}$ получаем $2|x-1| = x+2$. Обязательно проверь правую часть: $x+2 \\ge 0 \\implies x \\ge -2$.</p>" +
                "<p><strong>В квадратном уравнении с модулем</strong> $|x^2 - 5x + 4| = 4$: при раскрытии с минусом $x^2 - 5x + 4 = -4 \\implies x^2 - 5x + 8 = 0$. Здесь $\\Delta = 25 - 32 < 0$, поэтому корней нет — остаются только корни от $+4$!</p>",
            mix: "<p><strong>Показательное с модулем:</strong> $9^{|x-1|} = 3^{x+2} \\implies 2|x-1| = x+2$. Всегда проверяй $x+2 \\ge 0$ и подставляй корни обратно!</p>" +
                "<p><strong>Квадратное с модулем:</strong> в $|x^2 - 5x + 4| = 4$ ветка $-4$ даёт $x^2 - 5x + 8 = 0$ ($\\Delta < 0$, корней нет).</p>",
            en: "<p><strong>Exponential with modulus:</strong> $9^{|x-1|} = 3^{x+2} \\implies 2|x-1| = x+2$. Always require $x+2 \\ge 0$ and substitute roots back to verify.</p>" +
                "<p><strong>Quadratic with modulus:</strong> in $|x^2 - 5x + 4| = 4$, the $-4$ branch yields $x^2 - 5x + 8 = 0$ ($\\Delta < 0$, no real roots).</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Замена $t = 2^x$ и смена основания логарифма",
            mix: "3. Замена $t = 2^x$ и смена основания $\\log_4 x = \\frac{1}{2}\\log_2 x$",
            en: "3. The Substitution $t = 2^x$ and the Base Change $\\log_4 x = \\frac{1}{2}\\log_2 x$"
          },
          content: {
            ru: "<p><strong>Замена $t = 2^x$:</strong> решите неравенство $4^x - 5 \\cdot 2^x + 4 \\le 0$. Заметьте: $4^x = (2^x)^2$. Пусть $t = 2^x$, причём всегда $t > 0$: $t^2 - 5t + 4 \\le 0 \\implies (t-1)(t-4) \\le 0 \\implies 1 \\le t \\le 4$. <strong>Ответ записываем для $x$, а не для $t$!</strong> Возвращаемся: $1 \\le 2^x \\le 4$ — это $2^0 \\le 2^x \\le 2^2$, а так как основание $2 > 1$, знак сохраняется: $0 \\le x \\le 2$. Ловушка: ответить «$1 \\le x \\le 4$» — это интервал для $t$, а не для $x$.</p>" +
                "<p><strong>Смена основания:</strong> найдите $x$, если $\\log_2 x + \\log_4 x = 9$. Превращаем $\\log_4 x$ к основанию $2$: $\\log_4 x = \\log_{2^2} x = \\frac{1}{2}\\log_2 x$. Тогда $\\log_2 x + \\frac{1}{2}\\log_2 x = \\frac{3}{2}\\log_2 x = 9 \\implies \\log_2 x = 6 \\implies x = 2^6 = 64$.</p>",
            mix: "<p><strong>Замена $t = 2^x$:</strong> $4^x - 5 \\cdot 2^x + 4 \\le 0$, где $4^x = (2^x)^2$. При $t = 2^x > 0$: $t^2 - 5t + 4 \\le 0 \\implies 1 \\le t \\le 4$. <strong>Ответ — для $x$!</strong> $2^0 \\le 2^x \\le 2^2 \\Rightarrow 0 \\le x \\le 2$ (ответ «$1 \\le x \\le 4$» — интервал для $t$, ловушка!).</p>" +
                "<p><strong>Смена основания:</strong> $\\log_2 x + \\log_4 x = 9$, где $\\log_4 x = \\frac{1}{2}\\log_2 x$ $\\Rightarrow \\frac{3}{2}\\log_2 x = 9 \\Rightarrow \\log_2 x = 6 \\Rightarrow x = 64$.</p>",
            en: "<p><strong>The substitution $t = 2^x$:</strong> solve $4^x - 5 \\cdot 2^x + 4 \\le 0$, noting that $4^x = (2^x)^2$. Let $t = 2^x$ (always $t > 0$): $t^2 - 5t + 4 \\le 0 \\implies (t-1)(t-4) \\le 0 \\implies 1 \\le t \\le 4$. <strong>The answer is written for $x$, not for $t$!</strong> Return to $x$: $1 \\le 2^x \\le 4$ means $2^0 \\le 2^x \\le 2^2$, and since the base $2 > 1$ keeps the sign, $0 \\le x \\le 2$. Trap: answering «$1 \\le x \\le 4$» — that is the interval for $t$, not for $x$.</p>" +
                "<p><strong>The base change:</strong> find $x$ if $\\log_2 x + \\log_4 x = 9$. Rewrite $\\log_4 x$ in base $2$: $\\log_4 x = \\log_{2^2} x = \\frac{1}{2}\\log_2 x$. Then $\\log_2 x + \\frac{1}{2}\\log_2 x = \\frac{3}{2}\\log_2 x = 9 \\implies \\log_2 x = 6 \\implies x = 2^6 = 64$.</p>"
          }
        }
      ]
    }
  );

  // ================= 18 QUESTIONS (DEC26 MATH CLONES, 5 OPTIONS A-E) =================
  D.questions.push(
    // --- Mental Algebra (6) ---
    {
      id: "d26m-q-1",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Дана функция $f(x) = \\frac{4x - 3}{x + 1}$ ($x \\ne -1$). Найдите $f^{-1}(3)$.",
        mix: "Given $f(x) = \\frac{4x - 3}{x + 1}$ ($x \\ne -1$), find $f^{-1}(3)$.",
        en: "Given $f(x) = \\frac{4x - 3}{x + 1}$ ($x \\ne -1$), find $f^{-1}(3)$."
      },
      options: {
        ru: ["A) $3$","B) $5$","C) $\\frac{9}{4}$","D) $6$","E) $-6$"],
        mix: ["A) $3$","B) $5$","C) $\\frac{9}{4}$","D) $6$","E) $-6$"],
        en: ["A) $3$","B) $5$","C) $\\frac{9}{4}$","D) $6$","E) $-6$"]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — решаем $f(x) = 3$: $\\frac{4x - 3}{x + 1} = 3 \\implies 4x - 3 = 3x + 3 \\implies x = 6$.",
          mix: "D — решаем $f(x) = 3$: $4x - 3 = 3(x + 1) \\implies x = 6$.",
          en: "D — solve $f(x) = 3$: $4x - 3 = 3(x + 1) \\implies x = 6$."
        },
        distractors: {
          ru: ["C — ошибка, если подставить $x = 3$ вместо $f(x) = 3$."],
          mix: ["C — ошибка при подстановке $f(3)$ вместо $f^{-1}(3)$."],
          en: ["C — computed $f(3)$ instead of $f^{-1}(3)$."]
        }
      }
    },
    {
      id: "d26m-q-2",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Если $f(x) = 2x^2 - 5x + 1$, чему равно $f(a + 1) - f(a)$?",
        mix: "If $f(x) = 2x^2 - 5x + 1$, what is $f(a + 1) - f(a)$?",
        en: "If $f(x) = 2x^2 - 5x + 1$, what is $f(a + 1) - f(a)$?"
      },
      options: {
        ru: ["A) $4a - 3$", "B) $4a - 5$", "C) $2a - 3$", "D) $4a + 3$", "E) $2a^2 - 3$"],
        mix: ["A) $4a - 3$", "B) $4a - 5$", "C) $2a - 3$", "D) $4a + 3$", "E) $2a^2 - 3$"],
        en: ["A) $4a - 3$", "B) $4a - 5$", "C) $2a - 3$", "D) $4a + 3$", "E) $2a^2 - 3$"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — $f(a+1) = 2(a^2+2a+1) - 5(a+1) + 1 = 2a^2 - a - 2$. Вычитаем $f(a) = 2a^2 - 5a + 1$: получаем $4a - 3$.",
          mix: "A — $f(a+1) - f(a) = 2[(a+1)^2 - a^2] - 5(1) = 2(2a+1) - 5 = 4a - 3$.",
          en: "A — $f(a+1) - f(a) = 2[(a+1)^2 - a^2] - 5 = 2(2a+1) - 5 = 4a - 3$."
        },
        distractors: {
          ru: ["B — забыли $+2$ из $2(a+1)^2$."],
          mix: ["B — потеряли $+2$ при раскрытии $2(a+1)^2$."],
          en: ["B — dropped the $+2$ from expanding $2(a+1)^2$."]
        }
      }
    },
    {
      id: "d26m-q-3",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Вычислите значение многоэтажной дроби: $\\frac{1}{1 + \\frac{1}{2 + \\frac{1}{3}}}$.",
        mix: "Evaluate the compound fraction: $\\frac{1}{1 + \\frac{1}{2 + \\frac{1}{3}}}$.",
        en: "Evaluate the compound fraction: $\\frac{1}{1 + \\frac{1}{2 + \\frac{1}{3}}}$."
      },
      options: {
        ru: ["A) $\\frac{3}{10}$","B) $\\frac{3}{7}$","C) $\\frac{10}{7}$","D) $\\frac{7}{9}$","E) $\\frac{7}{10}$"],
        mix: ["A) $\\frac{3}{10}$","B) $\\frac{3}{7}$","C) $\\frac{10}{7}$","D) $\\frac{7}{9}$","E) $\\frac{7}{10}$"],
        en: ["A) $\\frac{3}{10}$","B) $\\frac{3}{7}$","C) $\\frac{10}{7}$","D) $\\frac{7}{9}$","E) $\\frac{7}{10}$"]
      },
      correctIndex: 4,
      explanation: {
        correct: {
          ru: "E — снизу вверх: $2 + \\frac{1}{3} = \\frac{7}{3}$, затем $1 + \\frac{3}{7} = \\frac{10}{7}$, и $\\frac{1}{10/7} = \\frac{7}{10}$.",
          mix: "E — снизу вверх: $2 + \\frac{1}{3} = \\frac{7}{3} \\implies 1 + \\frac{3}{7} = \\frac{10}{7} \\implies \\frac{7}{10}$.",
          en: "E — bottom-up: $2 + \\frac{1}{3} = \\frac{7}{3} \\implies 1 + \\frac{3}{7} = \\frac{10}{7} \\implies \\frac{7}{10}$."
        },
        distractors: {
          ru: ["C — забыли перевернуть итоговую дробь $\\frac{10}{7}$."],
          mix: ["C — забыли последний переворот $\\frac{1}{10/7}$."],
          en: ["C — forgot the final reciprocal $\\frac{1}{10/7}$."]
        }
      }
    },
    {
      id: "d26m-q-4",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Решите систему для $x, y \\ge 0$: $\\sqrt{x} + \\sqrt{y} = 8$ и $x - y = 16$. Чему равно $x$?",
        mix: "Solve for $x, y \\ge 0$: $\\sqrt{x} + \\sqrt{y} = 8$ and $x - y = 16$. Find $x$.",
        en: "Solve for $x, y \\ge 0$: $\\sqrt{x} + \\sqrt{y} = 8$ and $x - y = 16$. What is $x$?"
      },
      options: {
        ru: ["A) $9$", "B) $16$", "C) $25$", "D) $36$", "E) $5$"],
        mix: ["A) $9$", "B) $16$", "C) $25$", "D) $36$", "E) $5$"],
        en: ["A) $9$", "B) $16$", "C) $25$", "D) $36$", "E) $5$"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $x - y = (\\sqrt{x}-\\sqrt{y})(\\sqrt{x}+\\sqrt{y}) = 16 \\implies \\sqrt{x}-\\sqrt{y} = 2$. Складываем: $2\\sqrt{x} = 10 \\implies \\sqrt{x} = 5 \\implies x = 25$.",
          mix: "C — $\\sqrt{x} - \\sqrt{y} = \\frac{16}{8} = 2$. Значит $2\\sqrt{x} = 10 \\implies x = 25$.",
          en: "C — $\\sqrt{x} - \\sqrt{y} = \\frac{16}{8} = 2$. Adding to $\\sqrt{x}+\\sqrt{y}=8$ gives $2\\sqrt{x}=10 \\implies x=25$."
        },
        distractors: {
          ru: ["E — это $\\sqrt{x}$, а спрашивают $x$."],
          mix: ["E — найдено $\\sqrt{x}$, а не $x$."],
          en: ["E — gave $\\sqrt{x}$ instead of $x$."]
        }
      }
    },
    {
      id: "d26m-q-5",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Если $\\frac{2x - 1}{3} - \\frac{x + 2}{4} = 1$, найдите $x$.",
        mix: "If $\\frac{2x - 1}{3} - \\frac{x + 2}{4} = 1$, find $x$.",
        en: "If $\\frac{2x - 1}{3} - \\frac{x + 2}{4} = 1$, find $x$."
      },
      options: {
        ru: ["A) $\\frac{22}{5}$","B) $2$","C) $4$","D) $\\frac{14}{5}$","E) $6$"],
        mix: ["A) $\\frac{22}{5}$","B) $2$","C) $4$","D) $\\frac{14}{5}$","E) $6$"],
        en: ["A) $\\frac{22}{5}$","B) $2$","C) $4$","D) $\\frac{14}{5}$","E) $6$"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — умножаем на $12$: $4(2x - 1) - 3(x + 2) = 12 \\implies 8x - 4 - 3x - 6 = 12 \\implies 5x = 22 \\implies x = \\frac{22}{5}$.",
          mix: "A — умножаем на $12$: $8x - 4 - 3x - 6 = 12 \\implies 5x = 22 \\implies x = \\frac{22}{5}$.",
          en: "A — multiply by $12$: $4(2x-1) - 3(x+2) = 12 \\implies 5x - 10 = 12 \\implies x = \\frac{22}{5}$."
        },
        distractors: {
          ru: ["D — ошибка знака: написали $+6$ вместо $-6$."],
          mix: ["D — ошибка знака в $-3(x+2)$."],
          en: ["D — sign error when distributing $-3(x+2)$."]
        }
      }
    },
    {
      id: "d26m-q-6",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Функция задана как $f(x) = \\frac{2x + 5}{x - 3}$. При каком значении $k$ выполнено $f^{-1}(k) = 5$?",
        mix: "For $f(x) = \\frac{2x + 5}{x - 3}$, find $k$ such that $f^{-1}(k) = 5$.",
        en: "For $f(x) = \\frac{2x + 5}{x - 3}$, find $k$ such that $f^{-1}(k) = 5$."
      },
      options: {
        ru: ["A) $5$","B) $10$","C) $\\frac{20}{3}$","D) $\\frac{15}{2}$","E) $\\frac{11}{2}$"],
        mix: ["A) $5$","B) $10$","C) $\\frac{20}{3}$","D) $\\frac{15}{2}$","E) $\\frac{11}{2}$"],
        en: ["A) $5$","B) $10$","C) $\\frac{20}{3}$","D) $\\frac{15}{2}$","E) $\\frac{11}{2}$"]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — $f^{-1}(k) = 5$ означает $k = f(5) = \\frac{2(5) + 5}{5 - 3} = \\frac{15}{2}$.",
          mix: "D — $f^{-1}(k) = 5 \\iff k = f(5) = \\frac{10 + 5}{5 - 3} = \\frac{15}{2}$.",
          en: "D — $f^{-1}(k) = 5 \\iff k = f(5) = \\frac{2(5) + 5}{5 - 3} = \\frac{15}{2}$."
        },
        distractors: {
          ru: ["C — решено $f(k) = 5$ вместо $f(5) = k$."],
          mix: ["C — перепутаны $f(5)$ и $f(k)=5$."],
          en: ["C — solved $f(k) = 5$ instead of evaluating $f(5)$."]
        }
      }
    },

    // --- Quick Math Wins (6) ---
    {
      id: "d26m-q-7",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Цену товара сначала повысили на $25\\%$, а затем новую цену снизили на $20\\%$. Как изменилась итоговая цена по сравнению с начальной?",
        mix: "A price rises by $25\\%$ and then falls by $20\\%$. What is the net percentage change?",
        en: "The price of an item is increased by $25\\%$ and then decreased by $20\\%$. What is the net percentage change from the original price?"
      },
      options: {
        ru: ["A) $+5\\%$", "B) $-5\\%$", "C) $0\\%$ (не изменилась)", "D) $+4\\%$", "E) $-4\\%$"],
        mix: ["A) $+5\\%$", "B) $-5\\%$", "C) $0\\%$ (no change)", "D) $+4\\%$", "E) $-4\\%$"],
        en: ["A) $+5\\%$", "B) $-5\\%$", "C) $0\\%$ (no change)", "D) $+4\\%$", "E) $-4\\%$"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — множители: $1{,}25 \\times 0{,}80 = \\frac{5}{4} \\times \\frac{4}{5} = 1$, то есть цена вернулась к $100\\%$ ($0\\%$).",
          mix: "C — $1{,}25 \\times 0{,}80 = \\frac{5}{4} \\times \\frac{4}{5} = 1 \\implies 0\\%$.",
          en: "C — $1.25 \\times 0.80 = \\frac{5}{4} \\times \\frac{4}{5} = 1$, so the net change is $0\\%$."
        },
        distractors: {
          ru: ["A — простое сложение $+25\\% - 20\\% = +5\\%$ без учёта новой базы."],
          mix: ["A — ловушка линейного сложения процентов."],
          en: ["A — mistakenly added $+25\\% - 20\\%$ directly."]
        }
      }
    },
    {
      id: "d26m-q-8",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Вычислите без калькулятора: $\\frac{7^4 - 3^4}{58}$.",
        mix: "Evaluate without a calculator: $\\frac{7^4 - 3^4}{58}$.",
        en: "Evaluate without a calculator: $\\frac{7^4 - 3^4}{58}$."
      },
      options: {
        ru: ["A) $20$","B) $80$","C) $58$","D) $16$","E) $40$"],
        mix: ["A) $20$","B) $80$","C) $58$","D) $16$","E) $40$"],
        en: ["A) $20$","B) $80$","C) $58$","D) $16$","E) $40$"]
      },
      correctIndex: 4,
      explanation: {
        correct: {
          ru: "E — $7^4 - 3^4 = (7^2 - 3^2)(7^2 + 3^2) = (49 - 9)(49 + 9) = 40 \\cdot 58$. Делим на $58$, получаем $40$.",
          mix: "E — $(49 - 9)(49 + 9) = 40 \\cdot 58$, после деления на $58$ остаётся $40$.",
          en: "E — $7^4 - 3^4 = (7^2 - 3^2)(7^2 + 3^2) = 40 \\cdot 58$. Dividing by $58$ gives $40$."
        },
        distractors: {
          ru: ["A — перепутали $(7-3)$ и $(7^2-3^2)$."],
          mix: ["A — ошибка при разложении разности квадратов."],
          en: ["A — miscalculated $(7^2 - 3^2)$."]
        }
      }
    },
    {
      id: "d26m-q-9",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Упростите выражение: $(x + 2)^3 - (x - 2)^3$.",
        mix: "Simplify: $(x + 2)^3 - (x - 2)^3$.",
        en: "Simplify: $(x + 2)^3 - (x - 2)^3$."
      },
      options: {
        ru: ["A) $12x^2 + 16$","B) $16$","C) $6x^2 + 8$","D) $12x^2 - 16$","E) $2x^3 + 16$"],
        mix: ["A) $12x^2 + 16$","B) $16$","C) $6x^2 + 8$","D) $12x^2 - 16$","E) $2x^3 + 16$"],
        en: ["A) $12x^2 + 16$","B) $16$","C) $6x^2 + 8$","D) $12x^2 - 16$","E) $2x^3 + 16$"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — $(x^3 + 6x^2 + 12x + 8) - (x^3 - 6x^2 + 12x - 8) = 12x^2 + 16$.",
          mix: "A — $x^3$ и $12x$ сокращаются, остаётся $2(6x^2 + 8) = 12x^2 + 16$.",
          en: "A — $(x^3 + 6x^2 + 12x + 8) - (x^3 - 6x^2 + 12x - 8) = 12x^2 + 16$."
        },
        distractors: {
          ru: ["C — забыли удвоить при вычитании скобок."],
          mix: ["C — потеряли коэффициент $2$."],
          en: ["C — forgot to double the remaining terms."]
        }
      }
    },
    {
      id: "d26m-q-10",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Упростите дробь при $x \\ne \\pm 3y$: $\\frac{x^2 - 9y^2}{x^2 - 6xy + 9y^2}$.",
        mix: "Simplify (for $x \\ne \\pm 3y$): $\\frac{x^2 - 9y^2}{x^2 - 6xy + 9y^2}$.",
        en: "Simplify (for $x \\ne \\pm 3y$): $\\frac{x^2 - 9y^2}{x^2 - 6xy + 9y^2}$."
      },
      options: {
        ru: ["A) $\\frac{x - 3y}{x + 3y}$","B) $1$","C) $\\frac{x + 9y}{x - 3y}$","D) $\\frac{x + 3y}{x - 3y}$","E) $\\frac{x + 3y}{x + 6y}$"],
        mix: ["A) $\\frac{x - 3y}{x + 3y}$","B) $1$","C) $\\frac{x + 9y}{x - 3y}$","D) $\\frac{x + 3y}{x - 3y}$","E) $\\frac{x + 3y}{x + 6y}$"],
        en: ["A) $\\frac{x - 3y}{x + 3y}$","B) $1$","C) $\\frac{x + 9y}{x - 3y}$","D) $\\frac{x + 3y}{x - 3y}$","E) $\\frac{x + 3y}{x + 6y}$"]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — $\\frac{(x - 3y)(x + 3y)}{(x - 3y)^2} = \\frac{x + 3y}{x - 3y}$.",
          mix: "D — раскладываем числитель и знаменатель и сокращаем $(x - 3y)$: $\\frac{x + 3y}{x - 3y}$.",
          en: "D — factor numerator and denominator and cancel $(x - 3y)$: $\\frac{x + 3y}{x - 3y}$."
        },
        distractors: {
          ru: ["A — перепутали знак в знаменателе (сочли его $(x+3y)^2$)."],
          mix: ["A — перепутали $(x-3y)^2$ и $(x+3y)^2$."],
          en: ["A — confused $(x-3y)^2$ with $(x+3y)^2$."]
        }
      }
    },
    {
      id: "d26m-q-11",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Вычислите без калькулятора: $\\sqrt{29^2 - 21^2}$.",
        mix: "Evaluate without a calculator: $\\sqrt{29^2 - 21^2}$.",
        en: "Evaluate without a calculator: $\\sqrt{29^2 - 21^2}$."
      },
      options: {
        ru: ["A) $8$","B) $40$","C) $16$","D) $25$","E) $20$"],
        mix: ["A) $8$","B) $40$","C) $16$","D) $25$","E) $20$"],
        en: ["A) $8$","B) $40$","C) $16$","D) $25$","E) $20$"]
      },
      correctIndex: 4,
      explanation: {
        correct: {
          ru: "E — $\\sqrt{(29 - 21)(29 + 21)} = \\sqrt{8 \\cdot 50} = \\sqrt{400} = 20$.",
          mix: "E — $\\sqrt{(29-21)(29+21)} = \\sqrt{8 \\cdot 50} = \\sqrt{400} = 20$.",
          en: "E — $\\sqrt{(29-21)(29+21)} = \\sqrt{8 \\cdot 50} = \\sqrt{400} = 20$."
        },
        distractors: {
          ru: ["A — вынесли корень из разности $\\sqrt{a^2-b^2} \\ne a-b$."],
          mix: ["A — классическая ошибка $\\sqrt{a^2-b^2} = a-b$."],
          en: ["A — illegal split $\\sqrt{a^2 - b^2} = a - b$."]
        }
      }
    },
    {
      id: "d26m-q-12",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Если $x + \\frac{1}{x} = 4$, найдите $x^3 + \\frac{1}{x^3}$.",
        mix: "If $x + \\frac{1}{x} = 4$, find $x^3 + \\frac{1}{x^3}$.",
        en: "If $x + \\frac{1}{x} = 4$, find $x^3 + \\frac{1}{x^3}$."
      },
      options: {
        ru: ["A) $64$", "B) $52$", "C) $48$", "D) $76$", "E) $14$"],
        mix: ["A) $64$", "B) $52$", "C) $48$", "D) $76$", "E) $14$"],
        en: ["A) $64$", "B) $52$", "C) $48$", "D) $76$", "E) $14$"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $(x + \\frac{1}{x})^3 = x^3 + \\frac{1}{x^3} + 3(x + \\frac{1}{x}) \\implies 64 = x^3 + \\frac{1}{x^3} + 12 \\implies 52$.",
          mix: "B — $4^3 - 3 \\cdot 4 = 64 - 12 = 52$.",
          en: "B — $(x + \\frac{1}{x})^3 - 3(x + \\frac{1}{x}) = 64 - 12 = 52$."
        },
        distractors: {
          ru: ["A — забыли вычесть $3(x + \\frac{1}{x})$.", "D — прибавили $12$ вместо вычитания."],
          mix: ["A — просто $4^3$; D — $+12$ вместо $-12$."],
          en: ["A — forgot to subtract $3(x + 1/x)$; D — added $12$ instead of subtracting."]
        }
      }
    },

    // --- Inequalities & Modulus (6) ---
    {
      id: "d26m-q-13",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Найдите все решения неравенства $\\log_{1/2}(2x - 3) > -2$.",
        mix: "Solve the inequality $\\log_{1/2}(2x - 3) > -2$.",
        en: "Solve the inequality $\\log_{1/2}(2x - 3) > -2$."
      },
      options: {
        ru: ["A) $x < \\frac{7}{2}$", "B) $x > \\frac{7}{2}$", "C) $\\frac{3}{2} < x < \\frac{7}{2}$", "D) $\\frac{3}{2} < x < \\frac{5}{2}$", "E) $x > \\frac{3}{2}$"],
        mix: ["A) $x < \\frac{7}{2}$", "B) $x > \\frac{7}{2}$", "C) $\\frac{3}{2} < x < \\frac{7}{2}$", "D) $\\frac{3}{2} < x < \\frac{5}{2}$", "E) $x > \\frac{3}{2}$"],
        en: ["A) $x < \\frac{7}{2}$", "B) $x > \\frac{7}{2}$", "C) $\\frac{3}{2} < x < \\frac{7}{2}$", "D) $\\frac{3}{2} < x < \\frac{5}{2}$", "E) $x > \\frac{3}{2}$"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — ОДЗ: $2x - 3 > 0 \\implies x > \\frac{3}{2}$. Основание $\\frac{1}{2} < 1$, разворачиваем знак: $2x - 3 < (\\frac{1}{2})^{-2} = 4 \\implies x < \\frac{7}{2}$.",
          mix: "C — ОДЗ $x > \\frac{3}{2}$ и разворот знака: $2x - 3 < 4 \\implies \\frac{3}{2} < x < \\frac{7}{2}$.",
          en: "C — domain $2x - 3 > 0 \\implies x > \\frac{3}{2}$; flipping the sign gives $2x - 3 < (1/2)^{-2} = 4 \\implies \\frac{3}{2} < x < \\frac{7}{2}$."
        },
        distractors: {
          ru: ["A — забыли ОДЗ $x > \\frac{3}{2}$.", "B — не развернули знак при основании $\\frac{1}{2}$."],
          mix: ["A — без ОДЗ; B — без разворота знака."],
          en: ["A — omitted the domain $x > 3/2$; B — forgot to flip the inequality sign."]
        }
      }
    },
    {
      id: "d26m-q-14",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Сколько целых значений $x$ удовлетворяет неравенству $\\log_{1/3}(x^2 - 2x) \\ge -1$?",
        mix: "How many integer values of $x$ satisfy $\\log_{1/3}(x^2 - 2x) \\ge -1$?",
        en: "How many integer values of $x$ satisfy $\\log_{1/3}(x^2 - 2x) \\ge -1$?"
      },
      options: {
        ru: ["A) $0$", "B) $1$", "C) $2$", "D) $3$", "E) $4$"],
        mix: ["A) $0$", "B) $1$", "C) $2$", "D) $3$", "E) $4$"],
        en: ["A) $0$", "B) $1$", "C) $2$", "D) $3$", "E) $4$"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — нужно $0 < x^2 - 2x \\le 3$. Из $x(x-2) > 0$ получаем $x < 0$ или $x > 2$; из $x^2 - 2x - 3 \\le 0$ получаем $-1 \\le x \\le 3$. Целые в пересечении: $-1$ и $3$ (итого $2$ числа).",
          mix: "C — нужно $0 < x^2 - 2x \\le 3$. Пересечение $[-1, 0) \\cup (2, 3]$ даёт $2$ целых числа: $-1$ и $3$.",
          en: "C — we need $0 < x^2 - 2x \\le 3$. Testing integers gives $x = -1$ and $x = 3$ (both give $3$, so $\\log_{1/3}(3) = -1$), which is $2$ integers."
        },
        distractors: {
          ru: ["E — включили $x=0, 1, 2$, нарушающие ОДЗ."],
          mix: ["E — забыли строгое ОДЗ $x^2-2x > 0$."],
          en: ["E — included $x=0, 1, 2$ which violate $x^2-2x > 0$."]
        }
      }
    },
    {
      id: "d26m-q-15",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Решите уравнение $9^{|x - 1|} = 3^{x + 4}$ и найдите сумму его корней.",
        mix: "Solve $9^{|x - 1|} = 3^{x + 4}$ and find the sum of its roots.",
        en: "Solve $9^{|x - 1|} = 3^{x + 4}$ and find the sum of its roots."
      },
      options: {
        ru: ["A) $6$","B) $-\\frac{2}{3}$","C) $\\frac{20}{3}$","D) $\\frac{16}{3}$","E) $5$"],
        mix: ["A) $6$","B) $-\\frac{2}{3}$","C) $\\frac{20}{3}$","D) $\\frac{16}{3}$","E) $5$"],
        en: ["A) $6$","B) $-\\frac{2}{3}$","C) $\\frac{20}{3}$","D) $\\frac{16}{3}$","E) $5$"]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — $2|x - 1| = x + 4$ (при $x \\ge -4$). При $x \\ge 1$: $2x - 2 = x + 4 \\implies x = 6$. При $x < 1$: $-2x + 2 = x + 4 \\implies -3x = 2 \\implies x = -\\frac{2}{3}$ (оба $\\ge -4$). Сумма: $6 - \\frac{2}{3} = \\frac{16}{3}$.",
          mix: "D — $2|x-1| = x+4$ даёт $x = 6$ и $x = -\\frac{2}{3}$ (оба подходят). Сумма $\\frac{16}{3}$.",
          en: "D — $2|x-1| = x+4$ yields $x = 6$ and $x = -\\frac{2}{3}$ (both satisfy $x+4 \\ge 0$). Sum $= 6 - \\frac{2}{3} = \\frac{16}{3}$."
        },
        distractors: {
          ru: ["A — потеряли второй корень $x = -\\frac{2}{3}$."],
          mix: ["A — забыли случай $x < 1$."],
          en: ["A — missed the $x < 1$ branch."]
        }
      }
    },
    {
      id: "d26m-q-16",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Сколько действительных корней имеет уравнение $|x^2 - 5x + 4| = 4$?",
        mix: "How many real roots does $|x^2 - 5x + 4| = 4$ have?",
        en: "How many real roots does $|x^2 - 5x + 4| = 4$ have?"
      },
      options: {
        ru: ["A) $1$", "B) $2$", "C) $3$", "D) $4$", "E) $0$"],
        mix: ["A) $1$", "B) $2$", "C) $3$", "D) $4$", "E) $0$"],
        en: ["A) $1$", "B) $2$", "C) $3$", "D) $4$", "E) $0$"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — случай $+4$: $x^2 - 5x = 0 \\implies x = 0, 5$ (2 корня). Случай $-4$: $x^2 - 5x + 8 = 0$, $\\Delta = 25 - 32 < 0$ (корней нет). Всего $2$ корня.",
          mix: "B — $x^2-5x=0$ даёт $0$ и $5$; $x^2-5x+8=0$ имеет $\\Delta < 0$. Итого $2$ корня.",
          en: "B — $x^2 - 5x = 0$ gives $x = 0, 5$; $x^2 - 5x + 8 = 0$ has $\\Delta = -7 < 0$ (no real roots). Total: $2$."
        },
        distractors: {
          ru: ["D — предположили по 2 корня в каждом случае без проверки дискриминанта."],
          mix: ["D — не проверили дискриминант второй ветки."],
          en: ["D — assumed 2 roots per branch without checking $\\Delta$."]
        }
      }
    },
    {
      id: "d26m-q-17",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Решите неравенство $4^x - 5 \\cdot 2^x + 4 \\le 0$.",
        mix: "Solve the inequality $4^x - 5 \\cdot 2^x + 4 \\le 0$.",
        en: "Solve the inequality $4^x - 5 \\cdot 2^x + 4 \\le 0$."
      },
      options: {
        ru: ["A) $1 \\le x \\le 4$", "B) $0 \\le x \\le 2$", "C) $0 < x < 2$", "D) $-2 \\le x \\le 0$", "E) $x \\le 2$"],
        mix: ["A) $1 \\le x \\le 4$", "B) $0 \\le x \\le 2$", "C) $0 < x < 2$", "D) $-2 \\le x \\le 0$", "E) $x \\le 2$"],
        en: ["A) $1 \\le x \\le 4$", "B) $0 \\le x \\le 2$", "C) $0 < x < 2$", "D) $-2 \\le x \\le 0$", "E) $x \\le 2$"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — замена $t = 2^x$: $t^2 - 5t + 4 \\le 0 \\implies 1 \\le t \\le 4 \\implies 2^0 \\le 2^x \\le 2^2 \\implies 0 \\le x \\le 2$.",
          mix: "B — $t = 2^x \\in [1, 4] \\implies x \\in [0, 2]$.",
          en: "B — let $t = 2^x$: $t^2 - 5t + 4 \\le 0 \\implies 1 \\le 2^x \\le 4 \\implies 0 \\le x \\le 2$."
        },
        distractors: {
          ru: ["A — указали интервал для $t = 2^x$ вместо $x$."],
          mix: ["A — забыли вернуться от $t$ к $x$."],
          en: ["A — gave the interval for $t = 2^x$ instead of $x$."]
        }
      }
    },
    {
      id: "d26m-q-18",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Найдите $x$, если $\\log_2 x + \\log_4 x = 9$.",
        mix: "Find $x$ if $\\log_2 x + \\log_4 x = 9$.",
        en: "Find $x$ if $\\log_2 x + \\log_4 x = 9$."
      },
      options: {
        ru: ["A) $16$","B) $32$","C) $128$","D) $8$","E) $64$"],
        mix: ["A) $16$","B) $32$","C) $128$","D) $8$","E) $64$"],
        en: ["A) $16$","B) $32$","C) $128$","D) $8$","E) $64$"]
      },
      correctIndex: 4,
      explanation: {
        correct: {
          ru: "E — $\\log_4 x = \\frac{1}{2}\\log_2 x$, поэтому $\\frac{3}{2}\\log_2 x = 9 \\implies \\log_2 x = 6 \\implies x = 2^6 = 64$.",
          mix: "E — $\\frac{3}{2}\\log_2 x = 9 \\implies \\log_2 x = 6 \\implies x = 64$.",
          en: "E — $\\log_4 x = \\frac{1}{2}\\log_2 x$, so $\\frac{3}{2}\\log_2 x = 9 \\implies \\log_2 x = 6 \\implies x = 64$."
        },
        distractors: {
          ru: ["D — посчитали $\\log_2 x = 3$ вместо $6$."],
          mix: ["D — ошибка деления $9 / (3/2)$."],
          en: ["D — divided $9$ by $3$ instead of $3/2$."]
        }
      }
    }
  );
})();
