/* ============================================================
   data/week5_ct_boost.js — Боевой буст по Critical Thinking (28 вопросов)

   Локализация: каждое локализуемое поле — объект { ru, mix, en }.
     ru  — всё по-русски (английские маркеры с переводом в скобках);
     mix — вопрос и варианты ответов на английском (оригинал условия,
           как на реальном тесте), разборы по-русски с английскими терминами;
     en  — всё по-английски, без кириллицы.
   Читается через CDPi18n.L() / Lq().
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= QUESTIONS (28 CT BOOST) =================
  D.questions.push(
    // --- Tone & Neutrality (3) ---
    {
      id: "w5ct-q-1",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "easy",
      isMock: true,
      question: {
        ru: "В отчёте городского совета сказано: «После введения ограничения 30 км/ч в трёх школьных зонах зафиксированные незначительные столкновения снизились с 18 до 11 за двенадцать месяцев, а среднее время в пути автобусов выросло на 45 секунд». Какой заголовок самый нейтральный и точный пересказ этого вывода?",
        mix: "A city council report states: 'After introducing a 30 km/h speed limit in three school zones, recorded minor collisions fell from 18 to 11 over twelve months, while average bus travel times rose by 45 seconds.'\nWhich headline is the MOST neutral and accurate summary of this finding?",
        en: "A city council report states: 'After introducing a 30 km/h speed limit in three school zones, recorded minor collisions fell from 18 to 11 over twelve months, while average bus travel times rose by 45 seconds.'\nWhich headline is the MOST neutral and accurate summary of this finding?"
      },
      options: {
        ru: [
          "A) Безрассудные водители наконец-то вынуждены тормозить героическими ограничениями совета",
          "B) Ограничения скорости в школьных зонах связаны с меньшим числом незначительных столкновений и немного более долгим временем в пути автобусов",
          "C) Катастрофические задержки в движении из-за бессмысленных новых ограничений 30 км/ч",
          "D) Ограничения скорости полностью устраняют все аварии вокруг школ"
        ],
        mix: [
          "A) Reckless drivers finally forced to slow down by heroic council speed limits",
          "B) Lower school-zone speed limits linked to fewer minor collisions and slightly longer bus times",
          "C) Catastrophic traffic delays caused by pointless new 30 km/h speed limits",
          "D) Speed limits completely eliminate all road accidents around local schools"
        ],
        en: [
          "A) Reckless drivers finally forced to slow down by heroic council speed limits",
          "B) Lower school-zone speed limits linked to fewer minor collisions and slightly longer bus times",
          "C) Catastrophic traffic delays caused by pointless new 30 km/h speed limits",
          "D) Speed limits completely eliminate all road accidents around local schools"
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — нейтральный, точный пересказ обоих фактов (stated facts) без эмоциональных прилагательных и преувеличений: связь (linked to), а не причинность.",
          mix: "B — neutral summary: названы оба факта ('minor collisions', 'bus times') без evaluative adjectives; связь подана как 'linked to', а не как причина.",
          en: "B — it is a neutral, accurate summary: both findings are stated ('minor collisions', 'bus times') with no evaluative adjectives, and the link is reported as 'linked to' rather than as proof of cause."
        },
        distractors: {
          ru: [
            "A, C — эмоционально окрашенные оценочные слова (emotive language): 'reckless', 'heroic', 'catastrophic', 'pointless'.",
            "D — преувеличение (overstatement) 'completely eliminate all': столкновения снизились с 18 до 11, а не до нуля."
          ],
          mix: [
            "A, C — эмоционально окрашенные слова (emotive language): 'reckless', 'heroic', 'catastrophic', 'pointless'.",
            "D — overstatement 'completely eliminate all': столкновения упали с 18 до 11, а не до нуля."
          ],
          en: [
            "A and C — emotive language: 'reckless', 'heroic', 'catastrophic', 'pointless'.",
            "D — an overstatement: 'completely eliminate all', although the collisions fell from 18 to 11, not to zero."
          ]
        }
      }
    },
    {
      id: "w5ct-q-2",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Опрос университета показал: 54% студентов первого года предпочитают печатные учебники, 31% — цифровые электронные книги, 15% без разницы. Какое утверждение передаёт эти результаты без смещения и искажения?",
        mix: "A university survey found that 54% of first-year students prefer printed textbooks, 31% prefer digital e-books, and 15% have no preference.\nWhich statement reports these results WITHOUT bias or distortion?",
        en: "A university survey found that 54% of first-year students prefer printed textbooks, 31% prefer digital e-books, and 15% have no preference.\nWhich statement reports these results WITHOUT bias or distortion?"
      },
      options: {
        ru: [
          "A) Студенты подавляющим большинством отвергают современные цифровые электронные книги в пользу бумаги.",
          "B) Чуть больше половины опрошенных студентов первого года сообщили, что предпочитают печатные учебники.",
          "C) Практически никто в университете больше не пользуется цифровыми учебниками.",
          "D) Печатные учебники, очевидно, лучше подходят для учёбы."
        ],
        mix: [
          "A) Students overwhelmingly reject modern digital e-books in favour of paper.",
          "B) Just over half of surveyed first-year students reported preferring printed textbooks.",
          "C) Almost nobody in the university uses digital textbooks anymore.",
          "D) Printed textbooks are clearly superior for academic learning."
        ],
        en: [
          "A) Students overwhelmingly reject modern digital e-books in favour of paper.",
          "B) Just over half of surveyed first-year students reported preferring printed textbooks.",
          "C) Almost nobody in the university uses digital textbooks anymore.",
          "D) Printed textbooks are clearly superior for academic learning."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — 54% действительно «чуть больше половины» ('just over half'), формулировка сухая и точная, без оценочных слов.",
          mix: "B — 54% = 'just over half', то есть чуть больше половины; wording точный и dry, без оценки.",
          en: "B — 54% really is 'just over half', so the wording is dry and exact, with no judgement attached."
        },
        distractors: {
          ru: [
            "A, C — искажение цифр (distortion): 'overwhelmingly reject', 'almost nobody', хотя 31% выбирают электронные книги.",
            "D — оценочное суждение (opinion) 'superior', которого нет в данных."
          ],
          mix: [
            "A, C — distortion: 'overwhelmingly reject', 'almost nobody', хотя 31% выбирают e-books.",
            "D — оценочное суждение 'superior', которого в данных нет."
          ],
          en: [
            "A and C — distortion of the figures: 'overwhelmingly reject', 'almost nobody', although 31% choose e-books.",
            "D — an opinion, 'superior', which the data do not support."
          ]
        }
      }
    },
    {
      id: "w5ct-q-3",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В объявлении музея сказано: «Посещать галерею можно с фотоаппаратом без вспышки, хотя штативы не разрешены по соображениям безопасности». Какое резюме точно передаёт эту политику?",
        mix: "A museum notice says: 'Visitors may take photographs without flash in the main gallery, though tripods are not permitted for safety reasons.'\nWhich summary accurately reflects this policy?",
        en: "A museum notice says: 'Visitors may take photographs without flash in the main gallery, though tripods are not permitted for safety reasons.'\nWhich summary accurately reflects this policy?"
      },
      options: {
        ru: [
          "A) Съёмка со вспышкой строго запрещена везде в городе.",
          "B) Съёмка в главном зале разрешена при условии, что не используются ни вспышка, ни штатив.",
          "C) Музей запрещает все фотоаппараты, потому что штативы закрывают аварийные выходы.",
          "D) Посетителям предлагают использовать штативы при съёмке без вспышки (encouraged — поощряют)."
        ],
        mix: [
          "A) Flash photography is strictly banned everywhere in the city.",
          "B) Photography is allowed in the main gallery provided no flash or tripod is used.",
          "C) The museum forbids all cameras because tripods block emergency exits.",
          "D) Visitors are encouraged to use tripods when taking photos without flash."
        ],
        en: [
          "A) Flash photography is strictly banned everywhere in the city.",
          "B) Photography is allowed in the main gallery provided no flash or tripod is used.",
          "C) The museum forbids all cameras because tripods block emergency exits.",
          "D) Visitors are encouraged to use tripods when taking photos without flash."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — точно передаёт оба условия: съёмка в главном зале разрешена при отсутствии вспышки и штатива.",
          mix: "B — точно передаёт оба условия: съёмка в main gallery разрешена без flash и без tripod.",
          en: "B — it states both conditions exactly: photography is allowed in the main gallery provided no flash and no tripod is used."
        },
        distractors: {
          ru: [
            "A — незаконное расширение масштаба (over-generalisation): 'everywhere in the city'.",
            "C, D — прямо противоречат тексту объявления."
          ],
          mix: [
            "A — незаконное расширение масштаба (over-generalisation): 'everywhere in the city'.",
            "C, D — прямо противоречат тексту объявления."
          ],
          en: [
            "A — an unjustified widening of scope: 'everywhere in the city'.",
            "C and D — they contradict the notice outright."
          ]
        }
      }
    },

    // --- Data & Number Traps (3) ---
    {
      id: "w5ct-q-4",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В 2024 году компания X сообщила о 40 травмах на производстве, а компания Y — о 120. Блогер написал: «Компания Y в три раза опаснее для работы, чем компания X». Какой информации не хватает, чтобы сравнить безопасность?",
        mix: "In 2024, Company X reported 40 workplace injuries, while Company Y reported 120. A blogger wrote: 'Company Y is three times more dangerous to work for than Company X.'\nWhat crucial piece of information is missing before comparing safety?",
        en: "In 2024, Company X reported 40 workplace injuries, while Company Y reported 120. A blogger wrote: 'Company Y is three times more dangerous to work for than Company X.'\nWhat crucial piece of information is missing before comparing safety?"
      },
      options: {
        ru: [
          "A) Средний возраст менеджеров в обеих компаниях",
          "B) Общее число сотрудников (или отработанных часов) в каждой компании",
          "C) Работают ли обе компании в одном городе",
          "D) Цвет защитных касок, которые носят сотрудники"
        ],
        mix: [
          "A) The average age of managers in both companies",
          "B) The total number of employees (or hours worked) at each company",
          "C) Whether both companies operate in the same city",
          "D) The colour of the safety helmets used by workers"
        ],
        en: [
          "A) The average age of managers in both companies",
          "B) The total number of employees (or hours worked) at each company",
          "C) Whether both companies operate in the same city",
          "D) The colour of the safety helmets used by workers"
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — абсолютные числа без знаменателя (per capita, «на 1000 сотрудников») бессмысленны: если в компании Y работает в шесть раз больше людей, она на самом деле вдвое безопаснее.",
          mix: "B — absolute numbers без denominator (per capita, на 1000 сотрудников) ничего не значат: если в Company Y в 6 раз больше people, она вдвое safer.",
          en: "B — absolute figures without a denominator (per capita, injuries per thousand employees) prove nothing: if Company Y employs six times as many people, it is in fact twice as safe."
        },
        distractors: {
          ru: ["A, C, D — не объясняют, как нормировать число травм (40 против 120)."],
          mix: ["A, C, D — не дают basis для сравнения 40 против 120 травм."],
          en: ["A, C and D — none of them provides a basis for comparing 40 injuries with 120."]
        }
      }
    },
    {
      id: "w5ct-q-5",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Цена проезда в автобусе в городе выросла в январе со 100 до 150 тенге, а в июне упала на 20%. Какое утверждение о цене ВЕРНО?",
        mix: "A town's bus fare increased from 100 tenge to 150 tenge in January, and then fell by 20% in June.\nWhich statement about the fare is TRUE?",
        en: "A town's bus fare increased from 100 tenge to 150 tenge in January, and then fell by 20% in June.\nWhich statement about the fare is TRUE?"
      },
      options: {
        ru: [
          "A) Цена в июне — 130 тенге, что на 30% выше исходной цены.",
          "B) Цена в июне — 120 тенге, что на 20% выше исходной цены.",
          "C) После роста на 50% и падения на 20% чистое изменение — рост на 30%.",
          "D) Цена вернулась к 100 тенге, потому что падение компенсировало рост."
        ],
        mix: [
          "A) The fare in June is 130 tenge, which is 30% above the original price.",
          "B) The fare in June is 120 tenge, which is 20% above the original price.",
          "C) After a 50% rise and a 20% drop, the net change is a 30% increase.",
          "D) The fare returned to 100 tenge because the drop offset the rise."
        ],
        en: [
          "A) The fare in June is 130 tenge, which is 30% above the original price.",
          "B) The fare in June is 120 tenge, which is 20% above the original price.",
          "C) After a 50% rise and a 20% drop, the net change is a 30% increase.",
          "D) The fare returned to 100 tenge because the drop offset the rise."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — 20% считаются от новой базы 150 тг: $0.2 \\times 150 = 30$ тг. Итоговая цена $150 - 30 = 120$ тг, что на 20% выше исходных 100 тг.",
          mix: "B — 20% берутся от новой базы 150 тг: $0.2 \\times 150 = 30$; итог $150 - 30 = 120$ тг, то есть на 20% выше исходных 100 тг.",
          en: "B — 20% is taken from the new base of 150 tenge, so $0.2 \\times 150 = 30$; the fare becomes $150 - 30 = 120$ tenge, which is 20% above the original 100."
        },
        distractors: {
          ru: [
            "A, C — ошибка сложения процентов с разных баз: $+50\\% - 20\\% \\neq +30\\%$.",
            "D — арифметически неверно."
          ],
          mix: [
            "A, C — проценты сложены с разных bases: $+50\\% - 20\\% \\neq +30\\%$.",
            "D — арифметически неверно."
          ],
          en: [
            "A and C — percentages are combined from different bases: $+50\\% - 20\\% \\neq +30\\%$.",
            "D — arithmetically wrong."
          ]
        }
      }
    },
    {
      id: "w5ct-q-6",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Девять сотрудников маленького стартапа получают по 200 000 тенге в месяц, а основатель — 2 200 000 тенге в месяц. В вакансии сказано: «Средняя зарплата у нас 400 000 тенге!» Почему эта цифра может ввести соискателей в заблуждение?",
        mix: "Nine employees in a small startup earn 200,000 tenge per month each, and the founder earns 2,200,000 tenge per month. A job advert claims: 'Our average monthly pay is 400,000 tenge!'\nWhy can this figure mislead job applicants?",
        en: "Nine employees in a small startup earn 200,000 tenge per month each, and the founder earns 2,200,000 tenge per month. A job advert claims: 'Our average monthly pay is 400,000 tenge!'\nWhy can this figure mislead job applicants?"
      },
      options: {
        ru: [
          "A) Среднее задирает один экстремальный выброс (outlier), тогда как типичная (медианная) зарплата — 200 000 тенге.",
          "B) Компания забыла разделить общий фонд оплаты труда на 10 сотрудников.",
          "C) Зарплату основателя вообще не надо учитывать как деньги.",
          "D) Медианная зарплата всегда выше средней."
        ],
        mix: [
          "A) The mean is pulled up by one extreme outlier, whereas the typical (median) salary is 200,000 tenge.",
          "B) The company forgot to divide the total payroll by 10 employees.",
          "C) The founder's salary should never be counted as money.",
          "D) Median salaries are always higher than mean salaries."
        ],
        en: [
          "A) The mean is pulled up by one extreme outlier, whereas the typical (median) salary is 200,000 tenge.",
          "B) The company forgot to divide the total payroll by 10 employees.",
          "C) The founder's salary should never be counted as money.",
          "D) Median salaries are always higher than mean salaries."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — среднее арифметическое (mean) действительно $(9 \\cdot 200\\text{k} + 2200\\text{k})/10 = 400\\text{k}$, но 90% сотрудников получают ровно 200 000 тг (медиана = 200 000 тг).",
          mix: "A — mean = $(9 \\cdot 200\\text{k} + 2200\\text{k})/10 = 400\\text{k}$, но у 90% сотрудников зарплата ровно 200 000 тг, то есть median = 200 000 тг.",
          en: "A — the mean really is $(9 \\cdot 200\\text{k} + 2200\\text{k})/10 = 400\\text{k}$, yet nine in ten staff earn exactly 200,000 tenge, so the median is 200,000 tenge."
        },
        distractors: {
          ru: [
            "B — деление выполнено верно: $4{,}000{,}000 / 10 = 400{,}000$.",
            "C, D — ложные утверждения (false statements)."
          ],
          mix: [
            "B — деление верное: $4{,}000{,}000 / 10 = 400{,}000$.",
            "C, D — ложные утверждения (false statements)."
          ],
          en: [
            "B — the division is done correctly: $4{,}000{,}000 / 10 = 400{,}000$.",
            "C and D — simply false statements."
          ]
        }
      }
    },

    // --- Counterexamples & Criteria (2) ---
    {
      id: "w5ct-q-7",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "easy",
      isMock: true,
      question: {
        ru: "Утверждение: «Каждое простое число больше 2 оканчивается на 1, 3, 7 или 9». Какое число является контрпримером (counterexample), опровергающим это утверждение?",
        mix: "Claim: 'Every prime number greater than 2 ends in 1, 3, 7, or 9.'\nWhich number is a counterexample that disproves this claim?",
        en: "Claim: 'Every prime number greater than 2 ends in 1, 3, 7, or 9.'\nWhich number is a counterexample that disproves this claim?"
      },
      options: {
        ru: ["A) 2", "B) 5", "C) 9", "D) 11", "E) 15"],
        mix: ["A) 2", "B) 5", "C) 9", "D) 11", "E) 15"],
        en: ["A) 2", "B) 5", "C) 9", "D) 11", "E) 15"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — число 5 простое и больше 2, но оканчивается на 5, а не на 1, 3, 7 или 9. Это и есть контрпример (counterexample).",
          mix: "B — 5 — prime и больше 2, но оканчивается на 5, а не на 1/3/7/9: это counterexample.",
          en: "B — 5 is prime and greater than 2, yet it ends in 5 rather than in 1, 3, 7 or 9, so it is a counterexample."
        },
        distractors: {
          ru: [
            "A — 2 не больше 2, поэтому не подходит под условие 'greater than 2'.",
            "C, E — 9 и 15 составные числа, не простые.",
            "D — 11 оканчивается на 1, то есть подтверждает утверждение, а не опровергает."
          ],
          mix: [
            "A — 2 не больше 2: не проходит условие 'greater than 2'.",
            "C, E — 9 и 15 — composite, не prime.",
            "D — 11 оканчивается на 1 и подтверждает claim, а не опровергает."
          ],
          en: [
            "A — 2 is not greater than 2, so it fails the condition.",
            "C and E — 9 and 15 are composite, not prime.",
            "D — 11 ends in 1, so it confirms the claim instead of disproving it."
          ]
        }
      }
    },
    {
      id: "w5ct-q-8",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Комитет стипендий ранжирует кандидатов по двум правилам в строгом приоритете:\n1. Сначала выбирает кандидата с более высоким баллом теста.\n2. Только при равенстве баллов — кандидата с большим числом волонтёрских часов.\n\n• Amir: балл 88, 120 часов\n• Bella: балл 91, 10 часов\n• Daniyar: балл 91, 45 часов\n• Elena: балл 85, 200 часов\n\nКто получит стипендию?",
        mix: "A scholarship committee ranks applicants using two rules in strict priority:\n1. First, choose the applicant with the higher test score.\n2. Only if test scores are tied, choose the applicant with more volunteer hours.\n\n• Amir: Score 88, 120 volunteer hours\n• Bella: Score 91, 10 volunteer hours\n• Daniyar: Score 91, 45 volunteer hours\n• Elena: Score 85, 200 volunteer hours\n\nWho receives the scholarship?",
        en: "A scholarship committee ranks applicants using two rules in strict priority:\n1. First, choose the applicant with the higher test score.\n2. Only if test scores are tied, choose the applicant with more volunteer hours.\n\n• Amir: Score 88, 120 volunteer hours\n• Bella: Score 91, 10 volunteer hours\n• Daniyar: Score 91, 45 volunteer hours\n• Elena: Score 85, 200 volunteer hours\n\nWho receives the scholarship?"
      },
      options: {
        ru: ["A) Amir", "B) Bella", "C) Daniyar", "D) Elena"],
        mix: ["A) Amir", "B) Bella", "C) Daniyar", "D) Elena"],
        en: ["A) Amir", "B) Bella", "C) Daniyar", "D) Elena"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — по правилу 1 максимальный балл 91 у Беллы и Данияра (Амир и Елена отсеиваются сразу). По правилу 2 при равенстве баллов сравниваем волонтёрство: $45 > 10$, побеждает Daniyar.",
          mix: "C — по rule 1 максимальный score 91 у Bella и Daniyar; при tie сравниваем volunteer hours: $45 > 10$, побеждает Daniyar.",
          en: "C — rule 1 leaves Bella and Daniyar with the top score of 91; the tie is broken by volunteer hours, and since $45 > 10$, Daniyar wins."
        },
        distractors: {
          ru: ["A, D — у них ниже балл теста, поэтому волонтёрские часы даже не рассматриваются."],
          mix: ["A, D — у них ниже test score, поэтому volunteer hours даже не рассматриваются."],
          en: ["A and D — their test scores are lower, so their volunteer hours are never considered."]
        }
      }
    },

    // --- Argument Structure (3) ---
    {
      id: "w5ct-q-9",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Городские планировщики должны заменить старое круговое движение в центре города на светофоры. Сейчас пешеходам трудно безопасно переходить дорогу в час пик, а современные умные светофоры автоматически подстраиваются под поток. Хотя установка займёт три недели, долговременная безопасность важнее. Каков главный вывод (main conclusion) этого рассуждения?",
        mix: "City planners should replace the old downtown roundabout with traffic lights. Pedestrians currently struggle to cross safely during rush hour, and modern smart traffic lights can adjust to traffic flow automatically. Even though installation takes three weeks, long-term safety is far more important.\nWhat is the main conclusion of this argument?",
        en: "City planners should replace the old downtown roundabout with traffic lights. Pedestrians currently struggle to cross safely during rush hour, and modern smart traffic lights can adjust to traffic flow automatically. Even though installation takes three weeks, long-term safety is far more important.\nWhat is the main conclusion of this argument?"
      },
      options: {
        ru: [
          "A) Сейчас пешеходам трудно безопасно переходить дорогу в час пик.",
          "B) Умные светофоры автоматически подстраиваются под поток движения.",
          "C) Городским планировщикам следует заменить старое круговое движение в центре города на светофоры.",
          "D) Установка светофоров занимает три недели."
        ],
        mix: [
          "A) Pedestrians currently struggle to cross safely during rush hour.",
          "B) Smart traffic lights adjust automatically to traffic flow.",
          "C) City planners should replace the old downtown roundabout with traffic lights.",
          "D) Installation of traffic lights takes three weeks."
        ],
        en: [
          "A) Pedestrians currently struggle to cross safely during rush hour.",
          "B) Smart traffic lights adjust automatically to traffic flow.",
          "C) City planners should replace the old downtown roundabout with traffic lights.",
          "D) Installation of traffic lights takes three weeks."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — рекомендация ('should replace') стоит в первом предложении; все остальные предложения — причины или уступки в её пользу.",
          mix: "C — это recommendation ('should replace') из первого предложения; остальное — premises или concession в её пользу.",
          en: "C — the recommendation ('should replace') is stated in the first sentence; everything else supports it as a premise or a concession."
        },
        distractors: {
          ru: [
            "A, B — причины (premises).",
            "D — уступка (concession), которую автор преодолевает."
          ],
          mix: [
            "A, B — premises (причины).",
            "D — concession (уступка), которую автор преодолевает."
          ],
          en: [
            "A and B — premises (reasons).",
            "D — a concession the author sets aside."
          ]
        }
      }
    },
    {
      id: "w5ct-q-10",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В университете выпуститься с Honours можно, только если студент держит GPA выше 3.7 и пишет выпускную дипломную работу (senior thesis). Зара получила диплом с Honours. Какое утверждение ОБЯЗАНО быть верным?",
        mix: "In a university, students can graduate with Honours only if they maintain a GPA above 3.7 and complete a senior thesis. Zara graduated with Honours.\nWhich statement MUST be true?",
        en: "In a university, students can graduate with Honours only if they maintain a GPA above 3.7 and complete a senior thesis. Zara graduated with Honours.\nWhich statement MUST be true?"
      },
      options: {
        ru: [
          "A) Зара написала выпускную дипломную работу.",
          "B) Каждый студент с GPA выше 3.7 выпускается с Honours.",
          "C) Зара ни разу не получила оценку ниже B.",
          "D) Большинство студентов университета пишут дипломную работу."
        ],
        mix: [
          "A) Zara completed a senior thesis.",
          "B) Every student with a GPA above 3.7 graduates with Honours.",
          "C) Zara never received a grade below B in any course.",
          "D) Most students at the university complete a senior thesis."
        ],
        en: [
          "A) Zara completed a senior thesis.",
          "B) Every student with a GPA above 3.7 graduates with Honours.",
          "C) Zara never received a grade below B in any course.",
          "D) Most students at the university complete a senior thesis."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — 'only if A and B' означает, что A и B — необходимые условия (necessary conditions). Раз Зара получила Honours, она точно выполнила оба условия, включая дипломную работу.",
          mix: "A — 'only if A and B' задаёт necessary conditions; раз Zara получила Honours, оба условия выполнены, включая senior thesis.",
          en: "A — 'only if A and B' makes both necessary conditions, so having graduated with Honours, Zara must have completed the senior thesis."
        },
        distractors: {
          ru: [
            "B — путаница необходимого и достаточного условия: 'only if' не означает 'if'.",
            "C, D — не следуют из текста (do not follow)."
          ],
          mix: [
            "B — путает necessary и sufficient condition: 'only if' ≠ 'if'.",
            "C, D — не следуют из текста (do not follow)."
          ],
          en: [
            "B — it confuses a necessary with a sufficient condition: 'only if' is not 'if'.",
            "C and D — neither follows from the text."
          ]
        }
      }
    },
    {
      id: "w5ct-q-11",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Надия: «Школам стоит прекратить задавать домашние задания младшим школьникам, потому что маленьким детям нужны вечерний отдых и время с семьёй, чтобы хорошо развиваться».\nАрман: «Согласен, что отдых и время с семьёй важны для развития ребёнка. Однако короткие 15-минутные задания на чтение дома формируют привычку учиться на всю жизнь, не разрушая вечерний отдых».\n\nВ чём именно расходятся Надя и Арман?",
        mix: "Nadia: 'Schools should stop assigning homework to primary students, because young children need evening rest and family time to develop well.'\nArman: 'I agree that rest and family time matter for children's development. Yet short, 15-minute reading tasks at home build lifelong study habits without ruining evening rest.'\n\nWhat do Nadia and Arman disagree on?",
        en: "Nadia: 'Schools should stop assigning homework to primary students, because young children need evening rest and family time to develop well.'\nArman: 'I agree that rest and family time matter for children's development. Yet short, 15-minute reading tasks at home build lifelong study habits without ruining evening rest.'\n\nWhat do Nadia and Arman disagree on?"
      },
      options: {
        ru: [
          "A) Важен ли вечерний отдых для маленьких детей.",
          "B) Влияет ли время с семьёй на развитие ребёнка.",
          "C) Должны ли начальные школы полностью отказаться от домашних заданий.",
          "D) Короче ли 15 минут, чем час."
        ],
        mix: [
          "A) Whether evening rest is important for young children.",
          "B) Whether family time contributes to child development.",
          "C) Whether primary schools should eliminate all homework.",
          "D) Whether 15 minutes is shorter than an hour."
        ],
        en: [
          "A) Whether evening rest is important for young children.",
          "B) Whether family time contributes to child development.",
          "C) Whether primary schools should eliminate all homework.",
          "D) Whether 15 minutes is shorter than an hour."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — оба согласны насчёт важности отдыха и семьи, но Надя требует полностью отменить домашние задания, а Арман защищает короткое чтение на 15 минут.",
          mix: "C — по rest и family time они согласны; спор только о том, нужно ли eliminate all homework: Nadia — да, Arman защищает 15-минутное чтение.",
          en: "C — they agree about rest and family time; the disagreement is only over eliminating homework altogether, Nadia wanting none and Arman defending short reading tasks."
        },
        distractors: {
          ru: ["A, B — пункты, по которым они прямо соглашаются."],
          mix: ["A, B — пункты, по которым они прямо соглашаются."],
          en: ["A and B — points on which they expressly agree."]
        }
      }
    },

    // --- Assumptions (4) ---
    {
      id: "w5ct-q-12",
      subject: "CT",
      topic: "Assumptions",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Вещество MTC используется в некоторых бытовых клеях, и его воздействие может провоцировать астму. Чтобы срезать национальный уровень астмы вдвое, правительство собирается запретить все товары, содержащие MTC. На каком допущении (assumption) держится этот план?",
        mix: "A chemical called MTC is used in some household glues, and exposure to MTC can trigger asthma. To cut the nation's asthma rate in half, the government plans to ban all products containing MTC.\nThe government's plan depends on which assumption?",
        en: "A chemical called MTC is used in some household glues, and exposure to MTC can trigger asthma. To cut the nation's asthma rate in half, the government plans to ban all products containing MTC.\nThe government's plan depends on which assumption?"
      },
      options: {
        ru: [
          "A) MTC — единственный химикат, когда-либо применяемый в бытовых клеях.",
          "B) На долю воздействия MTC приходится не меньше половины всех случаев астмы в стране.",
          "C) Производители охотно перейдут на более безопасные составы клея.",
          "D) Клещи пылевой клещ (dust mites) и шерсть животных никогда не вызывают астму."
        ],
        mix: [
          "A) MTC is the only chemical ever used in household glues.",
          "B) Exposure to MTC is responsible for at least half of all asthma cases in the country.",
          "C) Manufacturers will happily switch to safer glue formulas.",
          "D) Dust mites and pet hair never cause asthma."
        ],
        en: [
          "A) MTC is the only chemical ever used in household glues.",
          "B) Exposure to MTC is responsible for at least half of all asthma cases in the country.",
          "C) Manufacturers will happily switch to safer glue formulas.",
          "D) Dust mites and pet hair never cause asthma."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — если на долю MTC приходится меньше половины случаев астмы (скажем, только 10%), то даже полный запрет MTC не сократит уровень астмы вдвое.",
          mix: "B — если MTC отвечает за меньше половины случаев (например, 10%), то полный ban не сократит asthma rate вдвое.",
          en: "B — if MTC causes less than half of the cases (say only 10%), then even a complete ban cannot halve the asthma rate."
        },
        distractors: {
          ru: [
            "A, D — слишком категоричные утверждения, не нужные для вывода.",
            "C — настроение производителей не влияет на достижение цели при запрете."
          ],
          mix: [
            "A, D — слишком сильные утверждения, нужные для вывода не требуются.",
            "C — настроение производителей не влияет на результат запрета."
          ],
          en: [
            "A and D — far too strong, and the argument does not need them.",
            "C — what manufacturers feel does not affect whether the ban achieves the target."
          ]
        }
      }
    },
    {
      id: "w5ct-q-13",
      subject: "CT",
      topic: "Assumptions",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Два гена, BRCA1 и BRCA2, связаны с наследственным раком молочной железы. Значит, чтобы снизить ежегодное число скринингов маммографией в популяции, всем женщинам стоит протестироваться на эти два гена. Какое допущение необходимо этому аргументу?",
        mix: "Two genes, BRCA1 and BRCA2, are linked to hereditary breast cancer. Therefore, to reduce the annual number of mammogram screenings across the population, all women should be tested for these two genes.\nWhich assumption is required for this argument?",
        en: "Two genes, BRCA1 and BRCA2, are linked to hereditary breast cancer. Therefore, to reduce the annual number of mammogram screenings across the population, all women should be tested for these two genes.\nWhich assumption is required for this argument?"
      },
      options: {
        ru: [
          "A) У каждой протестированной женщины найдётся как минимум один из двух генов.",
          "B) По крайней мере часть женщин с отрицательным результатом по обоим генам станет проходить маммографию реже.",
          "C) Генетическое тестирование полностью бесплатно для всех больниц.",
          "D) Исследователи не обнаружили никаких других генов, связанных с раком."
        ],
        mix: [
          "A) Every woman tested will be found to carry at least one of the two genes.",
          "B) At least some women who test negative for both genes will subsequently undergo mammograms less frequently.",
          "C) Genetic testing is completely free for all hospitals.",
          "D) Researchers have not discovered any other genes linked to cancer."
        ],
        en: [
          "A) Every woman tested will be found to carry at least one of the two genes.",
          "B) At least some women who test negative for both genes will subsequently undergo mammograms less frequently.",
          "C) Genetic testing is completely free for all hospitals.",
          "D) Researchers have not discovered any other genes linked to cancer."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — тест отрицанием (negation test): если даже после генетического теста женщины продолжат делать маммографию с прежней частотой, ежегодное число скринингов не снизится.",
          mix: "B — negation test: если женщины с negative результатом продолжат делать mammograms с прежней частотой, число скринингов не снизится.",
          en: "B — apply the negation test: if women who test negative still have mammograms as often, the annual number of screenings will not fall."
        },
        distractors: {
          ru: [
            "A — противоречит самой идее снижения числа тестов.",
            "C — цена не влияет на логику снижения количества процедур."
          ],
          mix: [
            "A — противоречит идее снижения числа tests.",
            "C — цена не влияет на снижение числа процедур."
          ],
          en: [
            "A — it works against the very idea of fewer tests.",
            "C — the price of testing does not affect the reduction in procedures."
          ]
        }
      }
    },
    {
      id: "w5ct-q-14",
      subject: "CT",
      topic: "Assumptions",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Театр Smithtown, который сейчас ставит классические пьесы, планирует расширение, вдвое увеличивающее и число мест, и операционные расходы. Сегодня театр лишь чуть прибылен. Поскольку все нынешние зрители живут в Смиттауне, а население города не растёт, расширение принесёт убыток. Какой факт, если он верен, сильнее всего ослабит этот прогноз?",
        mix: "The Smithtown Theatre, which currently stages classic plays, plans an expansion that will double both its seating capacity and its operating costs. The theatre is only slightly profitable today. Since all current ticket-buyers live in Smithtown and the town's population is not growing, the expansion will lose money.\nWhich fact, if true, would MOST seriously weaken this prediction?",
        en: "The Smithtown Theatre, which currently stages classic plays, plans an expansion that will double both its seating capacity and its operating costs. The theatre is only slightly profitable today. Since all current ticket-buyers live in Smithtown and the town's population is not growing, the expansion will lose money.\nWhich fact, if true, would MOST seriously weaken this prediction?"
      },
      options: {
        ru: [
          "A) В Смиттауне в следующем году открываются новый кинотеатр-многоплекс.",
          "B) На снеки и напитки в театре приходится большая доля нынешней выручки.",
          "C) Большая сцена позволит театру принимать популярные гастролирующие спектакли, которые привлекают зрителей из соседних городов.",
          "D) Многим давним жителям нравятся классические пьесы."
        ],
        mix: [
          "A) A new cinema multiplex is planning to open in Smithtown next year.",
          "B) Theatre snacks and drinks account for a large share of current revenue.",
          "C) The larger stage will allow the theatre to host popular touring shows that attract visitors from neighbouring towns.",
          "D) Many longtime residents enjoy classic plays."
        ],
        en: [
          "A) A new cinema multiplex is planning to open in Smithtown next year.",
          "B) Theatre snacks and drinks account for a large share of current revenue.",
          "C) The larger stage will allow the theatre to host popular touring shows that attract visitors from neighbouring towns.",
          "D) Many longtime residents enjoy classic plays."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — прогноз строится на допущении, что зрители будут приходить только из самого Смиттауна. Если расширение привлечёт публику из соседних городов, доходы могут вырасти сильнее расходов.",
          mix: "C — вывод опирается на допущение, что audience только из Smithtown; touring shows из соседних городов ломают это assumption.",
          en: "C — the prediction assumes the audience comes only from Smithtown; touring shows drawing visitors from neighbouring towns break that assumption."
        },
        distractors: {
          ru: [
            "A — конкуренция со стороны кинотеатра только усиливает вывод об убыточности.",
            "B, D — не решают проблему ограниченного числа зрителей при удвоении расходов."
          ],
          mix: [
            "A — конкуренция с cinema только усиливает вывод про loss.",
            "B, D — не решают проблему limited audience при doubling costs."
          ],
          en: [
            "A — competition from a cinema strengthens the claim that money will be lost.",
            "B and D — neither solves the problem of a limited audience while costs double."
          ]
        }
      }
    },
    {
      id: "w5ct-q-15",
      subject: "CT",
      topic: "Assumptions",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Когда финансовые журналы начинают предсказывать рецессию (recession), потребители урезают расходы на предметы роскоши. Значит, воспринимаемая угроза рецессии делает покупателей менее склонными к покупкам неповседневных товаров. На каком допущении держится этот аргумент?",
        mix: "When financial magazines begin predicting a recession, consumers cut back on luxury spending. Thus, the perceived threat of a recession makes shoppers less willing to buy non-essential items.\nWhich assumption does this argument rely on?",
        en: "When financial magazines begin predicting a recession, consumers cut back on luxury spending. Thus, the perceived threat of a recession makes shoppers less willing to buy non-essential items.\nWhich assumption does this argument rely on?"
      },
      options: {
        ru: [
          "A) Все согласны с тем, какие товары считаются предметами роскоши.",
          "B) Финансовые журналы никогда не ошибаются в прогнозах.",
          "C) Восприятие угрозы рецессии потребителями усиливается, когда финансовые журналы её предсказывают.",
          "D) Большинство покупателей читают не меньше трёх финансовых журналов в неделю."
        ],
        mix: [
          "A) Everyone agrees on which items count as luxuries.",
          "B) Financial magazines are never wrong about economic forecasts.",
          "C) Consumer perception of a recession threat increases when financial magazines predict one.",
          "D) Most shoppers read at least three financial magazines every week."
        ],
        en: [
          "A) Everyone agrees on which items count as luxuries.",
          "B) Financial magazines are never wrong about economic forecasts.",
          "C) Consumer perception of a recession threat increases when financial magazines predict one.",
          "D) Most shoppers read at least three financial magazines every week."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — это мостик (bridge) между посылкой «журналы предсказывают рецессию» и выводом «ощущаемая угроза рецессии снижает траты»: прогнозы журналов действительно усиливают ощущение угрозы.",
          mix: "C — это assumption-bridge между premise ('magazines predict a recession') и conclusion ('the perceived threat reduces spending').",
          en: "C — it is the bridge between the premise that magazines predict a recession and the conclusion about the perceived threat reducing spending."
        },
        distractors: {
          ru: ["A, B, D — необязательные преувеличения (unnecessary strong claims)."],
          mix: ["A, B, D — unnecessary strong claims, аргументу не нужны."],
          en: ["A, B and D — unnecessarily strong claims the argument does not need."]
        }
      }
    },

    // --- Evaluating Evidence (3) ---
    {
      id: "w5ct-q-16",
      subject: "CT",
      topic: "Evaluating Evidence",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Экологическая организация хочет заставить Bando Inc. прекратить загрязнять. Поскольку лампочки дают компании наибольший объём продаж в штуках (sales volume), организация утверждает, что бойкот лампочек нанесёт наибольший ущерб прибыли Bando. В рассуждении есть изъян: оно не учитывает, верно ли, что:",
        mix: "An environmental group wants to pressure Bando Inc. to stop polluting. Because light bulbs represent Bando's highest sales volume (most units sold), the group argues that boycotting light bulbs will inflict the greatest damage on Bando's profits.\nThe reasoning is flawed because it fails to consider whether:",
        en: "An environmental group wants to pressure Bando Inc. to stop polluting. Because light bulbs represent Bando's highest sales volume (most units sold), the group argues that boycotting light bulbs will inflict the greatest damage on Bando's profits.\nThe reasoning is flawed because it fails to consider whether:"
      },
      options: {
        ru: [
          "A) другие компании тоже выпускают лампочки без загрязнений.",
          "B) лампочки приносят меньшую долю общей прибыли Bando, чем некоторые товары с меньшим объёмом продаж, но большей маржой.",
          "C) волнует ли потребителей загрязнение атмосферы.",
          "D) всегда ли бойкоты незаконны в некоторых регионах."
        ],
        mix: [
          "A) other companies also produce light bulbs without polluting.",
          "B) light bulbs generate a smaller share of Bando's total profit than some lower-volume, higher-margin products.",
          "C) consumers care about atmospheric pollution.",
          "D) boycotts are always illegal in some regions."
        ],
        en: [
          "A) other companies also produce light bulbs without polluting.",
          "B) light bulbs generate a smaller share of Bando's total profit than some lower-volume, higher-margin products.",
          "C) consumers care about atmospheric pollution.",
          "D) boycotts are always illegal in some regions."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — объём продаж в штуках (sales volume) не равен прибыли (profit)! Лампочки могут быть дешёвыми с мизерной маржой, а основную прибыль приносить другой товар.",
          mix: "B — sales volume в штуках ≠ profit: лампочки могут быть дешёвыми с tiny margin, а основную прибыль приносить другой товар.",
          en: "B — sales volume in units is not the same as profit: bulbs may be cheap with a tiny margin, while another product brings in most of the profit."
        },
        distractors: {
          ru: ["A, C, D — не бьют в логический разрыв между 'sales volume' и 'profits'."],
          mix: ["A, C, D — не касаются разрыва между 'sales volume' и 'profits'."],
          en: ["A, C and D — none of them touches the gap between 'sales volume' and 'profits'."]
        }
      }
    },
    {
      id: "w5ct-q-17",
      subject: "CT",
      topic: "Evaluating Evidence",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Фабрика переходит на новый метод сборки, сокращающий время изготовления единицы продукции на 30%. Менеджер заявляет: «Этот новый метод заметно снизит наши производственные издержки». Какой вопрос ВАЖНЕЙШИЙ для оценки этого утверждения?",
        mix: "A factory switches to a new assembly method that cuts production time per unit by 30%. The manager claims: 'This new method will significantly reduce our manufacturing costs.'\nWhich question is MOST important to evaluate the manager's claim?",
        en: "A factory switches to a new assembly method that cuts production time per unit by 30%. The manager claims: 'This new method will significantly reduce our manufacturing costs.'\nWhich question is MOST important to evaluate the manager's claim?"
      },
      options: {
        ru: [
          "A) Сколькими цветами выпускается готовая продукция?",
          "B) Не повышает ли быстрый метод процент брака и не требует ли дорогих новых материалов, съедающих экономию времени?",
          "C) Ушёл ли на пенсию прежний директор фабрики в прошлом году?",
          "D) Кто из конкурентов изобрёл старый метод сборки?"
        ],
        mix: [
          "A) How many colours does the finished product come in?",
          "B) Does the faster method increase defect rates or require expensive new materials that offset time savings?",
          "C) Did the previous factory manager retire last year?",
          "D) Which competitor invented the older assembly method?"
        ],
        en: [
          "A) How many colours does the finished product come in?",
          "B) Does the faster method increase defect rates or require expensive new materials that offset time savings?",
          "C) Did the previous factory manager retire last year?",
          "D) Which competitor invented the older assembly method?"
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — экономия времени не гарантирует экономии денег, если растут брак (defect rate), переделка или стоимость материалов и оборудования.",
          mix: "B — time savings ≠ cost savings: могут вырасти defect rate, переделка или стоимость materials и equipment.",
          en: "B — saving time does not guarantee saving money: defect rates, rework or the cost of materials and equipment may rise instead."
        },
        distractors: {
          ru: ["A, C, D — не связаны с себестоимостью производства (production cost)."],
          mix: ["A, C, D — не связаны с production cost."],
          en: ["A, C and D — they have nothing to do with the production cost."]
        }
      }
    },
    {
      id: "w5ct-q-18",
      subject: "CT",
      topic: "Evaluating Evidence",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Двумерные (2D) QR-коды вмещают в десять раз больше информации, чем традиционные одномерные (1D) штрихкоды, и печатаются не дороже. И всё же большинство складов использует 1D-штрихкоды. Какое утверждение, если оно верно, ЛУЧШЕ всего объясняет это расхождение?",
        mix: "Two-dimensional (2D) QR codes can store ten times more information than traditional one-dimensional (1D) barcodes and cost no more to print. Yet most warehouses still use 1D barcodes.\nWhich statement, if true, BEST explains this discrepancy?",
        en: "Two-dimensional (2D) QR codes can store ten times more information than traditional one-dimensional (1D) barcodes and cost no more to print. Yet most warehouses still use 1D barcodes.\nWhich statement, if true, BEST explains this discrepancy?"
      },
      options: {
        ru: [
          "A) Некоторые потребители могут сканировать 2D-коды камерой смартфона.",
          "B) Печатать 2D-коды на самом деле дешевле, чем 1D-штрихкоды.",
          "C) 1D-штрихкод остаётся читаемым, когда частично поцарапан или испачкан, тогда как повреждённый 2D-код часто не сканируется.",
          "D) Продажи смартфонов быстро росли за последнее десятилетие."
        ],
        mix: [
          "A) Some consumers can scan 2D codes using smartphone cameras.",
          "B) Printing 2D codes is actually cheaper than printing 1D barcodes.",
          "C) 1D barcodes remain readable even when partially scratched or dirty, whereas damaged 2D codes often fail to scan.",
          "D) Smartphone sales have grown rapidly over the past decade."
        ],
        en: [
          "A) Some consumers can scan 2D codes using smartphone cameras.",
          "B) Printing 2D codes is actually cheaper than printing 1D barcodes.",
          "C) 1D barcodes remain readable even when partially scratched or dirty, whereas damaged 2D codes often fail to scan.",
          "D) Smartphone sales have grown rapidly over the past decade."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — объясняет парадокс: несмотря на большую ёмкость QR-кодов, традиционные 1D-штрихкоды практичнее на складах из-за устойчивости к повреждениям.",
          mix: "C — объясняет paradox: несмотря на capacity, 1D-штрихкоды практичнее на складах из-за устойчивости к damage.",
          en: "C — it explains the paradox: despite the greater capacity of QR codes, 1D barcodes are more practical in warehouses because they tolerate damage."
        },
        distractors: {
          ru: ["A, B — наоборот, делают QR-коды ещё привлекательнее и только усиливают парадокс."],
          mix: ["A, B — делают QR-коды ещё привлекательнее, то есть усиливают paradox."],
          en: ["A and B — they make QR codes still more attractive, which sharpens the paradox instead of explaining it."]
        }
      }
    },

    // --- Causal Flaws (2) ---
    {
      id: "w5ct-q-19",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Утомляемость одиннадцатиклассников растёт каждый ноябрь. Учитель говорит: «Её вызывают ноябрьские пробные экзамены». Директор говорит: «Нет, её вызывают тёмные утра». Если прав директор, чего мы БОЛЬШЕ всего ожидаем увидеть?",
        mix: "Tiredness among Grade 11 students rises every November. A teacher says: 'It is caused by the November practice exams.' The school director says: 'No, it is caused by the darker mornings.'\nIf the school director is right, what would we MOST expect to find?",
        en: "Tiredness among Grade 11 students rises every November. A teacher says: 'It is caused by the November practice exams.' The school director says: 'No, it is caused by the darker mornings.'\nIf the school director is right, what would we MOST expect to find?"
      },
      options: {
        ru: [
          "A) Утомляемость растёт только у одиннадцатиклассников, которые пишут пробные экзамены.",
          "B) В ноябре утомляемость растёт и у младших учеников, у которых нет пробных экзаменов.",
          "C) Утомляемость исчезает, как только кончаются пробные экзамены, хотя утра остаются тёмными.",
          "D) Самые утомлённые — те, кто дольше всего учится."
        ],
        mix: [
          "A) Tiredness rises only among Grade 11 students taking practice exams.",
          "B) Tiredness also rises in November among younger students who have no practice exams.",
          "C) Tiredness disappears as soon as practice exams finish, even though mornings remain dark.",
          "D) Students who study longest feel the most tired."
        ],
        en: [
          "A) Tiredness rises only among Grade 11 students taking practice exams.",
          "B) Tiredness also rises in November among younger students who have no practice exams.",
          "C) Tiredness disappears as soon as practice exams finish, even though mornings remain dark.",
          "D) Students who study longest feel the most tired."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — если причина в тёмном утре (общий фактор для всей школы), то усталость должна расти и у младших классов, у которых нет пробных экзаменов.",
          mix: "B — если cause — dark mornings (общий фактор для школы), усталость растёт и у younger students без practice exams.",
          en: "B — if the cause is the darker mornings, a factor common to the whole school, tiredness should also rise among younger pupils who sit no practice exams."
        },
        distractors: {
          ru: ["A, C — наоборот, подтверждают правоту учителя, а не директора."],
          mix: ["A, C — наоборот, подтверждают teacher, а не director."],
          en: ["A and C — they confirm the teacher's account rather than the director's."]
        }
      }
    },
    {
      id: "w5ct-q-20",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Исследование показывает: продолжительность жизни в западных странах сегодня значительно выше, чем 80 лет назад, и средний вес людей тоже значительно выше. Блогер заключает: «Большой вес увеличивает продолжительность жизни человека». В чём главная ошибка (flaw) этого рассуждения?",
        mix: "A study shows that life expectancy in Western countries is much higher today than 80 years ago, and average body weight is also much higher. A blogger concludes: 'Higher body weight increases human life expectancy.'\nWhat is the main flaw in this reasoning?",
        en: "A study shows that life expectancy in Western countries is much higher today than 80 years ago, and average body weight is also much higher. A blogger concludes: 'Higher body weight increases human life expectancy.'\nWhat is the main flaw in this reasoning?"
      },
      options: {
        ru: [
          "A) Оно предполагает, что две тенденции, шедшие в один и тот же период, обязаны быть связаны причинно, игнорируя другие факторы, например современную медицину.",
          "B) Оно опирается на данные только одного человека.",
          "C) Оно доказывает, что вес на самом деле сокращает продолжительность жизни.",
          "D) Оно игнорирует тот факт, что восемьдесят лет назад у людей не было смартфонов."
        ],
        mix: [
          "A) It assumes two trends occurring over the same period must have a cause-and-effect link, ignoring other factors such as modern medicine.",
          "B) It relies on data from only one person.",
          "C) It proves that body weight actually reduces life expectancy.",
          "D) It ignores the fact that people 80 years ago had no smartphones."
        ],
        en: [
          "A) It assumes two trends occurring over the same period must have a cause-and-effect link, ignoring other factors such as modern medicine.",
          "B) It relies on data from only one person.",
          "C) It proves that body weight actually reduces life expectancy.",
          "D) It ignores the fact that people 80 years ago had no smartphones."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — классическая ошибка: корреляция во времени (correlation) принята за причинность (causation); оба показателя выросли из-за третьего фактора — медицины, санитарии, питания.",
          mix: "A — классический flaw: correlation over time принята за causation; оба показателя выросли из-за third factor — medicine, sanitation, nutrition.",
          en: "A — the classic flaw: correlation over time is taken for causation, while both figures rose because of a third factor such as medicine, sanitation and nutrition."
        },
        distractors: {
          ru: ["B, C, D — не описывают логическую ошибку аргумента."],
          mix: ["B, C, D — не описывают логический flaw аргумента."],
          en: ["B, C and D — none of them describes the logical flaw in the argument."]
        }
      }
    },

    // --- Sampling & Controls (2) ---
    {
      id: "w5ct-q-21",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Врачи позволяют каждому пациенту с инфекцией грудной клетки самому решать, принимать ли новый антибиотик. Те, кто выбрал препарат, выздоравливали чаще, хотя у них изначально были более лёгкие симптомы. Какое наблюдение ЛУЧШЕ всего покажет, что помог именно препарат?",
        mix: "Doctors let each patient with a chest infection choose whether to take a new antibiotic. Patients who chose the drug recovered more often, though they tended to have milder symptoms initially.\nWhich finding would BEST show that the drug itself helped?",
        en: "Doctors let each patient with a chest infection choose whether to take a new antibiotic. Patients who chose the drug recovered more often, though they tended to have milder symptoms initially.\nWhich finding would BEST show that the drug itself helped?"
      },
      options: {
        ru: [
          "A) Принявшие препарат сообщили, что стали лучше относиться к своему врачу.",
          "B) Большинство выздоровевших пациентов выбрали препарат.",
          "C) Среди пациентов с одинаково тяжёлыми симптомами принимавшие препарат всё равно выздоравливали чаще.",
          "D) Препарат был дешевле в производстве, чем старые антибиотики."
        ],
        mix: [
          "A) Patients who took the drug reported feeling happier with their doctor.",
          "B) Most patients who recovered had chosen to take the drug.",
          "C) Among patients with equally severe symptoms, those taking the drug still recovered more often.",
          "D) The drug was cheaper to manufacture than older antibiotics."
        ],
        en: [
          "A) Patients who took the drug reported feeling happier with their doctor.",
          "B) Most patients who recovered had chosen to take the drug.",
          "C) Among patients with equally severe symptoms, those taking the drug still recovered more often.",
          "D) The drug was cheaper to manufacture than older antibiotics."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — это устраняет смещение выборки (selection bias): сравнение пациентов, равных по тяжести симптомов.",
          mix: "C — устраняет selection bias: сравнение equally severe patients.",
          en: "C — it removes the selection bias by comparing patients of equally severe symptoms."
        },
        distractors: {
          ru: [
            "A, D — не доказывают медицинскую эффективность.",
            "B — просто повторяет исходное смещённое наблюдение."
          ],
          mix: [
            "A, D — не доказывают medical efficacy.",
            "B — просто повторяет исходное biased observation."
          ],
          en: [
            "A and D — they prove nothing about medical effectiveness.",
            "B — it merely repeats the original biased observation."
          ]
        }
      }
    },
    {
      id: "w5ct-q-22",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Журнал просит читателей прислать открытку с ответом, поддерживают ли они более высокие штрафы за мусор. 88% присланных открыток говорят «Да». Редактор заявляет: «88% всех горожан поддерживают высокие штрафы». Почему этот ненадёжен?",
        mix: "A magazine asks readers to mail in a postcard answering whether they support higher fines for littering. 88% of returned postcards say 'Yes'. The editor claims: '88% of all citizens support higher fines.'\nWhy is this conclusion unreliable?",
        en: "A magazine asks readers to mail in a postcard answering whether they support higher fines for littering. 88% of returned postcards say 'Yes'. The editor claims: '88% of all citizens support higher fines.'\nWhy is this conclusion unreliable?"
      },
      options: {
        ru: [
          "A) Люди, которым достаточно удобно прислать открытку, — самоотобранная группа с более сильными мнениями, чем население в целом.",
          "B) 88% слишком близко к 50%, чтобы делать любые выводы.",
          "C) Открытки чуть меньше обычных писем.",
          "D) В современных городах никому не важен мусор."
        ],
        mix: [
          "A) The people who bother mailing in postcards are a self-selected group with stronger opinions than the general public.",
          "B) 88% is too close to 50% to draw any conclusion.",
          "C) Postcards are slightly smaller than standard letters.",
          "D) Nobody cares about littering in modern cities."
        ],
        en: [
          "A) The people who bother mailing in postcards are a self-selected group with stronger opinions than the general public.",
          "B) 88% is too close to 50% to draw any conclusion.",
          "C) Postcards are slightly smaller than standard letters.",
          "D) Nobody cares about littering in modern cities."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — добровольный отклик (voluntary response, self-selection bias) искажает выборку: пишут в основном самые недовольные или активисты.",
          mix: "A — voluntary response / self-selection bias: пишут в основном самые недовольные или активисты.",
          en: "A — a voluntary response, a self-selection bias: those who bother to write tend to hold the strongest opinions."
        },
        distractors: {
          ru: ["B, C, D — неверны по сути."],
          mix: ["B, C, D — неверны по сути."],
          en: ["B, C and D — simply wrong on their own terms."]
        }
      }
    },

    // --- Formal Logic & Logic Puzzles (3) ---
    {
      id: "w5ct-q-23",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В классе 24 ученика, при этом французский изучают не менее 16, а немецкий — не менее 14. Каждый ученик изучает хотя бы один из этих двух языков. Сколько учеников изучают ОБА языка?",
        mix: "In a class of 24 students, at least 16 study French and at least 14 study German. Every student studies at least one of these two languages.\nHow many students study BOTH French and German?",
        en: "In a class of 24 students, at least 16 study French and at least 14 study German. Every student studies at least one of these two languages.\nHow many students study BOTH French and German?"
      },
      options: {
        ru: [
          "A) Ровно 6",
          "B) Не более 6",
          "C) Не менее 6",
          "D) Не менее 8",
          "E) Ровно 10"
        ],
        mix: [
          "A) Exactly 6",
          "B) At most 6",
          "C) At least 6",
          "D) At least 8",
          "E) Exactly 10"
        ],
        en: [
          "A) Exactly 6",
          "B) At most 6",
          "C) At least 6",
          "D) At least 8",
          "E) Exactly 10"
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — минимальное пересечение: $16 + 14 - 24 = 6$. Но поскольку сказано 'at least 16' и 'at least 14', изучать оба языка могут 6 или более человек ('At least 6').",
          mix: "C — minimal intersection: $16 + 14 - 24 = 6$; но условие 'at least 16' и 'at least 14' даёт 'At least 6', а не 'Exactly 6'.",
          en: "C — the smallest possible overlap is $16 + 14 - 24 = 6$, and since the figures are 'at least', both languages may be studied by six or more students, so the answer is 'At least 6'."
        },
        distractors: {
          ru: [
            "A — 'exactly 6' было бы верно только при 'exactly 16' и 'exactly 14'.",
            "B — направление обратное: формула даёт НИЖНЮЮ оценку (at least), а пересечение может быть больше 6 (до 14).",
            "D — $24 - 16 = 8$: это ученики без французского (только немецкий, $14 - 6 = 8$), а не оба языка.",
            "E — $24 - 14 = 10$: это только французский ($16 - 6 = 10$); к тому же «exactly» из «at least» не следует."
          ],
          mix: [
            "A — 'Exactly 6' верно только при 'exactly 16' и 'exactly 14'.",
            "B — направление обратное: формула даёт lower bound (at least); пересечение может быть больше 6 (до 14).",
            "D — $24 - 16 = 8$: это только немецкий ($14 - 6$), а не оба языка.",
            "E — $24 - 14 = 10$: это только французский ($16 - 6$); и 'exactly' из 'at least' не следует."
          ],
          en: [
            "A — 'Exactly 6' would hold only if the figures were exactly 16 and exactly 14.",
            "B — the direction is reversed: the formula gives a LOWER bound (at least), and the overlap may exceed 6 (up to 14).",
            "D — $24 - 16 = 8$: these are the students without French (German only, $14 - 6$), not both languages.",
            "E — $24 - 14 = 10$: French only ($16 - 6$); besides, 'exactly' never follows from 'at least'."
          ]
        }
      }
    },
    {
      id: "w5ct-q-24",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "У настоящих банкнот всегда уникальные серийные номера. Две банкноты, найденные в кассе, имеют один и тот же серийный номер. Если первое утверждение верно, какой вывод ОБЯЗАН следовать?",
        mix: "Genuine banknotes always have unique serial numbers. Two banknotes found in a cash register share the exact same serial number.\nAssuming the first statement is true, which conclusion MUST follow?",
        en: "Genuine banknotes always have unique serial numbers. Two banknotes found in a cash register share the exact same serial number.\nAssuming the first statement is true, which conclusion MUST follow?"
      },
      options: {
        ru: [
          "A) Обе банкноты наверняка фальшивые.",
          "B) По крайней мере одна из двух банкнот не настоящая.",
          "C) Кассир напечатал эти банкноты.",
          "D) Все банкноты в кассе фальшивые."
        ],
        mix: [
          "A) Both banknotes are definitely counterfeit.",
          "B) At least one of the two banknotes is not genuine.",
          "C) The cashier printed the banknotes.",
          "D) All banknotes in the register are counterfeit."
        ],
        en: [
          "A) Both banknotes are definitely counterfeit.",
          "B) At least one of the two banknotes is not genuine.",
          "C) The cashier printed the banknotes.",
          "D) All banknotes in the register are counterfeit."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — одна купюра может быть настоящей, а вторая её копией или подделкой, но обе сразу настоящими быть не могут ('at least one is not genuine').",
          mix: "B — одна может быть genuine, вторая — copy или counterfeit, но обе genuine быть не могут: 'at least one is not genuine'.",
          en: "B — one may be genuine and the other a copy or a forgery, but both cannot be genuine, so at least one is not."
        },
        distractors: {
          ru: ["A, D — слишком сильные выводы: одна из двух всё равно может быть подлинной."],
          mix: ["A, D — слишком сильные выводы: одна из двух может быть genuine."],
          en: ["A and D — far too strong: one of the two may still be genuine."]
        }
      }
    },
    {
      id: "w5ct-q-25",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Трамваи ходят прибрежной линией между Whitesea и Greylake через равные интервалы. Путь в каждую сторону занимает ровно 1 час. Водитель выезжает из Whitesea и за свой часовой путь в Greylake встречает 6 трамваев, идущих в обратную сторону (не считая трамваев на конечных). Если из Greylake трамваи отправляются через равные интервалы весь день, как часто они оттуда отправляются?",
        mix: "Trams run along a coastal route between Whitesea and Greylake at regular intervals. The journey takes exactly 1 hour in each direction. A driver leaves Whitesea and during his 1-hour trip to Greylake passes 6 trams coming in the opposite direction (not counting trams at the terminals).\nIf trams leave Greylake at regular intervals throughout the day, how often does a tram depart from Greylake?",
        en: "Trams run along a coastal route between Whitesea and Greylake at regular intervals. The journey takes exactly 1 hour in each direction. A driver leaves Whitesea and during his 1-hour trip to Greylake passes 6 trams coming in the opposite direction (not counting trams at the terminals).\nIf trams leave Greylake at regular intervals throughout the day, how often does a tram depart from Greylake?"
      },
      options: {
        ru: ["A) Каждые 10 минут", "B) Каждые 12 минут", "C) Каждые 15 минут", "D) Каждые 20 минут", "E) Каждые 30 минут"],
        mix: ["A) Every 10 minutes", "B) Every 12 minutes", "C) Every 15 minutes", "D) Every 20 minutes", "E) Every 30 minutes"],
        en: ["A) Every 10 minutes", "B) Every 12 minutes", "C) Every 15 minutes", "D) Every 20 minutes", "E) Every 30 minutes"]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — в момент выезда из Whitesea на линии уже находятся трамваи, отправившиеся из Greylake за предыдущий час. За час пути встречаются также трамваи, вышедшие из Greylake в течение следующего часа (кроме крайних). Итого 6 интервалов (6 трамваев) на 2 часа $= 120$ минут $\\implies 120 / 6 = 20$ минут. (Классическая задача из Cambridge Thinking Skills!)",
          mix: "D — на линии уже есть трамваи, вышедшие из Greylake за предыдущий час, и за час пути навстречу выйдут ещё трамваи следующего часа: 6 интервалов на 2 часа $= 120$ минут $\\implies 120 / 6 = 20$ минут. Классическая задача из Cambridge Thinking Skills!",
          en: "D — trams that left Greylake during the previous hour are already on the line, and more set out during the hour of the journey: six intervals span two hours, $120$ minutes, so $120 / 6 = 20$ minutes. This is a classic Cambridge Thinking Skills puzzle."
        },
        distractors: {
          ru: ["A — разделили 60 минут на 6 вместо 120 минут на 6."],
          mix: ["A — разделили 60 минут на 6 вместо 120 минут на 6."],
          en: ["A — 60 minutes was divided by 6 instead of the 120 minutes the six intervals span."]
        }
      }
    },

    // --- TSA Mixed: Problem Solving & Parallel Logic (3) ---
    {
      id: "w5ct-q-26",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Luiz и Bianca — брат и сестра, ходят в одну школу. Luiz проходит 900 м по тропинке со скоростью 1,5 м/с. Bianca едет на велосипеде 1,5 км по дорогам со скоростью 5 м/с. Оба собираются быть в школе к 8:55 утра. Кто должен выйти из дома раньше и на сколько?",
        mix: "Luiz and Bianca are brother and sister going to the same school. Luiz walks 900 m along a footpath at 1.5 m/s. Bianca cycles 1.5 km along the roads at 5 m/s. They both plan to arrive at school at 8:55 a.m.\nWho must leave home first, and by how much?",
        en: "Luiz and Bianca are brother and sister going to the same school. Luiz walks 900 m along a footpath at 1.5 m/s. Bianca cycles 1.5 km along the roads at 5 m/s. They both plan to arrive at school at 8:55 a.m.\nWho must leave home first, and by how much?"
      },
      options: {
        ru: ["A) Bianca, на 5 минут", "B) Luiz, на 5 минут", "C) Они выходят одновременно", "D) Bianca, на 10 минут", "E) Luiz, на 10 минут"],
        mix: ["A) Bianca, by 5 minutes", "B) Luiz, by 5 minutes", "C) They leave at the same time", "D) Bianca, by 10 minutes", "E) Luiz, by 10 minutes"],
        en: ["A) Bianca, by 5 minutes", "B) Luiz, by 5 minutes", "C) They leave at the same time", "D) Bianca, by 10 minutes", "E) Luiz, by 10 minutes"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — время Luiz: $900 / 1.5 = 600$ секунд = 10 минут. Время Bianca: $1500 / 5 = 300$ секунд = 5 минут. Значит, Luiz должен выйти на $10 - 5 = 5$ минут раньше.",
          mix: "B — time для Luiz: $900 / 1.5 = 600$ с $= 10$ мин; для Bianca: $1500 / 5 = 300$ с $= 5$ мин; значит Luiz выходит раньше на $5$ минут.",
          en: "B — Luiz takes $900 / 1.5 = 600$ seconds, that is 10 minutes, while Bianca takes $1500 / 5 = 300$ seconds, that is 5 minutes, so Luiz must leave 5 minutes earlier."
        },
        distractors: {
          ru: ["E — перепутали время пути Luiz с разницей во времени."],
          mix: ["E — перепутали время пути Luiz с difference во времени."],
          en: ["E — Luiz's whole travel time was confused with the difference between the two times."]
        }
      }
    },
    {
      id: "w5ct-q-27",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Студент составляет расписание занятий на 5 дней (с понедельника по пятницу) по трём предметам: математика, физика и история.\n• В каждый день — ровно один предмет.\n• Математику изучают в два НЕ подряд идущих дня.\n• История — в пятницу.\n• Физика — во вторник и ещё в один день.\n\nВ какой день математика ОБЯЗАНО быть изучена?",
        mix: "A student plans a 5-day study schedule (Monday to Friday) covering three subjects: Math, Physics, and History.\n• Each day covers exactly one subject.\n• Math is studied on two non-consecutive days.\n• History is studied on Friday.\n• Physics is studied on Tuesday and on one other day.\n\nOn which day MUST Math be studied?",
        en: "A student plans a 5-day study schedule (Monday to Friday) covering three subjects: Math, Physics, and History.\n• Each day covers exactly one subject.\n• Math is studied on two non-consecutive days.\n• History is studied on Friday.\n• Physics is studied on Tuesday and on one other day.\n\nOn which day MUST Math be studied?"
      },
      options: {
        ru: ["A) Понедельник", "B) Вторник", "C) Среда", "D) Четверг", "E) Пятница"],
        mix: ["A) Monday", "B) Tuesday", "C) Wednesday", "D) Thursday", "E) Friday"],
        en: ["A) Monday", "B) Tuesday", "C) Wednesday", "D) Thursday", "E) Friday"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — Пт = History, Вт = Physics. Остаются Пн, Ср, Чт: два дня Math и один день Physics. Так как дни Math не могут идти подряд (нельзя Ср+Чт), математика обязана быть в Пн (и ещё раз в Ср или Чт)!",
          mix: "A — Fri = History, Tue = Physics; остаются Mon/Wed/Thu на два дня Math и один Physics. Дни Math не могут идти подряд (Wed+Thu нельзя), значит Math обязана быть в Mon.",
          en: "A — Friday is History and Tuesday is Physics, leaving Monday, Wednesday and Thursday for two Math days and one Physics day. Math cannot occupy the consecutive pair Wednesday and Thursday, so Monday must be one of its days."
        },
        distractors: {
          ru: ["C, D — математика может быть либо в Ср, либо в Чт, но в Пн она стоит при любом раскладе."],
          mix: ["C, D — Math может быть либо в Wed, либо в Thu, но в Mon она стоит при любом раскладе."],
          en: ["C and D — Math may fall on Wednesday or on Thursday, but Monday holds in every arrangement."]
        }
      }
    },
    {
      id: "w5ct-q-28",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Всякий раз, когда город вводит бесплатный Wi-Fi в парках, посещаемость парков растёт. Летом посещаемость резко выросла — значит, город обязательно ввёл бесплатный Wi-Fi. Какой аргумент допускает ТОТ ЖЕ логический изъян?",
        mix: "Whenever a city introduces free public Wi-Fi in parks, park attendance rises. Park attendance rose sharply this summer, so the city must have introduced free Wi-Fi in the parks.\nWhich argument commits the EXACT same logical flaw?",
        en: "Whenever a city introduces free public Wi-Fi in parks, park attendance rises. Park attendance rose sharply this summer, so the city must have introduced free Wi-Fi in the parks.\nWhich argument commits the EXACT same logical flaw?"
      },
      options: {
        ru: [
          "A) Если растению не хватает воды, оно гибнет. Это растение погибло, значит воды ему не доставали.",
          "B) У всех треугольников три стороны. У этой фигуры четыре стороны, значит это не треугольник.",
          "C) Если студент усердно учится, он сдаёт. Ali не учился усердно, значит он провалит.",
          "D) У всех птиц есть перья. Пингвины — птицы, значит у пингвинов есть перья."
        ],
        mix: [
          "A) If a plant gets no water, it dies. This plant died, so it must have received no water.",
          "B) All triangles have three sides. This shape has four sides, so it is not a triangle.",
          "C) If a student studies hard, they pass. Ali did not study hard, so he will fail.",
          "D) Every bird has feathers. Penguins are birds, so penguins have feathers."
        ],
        en: [
          "A) If a plant gets no water, it dies. This plant died, so it must have received no water.",
          "B) All triangles have three sides. This shape has four sides, so it is not a triangle.",
          "C) If a student studies hard, they pass. Ali did not study hard, so he will fail.",
          "D) Every bird has feathers. Penguins are birds, so penguins have feathers."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — утверждение следствия (affirming the consequent): $A \\to B$, дано $B \\implies A$. Растение могло погибнуть от мороза или болезни, а не от нехватки воды.",
          mix: "A — affirming the consequent: $A \\to B$, дано $B \\implies A$; растение могло погибнуть от frost или болезни.",
          en: "A — affirming the consequent: from $A \\to B$ and $B$ it concludes $A$, yet the plant may have died of frost or disease rather than thirst."
        },
        distractors: {
          ru: [
            "B, D — логически верные дедукции (valid deductions).",
            "C — отрицание антецедента (denying the antecedent): $A \\to B, \\neg A \\implies \\neg B$, другая форма ошибки."
          ],
          mix: [
            "B, D — логически верные дедукции (valid deductions).",
            "C — denying the antecedent: $A \\to B, \\neg A \\implies \\neg B$, другая форма ошибки."
          ],
          en: [
            "B and D — valid deductions.",
            "C — denying the antecedent, $A \\to B$ with $\\neg A$ giving $\\neg B$, a different fallacy."
          ]
        }
      }
    }
  );
})();