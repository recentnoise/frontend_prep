/* ============================================================
   data/questions.js — банк вопросов и Open Questions (демо, до Недель 1–5)

   Локализация: каждое локализуемое поле — объект { ru, mix, en }.
     ru  — всё по-русски (английские маркеры с переводом в скобках);
     mix — вопрос и варианты ответов на английском (оригинал условия,
           как на реальном тесте), разборы по-русски с английскими терминами;
     en  — всё по-английски, без кириллицы.
     options — объект с массивами строк внутри: { ru: [...], mix: [...], en: [...] }.
     explanation — вложенный по языкам: { ru: { correct, distractors }, ... }.
   Читается через CDPi18n.L() / Lq() / Loq().
   ============================================================ */
(function () {
  var D = window.CARDIFF_DATA;

  D.questions.push({
    id: "q-ct-1",
    subject: "CT",
    topic: "Assumptions",
    difficulty: "medium",
    isMock: true,
    question: {"ru": "Городской совет хочет запретить частные машины в центральном коридоре по выходным, чтобы снизить загрязнение воздуха. Совет утверждает, что запрет улучшит воздух для жителей и покупателей. Какое из утверждений — допущение, на котором держится этот аргумент?", "mix": "A city council plans to ban private cars from the downtown corridor on weekends to reduce air pollution. The council argues that the ban will improve air quality for residents and shoppers. Which of the following is an assumption on which the council's argument depends?", "en": "A city council plans to ban private cars from the downtown corridor on weekends to reduce air pollution. The council argues that the ban will improve air quality for residents and shoppers. Which of the following is an assumption on which the council's argument depends?"},
    options: {
      "ru": [
        "A) Машинам центра не хватит парковки, и магазины потеряют покупателей.",
        "B) Большинство посетителей центра приезжают на личных машинах.",
        "C) Загрязнение воздуха в коридоре вызвано в основном выхлопами машин.",
        "D) В других городах уже успешно ввели такие ограничения."
      ],
      "mix": [
        "A) Downtown shops will lose some customers because parking becomes harder.",
        "B) Most weekend visitors to downtown arrive by private car.",
        "C) Air pollution in the corridor is caused mainly by vehicle emissions.",
        "D) Other cities have successfully implemented similar car bans."
      ],
      "en": [
        "A) Downtown shops will lose some customers because parking becomes harder.",
        "B) Most weekend visitors to downtown arrive by private car.",
        "C) Air pollution in the corridor is caused mainly by vehicle emissions.",
        "D) Other cities have successfully implemented similar car bans."
      ]
    },
    correctIndex: 2,
    explanation: {
      correct: {"ru": "C — necessary assumption (необходимое допущение). Вывод «бан уменьшит загрязнение» держится только если загрязнение в коридоре идёт от машин. Negation Test (тест отрицания): «выхлопы — НЕ главный источник загрязнения здесь» → бан машин ничего не меняет, и вывод рассыпается.", "mix": "C — necessary assumption. Вывод: «бан уменьшит pollution». Он держится только если pollution в коридоре идёт от машин. Negation Test: «emissions from vehicles are NOT the main source of pollution here» → бан машин больше ничего не меняет, и вывод рассыпается. Значит это опора аргумента.", "en": "C — a necessary assumption. The conclusion that the ban improves air quality holds only if the pollution in the corridor comes from vehicles. Apply the negation test: if vehicle emissions are not the main source here, banning cars changes nothing and the conclusion collapses."},
      distractors: {
      "ru": [
        "A — это не допущение, а следствие (и даже контраргумент против бана). Assumption — то, что нужно ДО вывода, а не то, что из него следует.",
        "B — соблазнительный вариант: делает бан осмысленным, но не necessary. Даже если большинство приезжает на машинах, часть может приехать иначе — вывод выживает. При отрицании вывод всё ещё держится.",
        "D — classic trap: «другие города сделали» — это analogy / precedent, а не логическая опора."
      ],
      "mix": [
        "A — это не допущение, а <em>последствие</em> (и даже контраргумент против бана). Assumption — то, что нужно <em>до</em> вывода, а не то, что из него следует.",
        "B — соблазнительный вариант: он делает бан осмысленным, но не necessary. Даже если большинство приезжает на машинах, часть visitors может приехать иначе — вывод «pollution улучшится» выживает.",
        "D — classic trap: «другие города сделали» — это analogy / precedent, а не логическая опора. Аналогия объясняет, почему бан возможен, но не почему он сработает здесь."
      ],
      "en": [
        "A) is a consequence of the ban, not an assumption it rests on — indeed it argues against the ban.",
        "B) looks tempting: it makes the ban sensible, but it is not necessary. Some visitors could still arrive another way, so the conclusion survives its negation.",
        "D) a classic trap: other cities did it is an analogy or precedent, not a logical support for why the ban works here."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-ct-2",
    subject: "CT",
    topic: "Assumptions",
    difficulty: "hard",
    isMock: true,
    question: {"ru": "Университет вводит правило: возвращать книги из библиотеки за 7 дней вместо 14. Какое резюме наиболее объективно?", "mix": "A university introduces a rule requiring students to return library books within 7 days instead of 14. Which summary is the most objective?", "en": "A university introduces a rule requiring students to return library books within 7 days instead of 14. Which summary is the most objective?"},
    options: {
      "ru": [
        "A) Университет несправедливо наказывает читателей, урезая срок.",
        "B) Библиотека сократила срок пользования книгами с 14 дней до 7.",
        "C) Умная новая политика останавливает ленивых студентов от накопления книг.",
        "D) Студентов ждёт жёсткое ужесточение: сроки резко урезаны."
      ],
      "mix": [
        "A) The university unfairly punishes readers by halving the borrowing period.",
        "B) The library has shortened the loan period for books from 14 days to 7 days.",
        "C) Smart new library policy stops lazy students from hoarding books.",
        "D) Students face a harsh crackdown as library loan times are slashed."
      ],
      "en": [
        "A) The university unfairly punishes readers by halving the borrowing period.",
        "B) The library has shortened the loan period for books from 14 days to 7 days.",
        "C) Smart new library policy stops lazy students from hoarding books.",
        "D) Students face a harsh crackdown as library loan times are slashed."
      ]
    },
    correctIndex: 1,
    explanation: {
      correct: {"ru": "B — точная констатация изменения (с 14 до 7 дней) без оценок хорошо/плохо.", "mix": "B — чёткая констатация изменения (с 14 до 7 дней) без оценок хорошо/плохо.", "en": "B states the change (14 days to 7) without judging it as good or bad."},
      distractors: {
      "ru": [
        "A — 'unfairly punishes' навязывает оценку.",
        "C — 'smart', 'lazy', 'hoarding' — ярлыки.",
        "D — 'harsh crackdown', 'slashed' — стиль таблоида."
      ],
      "mix": [
        "A — 'unfairly punishes' (навязанная оценка).",
        "C — 'smart', 'lazy', 'hoarding' (ярлыки).",
        "D — 'harsh crackdown', 'slashed' (эмоциональный стиль таблоида)."
      ],
      "en": [
        "A) 'unfairly punishes' imposes a verdict.",
        "C) 'smart', 'lazy', 'hoarding' are labels.",
        "D) 'harsh crackdown', 'slashed' is tabloid tone."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-ct-3",
    subject: "CT",
    topic: "Causal Flaws",
    difficulty: "medium",
    isMock: true,
    question: {"ru": "В городах, где больше кофеен на квадратный километр, выше средний доход домохозяйств. Журналист пишет: «Открытие новых кофеен повышает доходы жителей». Какая критика сильнейшая?", "mix": "A study finds that cities with more coffee shops per square kilometre also have higher average household incomes. A journalist writes: 'Opening more coffee shops boosts residents' incomes.' Which is the strongest criticism?", "en": "A study finds that cities with more coffee shops per square kilometre also have higher average household incomes. A journalist writes: 'Opening more coffee shops boosts residents' incomes.' Which is the strongest criticism?"},
    options: {
      "ru": [
        "A) Вывод ложен: кофейни не могут влиять на зарплаты.",
        "B) Более богатые города привлекают и кофейни, и хорошо оплачиваемую работу — связь может быть не причинной.",
        "C) Вывод надёжен, потому что закономерность видна во многих городах.",
        "D) Города различаются климатом и географией."
      ],
      "mix": [
        "A) The conclusion is false because coffee shops cannot possibly affect local wages.",
        "B) Wealthier cities may attract both more coffee shops and higher-paying jobs, so the link may not be causal.",
        "C) The conclusion is reliable because the pattern appears across many cities.",
        "D) Cities differ in their climate and geographic location."
      ],
      "en": [
        "A) The conclusion is false because coffee shops cannot possibly affect local wages.",
        "B) Wealthier cities may attract both more coffee shops and higher-paying jobs, so the link may not be causal.",
        "C) The conclusion is reliable because the pattern appears across many cities.",
        "D) Cities differ in their climate and geographic location."
      ]
    },
    correctIndex: 1,
    explanation: {
      correct: {"ru": "B — скрытая третья переменная (богатство города) объясняет оба факта без прямой причинности.", "mix": "B — скрытая третья переменная (богатство города) объясняет сразу оба фактора без прямой причинности.", "en": "B names a third factor: city wealth plausibly drives both coffee shops and higher pay."},
      distractors: {
      "ru": [
        "A — слишком категорично: «не могут влиять» — абсолютное утверждение.",
        "C — повторяемость корреляции не делает её причинностью.",
        "D — климат не объясняет связь кофеен и доходов."
      ],
      "mix": [
        "A — слишком категоричное заявление ('cannot possibly').",
        "C — повторяемость корреляции не превращает её в причинность.",
        "D — климат не объясняет связь кофеен и доходов."
      ],
      "en": [
        "A) overstates it — 'cannot possibly' is too strong.",
        "C) a repeating correlation is still a correlation.",
        "D) climate does not bear on the claimed link."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-ct-4",
    subject: "CT",
    topic: "Causal Flaws",
    difficulty: "easy",
    isMock: false,
    question: {"ru": "Региональный медцентр: осложнения у 14% пациентов после операции, в пригородной клинике — у 2%. Статья: «медцентр менее безопасен». Какой факт лучше объясняет разницу иначе?", "mix": "At a regional medical centre, 14% of surgery patients experienced complications, compared with only 2% at a small suburban clinic. A news article claims: 'The regional medical centre is far less safe for surgery.' Which fact provides the BEST alternative explanation?", "en": "At a regional medical centre, 14% of surgery patients experienced complications, compared with only 2% at a small suburban clinic. A news article claims: 'The regional medical centre is far less safe for surgery.' Which fact provides the BEST alternative explanation?"},
    options: {
      "ru": [
        "A) Медцентр принимает гораздо больше пациентов в год.",
        "B) Большинство предпочитает клинику — там бесплатная парковка.",
        "C) Медцентр берёт самые сложные и рискованные случаи, а клиника делает только простые операции.",
        "D) Хирурги медцентра работают в более длинные смены."
      ],
      "mix": [
        "A) The regional medical centre treats far more patients every year.",
        "B) Most patients prefer visiting the suburban clinic because parking is free.",
        "C) The regional medical centre handles the most complex and high-risk cases, while the clinic only does minor procedures.",
        "D) Surgeons at the regional centre work longer shifts than clinic staff."
      ],
      "en": [
        "A) The regional medical centre treats far more patients every year.",
        "B) Most patients prefer visiting the suburban clinic because parking is free.",
        "C) The regional medical centre handles the most complex and high-risk cases, while the clinic only does minor procedures.",
        "D) Surgeons at the regional centre work longer shifts than clinic staff."
      ]
    },
    correctIndex: 2,
    explanation: {
      correct: {"ru": "C — selection bias по тяжести случаев: сравнивать проценты осложнений без учёта сложности операций некорректно.", "mix": "C — смещение выборки по тяжести случаев: сравнивать проценты осложнений без учёта сложности операций некорректно.", "en": "C — a selection effect: the centre takes the hardest cases, so raw rates are not comparable."},
      distractors: {
      "ru": [
        "A) общее число пациентов не объясняет более высокий ПРОЦЕНТ.",
        "B) про парковку — не про безопасность.",
        "D) может быть фактором, но C объясняет разницу прямо."
      ],
      "mix": [
        "A — общее число пациентов не объясняет более высокий ПРОЦЕНТ (14% vs 2%).",
        "B — про парковку не относится к безопасности операций.",
        "D — не лучшее объяснение разницы в 7 раз."
      ],
      "en": [
        "A) a larger volume does not explain a higher rate.",
        "B) parking is irrelevant to surgical safety.",
        "D) longer shifts might contribute, but C explains the gap directly."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-ct-5",
    subject: "CT",
    topic: "Logic",
    difficulty: "medium",
    isMock: true,
    question: {"ru": "«Если студент делает всё ДЗ, он получает A на итоговом экзамене». Убери это правило: часть делает всё ДЗ, но получает B. Что это доказывает?", "mix": "Every student who completes all homework gets an A on the final. Several students completed all homework but received a B. What does this show?", "en": "Every student who completes all homework gets an A on the final. Several students completed all homework but received a B. What does this show?"},
    options: {
      "ru": [
        "A) Правило опровергнуто — есть X, который сделал всё ДЗ, но не получил A.",
        "B) Правило подтверждается.",
        "C) Ничего не следует.",
        "D) Требуется больше данных."
      ],
      "mix": [
        "A) The rule is disproved: some X completed all homework yet did not get an A.",
        "B) The rule is confirmed.",
        "C) Nothing follows.",
        "D) More data is needed."
      ],
      "en": [
        "A) The rule is disproved: some X completed all homework yet did not get an A.",
        "B) The rule is confirmed.",
        "C) Nothing follows.",
        "D) More data is needed."
      ]
    },
    correctIndex: 0,
    explanation: {
      correct: {"ru": "A — один контрпример рушит утверждение «All X are Y». Здесь достаточно одного студента с полным ДЗ и без A.", "mix": "A — один контрпример рушит утверждение «All X are Y». Достаточно одного студента, сделавшего всё ДЗ, но получившего B.", "en": "A single counterexample defeats a universal claim: one student with complete homework and no A is enough."},
      distractors: {
      "ru": [
        "B — противоречит факты.",
        "C — следствие есть.",
        "D — данные уже достаточны."
      ],
      "mix": [
        "B — противоречит факту.",
        "C — следствие есть.",
        "D — данных уже достаточно."
      ],
      "en": [
        "B) contradicts the facts.",
        "C) something does follow.",
        "D) the data given is sufficient."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-ct-6",
    subject: "CT",
    topic: "Logic",
    difficulty: "hard",
    isMock: false,
    question: {"ru": "Мэр удваивает плату за парковку в центре, чтобы снизить пробки. Какое допущение необходимо для успеха плана?", "mix": "The mayor doubles central parking fees to reduce congestion. Which assumption is required for the plan to succeed?", "en": "The mayor doubles central parking fees to reduce congestion. Which assumption is required for the plan to succeed?"},
    options: {
      "ru": [
        "A) Водители не просто пересядут на бесплатные улицы вокруг и всё равно поедут в центр.",
        "B) Цены на транспорт тоже удвоят.",
        "C) Владеpцы парковок поддержат мэра.",
        "D) Все водители в центре работают в офисах."
      ],
      "mix": [
        "A) Drivers will not simply park for free on nearby residential streets and still drive into the centre.",
        "B) Public transport ticket prices will also be doubled at the same time.",
        "C) Parking garage owners support the mayor's decision.",
        "D) All drivers in the city centre work in office buildings."
      ],
      "en": [
        "A) Drivers will not simply park for free on nearby residential streets and still drive into the centre.",
        "B) Public transport ticket prices will also be doubled at the same time.",
        "C) Parking garage owners support the mayor's decision.",
        "D) All drivers in the city centre work in office buildings."
      ]
    },
    correctIndex: 0,
    explanation: {
      correct: {"ru": "A — Negation Test: если водители просто начнут парковаться бесплатно во дворах, они всё равно поедут в центр, и пробки не уменьшатся.", "mix": "A — тест отрицания: если водители начнут просто парковаться во дворах или на бесплатных обочинах, они всё равно продолжат въезжать в центр.", "en": "A survives the negation test: if drivers simply park free nearby, they still drive in and congestion is unchanged."},
      distractors: {
      "ru": [
        "B) повышение цен на транспорт скорее помешает плану.",
        "C) не влияет на поведение водителей.",
        "D) слишком широкое утверждение."
      ],
      "mix": [
        "B — повышение цен на транспорт, наоборот, только помешает плану!",
        "C — не влияет на поведение водителей.",
        "D — слишком широкое утверждение."
      ],
      "en": [
        "B) dearer transport would work against the plan.",
        "C) does not affect driver behaviour.",
        "D) far too broad to be necessary."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-ct-7",
    subject: "CT",
    topic: "Analogies",
    difficulty: "medium",
    isMock: false,
    question: {"ru": "Мозг похож на компьютер: обрабатывает вход и выдаёт выход. Значит мозг хранит информацию так же, как жёсткий диск. Что слабее всего类比?", "mix": "The human brain is like a computer: it processes input and produces output. Therefore the brain must store information the same way a hard drive does. Which most weakens the analogy?", "en": "The human brain is like a computer: it processes input and produces output. Therefore the brain must store information the same way a hard drive does. Which most weakens the analogy?"},
    options: {
      "ru": [
        "A) Компьютеры быстрее считают.",
        "B) Человеческая память реконструктивна и меняется при каждом извлечении.",
        "C) И мозг, и компьютеры используют электрические сигналы.",
        "D) Компьютеры спроектированы, а мозг эволюционировал."
      ],
      "mix": [
        "A) Computers are faster at arithmetic than humans.",
        "B) Human memory is reconstructive and changes each time it is retrieved.",
        "C) Both the brain and computers use electrical signals.",
        "D) Computers were designed, whereas brains evolved."
      ],
      "en": [
        "A) Computers are faster at arithmetic than humans.",
        "B) Human memory is reconstructive and changes each time it is retrieved.",
        "C) Both the brain and computers use electrical signals.",
        "D) Computers were designed, whereas brains evolved."
      ]
    },
    correctIndex: 1,
    explanation: {
      correct: {"ru": "B — аналогия ломается на существенном свойстве: если память меняется при каждом извлечении, механика хранения не «как на диске».", "mix": "B — аналогия ломается на существенном свойстве. Если память реконструктивна и меняется при извлечении, механика хранения не «как на жёстком диске».", "en": "B breaks the analogy on the property the argument rests on: reconstructive memory is not disk-like storage."},
      distractors: {
      "ru": [
        "A) скорость, а не хранение.",
        "C) это УСИЛИВАЕТ аналогию.",
        "D) происхождение не опровергает claim о хранении."
      ],
      "mix": [
        "A — про скорость, а не о хранении.",
        "C — это <em>усиливает</em> аналогию.",
        "D — происхождение объясняет различия систем, но не claim о хранении."
      ],
      "en": [
        "A) concerns speed, not storage.",
        "C) in fact strengthens the analogy.",
        "D) explains differing origins, not whether storage is alike."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-math-1",
    subject: "Math",
    topic: "Algebra",
    difficulty: "easy",
    isMock: false,
    question: {"ru": "Вычисли без калькулятора: $\\frac{13^4 - 7^4}{20}$.", "mix": "Calculate without a calculator: $\\frac{13^4 - 7^4}{20}$.", "en": "Calculate without a calculator: $\\frac{13^4 - 7^4}{20}$."},
    options: {
      "ru": [
        "A) 120",
        "B) 1 308",
        "C) 2 616",
        "D) 26 160"
      ],
      "mix": [
        "A) 120",
        "B) 1 308",
        "C) 2 616",
        "D) 26 160"
      ],
      "en": [
        "A) 120",
        "B) 1 308",
        "C) 2 616",
        "D) 26 160"
      ]
    },
    correctIndex: 1,
    explanation: {
      correct: {"ru": "B — разность четвёртых степеней: $a^4-b^4=(a-b)(a+b)(a^2+b^2) = 6 \\cdot 20 \\cdot 218$. Множитель $(a+b)=20$ сокращается со знаменателем: остаётся $6 \\cdot 218 = 1308$.", "mix": "B — разность четвёртых степеней: $a^4-b^4=(a-b)(a+b)(a^2+b^2) = 6 \\cdot 20 \\cdot 218$. Множитель $(a+b)=20$ сокращается со знаменателем (denominator): остаётся $6 \\cdot 218 = 1308$.", "en": "B — factor as a difference of fourth powers: $a^4-b^4=(a-b)(a+b)(a^2+b^2) = 6 \\cdot 20 \\cdot 218$; the factor $(a+b)=20$ cancels the denominator, leaving $6 \\cdot 218 = 1308$."},
      distractors: {
      "ru": [
        "A — это только $(a-b)(a+b) = 6 \\cdot 20 = 120$: забыли множитель $(a^2+b^2)$.",
        "C — поделили на 10 вместо 20 (или удвоили ответ): $26\\,160 / 10 = 2\\,616$.",
        "D — забыли разделить на 20: это само $13^4 - 7^4 = 26\\,160$."
      ],
      "mix": [
        "A — это только $(a-b)(a+b) = 6 \\cdot 20 = 120$: забыли множитель $(a^2+b^2)$.",
        "C — поделили на 10 вместо 20: $26\\,160 / 10 = 2\\,616$.",
        "D — забыли разделить на 20: это само $13^4 - 7^4 = 26\\,160$."
      ],
      "en": [
        "A — that is only $(a-b)(a+b) = 6 \\cdot 20 = 120$: the factor $(a^2+b^2)$ was forgotten.",
        "C — divided by 10 instead of 20: $26\\,160 / 10 = 2\\,616$.",
        "D — forgot to divide by 20: that is $13^4 - 7^4 = 26\\,160$ itself."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-math-2",
    subject: "Math",
    topic: "Algebra",
    difficulty: "medium",
    isMock: false,
    question: {"ru": "Упрости выражение $\\frac{x^2 - 9}{x^2 - 6x + 9} \\cdot \\frac{x - 3}{x + 3}$.", "mix": "Simplify the expression $\\frac{x^2 - 9}{x^2 - 6x + 9} \\cdot \\frac{x - 3}{x + 3}$.", "en": "Simplify the expression $\\frac{x^2 - 9}{x^2 - 6x + 9} \\cdot \\frac{x - 3}{x + 3}$."},
    options: {
      "ru": [
        "A) $1$",
        "B) $\\frac{x-3}{x+3}$",
        "C) $\\frac{(x-3)^2}{x+3}$",
        "D) $x+3$"
      ],
      "mix": [
        "A) $1$",
        "B) $\\frac{x-3}{x+3}$",
        "C) $\\frac{(x-3)^2}{x+3}$",
        "D) $x+3$"
      ],
      "en": [
        "A) $1$",
        "B) $\\frac{x-3}{x+3}$",
        "C) $\\frac{(x-3)^2}{x+3}$",
        "D) $x+3$"
      ]
    },
    correctIndex: 0,
    explanation: {
      correct: {"ru": "A — разложи числитель и знаменатель: $x^2-9=(x-3)(x+3)$, $x^2-6x+9=(x-3)^2$. Сокращай до умножения, а не после: остаётся $1$.", "mix": "A — разложи на множители: $x^2-9=(x-3)(x+3)$, $x^2-6x+9=(x-3)^2$. Сокращай до раскрытия скобок: остаётся $1$.", "en": "A — factor first: $x^2-9=(x-3)(x+3)$ and $x^2-6x+9=(x-3)^2$; cancel before expanding anything, and $1$ is left."},
      distractors: {
      "ru": [
        "B — сократил слишком много: осталось $\\frac{x-3}{x+3}$ вместо $1$.",
        "C — потерял сокращение.",
        "D — ошибка при сокращении."
      ],
      "mix": [
        "B — избыточное сокращение: осталось $\\frac{x-3}{x+3}$ вместо $1$.",
        "C — одно сокращение потеряно.",
        "D — ошибка при сокращении."
      ],
      "en": [
        "B) cancels too much: $\\frac{x-3}{x+3}$ is left instead of $1$.",
        "C) loses one cancellation.",
        "D) an error while cancelling."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-math-3",
    subject: "Math",
    topic: "Logarithms",
    difficulty: "medium",
    isMock: false,
    question: {"ru": "Упрости $\\log_2 8 + \\log_2 4$.", "mix": "Simplify $\\log_2 8 + \\log_2 4$.", "en": "Simplify $\\log_2 8 + \\log_2 4$."},
    options: {
      "ru": [
        "A) 5",
        "B) 7",
        "C) 12",
        "D) 32"
      ],
      "mix": [
        "A) 5",
        "B) 7",
        "C) 12",
        "D) 32"
      ],
      "en": [
        "A) 5",
        "B) 7",
        "C) 12",
        "D) 32"
      ]
    },
    correctIndex: 0,
    explanation: {
      correct: {"ru": "A — $\\log_2 8 = 3$ и $\\log_2 4 = 2$, значит $3 + 2 = 5$. Или сразу свойством суммы: $\\log_2(8 \\cdot 4) = \\log_2 32 = 5$.", "mix": "A — $\\log_2 8 = 3$, $\\log_2 4 = 2$, значит $3+2=5$. Либо свойством суммы: $\\log_2(8 \\cdot 4)=\\log_2 32=5$.", "en": "A — since $\\log_2 8 = 3$ and $\\log_2 4 = 2$, the sum is $5$; equivalently $\\log_2(8\\cdot4)=\\log_2 32=5$."},
      distractors: {
      "ru": [
        "B — сложил аргументы.",
        "C — перемножил вместо сложения логоарифмов.",
        "D — нашёл $\\log_2 32$, но не финальный шаг."
      ],
      "mix": [
        "B — сложили аргументы.",
        "C — перемножили вместо сложения.",
        "D — нашли $\\log_2 32$, но не довели до ответа."
      ],
      "en": [
        "B) adds the arguments.",
        "C) multiplies instead of adding the logs.",
        "D) stops at $\\log_2 32$ without finishing."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-math-4",
    subject: "Math",
    topic: "Logarithms",
    difficulty: "hard",
    isMock: true,
    question: {"ru": "Найди $x$, если $\\frac{24}{3 + \\frac{25}{x - 1}} = 3$.", "mix": "Find the value of $x$ if $\\frac{24}{3 + \\frac{25}{x - 1}} = 3$.", "en": "Find the value of $x$ if $\\frac{24}{3 + \\frac{25}{x - 1}} = 3$."},
    options: {
      "ru": [
        "A) 2",
        "B) 6",
        "C) 8",
        "D) 11"
      ],
      "mix": [
        "A) 2",
        "B) 6",
        "C) 8",
        "D) 11"
      ],
      "en": [
        "A) 2",
        "B) 6",
        "C) 8",
        "D) 11"
      ]
    },
    correctIndex: 1,
    explanation: {
      correct: {"ru": "B — раскручивай с конца: $\\frac{24}{D}=3 \\Rightarrow D=8$, значит $3+\\frac{25}{x-1}=8 \\Rightarrow \\frac{25}{x-1}=5 \\Rightarrow x-1=5 \\Rightarrow x=6$.", "mix": "B — метод раскрутки с конца: $\\frac{24}{D}=3 \\Rightarrow D=8$, тогда $\\frac{25}{x-1}=5$, значит $x-1=5$ и $x=6$.", "en": "B — unwind from the outside: $\\frac{24}{D}=3$ gives $D=8$, so $\\frac{25}{x-1}=5$, hence $x-1=5$ and $x=6$."},
      distractors: {
      "ru": [
        "A, C, D — ошибки при переносе или арифметике: подставь свой $x$ в $\\frac{24}{3 + \\frac{25}{x - 1}}$ и проверь, что дробь равна $3$."
      ],
      "mix": [
        "A, C, D — ошибки при переносе или арифметике: подставь свой $x$ в $\\frac{24}{3 + \\frac{25}{x - 1}}$ и проверь, что дробь равна $3$."
      ],
      "en": [
        "A, C, D come from a transfer or arithmetic slip — plug your $x$ into $\\frac{24}{3 + \\frac{25}{x - 1}}$ and check that it equals $3$."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-math-5",
    subject: "Math",
    topic: "Combinatorics",
    difficulty: "medium",
    isMock: false,
    question: {"ru": "Сколько трёхзначных чётных чисел можно составить из цифр $0,1,2,3,4$ без повторений?", "mix": "How many three-digit even numbers can be formed using the digits $0,1,2,3,4$ if no digit repeats?", "en": "How many three-digit even numbers can be formed using the digits $0,1,2,3,4$ if no digit repeats?"},
    options: {
      "ru": [
        "A) 12",
        "B) 24",
        "C) 30",
        "D) 36"
      ],
      "mix": [
        "A) 12",
        "B) 24",
        "C) 30",
        "D) 36"
      ],
      "en": [
        "A) 12",
        "B) 24",
        "C) 30",
        "D) 36"
      ]
    },
    correctIndex: 2,
    explanation: {
      correct: {"ru": "C — два случая по последней цифре (фиксировать всегда ЕЁ). На конце $0$: первая цифра 4 варианта (не $0$), вторая 3 → $4 \\cdot 3 = 12$. На конце $2$ или $4$: $2$ варианта последней цифры, первая цифра — 3 варианта (ни $0$, ни последней), вторая — 3 → $2 \\cdot 3 \\cdot 3 = 18$. Итого: $12 + 18 = 30$.", "mix": "C — два случая по последней цифре (fix the last digit first): на конце $0$ → $4 \\cdot 3 = 12$; на конце $2$ или $4$ → $2 \\cdot 3 \\cdot 3 = 18$ (первая цифра — не $0$). Итого $12 + 18 = 30$.", "en": "C — split by the final digit (fix it first): ending in $0$ gives $4 \\cdot 3 = 12$ numbers; ending in $2$ or $4$ gives $2 \\cdot 3 \\cdot 3 = 18$ (the first digit cannot be $0$). Total: $12 + 18 = 30$."},
      distractors: {
      "ru": [
        "A — посчитали только случай «на конце 0» ($12$), забыли вариант с 2 или 4 на конце.",
        "B — посчитали только случай «на конце 2 или 4» да ещё с 0 в первой позиции ($2 \\cdot 4 \\cdot 3 = 24$).",
        "D — забыли запрет на $0$ в первой позиции в обоих случаях ($12 + 24 = 36$)."
      ],
      "mix": [
        "A — только случай «на конце 0»: $12$, забыли 2/4 на конце.",
        "B — только случай «2/4 на конце», да ещё с $0$ в первой позиции: $2 \\cdot 4 \\cdot 3 = 24$.",
        "D — забыли запрет на $0$ в первой позиции: $12 + 24 = 36$."
      ],
      "en": [
        "A — counted only the 'ends in $0$' case ($12$), missing the $2$/$4$ endings.",
        "B — counted only the $2$/$4$ endings and allowed $0$ in the first position ($2 \\cdot 4 \\cdot 3 = 24$).",
        "D — forgot the leading-zero ban in both cases ($12 + 24 = 36$)."
      ]
    }
    }
  });

  D.questions.push({
    id: "q-math-6",
    subject: "Math",
    topic: "Combinatorics",
    difficulty: "hard",
    isMock: true,
    question: {"ru": "Сколько трёхзначных чисел можно составить из цифр $\\{1,2,3,4,5\\}$, если цифры не повторяются?", "mix": "How many three-digit numbers can be formed using digits from $\\{1, 2, 3, 4, 5\\}$ if no digit repeats?", "en": "How many three-digit numbers can be formed using digits from $\\{1, 2, 3, 4, 5\\}$ if no digit repeats?"},
    options: {
      "ru": [
        "A) 60",
        "B) 125",
        "C) 10",
        "D) 20"
      ],
      "mix": [
        "A) 60",
        "B) 125",
        "C) 10",
        "D) 20"
      ],
      "en": [
        "A) 60",
        "B) 125",
        "C) 10",
        "D) 20"
      ]
    },
    correctIndex: 0,
    explanation: {
      correct: {"ru": "A — правило умножения: $5 \\times 4 \\times 3 = 60$. Это $P(5,3) = \\frac{5!}{2!} = 60$.", "mix": "A — правило умножения: 5 вариантов на первую позицию, 4 на вторую, 3 на третью → $5 \\times 4 \\times 3 = 60$. Это $P(5,3)=60$.", "en": "A — the multiplication rule: $5 \\times 4 \\times 3 = 60$, that is $P(5,3)=\\frac{5!}{2!}=60$."},
      distractors: {
      "ru": [
        "B — $5^3$: цифры разрешены с повторением.",
        "C — $C(5,3)=10$: забыт порядок цифр.",
        "D — арифметический пропуск."
      ],
      "mix": [
        "B — 125 это $5^3$: цифры разрешено повторять.",
        "C — 10 это $C(5,3)$: забыт порядок цифр.",
        "D — другой арифметический пропуск."
      ],
      "en": [
        "B) $5^3$ allows repeats.",
        "C) $C(5,3)=10$ forgets that digit order matters.",
        "D) an arithmetic slip."
      ]
    }
    }
  });

  /* ---------- Open Questions ---------- */

  D.openQuestions.push({
    id: "oq-1",
    title: {
      ru: "Водосберегающая политика города Алдерпорта",
      mix: "City Water Conservation Policy",
      en: "City Water Conservation Policy"
    },
    prompt: {
      ru:
        "<p>Город Алдерпорт вводит двухступенчатый тариф на воду: домохозяйства, потребляющие менее 10 м³ в месяц, платят фиксированную " +
        "низкую ставку; выше этого порога ставка за м³ удваивается. Мэр утверждает, что политика сократит городское потребление воды на 20% " +
        "в течение года.</p>" +
        "<table class='w-full text-sm border border-slate-200 rounded-lg overflow-hidden my-3'>" +
        "<thead class='bg-slate-100 text-slate-600'><tr>" +
        "<th class='px-3 py-2 text-left'>Группа домохозяйств</th>" +
        "<th class='px-3 py-2 text-right'>Доля домохозяйств</th>" +
        "<th class='px-3 py-2 text-right'>Среднее потребление за месяц (м³)</th>" +
        "</tr></thead>" +
        "<tbody class='divide-y divide-slate-100'>" +
        "<tr><td class='px-3 py-2'>Низкое потребление</td><td class='px-3 py-2 text-right'>35%</td><td class='px-3 py-2 text-right'>6 м³</td></tr>" +
        "<tr><td class='px-3 py-2'>Среднее потребление</td><td class='px-3 py-2 text-right'>45%</td><td class='px-3 py-2 text-right'>14 м³</td></tr>" +
        "<tr><td class='px-3 py-2'>Высокое потребление</td><td class='px-3 py-2 text-right'>20%</td><td class='px-3 py-2 text-right'>28 м³</td></tr>" +
        "</tbody></table>" +
        "<p><strong>Задание:</strong> Оцените утверждение мэра. Используйте данные, чтобы аргументировать, достижимо ли сокращение на 20%, " +
        "назовите минимум два допущения (assumptions), на которых держится утверждение, и предложите, какая дополнительная информация " +
        "усилила бы или ослабил его. Объём — 350–500 слов.</p>",
      mix:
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
      en:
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
        "or weaken it. Write 350–500 words.</p>"
    },
    timeRecommendedMin: 15,
    modelAnswer: {
      ru:
        "<p><strong>Абзац 1 — переформулируйте утверждение и укажите его место.</strong> Утверждение мэра количественное (−20% за год), " +
        "а значит проверяемое по показанному распределению. Заметьте: удвоенную ставку платят только средние и высокие группы, " +
        "поэтому стимул сосредоточен: 65% домохозяйств, приходящиеся на 65% спроса, взвешенного по потреблению, сталкиваются с изменением.</p>" +
        "<p><strong>Абзац 2 — посчитайте.</strong> Средневзвешенное потребление: " +
        "$0.35(6) + 0.45(14) + 0.20(28) = 2.1 + 6.3 + 5.6 = 14$ м³. Сокращение на 20% означает 11.2 м³. Только группа с высоким потреблением " +
        "даёт 5.6 м³ на домохозяйство; если бы она снизила потребление на 25%, городское потребление упало бы на 5 процентных пунктов " +
        "от общего — достижимо лишь если средние домохозяйства тоже сократят. Значит, утверждение арифметически достижимо, но не автоматически.</p>" +
        "<p><strong>Абзац 3 — допущения.</strong> Первое: домохозяйства вообще реагируют на цену (ценовая эластичность спроса, " +
        "price elasticity of demand, не нулевая). Второе: сокращение не компенсируется ростом населения или бо́льшими садами. Третье: " +
        "фиксированная низкая ставка не убирает стимул у тех, кто уже потребляет мало — для них предельная цена (marginal price) никогда не меняется.</p>" +
        "<p><strong>Абзац 4 — что усилило бы или ослабило.</strong> Полезнее всего: (a) историческая эластичность с аналогичным тарифом " +
        "в другом месте, (b) данные со счётчиков, а не расчётные по счетам, (c) считается ли тариф на домохозяйство или на человека. " +
        "Если потребление уже учитывается счётчиками и эластично — утверждение усиливается; если экономия должна прийти только от одной группы — ослабляется.</p>" +
        "<hr class='my-3'>" +
        "<p><strong>Чеклист критериев (за что ставят высший балл):</strong></p>" +
        "<ul>" +
        "<li>Ответ <em>использует данные</em>: посчитана средневзвешенная величина, а не пересказана таблица.</li>" +
        "<li>Названы минимум <strong>два допущения</strong> (assumptions) и показано, что будет с выводом, если они ложны.</li>" +
        "<li>Есть явная оценка plausibility («достижимо, но не автоматически»), а не только описание.</li>" +
        "<li>Предложены конкретные данные, которые усилили или ослабили бы утверждение, с указанием почему.</li>" +
        "<li>Структура: тезис → расчёт → допущения → контраргумент. Объём 350–500 слов.</li>" +
        "</ul>",
      mix:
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
        "<li>Предложены конкретные данные, которые усилили или ослабили бы claim, с указанием почему.</li>" +
        "<li>Структура: тезис → расчёт → допущения → контраргумент. Объём 350–500 слов.</li>" +
        "</ul>",
      en:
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
        "<p><strong>Marking checklist (what earns the top band):</strong></p>" +
        "<ul>" +
        "<li>The answer <em>uses the data</em>: a weighted average is computed, not a retelling of the table.</li>" +
        "<li>At least <strong>two assumptions</strong> are named, and what happens to the conclusion if they are false is shown.</li>" +
        "<li>There is an explicit judgement of plausibility ('reachable, but not automatic'), not just a description.</li>" +
        "<li>Concrete data are proposed that would strengthen or weaken the claim, with reasons why.</li>" +
        "<li>Structure: thesis → calculation → assumptions → counter-argument. Length 350–500 words.</li>" +
        "</ul>"
    }
  });
})();
