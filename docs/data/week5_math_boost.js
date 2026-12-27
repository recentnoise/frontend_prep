(function () {
  const D = window.CARDIFF_DATA;

  // ================= LESSON (MISSING CARDIFF PATTERNS) =================
  D.lessons.push({
    id: "w5m-lesson-1",
    subject: "Math",
    topic: "Mental Algebra",
    title: "Боевой буст: Корни $\\sqrt[4]{x}$, группировка дробей и устный счёт под корнем",
    readTime: "5 мин",
    summary: "Три приёма из реального пробника Cardiff, которые пугают с виду, но решаются за 40 секунд.",
    sections: [
      {
        type: "theory",
        title: "1. Системы с корнями высокой степени ($\\sqrt[4]{x}$)",
        content: "Видишь $2\\sqrt[4]{x} + \\sqrt[4]{y} = 7$? Не возводи в 4-ю степень! Сразу делай замену $u = \\sqrt[4]{x} \\ge 0$ и $v = \\sqrt[4]{y} \\ge 0$. Получается обычная линейная система $2u + v = 7$, находишь $u$ и $v$, и только в конце возводишь в 4-ю степень: $x = u^4, y = v^4$."
      },
      {
        type: "theory",
        title: "2. Устный счёт под корнем: $\\sqrt{a^2 \\cdot b^2 - c^2}$",
        content: "Внутри корня всегда спрятана разность квадратов $A^2 - B^2 = (A-B)(A+B)$! Например, $9^2 \\cdot 5.3^2 - 25.2^2 = (9 \\cdot 5.3)^2 - 25.2^2 = 47.7^2 - 25.2^2 = (47.7 - 25.2)(47.7 + 25.2) = 22.5 \\cdot 72.9$. А это $\\frac{45}{2} \\cdot \\frac{729}{10} = \\frac{9 \\cdot 729}{4} = \\left(\\frac{3 \\cdot 27}{2}\\right)^2 = 40.5^2$!"
      },
      {
        type: "algorithm",
        title: "3. Группировка дробей с $x$ и $y$",
        content: "Если видишь дробь с $x^2 + xy + \\dots$, выдели полный квадрат или разность квадратов по $x$, а $y$ вынеси за скобку: $x^2 - 4 + y(x - 2) = (x-2)(x+2) + y(x-2) = (x-2)(x+y+2)$."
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
      question: "Solve the system of equations: $\\begin{cases} 3\\sqrt[4]{x} + \\sqrt[4]{y} = 8 \\\\ \\sqrt[4]{x} + 2\\sqrt[4]{y} = 11 \\end{cases}$",
      options: [
        "A) $x = 1, y = 256$",
        "B) $x = 16, y = 81$",
        "C) $x = 81, y = 16$",
        "D) $x = 1, y = 625$",
        "E) $x = 16, y = 625$"
      ],
      correctIndex: 3,
      explanation: {
        correct: "D — замена $u = \\sqrt[4]{x}, v = \\sqrt[4]{y}$. Из $3u+v=8$ и $u+2v=11$ получаем $u=1, v=5$. Возводим в 4-ю степень: $x = 1^4 = 1$, $y = 5^4 = 625$.",
        distractors: [
          "A, B, C, E — ошибки при решении линейной системы или возведении в 3-ю степень вместо 4-й."
        ]
      }
    },
    {
      id: "w5m-q-2",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: true,
      question: "Simplify fully: $\\frac{x^2 + xy - 3y - 9}{x^2 + xy + 3y + 6x + 9}$",
      options: [
        "A) $\\frac{x - 3}{x + 3}$",
        "B) $\\frac{x + 3}{x - 3}$",
        "C) $\\frac{x + y - 3}{x + y + 3}$",
        "D) $1$",
        "E) $-1$"
      ],
      correctIndex: 0,
      explanation: {
        correct: "A — числитель: $(x^2 - 9) + y(x - 3) = (x - 3)(x + y + 3)$. Знаменатель: $(x + 3)^2 + y(x + 3) = (x + 3)(x + y + 3)$. Сокращаем на $(x + y + 3)$ и получаем $\\frac{x - 3}{x + 3}$.",
        distractors: [
          "B — перевёрнута дробь.",
          "C — неверно сокращена общая скобка $(x+y+3)$."
        ]
      }
    },
    {
      id: "w5m-q-3",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "hard",
      isMock: true,
      question: "Calculate without a calculator: $\\sqrt{5^2 \\times 6.5^2 - 19.5^2}$",
      options: ["A) 13", "B) 26", "C) 32.5", "D) 39", "E) 65"],
      correctIndex: 1,
      explanation: {
        correct: "B — $5 \\times 6.5 = 32.5$. Под корнем: $32.5^2 - 19.5^2 = (32.5 - 19.5)(32.5 + 19.5) = 13 \\times 52 = 13 \\times 13 \\times 4$. Корень равен $13 \\times 2 = 26$.",
        distractors: [
          "A — забыли умножить на $\\sqrt{4} = 2$.",
          "C — это просто $5 \\times 6.5$."
        ]
      }
    },
    {
      id: "w5m-q-4",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: false,
      question: "Find the value of $x$ if $\\frac{18}{2 + \\frac{4}{x - 3}} = 6$.",
      options: ["A) 3", "B) 5", "C) 6", "D) 7", "E) 9"],
      correctIndex: 3,
      explanation: {
        correct: "D — $18 / 6 = 3 \\implies 2 + \\frac{4}{x-3} = 3 \\implies \\frac{4}{x-3} = 1 \\implies x - 3 = 4 \\implies x = 7$.",
        distractors: [
          "A — обращает знаменатель в ноль."
        ]
      }
    },

    // --- Quick Math Wins ---
    {
      id: "w5m-q-5",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "easy",
      isMock: true,
      question: "A laptop's price was raised by 15% and then by another 20%. The final price is 552,000 tenge. What was the original price?",
      options: [
        "A) 380,000",
        "B) 400,000",
        "C) 410,000",
        "D) 420,000",
        "E) 460,000"
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — общий коэффициент $1.15 \\times 1.20 = 1.38$. Делим $552,000 / 1.38 = 400,000$ (так как $138 \\times 4 = 552$).",
        distractors: [
          "A, C, D, E — ошибки при сложении процентов ($15\\% + 20\\% = 35\\%$) вместо умножения коэффициентов."
        ]
      }
    },
    {
      id: "w5m-q-6",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "easy",
      isMock: true,
      question: "The function $f$ is defined by $f(x) = \\frac{4x - 3}{x + 2}$ for $x \\neq -2$. Find $f^{-1}(3)$.",
      options: ["A) 9/5", "B) 3", "C) 6", "D) 9", "E) -9"],
      correctIndex: 3,
      explanation: {
        correct: "D — решаем $\\frac{4x - 3}{x + 2} = 3 \\implies 4x - 3 = 3x + 6 \\implies x = 9$.",
        distractors: [
          "A — посчитали $f(3) = 9/5$ вместо $f^{-1}(3)$."
        ]
      }
    },
    {
      id: "w5m-q-7",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: true,
      question: "Vectors $\\vec{u} = (k, 3, -2)$ and $\\vec{v} = (k, k, 5)$ are perpendicular. Find the sum of all possible values of $k$.",
      options: ["A) -3", "B) 3", "C) 5", "D) -5", "E) 2"],
      correctIndex: 0,
      explanation: {
        correct: "A — $k^2 + 3k - 10 = 0$. Дискриминант $\\Delta = 9 + 40 = 49 > 0$ (два действительных корня $2$ и $-5$). По Виету их сумма равна $-3$.",
        distractors: [
          "B — забыли знак минус в формуле Виета $x_1 + x_2 = -b/a$."
        ]
      }
    },

    // --- Progressions ---
    {
      id: "w5m-q-8",
      subject: "Math",
      topic: "Progressions",
      difficulty: "hard",
      isMock: true,
      question: "The 3rd term of an arithmetic progression is three times the 2nd term, and the sum of all its terms is 40 times the 3rd term. Find the number of terms.",
      options: ["A) 8", "B) 9", "C) 10", "D) 11", "E) 12"],
      correctIndex: 4,
      explanation: {
        correct: "E — $a_3 = 3a_2 \\implies a_1 + 2d = 3(a_1 + d) \\implies d = -2a_1$. Тогда $a_3 = -3a_1$. Сумма: $S_n = \\frac{2a_1 + (n-1)(-2a_1)}{2} \\cdot n = a_1(2 - n)n$. По условию $a_1(2 - n)n = 40 \\cdot (-3a_1) \\implies n(n - 2) = 120 = 12 \\cdot 10 \\implies n = 12$.",
        distractors: [
          "A, B, C, D — не удовлетворяют $n(n-2) = 120$."
        ]
      }
    },
    {
      id: "w5m-q-9",
      subject: "Math",
      topic: "Progressions",
      difficulty: "medium",
      isMock: true,
      question: "Find the sum of the first 6 terms of the geometric progression $2, -4, 8, -16, \\dots$",
      options: ["A) -64", "B) -42", "C) 42", "D) 62", "E) 126"],
      correctIndex: 1,
      explanation: {
        correct: "B — быстро выписываем: $2 - 4 + 8 - 16 + 32 - 64 = -2 - 8 - 32 = -42$.",
        distractors: [
          "A — это только 6-й член последовательности.",
          "C — ошибка со знаком знаменателя $q = -2$."
        ]
      }
    },

    // --- Logs & Powers ---
    {
      id: "w5m-q-10",
      subject: "Math",
      topic: "Logs & Powers",
      difficulty: "medium",
      isMock: true,
      question: "Solve: $5^{x+1} - 5^{x-1} = 120$.",
      options: ["A) 1", "B) 2", "C) 3", "D) 4", "E) 0"],
      correctIndex: 1,
      explanation: {
        correct: "B — выносим $5^{x-1}$: $5^{x-1}(5^2 - 1) = 120 \\implies 5^{x-1} \\cdot 24 = 120 \\implies 5^{x-1} = 5^1 \\implies x - 1 = 1 \\implies x = 2$.",
        distractors: [
          "A — забыли прибавить 1 при переходе от $x-1=1$ к $x$."
        ]
      }
    },
    {
      id: "w5m-q-11",
      subject: "Math",
      topic: "Logs & Powers",
      difficulty: "medium",
      isMock: true,
      question: "Solve: $\\log_2(x - 1) + \\log_2(x + 1) = 3$.",
      options: ["A) $-3$ and $3$", "B) $3$ only", "C) $2$ only", "D) $4$ only", "E) $\\sqrt{10}$"],
      correctIndex: 1,
      explanation: {
        correct: "B — ОДЗ: $x > 1$. Объединяем: $\\log_2(x^2 - 1) = 3 \\implies x^2 - 1 = 8 \\implies x^2 = 9 \\implies x = \\pm 3$. Корень $-3$ отбрасывается по ОДЗ! Остаётся $3$ only.",
        distractors: [
          "A — забыли отбросить отрицательный корень по ОДЗ $\\log_2(x-1)$!"
        ]
      }
    },
    {
      id: "w5m-q-12",
      subject: "Math",
      topic: "Logs & Powers",
      difficulty: "medium",
      isMock: false,
      question: "Evaluate $\\log_4(8) + \\log_9(27) - \\log_5\\left(\\frac{1}{25}\\right)$.",
      options: ["A) 3", "B) 4", "C) 5", "D) 1", "E) 7/2"],
      correctIndex: 2,
      explanation: {
        correct: "C — $\\log_{2^2}(2^3) = 3/2$; $\\log_{3^2}(3^3) = 3/2$; $\\log_5(5^{-2}) = -2$. Итого $\\frac{3}{2} + \\frac{3}{2} - (-2) = 3 + 2 = 5$.",
        distractors: [
          "D — ошибка со знаком минус перед $-2$."
        ]
      }
    },

    // --- Inequalities & Modulus ---
    {
      id: "w5m-q-13",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "hard",
      isMock: true,
      question: "Solve the logarithmic inequality: $\\log_{1/2}(x^2 - 4x + 3) \\ge -3$.",
      options: [
        "A) $-1 \\le x \\le 5$",
        "B) $-1 \\le x < 1 \\text{ or } 3 < x \\le 5$",
        "C) $1 < x < 3$",
        "D) $x \\le -1 \\text{ or } x \\ge 5$",
        "E) $-1 < x < 1 \\text{ or } 3 < x < 5$"
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — ОДЗ: $x^2 - 4x + 3 > 0 \\implies x < 1$ или $x > 3$. Основание $1/2 < 1$, переворачиваем знак: $x^2 - 4x + 3 \\le (1/2)^{-3} = 8 \\implies x^2 - 4x - 5 \\le 0 \\implies -1 \\le x \\le 5$. Пересечение с ОДЗ: $-1 \\le x < 1$ или $3 < x \\le 5$.",
        distractors: [
          "A — забыли ОДЗ.",
          "D — не перевернули знак при основании $1/2$."
        ]
      }
    },
    {
      id: "w5m-q-14",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "medium",
      isMock: true,
      question: "How many integer solutions does the inequality $|2x - 1| \\le 7$ have?",
      options: ["A) 6", "B) 7", "C) 8", "D) 9", "E) 5"],
      correctIndex: 2,
      explanation: {
        correct: "C — $-7 \\le 2x - 1 \\le 7 \\implies -6 \\le 2x \\le 8 \\implies -3 \\le x \\le 4$. Целые числа от $-3$ до $4$ включительно: $4 - (-3) + 1 = 8$ чисел.",
        distractors: [
          "B — забыли прибавить $+1$ при подсчёте концов отрезка (или забыли ноль)."
        ]
      }
    },

    // --- Geometry & Trig ---
    {
      id: "w5m-q-15",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: true,
      question: "In triangle $ABC$, $\\angle C = 90^\\circ$, $\\angle A = 30^\\circ$, and the shorter leg $BC = 5\\text{ cm}$. Find the perimeter of triangle $ABC$.",
      options: [
        "A) $15 + 5\\sqrt{3}$",
        "B) $10 + 5\\sqrt{3}$",
        "C) $15 + 10\\sqrt{3}$",
        "D) $20\\sqrt{3}$",
        "E) $15\\sqrt{3}$"
      ],
      correctIndex: 0,
      explanation: {
        correct: "A — катет напротив $30^\\circ$ равен $5$, значит гипотенуза $AB = 10$, второй катет $AC = 5\\sqrt{3}$. Периметр: $5 + 10 + 5\\sqrt{3} = 15 + 5\\sqrt{3}$.",
        distractors: [
          "B — забыли сложить один из катетов."
        ]
      }
    },
    {
      id: "w5m-q-16",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: true,
      question: "Simplify: $\\frac{\\sin(2\\alpha)}{1 + \\cos(2\\alpha)}$.",
      options: [
        "A) $\\sin\\alpha$",
        "B) $\\cos\\alpha$",
        "C) $\\tan\\alpha$",
        "D) $\\cot\\alpha$",
        "E) $2\\tan\\alpha$"
      ],
      correctIndex: 2,
      explanation: {
        correct: "C — $\\sin(2\\alpha) = 2\\sin\\alpha\\cos\\alpha$, а $1 + \\cos(2\\alpha) = 2\\cos^2\\alpha$. Делим и сокращаем $2\\cos\\alpha$: остаётся $\\frac{\\sin\\alpha}{\\cos\\alpha} = \\tan\\alpha$.",
        distractors: [
          "D — перевёрнутая дробь."
        ]
      }
    },
    {
      id: "w5m-q-17",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "hard",
      isMock: false,
      question: "In right triangle $ABC$ ($\\angle C = 90^\\circ$), the altitude $CH = 6\\text{ cm}$ divides hypotenuse $AB$ into segments $AH$ and $HB$. If $HB = 9\\text{ cm}$, find the length of $AB$.",
      options: ["A) 12 cm", "B) 13 cm", "C) 15 cm", "D) 18 cm", "E) 10 cm"],
      correctIndex: 1,
      explanation: {
        correct: "B — $CH^2 = AH \\cdot HB \\implies 36 = AH \\cdot 9 \\implies AH = 4\\text{ cm}$. Тогда вся гипотенуза $AB = AH + HB = 4 + 9 = 13\\text{ cm}$.",
        distractors: [
          "A, C — забыли сложить $AH$ и $HB$, или нашли только $AH = 4$."
        ]
      }
    },

    // --- Combinatorics (включая пропущенных шахматных королей!) ---
    {
      id: "w5m-q-18",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "hard",
      isMock: true,
      question: "A white king and a black king are placed on different squares of a standard $8 \\times 8$ chessboard. Two kings attack each other if their squares share an edge or a corner. In how many ways can the two kings be placed so that they do NOT attack each other?",
      options: ["A) 3,520", "B) 3,612", "C) 3,822", "D) 3,900", "E) 4,032"],
      correctIndex: 1,
      explanation: {
        correct: "B — считаем по типам клеток для белого короля (всего 64 клетки):\n• 4 угловых клетки: бьёт $3 + 1 = 4$ клетки, остаётся $60$ мест. ($4 \\times 60 = 240$)\n• 24 крайних (не угловых): бьёт $5 + 1 = 6$ клеток, остаётся $58$ мест. ($24 \\times 58 = 1,392$)\n• 36 внутренних (квадрат $6 \\times 6$): бьёт $8 + 1 = 9$ клеток, остаётся $55$ мест. ($36 \\times 55 = 1,980$)\nИтого: $240 + 1392 + 1980 = 3,612$.",
        distractors: [
          "E — все пары разных клеток без ограничений ($64 \\times 63 = 4,032$).",
          "A, C, D — забыли посчитать саму занятую клетку или перепутали количество крайних клеток."
        ]
      }
    },
    {
      id: "w5m-q-19",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "medium",
      isMock: true,
      question: "How many four-digit odd numbers can be formed using the digits $0, 1, 2, 3, 4,$ and $5$ if no digit is repeated?",
      options: ["A) 120", "B) 144", "C) 180", "D) 192", "E) 240"],
      correctIndex: 1,
      explanation: {
        correct: "B — последняя цифра должна быть нечётной ($1, 3, 5$ — 3 варианта). Первая цифра не может быть $0$ и не равна последней — остаётся $4$ варианта. Вторая — $4$ варианта, третья — $3$ варианта. Итого: $3 \\times 4 \\times 4 \\times 3 = 144$.",
        distractors: [
          "C — забыли запрет на $0$ в первой позиции ($3 \\times 5 \\times 4 \\times 3 = 180$)."
        ]
      }
    },
    {
      id: "w5m-q-20",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "medium",
      isMock: false,
      question: "A box contains 4 red balls and 5 blue balls. Two balls are drawn at random without replacement. What is the probability that both balls are the same colour?",
      options: ["A) 4/9", "B) 5/18", "C) 16/81", "D) 4/18", "E) 7/18"],
      correctIndex: 0,
      explanation: {
        correct: "A — всего пар $\\binom{9}{2} = 36$. Две красные: $\\binom{4}{2} = 6$. Две синие: $\\binom{5}{2} = 10$. Итого $(6 + 10) / 36 = 16 / 36 = 4 / 9$.",
        distractors: [
          "B — посчитали только две синие ($10/36 = 5/18$)."
        ]
      }
    },

    // --- Optimization & Logic Math ---
    {
      id: "w5m-q-21",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "hard",
      isMock: true,
      question: "A hotel has 50 rooms. At 18,000 tenge per night, all 50 rooms are occupied. For every 1,000 tenge increase in price, 2 fewer rooms are occupied. Each occupied room costs 2,000 tenge per night for service. What price per night gives maximum profit?",
      options: [
        "A) 21,000 tenge",
        "B) 22,000 tenge",
        "C) 22,500 tenge",
        "D) 23,000 tenge",
        "E) 25,000 tenge"
      ],
      correctIndex: 2,
      explanation: {
        correct: "C — прибыль с номера $(18000 + 1000x) - 2000 = 16000 + 1000x$. Занятых номеров $50 - 2x$. $\\Pi(x) = 2000(16+x)(25-x)$. Корни $-16$ и $25$, вершина $x = \\frac{-16+25}{2} = 4.5$. Цена: $18,000 + 1,000 \\times 4.5 = 22,500$ тенге.",
        distractors: [
          "A, B, D, E — забыли вычесть себестоимость 2,000 или округлили шаг $x$."
        ]
      }
    },
    {
      id: "w5m-q-22",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "hard",
      isMock: true,
      question: "In a chess tournament, every player was due to play every other player once. Two players withdrew after playing 3 games each, and they did NOT play each other. All other games were played. A total of 61 games were played. How many players started the tournament?",
      options: ["A) 11", "B) 12", "C) 13", "D) 14", "E) 15"],
      correctIndex: 2,
      explanation: {
        correct: "C — оставшиеся $(n-2)$ игроков сыграли $\\frac{(n-2)(n-3)}{2}$ партий, плюс $3 + 3 = 6$ партий выбывших игроков: $\\frac{(n-2)(n-3)}{2} + 6 = 61 \\implies (n-2)(n-3) = 110 = 11 \\cdot 10 \\implies n - 2 = 11 \\implies n = 13$.",
        distractors: [
          "A — нашли $n - 2 = 11$ (число оставшихся, а не стартовавших)."
        ]
      }
    }
  );
})();
