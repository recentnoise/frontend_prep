/* ============================================================
   data/grant_math_lifehacks.js — Матрица лайфхаков + усиление Math (на 100% и грант)
   4 урока-шпаргалки со схемами "Увидел -> Делай" + 20 задач с подробными разборами (ru / mix / en; дубли gml-q-11 и gml-q-14 удалены — см. w2-q-m-2 и w2-q-m-10)
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  D.lessons.push(...[
  {
    "id": "gml-lesson-1",
    "subject": "Math",
    "topic": "Quick Math Wins",
    "title": {
      "ru": "Анти-ошибка: 4 ловушки устного счёта + таблица памяти для экзамена",
      "mix": "Anti-Mistake Guide: 4 Mental Math Traps + Exam Memory Table",
      "en": "Anti-Mistake Guide: 4 Mental Math Traps + Exam Memory Table"
    },
    "summary": {
      "ru": "Четыре ошибки, на которых теряют 90% «глупых» баллов без калькулятора, плюс готовая таблица значений, которые нужно знать наизусть.",
      "mix": "The 4 classic no-calculator traps plus the exact memory table (trig, factorials, powers) required for speed.",
      "en": "The 4 classic no-calculator traps plus the exact memory table (trig, factorials, powers) required for speed."
    },
    "readTime": "5 мин",
    "sections": [
      {
        "title": {
          "ru": "4 ловушки, которые сжигают баллы на пустом месте",
          "mix": "4 Traps That Cost Easy Marks",
          "en": "4 Traps That Cost Easy Marks"
        },
        "content": {
          "ru": "<ol><li><strong>Минус перед скобкой или дробью:</strong> $-(x - 3) = -x + 3$, а не $-x - 3$. При вычитании дробей $\\frac{2x+1}{3} - \\frac{x-4}{3} = \\frac{2x+1-x+4}{3} = \\frac{x+5}{3}$ — всегда ставь скобки над второй дробью!</li><li><strong>Деление на переменную (потеря корня $x=0$):</strong> в $x^2 = 5x$ НЕЛЬЗЯ делить на $x$. Переноси: $x^2 - 5x = 0 \\implies x(x-5) = 0 \\implies x=0$ или $x=5$.</li><li><strong>Квадратный корень из квадрата:</strong> $\\sqrt{x^2} = |x|$, а не просто $x$. Если $x^2 = 16$, то $x = \\pm 4$ (оба знака!).</li><li><strong>Забытое ограничение при замене:</strong> если делаешь замену $t = \\sqrt{x}$ или $t = 2^x$, то $t \\ge 0$ (для корня) и $t > 0$ (для степени). Отрицательные $t$ сразу вычёркивай!</li></ol>",
          "mix": "<ol><li><strong>Minus before brackets/fraction:</strong> $-(x - 3) = -x + 3$. In $\\frac{2x+1}{3} - \\frac{x-4}{3}$, always wrap the second numerator in brackets!</li><li><strong>Dividing by $x$ (losing $x=0$):</strong> never divide $x^2 = 5x$ by $x$. Factor instead: $x(x-5)=0 \\implies x=0, 5$.</li><li><strong>Two signs on square roots:</strong> $\\sqrt{x^2} = |x|$. Always check both $+$ and $-$ when solving $x^2 = k$.</li><li><strong>Constraints on substitution:</strong> for $t = \\sqrt{x}$ ($t \\ge 0$) or $t = 2^x$ ($t > 0$), discard negative $t$ immediately.</li></ol>",
          "en": "<ol><li><strong>Minus before brackets/fraction:</strong> $-(x - 3) = -x + 3$. Always bracket the numerator when subtracting fractions!</li><li><strong>Dividing by a variable:</strong> never divide $x^2 = 5x$ by $x$ (you lose $x=0$). Factor: $x(x-5)=0 \\implies x=0$ or $5$.</li><li><strong>Two signs on roots:</strong> $\\sqrt{x^2} = |x|$, so $x^2 = 16$ gives $x = \\pm 4$.</li><li><strong>Substitution domain:</strong> $t = \\sqrt{x} \\implies t \\ge 0$ and $t = a^x \\implies t > 0$; reject negative roots of $t$.</li></ol>"
        }
      },
      {
        "title": {
          "ru": "Таблица памяти: выучи один раз — экономь 10 минут на тесте",
          "mix": "Memory Table: Learn Once, Save 10 Minutes on Test Day",
          "en": "Memory Table: Learn Once, Save 10 Minutes on Test Day"
        },
        "content": {
          "ru": "<ul><li><strong>Тригонометрия (формулы не выдают!):</strong> $\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}$; $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$; $\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$; $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$, $\\tan 45^\\circ = 1$, $\\tan 60^\\circ = \\sqrt{3}$.</li><li><strong>Факториалы:</strong> $0! = 1$, $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$.</li><li><strong>Степени двоек и троек:</strong> $2^5=32, 2^6=64, 2^7=128, 2^8=256, 2^{10}=1024$; $3^3=27, 3^4=81, 3^5=243$; $5^3=125, 5^4=625$.</li><li><strong>Квадраты до 20:</strong> $11^2=121, 12^2=144, 13^2=169, 14^2=196, 15^2=225, 16^2=256, 17^2=289, 18^2=324, 19^2=361$.</li></ul>",
          "mix": "<ul><li><strong>Exact trig (no formula sheet!):</strong> $\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}$; $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$; $\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$; $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}, \\tan 45^\\circ = 1, \\tan 60^\\circ = \\sqrt{3}$.</li><li><strong>Factorials:</strong> $0!=1, 3!=6, 4!=24, 5!=120, 6!=720$.</li><li><strong>Powers:</strong> $2^6=64, 2^8=256, 2^{10}=1024$; $3^4=81, 3^5=243$; $5^4=625$.</li><li><strong>Squares:</strong> $12^2=144, 13^2=169, 14^2=196, 15^2=225, 16^2=256, 17^2=289, 18^2=324, 19^2=361$.</li></ul>",
          "en": "<ul><li><strong>Exact trig values:</strong> $\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}$; $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$; $\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$; $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}, \\tan 45^\\circ = 1, \\tan 60^\\circ = \\sqrt{3}$.</li><li><strong>Factorials:</strong> $0!=1, 3!=6, 4!=24, 5!=120, 6!=720$.</li><li><strong>Powers:</strong> $2^6=64, 2^8=256, 2^{10}=1024$; $3^4=81, 3^5=243$; $5^4=625$.</li><li><strong>Squares:</strong> $12^2=144, 13^2=169, 14^2=196, 15^2=225, 16^2=256, 17^2=289, 18^2=324, 19^2=361$.</li></ul>"
        }
      },
      {
        "title": {
          "ru": "Правило 2 минут + тактика выбора ответа",
          "mix": "The 2-Minute Rule + Answer Strategy",
          "en": "The 2-Minute Rule + Answer Strategy"
        },
        "content": {
          "ru": "<p>На 30 задач дано 60 минут — ровно <strong>2 минуты на задачу</strong>. Если через 90 секунд решение не видно: пропусти и забери лёгкие баллы в конце теста. <strong>Сначала реши сама, потом смотри на варианты A–E</strong> — иначе отвлекающие ответы собьют с мысли. И <strong>никогда не оставляй пустых клеток</strong>: штрафа за неверный ответ нет.</p>",
          "mix": "<p>You have 60 minutes for 30 questions (<strong>2 min/question</strong>). If stuck after 90 seconds, skip and grab easy marks later. <strong>Solve first, then look at A–E</strong> so distractors don't trick you. <strong>Never leave blanks</strong> — there is zero penalty for guessing.</p>",
          "en": "<p>You have 60 minutes for 30 questions (<strong>2 min/question</strong>). If stuck after 90 seconds, skip and return later. <strong>Solve first, then look at A–E</strong> so distractors don't bias your algebra. <strong>Never leave blanks</strong> — wrong answers are not penalised.</p>"
        }
      }
    ]
  },
  {
    "id": "gml-lesson-2",
    "subject": "Math",
    "topic": "Mental Algebra",
    "title": {
      "ru": "Матрица лайфхаков по алгебре: «Увидел X → Делай Y»",
      "mix": "Algebra Lifehack Matrix: 'See X -> Do Y'",
      "en": "Algebra Lifehack Matrix: 'See X -> Do Y'"
    },
    "summary": {
      "ru": "Готовая шпаргалка мгновенных реакций: от обратных функций и степеней до логарифмов и модулей.",
      "mix": "Instant trigger-action cheat sheet covering inverse functions, powers, logarithms, and modulus.",
      "en": "Instant trigger-action cheat sheet covering inverse functions, powers, logarithms, and modulus."
    },
    "readTime": "5 мин",
    "sections": [
      {
        "title": {
          "ru": "Быстрые триггеры (увидел в условии → примени ход)",
          "mix": "Instant Triggers (See This -> Do This)",
          "en": "Instant Triggers (See This -> Do This)"
        },
        "content": {
          "ru": "<ul><li><strong>Увидел $f^{-1}(k)$:</strong> НЕ ищи общую формулу обратной функции! Просто реши уравнение $f(x) = k$. Ответ $x$ — это и есть $f^{-1}(k)$. <strong>Пример:</strong> $f(x) = 2x + 1$, найти $f^{-1}(7)$: решай $2x + 1 = 7 \\implies x = 3$ — общая формула $f^{-1}(x)$ не нужна.</li><li><strong>Увидел $a^4 - b^4$:</strong> НЕ возводи в четвёртую степень! Раскладывай дважды: $(a^2 - b^2)(a^2 + b^2) = (a-b)(a+b)(a^2+b^2)$. <strong>Пример:</strong> $6^4 - 3^4 = (36 - 9)(36 + 9) = 27 \\cdot 45 = 1215$.</li><li><strong>Увидел $(x+a)^3 - (x-a)^3$:</strong> запомни быстрый шаблон — чётные степени $x$ сокращаются, остаётся $2a(3x^2 + a^2)$. <strong>Пример:</strong> $(x+2)^3 - (x-2)^3 = 2 \\cdot 2 \\cdot (3x^2 + 4) = 12x^2 + 16$.</li><li><strong>Увидел $4^x - 5\\cdot 2^x + 4 = 0$:</strong> замена $t = 2^x > 0$, получаешь $t^2 - 5t + 4 = 0$. <strong>Пример:</strong> $t = 1$ или $t = 4$ — оба положительны, поэтому $2^x = 1 \\implies x = 0$ и $2^x = 4 \\implies x = 2$; отрицательный корень замены (например, $t = -1$) отбрасывается сразу, ведь $2^x > 0$ всегда.</li><li><strong>Увидел $\\log_{1/2}(A) > \\log_{1/2}(B)$:</strong> основание $< 1 \\implies$ <strong>переверни знак</strong> ($A < B$) И добавь ОДЗ ($A > 0, B > 0$). <strong>Пример:</strong> $\\log_{1/2}(x) > \\log_{1/2}(8) \\implies x < 8$, плюс domain $x > 0$: ответ $0 < x < 8$.</li><li><strong>Увидел $|A| = B$:</strong> проверь $B \\ge 0$, затем реши два случая: $A = B$ и $A = -B$. <strong>Пример:</strong> $|x - 2| = 3 \\implies x - 2 = 3$ или $x - 2 = -3 \\implies x = 5$ или $x = -1$. Те же два знака у корней: $\\sqrt{x^2} = |x|$, поэтому $x^2 = 16 \\implies x = \\pm 4$.</li></ul>",
          "mix": "<ul><li><strong>See $f^{-1}(k)$:</strong> don't invert algebraically — just solve $f(x) = k$! <strong>Example:</strong> $f(x) = 2x + 1$, find $f^{-1}(7)$: solve $2x + 1 = 7 \\implies x = 3$ — the full inverse formula is never needed.</li><li><strong>See $a^4 - b^4$:</strong> factor twice: $(a-b)(a+b)(a^2+b^2)$. <strong>Example:</strong> $6^4 - 3^4 = (36 - 9)(36 + 9) = 27 \\cdot 45 = 1215$.</li><li><strong>See $(x+a)^3 - (x-a)^3$:</strong> equals $2a(3x^2 + a^2)$ immediately. <strong>Example:</strong> $(x+2)^3 - (x-2)^3 = 4(3x^2 + 4) = 12x^2 + 16$.</li><li><strong>See $4^x - 5\\cdot 2^x + 4 = 0$:</strong> substitute $t = 2^x > 0 \\implies t^2 - 5t + 4 = 0$. <strong>Example:</strong> $t = 1$ or $t = 4$ — both positive, so $2^x = 1 \\implies x = 0$ and $2^x = 4 \\implies x = 2$; a negative root would be rejected on the spot since $2^x > 0$ always.</li><li><strong>See $\\log_{1/2}(A) > \\log_{1/2}(B)$:</strong> base $< 1 \\implies$ <strong>flip the sign</strong> ($A < B$) AND enforce $A > 0, B > 0$. <strong>Example:</strong> $\\log_{1/2}(x) > \\log_{1/2}(8) \\implies x < 8$ plus domain $x > 0$, answer $0 < x < 8$.</li><li><strong>See $|A| = B$:</strong> check $B \\ge 0$, then solve $A = B$ and $A = -B$. <strong>Example:</strong> $|x - 2| = 3 \\implies x = 5$ or $x = -1$; the same two signs live in $\\sqrt{x^2} = |x|$: $x^2 = 16 \\implies x = \\pm 4$.</li></ul>",
          "en": "<ul><li><strong>See $f^{-1}(k)$:</strong> do not find $f^{-1}(x)$ — just solve $f(x) = k$ directly. <strong>Example:</strong> $f(x) = 2x + 1$, find $f^{-1}(7)$: solve $2x + 1 = 7 \\implies x = 3$ — the full inverse formula is never needed.</li><li><strong>See $a^4 - b^4$:</strong> factor twice into $(a-b)(a+b)(a^2+b^2)$. <strong>Example:</strong> $6^4 - 3^4 = (36 - 9)(36 + 9) = 27 \\cdot 45 = 1215$.</li><li><strong>See $(x+a)^3 - (x-a)^3$:</strong> simplifies straight to $2a(3x^2 + a^2)$. <strong>Example:</strong> $(x+2)^3 - (x-2)^3 = 4(3x^2 + 4) = 12x^2 + 16$.</li><li><strong>See $4^x - 5\\cdot 2^x + 4 = 0$:</strong> let $t = 2^x > 0 \\implies t^2 - 5t + 4 = 0$. <strong>Example:</strong> $t = 1$ or $t = 4$ — both positive, so $2^x = 1 \\implies x = 0$ and $2^x = 4 \\implies x = 2$; a negative root of the substitution would be rejected on the spot since $2^x > 0$ always.</li><li><strong>See $\\log_{1/2}(A) > \\log_{1/2}(B)$:</strong> base $< 1 \\implies$ <strong>flip inequality</strong> ($A < B$) AND require $A > 0, B > 0$. <strong>Example:</strong> $\\log_{1/2}(x) > \\log_{1/2}(8) \\implies x < 8$, and the domain gives $x > 0$: the answer is $0 < x < 8$.</li><li><strong>See $|A| = B$:</strong> require $B \\ge 0$, then solve $A = B$ and $A = -B$. <strong>Example:</strong> $|x - 2| = 3 \\implies x = 5$ or $x = -1$; the very same two signs sit inside $\\sqrt{x^2} = |x|$: $x^2 = 16 \\implies x = \\pm 4$.</li></ul>"
        }
      },
      {
        "title": {
          "ru": "Лайфхак с подстановкой простых чисел (если застряла в буквах)",
          "mix": "Plugging-In Lifehack (When Stuck on Variables)",
          "en": "Plugging-In Lifehack (When Stuck on Variables)"
        },
        "content": {
          "ru": "<p>Если в задаче нужно упростить выражение с переменными (например, $\\frac{x^2-y^2}{x+y}$ или $f(a+1)-f(a)$), и алгебра не идёт — подставь маленькие удобные числа вроде $x=3, y=2$ (избегай $0$ и $1$, они дают совпадения!) и проверь, какой из вариантов A–E даёт то же число.</p>",
          "mix": "<p>If asked to simplify an algebraic expression with variables and you get stuck, plug in small clean numbers like $x=3, y=2$ (avoid $0$ and $1$) and check which option A–E matches the result.</p>",
          "en": "<p>If simplifying an algebraic expression with variables feels messy, plug in small distinct numbers like $x=3, y=2$ (avoid $0$ and $1$) and test which option A–E produces the exact same value.</p>"
        }
      }
    ]
  },
  {
    "id": "gml-lesson-3",
    "subject": "Math",
    "topic": "Coordinate & Quadratics",
    "title": {
      "ru": "Параметр $k$, полный квадрат и теорема Виета: разбор с примерами",
      "mix": "Параметр $k$: дискриминант, Vieta и ЛОВУШКИ — полный разбор с примерами",
      "en": "Parameter $k$: the Discriminant, Vieta & Traps — Fully Worked"
    },
    "summary": {
      "ru": "Полный разбор дискриминанта с параметром k и выделения полного квадрата — с числовыми примерами; теорема Виета и таблица ловушек. Базовые прямые, окружности и касательная — в конспекте «Прямые, окружности и касательная».",
      "mix": "Полный разбор дискриминанта с параметром $k$ и completing the square — с числовыми примерами; теорема Виета и ЛОВУШКИ. Прямые, окружности и касательная — в конспекте «Прямые, окружности и касательная».",
      "en": "The full discriminant-with-parameter-$k$ breakdown and completing the square — with numeric worked examples; Vieta's formulas and the trap table. Line, circle and tangent basics live in the «Lines, Circles & Tangents» lesson."
    },
    "readTime": "6 мин",
    "sections": [
      {
        "type": "algorithm",
        "title": {
          "ru": "Полный квадрат и дискриминант с параметром $k$",
          "mix": "Completing the Square и дискриминант с параметром $k$",
          "en": "Completing the Square & the Discriminant with Parameter $k$"
        },
        "content": {
          "ru": "<p><strong>Метод для любого параметра:</strong> для уравнения $ax^2 + bx + c(k) = 0$ вырази $\\Delta(k) = b^2 - 4ac(k)$ и реши полученное неравенство относительно $k$. Знак $\\Delta$ решает всё: $\\Delta > 0$ — два различных корня, $\\Delta = 0$ — один (кратный), $\\Delta < 0$ — действительных корней нет.</p><p><strong>Пример 1 (дискриминант с параметром, числовой):</strong> При каких $k$ уравнение $x^2 - 2kx + (k + 6) = 0$ не имеет действительных корней? Считаем: $\\Delta = (-2k)^2 - 4(k + 6) = 4k^2 - 4k - 24 = 4(k - 3)(k + 2)$. Нужно $\\Delta < 0 \\implies (k - 3)(k + 2) < 0 \\implies -2 < k < 3$. На границах $k = -2$ и $k = 3$ имеем $\\Delta = 0$ — ровно один корень, поэтому в ответ «действительных корней нет» границы не входят.</p><p><strong>Пример 2 (полный квадрат с параметром, числовой):</strong> Опиши окружность $x^2 + y^2 - 4x - 2ky + (k^2 + 1) = 0$ при любом $k$. Дополняем квадраты: $(x - 2)^2 - 4 + (y - k)^2 - k^2 + k^2 + 1 = 0 \\implies (x - 2)^2 + (y - k)^2 = 3$. Центр $(2, k)$ скользит по вертикальной прямой $x = 2$, а радиус при любом $k$ равен $\\sqrt{3}$ — параметр меняет только положение центра.</p><p><strong>Бонус (вершина параболы через полный квадрат):</strong> $ax^2 + bx + c = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a}$, экстремум всегда при $x_0 = -\\frac{b}{2a}$. Для $y = x^2 - 2kx + 3k^2 = (x - k)^2 + 2k^2$ минимум равен $2k^2$ и достигается при $x = k$.</p>",
          "mix": "<p><strong>Метод:</strong> для $ax^2 + bx + c(k) = 0$ вырази $\\Delta(k) = b^2 - 4ac(k)$ и реши неравенство относительно $k$.</p><p><strong>Example 1 (дискриминант с параметром):</strong> For which $k$ does $x^2 - 2kx + (k + 6) = 0$ have no real roots? $\\Delta = 4k^2 - 4(k + 6) = 4(k - 3)(k + 2)$. Нет действительных корней $\\iff \\Delta < 0 \\iff (k-3)(k+2) < 0 \\iff -2 < k < 3$. При $k = -2$ и $k = 3$ имеем $\\Delta = 0$ — один кратный корень, границы не входят.</p><p><strong>Example 2 (completing the square with a parameter):</strong> Describe $x^2 + y^2 - 4x - 2ky + (k^2 + 1) = 0$ for every $k$: $(x - 2)^2 + (y - k)^2 = 3$, то есть центр $(2, k)$ движется по прямой $x = 2$, а радиус всегда $\\sqrt{3}$.</p><p><strong>Vertex shortcut:</strong> $ax^2 + bx + c = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a}$; extremum at $x_0 = -\\frac{b}{2a}$. For $y = x^2 - 2kx + 3k^2 = (x - k)^2 + 2k^2$ the minimum is $2k^2$ at $x = k$.</p>",
          "en": "<p><strong>Method for any parameter:</strong> for $ax^2 + bx + c(k) = 0$, express $\\Delta(k) = b^2 - 4ac(k)$ and solve the resulting inequality in $k$. The sign of $\\Delta$ decides everything: $\\Delta > 0$ — two distinct roots, $\\Delta = 0$ — one repeated root, $\\Delta < 0$ — no real roots.</p><p><strong>Example 1 (discriminant with a parameter, numeric):</strong> For which $k$ does $x^2 - 2kx + (k + 6) = 0$ have no real roots? Compute $\\Delta = (-2k)^2 - 4(k + 6) = 4k^2 - 4k - 24 = 4(k - 3)(k + 2)$. No real roots means $\\Delta < 0 \\implies (k - 3)(k + 2) < 0 \\implies -2 < k < 3$. At $k = -2$ and $k = 3$ we have $\\Delta = 0$ — exactly one root — so the boundaries are excluded from the answer.</p><p><strong>Example 2 (completing the square with a parameter, numeric):</strong> Describe the circle $x^2 + y^2 - 4x - 2ky + (k^2 + 1) = 0$ for every $k$. Completing the squares: $(x - 2)^2 - 4 + (y - k)^2 - k^2 + k^2 + 1 = 0 \\implies (x - 2)^2 + (y - k)^2 = 3$. The centre $(2, k)$ slides along the vertical line $x = 2$, while the radius stays $\\sqrt{3}$ for every $k$ — the parameter only moves the centre.</p><p><strong>Bonus (vertex via completing the square):</strong> $ax^2 + bx + c = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a}$, and the extremum is always at $x_0 = -\\frac{b}{2a}$. For $y = x^2 - 2kx + 3k^2 = (x - k)^2 + 2k^2$ the minimum equals $2k^2$ and is reached at $x = k$.</p>"
        }
      },
      {
        "type": "theory",
        "title": {
          "ru": "Теорема Виета: сумма и произведение корней без решения уравнения",
          "mix": "Теорема Виета: $\\alpha+\\beta$ и $\\alpha\\beta$ без решения уравнения",
          "en": "Vieta's Formulas: $\\alpha+\\beta$ and $\\alpha\\beta$ Without Solving"
        },
        "content": {
          "ru": "<ul><li><strong>Формулы Виета</strong> для уравнения $ax^2 + bx + c = 0$ (при $a \\ne 0$): $\\alpha + \\beta = -\\dfrac{b}{a}$ и $\\alpha\\beta = \\dfrac{c}{a}$. Минус в первой формуле — самый частый источник ошибок.</li><li><strong>Главный маршрут:</strong> $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$ — квадрат суммы минус двойное произведение. Работают также $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta$ и $\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta}$.</li></ul><p><strong>Пример (числовой, паттерн тренажёра):</strong> пусть $\\alpha$ и $\\beta$ — корни уравнения $2x^2 - 7x + 4 = 0$. Найдите $\\alpha^2 + \\beta^2$, не решая уравнение. По Виету: $\\alpha + \\beta = \\dfrac{7}{2}$ (минус на минус даёт плюс) и $\\alpha\\beta = \\dfrac{4}{2} = 2$. Тогда $\\alpha^2 + \\beta^2 = \\left(\\dfrac{7}{2}\\right)^2 - 2 \\cdot 2 = \\dfrac{49}{4} - 4 = \\dfrac{33}{4}$.</p>",
          "mix": "<ul><li><strong>Vieta's formulas</strong> for $ax^2 + bx + c = 0$ (при $a \\ne 0$): $\\alpha + \\beta = -\\dfrac{b}{a}$ и $\\alpha\\beta = \\dfrac{c}{a}$. The minus sign in the sum is the classic slip.</li><li><strong>Главный маршрут:</strong> $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$. Also: $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta$ and $\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta}$.</li></ul><p><strong>Example (numeric):</strong> $\\alpha, \\beta$ are the roots of $2x^2 - 7x + 4 = 0$. Find $\\alpha^2 + \\beta^2$ without solving. Vieta: $\\alpha + \\beta = \\dfrac{7}{2}$ and $\\alpha\\beta = 2$. So $\\alpha^2 + \\beta^2 = \\dfrac{49}{4} - 4 = \\dfrac{33}{4}$.</p>",
          "en": "<ul><li><strong>Vieta's formulas</strong> for $ax^2 + bx + c = 0$ (with $a \\ne 0$): $\\alpha + \\beta = -\\dfrac{b}{a}$ and $\\alpha\\beta = \\dfrac{c}{a}$. The minus sign in the sum is the most common slip.</li><li><strong>The key route:</strong> $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$ — the square of the sum minus twice the product. These also work: $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta$ and $\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta}$.</li></ul><p><strong>Worked example (numeric):</strong> let $\\alpha$ and $\\beta$ be the roots of $2x^2 - 7x + 4 = 0$. Find $\\alpha^2 + \\beta^2$ without solving the equation. By Vieta, $\\alpha + \\beta = \\dfrac{7}{2}$ (two minuses give a plus) and $\\alpha\\beta = \\dfrac{4}{2} = 2$. Hence $\\alpha^2 + \\beta^2 = \\left(\\dfrac{7}{2}\\right)^2 - 2 \\cdot 2 = \\dfrac{49}{4} - 4 = \\dfrac{33}{4}$.</p>"
        }
      },
      {
        "type": "trap",
        "title": {
          "ru": "ЛОВУШКА: таблица знаков дискриминанта и посторонние корни",
          "mix": "ЛОВУШКА: знак $\\Delta$ и extraneous roots",
          "en": "TRAP: the Discriminant Sign Table & Extraneous Roots"
        },
        "content": {
          "ru": "<ul><li><strong>Таблица знаков $\\Delta = b^2 - 4ac$:</strong> $\\Delta > 0$ — два различных действительных корня; $\\Delta = 0$ — один (кратный) корень; $\\Delta < 0$ — действительных корней нет. И помни про старший коэффициент: $ax^2 + bx + c > 0$ при всех $x$ тогда и только тогда, когда $a > 0$ <em>и</em> $\\Delta < 0$.</li><li><strong>Границы в ответах с параметром:</strong> «два различных корня» — строгое неравенство; $\\Delta = 0$ — это ровно один корень, а не «один из двух». Смотри формулировку задачи и ставь строгий или нестрогий знак соответственно.</li><li><strong>Посторонний корень:</strong> после возведения в квадрат (или умножения на знаменатель) каждый корень проверяй в исходном уравнении. <strong>Пример:</strong> $\\sqrt{x - 1} = x - 3$. Возводим в квадрат: $x - 1 = x^2 - 6x + 9 \\implies x^2 - 7x + 10 = 0 \\implies x = 2$ или $x = 5$. Проверка: при $x = 2$ слева $\\sqrt{1} = 1$, справа $2 - 3 = -1$ — посторонний корень; при $x = 5$: $\\sqrt{4} = 2 = 5 - 3$ — подходит. Ответ: только $x = 5$.</li><li><strong>Знак в теореме Виета:</strong> $\\alpha + \\beta = -\\dfrac{b}{a}$; для $2x^2 - 7x + 4$ сумма корней равна $+\\dfrac{7}{2}$, а не $-\\dfrac{7}{2}$.</li></ul>",
          "mix": "<ul><li><strong>Таблица знаков $\\Delta$:</strong> $\\Delta > 0$ — two distinct real roots; $\\Delta = 0$ — one repeated root; $\\Delta < 0$ — no real roots. И $ax^2 + bx + c > 0$ для всех $x$ только когда $a > 0$ <em>и</em> $\\Delta < 0$.</li><li><strong>Boundaries with a parameter:</strong> «два различных корня» — строгое неравенство; $\\Delta = 0$ — это один кратный корень, а не «один из двух». Сверяйся с формулировкой задачи.</li><li><strong>Extraneous roots:</strong> после возведения в квадрат проверяй каждый корень в исходном уравнении. Example: $\\sqrt{x - 1} = x - 3$ даёт $x^2 - 7x + 10 = 0$, то есть $x = 2$ или $x = 5$; но при $x = 2$ имеем $\\sqrt{1} = 1 \\ne -1$ — посторонний корень, ответ только $x = 5$.</li><li><strong>Знак в Vieta:</strong> $\\alpha + \\beta = -\\dfrac{b}{a}$; для $2x^2 - 7x + 4$ сумма корней $+\\dfrac{7}{2}$, а не $-\\dfrac{7}{2}$.</li></ul>",
          "en": "<ul><li><strong>The sign table for $\\Delta = b^2 - 4ac$:</strong> $\\Delta > 0$ — two distinct real roots; $\\Delta = 0$ — one repeated root; $\\Delta < 0$ — no real roots. And remember the leading coefficient: $ax^2 + bx + c > 0$ for every $x$ if and only if $a > 0$ <em>and</em> $\\Delta < 0$.</li><li><strong>Boundaries in parameter answers:</strong> «two distinct roots» means a strict inequality; $\\Delta = 0$ gives exactly one root, not «one of two». Match the strict or non-strict sign to the wording of the question.</li><li><strong>Extraneous roots:</strong> after squaring (or multiplying by a denominator), check every candidate in the original equation. Example: $\\sqrt{x - 1} = x - 3$ leads to $x - 1 = x^2 - 6x + 9 \\implies x^2 - 7x + 10 = 0$, so $x = 2$ or $x = 5$. Check: at $x = 2$ the left side is $\\sqrt{1} = 1$ but the right side is $-1$ — extraneous; at $x = 5$, $\\sqrt{4} = 2 = 5 - 3$ — valid. The only root is $x = 5$.</li><li><strong>The Vieta sign:</strong> $\\alpha + \\beta = -\\dfrac{b}{a}$; for $2x^2 - 7x + 4$ the sum of the roots is $+\\dfrac{7}{2}$, not $-\\dfrac{7}{2}$.</li></ul>"
        }
      }
    ]
  },
  {
    "id": "gml-lesson-4",
    "subject": "Math",
    "topic": "Optimization & Logic Math",
    "title": {
      "ru": "Шаблоны 100% решений: прогрессии, комбинаторика, оптимизация и векторы",
      "mix": "100% Templates: Progressions, Combinatorics, Optimization & Vectors",
      "en": "100% Templates: Progressions, Combinatorics, Optimization & Vectors"
    },
    "summary": {
      "ru": "Четыре готовых шаблона для самых «дорогих» задач второй половины теста, чтобы решать их без перебора и паники.",
      "mix": "Four ready-to-use templates for the high-value second-half Math questions.",
      "en": "Four ready-to-use templates for the high-value second-half Math questions."
    },
    "readTime": "5 мин",
    "sections": [
      {
        "title": {
          "ru": "4 готовых шаблона для второй половины теста",
          "mix": "4 Ready Templates for the Second Half",
          "en": "4 Ready Templates for the Second Half"
        },
        "content": {
          "ru": "<ol><li><strong>Оптимизация выручки (задача №30):</strong> составь $R(x) = (\\text{цена} + a x)(\\text{количество} - b x)$, раскрой скобки до $Ax^2 + Bx + C$ и бери вершину $x_0 = -\\frac{B}{2A}$. <strong>Это альтернативный метод</strong> — он удобен, когда скобки уже раскрыты. <strong>Главный метод</strong> (конспекты w4-math-2 и w4x-math-2): «НЕ раскрывай скобки — бери вершину из вершинной формы» (на практике вершина лежит посередине между корнями каждой скобки: $x_{\\max} = \\frac{x_1 + x_2}{2}$).</li><li><strong>Прогрессии:</strong> в арифметической $a_n = a_1 + (n-1)d$, сумма $S_n = \\frac{a_1+a_n}{2}\\cdot n$. В геометрической при $|r| < 1$ бесконечная сумма $S_\\infty = \\frac{b_1}{1-r}$.</li><li><strong>Комбинаторика:</strong> порядок важен (места, цифры, должности) $\\to P(n,r)$; порядок не важен (команда, комитет) $\\to C(n,r)$. «Хотя бы один» = Всего $-$ «Ни одного». В турнире на выбывание с $N$ игроками всегда ровно $N-1$ матчей!</li><li><strong>3D-векторы:</strong> $\\overrightarrow{AB} = B - A$; перпендикулярны $\\iff \\vec{a}\\cdot\\vec{b} = x_1x_2 + y_1y_2 + z_1z_2 = 0$; длина $|\\vec{a}| = \\sqrt{x^2+y^2+z^2}$.</li></ol><p><strong>Полный разбор</strong> правила нокаут-турниров и шаблона прогрессий — в конспектах Combinatorics (w4-math-1, w4x-math-1) и Progressions (w2-math-1, w2x-math-2); <strong>мини-выводы восьми приёмов</strong> (телескоп, гармоническое среднее, возрастная сумма, НОК, двое выбывших, AM-GM, максимум наименьшего, загон у стены) — в конспекте w4-math-2, блок 3.</p>",
          "mix": "<ol><li><strong>Revenue optimization:</strong> write $R(x) = (\\text{price} + ax)(\\text{qty} - bx)$, expand to $Ax^2+Bx+C$, find vertex $x_0 = -\\frac{B}{2A}$. Это <strong>альтернативный метод</strong> (alternative method — handy when the brackets are already expanded). <strong>Главный метод</strong>: «НЕ раскрывай скобки — бери вершину из вершинной формы» (конспекты w4-math-2 / w4x-math-2; вершина посередине между корнями: $x_{\\max} = \\frac{x_1 + x_2}{2}$).</li><li><strong>Progressions:</strong> AP $a_n = a_1+(n-1)d$, $S_n = \\frac{a_1+a_n}{2}n$; GP infinite sum ($|r|<1$) is $S_\\infty = \\frac{b_1}{1-r}$.</li><li><strong>Combinatorics:</strong> order matters $\\to P(n,r)$; order doesn't $\\to C(n,r)$. 'At least one' = Total $-$ 'None'. Knockout tournament with $N$ players always has $N-1$ matches!</li><li><strong>3D Vectors:</strong> $\\overrightarrow{AB} = B - A$; perpendicular $\\iff \\vec{a}\\cdot\\vec{b} = 0$; magnitude $|\\vec{a}| = \\sqrt{x^2+y^2+z^2}$.</li></ol><p><strong>Полный разбор</strong> правила нокаут-турниров и шаблона прогрессий — в конспектах Combinatorics (w4-math-1, w4x-math-1) и Progressions (w2-math-1, w2x-math-2); <strong>мини-выводы восьми приёмов</strong> — в конспекте w4-math-2 (блок 3).</p>",
          "en": "<ol><li><strong>Revenue optimization:</strong> write $R(x) = (\\text{price} + ax)(\\text{qty} - bx)$, expand to $Ax^2+Bx+C$, and take vertex $x_0 = -\\frac{B}{2A}$. <strong>This is the alternative method</strong> — useful when the brackets are already expanded. <strong>Main method</strong> (lessons w4-math-2 and w4x-math-2): \"don't expand the brackets — take the vertex from the vertex form\" (in practice the vertex sits midway between the roots: $x_{\\max} = \\frac{x_1 + x_2}{2}$).</li><li><strong>Progressions:</strong> AP $a_n = a_1+(n-1)d$, $S_n = \\frac{a_1+a_n}{2}n$; GP infinite sum ($|r|<1$) is $S_\\infty = \\frac{b_1}{1-r}$.</li><li><strong>Combinatorics:</strong> order matters $\\to P(n,r)$; order does not $\\to C(n,r)$. 'At least one' = Total $-$ 'None'. A knockout tournament with $N$ players always has $N-1$ matches!</li><li><strong>3D Vectors:</strong> $\\overrightarrow{AB} = B - A$; perpendicular $\\iff \\vec{a}\\cdot\\vec{b} = 0$; magnitude $|\\vec{a}| = \\sqrt{x^2+y^2+z^2}$.</li></ol><p><strong>Full breakdowns</strong> of the knockout-tournament rule and the progressions template live in the Combinatorics notes (w4-math-1, w4x-math-1) and the Progressions notes (w2-math-1, w2x-math-2); <strong>the eight mini-derivations</strong> (telescoping, harmonic mean, age sums, LCM remainders, two drop-outs, AM-GM, the largest possible minimum, the wall enclosure) live in lesson w4-math-2, block 3.</p>"
        }
      }
    ]
  }
]);

  D.questions.push(...[
  {
    "id": "gml-q-1",
    "subject": "Math",
    "topic": "Coordinate & Quadratics",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "Прямая проходит через точки $(2, 5)$ и $(6, 13)$. Найдите уравнение прямой, перпендикулярной ей и проходящей через точку $(4, 1)$.",
      "mix": "A line passes through $(2, 5)$ and $(6, 13)$. Find the equation of the line perpendicular to it passing through $(4, 1)$.",
      "en": "A line passes through $(2, 5)$ and $(6, 13)$. Find the equation of the line perpendicular to it passing through $(4, 1)$."
    },
    "options": {
      "ru": [
        "A) $y = -\\frac{1}{2}x + 3$",
        "B) $y = 2x - 7$",
        "C) $y = -2x + 9$",
        "D) $y = \\frac{1}{2}x - 1$",
        "E) $y = -\\frac{1}{2}x + 1$"
      ],
      "mix": [
        "A) $y = -\\frac{1}{2}x + 3$",
        "B) $y = 2x - 7$",
        "C) $y = -2x + 9$",
        "D) $y = \\frac{1}{2}x - 1$",
        "E) $y = -\\frac{1}{2}x + 1$"
      ],
      "en": [
        "A) $y = -\\frac{1}{2}x + 3$",
        "B) $y = 2x - 7$",
        "C) $y = -2x + 9$",
        "D) $y = \\frac{1}{2}x - 1$",
        "E) $y = -\\frac{1}{2}x + 1$"
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — наклон первой прямой $m_1 = \\frac{13-5}{6-2} = 2$. Перпендикулярная прямая имеет наклон $m_2 = -\\frac{1}{2}$. Подставляем $(4, 1)$: $1 = -\\frac{1}{2}(4) + c \\implies c = 3$.",
        "mix": "A — gradient $m_1 = \\frac{13-5}{6-2} = 2$, so $m_2 = -\\frac{1}{2}$. Plug $(4,1)$: $1 = -2 + c \\implies c = 3$.",
        "en": "A — gradient $m_1 = \\frac{13-5}{6-2} = 2$, so the perpendicular gradient is $m_2 = -\\frac{1}{2}$. Substituting $(4,1)$ gives $1 = -2 + c \\implies c = 3$."
      },
      "distractors": {
        "ru": [
          "B — параллельная прямая ($m=2$), а не перпендикулярная.",
          "C — знак сменили, но дробь не перевернули.",
          "E — забыли найти $c$ и подставили $y=1$ напрямую."
        ],
        "mix": [
          "B — parallel ($m=2$), not perpendicular.",
          "C — negated without taking reciprocal.",
          "E — used $c=1$ directly."
        ],
        "en": [
          "B — parallel line ($m=2$).",
          "C — negated without taking reciprocal.",
          "E — used $c=1$ without solving."
        ]
      }
    }
  },
  {
    "id": "gml-q-2",
    "subject": "Math",
    "topic": "Coordinate & Quadratics",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Окружность задана уравнением $x^2 - 8x + y^2 + 6y = 11$. Найдите её центр и радиус.",
      "mix": "A circle has equation $x^2 - 8x + y^2 + 6y = 11$. Find its centre and radius.",
      "en": "A circle has equation $x^2 - 8x + y^2 + 6y = 11$. Find its centre and radius."
    },
    "options": {
      "ru": [
        "A) Центр $(-4, 3)$, $r = 6$",
        "B) Центр $(4, -3)$, $r = 6$",
        "C) Центр $(4, -3)$, $r = \\sqrt{11}$",
        "D) Центр $(8, -6)$, $r = 6$",
        "E) Центр $(4, 3)$, $r = 36$"
      ],
      "mix": [
        "A) Centre $(-4, 3)$, $r = 6$",
        "B) Centre $(4, -3)$, $r = 6$",
        "C) Centre $(4, -3)$, $r = \\sqrt{11}$",
        "D) Centre $(8, -6)$, $r = 6$",
        "E) Centre $(4, 3)$, $r = 36$"
      ],
      "en": [
        "A) Centre $(-4, 3)$, $r = 6$",
        "B) Centre $(4, -3)$, $r = 6$",
        "C) Centre $(4, -3)$, $r = \\sqrt{11}$",
        "D) Centre $(8, -6)$, $r = 6$",
        "E) Centre $(4, 3)$, $r = 36$"
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — выделяем полные квадраты: $(x-4)^2 - 16 + (y+3)^2 - 9 = 11 \\implies (x-4)^2 + (y+3)^2 = 36$. Значит центр $(4, -3)$ и $r = \\sqrt{36} = 6$.",
        "mix": "B — complete the square: $(x-4)^2 + (y+3)^2 = 11 + 16 + 9 = 36$, so centre $(4, -3)$ and $r = 6$.",
        "en": "B — completing the square gives $(x-4)^2 + (y+3)^2 = 11 + 16 + 9 = 36$, so centre is $(4, -3)$ and $r = 6$."
      },
      "distractors": {
        "ru": [
          "A — перепутаны знаки координат центра.",
          "C — забыли прибавить $16 + 9$ к правой части.",
          "E — указали $r^2 = 36$ вместо $r = 6$."
        ],
        "mix": [
          "A — reversed centre signs.",
          "C — forgot to add $16+9$ to RHS.",
          "E — gave $r^2$ instead of $r$."
        ],
        "en": [
          "A — reversed signs of the centre.",
          "C — forgot to add $16+9$ to RHS.",
          "E — gave $r^2$ instead of $r$."
        ]
      }
    }
  },
  {
    "id": "gml-q-3",
    "subject": "Math",
    "topic": "Coordinate & Quadratics",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "При каких значениях $k$ уравнение $x^2 + (k-2)x + 9 = 0$ имеет ровно один действительный корень?",
      "mix": "For which values of $k$ does $x^2 + (k-2)x + 9 = 0$ have exactly one real root?",
      "en": "For which values of $k$ does $x^2 + (k-2)x + 9 = 0$ have exactly one real root?"
    },
    "options": {
      "ru": [
        "A) $k = 8$ только",
        "B) $k = -6$ или $k = 6$",
        "C) $k = -4$ или $k = 8$",
        "D) $-4 < k < 8$",
        "E) $k = -8$ или $k = 4$"
      ],
      "mix": [
        "A) $k = 8$ only",
        "B) $k = -6$ or $k = 6$",
        "C) $k = -4$ or $k = 8$",
        "D) $-4 < k < 8$",
        "E) $k = -8$ or $k = 4$"
      ],
      "en": [
        "A) $k = 8$ only",
        "B) $k = -6$ or $k = 6$",
        "C) $k = -4$ or $k = 8$",
        "D) $-4 < k < 8$",
        "E) $k = -8$ or $k = 4$"
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — один корень при $D = 0$: $(k-2)^2 - 4\\cdot 1\\cdot 9 = 0 \\implies (k-2)^2 = 36 \\implies k-2 = \\pm 6 \\implies k = 8$ или $k = -4$.",
        "mix": "C — one root $\\iff D=0$: $(k-2)^2 = 36 \\implies k-2 = \\pm 6 \\implies k = 8$ or $k = -4$.",
        "en": "C — exactly one real root means $D = 0$: $(k-2)^2 - 36 = 0 \\implies k - 2 = \\pm 6 \\implies k = 8$ or $k = -4$."
      },
      "distractors": {
        "ru": [
          "A — потерян отрицательный знак $-6$ (ловушка корня!).",
          "B — забыли вычесть 2 после извлечения корня.",
          "D — это интервал, где действительных корней нет ($D < 0$)."
        ],
        "mix": [
          "A — missed $k-2=-6$.",
          "B — forgot $+2$.",
          "D — that is $D < 0$ (no real roots)."
        ],
        "en": [
          "A — missed the negative square root $-6$.",
          "B — forgot to add $2$.",
          "D — that gives $D < 0$ (no real roots)."
        ]
      }
    }
  },
  {
    "id": "gml-q-4",
    "subject": "Math",
    "topic": "Coordinate & Quadratics",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Найдите наименьшее значение функции $f(x) = 2x^2 - 12x + 25$.",
      "mix": "Find the minimum value of the quadratic function $f(x) = 2x^2 - 12x + 25$.",
      "en": "Find the minimum value of the quadratic function $f(x) = 2x^2 - 12x + 25$."
    },
    "options": {
      "ru": [
        "A) $3$",
        "B) $25$",
        "C) $13$",
        "D) $7$",
        "E) $-7$"
      ],
      "mix": [
        "A) $3$",
        "B) $25$",
        "C) $13$",
        "D) $7$",
        "E) $-7$"
      ],
      "en": [
        "A) $3$",
        "B) $25$",
        "C) $13$",
        "D) $7$",
        "E) $-7$"
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — вершина параболы при $x_0 = -\\frac{-12}{2\\cdot 2} = 3$. Подставляем $x=3$: $f(3) = 2(9) - 12(3) + 25 = 18 - 36 + 25 = 7$.",
        "mix": "D — vertex at $x_0 = \\frac{12}{4} = 3$, so $f(3) = 18 - 36 + 25 = 7$.",
        "en": "D — the vertex occurs at $x_0 = -\\frac{-12}{4} = 3$, giving $f(3) = 2(9) - 36 + 25 = 7$."
      },
      "distractors": {
        "ru": [
          "A — это координата $x_0$ вершины, а спрашивается значение функции $f(x_0)$.",
          "C — ошибка при вынесении $2$: $2(x-3)^2$ забирает $18$, а не $12$."
        ],
        "mix": [
          "A — that is $x_0$, not $f(x_0)$.",
          "C — subtracted $12$ instead of $18$."
        ],
        "en": [
          "A — that is $x_0$, not $f(x_0)$.",
          "C — error completing the square ($2\\cdot 9 = 18$, not $12$)."
        ]
      }
    }
  },
  {
    "id": "gml-q-5",
    "subject": "Math",
    "topic": "Coordinate & Quadratics",
    "difficulty": "hard",
    "isMock": false,
    "question": {
      "ru": "При каких значениях $k$ квадратный трёхчлен $kx^2 + 4x + k$ положителен при всех действительных $x$?",
      "mix": "For which values of $k$ is $kx^2 + 4x + k > 0$ for all real $x$?",
      "en": "For which values of $k$ is $kx^2 + 4x + k > 0$ for all real $x$?"
    },
    "options": {
      "ru": [
        "A) $k > 4$",
        "B) $k < -2$ или $k > 2$",
        "C) $-2 < k < 2$",
        "D) $k \\ge 2$",
        "E) $k > 2$"
      ],
      "mix": [
        "A) $k > 4$",
        "B) $k < -2$ or $k > 2$",
        "C) $-2 < k < 2$",
        "D) $k \\ge 2$",
        "E) $k > 2$"
      ],
      "en": [
        "A) $k > 4$",
        "B) $k < -2$ or $k > 2$",
        "C) $-2 < k < 2$",
        "D) $k \\ge 2$",
        "E) $k > 2$"
      ]
    },
    "correctIndex": 4,
    "explanation": {
      "correct": {
        "ru": "E — чтобы парабола всегда лежала строго выше оси $Ox$, нужны два условия: ветви вверх ($k > 0$) и нет корней ($D < 0$). Из $D = 16 - 4k^2 < 0 \\implies k^2 > 4$. С учётом $k > 0$ остаётся только $k > 2$.",
        "mix": "E — we need $k > 0$ (opens upwards) AND $D = 16 - 4k^2 < 0 \\implies k^2 > 4$. Combined: $k > 2$.",
        "en": "E — always positive requires $k > 0$ (opens up) and $D = 16 - 4k^2 < 0 \\implies k^2 > 4$. Together these give $k > 2$."
      },
      "distractors": {
        "ru": [
          "B — забыли условие $k > 0$ (при $k < -2$ ветви вниз и функция отрицательна!).",
          "D — при $k=2$ выражение $(2)(x+1)^2$ равно $0$ при $x=-1$, а нужно строго $>0$."
        ],
        "mix": [
          "B — forgot $k > 0$.",
          "D — at $k=2$, expression hits $0$ at $x=-1$."
        ],
        "en": [
          "B — forgot $k > 0$ (for $k < -2$ it is always negative).",
          "D — at $k=2$ it equals $0$ when $x=-1$."
        ]
      }
    }
  },
  {
    "id": "gml-q-6",
    "subject": "Math",
    "topic": "Coordinate & Quadratics",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Прямая $y = 2x + c$ касается окружности $x^2 + y^2 = 5$. Найдите все возможные значения $c$.",
      "mix": "The line $y = 2x + c$ is tangent to the circle $x^2 + y^2 = 5$. Find all possible values of $c$.",
      "en": "The line $y = 2x + c$ is tangent to the circle $x^2 + y^2 = 5$. Find all possible values of $c$."
    },
    "options": {
      "ru": [
        "A) $c = \\pm 5$",
        "B) $c = 5$ только",
        "C) $c = \\pm \\sqrt{5}$",
        "D) $c = \\pm 25$",
        "E) $c = \\pm 2$"
      ],
      "mix": [
        "A) $c = \\pm 5$",
        "B) $c = 5$ only",
        "C) $c = \\pm \\sqrt{5}$",
        "D) $c = \\pm 25$",
        "E) $c = \\pm 2$"
      ],
      "en": [
        "A) $c = \\pm 5$",
        "B) $c = 5$ only",
        "C) $c = \\pm \\sqrt{5}$",
        "D) $c = \\pm 25$",
        "E) $c = \\pm 2$"
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — подставляем $y = 2x+c$: $x^2 + (2x+c)^2 = 5 \\implies 5x^2 + 4cx + (c^2 - 5) = 0$. Касание означает $D = 0$: $16c^2 - 20(c^2 - 5) = 0 \\implies -4c^2 + 100 = 0 \\implies c^2 = 25 \\implies c = \\pm 5$.",
        "mix": "A — substitute $y=2x+c$: $5x^2+4cx+(c^2-5)=0$. Tangent $\\implies D=0$: $16c^2 - 20(c^2-5) = 0 \\implies c^2 = 25 \\implies c = \\pm 5$.",
        "en": "A — substituting $y=2x+c$ gives $5x^2 + 4cx + (c^2 - 5) = 0$. Tangency requires $D = 0$: $16c^2 - 20(c^2 - 5) = 0 \\implies c^2 = 25 \\implies c = \\pm 5$."
      },
      "distractors": {
        "ru": [
          "B — у окружности две параллельные касательные с наклоном $2$, сверху и снизу.",
          "C — забыли умножить на $5$ в формуле расстояния до прямой."
        ],
        "mix": [
          "B — a circle has two parallel tangents of gradient 2.",
          "C — forgot factor $\\sqrt{1+2^2} = \\sqrt{5}$."
        ],
        "en": [
          "B — there are two parallel tangents.",
          "C — forgot the $\\sqrt{5}$ factor."
        ]
      }
    }
  },
  {
    "id": "gml-q-7",
    "subject": "Math",
    "topic": "Coordinate & Quadratics",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "Точка $M(3, -1)$ является серединой отрезка $AB$, где $A(-1, 5)$. Найдите координаты точки $B$.",
      "mix": "Point $M(3, -1)$ is the midpoint of segment $AB$, where $A(-1, 5)$. Find the coordinates of $B$.",
      "en": "Point $M(3, -1)$ is the midpoint of segment $AB$, where $A(-1, 5)$. Find the coordinates of $B$."
    },
    "options": {
      "ru": [
        "A) $(1, 2)$",
        "B) $(7, -7)$",
        "C) $(5, -3)$",
        "D) $(7, 3)$",
        "E) $(2, -6)$"
      ],
      "mix": [
        "A) $(1, 2)$",
        "B) $(7, -7)$",
        "C) $(5, -3)$",
        "D) $(7, 3)$",
        "E) $(2, -6)$"
      ],
      "en": [
        "A) $(1, 2)$",
        "B) $(7, -7)$",
        "C) $(5, -3)$",
        "D) $(7, 3)$",
        "E) $(2, -6)$"
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — из формулы середины $x_B = 2x_M - x_A = 2(3) - (-1) = 7$, и $y_B = 2y_M - y_A = 2(-1) - 5 = -7$.",
        "mix": "B — $x_B = 2(3) - (-1) = 7$ and $y_B = 2(-1) - 5 = -7$.",
        "en": "B — $x_B = 2x_M - x_A = 6 - (-1) = 7$ and $y_B = 2y_M - y_A = -2 - 5 = -7$."
      },
      "distractors": {
        "ru": [
          "A — это середина отрезка $AM$, а не точка $B$.",
          "C — забыли удвоить координаты $M$."
        ],
        "mix": [
          "A — midpoint of $AM$.",
          "C — forgot to multiply $M$ by 2."
        ],
        "en": [
          "A — midpoint of $AM$ instead of $B$.",
          "C — forgot to double $M$."
        ]
      }
    }
  },
  {
    "id": "gml-q-8",
    "subject": "Math",
    "topic": "Coordinate & Quadratics",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Если $\\alpha$ и $\\beta$ — корни уравнения $2x^2 - 7x + 4 = 0$, найдите значение $\\alpha^2 + \\beta^2$.",
      "mix": "If $\\alpha$ and $\\beta$ are the roots of $2x^2 - 7x + 4 = 0$, find $\\alpha^2 + \\beta^2$.",
      "en": "If $\\alpha$ and $\\beta$ are the roots of $2x^2 - 7x + 4 = 0$, find $\\alpha^2 + \\beta^2$."
    },
    "options": {
      "ru": [
        "A) $\\frac{41}{4}$",
        "B) $\\frac{49}{4}$",
        "C) $\\frac{33}{4}$",
        "D) $41$",
        "E) $\\frac{65}{4}$"
      ],
      "mix": [
        "A) $\\frac{41}{4}$",
        "B) $\\frac{49}{4}$",
        "C) $\\frac{33}{4}$",
        "D) $41$",
        "E) $\\frac{65}{4}$"
      ],
      "en": [
        "A) $\\frac{41}{4}$",
        "B) $\\frac{49}{4}$",
        "C) $\\frac{33}{4}$",
        "D) $41$",
        "E) $\\frac{65}{4}$"
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — по теореме Виета $\\alpha+\\beta = \\frac{7}{2}$ и $\\alpha\\beta = \\frac{4}{2} = 2$. Тогда $\\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta = \\frac{49}{4} - 4 = \\frac{33}{4}$.",
        "mix": "C — Vieta's: $\\alpha+\\beta = \\frac{7}{2}, \\alpha\\beta = 2$. Thus $\\alpha^2+\\beta^2 = \\frac{49}{4} - 4 = \\frac{33}{4}$.",
        "en": "C — by Vieta's formulas, $\\alpha+\\beta = \\frac{7}{2}$ and $\\alpha\\beta = 2$, so $\\alpha^2+\\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta = \\frac{49}{4} - 4 = \\frac{33}{4}$."
      },
      "distractors": {
        "ru": [
          "B — это $(\\alpha+\\beta)^2$, забыли вычесть $2\\alpha\\beta$.",
          "A — вычли $\\alpha\\beta = 2$ вместо $2\\alpha\\beta = 4$."
        ],
        "mix": [
          "B — forgot $-2\\alpha\\beta$.",
          "A — subtracted $\\alpha\\beta$ instead of $2\\alpha\\beta$."
        ],
        "en": [
          "B — forgot to subtract $2\\alpha\\beta$.",
          "A — subtracted $\\alpha\\beta$ instead of $2\\alpha\\beta$."
        ]
      }
    }
  },
  {
    "id": "gml-q-9",
    "subject": "Math",
    "topic": "Progressions",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "В арифметической прогрессии $a_4 = 17$ и $a_{10} = 41$. Найдите сумму первых 12 членов ($S_{12}$).",
      "mix": "In an arithmetic progression, $a_4 = 17$ and $a_{10} = 41$. Find the sum of the first 12 terms ($S_{12}$).",
      "en": "In an arithmetic progression, $a_4 = 17$ and $a_{10} = 41$. Find the sum of the first 12 terms ($S_{12}$)."
    },
    "options": {
      "ru": [
        "A) $288$",
        "B) $348$",
        "C) $312$",
        "D) $324$",
        "E) $360$"
      ],
      "mix": [
        "A) $288$",
        "B) $348$",
        "C) $312$",
        "D) $324$",
        "E) $360$"
      ],
      "en": [
        "A) $288$",
        "B) $348$",
        "C) $312$",
        "D) $324$",
        "E) $360$"
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — $6d = 41 - 17 = 24 \\implies d = 4$. Тогда $a_1 = 17 - 3(4) = 5$, и $a_{12} = 5 + 11(4) = 49$. Отсюда $S_{12} = \\frac{5 + 49}{2} \\cdot 12 = 27 \\cdot 12 = 324$. (Лайфхак: $a_1 + a_{12} = a_4 + a_9$ или $a_3 + a_{10}$!).",
        "mix": "D — $6d = 24 \\implies d=4, a_1=5, a_{12}=49$. So $S_{12} = \\frac{5+49}{2}\\cdot 12 = 324$.",
        "en": "D — $6d = 41 - 17 = 24 \\implies d = 4$. Thus $a_1 = 5$ and $a_{12} = 49$, giving $S_{12} = \\frac{5+49}{2} \\times 12 = 324$."
      },
      "distractors": {
        "ru": [
          "B — ошибка в $a_{12}$: взяли $a_1 + 12d = 53$ вместо $a_1 + 11d = 49$, поэтому $S_{12} = \\frac{5+53}{2} \\cdot 12 = 348$ вместо $324$.",
          "C — умножили на $12$ неправильно ($26 \\cdot 12$)."
        ],
        "mix": [
          "B — ошибка в $a_{12}$: взяли $a_1 + 12d = 53$ вместо $a_1 + 11d = 49$ → $348$ вместо $324$.",
          "C — арифметическая ошибка ($26 \\cdot 12$)."
        ],
        "en": [
          "B — used $a_1 + 12d = 53$ instead of $a_1 + 11d = 49$, giving $348$ instead of $324$.",
          "C — arithmetic slip."
        ]
      }
    }
  },
  {
    "id": "gml-q-10",
    "subject": "Math",
    "topic": "Progressions",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Бесконечная геометрическая прогрессия имеет первый член $b_1 = 18$ и сумму $S_\\infty = 27$. Найдите четвёртый член $b_4$.",
      "mix": "An infinite geometric progression has first term $b_1 = 18$ and sum to infinity $S_\\infty = 27$. Find $b_4$.",
      "en": "An infinite geometric progression has first term $b_1 = 18$ and sum to infinity $S_\\infty = 27$. Find $b_4$."
    },
    "options": {
      "ru": [
        "A) $\\frac{8}{9}$",
        "B) $\\frac{1}{3}$",
        "C) $2$",
        "D) $\\frac{4}{9}$",
        "E) $\\frac{2}{3}$"
      ],
      "mix": [
        "A) $\\frac{8}{9}$",
        "B) $\\frac{1}{3}$",
        "C) $2$",
        "D) $\\frac{4}{9}$",
        "E) $\\frac{2}{3}$"
      ],
      "en": [
        "A) $\\frac{8}{9}$",
        "B) $\\frac{1}{3}$",
        "C) $2$",
        "D) $\\frac{4}{9}$",
        "E) $\\frac{2}{3}$"
      ]
    },
    "correctIndex": 4,
    "explanation": {
      "correct": {
        "ru": "E — из $S_\\infty = \\frac{18}{1-r} = 27 \\implies 1-r = \\frac{18}{27} = \\frac{2}{3} \\implies r = \\frac{1}{3}$. Тогда $b_4 = 18 \\cdot \\left(\\frac{1}{3}\\right)^3 = \\frac{18}{27} = \\frac{2}{3}$.",
        "mix": "E — $27 = \\frac{18}{1-r} \\implies 1-r = \\frac{2}{3} \\implies r = \\frac{1}{3}$. Then $b_4 = 18 \\cdot (\\frac{1}{3})^3 = \\frac{2}{3}$.",
        "en": "E — $27 = \\frac{18}{1-r} \\implies r = \\frac{1}{3}$. Hence $b_4 = 18 \\cdot (\\frac{1}{3})^3 = \\frac{18}{27} = \\frac{2}{3}$."
      },
      "distractors": {
        "ru": [
          "B — это значение знаменателя $r$.",
          "C — это $b_3 = 18 \\cdot (1/3)^2$ (ошибка на 1 шаг!)."
        ],
        "mix": [
          "B — that is $r$.",
          "C — that is $b_3$."
        ],
        "en": [
          "B — that is the common ratio $r$.",
          "C — that is $b_3$."
        ]
      }
    }
  },
  {
    "id": "gml-q-12",
    "subject": "Math",
    "topic": "Progressions",
    "difficulty": "hard",
    "isMock": false,
    "question": {
      "ru": "Числа $k-1$, $k+3$ и $3k+1$ образуют три последовательных члена геометрической прогрессии с положительными членами. Найдите $k$.",
      "mix": "The numbers $k-1$, $k+3$, and $3k+1$ form three consecutive terms of a geometric progression with positive terms. Find $k$.",
      "en": "The numbers $k-1$, $k+3$, and $3k+1$ form three consecutive terms of a geometric progression with positive terms. Find $k$."
    },
    "options": {
      "ru": [
        "A) $3$",
        "B) $5$",
        "C) $1$",
        "D) $6$",
        "E) $4$"
      ],
      "mix": [
        "A) $3$",
        "B) $5$",
        "C) $1$",
        "D) $6$",
        "E) $4$"
      ],
      "en": [
        "A) $3$",
        "B) $5$",
        "C) $1$",
        "D) $6$",
        "E) $4$"
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — свойство среднего члена: $(k+3)^2 = (k-1)(3k+1) \\implies k^2 + 6k + 9 = 3k^2 - 2k - 1 \\implies 2k^2 - 8k - 10 = 0 \\implies k^2 - 4k - 5 = 0$. Корни $k = 5$ и $k = -1$. При $k=-1$ члены неположительные ($-2, 2, -2$), значит подходит $k = 5$ (члены $4, 8, 16$).",
        "mix": "B — $(k+3)^2 = (k-1)(3k+1) \\implies k^2 - 4k - 5 = 0 \\implies k=5$ or $-1$. Positive terms require $k=5$ ($4, 8, 16$).",
        "en": "B — $(k+3)^2 = (k-1)(3k+1) \\implies k^2 - 4k - 5 = 0 \\implies k=5$ or $-1$. Positive terms require $k = 5$ (terms $4, 8, 16$)."
      },
      "distractors": {
        "ru": [
          "C — при $k=1$ первый член равен $0$, что невозможно в геометрической прогрессии."
        ],
        "mix": [
          "C — makes the first term $0$."
        ],
        "en": [
          "C — gives $0$ as the first term."
        ]
      }
    }
  },
  {
    "id": "gml-q-13",
    "subject": "Math",
    "topic": "Progressions",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "Сколько целых чисел от $10$ до $100$ включительно делятся на $3$ без остатка?",
      "mix": "How many integers from $10$ to $100$ inclusive are divisible by $3$?",
      "en": "How many integers from $10$ to $100$ inclusive are divisible by $3$?"
    },
    "options": {
      "ru": [
        "A) $29$",
        "B) $31$",
        "C) $30$",
        "D) $33$",
        "E) $28$"
      ],
      "mix": [
        "A) $29$",
        "B) $31$",
        "C) $30$",
        "D) $33$",
        "E) $28$"
      ],
      "en": [
        "A) $29$",
        "B) $31$",
        "C) $30$",
        "D) $33$",
        "E) $28$"
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — первое кратное $12 = 3\\cdot 4$, последнее $99 = 3\\cdot 33$. Количество чисел от $4$ до $33$ включительно: $33 - 4 + 1 = 30$.",
        "mix": "C — from $12=3\\cdot 4$ to $99=3\\cdot 33$: count $= 33 - 4 + 1 = 30$.",
        "en": "C — multiples run from $12 = 3\\times 4$ to $99 = 3\\times 33$, giving $33 - 4 + 1 = 30$ numbers."
      },
      "distractors": {
        "ru": [
          "A — забыли $+1$ в формуле включения границ ($33 - 4 = 29$).",
          "D — посчитали кратные от $1$ до $100$, не вычитая $3, 6, 9$."
        ],
        "mix": [
          "A — forgot $+1$ for inclusive count.",
          "D — counted from $1$ to $100$."
        ],
        "en": [
          "A — forgot $+1$ for inclusive endpoints.",
          "D — counted from $1$ to $100$."
        ]
      }
    }
  },
  {
    "id": "gml-q-15",
    "subject": "Math",
    "topic": "Logs & Powers",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Упростите выражение $\\frac{8^{2/3} \\cdot 27^{-1/3}}{4^{-1/2}}$.",
      "mix": "Simplify $\\frac{8^{2/3} \\cdot 27^{-1/3}}{4^{-1/2}}$.",
      "en": "Simplify $\\frac{8^{2/3} \\cdot 27^{-1/3}}{4^{-1/2}}$."
    },
    "options": {
      "ru": [
        "A) $\\frac{4}{3}$",
        "B) $\\frac{2}{3}$",
        "C) $\\frac{3}{8}$",
        "D) $12$",
        "E) $\\frac{8}{3}$"
      ],
      "mix": [
        "A) $\\frac{4}{3}$",
        "B) $\\frac{2}{3}$",
        "C) $\\frac{3}{8}$",
        "D) $12$",
        "E) $\\frac{8}{3}$"
      ],
      "en": [
        "A) $\\frac{4}{3}$",
        "B) $\\frac{2}{3}$",
        "C) $\\frac{3}{8}$",
        "D) $12$",
        "E) $\\frac{8}{3}$"
      ]
    },
    "correctIndex": 4,
    "explanation": {
      "correct": {
        "ru": "E — считаем по частям: $8^{2/3} = (2^3)^{2/3} = 4$; $27^{-1/3} = \\frac{1}{3}$; $4^{-1/2} = \\frac{1}{2}$. Итого $\\frac{4 \\cdot \\frac{1}{3}}{\\frac{1}{2}} = \\frac{4}{3} \\cdot 2 = \\frac{8}{3}$.",
        "mix": "E — $8^{2/3}=4$, $27^{-1/3}=1/3$, $4^{-1/2}=1/2$. Result: $(4/3) \\div (1/2) = 8/3$.",
        "en": "E — $8^{2/3}=4$, $27^{-1/3}=\\frac{1}{3}$, and $4^{-1/2}=\\frac{1}{2}$. Thus $\\frac{4/3}{1/2} = \\frac{8}{3}$."
      },
      "distractors": {
        "ru": [
          "B — умножили на $\\frac{1}{2}$ вместо деления на $\\frac{1}{2}$.",
          "D — потеряли минус в показателе степени у $27^{-1/3}$."
        ],
        "mix": [
          "B — multiplied by $1/2$ instead of dividing.",
          "D — ignored negative exponent on $27$."
        ],
        "en": [
          "B — multiplied by $1/2$ instead of dividing.",
          "D — ignored the minus sign on $27^{-1/3}$."
        ]
      }
    }
  },
  {
    "id": "gml-q-16",
    "subject": "Math",
    "topic": "Logs & Powers",
    "difficulty": "hard",
    "isMock": false,
    "question": {
      "ru": "Решите уравнение $9^x - 4 \\cdot 3^{x+1} + 27 = 0$.",
      "mix": "Solve $9^x - 4 \\cdot 3^{x+1} + 27 = 0$.",
      "en": "Solve $9^x - 4 \\cdot 3^{x+1} + 27 = 0$."
    },
    "options": {
      "ru": [
        "A) $x = 1$ и $x = 2$",
        "B) $x = 3$ и $x = 9$",
        "C) $x = 1$ только",
        "D) $x = 0$ и $x = 2$",
        "E) $x = 2$ только"
      ],
      "mix": [
        "A) $x = 1$ and $x = 2$",
        "B) $x = 3$ and $x = 9$",
        "C) $x = 1$ only",
        "D) $x = 0$ and $x = 2$",
        "E) $x = 2$ only"
      ],
      "en": [
        "A) $x = 1$ and $x = 2$",
        "B) $x = 3$ and $x = 9$",
        "C) $x = 1$ only",
        "D) $x = 0$ and $x = 2$",
        "E) $x = 2$ only"
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — замечаем $3^{x+1} = 3 \\cdot 3^x$. Замена $t = 3^x > 0$: $t^2 - 12t + 27 = 0 \\implies (t-3)(t-9) = 0$. Отсюда $3^x = 3 \\implies x = 1$ и $3^x = 9 \\implies x = 2$.",
        "mix": "A — $3^{x+1} = 3\\cdot 3^x$. Let $t=3^x$: $t^2 - 12t + 27 = 0 \\implies t=3, 9 \\implies x=1, 2$.",
        "en": "A — rewrite $3^{x+1} = 3\\cdot 3^x$ and let $t = 3^x$: $t^2 - 12t + 27 = 0 \\implies t = 3$ or $9$, so $x = 1$ or $2$."
      },
      "distractors": {
        "ru": [
          "B — это значения $t = 3^x$, а не самого $x$!",
          "C — забыли умножить $4$ на $3$ при вынесении $3^1$."
        ],
        "mix": [
          "B — those are $t=3^x$, not $x$.",
          "C — forgot $3^1$ factor."
        ],
        "en": [
          "B — those are $t = 3^x$, not $x$.",
          "C — forgot the factor of $3$ from $3^{x+1}$."
        ]
      }
    }
  },
  {
    "id": "gml-q-17",
    "subject": "Math",
    "topic": "Logs & Powers",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Вычислите $\\log_9(27) + \\log_4(32)$.",
      "mix": "Evaluate $\\log_9(27) + \\log_4(32)$.",
      "en": "Evaluate $\\log_9(27) + \\log_4(32)$."
    },
    "options": {
      "ru": [
        "A) $3$",
        "B) $4$",
        "C) $\\frac{7}{2}$",
        "D) $\\frac{9}{2}$",
        "E) $5$"
      ],
      "mix": [
        "A) $3$",
        "B) $4$",
        "C) $\\frac{7}{2}$",
        "D) $\\frac{9}{2}$",
        "E) $5$"
      ],
      "en": [
        "A) $3$",
        "B) $4$",
        "C) $\\frac{7}{2}$",
        "D) $\\frac{9}{2}$",
        "E) $5$"
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — лайфхак $\\log_{a^m}(a^n) = \\frac{n}{m}$: $\\log_{3^2}(3^3) = \\frac{3}{2}$ и $\\log_{2^2}(2^5) = \\frac{5}{2}$. Складываем: $\\frac{3}{2} + \\frac{5}{2} = \\frac{8}{2} = 4$.",
        "mix": "B — $\\log_{3^2}(3^3) = \\frac{3}{2}$ and $\\log_{2^2}(2^5) = \\frac{5}{2}$, sum $= 4$.",
        "en": "B — using $\\log_{a^m}(a^n) = \\frac{n}{m}$: $\\log_{3^2}(3^3) = \\frac{3}{2}$ and $\\log_{2^2}(2^5) = \\frac{5}{2}$, so $\\frac{3}{2} + \\frac{5}{2} = 4$."
      },
      "distractors": {
        "ru": [
          "A — оба логарифма упростили неверно: $\\log_9 27$ взят за $1$, а $\\log_4 32$ за $2$ ($\\log_4 16$): $1 + 2 = 3$.",
          "C — второй член взяли за $2$ ($\\log_4(16)$ вместо $\\log_4(32)$): $3/2 + 2 = 7/2$."
        ],
        "mix": [
          "A — $\\log_9 27$ взят за $1$, а $\\log_4 32$ за $2$ ($\\log_4 16$): $1 + 2 = 3$.",
          "C — второй член взяли за $2$ ($\\log_4 16$ вместо $\\log_4 32$): $3/2 + 2 = 7/2$."
        ],
        "en": [
          "A — both logs simplified wrongly: $\\log_9 27$ taken as $1$ and $\\log_4 32$ as $2$ ($\\log_4 16$): $1 + 2 = 3$.",
          "C — the second term taken as $\\log_4(16) = 2$ instead of $\\log_4(32) = 5/2$, giving $3/2 + 2 = 7/2$."
        ]
      }
    }
  },
  {
    "id": "gml-q-18",
    "subject": "Math",
    "topic": "Combinatorics",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Из 6 девушек и 4 юношей нужно выбрать команду из 4 человек, в которой будет ХОТЯ БЫ ОДИН юноша. Сколькими способами это можно сделать?",
      "mix": "From 6 girls and 4 boys, a team of 4 must include AT LEAST ONE boy. How many ways are there?",
      "en": "From 6 girls and 4 boys, a team of 4 must include AT LEAST ONE boy. How many ways are there?"
    },
    "options": {
      "ru": [
        "A) $180$",
        "B) $210$",
        "C) $195$",
        "D) $190$",
        "E) $120$"
      ],
      "mix": [
        "A) $180$",
        "B) $210$",
        "C) $195$",
        "D) $190$",
        "E) $120$"
      ],
      "en": [
        "A) $180$",
        "B) $210$",
        "C) $195$",
        "D) $190$",
        "E) $120$"
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — лайфхак «Хотя бы один = Всего − Ни одного»: всего команд $C(10, 4) = \\frac{10\\cdot 9\\cdot 8\\cdot 7}{4!} = 210$. Команд без юношей (только из 6 девушек): $C(6, 4) = 15$. Итого $210 - 15 = 195$.",
        "mix": "C — лайфхак «at least one = total − none»: всего команд $C(10,4) = 210$, команд без юношей $C(6,4) = 15$ → $210 - 15 = 195$.",
        "en": "C — 'At least one' = Total $-$ 'None': $C(10,4) - C(6,4) = 210 - 15 = 195$."
      },
      "distractors": {
        "ru": [
          "B — это все команды без ограничения: $C(10,4) = 210$.",
          "D — вычли $C(6,3) = 20$ вместо $C(6,4) = 15$: $210 - 20 = 190$.",
          "A — путают $C$ и $P$: в «ни одного юноши» нужно $C(6,4) = 15$ (сочетания), а не размещения — $P(6,4) = 360$, да и $P(6,2) = 30$; вариант $180 = 210 - 30$ — вычли $30$ вместо $15$."
        ],
        "mix": [
          "B — все команды без ограничения: $C(10,4) = 210$.",
          "D — вычли $C(6,3) = 20$ вместо $C(6,4) = 15$: $210 - 20 = 190$.",
          "A — путают $P$ и $C$: «ни одного юноши» — это $C(6,4) = 15$, а не размещения ($P(6,2) = 30$); $180 = 210 - 30$."
        ],
        "en": [
          "B — all teams with no restriction: $C(10,4) = 210$.",
          "D — subtracted $C(6,3) = 20$ instead of $C(6,4) = 15$: $210 - 20 = 190$.",
          "A — mixes up $C$ and $P$: the 'no boys' count is $C(6,4) = 15$ (combinations), not an arrangement count ($P(6,4) = 360$, $P(6,2) = 30$); $180 = 210 - 30$ subtracts $30$ instead of $15$."
        ]
      }
    }
  },
  {
    "id": "gml-q-19",
    "subject": "Math",
    "topic": "Combinatorics",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Сколькими способами 6 друзей могут сесть в ряд, если Алия и Дана обязательно должны сидеть рядом?",
      "mix": "In how many ways can 6 friends sit in a row if Aliya and Dana must sit next to each other?",
      "en": "In how many ways can 6 friends sit in a row if Aliya and Dana must sit next to each other?"
    },
    "options": {
      "ru": [
        "A) $480$",
        "B) $120$",
        "C) $720$",
        "D) $240$",
        "E) $360$"
      ],
      "mix": [
        "A) $480$",
        "B) $120$",
        "C) $720$",
        "D) $240$",
        "E) $360$"
      ],
      "en": [
        "A) $480$",
        "B) $120$",
        "C) $720$",
        "D) $240$",
        "E) $360$"
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — метод «склейки»: склеиваем Алию и Дану в один блок. Теперь у нас $5$ объектов $\\to 5! = 120$ перестановок. Внутри блока девочки могут поменяться местами ($2!$ способа). Итого $120 \\times 2 = 240$.",
        "mix": "D — метод «склейки» (glue method): склеиваем Алию и Дану в 1 блок → $5! = 120$ перестановок блоков, внутри блока $2!$ → итого $120 \\times 2 = 240$.",
        "en": "D — treat Aliya and Dana as a single block: $5!$ arrangements of the 5 units $\\times 2!$ internal orders $= 120 \\times 2 = 240$."
      },
      "distractors": {
        "ru": [
          "B — забыли умножить на $2!$ (Алия-Дана и Дана-Алия).",
          "C — это $6!$ без ограничений."
        ],
        "mix": [
          "B — забыли умножить на $2!$ (внутренние перестановки блока).",
          "C — это $6!$ без ограничений."
        ],
        "en": [
          "B — forgot the $2!$ factor.",
          "C — that is $6!$."
        ]
      }
    }
  },
  {
    "id": "gml-q-20",
    "subject": "Math",
    "topic": "Combinatorics",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "В олимпийском турнире на выбывание участвуют 64 теннисиста (проигравший сразу выбывает). Сколько всего матчей будет сыграно до выявления чемпиона?",
      "mix": "A knockout tennis tournament has 64 players (loser is eliminated immediately). How many matches are played in total to crown the champion?",
      "en": "A knockout tennis tournament has 64 players (loser is eliminated immediately). How many matches are played in total to crown the champion?"
    },
    "options": {
      "ru": [
        "A) $127$",
        "B) $64$",
        "C) $32$",
        "D) $62$",
        "E) $63$"
      ],
      "mix": [
        "A) $127$",
        "B) $64$",
        "C) $32$",
        "D) $62$",
        "E) $63$"
      ],
      "en": [
        "A) $127$",
        "B) $64$",
        "C) $32$",
        "D) $62$",
        "E) $63$"
      ]
    },
    "correctIndex": 4,
    "explanation": {
      "correct": {
        "ru": "E — лайфхак за 2 секунды: в каждом матче выбывает ровно $1$ человек. Чтобы остался $1$ чемпион, должны выбыть $64 - 1 = 63$ игрока, значит сыграно ровно $63$ матча!",
        "mix": "E — лайфхак: каждый матч выбывает ровно $1$ игрок (each match eliminates 1 player); чтобы остался $1$ чемпион, должны выбыть $64 - 1 = 63$ игрока → ровно $63$ матча.",
        "en": "E — every match eliminates exactly 1 player. Leaving 1 winner requires eliminating $64 - 1 = 63$ players, so $63$ matches."
      },
      "distractors": {
        "ru": [
          "B — чемпион не проигрывает ни одного матча.",
          "C — это число матчей только в первом раунде."
        ],
        "mix": [
          "B — чемпион не проигрывает ни одного матча.",
          "C — это матчи только первого раунда ($64 : 2 = 32$)."
        ],
        "en": [
          "B — the champion never loses.",
          "C — round 1 only."
        ]
      }
    }
  },
  {
    "id": "gml-q-21",
    "subject": "Math",
    "topic": "Optimization & Logic Math",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Кафе продаёт $200$ кофе в день по цене $1000$ тенге. Менеджер заметил, что каждое повышение цены на $100$ тенге снижает продажи на $10$ стаканов. При какой цене дневная выручка будет максимальной?",
      "mix": "A cafe sells $200$ coffees a day at $1000$ tenge. Raising the price by $100$ tenge reduces daily sales by $10$ cups. What price maximises daily revenue?",
      "en": "A cafe sells $200$ coffees a day at $1000$ tenge. Raising the price by $100$ tenge reduces daily sales by $10$ cups. What price maximises daily revenue?"
    },
    "options": {
      "ru": [
        "A) $1500$ тенге",
        "B) $1400$ тенге",
        "C) $1600$ тенге",
        "D) $2000$ тенге",
        "E) $1250$ тенге"
      ],
      "mix": [
        "A) $1500$ tenge",
        "B) $1400$ tenge",
        "C) $1600$ tenge",
        "D) $2000$ tenge",
        "E) $1250$ tenge"
      ],
      "en": [
        "A) $1500$ tenge",
        "B) $1400$ tenge",
        "C) $1600$ tenge",
        "D) $2000$ tenge",
        "E) $1250$ tenge"
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — пусть цену подняли $x$ раз по $100$ тг. Выручка $R(x) = (1000 + 100x)(200 - 10x) = 1000(10 + x)(20 - x)$. Корни параболы $x=-10$ и $x=20$, вершина ровно посередине: $x_0 = \\frac{-10+20}{2} = 5$! Цена $= 1000 + 500 = 1500$ тг.",
        "mix": "A — $R(x) = (1000+100x)(200-10x) = 1000(10+x)(20-x)$. Midpoint of roots $-10$ and $20$ is $x=5$, price $= 1500$.",
        "en": "A — $R(x) = (1000+100x)(200-10x) = 1000(10+x)(20-x)$. The vertex is halfway between roots $-10$ and $20$, at $x = 5$, so price $= 1500$."
      },
      "distractors": {
        "ru": [
          "D — при $2000$ ($x=10$) продажи упадут до $100$, выручка $200\\,000$ меньше максимальной $225\\,000$."
        ],
        "mix": [
          "D — gives $200,000 < 225,000$."
        ],
        "en": [
          "D — gives $200,000$, less than the peak $225,000$."
        ]
      }
    }
  },
  {
    "id": "gml-q-22",
    "subject": "Math",
    "topic": "Optimization & Logic Math",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Сумма двух неотрицательных чисел равна $18$. Каково максимально возможное значение их произведения?",
      "mix": "Two non-negative numbers sum to $18$. What is the maximum possible value of their product?",
      "en": "Two non-negative numbers sum to $18$. What is the maximum possible value of their product?"
    },
    "options": {
      "ru": [
        "A) $80$",
        "B) $81$",
        "C) $72$",
        "D) $90$",
        "E) $64$"
      ],
      "mix": [
        "A) $80$",
        "B) $81$",
        "C) $72$",
        "D) $90$",
        "E) $64$"
      ],
      "en": [
        "A) $80$",
        "B) $81$",
        "C) $72$",
        "D) $90$",
        "E) $64$"
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — правило максимума: произведение при фиксированной сумме максимально, когда числа равны ($9$ и $9$): $9 \\times 9 = 81$.",
        "mix": "B — product is maximised when the numbers are equal ($9 \\times 9 = 81$).",
        "en": "B — for a fixed sum, the product is maximised when the two numbers are equal: $9 \\times 9 = 81$."
      },
      "distractors": {
        "ru": [
          "A — это $8 \\times 10$, когда числа не равны."
        ],
        "mix": [
          "A — $8 \\times 10$."
        ],
        "en": [
          "A — $8 \\times 10$ when unequal."
        ]
      }
    }
  }
]);
})();
