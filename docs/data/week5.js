/* ============================================================
   data/week5-v2.js — Неделя 5: Боевая стратегия экзамена и свежий Mock-пак
   Полная 3-язычная версия (ru / mix / en).
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= LESSONS (WEEK 5 — EXAM STRATEGY) =================
  D.lessons.push(
    {
      id: "w5-ct-1",
      subject: "CT",
      topic: "TSA Mixed",
      title: {
        ru: "Неделя 5: Боевая стратегия Critical Thinking — тайминг, бланк A–D vs A–E и чек-лист",
        mix: "Неделя 5: Боевая стратегия CT (45+15 мин, бланк A–D vs A–E)",
        en: "Week 5: Critical Thinking Exam Strategy — Pacing, Answer Sheet & Final Checklist"
      },
      readTime: "5 мин",
      summary: {
        ru: "Финальная инструкция перед экзаменом: как распределить 60 минут на 33 теста + Open Question и не потерять баллы на бланке ответов.",
        mix: "Как распределить 60 минут на 33 теста + Open Question, правило бланка A–D vs A–E и отгадывание без штрафа.",
        en: "Final exam-day blueprint: pacing 33 MCQs + Q34 in 60 minutes, avoiding A–D vs A–E bubble errors, and zero-penalty guessing."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Тайминг: 45 минут на тесты + 15 минут на Open Question",
            mix: "1. Тайминг: 45 минут на тесты + 15 минут на Q34",
            en: "1. Pacing: 45 Minutes for MCQs + 15 Minutes for Q34"
          },
          content: {
            ru: "<ul>" +
                "<li><strong>Минуты 0–45:</strong> 33 тестовых вопроса (примерно 1 мин 20 сек на вопрос). Если задача на таблицу или головоломку не даётся за 90 секунд — поставь звёздочку, отметь лучший черновой вариант и иди дальше.</li>" +
                "<li><strong>Минуты 45–57:</strong> Открытый вопрос №34 по 6-шаговому шаблону (выбор, 2 цифры с критикой и расчётом охвата, минус своего выбора, контраргумент, баланс).</li>" +
                "<li><strong>Минуты 57–60:</strong> Проверка бланка ответов! Штрафа за неверный ответ нет — <strong>ни одна клетка не должна остаться пустой</strong>.</li>" +
                "</ul>",
            mix: "<ul>" +
                "<li><strong>0–45 мин:</strong> 33 теста (~80 сек на вопрос). Застряла на 90 сек — отмечай лучший вариант и двигайся дальше.</li>" +
                "<li><strong>45–57 мин:</strong> Open Question №34 по 6-шаговому шаблону.</li>" +
                "<li><strong>57–60 мин:</strong> проверка бланка — пустых клеток быть не должно (штрафов нет).</li>" +
                "</ul>",
            en: "<ul>" +
                "<li><strong>Mins 0–45:</strong> 33 MCQs (~80s each). If stuck past 90s, mark your best guess, flag it, and move on.</li>" +
                "<li><strong>Mins 45–57:</strong> Question 34 using the 6-step rubric.</li>" +
                "<li><strong>Mins 57–60:</strong> bubble check — there is no negative marking, so leave zero blanks.</li>" +
                "</ul>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "2. Ловушка бланка: вопросы A–D и вопросы A–E",
            mix: "2. Ловушка бланка: A–D vs A–E",
            en: "2. Answer-Sheet Trap: A–D vs A–E Questions"
          },
          content: {
            ru: "<p>По официальному регламенту Cardiff в тесте по Critical Thinking часть вопросов имеет <strong>4 варианта (A–D)</strong>, а часть — <strong>5 вариантов (A–E)</strong>. На бумажном бланке у всех вопросов напечатаны 5 кружков (A–E)! Если в 4-вариантном вопросе случайно закрасить кружок <strong>E</strong>, компьютер засчитает 0 баллов.</p>",
            mix: "<p>В тесте Cardiff часть вопросов имеет варианты A–D, а часть — A–E, но на бланке везде 5 кружков! Закрашенный кружок E в 4-вариантном вопросе обнуляется.</p>",
            en: "<p>Cardiff's CT paper mixes 4-option (A–D) and 5-option (A–E) questions on a 5-bubble sheet. Shading <strong>E</strong> on a 4-option question automatically scores zero.</p>"
          }
        }
      ]
    },
    {
      id: "w5-math-1",
      subject: "Math",
      topic: "Mental Algebra",
      title: {
        ru: "Неделя 5: Боевая стратегия Mathematics — две волны и чек-лист ловушек",
        mix: "Неделя 5: Боевая стратегия Math (две волны, 2 мин/задача, чек-лист ОДЗ)",
        en: "Week 5: Mathematics Exam Strategy — Two-Pass Method & Trap Checklist"
      },
      readTime: "5 мин",
      summary: {
        ru: "Как набрать максимум на 30 задачах за 60 минут без калькулятора: правило двух волн и финальная проверка пяти самых частых ошибок.",
        mix: "Стратегия двух волн (сначала 15–18 быстрых задач, потом тяжёлые) и финальный чек-лист из 5 ловушек.",
        en: "Maximising score across 30 non-calculator questions in 60 minutes using the two-pass method and 5-point trap check."
      },
      sections: [
        {
          type: "algorithm",
          title: {
            ru: "1. Стратегия двух волн (60 минут)",
            mix: "1. Стратегия двух волн (60 минут)",
            en: "1. The Two-Pass Strategy (60 Minutes)"
          },
          content: {
            ru: "<ol>" +
                "<li><strong>Первая волна (0–35 минут):</strong> пролистай все 30 задач и реши все быстрые/понятные (устный счёт, проценты, прогрессии, векторы, простые логарифмы, геометрия 30–60–90). Если решение забуксовало больше чем на 2 минуты — пропускай и иди дальше!</li>" +
                "<li><strong>Вторая волна (35–56 минут):</strong> спокойно возвращайся к самым дорогим задачам (шахматы, парабола прибыли, неравенства с ОДЗ, турниры).</li>" +
                "<li><strong>Финал (56–60 минут):</strong> заполни пустые кружки на бланке (штрафов за угадывание нет!).</li>" +
                "</ol>",
            mix: "<ol>" +
                "<li><strong>Волна 1 (0–35 мин):</strong> собери все быстрые баллы (устный счёт, проценты, $f^{-1}(c)$, векторы, тригонометрия). Застряла на 2 мин — пропускай!</li>" +
                "<li><strong>Волна 2 (35–56 мин):</strong> добей тяжёлые задачи (комбинаторика, парабола прибыли, ОДЗ).</li>" +
                "<li><strong>Финал (56–60 мин):</strong> закрой все пустые клетки (штрафов нет).</li>" +
                "</ol>",
            en: "<ol>" +
                "<li><strong>Pass 1 (Mins 0–35):</strong> sweep all 30 questions and bank every quick win. Never stall past 2 minutes on one question.</li>" +
                "<li><strong>Pass 2 (Mins 35–56):</strong> tackle heavy problems (combinatorics, profit parabolas, domain inequalities).</li>" +
                "<li><strong>Finish (Mins 56–60):</strong> fill every remaining blank (no penalty for guessing).</li>" +
                "</ol>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "2. Пять секунд на проверку перед тем, как закрасить ответ",
            mix: "2. Экспресс-чек-лист 5 ловушек",
            en: "2. Five-Second Pre-Bubble Check"
          },
          content: {
            ru: "<ul>" +
                "<li>В логарифмах проверено <strong>ОДЗ ($>0$)</strong> и <strong>переворот знака</strong> при основании $< 1$?</li>" +
                "<li>В квадратных уравнениях (модули, векторы) проверен <strong>дискриминант $\\Delta \\ge 0$</strong> перед теоремой Виета?</li>" +
                "<li>В прогрессиях/турнирах не перепутано $n$ (стартовало) с $(n-1)$ (осталось), и не забыта ли проверка: спрашивают $a_1$ или $S_n$?</li>" +
                "<li>В задачах на максимум прибыли вычтена ли <strong>себестоимость</strong>?</li>" +
                "<li>В чётных/нечётных числах исключён ли <strong>ноль на первом месте</strong>?</li>" +
                "</ul>",
            mix: "<ul>" +
                "<li>Логарифмы: ОДЗ $>0$ и знак при $a < 1$?</li>" +
                "<li>Виета: проверен ли $\\Delta \\ge 0$?</li>" +
                "<li>Турнир/прогрессия: то ли число просят ($n$ vs $n-1$)?</li>" +
                "<li>Прибыль: вычтен ли расход с места?</li>" +
                "<li>Числа из цифр: запрещён ли 0 в начале?</li>" +
                "</ul>",
            en: "<ul>" +
                "<li>Logs: domain $>0$ checked and sign flipped for base $<1$?</li>" +
                "<li>Vieta's sum: $\\Delta \\ge 0$ verified?</li>" +
                "<li>Tournaments/sequences: answered $n$ vs $(n-1)$ as asked?</li>" +
                "<li>Profit: per-unit cost subtracted?</li>" +
                "<li>Digit counting: leading zero excluded?</li>" +
                "</ul>"
          }
        }
      ]
    }
  );

  // ================= UNSEEN MOCK PACK (20 вопросов: 10 CT + 10 Math) =================
  D.questions.push(
    // --- CT Mock Pack (10) ---
    {
      id: "w5-q-ct-1",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Муниципалитет решил сделать центральную площадь полностью пешеходной по выходным. Согласно опросу, 68% жителей поддержали идею, а владельцы магазинов сообщили о падении дневной выручки на 7%. Какой заголовок НАИБОЛЕЕ нейтрален?",
        en: "A city council made the central square pedestrian-only on weekends. A survey showed 68% resident approval, while local shops reported a 7% drop in weekend sales. Which headline is MOST neutral?"
      },
      options: {
        ru: [
          "A) Безрассудная пешеходная зона наносит удар по местным магазинам",
          "B) Пешеходные выходные получают поддержку 68% жителей при снижении продаж в магазинах на 7%",
          "C) Наконец-то главная площадь освобождена от машин на радость горожанам",
          "D) Неудавшийся эксперимент разоряет предпринимателей ради прогулок"
        ],
        en: [
          "A) Reckless Pedestrian Zone Hits Local Shopkeepers Hard",
          "B) Weekend Pedestrian Trial Draws 68% Resident Support Alongside 7% Sales Dip",
          "C) Central Square Finally Freed from Traffic for Residents to Enjoy",
          "D) Failed Weekend Ban Hurts Businesses Despite Survey Claims"
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — нейтрально передаёт обе стороны данных (68% поддержки и −7% продаж) без оценочных наречий.",
          en: "B neutrally states both data points (68% support and 7% sales dip) without loaded words."
        },
        distractors: {
          ru: ["A, D — нагнетающая лексика: «Безрассудная» и «наносит удар» (A); «Неудавшийся» и «разоряет» (D).", "C — «тихая» предвзятость («наконец-то» / Finally)."],
          en: ["A and D — emotive negative framing: 'Reckless' and 'Hits… Hard' (A); 'Failed' and 'Hurts' (D).", "C — subtle bias ('Finally Freed')."]
        }
      }
    },
    {
      id: "w5-q-ct-2",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Компания заявляет: «После запуска нашего нового приложения число пользователей, завершивших курс, выросло на 100%!». В прошлом году курс завершили 4 пользователя, в этом — 8. Какая оценка заголовка точна?",
        en: "A company boasts: 'Since launching our new app, course completions surged by 100%!' Last year 4 users finished the course; this year 8 finished. Which assessment is accurate?"
      },
      options: {
        ru: [
          "A) Заявление математически неверно, так как прибавилось всего 4 человека.",
          "B) Заявление математически верно как процент, но вводит в заблуждение из-за крошечной исходной базы.",
          "C) Заявление доказывает, что новое приложение решило проблему бросания курсов.",
          "D) Проценты нельзя применять к числу пользователей."
        ],
        en: [
          "A) The claim is mathematically false because only 4 more people finished.",
          "B) The claim is mathematically accurate as a percentage, but misleading due to the tiny baseline.",
          "C) The claim proves the new app eliminated course dropouts.",
          "D) Percentages cannot be calculated for user counts."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $(8-4)/4 = 100\\%$ арифметически верно, но на базе из 4 человек такой рост не доказывает масштабного эффекта.",
          en: "B — $(8-4)/4 = 100\\%$ is arithmetically true, yet misleading on a base of 4."
        },
        distractors: {
          ru: ["A, D — неверны математически.", "C — преувеличивает вывод."],
          en: ["A, D — arithmetically incorrect.", "C — overstates the evidence."]
        }
      }
    },
    {
      id: "w5-q-ct-3",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Ученик хочет выбрать ноутбук с весом НЕ БОЛЕЕ 1,5 кг, экраном ОТ 14 дюймов и по минимальной цене:<br>• Model A: 1,2 кг | 13.3\" | 310 000 тг<br>• Model B: 1,6 кг | 14.0\" | 290 000 тг<br>• Model C: 1,4 кг | 14.0\" | 360 000 тг<br>• Model D: 1,3 кг | 15.6\" | 390 000 тг<br>Какую модель выбрать?",
        en: "A student needs a laptop weighing AT MOST 1.5 kg, with a screen AT LEAST 14 inches, at the lowest price:<br>• Model A: 1.2 kg | 13.3\" | 310,000 tenge<br>• Model B: 1.6 kg | 14.0\" | 290,000 tenge<br>• Model C: 1.4 kg | 14.0\" | 360,000 tenge<br>• Model D: 1.3 kg | 15.6\" | 390,000 tenge<br>Which model should be chosen?"
      },
      options: ["A) Model A", "B) Model B", "C) Model C", "D) Model D"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — Model A отпадает по экрану (13.3\" < 14\"), Model B отпадает по весу (1.6 > 1,5 кг). Из подходящих C и D дешевле Model C.",
          en: "C — A fails screen size, B fails weight limit; between C and D, C is cheaper."
        },
        distractors: {
          ru: ["A, B — нарушают жёсткие ограничения.", "D — дороже C."],
          en: ["A, B — fail constraints.", "D — more expensive than C."]
        }
      }
    },
    {
      id: "w5-q-ct-4",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "«Хотя электронные книги экономят место в рюкзаке и позволяют мгновенно искать слова, бумажные учебники снижают утомляемость глаз и помогают лучше запоминать структуру текста благодаря зрительной привязке к страницам. Поэтому школам стоит сохранить бумажные учебники по основным предметам». Что является ГЛАВНЫМ выводом?",
        en: "'Although e-books save backpack space and offer instant word search, printed textbooks reduce eye strain and help students remember text layout visually. Therefore, schools should retain printed textbooks for core subjects.' What is the MAIN conclusion?"
      },
      options: {
        ru: [
          "A) Электронные книги экономят место в рюкзаке.",
          "B) Бумажные учебники снижают утомляемость глаз.",
          "C) Школам стоит сохранить бумажные учебники по основным предметам.",
          "D) Зрительная привязка к страницам улучшает запоминание."
        ],
        en: [
          "A) E-books save backpack space.",
          "B) Printed textbooks reduce eye strain.",
          "C) Schools should retain printed textbooks for core subjects.",
          "D) Visual page layout aids memory."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — стоит после маркера вывода «Therefore», и все преимущества бумажных книг работают в поддержку этого предложения.",
          en: "C follows 'Therefore' and is supported by the preceding reasons."
        },
        distractors: {
          ru: ["A — уступка (counterpoint).", "B, D — посылки (premises)."],
          en: ["A — concession.", "B, D — supporting premises."]
        }
      }
    },
    {
      id: "w5-q-ct-5",
      subject: "CT",
      topic: "Assumptions",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "«Чтобы снизить опоздания школьников зимой, школа перенесла начало первого урока с 8:00 на 8:30. Следовательно, в январе число опоздавших учеников сократится». Какое необходимое допущение лежит в основе этого вывода?",
        en: "'To reduce winter tardiness, the school moved the first bell from 8:00 a.m. to 8:30 a.m. Consequently, fewer students will arrive late in January.' Which is a necessary assumption of this argument?"
      },
      options: {
        ru: [
          "A) Все учителя поддержали перенос начала уроков на 8:30.",
          "B) Семьи и школьные автобусы не сдвинут время выезда ровно на 30 минут позже, сохранив ту же спешку.",
          "C) В январе в городе не будет сильных снегопадов.",
          "D) Ученики будут лучше сдавать экзамены по утрам."
        ],
        en: [
          "A) All teachers welcomed the 8:30 a.m. start time.",
          "B) Families and school buses will not simply shift their departure 30 minutes later with the same delays.",
          "C) There will be no heavy snowfall in January.",
          "D) Students will score higher on morning exams."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — проверка Тестом отрицания: если родители и автобусы просто начнут выезжать на 30 минут позже, то опоздания в 8:30 останутся такими же, как в 8:00, и вывод рухнет.",
          en: "B passes the Negation Test: if everyone leaves 30 minutes later, tardiness will stay unchanged and the conclusion fails."
        },
        distractors: {
          ru: ["A, C, D — не обязательны для снижения опозданий."],
          en: ["A, C, D — not strictly required for the conclusion."]
        }
      }
    },
    {
      id: "w5-q-ct-6",
      subject: "CT",
      topic: "Evaluating Evidence",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Сеть супермаркетов убрала пластиковые пакеты на кассах и заявила, что это сократило использование пластика покупателями. Какой факт БОЛЬШЕ ВСЕГО ослабляет это заявление?",
        en: "A supermarket chain removed free plastic bags at checkouts and claimed this reduced shoppers' overall plastic use. Which fact MOST weakens this claim?"
      },
      options: {
        ru: [
          "A) Покупатели стали покупать в том же магазине толстые многоразовые пластиковые мешки на каждом визите.",
          "B) Некоторые покупатели пожаловались на неудобство в первые две недели.",
          "C) Соседний магазин всё ещё выдаёт бесплатные пакеты.",
          "D) Производство бумажных пакетов стоит дороже."
        ],
        en: [
          "A) Shoppers began buying thick multi-use plastic bags at checkout on nearly every visit instead.",
          "B) Some customers complained during the first two weeks.",
          "C) A competing store still offers free bags.",
          "D) Paper bags cost more to manufacture."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — если покупатели просто перешли на покупку более толстых пластиковых пакетов каждый раз, общее потребление пластика могло даже вырасти!",
          en: "A shows unintended substitution: buying thicker plastic bags on every trip can keep or raise total plastic usage."
        },
        distractors: {
          ru: ["B, C, D — не опровергают снижение пластика у покупателей сети."],
          en: ["B, C, D — do not refute the plastic reduction claim."]
        }
      }
    },
    {
      id: "w5-q-ct-7",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В 2025 году университет внедрил новое приложение для расписания, и в том же году средний балл первокурсников вырос. Декан говорит: «Приложение повысило успеваемость». Какой вопрос ВАЖНЕЕ ВСЕГО задать для проверки этого вывода?",
        en: "In 2025 a university launched a new timetable app, and first-year average grades rose that same year. The dean says: 'The app boosted academic performance.' Which question is MOST important to evaluate this conclusion?"
      },
      options: {
        ru: [
          "A) Сколько студентов скачали приложение в первую неделю?",
          "B) Повысился ли в 2025 году проходной балл при поступлении новых первокурсников?",
          "C) Нравится ли студентам дизайн иконки приложения?",
          "D) Сколько денег стоила разработка приложения?"
        ],
        en: [
          "A) How many students downloaded the app in week one?",
          "B) Were the entry exam requirements raised for the 2025 incoming class?",
          "C) Do students like the app's colour theme?",
          "D) How much did the app cost to build?"
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — если в 2025 году набрали изначально более сильных абитуриентов (альтернативная причина), рост среднего балла не связан с приложением.",
          en: "B tests a classic alternative cause: stronger incoming cohorts naturally earn higher grades."
        },
        distractors: {
          ru: ["A, C, D — второстепенны и не объясняют рост успеваемости."],
          en: ["A, C, D — do not test alternative causes of higher grades."]
        }
      }
    },
    {
      id: "w5-q-ct-8",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "«Ни один студент, пропустивший более 3 семинаров, не допускается к защите проекта». Алия допущена к защите проекта. Что следует ОБЯЗАТЕЛЬНО?",
        en: "'No student who misses more than 3 seminars is allowed to defend their project.' Aliya is allowed to defend her project. What MUST follow?"
      },
      options: {
        ru: [
          "A) Алия не пропустила ни одного семинара.",
          "B) Алия пропустила не более 3 семинаров.",
          "C) Все студенты, пропустившие 2 семинара, допущены к защите.",
          "D) Алия получила высшую оценку за проект."
        ],
        en: [
          "A) Aliya missed zero seminars.",
          "B) Aliya missed at most 3 seminars.",
          "C) Every student who missed 2 seminars is allowed to defend.",
          "D) Aliya earned the top project grade."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — контрапозитив: «более 3 пропусков → не допущен» равносильно «допущен → не более 3 пропусков (0, 1, 2 или 3)».",
          en: "B is the exact contrapositive: allowed → missed 3 or fewer seminars."
        },
        distractors: {
          ru: ["A — слишком узко (могла пропустить 1, 2 или 3).", "C — смешение необходимого и достаточного условий."],
          en: ["A — too narrow (0, 1, 2, or 3 are all possible).", "C — reverses necessary and sufficient conditions."]
        }
      }
    },
    {
      id: "w5-q-ct-9",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "На столе стоят 4 кружки (белая, чёрная, красная, синяя) с разными напитками: вода, сок, чай, кофе. • Чай не в белой и не в чёрной. • Вода в синей кружке. • Кофе не в белой кружке. Что налито в белую кружку?",
        en: "Four mugs (White, Black, Red, Blue) hold different drinks: water, juice, tea, coffee. • Tea is neither in White nor Black. • Water is in the Blue mug. • Coffee is not in the White mug. What is in the White mug?"
      },
      options: {
        ru: ["A) Вода", "B) Сок", "C) Чай", "D) Кофе"],
        en: ["A) Water", "B) Juice", "C) Tea", "D) Coffee"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — вода уже в синей кружке; в белой не чай и не кофе → в белой кружке может быть только сок!",
          en: "B — water is in Blue; White has neither tea nor coffee, leaving only juice."
        },
        distractors: {
          ru: ["A, C, D — запрещены условиями."],
          en: ["A, C, D — ruled out by the clues."]
        }
      }
    },
    {
      id: "w5-q-ct-10",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Билет в театр для взрослого стоит 1 300 тенге, а для ребёнка — 700 тенге. Кассир продал билеты обоих видов на общую сумму ровно 10 000 тенге. Сколько детских билетов было продано?",
        en: "An adult theatre ticket costs 1,300 tenge and a child ticket costs 700 tenge. The cashier sold at least one of each and collected exactly 10,000 tenge. How many child tickets were sold?"
      },
      options: ["A) 3", "B) 4", "C) 5", "D) 6", "E) 7"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — решаем $13A + 7C = 100$ в целых положительных числах. Перебор $A$: при $A = 5$, $13 \\times 5 = 65$, остаток $100 - 65 = 35 = 7 \\times 5 \\implies C = 5$. (Других решений $A \\ge 1, C \\ge 1$ нет).",
          en: "C — $13A + 7C = 100$ in positive integers has the unique solution $A = 5, C = 5$ ($65 + 35 = 100$)."
        },
        distractors: {
          ru: ["A, B, D, E — не дают целого числа взрослых билетов."],
          en: ["A, B, D, E — fail to leave a multiple of 13."]
        }
      }
    },

    // --- MATH Mock Pack (10) ---
    {
      id: "w5-q-m-1",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Вычислите без калькулятора: $\\frac{11^4 - 9^4}{40}$.",
        en: "Calculate without a calculator: $\\frac{11^4 - 9^4}{40}$."
      },
      options: ["A) 101", "B) 202", "C) 404", "D) 808", "E) 121"],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $(11-9)(11+9)(121+81) = 2 \\cdot 20 \\cdot 202 = 40 \\cdot 202$. Делим на $40$: получаем $202$.",
          en: "B — $(11-9)(11+9)(121+81) = 40 \\cdot 202$, so dividing by $40$ gives $202$."
        },
        distractors: {
          ru: ["A — разделили ещё на 2.", "C — забыли сократить на 2."],
          en: ["A — divided by an extra 2.", "C — forgot to cancel 2."]
        }
      }
    },
    {
      id: "w5-q-m-2",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Функция задана как $f(x) = \\frac{5x + 1}{x - 2}$ при $x \\neq 2$. Найдите $f^{-1}(7)$.",
        en: "The function is defined by $f(x) = \\frac{5x + 1}{x - 2}$ for $x \\neq 2$. Find $f^{-1}(7)$."
      },
      options: ["A) 7,2", "B) 7,5", "C) 6", "D) 8,5", "E) 5"],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $\\frac{5x+1}{x-2} = 7 \\implies 5x + 1 = 7x - 14 \\implies 2x = 15 \\implies x = 7.5$.",
          en: "B — $\\frac{5x+1}{x-2} = 7 \\implies 5x + 1 = 7x - 14 \\implies x = 7.5$."
        },
        distractors: {
          ru: ["A — подставили $x=7$ в саму $f(x)$ ($36/5 = 7.2$)."],
          en: ["A — evaluated $f(7) = 36/5 = 7.2$ instead of $f^{-1}(7)$."]
        }
      }
    },
    {
      id: "w5-q-m-3",
      subject: "Math",
      topic: "Progressions",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В арифметической прогрессии $a_4 = 11$ и $a_{10} = 29$. Найдите сумму первых 10 членов $S_{10}$.",
        en: "In an arithmetic progression, $a_4 = 11$ and $a_{10} = 29$. Find the sum of the first 10 terms, $S_{10}$."
      },
      options: ["A) 145", "B) 150", "C) 155", "D) 160", "E) 165"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $6d = 29 - 11 = 18 \\implies d = 3$. Тогда $a_1 = 11 - 3 \\cdot 3 = 2$. Сумма $S_{10} = \\frac{a_1 + a_{10}}{2} \\cdot 10 = \\frac{2 + 29}{2} \\cdot 10 = 31 \\cdot 5 = 155$.",
          en: "C — $d = (29-11)/6 = 3$, $a_1 = 2$, $S_{10} = \\frac{2+29}{2} \\cdot 10 = 155$."
        },
        distractors: {
          ru: ["A, B, D, E — ошибки в вычислении $a_1$."],
          en: ["A, B, D, E — errors finding $a_1$."]
        }
      }
    },
    {
      id: "w5-q-m-4",
      subject: "Math",
      topic: "Logs & Powers",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Решите уравнение: $9^x - 4 \\cdot 3^x + 3 = 0$. Найдите сумму корней.",
        en: "Solve $9^x - 4 \\cdot 3^x + 3 = 0$. Find the sum of its real roots."
      },
      options: ["A) 0", "B) 1", "C) 2", "D) 3", "E) 4"],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — замена $t = 3^x > 0$: $t^2 - 4t + 3 = 0 \\implies t = 1$ или $t = 3$. Значит $x = 0$ или $x = 1$. Сумма $0 + 1 = 1$.",
          en: "B — $t = 3^x$ gives $t = 1$ or $3$, so $x = 0$ or $1$; sum $= 1$."
        },
        distractors: {
          ru: ["E — сложили корни $t_1 + t_2 = 4$ вместо $x_1 + x_2$."],
          en: ["E — summed $t_1 + t_2 = 4$ instead of $x_1 + x_2$."]
        }
      }
    },
    // Retargeted from |x^2-6x+5| = 5 — exact duplicate of w3x-q-18 (Inequalities Q7);
    // same mechanic (one branch solvable, other with Δ < 0), different numbers (report §3.7).
    {
      id: "w5-q-m-5",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Найдите сумму всех действительных корней уравнения $|x^2 - 8x + 15| = 3$.",
        en: "Find the sum of all real roots of $|x^2 - 8x + 15| = 3$."
      },
      options: ["A) 2", "B) 6", "C) 8", "D) 16", "E) -8"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — 1) $x^2 - 8x + 15 = 3 \\implies x^2 - 8x + 12 = 0 \\implies x = 2, 6$ (сумма 8). 2) $x^2 - 8x + 15 = -3 \\implies x^2 - 8x + 18 = 0$, здесь $\\Delta = 64 - 72 = -8 < 0$ (корней нет!). Ответ: $8$.",
          en: "C — Case 1 gives $x^2 - 8x + 12 = 0$, so $x = 2, 6$ (sum 8); Case 2 ($x^2 - 8x + 18 = 0$) has $\\Delta = 64 - 72 = -8 < 0$ (no real roots). Sum $= 8$."
        },
        distractors: {
          ru: ["A, B — взят один корень вместо суммы всех; D — применили теорему Виета ко второму уравнению, хотя $\\Delta < 0$ ($8 + 8 = 16$); E — потеряли знак."],
          en: ["A, B — a single root instead of the sum of all roots; D — Vieta applied to Case 2 despite $\\Delta < 0$ ($8 + 8 = 16$); E — sign error."]
        }
      }
    },
    {
      id: "w5-q-m-6",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Упростите: $\\frac{\\cos^2(2\\alpha) - \\sin^2(2\\alpha)}{\\cos(4\\alpha)}$ (где $\\cos(4\\alpha) \\neq 0$).",
        en: "Simplify: $\\frac{\\cos^2(2\\alpha) - \\sin^2(2\\alpha)}{\\cos(4\\alpha)}$ (for $\\cos(4\\alpha) \\neq 0$)."
      },
      options: ["A) 0", "B) 1", "C) 2", "D) $\\cos(2\\alpha)$", "E) $\\sin(4\\alpha)$"],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — числитель по формуле косинуса двойного угла равен $\\cos(4\\alpha)$, поэтому дробь равна $1$.",
          en: "B — the numerator equals $\\cos(4\\alpha)$, so the fraction simplifies to $1$."
        },
        distractors: {
          ru: [
            "A — обнулили числитель вместо сворачивания в $\\cos(4\\alpha)$.",
            "C — добавили коэффициент $2$ из формулы синуса: у $\\cos(2x) = \\cos^2 x - \\sin^2 x$ двойки нет, поэтому дробь равна $1$, а не $2$.",
            "D — оставили ответ функцией: числитель и знаменатель — один и тот же $\\cos(4\\alpha)$, дробь сокращается в $1$.",
            "E — перепутали синус и косинус: числитель равен $\\cos(4\\alpha)$, а не $\\sin(4\\alpha)$."
          ],
          en: [
            "A — zeroed the numerator instead of folding it into $\\cos(4\\alpha)$.",
            "C — added the factor $2$ from the sine identity: $\\cos(2x) = \\cos^2 x - \\sin^2 x$ has no $2$, so the fraction equals $1$, not $2$.",
            "D — left the answer as a function: numerator and denominator are the same $\\cos(4\\alpha)$, which cancels to $1$.",
            "E — mixed up sine and cosine: the numerator is $\\cos(4\\alpha)$, not $\\sin(4\\alpha)$."
          ]
        }
      }
    },
    {
      id: "w5-q-m-7",
      subject: "Math",
      topic: "Combinatorics",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Шесть книг (включая книгу по физике и книгу по химии) расставляют в ряд на полке случайным образом. Какова вероятность, что книги по физике и химии стоят рядом?",
        en: "Six books (including a Physics book and a Chemistry book) are arranged randomly in a row. What is the probability that Physics and Chemistry are next to each other?"
      },
      options: ["A) 1/6", "B) 1/3", "C) 1/2", "D) 2/3", "E) 1/5"],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — склеиваем две книги в блок: $\\frac{5! \\cdot 2!}{6!} = \\frac{2}{6} = \\frac{1}{3}$.",
          en: "B — glue the two books: $\\frac{5! \\cdot 2!}{6!} = \\frac{2}{6} = \\frac{1}{3}$."
        },
        distractors: {
          ru: ["A — забыли $2!$ внутри пары."],
          en: ["A — forgot the $2!$ internal arrangements."]
        }
      }
    },
    {
      id: "w5-q-m-8",
      subject: "Math",
      topic: "Optimization & Logic Math",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Автобусный тур стоит 10 000 тг с человека, и на него записываются 40 человек. На каждые +1 000 тг к цене отказываются 2 человека. Себестоимость одного туриста — 2 000 тг. При какой цене прибыль максимальна?",
        en: "A bus tour costs 10,000 tenge per person and attracts 40 passengers. For every 1,000 tenge increase, 2 fewer passengers book. Each passenger costs the company 2,000 tenge. What price maximises profit?"
      },
      options: {
        ru: ["A) 14 000 тг", "B) 15 000 тг", "C) 16 000 тг", "D) 17 000 тг", "E) 18 000 тг"],
        en: ["A) 14,000 tenge", "B) 15,000 tenge", "C) 16,000 tenge", "D) 17,000 tenge", "E) 18,000 tenge"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — прибыль с 1 туриста: $(10000+1000x)-2000 = 1000(8+x)$. Число туристов: $2(20-x)$. Корни: $-8$ и $20$, вершина $x = \\frac{-8+20}{2} = 6$. Цена $10000 + 6000 = 16\\,000$ тг.",
          en: "C — $\\Pi(x) = 2000(8+x)(20-x) \\implies x_{\\max} = 6 \\implies 16,000$ tenge."
        },
        distractors: {
          ru: ["B — забыли вычесть расход 2 000 тг ($x = 5$)."],
          en: ["B — omitted the 2,000 tenge per-passenger cost ($x = 5$)."]
        }
      }
    },
    {
      id: "w5-q-m-9",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Решите систему: $\\begin{cases} 2\\sqrt[4]{x} + \\sqrt[4]{y} = 7 \\\\ \\sqrt[4]{x} + 3\\sqrt[4]{y} = 11 \\end{cases}$",
        en: "Solve the system: $\\begin{cases} 2\\sqrt[4]{x} + \\sqrt[4]{y} = 7 \\\\ \\sqrt[4]{x} + 3\\sqrt[4]{y} = 11 \\end{cases}$"
      },
      options: {
        ru: ["A) $x=16, y=81$", "B) $x=81, y=16$", "C) $x=2, y=3$", "D) $x=8, y=27$", "E) $x=4, y=9$"],
        en: ["A) $x=16, y=81$", "B) $x=81, y=16$", "C) $x=2, y=3$", "D) $x=8, y=27$", "E) $x=4, y=9$"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — замена $u = \\sqrt[4]{x}, v = \\sqrt[4]{y}$: $2u+v=7, u+3v=11 \\implies u=2, v=3 \\implies x = 2^4 = 16, y = 3^4 = 81$.",
          en: "A — $u = 2, v = 3 \\implies x = 16, y = 81$."
        },
        distractors: {
          ru: ["C, D, E — забыли возвести в 4-ю степень."],
          en: ["C, D, E — forgot to raise to the 4th power."]
        }
      }
    },
    {
      id: "w5-q-m-10",
      subject: "Math",
      topic: "Logs & Powers",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Найдите значение: $\\log_8(16) + \\log_{27}(9)$.",
        en: "Evaluate $\\log_8(16) + \\log_{27}(9)$."
      },
      options: ["A) 2", "B) 5/3", "C) 4/3", "D) 3/2", "E) 7/3"],
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — $\\log_{2^3}(2^4) = 4/3$, $\\log_{3^3}(3^2) = 2/3$. Сумма $4/3 + 2/3 = 6/3 = 2$.",
          en: "A — $\\log_{2^3}(2^4) = 4/3$ and $\\log_{3^3}(3^2) = 2/3$; sum $= 2$."
        },
        distractors: {
          ru: [
            "B — занизили показатель второго члена до $1/3$ (хотя $9 = 3^2$, значит $2/3$): сумма $5/3$.",
            "C — взяли только первый член: $\\log_8(16) = 4/3$, второй потеряли.",
            "D — перевернули дробь: $\\log_{27}(9)$ приняли за $3/2$ (это значение $\\log_9(27)$).",
            "E — второй член приняли за $1$ (как $\\log_{27}(27)$): $4/3 + 1 = 7/3$; но $27^1 = 27 \\ne 9$."
          ],
          en: [
            "B — understated the second term's exponent as $1/3$ (though $9 = 3^2$, so it is $2/3$): the sum $5/3$.",
            "C — took only the first term: $\\log_8(16) = 4/3$, losing the second.",
            "D — inverted the fraction: $\\log_{27}(9)$ taken as $3/2$ (that is the value of $\\log_9(27)$).",
            "E — took the second term as $1$ (like $\\log_{27}(27)$): $4/3 + 1 = 7/3$; but $27^1 = 27 \\ne 9$."
          ]
        }
      }
    }
  );

  // ================= OPEN QUESTION (WEEK 5 MOCK) =================
  D.openQuestions.push({
    id: "w5-oq-4",
    title: "City Transport: Electric Buses vs Discounted Student Passes",
    timeRecommendedMin: 12,
    prompt: `A city transport authority has a surplus of 400 million tenge for next year and must choose ONE initiative.<br><br>
    <table class="w-full text-sm border-collapse border border-slate-300 my-2">
      <thead><tr class="bg-slate-100"><th class="border border-slate-300 p-2 text-left">Option</th><th class="border border-slate-300 p-2 text-left">Cost</th><th class="border border-slate-300 p-2 text-left">Expected Impact</th><th class="border border-slate-300 p-2 text-left">Limitation / Risk</th></tr></thead>
      <tbody>
        <tr><td class="border border-slate-300 p-2"><b>Option A:</b> Buy 8 new electric buses for central routes</td><td class="border border-slate-300 p-2">400M tenge (one-off)</td><td class="border border-slate-300 p-2">Replaces 8 old diesel buses; cuts route emissions by 50% on those 2 lines. Central routes carry 20% of city passengers.</td><td class="border border-slate-300 p-2">Does not reduce ticket prices or expand service to outer suburbs (80% of passengers).</td></tr>
        <tr><td class="border border-slate-300 p-2"><b>Option B:</b> 50% student & youth pass subsidy for 1 year</td><td class="border border-slate-300 p-2">400M tenge/year</td><td class="border border-slate-300 p-2">Survey: 60% of students say cheaper passes would make them switch from cars/taxis to buses. Available across 100% of city routes.</td><td class="border border-slate-300 p-2">Funding runs out after 1 year; older diesel buses remain polluting and crowded.</td></tr>
      </tbody>
    </table>
    Recommend ONE option and justify your decision using the 6-step rubric.`,
    modelAnswer: `<b>Model Answer (20/20 structure):</b><br><br>
    I recommend <b>Option A (buying 8 new electric buses)</b>, as it delivers permanent fleet upgrades rather than a temporary one-year subsidy.<br><br>
    First, Option A makes a lasting physical improvement by replacing 8 old diesel buses and cutting emissions by 50% on two central lines, continuing to serve commuters for many years after the one-off 400M spend. Second, Option B's headline 60% figure must be treated cautiously: it comes from a survey of student intentions rather than actual mode-switching, and even if students switch, it requires ongoing 400M/year funding that disappears after one year.<br><br>
    However, a real weakness of Option A is its narrow reach: central routes carry only 20% of city passengers (meaning the 50% emissions cut applies to just 20% of network ridership, or 10% citywide), leaving 80% of suburban commuters unaffected and doing nothing to lower fares. Even so, Option A is stronger because permanent assets outlast a one-year discount and avoid overcrowding older diesel buses.<br><br>
    Overall, despite Option A's limited 20% route coverage, its long-term asset value outweighs Option B's temporary, survey-based gains.`
  });
})();
