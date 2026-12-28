/* ============================================================
   data/week5_math_boost.js — Боевой буст по математике (22 вопроса + конспект)

   Локализация: каждое локализуемое поле — объект { ru, mix, en }.
     ru  — всё по-русски (английские маркеры с переводом в скобках);
     mix — вопрос и варианты ответов на английском (как на реальном тесте),
           разборы по-русски с английскими терминами;
     en  — всё по-английски, без кириллицы.
   Читается через CDPi18n.L() / Lq() / Ll().
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= LESSON (MISSING CARDIFF PATTERNS) =================
  D.lessons.push({
    id: "w5m-lesson-1",
    subject: "Math",
    topic: "Mental Algebra",
    title: {
      ru: "Боевой буст: корни $\\sqrt[4]{x}$, группировка дробей и устный счёт под корнем",
      mix: "Боевой буст: корни $\\sqrt[4]{x}$, группировка дробей и устный счёт под корнем",
      en: "Battle boost: fourth roots $\\sqrt[4]{x}$, grouping fractions and mental arithmetic under a root"
    },
    readTime: "5 мин",
    summary: {
      ru: "Три приёма из реального пробника Cardiff, которые пугают с виду, но решаются за 40 секунд.",
      mix: "Три приёма из реального пробника Cardiff, которые пугают с виду, но решаются за 40 секунд.",
      en: "Three techniques from a real Cardiff mock paper that look frightening but take forty seconds each."
    },
    sections: [
      {
        type: "theory",
        title: {
          ru: "1. Системы с корнями высокой степени ($\\sqrt[4]{x}$)",
          mix: "1. Системы с корнями высокой степени ($\\sqrt[4]{x}$)",
          en: "1. Systems with high-order roots ($\\sqrt[4]{x}$)"
        },
        content: {
          ru: "Видишь $2\\sqrt[4]{x} + \\sqrt[4]{y} = 7$? Не возводи в 4-ю степень! Сразу делай замену (substitution) $u = \\sqrt[4]{x} \\ge 0$ и $v = \\sqrt[4]{y} \\ge 0$. Получается обычная линейная система $2u + v = 7$, находишь $u$ и $v$, и только в конце возводишь в 4-ю степень: $x = u^4, y = v^4$.",
          mix: "Видишь $2\\sqrt[4]{x} + \\sqrt[4]{y} = 7$? Не возводи в 4-ю степень! Сразу делай substitution $u = \\sqrt[4]{x} \\ge 0$ и $v = \\sqrt[4]{y} \\ge 0$. Получается обычная linear system $2u + v = 7$, находишь $u$ и $v$, и только в конце возводишь в 4-ю степень: $x = u^4, y = v^4$.",
          en: "Do you see $2\\sqrt[4]{x} + \\sqrt[4]{y} = 7$? Do not raise it to the fourth power. Substitute $u = \\sqrt[4]{x} \\ge 0$ and $v = \\sqrt[4]{y} \\ge 0$ at once: you get the ordinary linear system $2u + v = 7$, solve for $u$ and $v$, and only at the end raise to the fourth power, $x = u^4$, $y = v^4$."
        }
      },
      {
        type: "theory",
        title: {
          ru: "2. Устный счёт под корнем: $\\sqrt{a^2 \\cdot b^2 - c^2}$",
          mix: "2. Устный счёт под корнем: $\\sqrt{a^2 \\cdot b^2 - c^2}$",
          en: "2. Mental arithmetic under a root: $\\sqrt{a^2 \\cdot b^2 - c^2}$"
        },
        content: {
          ru: "Внутри корня всегда спрятана разность квадратов (difference of squares) $A^2 - B^2 = (A-B)(A+B)$! Например, $9^2 \\cdot 5.3^2 - 25.2^2 = (9 \\cdot 5.3)^2 - 25.2^2 = 47.7^2 - 25.2^2 = (47.7 - 25.2)(47.7 + 25.2) = 22.5 \\cdot 72.9$. А это $\\frac{45}{2} \\cdot \\frac{729}{10} = \\frac{9 \\cdot 729}{4} = \\left(\\frac{3 \\cdot 27}{2}\\right)^2 = 40.5^2$ — и последний шаг: $\\sqrt{9^2 \\cdot 5.3^2 - 25.2^2} = \\sqrt{40.5^2} = 40.5$. Тот же приём до конца, как в задаче пробника: $\\sqrt{5^2 \\cdot 6.5^2 - 19.5^2}$. Шаг 1: сворачиваем произведение квадратов в один квадрат: $5 \\cdot 6.5 = 32.5$, под корнем $32.5^2 - 19.5^2$. Шаг 2: разность квадратов: $(32.5 - 19.5)(32.5 + 19.5) = 13 \\cdot 52 = 676$. Шаг 3: извлекаем корень: $676 = 13^2 \\cdot 2^2 \\implies \\sqrt{676} = 13 \\cdot 2 = 26$.",
          mix: "Внутри корня всегда спрятана difference of squares $A^2 - B^2 = (A-B)(A+B)$! Например, $9^2 \\cdot 5.3^2 - 25.2^2 = (9 \\cdot 5.3)^2 - 25.2^2 = 47.7^2 - 25.2^2 = (47.7 - 25.2)(47.7 + 25.2) = 22.5 \\cdot 72.9$. А это $\\frac{45}{2} \\cdot \\frac{729}{10} = \\frac{9 \\cdot 729}{4} = \\left(\\frac{3 \\cdot 27}{2}\\right)^2 = 40.5^2$ — и финальный шаг: $\\sqrt{9^2 \\cdot 5.3^2 - 25.2^2} = \\sqrt{40.5^2} = 40.5$. Тот же приём до конца, как в задаче пробника: $\\sqrt{5^2 \\cdot 6.5^2 - 19.5^2}$. Шаг 1: сворачиваем произведение квадратов: $5 \\cdot 6.5 = 32.5$, под корнем $32.5^2 - 19.5^2$. Шаг 2: difference of squares: $(32.5 - 19.5)(32.5 + 19.5) = 13 \\cdot 52 = 676$. Шаг 3: извлекаем root: $676 = 13^2 \\cdot 2^2 \\implies \\sqrt{676} = 13 \\cdot 2 = 26$.",
          en: "A difference of squares $A^2 - B^2 = (A-B)(A+B)$ is always hiding under the root. For example, $9^2 \\cdot 5.3^2 - 25.2^2 = (9 \\cdot 5.3)^2 - 25.2^2 = 47.7^2 - 25.2^2 = (47.7 - 25.2)(47.7 + 25.2) = 22.5 \\cdot 72.9$, and $\\frac{45}{2} \\cdot \\frac{729}{10} = \\frac{9 \\cdot 729}{4} = \\left(\\frac{3 \\cdot 27}{2}\\right)^2 = 40.5^2$ — the final step being $\\sqrt{9^2 \\cdot 5.3^2 - 25.2^2} = \\sqrt{40.5^2} = 40.5$. The same trick carried all the way through, exactly like the mock-paper task: $\\sqrt{5^2 \\cdot 6.5^2 - 19.5^2}$. Step 1: fold the product of squares into one square: $5 \\cdot 6.5 = 32.5$, so the radicand is $32.5^2 - 19.5^2$. Step 2: difference of squares: $(32.5 - 19.5)(32.5 + 19.5) = 13 \\cdot 52 = 676$. Step 3: extract the root: $676 = 13^2 \\cdot 2^2$, hence $\\sqrt{676} = 13 \\cdot 2 = 26$."
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "3. Группировка дробей с $x$ и $y$",
          mix: "3. Группировка дробей с $x$ и $y$",
          en: "3. Grouping fractions in $x$ and $y$"
        },
        content: {
          ru: "Если видишь дробь с $x^2 + xy + \\dots$, выдели полный квадрат или разность квадратов по $x$, а $y$ вынеси за скобку (factorise): $x^2 - 4 + y(x - 2) = (x-2)(x+2) + y(x-2) = (x-2)(x+y+2)$.",
          mix: "Если видишь дробь с $x^2 + xy + \\dots$, выдели полный квадрат или difference of squares по $x$, а $y$ вынеси за скобку (factorise): $x^2 - 4 + y(x - 2) = (x-2)(x+2) + y(x-2) = (x-2)(x+y+2)$.",
          en: "When a fraction contains $x^2 + xy + \\dots$, complete the square or use a difference of squares in $x$, and factor $y$ out: $x^2 - 4 + y(x - 2) = (x-2)(x+2) + y(x-2) = (x-2)(x+y+2)$."
        }
      }
    ]
  });

  // ================= QUESTIONS (22 MATH BOOST) =================
  D.questions.push(
    // --- Mental Algebra (пропущенные типы Cardiff + устный счёт) ---
    {
      id: "w5m-q-1",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Решите систему уравнений: $\\begin{cases} 3\\sqrt[4]{x} + \\sqrt[4]{y} = 8 \\\\ \\sqrt[4]{x} + 2\\sqrt[4]{y} = 11 \\end{cases}$",
        mix: "Solve the system of equations: $\\begin{cases} 3\\sqrt[4]{x} + \\sqrt[4]{y} = 8 \\\\ \\sqrt[4]{x} + 2\\sqrt[4]{y} = 11 \\end{cases}$",
        en: "Solve the system of equations: $\\begin{cases} 3\\sqrt[4]{x} + \\sqrt[4]{y} = 8 \\\\ \\sqrt[4]{x} + 2\\sqrt[4]{y} = 11 \\end{cases}$"
      },
      options: {
        ru: [
          "A) $x = 1, y = 256$",
          "B) $x = 16, y = 81$",
          "C) $x = 81, y = 16$",
          "D) $x = 1, y = 625$",
          "E) $x = 16, y = 625$"
        ],
        mix: [
          "A) $x = 1, y = 256$",
          "B) $x = 16, y = 81$",
          "C) $x = 81, y = 16$",
          "D) $x = 1, y = 625$",
          "E) $x = 16, y = 625$"
        ],
        en: [
          "A) $x = 1, y = 256$",
          "B) $x = 16, y = 81$",
          "C) $x = 81, y = 16$",
          "D) $x = 1, y = 625$",
          "E) $x = 16, y = 625$"
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — замена (substitution) $u = \\sqrt[4]{x}$, $v = \\sqrt[4]{y}$. Из $3u+v=8$ и $u+2v=11$ получаем $u=1$, $v=5$. Возводим в 4-ю степень: $x = 1^4 = 1$, $y = 5^4 = 625$.",
          mix: "D — substitution $u = \\sqrt[4]{x}$, $v = \\sqrt[4]{y}$: из $3u+v=8$ и $u+2v=11$ получаем $u=1$, $v=5$, затем возводим в 4-ю степень: $x = 1^4 = 1$, $y = 5^4 = 625$.",
          en: "D — substitute $u = \\sqrt[4]{x}$ and $v = \\sqrt[4]{y}$: from $3u+v=8$ and $u+2v=11$ we get $u=1$, $v=5$; raising to the fourth power gives $x = 1^4 = 1$ and $y = 5^4 = 625$."
        },
        distractors: {
          ru: [
            "A — $u = 1$ найден верно, но $v = 4$ вместо $v = 5$: обратная подстановка в $3u + v = 8$ даёт $v = 5$; $y = 4^4 = 256$, а не $5^4 = 625$.",
            "B — $u = 2$, $v = 3$: не обращает ни одного уравнения ($3 \\cdot 2 + 3 = 9 \\neq 8$; $2 + 2 \\cdot 3 = 8 \\neq 11$) — промах при исключении; $x = 2^4 = 16$, $y = 3^4 = 81$.",
            "C — $u = 3$, $v = 2$: пара обращает $3u + v = 11$ — правую часть второго уравнения подставили в первое; но $u + 2v = 7 \\neq 8$; $x = 3^4 = 81$, $y = 2^4 = 16$.",
            "E — $v = 5$ верно, но $u = 2$ вместо $u = 1$: подставили $v = 5$ в $3u + v = 11$ (снова правая часть второго уравнения) → $3u = 6$; $x = 2^4 = 16$, а не $1^4 = 1$."
          ],
          mix: [
            "A — $u = 1$ верно, но $v = 4$ вместо $v = 5$: back-substitution в $3u + v = 8$ даёт $v = 5$; $y = 4^4 = 256$, а не $5^4 = 625$.",
            "B — $u = 2$, $v = 3$: не обращает ни одного уравнения ($3 \\cdot 2 + 3 = 9 \\neq 8$; $2 + 2 \\cdot 3 = 8 \\neq 11$) — elimination slip; $x = 2^4 = 16$, $y = 3^4 = 81$.",
            "C — $u = 3$, $v = 2$: пара обращает $3u + v = 11$ — RHS второго уравнения подставили в первое; но $u + 2v = 7 \\neq 8$; $x = 3^4 = 81$, $y = 2^4 = 16$.",
            "E — $v = 5$ верно, но $u = 2$ вместо $u = 1$: подставили $v = 5$ в $3u + v = 11$ (снова RHS второго уравнения) → $3u = 6$; $x = 2^4 = 16$, а не $1^4 = 1$."
          ],
          en: [
            "A — $u = 1$ is right, but $v = 4$ instead of $v = 5$: the back-substitution into $3u + v = 8$ gives $v = 5$; $y = 4^4 = 256$, not $5^4 = 625$.",
            "B — $u = 2$, $v = 3$: neither equation holds ($3 \\cdot 2 + 3 = 9 \\neq 8$; $2 + 2 \\cdot 3 = 8 \\neq 11$) — an elimination slip; $x = 2^4 = 16$, $y = 3^4 = 81$.",
            "C — $u = 3$, $v = 2$: the pair fits $3u + v = 11$ — the second equation's right-hand side was plugged into the first; but $u + 2v = 7 \\neq 8$; $x = 3^4 = 81$, $y = 2^4 = 16$.",
            "E — $v = 5$ is right, but $u = 2$ instead of $u = 1$: $v = 5$ was plugged into $3u + v = 11$ (the second equation's right-hand side again) → $3u = 6$; $x = 2^4 = 16$, not $1^4 = 1$."
          ]
        }
      }
    },
    {
      id: "w5m-q-2",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Упростите полностью: $\\frac{x^2 + xy - 3y - 9}{x^2 + xy + 3y + 6x + 9}$",
        mix: "Simplify fully: $\\frac{x^2 + xy - 3y - 9}{x^2 + xy + 3y + 6x + 9}$",
        en: "Simplify fully: $\\frac{x^2 + xy - 3y - 9}{x^2 + xy + 3y + 6x + 9}$"
      },
      options: {
        ru: [
          "A) $\\frac{x - 3}{x + 3}$",
          "B) $\\frac{x + 3}{x - 3}$",
          "C) $\\frac{x + y - 3}{x + y + 3}$",
          "D) $1$",
          "E) $-1$"
        ],
        mix: [
          "A) $\\frac{x - 3}{x + 3}$",
          "B) $\\frac{x + 3}{x - 3}$",
          "C) $\\frac{x + y - 3}{x + y + 3}$",
          "D) $1$",
          "E) $-1$"
        ],
        en: [
          "A) $\\frac{x - 3}{x + 3}$",
          "B) $\\frac{x + 3}{x - 3}$",
          "C) $\\frac{x + y - 3}{x + y + 3}$",
          "D) $1$",
          "E) $-1$"
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — числитель: $(x^2 - 9) + y(x - 3) = (x - 3)(x + y + 3)$. Знаменатель: $(x + 3)^2 + y(x + 3) = (x + 3)(x + y + 3)$. Сокращаем на $(x + y + 3)$ и получаем $\\frac{x - 3}{x + 3}$.",
          mix: "A — числитель: $(x^2 - 9) + y(x - 3) = (x - 3)(x + y + 3)$; знаменатель: $(x + 3)^2 + y(x + 3) = (x + 3)(x + y + 3)$. Сокращаем общий множитель и получаем $\\frac{x - 3}{x + 3}$.",
          en: "A — the numerator factors as $(x^2 - 9) + y(x - 3) = (x - 3)(x + y + 3)$ and the denominator as $(x + 3)^2 + y(x + 3) = (x + 3)(x + y + 3)$; cancelling the common factor leaves $\\frac{x - 3}{x + 3}$."
        },
        distractors: {
          ru: [
            "B — перевёрнута дробь (reciprocal).",
            "C — неверно сокращена общая скобка $(x+y+3)$."
          ],
          mix: [
            "B — перевёрнутая дробь (reciprocal).",
            "C — неверно сокращена общая скобка $(x+y+3)$."
          ],
          en: [
            "B — the fraction is turned upside down (a reciprocal).",
            "C — the common bracket $(x+y+3)$ is cancelled incorrectly."
          ]
        }
      }
    },
    {
      id: "w5m-q-3",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Вычислите без калькулятора: $\\sqrt{5^2 \\times 6.5^2 - 19.5^2}$",
        mix: "Calculate without a calculator: $\\sqrt{5^2 \\times 6.5^2 - 19.5^2}$",
        en: "Calculate without a calculator: $\\sqrt{5^2 \\times 6.5^2 - 19.5^2}$"
      },
      options: {
        ru: ["A) 13", "B) 26", "C) 32.5", "D) 39", "E) 65"],
        mix: ["A) 13", "B) 26", "C) 32.5", "D) 39", "E) 65"],
        en: ["A) 13", "B) 26", "C) 32.5", "D) 39", "E) 65"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $5 \\times 6.5 = 32.5$. Под корнем: $32.5^2 - 19.5^2 = (32.5 - 19.5)(32.5 + 19.5) = 13 \\times 52 = 13 \\times 13 \\times 4$. Корень равен $13 \\times 2 = 26$.",
          mix: "B — $5 \\times 6.5 = 32.5$; под корнем difference of squares: $32.5^2 - 19.5^2 = (32.5 - 19.5)(32.5 + 19.5) = 13 \\times 52 = 13 \\times 13 \\times 4$, корень равен $13 \\times 2 = 26$.",
          en: "B — since $5 \\times 6.5 = 32.5$, the radicand is $32.5^2 - 19.5^2 = (32.5 - 19.5)(32.5 + 19.5) = 13 \\times 52 = 13 \\times 13 \\times 4$, so the root is $13 \\times 2 = 26$."
        },
        distractors: {
          ru: [
            "A — забыли умножить на $\\sqrt{4} = 2$.",
            "C — это просто $5 \\times 6.5$."
          ],
          mix: [
            "A — забыли умножить на $\\sqrt{4} = 2$.",
            "C — это просто $5 \\times 6.5$."
          ],
          en: [
            "A — the factor $\\sqrt{4} = 2$ was left out.",
            "C — that is simply $5 \\times 6.5$."
          ]
        }
      }
    },
    {
      id: "w5m-q-4",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Найдите значение $x$, если $\\frac{18}{2 + \\frac{4}{x - 3}} = 6$.",
        mix: "Find the value of $x$ if $\\frac{18}{2 + \\frac{4}{x - 3}} = 6$.",
        en: "Find the value of $x$ if $\\frac{18}{2 + \\frac{4}{x - 3}} = 6$."
      },
      options: {
        ru: ["A) 3", "B) 5", "C) 6", "D) 7", "E) 9"],
        mix: ["A) 3", "B) 5", "C) 6", "D) 7", "E) 9"],
        en: ["A) 3", "B) 5", "C) 6", "D) 7", "E) 9"]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — $18 / 6 = 3 \\implies 2 + \\frac{4}{x-3} = 3 \\implies \\frac{4}{x-3} = 1 \\implies x - 3 = 4 \\implies x = 7$.",
          mix: "D — $18 / 6 = 3 \\implies 2 + \\frac{4}{x-3} = 3 \\implies \\frac{4}{x-3} = 1 \\implies x - 3 = 4 \\implies x = 7$.",
          en: "D — $18 / 6 = 3 \\implies 2 + \\frac{4}{x-3} = 3 \\implies \\frac{4}{x-3} = 1 \\implies x - 3 = 4 \\implies x = 7$."
        },
        distractors: {
          ru: ["A — обращает знаменатель в ноль (division by zero)."],
          mix: ["A — обращает знаменатель в ноль (division by zero)."],
          en: ["A — it makes the denominator zero (division by zero)."]
        }
      }
    },

    // --- Quick Math Wins ---
    {
      id: "w5m-q-5",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "easy",
      isMock: true,
      question: {
        ru: "Цена ноутбука выросла на 15%, а затем ещё на 20%. Итоговая цена — 552 000 тенге. Какова была исходная цена?",
        mix: "A laptop's price was raised by 15% and then by another 20%. The final price is 552,000 tenge. What was the original price?",
        en: "A laptop's price was raised by 15% and then by another 20%. The final price is 552,000 tenge. What was the original price?"
      },
      options: {
        ru: ["A) 380 000", "B) 400 000", "C) 410 000", "D) 420 000", "E) 460 000"],
        mix: ["A) 380,000", "B) 400,000", "C) 410,000", "D) 420,000", "E) 460,000"],
        en: ["A) 380,000", "B) 400,000", "C) 410,000", "D) 420,000", "E) 460,000"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — общий коэффициент (combined factor) $1.15 \\times 1.20 = 1.38$. Делим $552{,}000 / 1.38 = 400{,}000$ (так как $138 \\times 4 = 552$).",
          mix: "B — общий коэффициент $1.15 \\times 1.20 = 1.38$; делим $552{,}000 / 1.38 = 400{,}000$ (так как $138 \\times 4 = 552$).",
          en: "B — the combined factor is $1.15 \\times 1.20 = 1.38$, and $552{,}000 / 1.38 = 400{,}000$ because $138 \\times 4 = 552$."
        },
        distractors: {
          ru: ["A, C, D, E — ошибки при сложении процентов ($15\\% + 20\\% = 35\\%$) вместо умножения коэффициентов."],
          mix: ["A, C, D, E — сложили проценты ($15\\% + 20\\% = 35\\%$) вместо умножения коэффициентов (multiply the factors)."],
          en: ["A, C, D, E — the percentages are added ($15\\% + 20\\% = 35\\%$) instead of multiplying the factors."]
        }
      }
    },
    {
      id: "w5m-q-6",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "easy",
      isMock: true,
      question: {
        ru: "Функция $f$ задана формулой $f(x) = \\frac{4x - 3}{x + 2}$ при $x \\neq -2$. Найдите $f^{-1}(3)$.",
        mix: "The function $f$ is defined by $f(x) = \\frac{4x - 3}{x + 2}$ for $x \\neq -2$. Find $f^{-1}(3)$.",
        en: "The function $f$ is defined by $f(x) = \\frac{4x - 3}{x + 2}$ for $x \\neq -2$. Find $f^{-1}(3)$."
      },
      options: {
        ru: ["A) 9/5", "B) 3", "C) 6", "D) 9", "E) -9"],
        mix: ["A) 9/5", "B) 3", "C) 6", "D) 9", "E) -9"],
        en: ["A) 9/5", "B) 3", "C) 6", "D) 9", "E) -9"]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — решаем $\\frac{4x - 3}{x + 2} = 3 \\implies 4x - 3 = 3x + 6 \\implies x = 9$.",
          mix: "D — решаем $\\frac{4x - 3}{x + 2} = 3 \\implies 4x - 3 = 3x + 6 \\implies x = 9$.",
          en: "D — solve $\\frac{4x - 3}{x + 2} = 3 \\implies 4x - 3 = 3x + 6 \\implies x = 9$."
        },
        distractors: {
          ru: ["A — посчитали $f(3) = 9/5$ вместо $f^{-1}(3)$ (обратной функции)."],
          mix: ["A — посчитали $f(3) = 9/5$ вместо $f^{-1}(3)$ (inverse function)."],
          en: ["A — that is $f(3) = 9/5$, not the inverse function $f^{-1}(3)$."]
        }
      }
    },
    {
      id: "w5m-q-7",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Векторы $\\vec{u} = (k, 3, -2)$ и $\\vec{v} = (k, k, 5)$ перпендикулярны. Найдите сумму всех возможных значений $k$.",
        mix: "Vectors $\\vec{u} = (k, 3, -2)$ and $\\vec{v} = (k, k, 5)$ are perpendicular. Find the sum of all possible values of $k$.",
        en: "Vectors $\\vec{u} = (k, 3, -2)$ and $\\vec{v} = (k, k, 5)$ are perpendicular. Find the sum of all possible values of $k$."
      },
      options: {
        ru: ["A) -3", "B) 3", "C) 5", "D) -5", "E) 2"],
        mix: ["A) -3", "B) 3", "C) 5", "D) -5", "E) 2"],
        en: ["A) -3", "B) 3", "C) 5", "D) -5", "E) 2"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — $k^2 + 3k - 10 = 0$. Дискриминант (discriminant) $\\Delta = 9 + 40 = 49 > 0$, два действительных корня $2$ и $-5$. По теореме Виета (Vieta) их сумма равна $-3$.",
          mix: "A — $k^2 + 3k - 10 = 0$; discriminant $\\Delta = 9 + 40 = 49 > 0$ (два корня $2$ и $-5$); по Vieta их сумма $= -3$.",
          en: "A — perpendicularity gives $k^2 + 3k - 10 = 0$; the discriminant is $\\Delta = 9 + 40 = 49 > 0$, so the roots are $2$ and $-5$, and by Vieta's formula their sum is $-3$."
        },
        distractors: {
          ru: ["B — забыли знак минус в формуле Виета $x_1 + x_2 = -b/a$."],
          mix: ["B — забыли минус в формуле Vieta: $x_1 + x_2 = -b/a$."],
          en: ["B — the minus sign in Vieta's formula $x_1 + x_2 = -b/a$ was forgotten."]
        }
      }
    },

    // --- Progressions ---
    {
      id: "w5m-q-8",
      subject: "Math",
      topic: "Progressions",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Третий член арифметической прогрессии (arithmetic progression) в три раза больше второго, а сумма всех её членов в 40 раз больше третьего. Найдите количество членов.",
        mix: "The 3rd term of an arithmetic progression is three times the 2nd term, and the sum of all its terms is 40 times the 3rd term. Find the number of terms.",
        en: "The 3rd term of an arithmetic progression is three times the 2nd term, and the sum of all its terms is 40 times the 3rd term. Find the number of terms."
      },
      options: {
        ru: ["A) 8", "B) 9", "C) 10", "D) 11", "E) 12"],
        mix: ["A) 8", "B) 9", "C) 10", "D) 11", "E) 12"],
        en: ["A) 8", "B) 9", "C) 10", "D) 11", "E) 12"]
      },
      correctIndex: 4,
      explanation: {
        correct: {
          ru: "E — $a_3 = 3a_2 \\implies a_1 + 2d = 3(a_1 + d) \\implies d = -2a_1$, тогда $a_3 = -3a_1$. Сумма: $S_n = \\frac{2a_1 + (n-1)(-2a_1)}{2} \\cdot n = a_1(2 - n)n$. По условию $a_1(2 - n)n = 40 \\cdot (-3a_1) \\implies n(n - 2) = 120 = 12 \\cdot 10 \\implies n = 12$.",
          mix: "E — $a_3 = 3a_2 \\implies d = -2a_1$, значит $a_3 = -3a_1$; sum $S_n = a_1(2-n)n$, по условию $a_1(2-n)n = 40 \\cdot (-3a_1) \\implies n(n-2) = 120 = 12 \\cdot 10 \\implies n = 12$.",
          en: "E — $a_3 = 3a_2 \\implies a_1 + 2d = 3(a_1 + d) \\implies d = -2a_1$, hence $a_3 = -3a_1$; the sum is $S_n = a_1(2-n)n$, so $a_1(2-n)n = 40 \\cdot (-3a_1) \\implies n(n-2) = 120 = 12 \\cdot 10 \\implies n = 12$."
        },
        distractors: {
          ru: ["A, B, C, D — не удовлетворяют уравнению $n(n-2) = 120$."],
          mix: ["A, B, C, D — не удовлетворяют уравнению $n(n-2) = 120$."],
          en: ["A, B, C, D — none of them satisfies $n(n-2) = 120$."]
        }
      }
    },
    {
      id: "w5m-q-9",
      subject: "Math",
      topic: "Progressions",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Найдите сумму первых 6 членов геометрической прогрессии (geometric progression) $2, -4, 8, -16, \\dots$",
        mix: "Find the sum of the first 6 terms of the geometric progression $2, -4, 8, -16, \\dots$",
        en: "Find the sum of the first 6 terms of the geometric progression $2, -4, 8, -16, \\dots$"
      },
      options: {
        ru: ["A) -64", "B) -42", "C) 42", "D) 62", "E) 126"],
        mix: ["A) -64", "B) -42", "C) 42", "D) 62", "E) 126"],
        en: ["A) -64", "B) -42", "C) 42", "D) 62", "E) 126"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — быстро выписываем: $2 - 4 + 8 - 16 + 32 - 64 = -2 - 8 - 32 = -42$.",
          mix: "B — просто выписываем члены: $2 - 4 + 8 - 16 + 32 - 64 = -2 - 8 - 32 = -42$.",
          en: "B — simply write the terms out: $2 - 4 + 8 - 16 + 32 - 64 = -2 - 8 - 32 = -42$."
        },
        distractors: {
          ru: [
            "A — это только 6-й член последовательности.",
            "C — ошибка со знаком знаменателя (common ratio) $q = -2$."
          ],
          mix: [
            "A — это только 6-й член (term), а не сумма.",
            "C — ошибка со знаком common ratio $q = -2$."
          ],
          en: [
            "A — that is only the sixth term of the sequence.",
            "C — a sign error with the common ratio $q = -2$."
          ]
        }
      }
    },

    // --- Logs & Powers ---
    {
      id: "w5m-q-10",
      subject: "Math",
      topic: "Logs & Powers",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Решите уравнение: $5^{x+1} - 5^{x-1} = 120$.",
        mix: "Solve: $5^{x+1} - 5^{x-1} = 120$.",
        en: "Solve: $5^{x+1} - 5^{x-1} = 120$."
      },
      options: {
        ru: ["A) 1", "B) 2", "C) 3", "D) 4", "E) 0"],
        mix: ["A) 1", "B) 2", "C) 3", "D) 4", "E) 0"],
        en: ["A) 1", "B) 2", "C) 3", "D) 4", "E) 0"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — выносим $5^{x-1}$ за скобку: $5^{x-1}(5^2 - 1) = 120 \\implies 5^{x-1} \\cdot 24 = 120 \\implies 5^{x-1} = 5^1 \\implies x - 1 = 1 \\implies x = 2$.",
          mix: "B — выносим $5^{x-1}$: $5^{x-1}(5^2 - 1) = 120 \\implies 5^{x-1} \\cdot 24 = 120 \\implies 5^{x-1} = 5^1 \\implies x - 1 = 1 \\implies x = 2$.",
          en: "B — factor out $5^{x-1}$: $5^{x-1}(5^2 - 1) = 120 \\implies 5^{x-1} \\cdot 24 = 120 \\implies 5^{x-1} = 5^1 \\implies x - 1 = 1 \\implies x = 2$."
        },
        distractors: {
          ru: ["A — забыли прибавить 1 при переходе от $x-1=1$ к $x$."],
          mix: ["A — забыли прибавить 1 при переходе от $x-1=1$ к $x$."],
          en: ["A — the extra $1$ was forgotten when passing from $x-1=1$ to $x$."]
        }
      }
    },
    {
      id: "w5m-q-11",
      subject: "Math",
      topic: "Logs & Powers",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Решите уравнение: $\\log_2(x - 1) + \\log_2(x + 1) = 3$.",
        mix: "Solve: $\\log_2(x - 1) + \\log_2(x + 1) = 3$.",
        en: "Solve: $\\log_2(x - 1) + \\log_2(x + 1) = 3$."
      },
      options: {
        ru: ["A) $-3$ и $3$", "B) только $3$", "C) только $2$", "D) только $4$", "E) $\\sqrt{10}$"],
        mix: ["A) $-3$ and $3$", "B) $3$ only", "C) $2$ only", "D) $4$ only", "E) $\\sqrt{10}$"],
        en: ["A) $-3$ and $3$", "B) $3$ only", "C) $2$ only", "D) $4$ only", "E) $\\sqrt{10}$"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — ОДЗ (domain): $x > 1$. Объединяем логарифмы: $\\log_2(x^2 - 1) = 3 \\implies x^2 - 1 = 8 \\implies x^2 = 9 \\implies x = \\pm 3$. Корень $-3$ отбрасывается по ОДЗ! Остаётся $3$.",
          mix: "B — domain: $x > 1$; объединяем: $\\log_2(x^2 - 1) = 3 \\implies x^2 - 1 = 8 \\implies x^2 = 9 \\implies x = \\pm 3$; корень $-3$ отбрасывается по domain, остаётся $3$ only.",
          en: "B — the domain requires $x > 1$; combining the logarithms gives $\\log_2(x^2 - 1) = 3 \\implies x^2 - 1 = 8 \\implies x^2 = 9 \\implies x = \\pm 3$, and $-3$ is rejected by the domain, leaving $3$ only."
        },
        distractors: {
          ru: ["A — забыли отбросить отрицательный корень по ОДЗ $\\log_2(x-1)$!"],
          mix: ["A — забыли отбросить отрицательный корень по domain $\\log_2(x-1)$!"],
          en: ["A — the negative root was not rejected by the domain of $\\log_2(x-1)$."]
        }
      }
    },
    {
      id: "w5m-q-12",
      subject: "Math",
      topic: "Logs & Powers",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Вычислите $\\log_4(8) + \\log_9(27) - \\log_5\\left(\\frac{1}{25}\\right)$.",
        mix: "Evaluate $\\log_4(8) + \\log_9(27) - \\log_5\\left(\\frac{1}{25}\\right)$.",
        en: "Evaluate $\\log_4(8) + \\log_9(27) - \\log_5\\left(\\frac{1}{25}\\right)$."
      },
      options: {
        ru: ["A) 3", "B) 4", "C) 5", "D) 1", "E) 7/2"],
        mix: ["A) 3", "B) 4", "C) 5", "D) 1", "E) 7/2"],
        en: ["A) 3", "B) 4", "C) 5", "D) 1", "E) 7/2"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $\\log_{2^2}(2^3) = 3/2$; $\\log_{3^2}(3^3) = 3/2$; $\\log_5(5^{-2}) = -2$. Итого $\\frac{3}{2} + \\frac{3}{2} - (-2) = 3 + 2 = 5$.",
          mix: "C — $\\log_{2^2}(2^3) = 3/2$, $\\log_{3^2}(3^3) = 3/2$, $\\log_5(5^{-2}) = -2$; итого $\\frac{3}{2} + \\frac{3}{2} - (-2) = 3 + 2 = 5$.",
          en: "C — $\\log_{2^2}(2^3) = 3/2$, $\\log_{3^2}(3^3) = 3/2$ and $\\log_5(5^{-2}) = -2$, so the value is $\\frac{3}{2} + \\frac{3}{2} - (-2) = 3 + 2 = 5$."
        },
        distractors: {
          ru: ["D — ошибка со знаком минус перед $-2$."],
          mix: ["D — ошибка со знаком минус перед $-2$."],
          en: ["D — a sign error with the minus in front of $-2$."]
        }
      }
    },

    // --- Inequalities & Modulus ---
    {
      id: "w5m-q-13",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Решите логарифмическое неравенство: $\\log_{1/2}(x^2 - 4x + 3) \\ge -3$.",
        mix: "Solve the logarithmic inequality: $\\log_{1/2}(x^2 - 4x + 3) \\ge -3$.",
        en: "Solve the logarithmic inequality: $\\log_{1/2}(x^2 - 4x + 3) \\ge -3$."
      },
      options: {
        ru: [
          "A) $-1 \\le x \\le 5$",
          "B) $-1 \\le x < 1 \\text{ или } 3 < x \\le 5$",
          "C) $1 < x < 3$",
          "D) $x \\le -1 \\text{ или } x \\ge 5$",
          "E) $-1 < x < 1 \\text{ или } 3 < x < 5$"
        ],
        mix: [
          "A) $-1 \\le x \\le 5$",
          "B) $-1 \\le x < 1 \\text{ or } 3 < x \\le 5$",
          "C) $1 < x < 3$",
          "D) $x \\le -1 \\text{ or } x \\ge 5$",
          "E) $-1 < x < 1 \\text{ or } 3 < x < 5$"
        ],
        en: [
          "A) $-1 \\le x \\le 5$",
          "B) $-1 \\le x < 1 \\text{ or } 3 < x \\le 5$",
          "C) $1 < x < 3$",
          "D) $x \\le -1 \\text{ or } x \\ge 5$",
          "E) $-1 < x < 1 \\text{ or } 3 < x < 5$"
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — ОДЗ: $x^2 - 4x + 3 > 0 \\implies x < 1$ или $x > 3$. Основание (base) $1/2 < 1$, переворачиваем знак: $x^2 - 4x + 3 \\le (1/2)^{-3} = 8 \\implies x^2 - 4x - 5 \\le 0 \\implies -1 \\le x \\le 5$. Пересечение с ОДЗ: $-1 \\le x < 1$ или $3 < x \\le 5$.",
          mix: "B — domain: $x^2 - 4x + 3 > 0 \\implies x < 1$ или $x > 3$; base $1/2 < 1$, поэтому знак переворачивается: $x^2 - 4x + 3 \\le (1/2)^{-3} = 8 \\implies -1 \\le x \\le 5$; intersect с domain даёт $-1 \\le x < 1$ или $3 < x \\le 5$.",
          en: "B — the domain requires $x^2 - 4x + 3 > 0$, so $x < 1$ or $x > 3$; the base $1/2$ is less than $1$, so the sign reverses: $x^2 - 4x + 3 \\le (1/2)^{-3} = 8 \\implies x^2 - 4x - 5 \\le 0 \\implies -1 \\le x \\le 5$. Intersecting with the domain gives $-1 \\le x < 1$ or $3 < x \\le 5$."
        },
        distractors: {
          ru: [
            "A — забыли ОДЗ (domain).",
            "D — не перевернули знак при основании $1/2$."
          ],
          mix: [
            "A — забыли domain.",
            "D — не перевернули знак при base $1/2$."
          ],
          en: [
            "A — the domain was ignored.",
            "D — the inequality sign was not reversed for the base $1/2$."
          ]
        }
      }
    },
    {
      id: "w5m-q-14",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Сколько целых решений имеет неравенство $|2x - 1| \\le 7$?",
        mix: "How many integer solutions does the inequality $|2x - 1| \\le 7$ have?",
        en: "How many integer solutions does the inequality $|2x - 1| \\le 7$ have?"
      },
      options: {
        ru: ["A) 6", "B) 7", "C) 8", "D) 9", "E) 5"],
        mix: ["A) 6", "B) 7", "C) 8", "D) 9", "E) 5"],
        en: ["A) 6", "B) 7", "C) 8", "D) 9", "E) 5"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $-7 \\le 2x - 1 \\le 7 \\implies -6 \\le 2x \\le 8 \\implies -3 \\le x \\le 4$. Целых чисел от $-3$ до $4$ включительно: $4 - (-3) + 1 = 8$.",
          mix: "C — $-7 \\le 2x - 1 \\le 7 \\implies -3 \\le x \\le 4$; integer solutions от $-3$ до $4$ включительно: $4 - (-3) + 1 = 8$.",
          en: "C — $-7 \\le 2x - 1 \\le 7 \\implies -3 \\le x \\le 4$; the integers from $-3$ to $4$ inclusive number $4 - (-3) + 1 = 8$."
        },
        distractors: {
          ru: ["B — забыли прибавить $+1$ при подсчёте концов отрезка (или потеряли ноль)."],
          mix: ["B — забыли $+1$ при подсчёте обоих концов отрезка (или потеряли ноль)."],
          en: ["B — the $+1$ for counting both endpoints was forgotten, or zero was lost."]
        }
      }
    },

    // --- Geometry & Trig ---
    {
      id: "w5m-q-15",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В треугольнике $ABC$ угол $\\angle C = 90^\\circ$, угол $\\angle A = 30^\\circ$, меньший катет $BC = 5$ см. Найдите периметр треугольника $ABC$.",
        mix: "In triangle $ABC$, $\\angle C = 90^\\circ$, $\\angle A = 30^\\circ$, and the shorter leg $BC = 5\\text{ cm}$. Find the perimeter of triangle $ABC$.",
        en: "In triangle $ABC$, $\\angle C = 90^\\circ$, $\\angle A = 30^\\circ$, and the shorter leg $BC = 5\\text{ cm}$. Find the perimeter of triangle $ABC$."
      },
      options: {
        ru: [
          "A) $15 + 5\\sqrt{3}$",
          "B) $10 + 5\\sqrt{3}$",
          "C) $15 + 10\\sqrt{3}$",
          "D) $20\\sqrt{3}$",
          "E) $15\\sqrt{3}$"
        ],
        mix: [
          "A) $15 + 5\\sqrt{3}$",
          "B) $10 + 5\\sqrt{3}$",
          "C) $15 + 10\\sqrt{3}$",
          "D) $20\\sqrt{3}$",
          "E) $15\\sqrt{3}$"
        ],
        en: [
          "A) $15 + 5\\sqrt{3}$",
          "B) $10 + 5\\sqrt{3}$",
          "C) $15 + 10\\sqrt{3}$",
          "D) $20\\sqrt{3}$",
          "E) $15\\sqrt{3}$"
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — катет напротив угла $30^\\circ$ равен $5$, значит гипотенуза (hypotenuse) $AB = 10$, второй катет $AC = 5\\sqrt{3}$. Периметр: $5 + 10 + 5\\sqrt{3} = 15 + 5\\sqrt{3}$.",
          mix: "A — катет напротив $30^\\circ$ равен $5$, значит hypotenuse $AB = 10$, второй катет $AC = 5\\sqrt{3}$; perimeter $= 5 + 10 + 5\\sqrt{3} = 15 + 5\\sqrt{3}$.",
          en: "A — the leg opposite $30^\\circ$ is $5$, so the hypotenuse is $AB = 10$ and the other leg is $AC = 5\\sqrt{3}$; the perimeter is $5 + 10 + 5\\sqrt{3} = 15 + 5\\sqrt{3}$."
        },
        distractors: {
          ru: ["B — забыли сложить один из катетов."],
          mix: ["B — забыли сложить один из катетов."],
          en: ["B — one of the legs was left out of the sum."]
        }
      }
    },
    {
      id: "w5m-q-16",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Упростите: $\\frac{\\sin(2\\alpha)}{1 + \\cos(2\\alpha)}$.",
        mix: "Simplify: $\\frac{\\sin(2\\alpha)}{1 + \\cos(2\\alpha)}$.",
        en: "Simplify: $\\frac{\\sin(2\\alpha)}{1 + \\cos(2\\alpha)}$."
      },
      options: {
        ru: [
          "A) $\\sin\\alpha$",
          "B) $\\cos\\alpha$",
          "C) $\\tan\\alpha$",
          "D) $\\cot\\alpha$",
          "E) $2\\tan\\alpha$"
        ],
        mix: [
          "A) $\\sin\\alpha$",
          "B) $\\cos\\alpha$",
          "C) $\\tan\\alpha$",
          "D) $\\cot\\alpha$",
          "E) $2\\tan\\alpha$"
        ],
        en: [
          "A) $\\sin\\alpha$",
          "B) $\\cos\\alpha$",
          "C) $\\tan\\alpha$",
          "D) $\\cot\\alpha$",
          "E) $2\\tan\\alpha$"
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $\\sin(2\\alpha) = 2\\sin\\alpha\\cos\\alpha$, а $1 + \\cos(2\\alpha) = 2\\cos^2\\alpha$. Сокращаем на $2\\cos\\alpha$: остаётся $\\frac{\\sin\\alpha}{\\cos\\alpha} = \\tan\\alpha$.",
          mix: "C — $\\sin(2\\alpha) = 2\\sin\\alpha\\cos\\alpha$, $1 + \\cos(2\\alpha) = 2\\cos^2\\alpha$; сокращаем на $2\\cos\\alpha$ и получаем $\\tan\\alpha$.",
          en: "C — $\\sin(2\\alpha) = 2\\sin\\alpha\\cos\\alpha$ and $1 + \\cos(2\\alpha) = 2\\cos^2\\alpha$; cancelling $2\\cos\\alpha$ leaves $\\frac{\\sin\\alpha}{\\cos\\alpha} = \\tan\\alpha$."
        },
        distractors: {
          ru: ["D — перевёрнутая дробь (reciprocal)."],
          mix: ["D — перевёрнутая дробь (reciprocal)."],
          en: ["D — the fraction has been inverted (a reciprocal)."]
        }
      }
    },
    {
      id: "w5m-q-17",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "В прямоугольном треугольнике $ABC$ ($\\angle C = 90^\\circ$) высота $CH = 6$ см делит гипотенузу $AB$ на отрезки $AH$ и $HB$. Если $HB = 9$ см, найдите длину $AB$.",
        mix: "In right triangle $ABC$ ($\\angle C = 90^\\circ$), the altitude $CH = 6\\text{ cm}$ divides hypotenuse $AB$ into segments $AH$ and $HB$. If $HB = 9\\text{ cm}$, find the length of $AB$.",
        en: "In right triangle $ABC$ ($\\angle C = 90^\\circ$), the altitude $CH = 6\\text{ cm}$ divides hypotenuse $AB$ into segments $AH$ and $HB$. If $HB = 9\\text{ cm}$, find the length of $AB$."
      },
      options: {
        ru: ["A) 12 см", "B) 13 см", "C) 15 см", "D) 18 см", "E) 10 см"],
        mix: ["A) 12 cm", "B) 13 cm", "C) 15 cm", "D) 18 cm", "E) 10 cm"],
        en: ["A) 12 cm", "B) 13 cm", "C) 15 cm", "D) 18 cm", "E) 10 cm"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $CH^2 = AH \\cdot HB \\implies 36 = AH \\cdot 9 \\implies AH = 4$ см. Тогда вся гипотенуза $AB = AH + HB = 4 + 9 = 13$ см.",
          mix: "B — $CH^2 = AH \\cdot HB \\implies 36 = AH \\cdot 9 \\implies AH = 4$ см; затем $AB = AH + HB = 4 + 9 = 13$ см.",
          en: "B — $CH^2 = AH \\cdot HB \\implies 36 = AH \\cdot 9 \\implies AH = 4$ cm, so the whole hypotenuse is $AB = AH + HB = 4 + 9 = 13$ cm."
        },
        distractors: {
          ru: ["A, C — забыли сложить $AH$ и $HB$, или нашли только $AH = 4$."],
          mix: ["A, C — забыли сложить $AH$ и $HB$, или нашли только $AH = 4$."],
          en: ["A, C — $AH$ and $HB$ were not added together, or only $AH = 4$ was found."]
        }
      }
    },

    // --- Combinatorics (включая пропущенных шахматных королей!) ---
    {
      id: "w5m-q-18",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Белый и чёрный короли стоят на разных клетках стандартной доски $8 \\times 8$. Два короля атакуют друг друга, если их клетки имеют общую сторону или угол. Сколькими способами можно расставить двух королей так, чтобы они НЕ атаковали друг друга?",
        mix: "A white king and a black king are placed on different squares of a standard $8 \\times 8$ chessboard. Two kings attack each other if their squares share an edge or a corner. In how many ways can the two kings be placed so that they do NOT attack each other?",
        en: "A white king and a black king are placed on different squares of a standard $8 \\times 8$ chessboard. Two kings attack each other if their squares share an edge or a corner. In how many ways can the two kings be placed so that they do NOT attack each other?"
      },
      options: {
        ru: ["A) 3 520", "B) 3 612", "C) 3 822", "D) 3 900", "E) 4 032"],
        mix: ["A) 3,520", "B) 3,612", "C) 3,822", "D) 3,900", "E) 4,032"],
        en: ["A) 3,520", "B) 3,612", "C) 3,822", "D) 3,900", "E) 4,032"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — считаем по типам клеток для белого короля (всего 64 клетки):\n• 4 угловые клетки: бьёт $3 + 1 = 4$ клетки, остаётся $60$ мест. ($4 \\times 60 = 240$)\n• 24 крайние (не угловые): бьёт $5 + 1 = 6$ клеток, остаётся $58$ мест. ($24 \\times 58 = 1{,}392$)\n• 36 внутренних (квадрат $6 \\times 6$): бьёт $8 + 1 = 9$ клеток, остаётся $55$ мест. ($36 \\times 55 = 1{,}980$)\nИтого: $240 + 1392 + 1980 = 3{,}612$.",
          mix: "B — считаем по типам клеток для белого короля (всего 64 клетки):\n• 4 угловые: бьёт $4$ клетки, остаётся $60$ мест ($4 \\times 60 = 240$)\n• 24 крайних неугловых: бьёт $6$ клеток, остаётся $58$ мест ($24 \\times 58 = 1{,}392$)\n• 36 внутренних ($6 \\times 6$): бьёт $9$ клеток, остаётся $55$ мест ($36 \\times 55 = 1{,}980$)\nИтого: $240 + 1392 + 1980 = 3{,}612$.",
          en: "B — count by the type of square the white king stands on (64 squares in all):\n• 4 corner squares: it attacks 4 squares, leaving 60 places ($4 \\times 60 = 240$)\n• 24 edge squares that are not corners: it attacks 6 squares, leaving 58 places ($24 \\times 58 = 1{,}392$)\n• 36 inner squares (a $6 \\times 6$ block): it attacks 9 squares, leaving 55 places ($36 \\times 55 = 1{,}980$)\nThe total is $240 + 1392 + 1980 = 3{,}612$."
        },
        distractors: {
          ru: [
            "E — все пары разных клеток без ограничений ($64 \\times 63 = 4{,}032$).",
            "A, C, D — забыли исключить саму занятую клетку или перепутали количество крайних клеток."
          ],
          mix: [
            "E — все пары разных клеток без ограничений ($64 \\times 63 = 4{,}032$).",
            "A, C, D — забыли исключить саму занятую клетку или перепутали число edge cells."
          ],
          en: [
            "E — every pair of different squares, with no restriction ($64 \\times 63 = 4{,}032$).",
            "A, C, D — the occupied square itself was not excluded, or the number of edge squares was miscounted."
          ]
        }
      }
    },
    {
      id: "w5m-q-19",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Сколько четырёхзначных нечётных чисел можно составить из цифр $0, 1, 2, 3, 4$ и $5$, если ни одна цифра не повторяется?",
        mix: "How many four-digit odd numbers can be formed using the digits $0, 1, 2, 3, 4,$ and $5$ if no digit is repeated?",
        en: "How many four-digit odd numbers can be formed using the digits $0, 1, 2, 3, 4,$ and $5$ if no digit is repeated?"
      },
      options: {
        ru: ["A) 120", "B) 144", "C) 180", "D) 192", "E) 240"],
        mix: ["A) 120", "B) 144", "C) 180", "D) 192", "E) 240"],
        en: ["A) 120", "B) 144", "C) 180", "D) 192", "E) 240"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — последняя цифра должна быть нечётной ($1, 3, 5$ — 3 варианта). Первая цифра не может быть $0$ и не равна последней — остаётся $4$ варианта. Вторая — $4$ варианта, третья — $3$ варианта. Итого: $3 \\times 4 \\times 4 \\times 3 = 144$.",
          mix: "B — последняя цифра нечётная ($1, 3, 5$ — 3 варианта); первая не может быть $0$ и не равна последней (4 варианта); вторая — 4, третья — 3. Итого $3 \\times 4 \\times 4 \\times 3 = 144$.",
          en: "B — the last digit must be odd ($1$, $3$ or $5$: 3 choices); the first digit cannot be $0$ and cannot repeat the last (4 choices), the second has 4 and the third 3, giving $3 \\times 4 \\times 4 \\times 3 = 144$."
        },
        distractors: {
          ru: ["C — забыли запрет на $0$ в первой позиции ($3 \\times 5 \\times 4 \\times 3 = 180$)."],
          mix: ["C — забыли запрет на $0$ в первой позиции ($3 \\times 5 \\times 4 \\times 3 = 180$)."],
          en: ["C — the ban on $0$ in the first position was forgotten ($3 \\times 5 \\times 4 \\times 3 = 180$)."]
        }
      }
    },
    {
      id: "w5m-q-20",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В коробке 4 красных и 5 синих шаров. Два шара извлекают наугад без возвращения. Какова вероятность того, что оба шара одного цвета?",
        mix: "A box contains 4 red balls and 5 blue balls. Two balls are drawn at random without replacement. What is the probability that both balls are the same colour?",
        en: "A box contains 4 red balls and 5 blue balls. Two balls are drawn at random without replacement. What is the probability that both balls are the same colour?"
      },
      options: {
        ru: ["A) 4/9", "B) 5/18", "C) 16/81", "D) 4/18", "E) 7/18"],
        mix: ["A) 4/9", "B) 5/18", "C) 16/81", "D) 4/18", "E) 7/18"],
        en: ["A) 4/9", "B) 5/18", "C) 16/81", "D) 4/18", "E) 7/18"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — всего пар $\\binom{9}{2} = 36$. Две красные: $\\binom{4}{2} = 6$. Две синие: $\\binom{5}{2} = 10$. Итого $(6 + 10) / 36 = 16 / 36 = 4 / 9$.",
          mix: "A — всего пар $\\binom{9}{2} = 36$; две красные $\\binom{4}{2} = 6$; две синие $\\binom{5}{2} = 10$; итого $(6+10)/36 = 4/9$.",
          en: "A — there are $\\binom{9}{2} = 36$ pairs in all; two red balls give $\\binom{4}{2} = 6$ and two blue balls $\\binom{5}{2} = 10$, so the probability is $(6 + 10) / 36 = 4 / 9$."
        },
        distractors: {
          ru: ["B — посчитали только две синие ($10/36 = 5/18$)."],
          mix: ["B — посчитали только две синие ($10/36 = 5/18$)."],
          en: ["B — only the two blue balls were counted ($10/36 = 5/18$)."]
        }
      }
    },

    // --- Optimization & Logic Math ---
    {
      id: "w5m-q-21",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "В отеле 50 номеров. При цене 18 000 тенге за ночь заняты все 50 номеров. За каждое повышение цены на 1 000 тенге занято на 2 номера меньше. Обслуживание одного занятого номера стоит 2 000 тенге за ночь. Какая цена за ночь даёт максимальную прибыль (maximum profit)?",
        mix: "A hotel has 50 rooms. At 18,000 tenge per night, all 50 rooms are occupied. For every 1,000 tenge increase in price, 2 fewer rooms are occupied. Each occupied room costs 2,000 tenge per night for service. What price per night gives maximum profit?",
        en: "A hotel has 50 rooms. At 18,000 tenge per night, all 50 rooms are occupied. For every 1,000 tenge increase in price, 2 fewer rooms are occupied. Each occupied room costs 2,000 tenge per night for service. What price per night gives maximum profit?"
      },
      options: {
        ru: ["A) 21 000 тенге", "B) 22 000 тенге", "C) 22 500 тенге", "D) 23 000 тенге", "E) 25 000 тенге"],
        mix: ["A) 21,000 tenge", "B) 22,000 tenge", "C) 22,500 tenge", "D) 23,000 tenge", "E) 25,000 tenge"],
        en: ["A) 21,000 tenge", "B) 22,000 tenge", "C) 22,500 tenge", "D) 23,000 tenge", "E) 25,000 tenge"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — прибыль с номера $(18000 + 1000x) - 2000 = 16000 + 1000x$. Занятых номеров $50 - 2x$. $\\Pi(x) = 2000(16+x)(25-x)$. Корни (roots) $-16$ и $25$, вершина параболы при $x = \\frac{-16+25}{2} = 4.5$. Цена: $18{,}000 + 1{,}000 \\times 4.5 = 22{,}500$ тенге.",
          mix: "C — profit с номера $(18000 + 1000x) - 2000 = 16000 + 1000x$; занятых номеров $50 - 2x$; $\\Pi(x) = 2000(16+x)(25-x)$, roots $-16$ и $25$, вершина при $x = 4.5$; цена $18{,}000 + 1{,}000 \\times 4.5 = 22{,}500$ тенге.",
          en: "C — the profit per occupied room is $(18000 + 1000x) - 2000 = 16000 + 1000x$ and $50 - 2x$ rooms are occupied, so $\\Pi(x) = 2000(16+x)(25-x)$; its roots are $-16$ and $25$ and the vertex lies at $x = 4.5$, giving the price $18{,}000 + 1{,}000 \\times 4.5 = 22{,}500$ tenge."
        },
        distractors: {
          ru: ["A, B, D, E — забыли вычесть себестоимость (cost) 2 000 или округлили шаг $x$."],
          mix: ["A, B, D, E — забыли вычесть cost 2 000 или округлили шаг $x$."],
          en: ["A, B, D, E — the 2,000 tenge cost per room was not deducted, or the step in $x$ was rounded."]
        }
      }
    },
    {
      id: "w5m-q-22",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "В шахматном турнире каждый игрок должен был сыграть с каждым по одному разу. Двое игроков выбыли, сыграв по 3 партии, и между собой они не играли. Все остальные партии были сыграны, всего 61. Сколько игроков начало турнир?",
        mix: "In a chess tournament, every player was due to play every other player once. Two players withdrew after playing 3 games each, and they did NOT play each other. All other games were played. A total of 61 games were played. How many players started the tournament?",
        en: "In a chess tournament, every player was due to play every other player once. Two players withdrew after playing 3 games each, and they did NOT play each other. All other games were played. A total of 61 games were played. How many players started the tournament?"
      },
      options: {
        ru: ["A) 11", "B) 12", "C) 13", "D) 14", "E) 15"],
        mix: ["A) 11", "B) 12", "C) 13", "D) 14", "E) 15"],
        en: ["A) 11", "B) 12", "C) 13", "D) 14", "E) 15"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — оставшиеся $(n-2)$ игроков сыграли $\\frac{(n-2)(n-3)}{2}$ партий, плюс $3 + 3 = 6$ партий выбывших: $\\frac{(n-2)(n-3)}{2} + 6 = 61 \\implies (n-2)(n-3) = 110 = 11 \\cdot 10 \\implies n - 2 = 11 \\implies n = 13$.",
          mix: "C — оставшиеся $(n-2)$ игроков сыграли $\\frac{(n-2)(n-3)}{2}$ партий плюс $6$ партий выбывших: $\\frac{(n-2)(n-3)}{2} + 6 = 61 \\implies (n-2)(n-3) = 110 = 11 \\cdot 10 \\implies n = 13$.",
          en: "C — the remaining $n-2$ players played $\\frac{(n-2)(n-3)}{2}$ games, plus $3 + 3 = 6$ games by the two who withdrew: $\\frac{(n-2)(n-3)}{2} + 6 = 61 \\implies (n-2)(n-3) = 110 = 11 \\cdot 10 \\implies n - 2 = 11 \\implies n = 13$."
        },
        distractors: {
          ru: ["A — нашли $n - 2 = 11$, то есть число оставшихся игроков, а не стартовавших."],
          mix: ["A — нашли $n - 2 = 11$: это число оставшихся игроков, а не стартовавших."],
          en: ["A — this gives $n - 2 = 11$, the number who stayed in, not the number who started."]
        }
      }
    }
  );
})();