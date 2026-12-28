/* ============================================================
   data/week1_extra.js — Неделя 1: дополнительные вопросы (20 шт.)
   Локализация: каждое локализуемое поле — объект { ru, en, mix }.
     ru  — чистый русский (английские маркеры даются с переводом в скобках)
     en  — естественный академический английский
     mix — ровно то, что было: question и options по-английски,
           теория и разборы по-русски с английскими терминами
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= WEEK 1 EXTRA QUESTIONS (20 вопросов для глубокого закрепления тем Недели 1) =================
  D.questions.push(
    // --- CT: Tone & Neutrality (+4) ---
    {
      id: "w1x-ct-1",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "easy",
      isMock: false,
      question: {
        mix: "A city council report evaluates a new bike-lane network: in the first six months, cycling trips rose by 18%, while average car speeds on parallel streets fell by 4%. Which headline is MOST neutral and accurate?",
        en: "A city council report evaluates a new cycle-lane network: over the first six months, cycle trips rose by 18%, while average car speeds on parallel streets fell by 4%. Which headline is MOST neutral and accurate?",
        ru: "Отчёт городского совета оценивает новую сеть велодорожек: за первые шесть месяцев число поездок на велосипеде выросло на 18%, а средняя скорость автомобилей на параллельных улицах снизилась на 4%. Какой заголовок наиболее нейтрален и точен?"
      },
      options: [
        {
          mix: "A) Disastrous Bike Lanes Cripple City Traffic for Minimal Gain",
          en: "A) Disastrous Cycle Lanes Cripple City Traffic for Minimal Gain",
          ru: "A) Гиблые велодорожки изувечили городское движение ради ничтожной выгоды"
        },
        {
          mix: "B) Cycling Trips Rise 18% Alongside Slight Drop in Car Speeds",
          en: "B) Cycle Trips Rise 18% Alongside a Slight Drop in Car Speeds",
          ru: "B) Число поездок на велосипеде выросло на 18% при небольшом снижении скорости автомобилей"
        },
        {
          mix: "C) Brilliant Cycling Plan Transforms Urban Transport Overnight",
          en: "C) Brilliant Cycle Plan Transforms Urban Transport Overnight",
          ru: "C) Блестящий велоплан за одну ночь преобразил городской транспорт"
        },
        {
          mix: "D) Drivers Forced to Crawl as Council Favours Cyclists",
          en: "D) Drivers Forced to Crawl as Council Favours Cyclists",
          ru: "D) Водители вынуждены ползти, потому что совет предпочёл велосипедистов"
        }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          mix: "B — нейтрально и точно передаёт оба факта из отчёта (рост поездок на 18% и небольшое снижение скорости авто) без эмоциональных оценок.",
          en: "B — it is neutral and states both facts from the report (an 18% rise in cycle trips and a slight fall in car speeds) without any emotional judgement.",
          ru: "Вариант B нейтрален и точно передаёт оба факта из отчёта: рост поездок на 18% и небольшое снижение скорости автомобилей, — без эмоциональных оценок."
        },
                distractors: [
          {
            mix: "A, D — нагнетающая лексика ('Disastrous', 'Cripple', 'Forced to Crawl').",
            en: "A and D rely on alarming wording ('disastrous', 'cripple', 'forced to crawl').",
            ru: "A и D — нагнетающая лексика: в A «изувечили» и «ради ничтожной выгоды» (выгода показана мизерной), в D «вынуждены ползти» — эмоции вместо фактов отчёта."
          },
          {
            mix: "C — рекламное преувеличение ('Brilliant', 'Transforms... Overnight').",
            en: "C is advertising exaggeration ('brilliant', 'transforms… overnight').",
            ru: "C — рекламное преувеличение: «Блестящий» и «за одну ночь преобразил» — обещание мгновенного чуда вместо данных отчёта."
          }
        ]
      }
    },
    {
      id: "w1x-ct-2",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "An article discusses a proposal to extend the school year by two weeks: 'Supporters point to reduced summer learning loss, whereas teachers' unions warn of burnout and higher utility bills.' Which summary is LEAST biased?",
        en: "An article discusses a proposal to extend the school year by two weeks: 'Supporters point to reduced summer learning loss, whereas teachers' unions warn of burnout and higher utility bills.' Which summary is LEAST biased?",
        ru: "Статья разбирает предложение продлить учебный год на две недели: «Сторонники указывают на сокращение потерь знаний за лето, тогда как профсоюзы учителей предупреждают о выгорании и увеличенных счетах за коммунальные услуги». Какой пересказ наименее предвзят?"
      },
      options: [
        {
          mix: "A) Greedy unions try to block a vital reform that would save students from falling behind.",
          en: "A) Greedy unions try to block a vital reform that would save students from falling behind.",
          ru: "A) Жадные профсоюзы пытаются заблокировать важнейшую реформу, которая спасла бы учеников от отставания."
        },
        {
          mix: "B) The proposal to add two weeks to the school year faces debate over learning benefits versus staff workload and costs.",
          en: "B) The proposal to add two weeks to the school year faces debate over learning benefits versus staff workload and costs.",
          ru: "B) Предложение добавить две недели к учебному году вызывает споры: польза для учёбы против нагрузки на учителей и расходов."
        },
        {
          mix: "C) Reckless officials ignore exhausted teachers in a pointless bid to lengthen the school year.",
          en: "C) Reckless officials ignore exhausted teachers in a pointless bid to lengthen the school year.",
          ru: "C) Безрассудные чиновники игнорируют вымотанных учителей в бессмысленной попытке удлинить учебный год."
        },
        {
          mix: "D) Extending the school year is guaranteed to solve all educational gaps.",
          en: "D) Extending the school year is guaranteed to solve all educational gaps.",
          ru: "D) Продление учебного года наверняка решит все пробелы в обучении."
        }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          mix: "B — спокойно излагает обе стороны дискуссии (польза для учёбы против нагрузки на учителей и расходов).",
          en: "B — it sets out both sides of the debate evenly (learning benefits against staff workload and costs).",
          ru: "Вариант B спокойно излагает обе стороны дискуссии: пользу для учёбы против нагрузки на учителей и расходов."
        },
                distractors: [
          {
            mix: "A, C — оскорбительные ярлыки ('Greedy', 'Reckless', 'pointless').",
            en: "A and C use loaded labels ('greedy', 'reckless', 'pointless').",
            ru: "A и C — оскорбительные ярлыки: 'greedy' (жадные), 'reckless' (безрассудные), 'pointless' (бессмысленные)."
          },
          {
            mix: "D — абсолютное утверждение ('guaranteed', 'all'), которого нет в тексте.",
            en: "D makes an absolute claim ('guaranteed', 'all') that the text does not support.",
            ru: "D — абсолютное утверждение ('guaranteed' — наверняка, 'all' — все), которого в тексте нет."
          }
        ]
      }
    },
    {
      id: "w1x-ct-3",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "A museum introduces a voluntary 500-tenge donation box at the entrance instead of a mandatory ticket. Visitor numbers stay flat, and total revenue drops by 12%. Which statement is an objective description of the outcome?",
        en: "A museum replaces its compulsory ticket with a voluntary 500-tenge donation box at the entrance. Visitor numbers stay flat and total revenue falls by 12%. Which statement is an objective description of the outcome?",
        ru: "Музей вместо обязательного билета поставил у входа ящик для добровольного взноса в 500 тенге. Число посетителей осталось прежним, а общая выручка упала на 12%. Какое утверждение есть объективное описание результата?"
      },
      options: [
        {
          mix: "A) Visitors selfishly refused to support local culture.",
          en: "A) Visitors selfishly refused to support local culture.",
          ru: "A) Посетители эгоистично отказались поддерживать местную культуру."
        },
        {
          mix: "B) Replacing mandatory tickets with voluntary donations kept attendance steady but reduced revenue by 12%.",
          en: "B) Replacing mandatory tickets with voluntary donations kept attendance steady but reduced revenue by 12%.",
          ru: "B) Замена обязательных билетов добровольными взносами сохранила посещаемость на прежнем уровне, но снизила выручку на 12%."
        },
        {
          mix: "C) The museum's naive experiment ended in complete financial ruin.",
          en: "C) The museum's naive experiment ended in complete financial ruin.",
          ru: "C) Наивный эксперимент музея закончился полнейшей финансовой катастрофой."
        },
        {
          mix: "D) Free entry proved that nobody values art anymore.",
          en: "D) Free entry proved that nobody values art any more.",
          ru: "D) Свободный вход доказал, что искусство больше никто не ценит."
        }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          mix: "B — сухая констатация цифр и фактов без домыслов о мотивах посетителей.",
          en: "B — a dry statement of figures and facts, with no speculation about visitors' motives.",
          ru: "Вариант B — сухая констатация цифр и фактов, без домыслов о мотивах посетителей."
        },
                distractors: [
          {
            mix: "A, C, D — субъективные оценки ('selfishly', 'naive', 'complete financial ruin', 'nobody values').",
            en: "A, C and D all impose subjective judgements ('selfishly', 'naive', 'complete financial ruin', 'nobody values').",
            ru: "A, C и D — субъективные оценки: 'selfishly' (эгоистично), 'naive' (наивно), 'complete financial ruin' (полная финансовая катастрофа), 'nobody values' (никто не ценит)."
          }
        ]
      }
    },
    {
      id: "w1x-ct-4",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "easy",
      isMock: false,
      question: {
        mix: "Which sentence uses the most measured, evidence-based phrasing?",
        en: "Which sentence uses the most measured, evidence-based phrasing?",
        ru: "В каком предложении наиболее выверенная, опирающаяся на данные формулировка?"
      },
      options: [
        {
          mix: "A) A single small study proves that drinking green tea eliminates all stress.",
          en: "A) A single small study proves that drinking green tea eliminates all stress.",
          ru: "A) Одно небольшое исследование доказывает, что зелёный чай устраняет весь стресс."
        },
        {
          mix: "B) Early findings suggest that green tea may be associated with slightly lower stress levels in some adults.",
          en: "B) Early findings suggest that green tea may be associated with slightly lower stress levels in some adults.",
          ru: "B) Ранние данные позволяют предположить, что зелёный чай может быть связан с несколько более низким уровнем стресса у части взрослых."
        },
        {
          mix: "C) Everyone knows green tea is a miracle cure for modern anxiety.",
          en: "C) Everyone knows green tea is a miracle cure for modern anxiety.",
          ru: "C) Всем известно, что зелёный чай — чудесное лекарство от современной тревоги."
        },
        {
          mix: "D) Clearly, people who skip green tea are harming their mental health.",
          en: "D) Clearly, people who skip green tea are harming their mental health.",
          ru: "D) Очевидно, что люди, отказывающиеся от зелёного чая, вредят своему психическому здоровью."
        }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          mix: "B — аккуратные академические маркеры ('Early findings suggest', 'may be associated', 'slightly', 'some').",
          en: "B — it uses careful academic hedges: 'early findings suggest', 'may be associated with', 'slightly', 'some'.",
          ru: "Вариант B — аккуратные научные маркеры осторожности: 'early findings suggest' (ранние данные позволяют предположить), 'may be associated with' (может быть связано), 'slightly' (несколько), 'some' (часть)."
        },
                distractors: [
          {
            mix: "A, C, D — категоричные слова ('proves', 'eliminates all', 'miracle cure', 'Clearly').",
            en: "A, C and D all use categorical wording ('proves', 'eliminates all', 'miracle cure', 'clearly').",
            ru: "A, C и D — категоричные слова: 'proves' (доказывает), 'eliminates all' (устраняет весь), 'miracle cure' (чудесное лекарство), 'clearly' (очевидно)."
          }
        ]
      }
    },

    // --- CT: Data & Number Traps (+4) ---
    {
      id: "w1x-ct-5",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "A café owner says: 'Our customer satisfaction score jumped from 80% to 90% — a massive 10% rise!' Why is the phrase '10% rise' technically misleading?",
        en: "A café owner says: 'Our customer satisfaction score jumped from 80% to 90% — a massive 10% rise!' Why is the phrase 'a 10% rise' technically misleading?",
        ru: "Владелец кафе говорит: «Индекс удовлетворённости клиентов вырос с 80% до 90% — огромный рост на 10%!» Почему выражение «рост на 10%» формально вводит в заблуждение?"
      },
      options: [
        {
          mix: "A) Moving from 80% to 90% is a 10 percentage-point increase, which is a 12.5% relative increase.",
          en: "A) Moving from 80% to 90% is a 10 percentage-point increase, which is a 12.5% relative increase.",
          ru: "A) Переход с 80% на 90% — это рост на 10 процентных пунктов, а в относительном выражении — рост на 12,5%."
        },
        {
          mix: "B) Satisfaction scores cannot exceed 100%.",
          en: "B) Satisfaction scores cannot exceed 100%.",
          ru: "B) Индекс удовлетворённости не может превышать 100%."
        },
        {
          mix: "C) Customers rarely fill out satisfaction surveys honestly.",
          en: "C) Customers rarely fill out satisfaction surveys honestly.",
          ru: "C) Клиенты редко честно заполняют анкеты удовлетворённости."
        },
        {
          mix: "D) 80% is already a high satisfaction score.",
          en: "D) 80% is already a high satisfaction score.",
          ru: "D) 80% — и так высокий индекс удовлетворённости."
        }
      ],
      correctIndex: 0,
      explanation: {
        correct: {
          mix: "A — путаница между процентными пунктами (+10 п.п.) и относительным ростом ($10 / 80 = 12.5\\%$).",
          en: "A — the owner confuses percentage points (+10 pp) with relative growth ($10 / 80 = 12.5\\%$).",
          ru: "Вариант A — путаница между процентными пунктами (прибавилось 10 п.п.) и относительным ростом: $10 / 80 = 12.5\\%$."
        },
                distractors: [
          {
            mix: "B, C, D — не объясняют математическую ошибку в слове '10% rise'.",
            en: "B, C and D never address the mathematical error behind the words 'a 10% rise'.",
            ru: "B, C и D не объясняют математическую ошибку, спрятанную в словах «рост на 10%» ('a 10% rise')."
          }
        ]
      }
    },
    {
      id: "w1x-ct-6",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "In 2024, Country X had 4,000 road accidents and Country Y had 1,200 road accidents. A headline states: 'Driving in Country X is more than three times as dangerous as in Country Y.' What crucial information is missing?",
        en: "In 2024 Country X recorded 4,000 road accidents and Country Y recorded 1,200. A headline states: 'Driving in Country X is more than three times as dangerous as in Country Y.' What crucial information is missing?",
        ru: "В 2024 году в стране X произошло 4 000 дорожно-транспортных происшествий, а в стране Y — 1 200. Заголовок утверждает: «Водить в стране X более чем втрое опасно, чем в стране Y». Каких ключевых сведений не хватает?"
      },
      options: [
        {
          mix: "A) The colour of the cars involved in the accidents.",
          en: "A) The colour of the cars involved in the accidents.",
          ru: "A) Цвет автомобилей, участвовавших в происшествиях."
        },
        {
          mix: "B) The population size, number of vehicles, or total kilometres driven in each country.",
          en: "B) The population size, the number of vehicles, or the total kilometres driven in each country.",
          ru: "B) Численность населения, количество автомобилей или общий пробег в каждой стране."
        },
        {
          mix: "C) Whether both countries drive on the right side of the road.",
          en: "C) Whether both countries drive on the right side of the road.",
          ru: "C) Движется ли в обеих странах правостороннее движение."
        },
        {
          mix: "D) The exact dates when the accidents happened.",
          en: "D) The exact dates on which the accidents happened.",
          ru: "D) Точные даты происшествий."
        }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          mix: "B — ловушка абсолютных чисел (per capita / rate): если в стране X в 10 раз больше машин и водителей, риск на одного водителя там на самом деле ниже.",
          en: "B — the trap is the absolute number; what matters is the rate (per capita). If Country X has ten times as many cars and drivers, the risk per driver is in fact lower.",
          ru: "Вариант B — ловушка абсолютных чисел: важна не сумма, а показатель на человека (per capita, «в расчёте на душу населения»). Если в стране X в десять раз больше машин и водителей, риск на одного водителя там на самом деле ниже."
        },
                distractors: [
          {
            mix: "A, C, D — не нормализуют абсолютное число аварий.",
            en: "A, C and D do nothing to normalise the absolute number of accidents.",
            ru: "A, C и D не переводят абсолютное число аварий к сравнимому показателю."
          }
        ]
      }
    },
    {
      id: "w1x-ct-7",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "A company has 9 junior staff earning 200,000 tenge each and 1 director earning 2,200,000 tenge. A job advert claims: 'Our average salary is 400,000 tenge!' Which statement is true?",
        en: "A company pays 9 junior staff 200,000 tenge each and 1 director 2,200,000 tenge. A job advert claims: 'Our average salary is 400,000 tenge!' Which statement is true?",
        ru: "В компании 9 младших сотрудников получают по 200 000 тенге и 1 директор — 2 200 000 тенге. В объявлении о вакансии сказано: «Наша средняя зарплата — 400 000 тенге!» Какое утверждение верно?"
      },
      options: [
        {
          mix: "A) The median salary is 400,000 tenge.",
          en: "A) The median salary is 400,000 tenge.",
          ru: "A) Медианная зарплата равна 400 000 тенге."
        },
        {
          mix: "B) The mean is 400,000 tenge, but it is skewed upward by one extreme outlier, whereas the median is 200,000 tenge.",
          en: "B) The mean is 400,000 tenge, but it is pulled upward by one extreme outlier, whereas the median is 200,000 tenge.",
          ru: "B) Среднее равно 400 000 тенге, но его тянет вверх один крайний выброс, а медиана равна 200 000 тенге."
        },
        {
          mix: "C) Most employees earn around 400,000 tenge.",
          en: "C) Most employees earn around 400,000 tenge.",
          ru: "C) Большинство сотрудников получают около 400 000 тенге."
        },
        {
          mix: "D) The advert's arithmetic calculation of the mean is wrong.",
          en: "D) The advert's arithmetic calculation of the mean is wrong.",
          ru: "D) В объявлении неверно посчитано среднее арифметическое."
        }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          mix: "B — среднее $(9 \\cdot 200\\,000 + 2\\,200\\,000) / 10 = 400\\,000$, но это ловушка выброса (outlier): 9 из 10 человек получают ровно 200,000, и медиана равна 200,000.",
          en: "B — the mean is $(9 \\cdot 200\\,000 + 2\\,200\\,000) / 10 = 400\\,000$, but this is the outlier trap: 9 people out of 10 earn exactly 200,000, and the median is 200,000.",
          ru: "Вариант B — среднее $(9 \\cdot 200\\,000 + 2\\,200\\,000) / 10 = 400\\,000$, но это ловушка выброса (outlier, «выпадающее значение»): 9 человек из 10 получают ровно 200 000, а медиана равна 200 000."
        },
                distractors: [
          {
            mix: "A, C — путают среднее с медианой и типичной зарплатой.",
            en: "A and C confuse the mean with the median, and with a typical salary.",
            ru: "A и C — путают среднее с медианой и с типичной зарплатой."
          },
          {
            mix: "D — арифметика среднего верна, проблема в выборе метрики.",
            en: "D — the arithmetic of the mean is correct; the problem lies in the choice of metric.",
            ru: "D — арифметика среднего верна, проблема в выборе показателя."
          }
        ]
      }
    },
    {
      id: "w1x-ct-8",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "hard",
      isMock: false,
      question: {
        mix: "A store advertises: 'Prices slashed by 50%, then take an EXTRA 20% off the reduced price!' What is the total percentage discount from the original price?",
        en: "A store advertises: 'Prices slashed by 50%, then take an EXTRA 20% off the reduced price!' What is the total discount from the original price, in per cent?",
        ru: "Магазин объявляет: «Цены снижены на 50%, а сверху ещё 20% от новой цены!» Какова общая скидка от исходной цены в процентах?"
      },
      options: [
        { mix: "A) 70%", en: "A) 70%", ru: "A) 70%" },
        { mix: "B) 65%", en: "B) 65%", ru: "B) 65%" },
        { mix: "C) 60%", en: "C) 60%", ru: "C) 60%" },
        { mix: "D) 55%", en: "D) 55%", ru: "D) 55%" },
        { mix: "E) 30%", en: "E) 30%", ru: "E) 30%" }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          mix: "C — база второго процента уже меньше! После -50% остаётся $0.50$, затем берём $80\\%$ от этого: $0.50 \\times 0.80 = 0.40$ от исходной цены, значит суммарная скидка $1 - 0.40 = 60\\%$.",
          en: "C — the base of the second percentage is already smaller. After a 50% cut, $0.50$ remains; take $80\\%$ of that: $0.50 \\times 0.80 = 0.40$ of the original price, so the total discount is $1 - 0.40 = 60\\%$.",
          ru: "Вариант C — база второго процента уже меньше! После снижения на 50% остаётся $0.50$, затем берём $80\\%$ от этой величины: $0.50 \\times 0.80 = 0.40$ от исходной цены, значит суммарная скидка $1 - 0.40 = 60\\%$."
        },
                distractors: [
          {
            mix: "A — просто сложили $50\\% + 20\\% = 70\\%$ (ловушка базы процента).",
            en: "A — simply adds $50\\% + 20\\% = 70\\%$, the classic wrong-base trap.",
            ru: "A — просто сложили $50\\% + 20\\% = 70\\%$ (ловушка базы процента)."
          },
          {
            mix: "E — 40% это оставшаяся цена, а не скидка (30% вообще неверно).",
            en: "E — 40% is the price that remains, not the discount (30% is simply wrong).",
            ru: "E — 40% это оставшаяся цена, а не скидка (30% неверно вовсе)."
          }
        ]
      }
    },

    // --- CT: Counterexamples & Criteria (+4) ---
    {
      id: "w1x-ct-9",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "easy",
      isMock: false,
      question: {
        mix: "A student claims: 'Every prime number is odd.' Which single number serves as a counterexample that disproves this claim?",
        en: "A student claims: 'Every prime number is odd.' Which single number serves as a counterexample that disproves this claim?",
        ru: "Ученик утверждает: «Каждое простое число нечётное». Какое единственное число служит контрпримером, опровергающим это утверждение?"
      },
      options: [
        { mix: "A) 1", en: "A) 1", ru: "A) 1" },
        { mix: "B) 2", en: "B) 2", ru: "B) 2" },
        { mix: "C) 3", en: "C) 3", ru: "C) 3" },
        { mix: "D) 9", en: "D) 9", ru: "D) 9" },
        { mix: "E) 15", en: "E) 15", ru: "E) 15" }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          mix: "B — число 2 является простым (делится только на 1 и на себя), но при этом чётным. Одного контрпримера достаточно, чтобы разрушить 'Every'.",
          en: "B — 2 is prime (divisible only by 1 and by itself) and yet even. A single counterexample is enough to destroy the word 'every'.",
          ru: "Вариант B — число 2 является простым (делится только на 1 и на себя), но при этом чётным. Одного контрпримера достаточно, чтобы разрушить слово «каждое» ('every')."
        },
                distractors: [
          {
            mix: "A — 1 не является простым числом.",
            en: "A — 1 is not a prime number.",
            ru: "A — 1 не является простым числом."
          },
          {
            mix: "D, E — нечётные составные числа, они не опровергают утверждение про простые.",
            en: "D and E — odd composite numbers; they do not contradict the claim about primes.",
            ru: "D и E — нечётные составные числа, они не опровергают утверждение о простых числах."
          }
        ]
      }
    },
    {
      id: "w1x-ct-10",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "A teacher asserts: 'All students who score above 90% on the final exam studied for at least 20 hours.' Which student would DISPROVE this assertion?",
        en: "A teacher asserts: 'All students who score above 90% on the final exam studied for at least 20 hours.' Which student would DISPROVE this assertion?",
        ru: "Учитель заявляет: «Все ученики, набравшие выше 90% на итоговом экзамене, готовились не менее 20 часов». Чей результат ОПРОВЕРГЛО бы это утверждение?"
      },
      options: [
        {
          mix: "A) Ali, who studied 25 hours and scored 95%.",
          en: "A) Ali, who studied 25 hours and scored 95%.",
          ru: "A) Али, который готовился 25 часов и набрал 95%."
        },
        {
          mix: "B) Dana, who studied 30 hours and scored 82%.",
          en: "B) Dana, who studied 30 hours and scored 82%.",
          ru: "B) Дана, которая готовилась 30 часов и набрала 82%."
        },
        {
          mix: "C) Timur, who studied 12 hours and scored 93%.",
          en: "C) Timur, who studied 12 hours and scored 93%.",
          ru: "C) Тимур, который готовился 12 часов и набрал 93%."
        },
        {
          mix: "D) Sara, who studied 10 hours and scored 70%.",
          en: "D) Sara, who studied 10 hours and scored 70%.",
          ru: "D) Сара, которая готовилась 10 часов и набрала 70%."
        }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          mix: "C — правило 'Если > 90%, то учился >= 20 часов' опровергается тем, кто набрал > 90% (93%), но учился МЕНЬШЕ 20 часов (12 ч).",
          en: "C — the rule 'above 90% implies at least 20 hours' is refuted by anyone who scores above 90% (93%) while studying FEWER than 20 hours (12 hours).",
          ru: "Вариант C — правило «если выше 90%, значит готовился не менее 20 часов» опровергается тем, кто набрал выше 90% (93%), но готовился МЕНЬШЕ 20 часов (12 часов)."
        },
                distractors: [
          {
            mix: "B — училась >= 20 часов, но не набрала > 90%: утверждение не запрещает этого.",
            en: "B — Dana studied 30 hours but scored below 90%; the assertion does not forbid that.",
            ru: "B — Дана готовилась не менее 20 часов, но не набрала выше 90%: утверждение этого не запрещает."
          }
        ]
      }
    },
    {
      id: "w1x-ct-11",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "A school is choosing a laptop supplier using strict priority order: (1) Delivery within 5 days, (2) Warranty at least 3 years, (3) Lowest price per unit.<br>• Supplier A: 3 days, 2-year warranty, 180,000 tenge<br>• Supplier B: 5 days, 3-year warranty, 210,000 tenge<br>• Supplier C: 7 days, 4-year warranty, 175,000 tenge<br>• Supplier D: 4 days, 3-year warranty, 195,000 tenge<br><br>Which supplier must the school choose?",
        en: "A school is choosing a laptop supplier by strict priority order: (1) delivery within 5 days, (2) warranty of at least 3 years, (3) lowest price per unit.<br>• Supplier A: 3 days, 2-year warranty, 180,000 tenge<br>• Supplier B: 5 days, 3-year warranty, 210,000 tenge<br>• Supplier C: 7 days, 4-year warranty, 175,000 tenge<br>• Supplier D: 4 days, 3-year warranty, 195,000 tenge<br><br>Which supplier must the school choose?",
        ru: "Школа выбирает поставщика ноутбуков по строгой последовательности критериев: (1) доставка в срок до 5 дней, (2) гарантия не менее 3 лет, (3) минимальная цена за единицу.<br>• Поставщик A: 3 дня, гарантия 2 года, 180 000 тенге<br>• Поставщик B: 5 дней, гарантия 3 года, 210 000 тенге<br>• Поставщик C: 7 дней, гарантия 4 года, 175 000 тенге<br>• Поставщик D: 4 дня, гарантия 3 года, 195 000 тенге<br><br>Какого поставщика обязана выбрать школа?"
      },
      options: [
        { mix: "A) Supplier A", en: "A) Supplier A", ru: "A) Поставщик A" },
        { mix: "B) Supplier B", en: "B) Supplier B", ru: "B) Поставщик B" },
        { mix: "C) Supplier C", en: "C) Supplier C", ru: "C) Поставщик C" },
        { mix: "D) Supplier D", en: "D) Supplier D", ru: "D) Поставщик D" }
      ],
      correctIndex: 3,
      explanation: {
        correct: {
          mix: "D — фильтр по приоритетам: (1) до 5 дней — отсеивается C (7 дней). (2) гарантия >= 3 лет — отсеивается A (2 года). Из оставшихся B (210k) и D (195k) по критерию (3) минимальной цены побеждает D.",
          en: "D — apply the filters in order: (1) up to 5 days removes C (7 days); (2) warranty of 3 years or more removes A (2 years); between the survivors B (210,000) and D (195,000), criterion (3) — the lowest price — selects D.",
          ru: "Вариант D — фильтры применяются по порядку: (1) до 5 дней — отсеивается C (7 дней). (2) гарантия не менее 3 лет — отсеивается A (2 года). Из оставшихся B (210 тыс.) и D (195 тыс.) по критерию (3) минимальной цены побеждает D."
        },
                distractors: [
          {
            mix: "A — нарушает критерий 2.",
            en: "A fails criterion 2.",
            ru: "A — нарушает критерий 2."
          },
          {
            mix: "C — нарушает критерий 1.",
            en: "C fails criterion 1.",
            ru: "C — нарушает критерий 1."
          }
        ]
      }
    },
    {
      id: "w1x-ct-12",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "A manager says: 'If an employee arrives on time every day, they always receive the quarterly bonus.' Which observation proves the manager is wrong?",
        en: "A manager says: 'If an employee arrives on time every day, they always receive the quarterly bonus.' Which observation proves the manager is wrong?",
        ru: "Менеджер говорит: «Если сотрудник приходит вовремя каждый день, он всегда получает квартальную премию». Какое наблюдение доказывает, что менеджер ошибается?"
      },
      options: [
        {
          mix: "A) Ruslan arrived late twice and did not receive the bonus.",
          en: "A) Ruslan arrived late twice and did not receive the bonus.",
          ru: "A) Руслан дважды опоздал и не получил премию."
        },
        {
          mix: "B) Madina arrived late once and still received the bonus.",
          en: "B) Madina arrived late once and still received the bonus.",
          ru: "B) Мадина один раз опоздала, но премию всё равно получила."
        },
        {
          mix: "C) Arman arrived on time every day and did not receive the bonus.",
          en: "C) Arman arrived on time every day and did not receive the bonus.",
          ru: "C) Арман приходил вовремя каждый день и не получил премию."
        },
        {
          mix: "D) Bella arrived on time every day and received the bonus.",
          en: "D) Bella arrived on time every day and received the bonus.",
          ru: "D) Белла приходила вовремя каждый день и получила премию."
        }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          mix: "C — условие 'If A then B' нарушается, только когда A выполнено (приходил вовремя каждый день), а B — нет (бонус не получил).",
          en: "C — the conditional 'if A then B' is broken only when A holds (arrived on time every day) while B does not (no bonus).",
          ru: "Вариант C — условие «если A, то B» ('if A then B') нарушается только тогда, когда A выполнено (приходил вовремя каждый день), а B — нет (премию не получил)."
        },
                distractors: [
          {
            mix: "B — менеджер не утверждал, что ТОЛЬКО пунктуальные получают бонус.",
            en: "B — the manager never claimed that ONLY punctual staff get the bonus.",
            ru: "B — менеджер не утверждал, что премию получают ТОЛЬКО пунктуальные сотрудники."
          }
        ]
      }
    },

    // --- Math: Mental Algebra (+4) ---
    {
      id: "w1x-m-1",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "easy",
      isMock: false,
      question: {
        mix: "Evaluate without a calculator: $\\frac{47^2 - 23^2}{70}$.",
        en: "Evaluate without a calculator: $\\frac{47^2 - 23^2}{70}$.",
        ru: "Вычислите без калькулятора: $\\frac{47^2 - 23^2}{70}$."
      },
      options: [
        { mix: "A) 12", en: "A) 12", ru: "A) 12" },
        { mix: "B) 24", en: "B) 24", ru: "B) 24" },
        { mix: "C) 35", en: "C) 35", ru: "C) 35" },
        { mix: "D) 48", en: "D) 48", ru: "D) 48" },
        { mix: "E) 70", en: "E) 70", ru: "E) 70" }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          mix: "B — разность квадратов: $\\frac{(47 - 23)(47 + 23)}{70} = \\frac{24 \\times 70}{70} = 24$.",
          en: "B — difference of two squares: $\\frac{(47 - 23)(47 + 23)}{70} = \\frac{24 \\times 70}{70} = 24$.",
          ru: "Вариант B — формула разности квадратов: $\\frac{(47 - 23)(47 + 23)}{70} = \\frac{24 \\times 70}{70} = 24$."
        },
                distractors: [
          {
            mix: "A, D — вычитание верное ($47 - 23 = 24$); ошибка в следующем шаге: A — результат $24$ поделили на 2, D — умножили на 2.",
            en: "A and D — the subtraction is right ($47 - 23 = 24$); the slip comes afterwards: A halves the $24$, D doubles it.",
            ru: "A и D — само вычитание верное ($47 - 23 = 24$); ошибка в следующем шаге: A — результат $24$ поделили на 2, D — умножили на 2."
          }
        ]
      }
    },
    {
      id: "w1x-m-2",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "If $x + y = 7$ and $x^2 - y^2 = 21$, find the value of $y$.",
        en: "If $x + y = 7$ and $x^2 - y^2 = 21$, find the value of $y$.",
        ru: "Если $x + y = 7$ и $x^2 - y^2 = 21$, найдите значение $y$."
      },
      options: [
        { mix: "A) 2", en: "A) 2", ru: "A) 2" },
        { mix: "B) 3", en: "B) 3", ru: "B) 3" },
        { mix: "C) 4", en: "C) 4", ru: "C) 4" },
        { mix: "D) 5", en: "D) 5", ru: "D) 5" },
        { mix: "E) 1.5", en: "E) 1.5", ru: "E) 1.5" }
      ],
      correctIndex: 0,
      explanation: {
        correct: {
          mix: "A — $(x - y)(x + y) = 21 \\implies 7(x - y) = 21 \\implies x - y = 3$. Из системы $x + y = 7$ и $x - y = 3$ вычитаем: $2y = 4 \\implies y = 2$.",
          en: "A — $(x - y)(x + y) = 21 \\implies 7(x - y) = 21 \\implies x - y = 3$. Subtracting the equations $x + y = 7$ and $x - y = 3$ gives $2y = 4 \\implies y = 2$.",
          ru: "Вариант A — $(x - y)(x + y) = 21 \\implies 7(x - y) = 21 \\implies x - y = 3$. Из системы $x + y = 7$ и $x - y = 3$ вычитаем: $2y = 4 \\implies y = 2$."
        },
                distractors: [
          {
            mix: "B — это значение $x - y$, а не $y$.",
            en: "B — that is the value of $x - y$, not of $y$.",
            ru: "B — это значение $x - y$, а не $y$."
          },
          {
            mix: "D — это значение $x$, а вопрос спрашивает $y$!",
            en: "D — that is the value of $x$, while the question asks for $y$!",
            ru: "D — это значение $x$, а вопрос спрашивает $y$!"
          }
        ]
      }
    },
    {
      id: "w1x-m-3",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "Solve for $x$: $1 + \\frac{1}{1 + \\frac{1}{x}} = \\frac{7}{4}$.",
        en: "Solve for $x$: $1 + \\frac{1}{1 + \\frac{1}{x}} = \\frac{7}{4}$.",
        ru: "Решите уравнение относительно $x$: $1 + \\frac{1}{1 + \\frac{1}{x}} = \\frac{7}{4}$."
      },
      options: [
        { mix: "A) 1", en: "A) 1", ru: "A) 1" },
        { mix: "B) 2", en: "B) 2", ru: "B) 2" },
        { mix: "C) 3", en: "C) 3", ru: "C) 3" },
        { mix: "D) 4", en: "D) 4", ru: "D) 4" },
        { mix: "E) 1/3", en: "E) 1/3", ru: "E) 1/3" }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          mix: "C — раскручиваем снаружи внутрь: $\\frac{1}{1 + \\frac{1}{x}} = \\frac{7}{4} - 1 = \\frac{3}{4} \\implies 1 + \\frac{1}{x} = \\frac{4}{3} \\implies \\frac{1}{x} = \\frac{1}{3} \\implies x = 3$.",
          en: "C — peel the fraction from the outside inwards: $\\frac{1}{1 + \\frac{1}{x}} = \\frac{7}{4} - 1 = \\frac{3}{4} \\implies 1 + \\frac{1}{x} = \\frac{4}{3} \\implies \\frac{1}{x} = \\frac{1}{3} \\implies x = 3$.",
          ru: "Вариант C — раскручиваем снаружи внутрь: $\\frac{1}{1 + \\frac{1}{x}} = \\frac{7}{4} - 1 = \\frac{3}{4} \\implies 1 + \\frac{1}{x} = \\frac{4}{3} \\implies \\frac{1}{x} = \\frac{1}{3} \\implies x = 3$."
        },
                distractors: [
          {
            mix: "E — забыли перевернуть $1/x$.",
            en: "E — the reciprocal of $1/x$ was never taken.",
            ru: "E — забыли перевернуть дробь $1/x$."
          }
        ]
      }
    },
    {
      id: "w1x-m-4",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "Simplify: $\\frac{17^4 - 13^4}{17^2 + 13^2}$.",
        en: "Simplify: $\\frac{17^4 - 13^4}{17^2 + 13^2}$.",
        ru: "Упростите выражение: $\\frac{17^4 - 13^4}{17^2 + 13^2}$."
      },
      options: [
        { mix: "A) 4", en: "A) 4", ru: "A) 4" },
        { mix: "B) 30", en: "B) 30", ru: "B) 30" },
        { mix: "C) 120", en: "C) 120", ru: "C) 120" },
        { mix: "D) 240", en: "D) 240", ru: "D) 240" },
        { mix: "E) 458", en: "E) 458", ru: "E) 458" }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          mix: "C — $17^4 - 13^4 = (17^2 - 13^2)(17^2 + 13^2)$. После сокращения знаменателя остаётся $17^2 - 13^2 = (17 - 13)(17 + 13) = 4 \\times 30 = 120$.",
          en: "C — $17^4 - 13^4 = (17^2 - 13^2)(17^2 + 13^2)$. Cancelling the denominator leaves $17^2 - 13^2 = (17 - 13)(17 + 13) = 4 \\times 30 = 120$.",
          ru: "Вариант C — $17^4 - 13^4 = (17^2 - 13^2)(17^2 + 13^2)$. После сокращения знаменателя остаётся $17^2 - 13^2 = (17 - 13)(17 + 13) = 4 \\times 30 = 120$."
        },
                distractors: [
          {
            mix: "A — посчитали только $17 - 13 = 4$.",
            en: "A — only $17 - 13 = 4$ was computed.",
            ru: "A — посчитали только $17 - 13 = 4$."
          },
          {
            mix: "E — это $17^2 + 13^2$.",
            en: "E — that is $17^2 + 13^2$.",
            ru: "E — это значение $17^2 + 13^2$."
          }
        ]
      }
    },

    // --- Math: Quick Math Wins (+4) ---
    {
      id: "w1x-m-5",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "easy",
      isMock: false,
      question: {
        mix: "A jacket's price was increased by 25% and then decreased by 20%. Compared to the original price, the final price is:",
        en: "A jacket's price is increased by 25% and then decreased by 20%. Compared with the original price, the final price is:",
        ru: "Цену куртки подняли на 25%, а затем снизили на 20%. По сравнению с исходной ценой итоговая цена:"
      },
      options: [
        {
          mix: "A) 5% higher",
          en: "A) 5% higher",
          ru: "A) на 5% выше"
        },
        {
          mix: "B) 5% lower",
          en: "B) 5% lower",
          ru: "B) на 5% ниже"
        },
        {
          mix: "C) The exact same (0% change)",
          en: "C) Exactly the same (0% change)",
          ru: "C) Ровно та же (изменение 0%)"
        },
        {
          mix: "D) 2% higher",
          en: "D) 2% higher",
          ru: "D) на 2% выше"
        },
        {
          mix: "E) 4% lower",
          en: "E) 4% lower",
          ru: "E) на 4% ниже"
        }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          mix: "C — $1.25 \\times 0.80 = 1.00$. Цена вернулась ровно к исходной (изменение 0%).",
          en: "C — $1.25 \\times 0.80 = 1.00$: the price returns to exactly the original one (a 0% change).",
          ru: "Вариант C — $1.25 \\times 0.80 = 1.00$: цена вернулась ровно к исходной (изменение 0%)."
        },
                distractors: [
          {
            mix: "A — наивно вычли $25\\% - 20\\% = +5\\%$.",
            en: "A — naively subtracts $25\\% - 20\\% = +5\\%$.",
            ru: "A — наивно вычли $25\\% - 20\\% = +5\\%$."
          }
        ]
      }
    },
    {
      id: "w1x-m-6",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "Given $f(x) = 3x^2 - 2x + 1$, find $f(a + 1) - f(a)$.",
        en: "Given $f(x) = 3x^2 - 2x + 1$, find $f(a + 1) - f(a)$.",
        ru: "Дана функция $f(x) = 3x^2 - 2x + 1$. Найдите $f(a + 1) - f(a)$."
      },
      options: [
        {
          mix: "A) $6a + 1$",
          en: "A) $6a + 1$",
          ru: "A) $6a + 1$"
        },
        {
          mix: "B) $6a - 1$",
          en: "B) $6a - 1$",
          ru: "B) $6a - 1$"
        },
        {
          mix: "C) $3a + 1$",
          en: "C) $3a + 1$",
          ru: "C) $3a + 1$"
        },
        {
          mix: "D) $6a + 3$",
          en: "D) $6a + 3$",
          ru: "D) $6a + 3$"
        },
        {
          mix: "E) $1$",
          en: "E) $1$",
          ru: "E) $1$"
        }
      ],
      correctIndex: 0,
      explanation: {
        correct: {
          mix: "A — $f(a+1) = 3(a^2+2a+1) - 2(a+1) + 1 = 3a^2 + 4a + 2$. Вычитаем $f(a) = 3a^2 - 2a + 1$: остаётся $6a + 1$.",
          en: "A — $f(a+1) = 3(a^2+2a+1) - 2(a+1) + 1 = 3a^2 + 4a + 2$. Subtracting $f(a) = 3a^2 - 2a + 1$ leaves $6a + 1$.",
          ru: "Вариант A — $f(a+1) = 3(a^2+2a+1) - 2(a+1) + 1 = 3a^2 + 4a + 2$. Вычитаем $f(a) = 3a^2 - 2a + 1$: остаётся $6a + 1$."
        },
                distractors: [
          {
            mix: "B, D — ошибки со знаками при раскрытии $-2(a+1)$ или вычитании $+1$.",
            en: "B and D — sign errors when expanding $-2(a+1)$ or when subtracting the $+1$.",
            ru: "B и D — ошибки со знаками при раскрытии скобки $-2(a+1)$ или при вычитании $+1$."
          }
        ]
      }
    },
    {
      id: "w1x-m-7",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "If $g(x) = \\frac{2x + 5}{x - 1}$ for $x \\neq 1$, find $g^{-1}(4)$.",
        en: "If $g(x) = \\frac{2x + 5}{x - 1}$ for $x \\neq 1$, find $g^{-1}(4)$.",
        ru: "Если $g(x) = \\frac{2x + 5}{x - 1}$ при $x \\neq 1$, найдите $g^{-1}(4)$."
      },
      options: [
        { mix: "A) 13/3", en: "A) 13/3", ru: "A) 13/3" },
        { mix: "B) 9/2", en: "B) 9/2", ru: "B) 9/2" },
        { mix: "C) 3", en: "C) 3", ru: "C) 3" },
        { mix: "D) 9", en: "D) 9", ru: "D) 9" },
        { mix: "E) 7/2", en: "E) 7/2", ru: "E) 7/2" }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          mix: "B — решаем $\\frac{2x + 5}{x - 1} = 4 \\implies 2x + 5 = 4x - 4 \\implies 2x = 9 \\implies x = 9/2$.",
          en: "B — solve $\\frac{2x + 5}{x - 1} = 4 \\implies 2x + 5 = 4x - 4 \\implies 2x = 9 \\implies x = 9/2$.",
          ru: "Вариант B — решаем $\\frac{2x + 5}{x - 1} = 4 \\implies 2x + 5 = 4x - 4 \\implies 2x = 9 \\implies x = 9/2$."
        },
                distractors: [
          {
            mix: "A — подставили $x = 4$ в $g(4)$ вместо поиска обратной функции.",
            en: "A — $g(4)$ was substituted for instead of finding the inverse function.",
            ru: "A — подставили $x = 4$ в $g(4)$ вместо поиска обратной функции."
          }
        ]
      }
    },
    {
      id: "w1x-m-8",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: false,
      question: {
        mix: "Vectors $\\vec{p} = (2, -3, m)$ and $\\vec{q} = (5, 2, -1)$ are perpendicular. Find the value of $m$.",
        en: "The vectors $\\vec{p} = (2, -3, m)$ and $\\vec{q} = (5, 2, -1)$ are perpendicular. Find the value of $m$.",
        ru: "Векторы $\\vec{p} = (2, -3, m)$ и $\\vec{q} = (5, 2, -1)$ перпендикулярны. Найдите значение $m$."
      },
      options: [
        { mix: "A) -4", en: "A) -4", ru: "A) -4" },
        { mix: "B) 4", en: "B) 4", ru: "B) 4" },
        { mix: "C) 16", en: "C) 16", ru: "C) 16" },
        { mix: "D) -16", en: "D) -16", ru: "D) -16" },
        { mix: "E) 2", en: "E) 2", ru: "E) 2" }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          mix: "B — скалярное произведение равно 0: $2 \\cdot 5 + (-3) \\cdot 2 + m \\cdot (-1) = 0 \\implies 10 - 6 - m = 0 \\implies m = 4$.",
          en: "B — the scalar product equals 0: $2 \\cdot 5 + (-3) \\cdot 2 + m \\cdot (-1) = 0 \\implies 10 - 6 - m = 0 \\implies m = 4$.",
          ru: "Вариант B — скалярное произведение равно 0: $2 \\cdot 5 + (-3) \\cdot 2 + m \\cdot (-1) = 0 \\implies 10 - 6 - m = 0 \\implies m = 4$."
        },
                distractors: [
          {
            mix: "A — перепутали знак при переносе $-m$.",
            en: "A — a sign slip when moving $-m$ across.",
            ru: "A — перепутали знак при переносе $-m$."
          },
          {
            mix: "C — сложили $10 + 6$ вместо вычитания.",
            en: "C — $10 + 6$ was added instead of subtracted.",
            ru: "C — сложили $10 + 6$ вместо вычитания."
          }
        ]
      }
    }
  );
})();