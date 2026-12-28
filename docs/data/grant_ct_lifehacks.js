/* ============================================================
   data/grant_ct_lifehacks.js — Матрица лайфхаков + усиление CT (на 100% и грант)
   3 урока-шпаргалки со схемами "Увидел -> Делай" + 20 задач с подробными разборами (ru / mix / en)
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  D.lessons.push(...[
  {
    "id": "gcl-lesson-1",
    "subject": "CT",
    "topic": "Tone & Neutrality",
    "title": {
      "ru": "Детектор фальши: факт vs мнение, маркеры перекоса и чек-лист RAVEN",
      "mix": "Bias Detector: Fact vs Opinion, Loaded Words & RAVEN Checklist",
      "en": "Bias Detector: Fact vs Opinion, Loaded Words & RAVEN Checklist"
    },
    "summary": {
      "ru": "Как за 10 секунд отличить нейтральный отчёт от скрытой пропаганды и проверить надёжность любого источника по 5 буквам RAVEN.",
      "mix": "How to spot loaded language, separate fact from opinion, and score source credibility in 10 seconds using RAVEN.",
      "en": "How to spot loaded language, separate fact from opinion, and score source credibility in 10 seconds using RAVEN."
    },
    "readTime": "8 мин",
    "sections": [
      {
        "title": {
          "ru": "Три стоп-сигнала необъективности (Tone & Bias)",
          "mix": "3 Red Flags of Bias",
          "en": "3 Red Flags of Bias"
        },
        "content": {
          "ru": "<ul><li><strong>Оценочные прилагательные и наречия:</strong> слова вроде <em>unacceptable, reckless, disastrous, clearly, obviously, proven beyond doubt</em> сразу выдают мнение автора, даже если рядом стоят цифры.</li><li><strong>Выборочное цитирование (Cherry-picking):</strong> приводятся только плюсы одной стороны и ни одного контраргумента или ограничения.</li><li><strong>Подмена вопроса «как есть» на «как должно быть»:</strong> фразы с <em>should, must, ought to</em> — это уже не факт, а рекомендация (ценностное суждение).</li></ul>",
          "mix": "<ul><li><strong>Loaded / evaluative words:</strong> <em>unacceptable, reckless, disastrous, obviously, proven</em> signal opinion even next to statistics.</li><li><strong>Cherry-picking:</strong> presenting only one side's gains with zero mention of trade-offs or counter-evidence.</li><li><strong>Normative shift:</strong> <em>should, must, ought to</em> turn a factual report into a value judgement.</li></ul>",
          "en": "<ul><li><strong>Loaded language:</strong> words like <em>unacceptable, reckless, disastrous, obviously</em> signal bias even when paired with numbers.</li><li><strong>Cherry-picking:</strong> citing only supporting examples while omitting trade-offs or counter-evidence.</li><li><strong>Normative shift:</strong> <em>should, must, ought to</em> signal a recommendation rather than a verifiable fact.</li></ul>"
        }
      },
      {
        "title": {
          "ru": "Мнемоника RAVEN для оценки надёжности свидетеля / источника",
          "mix": "The RAVEN Checklist for Source Credibility",
          "en": "The RAVEN Checklist for Source Credibility"
        },
        "content": {
          "ru": "<ul><li><strong>R — Reputation:</strong> репутация точности и честности (научный журнал &gt; анонимный блог).</li><li><strong>A — Ability to observe:</strong> видел сам (eyewitness) или пересказывает чужие слова (hearsay)?</li><li><strong>V — Vested interest:</strong> есть ли финансовая или карьерная выгода исказить правду (продавец, спонсор, политик)?</li><li><strong>E — Expertise:</strong> эксперт именно в этой узкой области (физик не эксперт в истории искусства)?</li><li><strong>N — Neutrality:</strong> подаёт факты спокойно или продавливает одну позицию?</li><li><strong>Ловушка экзамена:</strong> если два свидетеля заранее <em>общались или сговорились</em>, их совпадение НЕ усиливает, а <strong>снижает</strong> надёжность!</li></ul>",
          "mix": "<ul><li><strong>R — Reputation:</strong> track record for accuracy.</li><li><strong>A — Ability to observe:</strong> firsthand eyewitness vs secondhand hearsay.</li><li><strong>V — Vested interest:</strong> financial, political, or reputational incentive to bias results.</li><li><strong>E — Expertise:</strong> qualified in this specific field.</li><li><strong>N — Neutrality:</strong> balanced tone without taking sides.</li><li><strong>Exam trap:</strong> if two witnesses <em>conferred</em> beforehand, agreement WEAKENS rather than strengthens credibility!</li></ul>",
          "en": "<ul><li><strong>R — Reputation:</strong> track record for accuracy.</li><li><strong>A — Ability to observe:</strong> firsthand eyewitness vs secondhand hearsay.</li><li><strong>V — Vested interest:</strong> financial, political, or reputational incentive to slant the truth.</li><li><strong>E — Expertise:</strong> qualified in this exact domain.</li><li><strong>N — Neutrality:</strong> balanced presentation.</li><li><strong>Exam trap:</strong> if two witnesses <em>conferred</em> before testifying, their matching stories WEAKEN credibility!</li></ul>"
        }
      },
      {
        "title": {
          "ru": "Мостик темы: тон формулировки vs надёжность источника — два разных навыка",
          "mix": "Мостик темы: тон формулировки vs надёжность источника — когда какой чип активен",
          "en": "The bridge: wording tone vs source credibility — two different skills"
        },
        "content": {
          "ru": "<p>Вопрос «о предвзятости» может быть про два разных места. Сначала определи, что спрашивает задание, — и только потом запускай чек-лист:</p><ul><li><strong>«Как сказано?» — тон формулировки (Wording / Tone).</strong> Активен, когда вопрос про <em>wording</em> варианта ответа, заголовок, резюме или «most neutral / least biased option». Здесь работает <strong>словарь красных флагов</strong> (оценочные слова, cherry-picking, should/must): предвзятость живёт <em>внутри самого предложения</em>.</li><li><strong>«Кому веришь?» — надёжность источника (Source Credibility).</strong> Активен, когда вопрос про <em>свидетеля, исследование, рекламодателя или силу доказательства</em>. Здесь работает <strong>RAVEN</strong>: предвзятость живёт в <em>источнике</em> информации, а само предложение может быть идеально нейтральным.</li></ul><p>Оба навыка в тесте называются «bias», но чип активен только один. Правило: <strong>сначала читай вопрос</strong>. «Which option is most neutral?» — тон. «Which source is the most reliable / what weakens the claim?» — RAVEN. Главная интуитивная ошибка — проверять тон там, где просят оценить источник, и наоборот.</p>",
          "mix": "<p>Один и тот же вопрос «о предвзятости» может быть про два разных места. Сначала определи, что спрашивает задание, — и только потом запускай чек-лист:</p><ul><li><strong>«Как сказано?» — тон формулировки (Wording / Tone).</strong> Активен, когда вопрос про <em>wording</em> варианта ответа, заголовок (headline), резюме (summary) или «most neutral / least biased option». Здесь работает <strong>словарь красных флагов</strong> (Loaded words, Cherry-picking, should/must): предвзятость живёт <em>внутри самого предложения</em>.</li><li><strong>«Кому веришь?» — надёжность источника (Source Credibility).</strong> Активен, когда вопрос про <em>свидетеля, исследование, рекламодателя или силу доказательства</em>. Здесь работает <strong>RAVEN</strong>: предвзятость живёт в <em>источнике</em> информации, а само предложение может быть идеально нейтральным.</li></ul><p>Оба навыка называются «bias», но чип активен только один. Правило: <strong>сначала читай вопрос</strong>. «Which option is most neutral?» — тон. «Which source is the most reliable / what weakens the claim?» — RAVEN. Интуитивная ошибка — проверять тон там, где просят оценить источник, и наоборот.</p>",
          "en": "<p>A question about 'bias' can be about two different places. Decide what the task asks first — and only then run the right checklist:</p><ul><li><strong>'How is it said?' — the tone of the wording.</strong> Active when the question is about an option's <em>wording</em>, a headline, a summary, or the most neutral / least biased choice. Run the <strong>red-flag word bank</strong> (loaded words, cherry-picking, should/must): the bias lives <em>inside the sentence itself</em>.</li><li><strong>'Whom do you believe?' — source credibility.</strong> Active when the question is about a <em>witness, a study, an advertiser, or the strength of the evidence</em>. Run <strong>RAVEN</strong>: the bias lives in the <em>source</em> of the information, while the sentence itself may be perfectly neutral.</li></ul><p>Both skills are called 'bias' in the test, but only one chip is active at a time. The rule: <strong>read the question first</strong>. 'Which option is most neutral?' — tone. 'Which source is the most reliable, or what weakens the claim?' — RAVEN. The intuition trap is checking tone where a source must be judged, or the reverse.</p>"
        }
      },
      {
        "title": {
          "ru": "Разобранный пример: скорим источник по всем пяти буквам RAVEN",
          "mix": "Worked example: скорим источник по всем пяти буквам RAVEN",
          "en": "Worked example: scoring a source letter by letter with RAVEN"
        },
        "content": {
          "ru": "<p><strong>Кейс:</strong> журнал «Здоровье» печатает рекламу витаминного напитка. Знаменитая певица, получившая гонорар от бренда, заявляет: «Напиток даёт 100% защиту от простуды». Пройдём пять букв подряд:</p><ul><li><strong>R — Reputation:</strong> журнал зарабатывает на рекламе, а не на медицинской редакции — репутация точности слабая.</li><li><strong>A — Ability to observe:</strong> певица пила напиток сама, но один человек — не исследование, и «эффект» она наблюдает только на себе — слабо.</li><li><strong>V — Vested interest:</strong> гонорар от производителя — прямая выгода рекламировать, правда ли это.</li><li><strong>E — Expertise:</strong> сценические успехи не делают её иммунологом — экспертности в этой области нет.</li><li><strong>N — Neutrality:</strong> восторженный отзыв без единого «но» — позиция продаётся, а не обсуждается.</li></ul><p><strong>Вердикт:</strong> ноль из пяти букв в плюс — источник ненадёжен, заявлению нужно независимое подтверждение. Тонкость: сама фраза может звучать даже «фактово» (целых 100%!), но RAVEN судит не о словах, а о том, <em>кто</em> их говорит. В терминах мостика выше — это чип «кому веришь».</p>",
          "mix": "<p><strong>Кейс:</strong> журнал «Здоровье» печатает рекламу витаминного напитка. Знаменитая певица, получившая гонорар (paid fee) от бренда, заявляет: «Напиток даёт 100% защиту от простуды». Пройдём пять букв RAVEN подряд:</p><ul><li><strong>R — Reputation:</strong> журнал зарабатывает на рекламе, а не на medical editorial board — reputation точности слабая.</li><li><strong>A — Ability to observe:</strong> певица пила напиток сама, но один человек — не study, и «эффект» она наблюдает только на себе — слабо.</li><li><strong>V — Vested interest:</strong> гонорар от производителя — прямая выгода рекламировать, правда ли это.</li><li><strong>E — Expertise:</strong> сценические успехи не делают её иммунологом — expertize в этой области нет.</li><li><strong>N — Neutrality:</strong> восторженный review без единого «но» — позиция продаётся, а не обсуждается.</li></ul><p><strong>Вердикт (verdict):</strong> ноль из пяти букв в плюс — источник unreliable, заявлению нужно независимое подтверждение. Тонкость: сама фраза может звучать «фактово» (целых 100%!), но RAVEN судит не о словах, а о том, <em>кто</em> их говорит — это чип «кому веришь» (source credibility).</p>",
          "en": "<p><strong>The case:</strong> a health magazine prints an advert for a vitamin drink. A famous singer, paid a fee by the brand, claims: 'The drink gives 100% protection against winter colds.' Run the five letters in order:</p><ul><li><strong>R — Reputation:</strong> the magazine earns from adverts, not from a medical editorial board — a weak track record for accuracy.</li><li><strong>A — Ability to observe:</strong> the singer tried the drink herself, but one person is not a study, and she observed the effect only in herself — weak.</li><li><strong>V — Vested interest:</strong> a fee from the manufacturer — a direct incentive to advertise whether or not it is true.</li><li><strong>E — Expertise:</strong> stage success does not make her an immunologist — no expertise in this field.</li><li><strong>N — Neutrality:</strong> a glowing review without a single 'but' — a position is being sold, not examined.</li></ul><p><strong>Verdict:</strong> zero of the five letters score positive — the source is unreliable, and the claim needs independent confirmation. The subtlety: the sentence may even sound factual ('a whole 100%!'), but RAVEN judges not the words but <em>who</em> speaks them. In the bridge's terms, this is the 'whom do you believe' chip.</p>"
        }
      },
      {
        "title": {
          "ru": "Разобранный пример: cherry-picking, проверенный арифметикой",
          "mix": "Worked example: Cherry-picking, проверенный арифметикой",
          "en": "Worked example: cherry-picking checked arithmetically"
        },
        "content": {
          "ru": "<p><strong>Кейс:</strong> отчёт завода гласит: «Выбросы сокращены на 15% за год — мы лидер экологической ответственности». Ни слова о том, что выпуск продукции за тот же год упал на 30%. Проверим арифметикой: возьми прошлый год за 100 — так проще всего.</p><ul><li>Выбросы: было $100$, стало меньше на 15%: $100 \\times 0.85 = 85$.</li><li>Выпуск: было $100$ единиц, упал на 30%: $100 \\times 0.70 = 70$ единиц.</li><li>Выбросы на единицу продукции: $\\frac{85}{70} \\approx 1.21$ — на $\\approx 21\\%$ больше, чем годом раньше.</li></ul><p><strong>Вердикт:</strong> $\\frac{0.85}{0.70} > 1$ — удельные выбросы выросли, хотя заголовок говорит «сократили». Отчёт показал числитель и спрятал знаменатель: это и есть <strong>cherry-picking</strong> в чистом виде. Правило: услышал процент по одному числу — найди второе число и посчитай отношение, а не верь слову «сократили».</p>",
          "mix": "<p><strong>Кейс:</strong> отчёт завода гласит: «Выбросы сокращены на 15% за год — мы лидер экологической ответственности». Ни слова о том, что output (выпуск продукции) за тот же год упал на 30%. Проверим арифметикой: возьми прошлый год за 100.</p><ul><li>Emissions (выбросы): было $100$, стало меньше на 15%: $100 \\times 0.85 = 85$.</li><li>Output (выпуск): было $100$ единиц, упал на 30%: $100 \\times 0.70 = 70$ единиц.</li><li>Выбросы на единицу продукции: $\\frac{85}{70} \\approx 1.21$ — на $\\approx 21\\%$ больше, чем годом раньше.</li></ul><p><strong>Вердикт:</strong> $\\frac{0.85}{0.70} > 1$ — удельные выбросы выросли, хотя headline говорит «сократили». Отчёт показал numerator (числитель) и спрятал denominator (знаменатель): это и есть <strong>cherry-picking</strong> в чистом виде. Правило: услышал процент по одному числу — найди второе число и посчитай отношение, а не верь слову «сократили».</p>",
          "en": "<p><strong>The case:</strong> a factory report states: 'Emissions were cut by 15% over the year — we are an environmental leader.' Not a word about total output falling by 30% in the same year. Check it arithmetically: set last year to 100, the easiest base.</p><ul><li>Emissions: $100$ before, down 15%: $100 \\times 0.85 = 85$.</li><li>Output: $100$ units before, down 30%: $100 \\times 0.70 = 70$ units.</li><li>Emissions per unit of output: $\\frac{85}{70} \\approx 1.21$ — about $21\\%$ <strong>higher</strong> than a year ago.</li></ul><p><strong>Verdict:</strong> $\\frac{0.85}{0.70} > 1$ — per-unit emissions rose even though the headline says 'cut'. The report showed the numerator and hid the denominator: that is <strong>cherry-picking</strong> in pure form. The rule: on hearing a percentage about one number, find the second number and compute the ratio — do not trust the word 'cut'.</p>"
        }
      },
      {
        "title": {
          "ru": "Правило масштаба: сверяй масштаб утверждения с текстом (ловушка «везде»)",
          "mix": "Правило масштаба: сверяй масштаб утверждения с текстом (ловушка «везде»)",
          "en": "The scale rule: match the claim's scope to the text (the 'everywhere' trap)"
        },
        "content": {
          "ru": "<p><strong>Правило:</strong> у каждого утверждения есть масштаб — слова «некоторые», «большинство», «все». Перед выбором варианта сверяй квантор варианта с тем, что реально сказано в тексте:</p><ul><li>«некоторые / ряд / иногда» — только часть;</li><li>«большинство / как правило» — больше половины;</li><li>«все / везде / всегда / никогда» — весь текст без единого исключения.</li></ul><p><strong>Мини-пример (ловушка «запрещена везде»):</strong> текст: «В большинстве музеев города смартфоны можно включать; лишь в одном музее они запрещены».</p><ul><li>❌ «В музеях города смартфоны запрещены везде» — масштаб шире данных: один музей превратился во «везде» (over-generalisation).</li><li>✅ «В большинстве музеев города смартфоны разрешены» — масштаб совпал.</li></ul><p>Утверждение <strong>переобобщено (over-generalised)</strong>, если его слово масштаба шире данных. Это отдельный чип от тона: текст может быть написан идеально нейтрально, а вариант ответа — всё равно слишком широким.</p>",
          "mix": "<p><strong>Правило:</strong> у каждого утверждения есть масштаб — слова «некоторые», «большинство», «все». Перед выбором варианта сверяй квантор (quantifier) варианта с тем, что реально сказано в тексте:</p><ul><li>«some / a number of / occasionally» — только часть;</li><li>«most / as a rule» — больше половины;</li><li>«all / everywhere / always / never» — весь текст без единого исключения.</li></ul><p><strong>Мини-пример (ловушка «запрещена везде»):</strong> текст: «В большинстве музеев города смартфоны можно включать; лишь в одном музее они запрещены».</p><ul><li>❌ «В музеях города смартфоны запрещены везде» — масштаб шире данных: один музей превратился во «везде» (over-generalisation).</li><li>✅ «В большинстве музеев города смартфоны разрешены» — масштаб совпал.</li></ul><p>Утверждение <strong>over-generalised</strong> (переобобщено), если его слово масштаба шире данных. Это отдельный чип от тона: текст может быть нейтральным, а вариант ответа — всё равно слишком широким.</p>",
          "en": "<p><strong>The rule:</strong> every claim has a scope — the words 'some', 'most', 'all'. Before choosing an option, match its quantifier against what the text actually says:</p><ul><li>'some / a number of / occasionally' — only part of it;</li><li>'most / as a rule' — more than half;</li><li>'all / everywhere / always / never' — the whole text, without a single exception.</li></ul><p><strong>Mini example (the 'banned everywhere' trap):</strong> the text says: 'In most of the city's museums phones may be switched on; in only one museum are they banned.'</p><ul><li>❌ 'In the city's museums phones are banned everywhere' — the scope is wider than the data: one museum has become 'everywhere' (over-generalisation).</li><li>✅ 'In most of the city's museums phones are allowed' — the scope matches.</li></ul><p>A claim is <strong>over-generalised</strong> when its quantifier is wider than the evidence. This is a separate chip from tone: a text can be written perfectly neutrally while an option is still too broad.</p>"
        }
      },
      {
        "title": {
          "ru": "Перекос чисел: как проценты превращаются в «подавляющее большинство»",
          "mix": "Перекос чисел: проценты, которые выдают «подавляющим большинством»",
          "en": "Numeric skew: percentages dressed up as an 'overwhelming majority'"
        },
        "content": {
          "ru": "<p><strong>Правило:</strong> перекос прячется не только в оценочных словах, но и в самих числах. Примерная шкала слов-усилителей:</p><ul><li>«практически никто» — примерно $0{-}10\\%$;</li><li>«меньшинство» — примерно $10{-}40\\%$;</li><li>«простое большинство» — примерно $50{-}65\\%$;</li><li>«подавляющее большинство» — примерно $70{-}90\\%$ и выше.</li></ul><p><strong>Разбор опроса 54/31/15</strong> («за» / «против» / «не определились»):</p><ul><li>❌ «54% проголосовавших — подавляющее большинство» — 54% это лишь <em>простое</em> большинство: у оппонентов вместе $46\\%$.</li><li>❌ «Практически никто не против» — 31% против далеко от «никого».</li><li>✅ «54% поддержали, 31% возразили, 15% не определились» — числа названы как есть, без слов-усилителей.</li></ul><p><strong>Приём:</strong> переводи заголовок обратно в числа. Если слова обещают больше, чем показывают цифры, формулировка перекосжена — даже без единого эмоционального прилагательного.</p>",
          "mix": "<p><strong>Правило:</strong> перекос прячется не только в оценочных словах, но и в самих числах. Примерная шкала слов-усилителей:</p><ul><li>«hardly anyone» (практически никто) — примерно $0{-}10\\%$;</li><li>«a minority» (меньшинство) — примерно $10{-}40\\%$;</li><li>«a simple majority» (простое большинство) — примерно $50{-}65\\%$;</li><li>«an overwhelming majority» (подавляющее большинство) — примерно $70{-}90\\%$ и выше.</li></ul><p><strong>Разбор опроса 54/31/15</strong> («за» / «против» / «не определились»):</p><ul><li>❌ «54% проголосовавших — подавляющее большинство» — 54% это лишь <em>простое</em> большинство: у оппонентов вместе $46\\%$.</li><li>❌ «Практически никто не против» — 31% против далеко от «никого».</li><li>✅ «54% поддержали, 31% возразили, 15% не определились» — числа названы как есть, без слов-усилителей.</li></ul><p><strong>Приём:</strong> переводи headline обратно в числа. Если слова обещают больше, чем показывают цифры, формулировка перекосжена — даже без единого эмоционального прилагательного.</p>",
          "en": "<p><strong>The rule:</strong> skew hides not only in evaluative words but in the numbers themselves. A rough scale of amplifier phrases:</p><ul><li>'hardly anyone' — roughly $0{-}10\\%$;</li><li>'a minority' — roughly $10{-}40\\%$;</li><li>'a simple majority' — roughly $50{-}65\\%$;</li><li>'an overwhelming majority' — roughly $70{-}90\\%$ and above.</li></ul><p><strong>Working the 54/31/15 poll</strong> ('yes' / 'no' / 'undecided'):</p><ul><li>❌ 'The 54% who said yes are an overwhelming majority' — 54% is only a <em>simple</em> majority: the other side together holds $46\\%$.</li><li>❌ 'Hardly anyone disagrees' — 31% against is far from 'hardly anyone'.</li><li>✅ '54% supported it, 31% disagreed, and 15% were undecided' — the numbers are named exactly as they are, with no amplifiers.</li></ul><p><strong>The trick:</strong> translate the headline back into numbers. If the words promise more than the figures show, the wording is skewed — even without a single emotional adjective.</p>"
        }
      }
    ]
  },
  {
    "id": "gcl-lesson-2",
    "subject": "CT",
    "topic": "Formal Logic",
    "title": {
      "ru": "Переводчик формальной логики: стрелка, unless, only if и круги Эйлера",
      "mix": "Formal Logic Translator: Arrows, 'Unless', 'Only If' & Venn Diagrams",
      "en": "Formal Logic Translator: Arrows, 'Unless', 'Only If' & Venn Diagrams"
    },
    "summary": {
      "ru": "Безошибочная таблица перевода английских логических связок в стрелку A -> B плюс быстрая формула пересечения множеств.",
      "mix": "Foolproof translation table for English conditionals ('if', 'only if', 'unless') plus the minimum-overlap Venn formula.",
      "en": "Foolproof translation table for English conditionals ('if', 'only if', 'unless') plus the minimum-overlap Venn formula."
    },
    "readTime": "7 мин",
    "sections": [
      {
        "title": {
          "ru": "Таблица перевода связок в стрелку $A \\to B$",
          "mix": "Conditional Translation Table ($A \\to B$)",
          "en": "Conditional Translation Table ($A \\to B$)"
        },
        "content": {
          "ru": "<ul><li><strong>«If A, then B» / «All A are B»:</strong> $A \\to B$.</li><li><strong>«A only if B»:</strong> $A \\to B$ (НЕ $B \\to A$! «Только если B» означает, что без B не бывает A).</li><li><strong>«A unless B»:</strong> $\\neg B \\to A$ (если НЕ B, то точно A; эквивалентно $\\neg A \\to B$).</li><li><strong>Единственный 100% верный перевёртыш (Contrapositive):</strong> из $A \\to B$ ВСЕГДА следует $\\neg B \\to \\neg A$ (разверни стрелку и поставь «НЕ» с обеих сторон).</li><li><strong>Запрещено!</strong> Из $A \\to B$ НЕ следует $B \\to A$ и НЕ следует $\\neg A \\to \\neg B$.</li></ul>",
          "mix": "<ul><li><strong>'If A, then B' / 'All A are B':</strong> $A \\to B$.</li><li><strong>'A only if B':</strong> $A \\to B$ (NOT $B \\to A$!).</li><li><strong>'A unless B':</strong> $\\neg B \\to A$ (equivalent to $\\neg A \\to B$).</li><li><strong>Contrapositive (always valid):</strong> $A \\to B \\iff \\neg B \\to \\neg A$.</li><li><strong>Invalid traps:</strong> $A \\to B$ NEVER implies $B \\to A$ or $\\neg A \\to \\neg B$.</li></ul>",
          "en": "<ul><li><strong>'If A, then B' / 'All A are B':</strong> $A \\to B$.</li><li><strong>'A only if B':</strong> $A \\to B$ (NOT $B \\to A$!).</li><li><strong>'A unless B':</strong> $\\neg B \\to A$ (equivalent to $\\neg A \\to B$).</li><li><strong>Contrapositive (always valid):</strong> $A \\to B \\iff \\neg B \\to \\neg A$.</li><li><strong>Invalid traps:</strong> $A \\to B$ NEVER implies $B \\to A$ or $\\neg A \\to \\neg B$.</li></ul>"
        }
      },
      {
        "title": {
          "ru": "Формула кругов Эйлера за 5 секунд",
          "mix": "5-Second Venn Overlap Formula",
          "en": "5-Second Venn Overlap Formula"
        },
        "content": {
          "ru": "<p>Если в группе всего $N$ человек, из них $A$ имеют первый признак и $B$ — второй, то:</p><ul><li><strong>Минимальное пересечение (оба сразу):</strong> $\\max(0, A + B - N)$. Например, из $12$ человек $8$ знают английский и $7$ — казахский: минимум $8 + 7 - 12 = 3$ знают оба языка.</li><li><strong>Максимальное пересечение:</strong> $\\min(A, B)$ (когда меньший круг полностью внутри большего).</li></ul>",
          "mix": "<p>Given total $N$, group $A$, and group $B$:</p><ul><li><strong>Minimum overlap (both):</strong> $\\max(0, A + B - N)$. Example: out of $12$, $8$ speak English and $7$ Kazakh $\\implies$ at least $8+7-12 = 3$ speak both.</li><li><strong>Maximum overlap:</strong> $\\min(A, B)$.</li></ul>",
          "en": "<p>Given total $N$, group $A$, and group $B$:</p><ul><li><strong>Minimum overlap (both):</strong> $\\max(0, A + B - N)$. Example: out of $12$, $8$ speak English and $7$ Kazakh $\\implies$ at least $8+7-12 = 3$ speak both.</li><li><strong>Maximum overlap:</strong> $\\min(A, B)$.</li></ul>"
        }
      }
    ]
  },
  {
    "id": "gcl-lesson-3",
    "subject": "CT",
    "topic": "TSA Mixed",
    "title": {
      "ru": "Мастер-шпаргалка CT: Negation Test, 4 ошибки причинности и бланк №34",
      "mix": "CT Master Cheat-Sheet: Negation Test, 4 Causal Flaws & Q34 Blueprint",
      "en": "CT Master Cheat-Sheet: Negation Test, 4 Causal Flaws & Q34 Blueprint"
    },
    "summary": {
      "ru": "Единый алгоритм для 80% вопросов Critical Thinking и пошаговый каркас ответа на 20/20 для открытого вопроса №34.",
      "mix": "Unified playbook for 80% of Critical Thinking questions plus the 6-step 20/20 blueprint for Open Question 34.",
      "en": "Unified playbook for 80% of Critical Thinking questions plus the 6-step 20/20 blueprint for Open Question 34."
    },
    "readTime": "8 мин",
    "sections": [
      {
        "title": {
          "ru": "Negation Test (как на 100% проверить скрытое допущение)",
          "mix": "The Negation Test for Assumptions",
          "en": "The Negation Test for Assumptions"
        },
        "content": {
          "ru": "<p>Допущение (Assumption) — это невысказанный мостик, без которого вывод рушится. Чтобы проверить вариант ответа, <strong>добавь к нему «НЕ»</strong>:</p><ul><li>Если после отрицания главный вывод автора <strong>разваливается</strong> — это правильное допущение!</li><li>Если выводу от этого «ни холодно ни жарко» — вариант неверный (ловушка).</li></ul><p><strong>Мини-пример:</strong> «Тысячи офисных работников ежедневно ездят вдоль нового веломаршрута → число велосипедных поездок резко вырастет». Скрытое звено: «значительная часть работников захочет <em>и сможет</em> пересесть на велосипед». Отрицание: «ни один не захочет или не сможет» → вывод о поездках мёртв ✓ — допущение найдено.</p>",
          "mix": "<p>An assumption is an unstated bridge required for the conclusion to hold. To test an option, <strong>negate it ('NOT')</strong>:</p><ul><li>If negating it <strong>destroys</strong> the author's conclusion $\\implies$ it is the required assumption!</li><li>If the conclusion survives untouched $\\implies$ eliminate that option.</li></ul><p><strong>Мини-пример:</strong> «Thousands of commuters pass the new bike route → bike trips will surge». Hidden link: «a significant share will want to AND be able to switch». Negate: «not one of them will want or manage to» → the conclusion dies ✓.</p>",
          "en": "<p>An assumption is an unstated bridge the conclusion depends on. To test an option, <strong>negate it</strong>:</p><ul><li>If negating it <strong>collapses</strong> the conclusion $\\implies$ correct assumption!</li><li>If the conclusion still stands $\\implies$ wrong option.</li></ul><p><strong>Mini example:</strong> 'Thousands of commuters pass the new bike route, so bike trips will surge.' Hidden link: 'a significant share will want to AND be able to switch.' Negate it: 'not one of them will want or manage to' → the conclusion dies ✓.</p>"
        }
      },
      {
        "title": {
          "ru": "4 главные ошибки причинности (40% теста!) + каркас №34",
          "mix": "4 Core Causal Flaws (40% of Test) + Q34 20/20 Blueprint",
          "en": "4 Core Causal Flaws (40% of Test) + Q34 20/20 Blueprint"
        },
        "content": {
          "ru": "<ol><li><strong>Нет контрольной группы (Baseline):</strong> «35 из 40 выпили чай и выздоровели» — а сколько бы выздоровели сами без чая?</li><li><strong>Смешение факторов (Confounding / Self-selection):</strong> в городской больнице выше смертность, потому что туда везут самых тяжёлых больных.</li><li><strong>Обратная причинность (Reverse causation):</strong> не шахматы развили усидчивость, а усидчивые дети сами записались в шахматы.</li><li><strong>Post hoc (после ≠ вследствие):</strong> в ноябре и экзамены, и тёмные утра — нужно проверить на тех, у кого нет экзаменов.</li></ol><p><strong>Каркас №34 (20 баллов, тай-брейкер):</strong> (1) Чёткий выбор в 1-м предложении [2 б.] → (2) Первая цифра из таблицы [4 б.] → (3) Вторая цифра + критика качества данных (опрос ≠ реальность / малая выборка) [4 б.] → (4) Реальный минус твоего выбора [4 б.] → (5) Как этот минус смягчить [3 б.] → (6) Взвешенный итог [3 б.]. <em>Важно:</em> в вопросах 1–22 с 4 вариантами (A–D) <strong>никогда не закрашивай кружок E</strong> на бланке!</p>",
          "mix": "<ol><li><strong>No baseline/control:</strong> '35/40 drank tea and recovered' — how many recover without tea?</li><li><strong>Confounding / self-selection:</strong> city hospital has higher mortality because it receives sicker patients.</li><li><strong>Reverse causation:</strong> focused students join chess club, not chess making them focused.</li><li><strong>Post hoc:</strong> test competing causes by checking a group without one factor.</li></ol><p><strong>Q34 Blueprint (20 marks):</strong> Clear choice [2] + Data point 1 [4] + Data point 2 with data critique [4] + Weakness of YOUR choice [4] + Mitigation [3] + Balanced conclusion [3]. <em>Bubble rule:</em> for 4-option Qs (A–D), NEVER fill bubble E!</p>",
          "en": "<ol><li><strong>No baseline/control:</strong> '35/40 drank tea and recovered' — how many recover without tea?</li><li><strong>Confounding / self-selection:</strong> city hospital has higher mortality because it treats more severe cases.</li><li><strong>Reverse causation:</strong> focused students choose chess, rather than chess causing focus.</li><li><strong>Post hoc:</strong> separate competing causes by testing a group exposed to only one factor.</li></ol><p><strong>Q34 Blueprint (20 marks):</strong> Clear choice [2] + Table figure 1 [4] + Table figure 2 + data-quality critique [4] + Real drawback of YOUR choice [4] + How to mitigate it [3] + Balanced conclusion [3]. <em>Bubble rule:</em> on 4-option Qs (A–D), NEVER shade E!</p>"
        }
      }
    ]
  }
]);

  D.questions.push(...[
  {
    "id": "gcl-q-1",
    "subject": "CT",
    "topic": "Tone & Neutrality",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "«Городской совет безрассудно потратил бюджет на велодорожки, которыми почти никто не пользуется в нашем климате, вместо того чтобы наконец починить опасные дороги». Какое словосочетание лучше всего указывает на предвзятый (ненейтральный) тон автора?",
      "mix": "'The city council recklessly wasted budget on bike lanes that almost nobody uses in our climate, instead of finally fixing dangerous roads.' Which phrase best signals the author's biased tone?",
      "en": "'The city council recklessly wasted budget on bike lanes that almost nobody uses in our climate, instead of finally fixing dangerous roads.' Which phrase best signals the author's biased tone?"
    },
    "options": {
      "ru": [
        "A) «безрассудно потратил» и «наконец»",
        "B) «на велодорожки»",
        "C) «Городской совет потратил бюджет»",
        "D) «в нашем климате»"
      ],
      "mix": [
        "A) 'recklessly wasted' and 'finally'",
        "B) 'on bike lanes'",
        "C) 'The city council spent budget'",
        "D) 'in our climate'"
      ],
      "en": [
        "A) 'recklessly wasted' and 'finally'",
        "B) 'on bike lanes'",
        "C) 'The city council spent budget'",
        "D) 'in our climate'"
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — слова «безрассудно потратил» (recklessly wasted) и «наконец» (finally) выражают эмоциональную оценку автора, а не проверяемый факт.",
        "mix": "A — 'recklessly wasted' and 'finally' are evaluative, emotionally loaded words showing bias.",
        "en": "A — 'recklessly wasted' and 'finally' are loaded, evaluative words expressing the author's disapproval rather than neutral facts."
      },
      "distractors": {
        "ru": [
          "C, B, D — нейтральные описания субъекта, объекта и места."
        ],
        "mix": [
          "C, B, D — neutral factual descriptors."
        ],
        "en": [
          "C, B, D — neutral descriptors."
        ]
      }
    }
  },
  {
    "id": "gcl-q-2",
    "subject": "CT",
    "topic": "Tone & Neutrality",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Два очевидца ДТП дают показания в суде. Выясняется, что за час до заседания они вместе пили кофе и обсуждали, как именно всё произошло. Как этот факт влияет на оценку их свидетельств?",
      "mix": "Two eyewitnesses give matching testimony in court. It emerges that an hour before the hearing they had coffee together and discussed what happened. How does this affect their credibility?",
      "en": "Two eyewitnesses give matching testimony in court. It emerges that an hour before the hearing they had coffee together and discussed what happened. How does this affect their credibility?"
    },
    "options": {
      "ru": [
        "A) Усиливает, потому что они освежили память друг друга.",
        "B) Снижает, потому что их показания перестают быть независимым подтверждением.",
        "C) Не влияет, если оба видели аварию с близкого расстояния.",
        "D) Доказывает, что оба свидетеля лгут намеренно."
      ],
      "mix": [
        "A) Strengthens it, because they refreshed each other's memory.",
        "B) Weakens it, because their accounts are no longer independent corroboration.",
        "C) Has no effect if both had a clear view.",
        "D) Proves both witnesses are lying intentionally."
      ],
      "en": [
        "A) Strengthens it, because they refreshed each other's memory.",
        "B) Weakens it, because their accounts are no longer independent corroboration.",
        "C) Has no effect if both had a clear view.",
        "D) Proves both witnesses are lying intentionally."
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — правило независимого подтверждения: если свидетели обсуждали событие заранее (conferred), их совпадение может быть результатом взаимного влияния, поэтому надёжность падает.",
        "mix": "B — conferring beforehand destroys independence of corroboration, weakening credibility.",
        "en": "B — when witnesses confer beforehand, their matching accounts lose independence, which weakens corroboration."
      },
      "distractors": {
        "ru": [
          "A — в критическом мышлении обсуждение между свидетелями считается риском искажения, а не плюсом.",
          "D — слишком категорично: влияние могло быть невольным."
        ],
        "mix": [
          "A — conferring is a contamination risk.",
          "D — too extreme: could be unintentional memory conformity."
        ],
        "en": [
          "A — conferring risks memory contamination.",
          "D — too extreme; influence can be unintentional."
        ]
      }
    }
  },
  {
    "id": "gcl-q-3",
    "subject": "CT",
    "topic": "Tone & Neutrality",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Известный олимпийский пловец в телерекламе заявляет: «Этот новый витаминный напиток на 100% защищает от простуды зимой». Какой критерий чек-листа RAVEN нарушен сильнее всего?",
      "mix": "An Olympic swimmer says in a TV commercial: 'This new vitamin drink gives 100% protection against winter colds.' Which RAVEN criteria are most seriously compromised?",
      "en": "An Olympic swimmer says in a TV commercial: 'This new vitamin drink gives 100% protection against winter colds.' Which RAVEN criteria are most seriously compromised?"
    },
    "options": {
      "ru": [
        "A) Только репутация (Reputation).",
        "B) Способность наблюдать (Ability to observe).",
        "C) Личная выгода (Vested interest) и отсутствие медицинской экспертности (Expertise).",
        "D) Никакой, так как спортсмены хорошо знают своё здоровье."
      ],
      "mix": [
        "A) Reputation only.",
        "B) Ability to observe.",
        "C) Vested interest (paid ad) and lack of medical Expertise.",
        "D) None, because athletes know their health well."
      ],
      "en": [
        "A) Reputation only.",
        "B) Ability to observe.",
        "C) Vested interest (paid commercial) and lack of medical Expertise.",
        "D) None, because athletes understand health well."
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — реклама оплачивается брендом (прямая финансовая выгода — Vested interest), а спортивные победы не дают медицинской квалификации (Expertise) для оценки иммунитета.",
        "mix": "C — paid endorsement creates vested interest, and swimming success does not confer medical expertise.",
        "en": "C — a paid commercial creates vested interest, and athletic fame does not provide medical expertise on immunity."
      },
      "distractors": {
        "ru": [
          "A — репутация пловца не под вопросом: спортивная слава реальна, но заявление ломают другие пункты — оплаченная реклама (Vested interest) и отсутствие медицинской экспертизы (Expertise).",
          "B — способность наблюдать (Ability to observe) здесь вторична: он не очевидец клинических испытаний, а оплаченный рекламный посол; решают выгода и экспертность.",
          "D — личный опыт в спорте не равен клиническим испытаниям препарата."
        ],
        "mix": [
          "A — reputation is not the broken link: his sporting fame is real, but the claim fails on Vested interest (a paid advert) and Expertise (no medical background).",
          "B — Ability to observe is secondary: he is a paid endorser, not an eyewitness to clinical trials; vested interest and expertise decide it.",
          "D — personal athletic experience is not clinical expertise."
        ],
        "en": [
          "A — his reputation is not the issue: sporting fame is real, but the claim fails on Vested interest (a paid advert) and Expertise (no medical background).",
          "B — Ability to observe is secondary: he is a paid endorser, not an eyewitness to clinical trials; vested interest and expertise decide it.",
          "D — personal fitness is not clinical expertise."
        ]
      }
    }
  },
  {
    "id": "gcl-q-4",
    "subject": "CT",
    "topic": "Tone & Neutrality",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "Какое из следующих высказываний является проверяемым ФАКТОМ, а не мнением или ценностным суждением?",
      "mix": "Which of the following statements is a verifiable FACT rather than an opinion or value judgement?",
      "en": "Which of the following statements is a verifiable FACT rather than an opinion or value judgement?"
    },
    "options": {
      "ru": [
        "A) Школам следует запретить смартфоны на уроках.",
        "B) Новый налоговый закон несправедлив к малому бизнесу.",
        "C) Дистанционное обучение гораздо скучнее очного.",
        "D) В 2025 году средняя температура в регионе выросла на $0{,}4^\\circ\\text{C}$ по сравнению с 2020 годом."
      ],
      "mix": [
        "A) Schools should ban smartphones in class.",
        "B) The new tax law is unfair to small businesses.",
        "C) Online learning is far more boring than in-person classes.",
        "D) In 2025, the region's average temperature was $0.4^\\circ\\text{C}$ higher than in 2020."
      ],
      "en": [
        "A) Schools should ban smartphones in class.",
        "B) The new tax law is unfair to small businesses.",
        "C) Online learning is far more boring than in-person classes.",
        "D) In 2025, the region's average temperature was $0.4^\\circ\\text{C}$ higher than in 2020."
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — это объективное измерение, которое можно проверить по архивам метеостанции; остальные варианты содержат оценки («следует», «скучнее», «несправедлив»).",
        "mix": "D — objectively measurable from weather records; A, C, B contain value words ('should', 'boring', 'unfair').",
        "en": "D — objectively verifiable from weather records; A, C, and B use normative or subjective terms ('should', 'boring', 'unfair')."
      },
      "distractors": {
        "ru": [
          "A, B — ценностные суждения; C — субъективное мнение."
        ],
        "mix": [
          "A, B — value judgements; C — subjective opinion."
        ],
        "en": [
          "A, B — value judgements; C — subjective opinion."
        ]
      }
    }
  },
  {
    "id": "gcl-q-5",
    "subject": "CT",
    "topic": "Tone & Neutrality",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Отчёт компании гласит: «Наш завод сократил выбросы на 15% за последний год, что делает нас лидером экологической ответственности». При этом не указано, что объём производства за этот же год упал на 30%. Какая ошибка подачи информации здесь допущена?",
      "mix": "A company report states: 'Our plant cut emissions by 15% last year, making us an environmental leader.' It omits that total output fell by 30% over the same year. What presentation flaw is this?",
      "en": "A company report states: 'Our plant cut emissions by 15% last year, making us an environmental leader.' It omits that total output fell by 30% over the same year. What presentation flaw is this?"
    },
    "options": {
      "ru": [
        "A) Выборочная подача контекста (Cherry-picking): выбросы на единицу продукции фактически выросли.",
        "B) Ложная дилемма.",
        "C) Апелляция к авторитету.",
        "D) Обратная причинность."
      ],
      "mix": [
        "A) Selective omission (Cherry-picking): emissions per unit of output actually rose.",
        "B) False dilemma.",
        "C) Appeal to authority.",
        "D) Reverse causation."
      ],
      "en": [
        "A) Selective omission (Cherry-picking): emissions per unit of output actually rose.",
        "B) False dilemma.",
        "C) Appeal to authority.",
        "D) Reverse causation."
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — если производство упало на 30% (до 0.70), а выбросы только на 15% (до 0.85), то удельные выбросы на единицу товара выросли (0.85 / 0.70 > 1). Скрытие этого факта — выборочная подача цифр.",
        "mix": "A — output dropped 30% while emissions dropped only 15%, so emissions per unit rose! Omitting this is selective framing.",
        "en": "A — output fell 30% while emissions fell only 15%, meaning emissions per unit actually increased. Omitting the denominator is cherry-picking."
      },
      "distractors": {
        "ru": [
          "B, C, D — не описывают сокрытие важного знаменателя в статистике."
        ],
        "mix": [
          "B, C, D — do not fit missing denominator/context."
        ],
        "en": [
          "B, C, D — do not describe omitting key context."
        ]
      }
    }
  },
  {
    "id": "gcl-q-6",
    "subject": "CT",
    "topic": "Formal Logic",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Верно утверждение: «Студент получает стипендию ТОЛЬКО ЕСЛИ (only if) его средний балл не ниже 3.8». Что из этого следует с логической необходимостью?",
      "mix": "True statement: 'A student receives a scholarship ONLY IF their GPA is at least 3.8.' Which conclusion follows with logical certainty?",
      "en": "True statement: 'A student receives a scholarship ONLY IF their GPA is at least 3.8.' Which conclusion follows with logical certainty?"
    },
    "options": {
      "ru": [
        "A) Если у студента GPA 3.9, он получит стипендию.",
        "B) Если у студента GPA 3.5, он не получит стипендию.",
        "C) Если студент не получил стипендию, значит его GPA ниже 3.8.",
        "D) Все студенты с GPA 3.8 и выше получают стипендию."
      ],
      "mix": [
        "A) If a student has GPA 3.9, they will receive a scholarship.",
        "B) If a student has GPA 3.5, they will NOT receive a scholarship.",
        "C) If a student did not get a scholarship, their GPA is below 3.8.",
        "D) All students with GPA 3.8+ get a scholarship."
      ],
      "en": [
        "A) If a student has GPA 3.9, they will receive a scholarship.",
        "B) If a student has GPA 3.5, they will NOT receive a scholarship.",
        "C) If a student did not get a scholarship, their GPA is below 3.8.",
        "D) All students with GPA 3.8+ get a scholarship."
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — «A only if B» переводится как $A \\to B$ (Стипендия $\\to$ GPA $\\ge 3.8$). Контрапозитив: если GPA $< 3.8$ (например, 3.5), то стипендии точно нет ($\\neg B \\to \\neg A$).",
        "mix": "B — 'A only if B' means $A \\to B$ (Scholarship $\\to$ GPA $\\ge 3.8$). Contrapositive: GPA $< 3.8 \\implies$ no scholarship.",
        "en": "B — 'A only if B' translates to $A \\to B$. Its contrapositive is $\\neg B \\to \\neg A$: GPA $3.5 < 3.8$ guarantees no scholarship."
      },
      "distractors": {
        "ru": [
          "A, D — путают необходимое условие со достаточным ($B \\to A$ неверно).",
          "C — ошибка отрицания (не получил стипендию может быть по другой причине)."
        ],
        "mix": [
          "A, D — converse error ($B \\to A$).",
          "C — inverse error ($\\neg A \\to \\neg B$)."
        ],
        "en": [
          "A, D — converse fallacy ($B \\to A$).",
          "C — inverse fallacy ($\\neg A \\to \\neg B$)."
        ]
      }
    }
  },
  {
    "id": "gcl-q-7",
    "subject": "CT",
    "topic": "Formal Logic",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "«Поезд отправляется вовремя, ЕСЛИ НЕ (unless) на путях ремонт или сильный туман». Сегодня поезд опоздал. Что можно утверждать наверняка?",
      "mix": "'The train departs on time UNLESS there is track maintenance or heavy fog.' Today the train was delayed. What must be true?",
      "en": "'The train departs on time UNLESS there is track maintenance or heavy fog.' Today the train was delayed. What must be true?"
    },
    "options": {
      "ru": [
        "A) На путях точно был ремонт.",
        "B) Был сильный туман.",
        "C) На путях был ремонт, или сильный туман, или оба явления сразу.",
        "D) Ремонт и туман случились одновременно."
      ],
      "mix": [
        "A) There was definitely track maintenance.",
        "B) There was definitely heavy fog.",
        "C) There was track maintenance, heavy fog, or both.",
        "D) Both maintenance and fog occurred together."
      ],
      "en": [
        "A) There was definitely track maintenance.",
        "B) There was definitely heavy fog.",
        "C) There was track maintenance, heavy fog, or both.",
        "D) Both maintenance and fog occurred together."
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — правило «unless»: если НЕ (ремонт или туман), поезд идёт вовремя. Раз поезд опоздал ($\\neg$ вовремя), сработало хотя бы одно из исключений: ремонт, туман или оба.",
        "mix": "C — 'On time unless (M or F)' means $\\neg\\text{On time} \\to (M \\text{ or } F)$.",
        "en": "C — 'A unless (M or F)' means $\\neg A \\to (M \\text{ or } F)$. Since the train was delayed, at least one of maintenance or fog occurred."
      },
      "distractors": {
        "ru": [
          "A, B, D — мы не знаем, какая именно из двух причин сработала (или обе)."
        ],
        "mix": [
          "A, B, D — we cannot narrow down which specific one (or both)."
        ],
        "en": [
          "A, B, D — we cannot tell which single cause (or both) occurred."
        ]
      }
    }
  },
  {
    "id": "gcl-q-8",
    "subject": "CT",
    "topic": "Formal Logic",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "В группе из 20 студентов 14 изучают математику, а 11 — экономику. Каково МИНИМАЛЬНОЕ число студентов, изучающих оба предмета?",
      "mix": "In a group of 20 students, 14 study Mathematics and 11 study Economics. What is the MINIMUM number of students studying both?",
      "en": "In a group of 20 students, 14 study Mathematics and 11 study Economics. What is the MINIMUM number of students studying both?"
    },
    "options": {
      "ru": [
        "A) $3$",
        "B) $6$",
        "C) $5$",
        "D) $11$",
        "E) $0$"
      ],
      "mix": [
        "A) $3$",
        "B) $6$",
        "C) $5$",
        "D) $11$",
        "E) $0$"
      ],
      "en": [
        "A) $3$",
        "B) $6$",
        "C) $5$",
        "D) $11$",
        "E) $0$"
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — по формуле минимального пересечения: $14 + 11 - 20 = 5$ студентов.",
        "mix": "C — minimum overlap $= 14 + 11 - 20 = 5$.",
        "en": "C — minimum overlap $= 14 + 11 - 20 = 5$ students."
      },
      "distractors": {
        "ru": [
          "D — это максимальное пересечение, а спрашивается минимальное.",
          "E — $14 + 11 = 25 > 20$, поэтому без пересечения не обойтись."
        ],
        "mix": [
          "D — maximum overlap.",
          "E — $14+11 > 20$, so overlap is forced."
        ],
        "en": [
          "D — maximum overlap.",
          "E — $14+11=25 > 20$, so overlap cannot be 0."
        ]
      }
    }
  },
  {
    "id": "gcl-q-9",
    "subject": "CT",
    "topic": "Formal Logic",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Даны два факта: (1) Все программисты в отделе знают Python. (2) Некоторые сотрудники отдела не знают Python. Что следует из этих двух фактов?",
      "mix": "Given: (1) All programmers in the department know Python. (2) Some employees in the department do not know Python. What follows?",
      "en": "Given: (1) All programmers in the department know Python. (2) Some employees in the department do not know Python. What follows?"
    },
    "options": {
      "ru": [
        "A) Некоторые сотрудники отдела не являются программистами.",
        "B) Ни один сотрудник отдела не является программистом.",
        "C) Все, кто знает Python, — программисты.",
        "D) Все программисты работают в этом отделе."
      ],
      "mix": [
        "A) Some department employees are not programmers.",
        "B) No department employees are programmers.",
        "C) Everyone who knows Python is a programmer.",
        "D) All programmers work in this department."
      ],
      "en": [
        "A) Some department employees are not programmers.",
        "B) No department employees are programmers.",
        "C) Everyone who knows Python is a programmer.",
        "D) All programmers work in this department."
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — те сотрудники отдела, которые не знают Python, не могут быть программистами (так как все программисты знают Python). Значит, некоторые сотрудники отдела — не программисты.",
        "mix": "A — by contrapositive of (1), anyone who doesn't know Python cannot be a programmer in the department.",
        "en": "A — employees who do not know Python cannot be programmers (by the contrapositive of statement 1), so some employees are not programmers."
      },
      "distractors": {
        "ru": [
          "B — слишком сильно («некоторые» не значит «все»).",
          "C — обратная ошибка ($A \\to B$).",
          "D — обратное обобщение: факты сказаны о программистах ВНУТРИ отдела, а «все программисты (где угодно) работают в этом отделе» из них не следует."
        ],
        "mix": [
          "B — 'some' does not mean 'all'.",
          "C — converse error.",
          "D — reverse generalisation: факты — о программистах внутри отдела, а не «все программисты работают здесь»."
        ],
        "en": [
          "B — overstates 'some' as 'all'.",
          "C — converse error.",
          "D — a reverse generalisation: the facts are about programmers inside the department, not about all programmers working here."
        ]
      }
    }
  },
  {
    "id": "gcl-q-10",
    "subject": "CT",
    "topic": "Formal Logic",
    "difficulty": "hard",
    "isMock": false,
    "question": {
      "ru": "Какое утверждение логически ЭКВИВАЛЕНТНО фразе: «Если лаборатория не пройдёт аудит, грант не будет продлён»?",
      "mix": "Which statement is logically EQUIVALENT to: 'If the lab does not pass the audit, the grant will not be renewed'?",
      "en": "Which statement is logically EQUIVALENT to: 'If the lab does not pass the audit, the grant will not be renewed'?"
    },
    "options": {
      "ru": [
        "A) Если лаборатория пройдёт аудит, грант точно продлят.",
        "B) Если грант продлён, значит лаборатория прошла аудит.",
        "C) Если грант не продлён, лаборатория не прошла аудит.",
        "D) Грант продлевается только если лаборатория сменит директора."
      ],
      "mix": [
        "A) If the lab passes the audit, the grant will definitely be renewed.",
        "B) If the grant is renewed, then the lab passed the audit.",
        "C) If the grant is not renewed, the lab failed the audit.",
        "D) The grant is renewed only if the lab changes director."
      ],
      "en": [
        "A) If the lab passes the audit, the grant will definitely be renewed.",
        "B) If the grant is renewed, then the lab passed the audit.",
        "C) If the grant is not renewed, the lab failed the audit.",
        "D) The grant is renewed only if the lab changes director."
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — исходное утверждение: $\\neg \\text{Аудит} \\to \\neg \\text{Грант}$. Контрапозитив (меняем местами и убираем отрицания): $\\text{Грант} \\to \\text{Аудит}$ («Если грант продлён, аудит пройден»).",
        "mix": "B — original is $\\neg A \\to \\neg G$; contrapositive is $G \\to A$.",
        "en": "B — original is $\\neg\\text{Audit} \\to \\neg\\text{Grant}$; its contrapositive is $\\text{Grant} \\to \\text{Audit}$."
      },
      "distractors": {
        "ru": [
          "A — ошибка отрицания (могут быть и другие условия для гранта).",
          "C — ошибка обращения."
        ],
        "mix": [
          "A — inverse fallacy.",
          "C — converse fallacy."
        ],
        "en": [
          "A — inverse fallacy.",
          "C — converse fallacy."
        ]
      }
    }
  },
  {
    "id": "gcl-q-11",
    "subject": "CT",
    "topic": "Sampling & Controls",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Чтобы проверить новый онлайн-тренажёр по математике, школа разрешила желающим ученикам записаться на него бесплатно. Через месяц записавшиеся набрали на 18% больше баллов на контрольной, чем остальные. В чём главная проблема этого вывода об эффективности тренажёра?",
      "mix": "To test a new online math trainer, a school let volunteers sign up for free. A month later, volunteers scored 18% higher than non-volunteers. What is the main flaw in concluding the trainer caused the gain?",
      "en": "To test a new online math trainer, a school let volunteers sign up for free. A month later, volunteers scored 18% higher than non-volunteers. What is the main flaw in concluding the trainer caused the gain?"
    },
    "options": {
      "ru": [
        "A) Месяц — слишком долгий срок для эксперимента.",
        "B) Контрольную работу нужно было проводить онлайн.",
        "C) Добровольцы изначально могли быть более мотивированными или сильными учениками (эффект самоотбора).",
        "D) Не указано точное количество задач в тренажёре."
      ],
      "mix": [
        "A) One month is too long for an experiment.",
        "B) The test should have been given online.",
        "C) Volunteers may already have been more motivated or stronger students (self-selection bias).",
        "D) The exact number of questions in the trainer is not stated."
      ],
      "en": [
        "A) One month is too long for an experiment.",
        "B) The test should have been given online.",
        "C) Volunteers may already have been more motivated or stronger students (self-selection bias).",
        "D) The exact number of questions in the trainer is not stated."
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — классический самоотбор (self-selection): те, кто сам записывается на дополнительный тренажёр, обычно более мотивированы. Для честного теста нужна случайная выборка (random assignment).",
        "mix": "C — self-selection bias: motivated students volunteer more often; random assignment is required.",
        "en": "C — self-selection bias: students who volunteer are often more motivated to begin with. Random assignment is needed for a fair test."
      },
      "distractors": {
        "ru": [
          "A, B, D — не объясняют систематическую разницу между группами до начала теста."
        ],
        "mix": [
          "A, B, D — do not address the confounding difference between groups."
        ],
        "en": [
          "A, B, D — do not address the pre-existing group difference."
        ]
      }
    }
  },
  {
    "id": "gcl-q-12",
    "subject": "CT",
    "topic": "Sampling & Controls",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Фермер хочет проверить, увеличивает ли новое удобрение урожайность пшеницы. Он вносит новое удобрение на южном поле (солнечном и поливном), а северное поле (тенистое) оставляет без удобрения. Почему эксперимент проведён некорректно?",
      "mix": "A farmer tests a new fertiliser by applying it to a sunny, irrigated south field while leaving a shady north field untreated. Why is this experiment flawed?",
      "en": "A farmer tests a new fertiliser by applying it to a sunny, irrigated south field while leaving a shady north field untreated. Why is this experiment flawed?"
    },
    "options": {
      "ru": [
        "A) Северное поле нужно было засеять кукурузой.",
        "B) Удобрение нужно было вносить только зимой.",
        "C) Нужно было использовать два разных сорта пшеницы.",
        "D) Нарушено правило одной переменной: поля отличаются по солнцу и поливу, а не только по удобрению."
      ],
      "mix": [
        "A) The north field should have grown corn.",
        "B) Fertiliser should only be applied in winter.",
        "C) Two different wheat varieties should have been used.",
        "D) Fails fair-test control: the fields differ in sunlight and irrigation as well as fertiliser."
      ],
      "en": [
        "A) The north field should have grown corn.",
        "B) Fertiliser should only be applied in winter.",
        "C) Two different wheat varieties should have been used.",
        "D) Fails fair-test control: the fields differ in sunlight and irrigation as well as fertiliser."
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — нарушено правило честного эксперимента (fair test): помимо удобрения, отличаются солнце и полив, поэтому нельзя отделить эффект удобрения от условий участка.",
        "mix": "D — confounding variables (sunlight and water) prevent isolating the effect of the fertiliser.",
        "en": "D — sunlight and irrigation are confounding variables; only one variable (fertiliser) should differ between comparable plots."
      },
      "distractors": {
        "ru": [
          "C, A — добавили бы ещё больше лишних переменных!"
        ],
        "mix": [
          "C, A — would add even more confounding variables."
        ],
        "en": [
          "C, A — would introduce additional confounding variables."
        ]
      }
    }
  },
  {
    "id": "gcl-q-13",
    "subject": "CT",
    "topic": "Sampling & Controls",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "Газета провела опрос на своём сайте о том, стоит ли сделать все музеи платными, и 82% проголосовавших ответили «Да». Почему этот результат не отражает мнение всех жителей города?",
      "mix": "A newspaper ran an online poll asking whether all museums should charge entry fees, and 82% of voters said 'Yes'. Why does this not represent all city residents?",
      "en": "A newspaper ran an online poll asking whether all museums should charge entry fees, and 82% of voters said 'Yes'. Why does this not represent all city residents?"
    },
    "options": {
      "ru": [
        "A) Выборка смещена: голосовали только читатели сайта с сильным мнением (self-selected online sample).",
        "B) 82% — слишком круглое число.",
        "C) Опрос нужно было проводить только в понедельник.",
        "D) Музеи не обязаны подчиняться опросам газет."
      ],
      "mix": [
        "A) Biased sample: only website readers with strong opinions chose to vote (self-selection).",
        "B) 82% is too high.",
        "C) The poll should have been run on Monday.",
        "D) Museums don't have to follow newspaper polls."
      ],
      "en": [
        "A) Biased sample: only website visitors who chose to click voted (self-selection bias).",
        "B) 82% is too high.",
        "C) The poll should have been run on Monday.",
        "D) Museums don't have to follow newspaper polls."
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — онлайн-опрос среди читателей конкретного сайта не является случайной репрезентативной выборкой всего города.",
        "mix": "A — a self-selected online poll of one website's readers is not representative of the whole city.",
        "en": "A — a voluntary online poll of one newspaper's readers is unrepresentative due to self-selection."
      },
      "distractors": {
        "ru": [
          "B, C, D — не объясняют, почему выборка не отражает население."
        ],
        "mix": [
          "B, C, D — irrelevant to sampling representativeness."
        ],
        "en": [
          "B, C, D — irrelevant to sampling representativeness."
        ]
      }
    }
  },
  {
    "id": "gcl-q-14",
    "subject": "CT",
    "topic": "Sampling & Controls",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Клиника заявляет: «90% пациентов, прошедших наш двухнедельный курс от бессонницы, начали спать лучше». Какой информации больше всего не хватает для оценки этого заявления?",
      "mix": "A clinic claims: '90% of patients who completed our two-week insomnia course slept better.' What information is most needed to evaluate this claim?",
      "en": "A clinic claims: '90% of patients who completed our two-week insomnia course slept better.' What information is most needed to evaluate this claim?"
    },
    "options": {
      "ru": [
        "A) Сколько стоит двухнедельный курс.",
        "B) Какой процент людей с бессонницей начинает спать лучше за 2 недели без курса (контрольная база) и сколько человек бросили курс.",
        "C) В каком районе города находится клиника.",
        "D) Сколько часов длится каждая лекция курса."
      ],
      "mix": [
        "A) How much the course costs.",
        "B) The recovery rate without the course (baseline) and how many dropped out before completing it.",
        "C) Which district the clinic is in.",
        "D) How long each session lasts."
      ],
      "en": [
        "A) How much the course costs.",
        "B) The natural improvement rate without the course (baseline) and the dropout rate.",
        "C) Which district the clinic is in.",
        "D) How long each session lasts."
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — здесь сразу две ключевые проверки: нужна контрольная группа без лечения (baseline) и важно знать долю бросивших (survivorship bias: считали только тех, кто дошёл до конца!).",
        "mix": "B — we need a no-treatment baseline plus the dropout rate (completers-only creates survivorship bias).",
        "en": "B — both a no-treatment baseline and the dropout rate are essential (counting only completers introduces survivorship bias)."
      },
      "distractors": {
        "ru": [
          "A, C, D — организационные детали, не влияющие на доказательство эффективности."
        ],
        "mix": [
          "A, C, D — logistical details unrelated to efficacy."
        ],
        "en": [
          "A, C, D — logistical details unrelated to efficacy."
        ]
      }
    }
  },
  {
    "id": "gcl-q-15",
    "subject": "CT",
    "topic": "Causal Flaws",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Статистика показывает, что в домах с большим числом телевизоров дети в среднем быстрее решают задачи. Автор статьи делает вывод: «Просмотр телевизора развивает интеллект детей». Какое альтернативное объяснение лучше всего разрушает этот вывод?",
      "mix": "Statistics show that children in homes with more TVs solve puzzles faster. An article concludes: 'Watching TV boosts children's intelligence.' Which alternative explanation best undermines this conclusion?",
      "en": "Statistics show that children in homes with more TVs solve puzzles faster. An article concludes: 'Watching TV boosts children's intelligence.' Which alternative explanation best undermines this conclusion?"
    },
    "options": {
      "ru": [
        "A) Дети обычно смотрят мультфильмы по утрам.",
        "B) Современные телевизоры имеют более высокое разрешение.",
        "C) Более обеспеченные семьи покупают больше телевизоров, а также чаще вкладываются в репетиторов и развивающие игры (третий фактор).",
        "D) Некоторые дети вообще не любят пазлы."
      ],
      "mix": [
        "A) Children usually watch cartoons in the morning.",
        "B) Modern TVs have higher screen resolution.",
        "C) Wealthier families both buy more TVs and invest more in tutors and educational resources (third factor).",
        "D) Some children dislike puzzles."
      ],
      "en": [
        "A) Children usually watch cartoons in the morning.",
        "B) Modern TVs have higher screen resolution.",
        "C) Wealthier families both buy more TVs and invest more in tutors and educational resources (confounding third factor).",
        "D) Some children dislike puzzles."
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — скрытый третий фактор (доход семьи) объясняет и количество техники в доме, и доступ к качественному обучению.",
        "mix": "C — household income is a third confounding variable driving both TV count and academic support.",
        "en": "C — family wealth is a classic third confounding factor explaining both more TVs and better educational support."
      },
      "distractors": {
        "ru": [
          "A, B, D — не объясняют связь между числом телевизоров и скоростью решения задач."
        ],
        "mix": [
          "A, B, D — do not explain the correlation."
        ],
        "en": [
          "A, B, D — do not explain the correlation."
        ]
      }
    }
  },
  {
    "id": "gcl-q-16",
    "subject": "CT",
    "topic": "Causal Flaws",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "Наблюдение показало, что сотрудники, которые чаще носят с собой бутылку воды на работе, реже жалуются на головную боль. Вывод: «Ношение бутылки воды предотвращает головную боль». В чём главная ошибка рассуждения?",
      "mix": "Employees who carry a water bottle at work report fewer headaches. Conclusion: 'Carrying a water bottle prevents headaches.' What is the main flaw?",
      "en": "Employees who carry a water bottle at work report fewer headaches. Conclusion: 'Carrying a water bottle prevents headaches.' What is the main flaw?"
    },
    "options": {
      "ru": [
        "A) Пластиковые бутылки вредны для экологии.",
        "B) Сотрудники в разных офисах работают разное количество часов.",
        "C) Головная боль бывает только от переутомления.",
        "D) Люди, которые носят воду, вероятнее всего пьют больше воды и в целом внимательнее следят за здоровьем, а не сама бутылка лечит боль."
      ],
      "mix": [
        "A) Plastic bottles harm the environment.",
        "B) Employees in different offices work different hours.",
        "C) Headaches are only caused by overwork.",
        "D) Carrying the bottle is linked to actually drinking water and healthy habits, rather than the bottle itself preventing headaches."
      ],
      "en": [
        "A) Plastic bottles harm the environment.",
        "B) Different offices have different working hours.",
        "C) Headaches are only caused by overwork.",
        "D) People who carry bottles drink more water and follow healthier habits; the bottle itself is not the direct cause."
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — путаница между внешним признаком (ношением бутылки) и реальным фактором (потреблением воды и заботой о здоровье).",
        "mix": "D — confuses a visible marker (carrying a bottle) with the underlying behaviour (hydration/health habits).",
        "en": "D — confuses a proxy indicator (carrying a bottle) with the actual cause (hydration and health habits)."
      },
      "distractors": {
        "ru": [
          "A, C, B — уходят от причинно-следственной ошибки аргумента."
        ],
        "mix": [
          "A, C, B — off-topic or overly absolute."
        ],
        "en": [
          "A, C, B — off-topic or overly absolute."
        ]
      }
    }
  },
  {
    "id": "gcl-q-17",
    "subject": "CT",
    "topic": "Causal Flaws",
    "difficulty": "easy",
    "isMock": false,
    "question": {
      "ru": "«Я надел счастливый синий галстук на экзамен и сдал на высший балл. Значит, этот галстук приносит удачу на экзаменах». Какая классическая ошибка здесь допущена?",
      "mix": "'I wore my lucky blue tie to the exam and got the top score. Therefore, this tie brings exam luck.' Which classic flaw is committed here?",
      "en": "'I wore my lucky blue tie to the exam and got the top score. Therefore, this tie brings exam luck.' Which classic flaw is committed here?"
    },
    "options": {
      "ru": [
        "A) Post hoc: событие произошло после другого, но не из-за него.",
        "B) Обращение к незнанию.",
        "C) Ложная аналогия.",
        "D) Подмена тезиса."
      ],
      "mix": [
        "A) Post hoc fallacy: assuming sequence proves causation.",
        "B) Appeal to ignorance.",
        "C) False analogy.",
        "D) Straw man."
      ],
      "en": [
        "A) Post hoc fallacy: assuming sequence proves causation.",
        "B) Appeal to ignorance.",
        "C) False analogy.",
        "D) Straw man."
      ]
    },
    "correctIndex": 0,
    "explanation": {
      "correct": {
        "ru": "A — ошибка «после этого — значит вследствие этого» (post hoc ergo propter hoc): совпадение по времени выдаётся за причину.",
        "mix": "A — classic post hoc ergo propter hoc: mere temporal sequence treated as causation.",
        "en": "A — post hoc ergo propter hoc: mistaking chronological sequence for cause and effect."
      },
      "distractors": {
        "ru": [
          "B, C, D — не описывают вывод причинности из простого совпадения во времени."
        ],
        "mix": [
          "B, C, D — do not describe temporal-sequence causation errors."
        ],
        "en": [
          "B, C, D — do not fit temporal-sequence causation errors."
        ]
      }
    }
  },
  {
    "id": "gcl-q-18",
    "subject": "CT",
    "topic": "Assumptions",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "«Чтобы снизить количество опозданий на работу, компания должна отменить гибкий график и ввести строгий контроль прихода в 9:00». На каком скрытом допущении держится этот аргумент?",
      "mix": "'To reduce late arrivals, the company should end flexible hours and strictly enforce a 9:00 AM check-in.' What unstated assumption does this argument rely on?",
      "en": "'To reduce late arrivals, the company should end flexible hours and strictly enforce a 9:00 AM check-in.' What unstated assumption does this argument rely on?"
    },
    "options": {
      "ru": [
        "A) Все сотрудники живут рядом с офисом.",
        "B) Введение строгого контроля действительно заставит сотрудников приходить вовремя (а не вызовет, например, увольнения или формальные отметки).",
        "C) Гибкий график существует уже более пяти лет.",
        "D) Утренние пробки не влияют на скорость транспорта."
      ],
      "mix": [
        "A) All employees live near the office.",
        "B) Strictly enforcing a 9:00 AM check-in will actually get staff to arrive on time.",
        "C) Flexible hours have existed for over five years.",
        "D) Morning traffic does not affect commute speed."
      ],
      "en": [
        "A) All employees live near the office.",
        "B) Strictly enforcing a 9:00 AM check-in will actually cause employees to arrive on time.",
        "C) Flexible hours have existed for over five years.",
        "D) Morning traffic does not affect commute speed."
      ]
    },
    "correctIndex": 1,
    "explanation": {
      "correct": {
        "ru": "B — проверка по Negation Test: если строгий контроль НЕ уменьшит опоздания, рекомендация отменить гибкий график ради этой цели теряет смысл.",
        "mix": "B — by the Negation Test, if strict enforcement does NOT reduce lateness, the recommendation collapses.",
        "en": "B — by the Negation Test, if strict enforcement fails to reduce late arrivals, the proposal collapses."
      },
      "distractors": {
        "ru": [
          "A, C, D — не обязательны для работы самого предложения."
        ],
        "mix": [
          "A, C, D — not strictly required by the argument."
        ],
        "en": [
          "A, C, D — not strictly required for the conclusion."
        ]
      }
    }
  },
  {
    "id": "gcl-q-19",
    "subject": "CT",
    "topic": "Assumptions",
    "difficulty": "medium",
    "isMock": false,
    "question": {
      "ru": "«Поскольку продажи электронных книг в этом году выросли на 25%, бумажные библиотеки скоро полностью исчезнут». Какое допущение необходимо для этого прогноза?",
      "mix": "'Because e-book sales grew by 25% this year, physical libraries will soon disappear completely.' What assumption is required for this prediction?",
      "en": "'Because e-book sales grew by 25% this year, physical libraries will soon disappear completely.' What assumption is required for this prediction?"
    },
    "options": {
      "ru": [
        "A) Каждый читатель покупает не менее пяти книг в год.",
        "B) Бумажные книги стоят дороже электронных.",
        "C) Электронные книги заменят все функции бумажных библиотек, а текущий темп вытеснения продолжится.",
        "D) В библиотеках нет бесплатного Wi-Fi."
      ],
      "mix": [
        "A) Every reader buys at least five books a year.",
        "B) Paper books cost more than e-books.",
        "C) E-books fully replace all functions of physical libraries and the displacement trend will continue.",
        "D) Libraries lack free Wi-Fi."
      ],
      "en": [
        "A) Every reader buys at least five books a year.",
        "B) Paper books cost more than e-books.",
        "C) E-books fully replace all functions of physical libraries and the displacement trend will continue.",
        "D) Libraries lack free Wi-Fi."
      ]
    },
    "correctIndex": 2,
    "explanation": {
      "correct": {
        "ru": "C — если электронные книги НЕ заменяют библиотеки (например, люди ходят туда за тишиной, учёбой, архивами), прогноз полного исчезновения рушится.",
        "mix": "C — if e-books do not replace all library functions (study space, archives, community), libraries need not vanish.",
        "en": "C — negating this (if e-books don't replace all library roles) destroys the prediction that physical libraries will vanish."
      },
      "distractors": {
        "ru": [
          "B, A, D — не соединяют рост продаж электронных книг с исчезновением библиотек."
        ],
        "mix": [
          "B, A, D — do not bridge e-book sales to library disappearance."
        ],
        "en": [
          "B, A, D — do not bridge e-book sales to library closure."
        ]
      }
    }
  },
  {
    "id": "gcl-q-20",
    "subject": "CT",
    "topic": "Assumptions",
    "difficulty": "hard",
    "isMock": false,
    "question": {
      "ru": "«Ни один врач не может поставить точный диагноз за три минуты. Следовательно, доктор Асанов допустил ошибку в этом диагнозе». Какое пропущенное звено делает вывод логически завершённым?",
      "mix": "'No doctor can make an accurate diagnosis in three minutes. Therefore, Dr. Asanov made an error in this diagnosis.' Which missing premise completes the argument?",
      "en": "'No doctor can make an accurate diagnosis in three minutes. Therefore, Dr. Asanov made an error in this diagnosis.' Which missing premise completes the argument?"
    },
    "options": {
      "ru": [
        "A) Доктор Асанов — молодой специалист.",
        "B) Точный диагноз всегда требует лабораторных анализов.",
        "C) Все пациенты доктора Асанова жалуются на спешку.",
        "D) Доктор Асанов поставил этот диагноз за три минуты (или быстрее)."
      ],
      "mix": [
        "A) Dr. Asanov is a junior doctor.",
        "B) An accurate diagnosis always requires lab tests.",
        "C) All of Dr. Asanov's patients complain about rushing.",
        "D) Dr. Asanov made this diagnosis in three minutes (or less)."
      ],
      "en": [
        "A) Dr. Asanov is a junior doctor.",
        "B) An accurate diagnosis always requires lab tests.",
        "C) All of Dr. Asanov's patients complain about rushing.",
        "D) Dr. Asanov made this diagnosis in three minutes (or less)."
      ]
    },
    "correctIndex": 3,
    "explanation": {
      "correct": {
        "ru": "D — правило привязано к «трём минутам», но про самого доктора Асанова время не названо. Без факта, что он потратил $\\le 3$ минут, правило к нему не применяется!",
        "mix": "D — the rule only applies to 3-minute diagnoses; without knowing Dr. Asanov took $\\le 3$ minutes, the conclusion fails.",
        "en": "D — the premise only covers diagnoses made in three minutes; we must assume Dr. Asanov took three minutes or less."
      },
      "distractors": {
        "ru": [
          "A, C, B — не связывают конкретный случай с правилом трёх минут."
        ],
        "mix": [
          "A, C, B — do not connect Dr. Asanov's case to the three-minute rule."
        ],
        "en": [
          "A, C, B — do not link Dr. Asanov to the three-minute rule."
        ]
      }
    }
  }
]);
})();
