/* ============================================================
   data/questions.js — банк вопросов и Open Questions
   Вопрос / опции: English. Разбор: русский + English terms.
   ============================================================ */
(function () {
  var D = window.CARDIFF_DATA;

  /* ---------- CT: Assumptions ---------- */

  D.questions.push({
    id: "q-ct-1",
    subject: "CT",
    topic: "Assumptions",
    difficulty: "medium",
    isMock: true,
    question:
      "A city council plans to ban private cars from the downtown corridor on weekends to reduce air pollution. " +
      "The council argues that the ban will improve air quality for residents and shoppers. " +
      "Which of the following is an assumption on which the council's argument depends?",
    options: [
      "A) Downtown shops will lose some customers because parking becomes harder.",
      "B) Most weekend visitors to downtown arrive by private car.",
      "C) Air pollution in the corridor is caused mainly by vehicle emissions.",
      "D) Other cities have successfully implemented similar car bans."
    ],
    correctIndex: 2,
    explanation: {
      correct:
        "C — necessary assumption. Вывод: «бан уменьшит pollution». Он держится только если pollution в коридоре " +
        "идёт от машин. Negation Test: «emissions from vehicles are NOT the main source of pollution here» → " +
        "бан машин больше ничего не меняет, и вывод рассыпается. Значит это опора аргумента.",
      distractors: [
        "A — это не допущение, а <em>последствие</em> (и даже контраргумент против бана). Assumption — то, что нужно <em>до</em> вывода, а не то, что из него следует.",
        "B — соблазнительный вариант: он делает бан осмысленным, но не necessary. Даже если большинство приезжает на машинах, часть visitors может приехать иначе — " +
          "вывод «pollution улучшится» выживает. При отрицании («most visitors do NOT arrive by car») вывод всё ещё может держаться, поэтому это не necessary assumption.",
        "D — classic trap: «другие города сделали» — это analogy / precedent, а не логическая опора. Аналогия объясняет, почему бан возможен, но не почему он сработает здесь."
      ]
    }
  });

  D.questions.push({
    id: "q-ct-2",
    subject: "CT",
    topic: "Assumptions",
    difficulty: "hard",
    isMock: true,
    question:
      "Manager: “Since every employee who completed the mentoring programme received a promotion last year, " +
      "the programme must cause higher performance.” Which of the following must the manager assume?",
    options: [
      "A) The mentoring programme is available to all employees.",
      "B) Employees who received a promotion performed better than they had before the programme.",
      "C) Employees not in the programme were not promoted.",
      "D) Promotions are the main motivator for employees."
    ],
    correctIndex: 1,
    explanation: {
      correct:
        "B — здесь связка «программа → производительность», а не «программа → повышение». Promotion — лишь индикатор. " +
        "Чтобы из «все закончившие повышены» вывести «программа повышает performance», нужно допущение, что повышение " +
        "отражает рост результатов. Negation Test: «promoted employees did NOT perform better than before» → causal вывод умирает.",
      distractors: [
        "A — про доступность, а не про causal связь. Даже если программа доступна всем, это ничего не говорит о её эффекте.",
        "C — соблазн через «сравнение групп», но аргумент его не использует: он опирается только на тех, кто прошёл программу. " +
          "Отрицание («non-participants were also promoted») не разрушает вывод — оно лишь делает его менее интересным.",
        "D — motivator-ловушка: мотивация объясняет, почему люди <em>хотят</em> повышений, но не то, что программа влияет на результат. Слишком широкий вариант, при отрицании вывод выживает."
      ]
    }
  });

  /* ---------- CT: Causal Flaws ---------- */

  D.questions.push({
    id: "q-ct-3",
    subject: "CT",
    topic: "Causal Flaws",
    difficulty: "medium",
    isMock: true,
    question:
      "Cities with more coffee shops per capita report higher average incomes. Therefore, drinking coffee raises a city's income. " +
      "Which of the following, if true, most weakens the explanation?",
    options: [
      "A) Coffee shops require relatively little startup capital.",
      "B) Wealthier cities can support more coffee shops and also pay higher salaries.",
      "C) Average income is measured the same way in all cities.",
      "D) Some cities have more coffee shops than others."
    ],
    correctIndex: 1,
    explanation: {
      correct:
        "B — это <strong>common cause / third factor</strong>. Богатство города порождает и кофейни, и зарплаты. " +
        "Стрела направлена обратно: $\\text{income} \\to \\text{caf\\'es}$, а не наоборот. Вариант прямо показывает альтернативную causal-модель, " +
        "поэтому «most weakens».",
      distractors: [
        "A — про стоимость открытия кофейни. Не спорит с направлением причинности, лишь делает кофейни доступными. Neutral.",
        "C — про сопоставимость данных. Это <em>усиливает</em> аргумент (данные честные), а не ослабляет.",
        "D — тавтология: «в некоторых городах больше, чем в других» — это просто пересказ посылки. Парфраз посылки никогда не weakens."
      ]
    }
  });

  D.questions.push({
    id: "q-ct-4",
    subject: "CT",
    topic: "Causal Flaws",
    difficulty: "easy",
    isMock: false,
    question:
      "Ice cream sales and drowning incidents both rise during July. The report concludes that swimming in ice-cold water " +
      "causes cramps, which cause drownings. Which flaw does this argument commit?",
    options: [
      "A) It confuses correlation with a single causal mechanism, ignoring a common cause.",
      "B) It uses an insufficient sample size.",
      "C) It reverses cause and effect.",
      "D) It generalises from one individual to a whole population."
    ],
    correctIndex: 0,
    explanation: {
      correct:
        "A — классический <strong>third factor</strong>: жара объясняет и рост продаж мороженого, и рост числа купающихся (а значит и утоплений). " +
        "Авторы приписывают эффект одному механизму, игнорируя общий фактор — это ещё и <strong>causal oversimplification</strong>.",
      distractors: [
        "B — sample size не обсуждается: данные за весь июль по всем городам. Ловушка «цифры без базы» здесь не срабатывает.",
        "C — reverse causation была бы, если бы авторы утверждали «утопления вызывают продажи мороженого». Стрелы не перепутаны, они просто выбраны не те.",
        "D — wrong level of analysis: вывод делается о городах в целом из данных о городах, а не из одного случая."
      ]
    }
  });

  /* ---------- CT: Logic ---------- */

  D.questions.push({
    id: "q-ct-5",
    subject: "CT",
    topic: "Logic",
    difficulty: "medium",
    isMock: true,
    question:
      "“If a student studies over 20 hours a week, they pass the exam. Amina passed the exam. " +
      "Therefore Amina studied over 20 hours a week.” Which best describes the flaw?",
    options: [
      "A) It affirms the consequent.",
      "B) It denies the antecedent.",
      "C) The argument is valid; there is no flaw.",
      "D) It commits the fallacy of equivocation."
    ],
    correctIndex: 0,
    explanation: {
      correct:
        "A — <strong>affirming the consequent</strong>. Схема: $P \\to Q$, дано $Q$, выведено $P$. " +
        "Условие «study → pass» не утверждает, что pass возможен только при study: Amina могла подготовиться иначе. " +
        "Валидность требует либоmodus ponens ($P$, значит $Q$), либо modus tollens ($\\neg Q$, значит $\\neg P$).",
      distractors: [
        "B — denying the antecedent — это обратная ошибка: $P \\to Q$, дано $\\neg P$, выведено $\\neg Q$. Здесь дано $Q$, а не $\\neg P$.",
        "C — ловушка «похоже на правду». Форма не валидна: из «все кошки mammals» и «это mammals» не следует, что это кошка. То же здесь.",
        "D — equivocation — игра слов с многозначным термином. Термины использованы одинаково, дефект чисто структурный."
      ]
    }
  });

  D.questions.push({
    id: "q-ct-6",
    subject: "CT",
    topic: "Logic",
    difficulty: "hard",
    isMock: false,
    question:
      "“Every successful entrepreneur dropped out of university or failed early. Priya is a successful entrepreneur. " +
      "So Priya either dropped out or failed early.” The argument is:",
    options: [
      "A) Invalid, because it affirms the consequent.",
      "B) Valid — it is a straightforward universal instantiation plus modus ponens.",
      "C) Invalid, because “or” is inclusive in the premise but read as exclusive in the conclusion.",
      "D) Weak inductive argument rather than deductive."
    ],
    correctIndex: 1,
    explanation: {
      correct:
        "B — валидная дедукция. Посылка: $\\forall x\\,(E(x) \\to (D(x) \\vee F(x)))$. Priya: $E(p)$. " +
        "Universal instantiation даёт $E(p) \\to (D(p) \\vee F(p))$, modus ponens — $(D(p) \\vee F(p))$. Вывод следует necessity, не probability.",
      distractors: [
        "A — affirming the consequent — это когда $Q$ дано и выводится $P$. Здесь из общего правила выводится частный случай: другая фигура.",
        "C — inclusive vs exclusive «or»: вывод повторяет ту же дизъюнкцию, что и посылка, никакого strengthening нет. Ловушка на внимательность.",
        "D — strength/weakness — характеристика индукции. Здесь связь necessary, значит это deductive validity, и она достигнута."
      ]
    }
  });

  /* ---------- CT: Analogies ---------- */

  D.questions.push({
    id: "q-ct-7",
    subject: "CT",
    topic: "Analogies",
    difficulty: "medium",
    isMock: false,
    question:
      "“The human brain is like a computer: it processes input and produces output. Therefore the brain must store " +
      "information the same way a hard drive does.” Which most weakens the analogy?",
    options: [
      "A) Computers are faster at arithmetic than humans.",
      "B) Human memory is reconstructive and changes each time it is retrieved.",
      "C) Both the brain and computers use electrical signals.",
      "D) Computers were designed, whereas brains evolved."
    ],
    correctIndex: 1,
    explanation: {
      correct:
        "B — аналогия ломается на <em>существенном</em> сходстве-различии. Если память реконструктивна и меняется при каждом извлечении, " +
        "механика хранения не «как на жёстком диске» — то есть именно то свойство, из которого делался вывод, отличается. " +
        "Analogical reasoning силён, пока различие не задевает ключевое свойство.",
      distractors: [
        "A — скорость арифметики: различие, но не по тому свойству, которое делает вывод. Weak relevance.",
        "C — это <em>усиливает</em> аналогию (общее электрическое свойство), а не ослабляет.",
        "D — происхождение (designed vs evolved) объясняет, почему системы различны по устройству, но не опровергает конкретное утверждение о хранении. Слабее B."
      ]
    }
  });

  /* ---------- Math: Algebra ---------- */

  D.questions.push({
    id: "q-math-1",
    subject: "Math",
    topic: "Algebra",
    difficulty: "easy",
    isMock: false,
    question:
      "Without a calculator, evaluate $31^2 - 29^2$.",
    options: [
      "A) 60",
      "B) 120",
      "C) 961",
      "D) 240"
    ],
    correctIndex: 1,
    explanation: {
      correct:
        "B — разность квадратов: $a^2 - b^2 = (a-b)(a+b)$. Здесь $(31-29)(31+29) = 2 \\times 60 = 120$. " +
        "Ноль вычислений в столбик — именно это и проверяет экзамен.",
      distractors: [
        "A — потеря множителя: посчитано только $a - b = 2$... или $a+b=60$ без умножения. Классический пропуск второго множителя.",
        "C — это $31^2$ отдельно, то есть забыли вычесть $29^2 = 841$.",
        "D — ошибка знака или удвоения: $2 \\times 60$ посчитано как $4 \\times 60$. Следи за тем, что $(a-b)$ здесь равно 2, а не 4."
      ]
    }
  });

  D.questions.push({
    id: "q-math-2",
    subject: "Math",
    topic: "Algebra",
    difficulty: "medium",
    isMock: false,
    question:
      "How many real solutions does the equation $x^2 - 6x + 10 = 0$ have?",
    options: [
      "A) 0",
      "B) 1",
      "C) 2",
      "D) Infinitely many"
    ],
    correctIndex: 0,
    explanation: {
      correct:
        "A — смотри на дискриминант: $b^2 - 4ac = 36 - 40 = -4 < 0$. Значит корней в $\\mathbb{R}$ нет. " +
        "Альтернативно: полный квадрат даёт $(x-3)^2 + 1 = 0$, а квадрат плюс 1 всегда $\\ge 1 > 0$.",
      distractors: [
        "B — один корень был бы при $b^2 - 4ac = 0$, то есть при $c = 9$, а не 10. Ловушка на «пограничный случай».",
        "C — два корня требуют $b^2 - 4ac > 0$. Здесь $-4$, знак противоположный.",
        "D — «бесконечно много» бывает только если уравнение тождество ($0 = 0$). Здесь левая часть — нетривиальный квадратичный многочлен."
      ]
    }
  });

  /* ---------- Math: Logarithms ---------- */

  D.questions.push({
    id: "q-math-3",
    subject: "Math",
    topic: "Logarithms",
    difficulty: "medium",
    isMock: false,
    question:
      "Simplify $\\log_2 32 + \\log_2 4$.",
    options: [
      "A) 7",
      "B) 8",
      "C) 36",
      "D) 20"
    ],
    correctIndex: 0,
    explanation: {
      correct:
        "A — через якорные степени: $\\log_2 32 = \\log_2 2^5 = 5$ и $\\log_2 4 = 2$, значит $5 + 2 = 7$. " +
        "Или сразу свойством суммы: $\\log_2(32 \\times 4) = \\log_2 128 = 7$.",
      distractors: [
        "B — 8 это $\\log_2 256$: ошибка в переходе к произведению (взято $32 \\times 8$ вместо $32 \\times 4$).",
        "C — 36 = 32 + 4: ловушка «складываем аргументы». Свойство работает с логарифмами, а не с их аргументами.",
        "D — 20 = 32 − 4·3 или另一种 ошибка вычитания. Проверь себя: $2^7 = 128$, и $32 \\times 4 = 128$ ✓."
      ]
    }
  });

  D.questions.push({
    id: "q-math-4",
    subject: "Math",
    topic: "Logarithms",
    difficulty: "hard",
    isMock: true,
    question:
      "If $\\log_{10} 2 = a$ and $\\log_{10} 3 = b$, express $\\log_{10} 54$ in terms of $a$ and $b$.",
    options: [
      "A) $a + 3b$",
      "B) $3a + b$",
      "C) $ab + 3$",
      "D) $a + b + 1$"
    ],
    correctIndex: 0,
    explanation: {
      correct:
        "A — разложи 54 на простые: $54 = 2 \\times 27 = 2 \\times 3^3$. Тогда " +
        "$\\log_{10} 54 = \\log_{10} 2 + 3\\log_{10} 3 = a + 3b$. Калькулятор не нужен — только разложение и свойства.",
      distractors: [
        "B — перепутаны множители: $3a + b$ соответствовало бы $2^3 \\times 3 = 24$, а не 54. Проверь подстановкой разложения.",
        "C — $ab$ это произведение логарифмов, а не логарифм произведения. Ловушка на «свойства суммы».",
        "D — $a + b + 1 = \\log_{10} 6 + \\log_{10} 10 = \\log_{10} 60$. Близко к 54, но не то — классический off-by-a-factor ответ."
      ]
    }
  });

  /* ---------- Math: Combinatorics ---------- */

  D.questions.push({
    id: "q-math-5",
    subject: "Math",
    topic: "Combinatorics",
    difficulty: "medium",
    isMock: false,
    question:
      "A committee of 3 is chosen from 8 people. How many different committees are possible?",
    options: [
      "A) 336",
      "B) 56",
      "C) 24",
      "D) 70"
    ],
    correctIndex: 1,
    explanation: {
      correct:
        "B — порядок в комитете не важен (выбрали тех же трёх — тот же комитет), значит сочетания: " +
        "$C(8,3) = \\frac{8!}{3!\\,5!} = \\frac{8 \\times 7 \\times 6}{6} = 56$.",
      distractors: [
        "A — 336 это $P(8,3) = 8 \\times 7 \\times 6$: размещения, то есть порядок учитывается. Ответ на вопрос «сколько ways выбрать prezident-secretary-treasurer».",
        "C — 24 это $4!$ или $P(4,4)$: похоже на «факториал чего-то», но не на наши числа.",
        "D — 70 это $C(8,3)$ посчитанное с ошибкой в знаменателе ($\\frac{8!}{3!\\,4!}$ вместо $5!$). Следи за $(n-r)!$."
      ]
    }
  });

  D.questions.push({
    id: "q-math-6",
    subject: "Math",
    topic: "Combinatorics",
    difficulty: "hard",
    isMock: true,
    question:
      "How many three-digit numbers can be formed using digits from $\\{1, 2, 3, 4, 5\\}$ if no digit repeats?",
    options: [
      "A) 60",
      "B) 125",
      "C) 10",
      "D) 20"
    ],
    correctIndex: 0,
    explanation: {
      correct:
        "A — правило умножения: 5 вариантов на первую позицию, 4 на вторую, 3 на третью → $5 \\times 4 \\times 3 = 60$. " +
        "Это $P(5,3) = \\frac{5!}{2!} = 60$.",
      distractors: [
        "B — 125 это $5^3$: цифры разрешено повторять. Ловушка «без повторений» проигнорирована.",
        "C — 10 это $C(5,3) = 10$: сочетания, то есть забыт порядок цифр. 123 и 321 — разные числа.",
        "D — 20 это $P(5,3)/3$ или другой арифметический пропуск. Проверь: $5 \\cdot 4 \\cdot 3 = 60$."
      ]
    }
  });

  /* ---------- Open Questions ---------- */

  D.openQuestions.push({
    id: "oq-1",
    title: "City Water Conservation Policy",
    prompt:
      "<p>The city of Alderport is introducing a two-tier water tariff: households using under 10 m³ per month pay a fixed " +
      "low rate; above that, the rate per m³ doubles. The mayor claims the policy will cut city water consumption by 20% " +
      "within one year.</p>" +
      "<table class='w-full text-sm border border-slate-200 rounded-lg overflow-hidden my-3'>" +
      "<thead class='bg-slate-100 text-slate-600'><tr>" +
      "<th class='px-3 py-2 text-left'>Household group</th>" +
      "<th class='px-3 py-2 text-right'>Share of households</th>" +
      "<th class='px-3 py-2 text-right'>Avg monthly use (m³)</th>" +
      "</tr></thead>" +
      "<tbody class='divide-y divide-slate-100'>" +
      "<tr><td class='px-3 py-2'>Low usage</td><td class='px-3 py-2 text-right'>35%</td><td class='px-3 py-2 text-right'>6 m³</td></tr>" +
      "<tr><td class='px-3 py-2'>Medium usage</td><td class='px-3 py-2 text-right'>45%</td><td class='px-3 py-2 text-right'>14 m³</td></tr>" +
      "<tr><td class='px-3 py-2'>High usage</td><td class='px-3 py-2 text-right'>20%</td><td class='px-3 py-2 text-right'>28 m³</td></tr>" +
      "</tbody></table>" +
      "<p><strong>Task:</strong> Evaluate the mayor's claim. Use the data to argue whether a 20% reduction is plausible, " +
      "identify at least two assumptions the claim depends on, and suggest what additional information would most strengthen " +
      "or weaken it. Write 350–500 words.</p>",
    timeRecommendedMin: 15,
    modelAnswer:
      "<p><strong>Paragraph 1 — restate and locate the claim.</strong> The mayor's claim is quantitative (−20% in one year) " +
      "and therefore testable against the distribution shown. Note that only the medium and high groups pay the doubled rate, " +
      "so the incentive is concentrated: 65% of households, representing 65% of usage-weighted demand, face the change.</p>" +
      "<p><strong>Paragraph 2 — work the numbers.</strong> Weighted average usage is " +
      "$0.35(6) + 0.45(14) + 0.20(28) = 2.1 + 6.3 + 5.6 = 14$ m³. A 20% cut means 11.2 m³. The high-usage group alone " +
      "contributes 5.6 m³ per household; if that group reduced use by 25%, city-wide usage falls by 5 percentage points of " +
      "the total — plausible only if medium-usage households also trim. So the claim is arithmetically reachable but not automatic.</p>" +
      "<p><strong>Paragraph 3 — assumptions.</strong> First, that households respond to price at all (price elasticity of demand " +
      "is non-zero). Second, that the reduction is not offset by population growth or by larger gardens. Third, that the " +
      "fixed low rate does not remove the incentive for already-low users — for them the marginal price never changes.</p>" +
      "<p><strong>Paragraph 4 — what would strengthen/weaken.</strong> Most useful: (a) historical elasticity from a similar tariff " +
      "elsewhere, (b) metered data rather than billed estimates, (c) whether the tariff is per household or per person. " +
      "If usage is already metered and elastic, the claim strengthens; if most savings must come from one group, it weakens.</p>" +
      "<hr class='my-3'>" +
      "<p><strong>Чеклист критериев (за что ставят высший балл):</strong></p>" +
      "<ul>" +
      "<li>Ответ <em>использует данные</em>: посчитана средневзвешенная величина, а не пересказана таблица.</li>" +
      "<li>Названы минимум <strong>два допущения</strong> (assumptions) и показано, что будет с выводом, если они ложны.</li>" +
      "<li>Есть явная оценка plausibility («достижимо, но не автоматически»), а не только описание.</li>" +
      "<li>Предложены конкретные данные, которые усилили или ослабили быclaim, с указанием почему.</li>" +
      "<li>Структура: тезис → расчёт → допущения → контрдовод. Объём 350–500 слов.</li>" +
      "</ul>"
  });
})();