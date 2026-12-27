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
      question: "A city council report states: 'After introducing a 30 km/h speed limit in three school zones, recorded minor collisions fell from 18 to 11 over twelve months, while average bus travel times rose by 45 seconds.'\nWhich headline is the MOST neutral and accurate summary of this finding?",
      options: [
        "A) Reckless drivers finally forced to slow down by heroic council speed limits",
        "B) Lower school-zone speed limits linked to fewer minor collisions and slightly longer bus times",
        "C) Catastrophic traffic delays caused by pointless new 30 km/h speed limits",
        "D) Speed limits completely eliminate all road accidents around local schools"
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — нейтральный, точный пересказ обоих фактов без эмоциональных прилагательных и преувеличений.",
        distractors: [
          "A, C — эмоционально окрашенные оценочные слова ('reckless', 'heroic', 'catastrophic', 'pointless').",
          "D — преувеличение ('completely eliminate all'), тогда как столкновения снизились с 18 до 11, а не до нуля."
        ]
      }
    },
    {
      id: "w5ct-q-2",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "easy",
      isMock: false,
      question: "A university survey found that 54% of first-year students prefer printed textbooks, 31% prefer digital e-books, and 15% have no preference.\nWhich statement reports these results WITHOUT bias or distortion?",
      options: [
        "A) Students overwhelmingly reject modern digital e-books in favour of paper.",
        "B) Just over half of surveyed first-year students reported preferring printed textbooks.",
        "C) Almost nobody in the university uses digital textbooks anymore.",
        "D) Printed textbooks are clearly superior for academic learning."
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — 54% — это действительно чуть больше половины ('just over half'), формулировка сухая и точная.",
        distractors: [
          "A, C — искажение цифр ('overwhelmingly reject', 'almost nobody', хотя 31% выбирают e-books).",
          "D — оценочное суждение ('superior'), которого нет в данных."
        ]
      }
    },
    {
      id: "w5ct-q-3",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "medium",
      isMock: true,
      question: "A museum notice says: 'Visitors may take photographs without flash in the main gallery, though tripods are not permitted for safety reasons.'\nWhich summary accurately reflects this policy?",
      options: [
        "A) Flash photography is strictly banned everywhere in the city.",
        "B) Photography is allowed in the main gallery provided no flash or tripod is used.",
        "C) The museum forbids all cameras because tripods block emergency exits.",
        "D) Visitors are encouraged to use tripods when taking photos without flash."
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — точно передаёт оба условия: съёмка в главном зале разрешена при отсутствии вспышки и штатива.",
        distractors: [
          "A — незаконное расширение масштаба ('everywhere in the city').",
          "C, D — прямо противоречат тексту объявления."
        ]
      }
    },

    // --- Data & Number Traps (3) ---
    {
      id: "w5ct-q-4",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: true,
      question: "In 2024, Company X reported 40 workplace injuries, while Company Y reported 120. A blogger wrote: 'Company Y is three times more dangerous to work for than Company X.'\nWhat crucial piece of information is missing before comparing safety?",
      options: [
        "A) The average age of managers in both companies",
        "B) The total number of employees (or hours worked) at each company",
        "C) Whether both companies operate in the same city",
        "D) The colour of the safety helmets used by workers"
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — абсолютные числа без знаменателя (per capita / на 1000 сотрудников) бессмысленны: если в Company Y работает в 6 раз больше людей, она на самом деле вдвое безопаснее.",
        distractors: [
          "A, C, D — не объясняют, как нормировать число травм (40 против 120)."
        ]
      }
    },
    {
      id: "w5ct-q-5",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: true,
      question: "A town's bus fare increased from 100 tenge to 150 tenge in January, and then fell by 20% in June.\nWhich statement about the fare is TRUE?",
      options: [
        "A) The fare in June is 130 tenge, which is 30% above the original price.",
        "B) The fare in June is 120 tenge, which is 20% above the original price.",
        "C) After a 50% rise and a 20% drop, the net change is a 30% increase.",
        "D) The fare returned to 100 tenge because the drop offset the rise."
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — 20% от новой базы 150 тг — это $0.2 \\times 150 = 30$ тг. Итоговая цена $150 - 30 = 120$ тг, что на 20% выше исходных 100 тг.",
        distractors: [
          "A, C — ошибка сложения процентов с разных баз ($+50\\% - 20\\% \\neq +30\\%$).",
          "D — арифметически неверно."
        ]
      }
    },
    {
      id: "w5ct-q-6",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: false,
      question: "Nine employees in a small startup earn 200,000 tenge per month each, and the founder earns 2,200,000 tenge per month. A job advert claims: 'Our average monthly pay is 400,000 tenge!'\nWhy can this figure mislead job applicants?",
      options: [
        "A) The mean is pulled up by one extreme outlier, whereas the typical (median) salary is 200,000 tenge.",
        "B) The company forgot to divide the total payroll by 10 employees.",
        "C) The founder's salary should never be counted as money.",
        "D) Median salaries are always higher than mean salaries."
      ],
      correctIndex: 0,
      explanation: {
        correct: "A — среднее арифметическое действительно $(9 \\cdot 200\\text{k} + 2200\\text{k})/10 = 400\\text{k}$, но 90% сотрудников получают ровно 200,000 тг (медиана = 200,000 тг).",
        distractors: [
          "B — деление выполнено верно ($4,000,000 / 10 = 400,000$).",
          "C, D — ложные утверждения."
        ]
      }
    },

    // --- Counterexamples & Criteria (2) ---
    {
      id: "w5ct-q-7",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "easy",
      isMock: true,
      question: "Claim: 'Every prime number greater than 2 ends in 1, 3, 7, or 9.'\nWhich number is a counterexample that disproves this claim?",
      options: ["A) 2", "B) 5", "C) 9", "D) 11", "E) 15"],
      correctIndex: 1,
      explanation: {
        correct: "B — число 5 простое, больше 2, но оканчивается на 5, а не на 1, 3, 7 или 9.",
        distractors: [
          "A — 2 не больше 2 (не подходит под условие 'greater than 2').",
          "C, E — 9 и 15 составные числа, не простые.",
          "D — 11 оканчивается на 1 (подтверждает, а не опровергает)."
        ]
      }
    },
    {
      id: "w5ct-q-8",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: true,
      question: "A scholarship committee ranks applicants using two rules in strict priority:\n1. First, choose the applicant with the higher test score.\n2. Only if test scores are tied, choose the applicant with more volunteer hours.\n\n• Amir: Score 88, 120 volunteer hours\n• Bella: Score 91, 10 volunteer hours\n• Daniyar: Score 91, 45 volunteer hours\n• Elena: Score 85, 200 volunteer hours\n\nWho receives the scholarship?",
      options: ["A) Amir", "B) Bella", "C) Daniyar", "D) Elena"],
      correctIndex: 2,
      explanation: {
        correct: "C — по правилу 1 максимальный балл 91 у Беллы и Данияра (Амир и Елена отсеиваются сразу). По правилу 2 при равенстве баллов сравниваем волонтёрство: $45 > 10$, побеждает Daniyar.",
        distractors: [
          "A, D — у них ниже балл теста, поэтому волонтёрские часы даже не рассматриваются."
        ]
      }
    },

    // --- Argument Structure (3) ---
    {
      id: "w5ct-q-9",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "medium",
      isMock: true,
      question: "City planners should replace the old downtown roundabout with traffic lights. Pedestrians currently struggle to cross safely during rush hour, and modern smart traffic lights can adjust to traffic flow automatically. Even though installation takes three weeks, long-term safety is far more important.\nWhat is the main conclusion of this argument?",
      options: [
        "A) Pedestrians currently struggle to cross safely during rush hour.",
        "B) Smart traffic lights adjust automatically to traffic flow.",
        "C) City planners should replace the old downtown roundabout with traffic lights.",
        "D) Installation of traffic lights takes three weeks."
      ],
      correctIndex: 2,
      explanation: {
        correct: "C — рекомендация ('should replace') в первом предложении; все остальные предложения — причины или уступки в её пользу.",
        distractors: [
          "A, B — причины (premises).",
          "D — уступка/контраргумент, который автор преодолевает."
        ]
      }
    },
    {
      id: "w5ct-q-10",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "medium",
      isMock: true,
      question: "In a university, students can graduate with Honours only if they maintain a GPA above 3.7 and complete a senior thesis. Zara graduated with Honours.\nWhich statement MUST be true?",
      options: [
        "A) Zara completed a senior thesis.",
        "B) Every student with a GPA above 3.7 graduates with Honours.",
        "C) Zara never received a grade below B in any course.",
        "D) Most students at the university complete a senior thesis."
      ],
      correctIndex: 0,
      explanation: {
        correct: "A — 'only if A and B' означает, что A и B — необходимые условия. Раз Зара получила Honours, она точно выполнила оба условия, включая дипломную работу.",
        distractors: [
          "B — путаница необходимого и достаточного условия ('only if' не означает 'if').",
          "C, D — не следуют из текста."
        ]
      }
    },
    {
      id: "w5ct-q-11",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "hard",
      isMock: false,
      question: "Nadia: 'Schools should stop assigning homework to primary students, because young children need evening rest and family time to develop well.'\nArman: 'I agree that rest and family time matter for children's development. Yet short, 15-minute reading tasks at home build lifelong study habits without ruining evening rest.'\n\nWhat do Nadia and Arman disagree on?",
      options: [
        "A) Whether evening rest is important for young children.",
        "B) Whether family time contributes to child development.",
        "C) Whether primary schools should eliminate all homework.",
        "D) Whether 15 minutes is shorter than an hour."
      ],
      correctIndex: 2,
      explanation: {
        correct: "C — оба согласны насчёт важности отдыха и семьи, но Надя требует полностью отменить домашние задания, а Арман защищает короткое чтение на 15 минут.",
        distractors: [
          "A, B — пункты, по которым они прямо соглашаются."
        ]
      }
    },

    // --- Assumptions (4) ---
    {
      id: "w5ct-q-12",
      subject: "CT",
      topic: "Assumptions",
      difficulty: "medium",
      isMock: true,
      question: "A chemical called MTC is used in some household glues, and exposure to MTC can trigger asthma. To cut the nation's asthma rate in half, the government plans to ban all products containing MTC.\nThe government's plan depends on which assumption?",
      options: [
        "A) MTC is the only chemical ever used in household glues.",
        "B) Exposure to MTC is responsible for at least half of all asthma cases in the country.",
        "C) Manufacturers will happily switch to safer glue formulas.",
        "D) Dust mites and pet hair never cause asthma."
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — если на долю MTC приходится меньше половины случаев астмы (например, только 10%), то даже полный запрет MTC не сможет сократить уровень астмы вдвое.",
        distractors: [
          "A, D — слишком категоричные утверждения, не нужные для вывода.",
          "C — настроение производителей не влияет на достижение цели при запрете."
        ]
      }
    },
    {
      id: "w5ct-q-13",
      subject: "CT",
      topic: "Assumptions",
      difficulty: "medium",
      isMock: true,
      question: "Two genes, BRCA1 and BRCA2, are linked to hereditary breast cancer. Therefore, to reduce the annual number of mammogram screenings across the population, all women should be tested for these two genes.\nWhich assumption is required for this argument?",
      options: [
        "A) Every woman tested will be found to carry at least one of the two genes.",
        "B) At least some women who test negative for both genes will subsequently undergo mammograms less frequently.",
        "C) Genetic testing is completely free for all hospitals.",
        "D) Researchers have not discovered any other genes linked to cancer."
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — тест отрицания: если даже после генетического теста женщины продолжат делать маммографию с прежней частотой, ежегодное число скринингов не снизится.",
        distractors: [
          "A — противоречит идее снижения числа тестов.",
          "C — цена не влияет на логику снижения количества процедур."
        ]
      }
    },
    {
      id: "w5ct-q-14",
      subject: "CT",
      topic: "Assumptions",
      difficulty: "hard",
      isMock: true,
      question: "The Smithtown Theatre, which currently stages classic plays, plans an expansion that will double both its seating capacity and its operating costs. The theatre is only slightly profitable today. Since all current ticket-buyers live in Smithtown and the town's population is not growing, the expansion will lose money.\nWhich fact, if true, would MOST seriously weaken this prediction?",
      options: [
        "A) A new cinema multiplex is planning to open in Smithtown next year.",
        "B) Theatre snacks and drinks account for a large share of current revenue.",
        "C) The larger stage will allow the theatre to host popular touring shows that attract visitors from neighbouring towns.",
        "D) Many longtime residents enjoy classic plays."
      ],
      correctIndex: 2,
      explanation: {
        correct: "C — прогноз строится на допущении, что зрители будут приходить только из самого Смиттауна. Если расширение привлечёт публику из соседних городов, доходы могут вырасти сильнее расходов.",
        distractors: [
          "A — конкуренция со стороны кинотеатра только усиливает вывод об убыточности.",
          "B, D — не решают проблему ограниченного числа зрителей при удвоении расходов."
        ]
      }
    },
    {
      id: "w5ct-q-15",
      subject: "CT",
      topic: "Assumptions",
      difficulty: "medium",
      isMock: false,
      question: "When financial magazines begin predicting a recession, consumers cut back on luxury spending. Thus, the perceived threat of a recession makes shoppers less willing to buy non-essential items.\nWhich assumption does this argument rely on?",
      options: [
        "A) Everyone agrees on which items count as luxuries.",
        "B) Financial magazines are never wrong about economic forecasts.",
        "C) Consumer perception of a recession threat increases when financial magazines predict one.",
        "D) Most shoppers read at least three financial magazines every week."
      ],
      correctIndex: 2,
      explanation: {
        correct: "C — мостик между посылкой ('журналы предсказывают рецессию') и выводом ('ощущаемая угроза рецессии снижает траты'): прогнозы журналов действительно усиливают ощущение угрозы у покупателей.",
        distractors: [
          "A, B, D — необязательные преувеличения."
        ]
      }
    },

    // --- Evaluating Evidence (3) ---
    {
      id: "w5ct-q-16",
      subject: "CT",
      topic: "Evaluating Evidence",
      difficulty: "medium",
      isMock: true,
      question: "An environmental group wants to pressure Bando Inc. to stop polluting. Because light bulbs represent Bando's highest sales volume (most units sold), the group argues that boycotting light bulbs will inflict the greatest damage on Bando's profits.\nThe reasoning is flawed because it fails to consider whether:",
      options: [
        "A) other companies also produce light bulbs without polluting.",
        "B) light bulbs generate a smaller share of Bando's total profit than some lower-volume, higher-margin products.",
        "C) consumers care about atmospheric pollution.",
        "D) boycotts are always illegal in some regions."
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — объём продаж в штуках (sales volume) не равен прибыли (profit)! Лампочки могут быть дешёвыми с мизерной маржой, а основную прибыль компании приносит другой товар.",
        distractors: [
          "A, C, D — не бьют в логический разрыв между 'sales volume' и 'profits'."
        ]
      }
    },
    {
      id: "w5ct-q-17",
      subject: "CT",
      topic: "Evaluating Evidence",
      difficulty: "medium",
      isMock: true,
      question: "A factory switches to a new assembly method that cuts production time per unit by 30%. The manager claims: 'This new method will significantly reduce our manufacturing costs.'\nWhich question is MOST important to evaluate the manager's claim?",
      options: [
        "A) How many colours does the finished product come in?",
        "B) Does the faster method increase defect rates or require expensive new materials that offset time savings?",
        "C) Did the previous factory manager retire last year?",
        "D) Which competitor invented the older assembly method?"
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — экономия времени не гарантирует экономии денег, если растут брак, переделка или стоимость материалов/оборудования.",
        distractors: [
          "A, C, D — не связаны с себестоимостью производства."
        ]
      }
    },
    {
      id: "w5ct-q-18",
      subject: "CT",
      topic: "Evaluating Evidence",
      difficulty: "medium",
      isMock: false,
      question: "Two-dimensional (2D) QR codes can store ten times more information than traditional one-dimensional (1D) barcodes and cost no more to print. Yet most warehouses still use 1D barcodes.\nWhich statement, if true, BEST explains this discrepancy?",
      options: [
        "A) Some consumers can scan 2D codes using smartphone cameras.",
        "B) Printing 2D codes is actually cheaper than printing 1D barcodes.",
        "C) 1D barcodes remain readable even when partially scratched or dirty, whereas damaged 2D codes often fail to scan.",
        "D) Smartphone sales have grown rapidly over the past decade."
      ],
      correctIndex: 2,
      explanation: {
        correct: "C — объясняет парадокс: несмотря на большую ёмкость QR-кодов, традиционные 1D-штрихкоды практичнее на складах из-за устойчивости к повреждениям.",
        distractors: [
          "A, B — наоборот, делают QR-коды ещё привлекательнее и только усиливают парадокс."
        ]
      }
    },

    // --- Causal Flaws (2) ---
    {
      id: "w5ct-q-19",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: true,
      question: "Tiredness among Grade 11 students rises every November. A teacher says: 'It is caused by the November practice exams.' The school director says: 'No, it is caused by the darker mornings.'\nIf the school director is right, what would we MOST expect to find?",
      options: [
        "A) Tiredness rises only among Grade 11 students taking practice exams.",
        "B) Tiredness also rises in November among younger students who have no practice exams.",
        "C) Tiredness disappears as soon as practice exams finish, even though mornings remain dark.",
        "D) Students who study longest feel the most tired."
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — если причина в тёмном утре (общий фактор для всей школы), то усталость должна расти и у младших классов, у которых нет пробных экзаменов.",
        distractors: [
          "A, C — наоборот, подтверждают правоту учителя, а не директора."
        ]
      }
    },
    {
      id: "w5ct-q-20",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: true,
      question: "A study shows that life expectancy in Western countries is much higher today than 80 years ago, and average body weight is also much higher. A blogger concludes: 'Higher body weight increases human life expectancy.'\nWhat is the main flaw in this reasoning?",
      options: [
        "A) It assumes two trends occurring over the same period must have a cause-and-effect link, ignoring other factors such as modern medicine.",
        "B) It relies on data from only one person.",
        "C) It proves that body weight actually reduces life expectancy.",
        "D) It ignores the fact that people 80 years ago had no smartphones."
      ],
      correctIndex: 0,
      explanation: {
        correct: "A — классическая ошибка смешения корреляции во времени с причинностью (оба показателя выросли из-за третьего фактора — медицины, санитарии, питания).",
        distractors: [
          "B, C, D — не описывают логическую ошибку аргумента."
        ]
      }
    },

    // --- Sampling & Controls (2) ---
    {
      id: "w5ct-q-21",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: true,
      question: "Doctors let each patient with a chest infection choose whether to take a new antibiotic. Patients who chose the drug recovered more often, though they tended to have milder symptoms initially.\nWhich finding would BEST show that the drug itself helped?",
      options: [
        "A) Patients who took the drug reported feeling happier with their doctor.",
        "B) Most patients who recovered had chosen to take the drug.",
        "C) Among patients with equally severe symptoms, those taking the drug still recovered more often.",
        "D) The drug was cheaper to manufacture than older antibiotics."
      ],
      correctIndex: 2,
      explanation: {
        correct: "C — устраняет смещение выборки (сравнение равных по тяжести пациентов).",
        distractors: [
          "A, D — не доказывают медицинскую эффективность.",
          "B — просто повторяет исходное смещённое наблюдение."
        ]
      }
    },
    {
      id: "w5ct-q-22",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: false,
      question: "A magazine asks readers to mail in a postcard answering whether they support higher fines for littering. 88% of returned postcards say 'Yes'. The editor claims: '88% of all citizens support higher fines.'\nWhy is this conclusion unreliable?",
      options: [
        "A) The people who bother mailing in postcards are a self-selected group with stronger opinions than the general public.",
        "B) 88% is too close to 50% to draw any conclusion.",
        "C) Postcards are slightly smaller than standard letters.",
        "D) Nobody cares about littering in modern cities."
      ],
      correctIndex: 0,
      explanation: {
        correct: "A — добровольный отклик (voluntary response / self-selection bias) искажает выборку: пишут в основном самые недовольные или активисты.",
        distractors: [
          "B, C, D — неверны по сути."
        ]
      }
    },

    // --- Formal Logic & Logic Puzzles (3) ---
    {
      id: "w5ct-q-23",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: true,
      question: "In a class of 24 students, at least 16 study French and at least 14 study German. Every student studies at least one of these two languages.\nHow many students study BOTH French and German?",
      options: [
        "A) Exactly 6",
        "B) At most 6",
        "C) At least 6",
        "D) At least 8",
        "E) Exactly 10"
      ],
      correctIndex: 2,
      explanation: {
        correct: "C — минимальное пересечение: $16 + 14 - 24 = 6$. Но поскольку сказано 'at least 16' и 'at least 14', изучать оба языка могут 6 или более человек ('At least 6').",
        distractors: [
          "A — 'exactly 6' было бы верно только при 'exactly 16' и 'exactly 14'."
        ]
      }
    },
    {
      id: "w5ct-q-24",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: true,
      question: "Genuine banknotes always have unique serial numbers. Two banknotes found in a cash register share the exact same serial number.\nAssuming the first statement is true, which conclusion MUST follow?",
      options: [
        "A) Both banknotes are definitely counterfeit.",
        "B) At least one of the two banknotes is not genuine.",
        "C) The cashier printed the banknotes.",
        "D) All banknotes in the register are counterfeit."
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — одна купюра может быть настоящей, а вторая — её копией/подделкой, но обе сразу настоящими быть не могут ('at least one is not genuine').",
        distractors: [
          "A, D — слишком сильные выводы (одна из двух может быть подлинной)."
        ]
      }
    },
    {
      id: "w5ct-q-25",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "hard",
      isMock: true,
      question: "Trams run along a coastal route between Whitesea and Greylake at regular intervals. The journey takes exactly 1 hour in each direction. A driver leaves Whitesea and during his 1-hour trip to Greylake passes 6 trams coming in the opposite direction (not counting trams at the terminals).\nIf trams leave Greylake at regular intervals throughout the day, how often does a tram depart from Greylake?",
      options: [
        "A) Every 10 minutes",
        "B) Every 12 minutes",
        "C) Every 15 minutes",
        "D) Every 20 minutes",
        "E) Every 30 minutes"
      ],
      correctIndex: 3,
      explanation: {
        correct: "D — в момент выезда из Whitesea на линии уже находятся трамваи, вышедшие из Greylake в течение предыдущего 1 часа. За час пути встретятся также трамваи, вышедшие из Greylake в течение следующего 1 часа (кроме крайних). Итого 6 интервалов (или 6 трамваев) за 2 часа = 120 минут $\\implies 120 / 6 = 20$ минут. (Классическая задача из Cambridge Thinking Skills!).",
        distractors: [
          "A — разделили 60 минут на 6 вместо 120 минут на 6."
        ]
      }
    },

    // --- TSA Mixed: Problem Solving & Parallel Logic (3) ---
    {
      id: "w5ct-q-26",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "medium",
      isMock: true,
      question: "Luiz and Bianca are brother and sister going to the same school. Luiz walks 900 m along a footpath at 1.5 m/s. Bianca cycles 1.5 km along the roads at 5 m/s. They both plan to arrive at school at 8:55 a.m.\nWho must leave home first, and by how much?",
      options: [
        "A) Bianca, by 5 minutes",
        "B) Luiz, by 5 minutes",
        "C) They leave at the same time",
        "D) Bianca, by 10 minutes",
        "E) Luiz, by 10 minutes"
      ],
      correctIndex: 1,
      explanation: {
        correct: "B — время Луиза: $900 / 1.5 = 600$ секунд = 10 минут. Время Бьянки: $1500 / 5 = 300$ секунд = 5 минут. Значит, Луиз должен выйти на $10 - 5 = 5$ минут раньше.",
        distractors: [
          "E — перепутали время пути Луиза с разницей во времени."
        ]
      }
    },
    {
      id: "w5ct-q-27",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "hard",
      isMock: true,
      question: "A student plans a 5-day study schedule (Monday to Friday) covering three subjects: Math, Physics, and History.\n• Each day covers exactly one subject.\n• Math is studied on two non-consecutive days.\n• History is studied on Friday.\n• Physics is studied on Tuesday and on one other day.\n\nOn which day MUST Math be studied?",
      options: [
        "A) Monday",
        "B) Tuesday",
        "C) Wednesday",
        "D) Thursday",
        "E) Friday"
      ],
      correctIndex: 0,
      explanation: {
        correct: "A — Пт = History, Вт = Physics. Остаются Пн, Ср, Чт для двух дней Math и одного дня Physics. Так как дни Math не могут идти подряд (не могут быть Ср+Чт), математика обязана быть в Пн (и ещё раз в Ср или Чт)!",
        distractors: [
          "C, D — математика может быть либо в Ср, либо в Чт, но в Пн она стоит при любом раскладе."
        ]
      }
    },
    {
      id: "w5ct-q-28",
      subject: "CT",
      topic: "TSA Mixed",
      difficulty: "hard",
      isMock: true,
      question: "Whenever a city introduces free public Wi-Fi in parks, park attendance rises. Park attendance rose sharply this summer, so the city must have introduced free Wi-Fi in the parks.\nWhich argument commits the EXACT same logical flaw?",
      options: [
        "A) If a plant gets no water, it dies. This plant died, so it must have received no water.",
        "B) All triangles have three sides. This shape has four sides, so it is not a triangle.",
        "C) If a student studies hard, they pass. Ali did not study hard, so he will fail.",
        "D) Every bird has feathers. Penguins are birds, so penguins have feathers."
      ],
      correctIndex: 0,
      explanation: {
        correct: "A — утверждение следствия ($A \\to B$, дано $B \\implies A$). Растение могло погибнуть от мороза или болезни, а не от нехватки воды.",
        distractors: [
          "B, D — логически верные дедукции.",
          "C — отрицание антецедента ($A \\to B, \\neg A \\implies \\neg B$), другая форма ошибки."
        ]
      }
    }
  );
})();
