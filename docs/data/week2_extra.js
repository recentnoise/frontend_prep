/* ============================================================
   data/week2_extra.js — Углубление Недели 2 (w2x-*):
   Практикумы по Assumptions, Evaluating Evidence (RAVEN),
   Logs & Powers, Progressions + новая тема A-Level C1 / TMUA
   (Coordinate Geometry, Circles & Discriminant with Parameters).
   Полная 3-язычная версия (ru / mix / en).
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= EXTRA LESSONS (WEEK 2) =================
  D.lessons.push(
    {
      "id": "w2x-ct-1",
      "subject": "CT",
      "topic": "Assumptions",
      "title": {
        "ru": "Практикум: Допущения (Necessary vs Sufficient) и формат EXCEPT",
        "mix": "Практикум: Assumptions (Necessary vs Sufficient) и Negation Test",
        "en": "Workshop: Necessary vs Sufficient Assumptions & EXCEPT Questions"
      },
      "readTime": "8 мин",
      "summary": {
        "ru": "Как отличать необходимое допущение от достаточного, применять Negation Test без сбоев и не падать в ловушку вопросов с EXCEPT.",
        "mix": "Как отличать Necessary от Sufficient assumption, правильно делать Negation Test и решать EXCEPT-вопросы.",
        "en": "How to distinguish necessary from sufficient assumptions, apply the Negation Test accurately, and handle EXCEPT questions."
      },
      "sections": [
        {
          "type": "theory",
          "title": {
            "ru": "1. Два разных вопроса про допущения",
            "mix": "1. Два типа вопросов про Assumptions",
            "en": "1. Two Distinct Assumption Question Types"
          },
          "content": {
            "ru": "<p>На экзамене встречаются два похожих по звучанию вопроса, но логика у них разная:</p><ul><li><strong>Необходимое допущение (Necessary Assumption):</strong> «На каком допущении <em>держится</em> аргумент?» (<em>depends on / assumes</em>). Оно не обязано полностью доказывать вывод — оно лишь не даёт выводу рассыпаться. Проверяем через <strong>Negation Test</strong>: отрицаем вариант; если вывод рухнул — это правильный ответ.</li><li><strong>Достаточное допущение (Sufficient Assumption):</strong> «Какое утверждение делает вывод <em>гарантированно верным</em>?» (<em>if added, justifies / makes the conclusion follow logically</em>). Оно заполняет разрыв на 100%, даже если звучит сильнее минимума.</li></ul><p><strong>Пример разницы:</strong> «Эта машина зелёная. Значит, она не принадлежит Дэну».</p><p>И необходимое, и достаточное звено здесь: <em>«У Дэна нет зелёной машины»</em>. Если отрицать его («у Дэна есть хотя бы одна зелёная машина»), вывод сразу рушится. А если добавить его к посылке, вывод становится логически железным.</p><p><strong>Соседний чип:</strong> если вопрос спрашивает не допущение, а <strong>объективное резюме</strong> (тон и маркеры оценки), это чип Tone &amp; Neutrality — см. конспекты w1-ct-1 и gcl-lesson-1.</p>",
            "mix": "<p>На экзамене встречаются два разных вопроса про <strong>assumptions</strong>:</p><ul><li><strong>Necessary Assumption</strong> (<em>depends on / assumes</em>): без этого допущения вывод рассыпается. Проверка — <strong>Negation Test</strong>: отрицаем вариант, и если вывод рухнул, ответ верный.</li><li><strong>Sufficient Assumption</strong> (<em>if added, allows the conclusion to be properly drawn</em>): полностью закрывает логический разрыв и делает вывод 100% обязательным.</li></ul><p><strong>Пример:</strong> «Эта машина зелёная. Значит, она не принадлежит Дэну». Скрытое звено: <em>«У Дэна нет зелёной машины»</em>. Отрицание («у Дэна есть зелёная машина») мгновенно ломает вывод.</p><p><strong>Sibling chip:</strong> если вопрос про <strong>объективное резюме</strong> (тон, маркеры оценки), а не про допущение — это чип Tone &amp; Neutrality (w1-ct-1, gcl-lesson-1).</p>",
            "en": "<p>Admissions tests ask two different assumption questions that require slightly different strategies:</p><ul><li><strong>Necessary Assumption</strong> (<em>depends on / assumes</em>): a condition the argument must rely on. Use the <strong>Negation Test</strong>: negate the option; if the conclusion collapses, it is necessary.</li><li><strong>Sufficient Assumption</strong> (<em>if added, justifies the conclusion</em>): a premise strong enough to guarantee the conclusion follows logically.</li></ul><p><strong>Example:</strong> \"That car is green. Therefore, it cannot belong to Dan.\" The missing link is <em>\"Dan does not own a green car.\"</em> Negating it (\"Dan owns a green car\") destroys the conclusion, while adding it makes the argument airtight.</p><p><strong>Sibling chip:</strong> if the question asks for an <strong>objective summary</strong> (tone and evaluative markers) instead of an assumption, that is the Tone &amp; Neutrality chip — see w1-ct-1 and gcl-lesson-1.</p>"
          }
        },
        {
          "type": "algorithm",
          "title": {
            "ru": "2. Как решать вопросы с EXCEPT и скрытым отрицанием",
            "mix": "2. Вопросы EXCEPT и точный Negation Test",
            "en": "2. Solving EXCEPT Questions & Exact Negation"
          },
          "content": {
            "ru": "<p>Иногда вопрос звучит так: <em>«На всём нижеперечисленном аргумент держится, КРОМЕ (EXCEPT)...»</em>. Это значит, что <strong>4 варианта являются реальными опорами аргумента</strong>, и только 1 — лишний (при его отрицании вывод всё равно выживает).</p><p><strong>Правило точного отрицания:</strong></p><ul><li>«Ни один турист не заметит нефть» → отрицание: <em>«Хотя бы один турист заметит...»</em> (а не «все заметят»!).</li><li>«Все подлинные купюры имеют уникальный номер» → отрицание: <em>«Некоторые подлинные купюры могут иметь одинаковые номера»</em> (сразу ломает вывод о подделке!).</li></ul><p><strong>Полный разбор EXCEPT на четырёх вариантах (задача про бухгалтерию).</strong> Аргумент: «Продуктивность бухгалтерии резко скачет за две недели до отпуска → желание скорее уйти в отпуск мотивирует сотрудников». Варианты:</p><ul><li>A) «Простого требования закрыть все текущие задачи перед отпуском нет». Отрицание: <em>требование есть</em> → скачок могут объяснять дедлайны, а не мотивация → вывод шатается → <strong>опора аргумента</strong> ✓.</li><li>B) «Сотрудники действительно знают о датах своего отпуска заранее». Отрицание: <em>не знают</em> → чем мотивировать? → вывод рушится → <strong>опора</strong> ✓.</li><li>C) «Скачок продуктивности не объясняется сезонностью (отпуска в отделе берут только в спокойные месяцы)». Отрицание: <em>объясняется сезонностью</em> → мотивация ни при чём → <strong>опора</strong> ✓.</li><li>D) «Сотрудники других отделов работают менее продуктивно перед отпуском». Отрицание: <em>и в других отделах так же</em> → вывод про бухгалтерию не меняется → <strong>выживает</strong> ✗ → это и есть EXCEPT-ответ.</li></ul><p>Правило EXCEPT: три отрицания рушат аргумент, одно — нет; «кроме» = то единственное, что не рушит.</p>",
            "mix": "<p>В формате <em>«The argument depends on all of the following EXCEPT...»</em> сразу <strong>4 варианта являются опорами</strong>, а 1 — нет (при его отрицании вывод выживает).</p><p><strong>Правило точного Negation Test:</strong></p><ul><li><code>All A are B</code> → отрицание <code>Not all A are B</code> (достаточно одного исключения).</li><li><code>No A is B</code> → отрицание <code>At least one A is B</code>.</li></ul><p>Пример из учебника: «У двух купюр одинаковый серийный номер → хотя бы одна фальшивая». Если отрицать скрытое допущение («некоторые подлинные купюры имеют дублирующийся номер»), аргумент сразу рушится.</p><p><strong>Полный EXCEPT-разбор (бухгалтерия).</strong> Аргумент: «скачок продуктивности перед отпуском → мотивация отпуском». A) нет требования закрыть задачи — отрицание «требование есть» → дедлайны объясняют скачок → опора ✓; B) знают даты заранее — отрицание «не знают» → нечем мотивировать → опора ✓; C) скачок не сезонный — отрицание «сезонность объясняет» → опора ✓; D) другие отделы менее продуктивны — отрицание «и у них так же» → вывод не меняется → <strong>EXCEPT-ответ</strong>.</p><p>EXCEPT = то единственное, отрицание которого НЕ рушит аргумент.</p>",
            "en": "<p>In an <em>EXCEPT</em> assumption question (<em>\"The argument relies on all of the following EXCEPT...\"</em>), <strong>four options are genuine assumptions</strong>, and only one is not needed (negating it leaves the conclusion intact).</p><p><strong>Exact logical negation rules:</strong></p><ul><li><code>All A are B</code> negates to <code>Not all A are B</code> (at least one A is not B).</li><li><code>No A is B</code> negates to <code>At least one A is B</code>.</li></ul><p><strong>Classic example:</strong> \"Two banknotes have the same serial number, so at least one is forged.\" Negating the hidden premise (\"some genuine banknotes can share serial numbers\") immediately breaks the argument.</p><p><strong>A full four-option EXCEPT walkthrough (the accounting case).</strong> Argument: 'accountants' productivity spikes in the two weeks before vacation, so the desire to leave motivates them.' A) 'no simple rule forces them to finish all tasks first' — negated ('the rule exists'), deadlines could explain the spike → a genuine support. B) 'they know their vacation dates in advance' — negated ('they don't know'), nothing to be motivated by → a genuine support. C) 'the spike is not explained by seasonality (vacations only in quiet months)' — negated ('seasonality explains it'), motivation is irrelevant → a genuine support. D) 'other departments are less productive before vacation' — negated ('other departments behave the same'), the conclusion about accountants is untouched → <strong>this is the EXCEPT answer</strong>.</p><p>EXCEPT = the one option whose negation leaves the argument standing.</p>"
          }
        },
        {
          "type": "trap",
          "title": {
            "ru": "3. Четыре частые ловушки в неверных вариантах",
            "mix": "3. Четыре ловушки дистракторов",
            "en": "3. Four Classic Distractor Traps"
          },
          "content": {
            "ru": "<ul><li><strong>Пересказ посылки или вывода:</strong> звучит знакомо, но не закрывает разрыв между ними.</li><li><strong>Усиление в 100 раз (Extreme wording):</strong> слова <code>always</code>, <code>never</code>, <code>only</code>, <code>best</code>. Автор мог иметь в виду «большинство», а не «абсолютно все».</li><li><strong>Вне рамок (Out of scope):</strong> рассуждает о стоимости, этике или других странах, о которых автор вывода вообще не говорил.</li><li><strong>Ослабляющий вариант:</strong> вместо того чтобы поддерживать вывод, наоборот его подрывает — такой ответ на экзамене сразу вычёркиваем.</li></ul>",
            "mix": "<ul><li><strong>Restatement:</strong> просто перефразирует посылку или вывод, не связывая их.</li><li><strong>Extreme wording:</strong> слова <code>always</code>, <code>never</code>, <code>impossible</code>, <code>all</code> — слишком сильные для необходимого допущения.</li><li><strong>Out of scope:</strong> вводит новую тему (цену, мораль, другие города), которой нет в выводе.</li><li><strong>Weakener:</strong> противоречит выводу вместо того, чтобы его поддерживать.</li></ul>",
            "en": "<ul><li><strong>Restatement:</strong> merely repeats a stated premise or the conclusion without bridging the gap.</li><li><strong>Extreme wording:</strong> uses <code>always</code>, <code>never</code>, <code>only</code>, or <code>all</code> when the argument only needs a milder claim.</li><li><strong>Out of scope:</strong> brings in unrelated factors (cost, ethics, other regions) absent from the conclusion.</li><li><strong>Weakener:</strong> actually undermines the conclusion rather than supporting it.</li></ul>"
          }
        }
      ]
    },
    {
      "id": "w2x-ct-2",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "title": {
        "ru": "Практикум: Оценка источников (RAVEN), Corroboration и Two-Paths Test",
        "mix": "Практикум: Evaluating Evidence (RAVEN, Corroboration, Two-Paths Test)",
        "en": "Workshop: Source Credibility (RAVEN), Corroboration & Two-Paths Test"
      },
      "readTime": "7 мин",
      "summary": {
        "ru": "Пять критериев надёжности источника RAVEN, почему сговор свидетелей убивает ценность показаний и как безошибочно решать вопросы Evaluate.",
        "mix": "Критерии RAVEN, проверка правдоподобности и независимого подтверждения (corroboration), плюс Two-Paths Test.",
        "en": "The RAVEN credibility checklist, plausibility & independent corroboration, and the Two-Paths Test for Evaluate questions."
      },
      "sections": [
        {
          "type": "theory",
          "title": {
            "ru": "1. Пять критериев надёжности источника — RAVEN",
            "mix": "1. Формула надёжности источника RAVEN",
            "en": "1. The RAVEN Source Reliability Checklist"
          },
          "content": {
            "ru": "<p>Когда аргумент опирается на свидетеля, статью или отчёт, оцени источник по акрониму <strong>RAVEN</strong>:</p><ul><li><strong>R — Reputation (Репутация):</strong> доверяют ли этому источнику обычно, не ловили ли на выдумках?</li><li><strong>A — Ability to observe (Возможность наблюдать):</strong> мог ли человек реально видеть/слышать то, о чём говорит (темнота, расстояние, время)?</li><li><strong>V — Vested interest (Личная выгода):</strong> получит ли свидетель деньги, славу, избежит ли наказания, если ему поверят?</li><li><strong>E — Expertise (Экспертность):</strong> разбирается ли источник в теме (прохожий ≠ судебный эксперт)?</li><li><strong>N — Neutrality (Нейтральность):</strong> нет ли у автора явной предвзятости или конфликта интересов?</li></ul>",
            "mix": "<p>Для проверки достоверности (credibility) любого свидетеля или отчёта используй <strong>RAVEN</strong>:</p><ul><li><strong>R — Reputation:</strong> репутация источника и история прошлых ошибок.</li><li><strong>A — Ability to observe:</strong> мог ли очевидец физически видеть/слышать событие.</li><li><strong>V — Vested interest:</strong> есть ли личный мотив или выгода исказить факты.</li><li><strong>E — Expertise:</strong> есть ли профильные знания по предмету.</li><li><strong>N — Neutrality:</strong> нейтрален ли источник или занимает сторону.</li></ul>",
            "en": "<p>When evaluating eyewitnesses, reports, or studies, check source reliability with the <strong>RAVEN</strong> framework:</p><ul><li><strong>R — Reputation:</strong> track record for accuracy.</li><li><strong>A — Ability to observe:</strong> whether the witness was actually in a position to see or hear clearly.</li><li><strong>V — Vested interest:</strong> any financial, legal, or personal motive to lie or exaggerate.</li><li><strong>E — Expertise:</strong> relevant qualifications or specialist knowledge.</li><li><strong>N — Neutrality:</strong> absence of bias or taking a side.</li></ul>"
          }
        },
        {
          "type": "algorithm",
          "title": {
            "ru": "2. Подтверждение (Corroboration) и правило независимости",
            "mix": "2. Corroboration и независимость источников",
            "en": "2. Corroboration & Witness Independence"
          },
          "content": {
            "ru": "<p><strong>Подтверждение (Corroboration)</strong> работает только тогда, когда источники <strong>независимы друг от друга</strong> (или используют разные типы данных: видео + статистика + независимый очевидец).</p><p><strong>Важная ловушка:</strong> если два свидетеля дали слово в слово одинаковые показания, но выяснилось, что перед допросом они <strong>обсуждали случившееся вместе</strong>, их достоверность <em>падает</em>, а не растёт — потому что появляется риск сговора или взаимного внушения.</p>",
            "mix": "<p><strong>Corroboration</strong> усиливает доказательство только если источники <strong>независимы</strong> (например, независимая статистика + свидетель, не знакомый с другими).</p><p><strong>Ловушка:</strong> если два очевидца перед опросом <em>созвонились или обсудили детали (conferred)</em>, их согласие НЕ усиливает, а <strong>снижает credibility</strong>.</p>",
            "en": "<p><strong>Corroboration</strong> is strongest when independent sources—or different types of evidence such as statistics and eyewitnesses—agree.</p><p><strong>Key trap:</strong> if two witnesses give identical accounts after it emerges that they <strong>conferred beforehand</strong>, that actually <em>detracts</em> from their credibility rather than strengthening it.</p>"
          }
        },
        {
          "type": "trap",
          "title": {
            "ru": "3. Тест двух путей (Two-Paths Test) для вопросов Evaluate",
            "mix": "3. Two-Paths Test для вопросов «Which would be most useful to know?»",
            "en": "3. The Two-Paths Test for Evaluate Questions"
          },
          "content": {
            "ru": "<p>Если вопрос спрашивает: <em>«Какую информацию полезнее всего выяснить, чтобы оценить аргумент?»</em> — ответ должен быть нейтральным вопросом с <strong>двумя противоположными развилками</strong>:</p><ol><li>При одном ответе («Да» / высокое число) аргумент <strong>усиливается</strong>.</li><li>При другом ответе («Нет» / низкое число) аргумент <strong>разрушается</strong>.</li></ol><p>Если оба возможных ответа на вопрос ничего не меняют в выводе — этот вариант <strong>неверный</strong>.</p>",
            "mix": "<p>В вопросах типа <em>«In order to evaluate the argument, it would be most useful to know whether...»</em> примени <strong>Two-Paths Test</strong>:</p><ol><li>Ответ «Да» (или высокое значение) → заметно <strong>усиливает</strong> вывод.</li><li>Ответ «Нет» (или низкое значение) → заметно <strong>ослабляет</strong> вывод.</li></ol><p>Вариант, который при любом исходе не влияет на вывод, сразу отбрасываем.</p>",
            "en": "<p>For <em>Evaluate</em> questions (<em>\"Which of the following would be most useful to know?\"</em>), apply the <strong>Two-Paths Test</strong>:</p><ol><li>One possible answer (e.g. Yes / high) clearly <strong>strengthens</strong> the conclusion.</li><li>The opposite answer (e.g. No / low) clearly <strong>weakens</strong> the conclusion.</li></ol><p>Any option whose answer makes no difference either way is wrong.</p>"
          }
        },
        {
          "type": "algorithm",
          "title": {
            "ru": "4. Мини-практикум: Two-Paths Test в действии",
            "mix": "4. Мини-практикум: Two-Paths Test на конкретном кейсе",
            "en": "4. Mini-Workshop: The Two-Paths Test in Action"
          },
          "content": {
            "ru": "<p><strong>Кейс:</strong> в школе внедрили планшеты на уроках истории; через семестр средний балл по истории вырос на 12%. Методолог заключает: «Рост дали планшеты».</p><p><strong>Вопрос Evaluate:</strong> «Что полезнее всего выяснить, чтобы оценить вывод?» Прогоним вопрос «Поменялись ли оценки по другим предметам за тот же период?» через две ветки Two-Paths Test: <strong>«Да»</strong> — все предметы выросли одинаково → работает общий фактор (например, более сильная подготовка к экзаменам или изменились критерии оценки), и заслуга планшетов уменьшается; <strong>«Нет»</strong> — выросла только история → версия про планшеты усиливается. Ветки толкают вывод в противоположные стороны — вопрос верный.</p><p>А вот «Понравилась ли учителю новая программа?» при любом ответе даёт одно и то же «и что дальше?» — вывод не меняется, такой вариант отбрасываем.</p><p><strong>RAVEN одной строкой:</strong> если методолог сам автор программы планшетов и получает премию за результат — это Vested interest, и его «доказательству» нужен независимый источник (Corroboration).</p>",
            "mix": "<p><strong>Кейс:</strong> планшеты на уроках истории → средний балл по истории +12% за семестр. Методолог: «Рост дали планшеты».</p><p><strong>Two-Paths Test в действии:</strong> вопрос «Поменялись ли оценки по другим предметам за тот же период?» — <em>«Да»</em>: общий фактор (сильнее готовятся к экзаменам) объясняет рост всех предметов → заслуга планшетов уменьшается; <em>«Нет»</em>: выросла только история → версия про планшеты усиливается. Противоположные ветки — вопрос проходит тест. «Учителю понравилась программа?» — один и тот же «so what?» при любом ответе, Out of Scope.</p><p><strong>RAVEN одной строкой:</strong> методолог — автор программы и получает премию за результат → Vested interest, нужен независимый источник.</p>",
            "en": "<p><strong>Case:</strong> a school introduced tablets in history lessons; a term later, average history scores rose by 12%. The methodologist concludes: 'The tablets caused the rise.'</p><p><strong>Two-Paths Test in action:</strong> test the question 'Did scores in other subjects change over the same period?' — <em>'Yes'</em>: a common factor (stronger exam preparation) lifts every subject, so the tablets lose credit; <em>'No'</em>: only history improved, which strengthens the tablet claim. The branches push the conclusion in opposite directions — the question passes. 'Did the teacher like the programme?' yields the same 'so what?' either way — out of scope.</p><p><strong>RAVEN in one line:</strong> the methodologist wrote the programme and earns a bonus on the results — a Vested interest, so his 'proof' needs an independent source.</p>"
          }
        }
      ]
    },
    {
      "id": "w2x-math-1",
      "subject": "Math",
      "topic": "Logs & Powers",
      "title": {
        "ru": "Практикум: Сложные степени, модули в показателях и ОДЗ логарифмов",
        "mix": "Практикум: Logs & Powers (модули, смена основания, квадратная замена)",
        "en": "Workshop: Exponential Equations with Modulus, Base Change & Log Domain"
      },
      "readTime": "7 мин",
      "summary": {
        "ru": "Пошаговый разбор экзаменационных типов из Dec26 Mock и A-Level: уравнения с модулем в показателе, смена основания, вложенные логарифмы и скрытая ОДЗ.",
        "mix": "Пошаговые разборы задач уровня Mock: $25^{|x-2|}=5^{3x-1}$, смена основания и проверка ОДЗ.",
        "en": "Step-by-step solutions for mock-level problems: modulus in exponents, change of base, nested logs, and domain checks."
      },
      "sections": [
        {
          "type": "theory",
          "title": {
            "ru": "1. Пять рабочих приёмов без калькулятора",
            "mix": "1. Пять приёмов для Logs & Powers без калькулятора",
            "en": "1. Five No-Calculator Techniques for Logs & Powers"
          },
          "content": {
            "ru": "<ul><li><strong>Сведение к одному основанию:</strong> $4^x = 2^{2x}$, $9^x = 3^{2x}$, $25^{|x-2|} = 5^{2|x-2|}$.</li><li><strong>Вынос меньшей степени за скобку:</strong> в сумме $3^{x+2} + 2 \\cdot 3^{x-1} = 87$ выносим $3^{x-1}$: $3^{x-1}(3^3 + 2) = 87 \\implies 3^{x-1} \\cdot 29 = 87 \\implies 3^{x-1} = 3 \\implies x = 2$.</li><li><strong>Вынос степени из основания логарифма:</strong> $\\log_{b^k}(x^m) = \\frac{m}{k}\\log_b x$.</li><li><strong>Дробные и отрицательные показатели:</strong> $a^{m/n} = \\sqrt[n]{a^m}$ и $a^{-n} = \\frac{1}{a^n}$. Пример: $8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$, $27^{-1/3} = \\frac{1}{\\sqrt[3]{27}} = \\frac{1}{3}$, $4^{-1/2} = \\frac{1}{2}$.</li><li><strong>Жёсткое ОДЗ:</strong> для $\\log_b(f(x))$ всегда $f(x) > 0$, а для основания $b > 0$ и $b \\ne 1$.</li></ul>",
            "mix": "<ul><li><strong>Same base:</strong> $25^{|x-2|} = 5^{2|x-2|}$, $9^x = 3^{2x}$.</li><li><strong>Factor out smallest power:</strong> $3^{x+2} + 2\\cdot 3^{x-1} = 87 \\implies 3^{x-1}(27 + 2) = 87 \\implies 3^{x-1} = 3 \\implies x = 2$.</li><li><strong>Power in base:</strong> $\\log_{b^k}(x^m) = \\frac{m}{k}\\log_b x$.</li><li><strong>Fractional & negative exponents:</strong> $a^{m/n} = \\sqrt[n]{a^m}$, $a^{-n} = \\frac{1}{a^n}$: $8^{2/3} = (\\sqrt[3]{8})^2 = 4$, $27^{-1/3} = \\frac{1}{3}$.</li><li><strong>Domain (ОДЗ):</strong> аргумент строго $> 0$, основание $> 0$ и $\\ne 1$.</li></ul>",
            "en": "<ul><li><strong>Match the base:</strong> $25^{|x-2|} = 5^{2|x-2|}$, $9^x = 3^{2x}$.</li><li><strong>Factor out the smallest power:</strong> $3^{x+2} + 2\\cdot 3^{x-1} = 87 \\implies 3^{x-1}(27 + 2) = 87 \\implies 3^{x-1} = 3 \\implies x = 2$.</li><li><strong>Base-power rule:</strong> $\\log_{b^k}(x^m) = \\frac{m}{k}\\log_b x$.</li><li><strong>Fractional & negative exponents:</strong> $a^{m/n} = \\sqrt[n]{a^m}$ and $a^{-n} = \\frac{1}{a^n}$. Example: $8^{2/3} = (\\sqrt[3]{8})^2 = 4$ and $27^{-1/3} = \\frac{1}{3}$.</li><li><strong>Domain check:</strong> argument must be strictly $> 0$; base $> 0$ and $\\ne 1$.</li></ul>"
          }
        },
        {
          "type": "algorithm",
          "title": {
            "ru": "2. Разбор трёх задач экзаменационного уровня",
            "mix": "2. Пошаговые разборы (Mock Level)",
            "en": "2. Three Worked Mock-Level Examples"
          },
          "content": {
            "ru": "<p><strong>Пример А (модуль в показателе):</strong> Решить $25^{|x-2|} = 5^{3x-1}$.</p><p>Приводим к основанию $5$: $2|x - 2| = 3x - 1$. Справа стоит $3x - 1$, а слева $\\ge 0$, значит <strong>сразу условие $3x - 1 \\ge 0 \\implies x \\ge \\frac{1}{3}$</strong>.</p><p>Раскрываем модуль:</p><ol><li>При $x \\ge 2$: $2(x - 2) = 3x - 1 \\implies 2x - 4 = 3x - 1 \\implies x = -3$ (не подходит под $x \\ge 2$, отбрасываем!).</li><li>При $x < 2$: $2(2 - x) = 3x - 1 \\implies 4 - 2x = 3x - 1 \\implies 5x = 5 \\implies x = 1$ (проверка: $1 < 2$ и $3(1)-1 = 2 \\ge 0$ ✓).</li></ol><p><strong>Пример Б (смена основания):</strong> $\\log_3 x + \\log_9 x = 6$. Заменяем $\\log_9 x = \\log_{3^2} x = \\frac{1}{2}\\log_3 x$. Тогда $\\frac{3}{2}\\log_3 x = 6 \\implies \\log_3 x = 4 \\implies x = 81$.</p><p><strong>Пример В (квадратное уравнение с логарифмом):</strong> $\\log_5(5x + 10) - \\log_5 x = 2 \\implies \\log_5\\!\\left(\\frac{5x+10}{x}\\right) = 2 \\implies \\frac{5x+10}{x} = 25 \\implies 5x+10 = 25x \\implies x = \\frac{1}{2}$ (проверка: $x > 0$ ✓).</p>",
            "mix": "<p><strong>Пример А:</strong> $25^{|x-2|} = 5^{3x-1} \\implies 2|x-2| = 3x-1$.</p><p>1) $x \\ge 2 \\implies 2x - 4 = 3x - 1 \\implies x = -3$ (отбросили, так как $-3 < 2$).<br>2) $x < 2 \\implies 4 - 2x = 3x - 1 \\implies 5x = 5 \\implies x = 1$ ✓.</p><p><strong>Пример Б:</strong> $\\log_3 x + \\log_9 x = 6 \\implies \\log_3 x + \\frac{1}{2}\\log_3 x = 6 \\implies \\log_3 x = 4 \\implies x = 81$.</p><p><strong>Пример В:</strong> $\\log_5(5x+10) - \\log_5 x = 2 \\implies \\frac{5x+10}{x} = 5^2 = 25 \\implies x = \\frac{1}{2}$ (ОДЗ $x>0$ ✓).</p>",
            "en": "<p><strong>Example A (Modulus in exponent):</strong> Solve $25^{|x-2|} = 5^{3x-1}$.</p><p>Match base $5$: $2|x - 2| = 3x - 1$. The left side is $\\ge 0$, so the right side must satisfy <strong>$3x - 1 \\ge 0 \\implies x \\ge \\frac{1}{3}$</strong>. Case 1 ($x \\ge 2$): $2x - 4 = 3x - 1 \\implies x = -3$ (invalid, since $-3 < 2$). Case 2 ($x < 2$): $4 - 2x = 3x - 1 \\implies 5x = 5 \\implies x = 1$ (valid ✓).</p><p><strong>Example B (Change of base):</strong> $\\log_3 x + \\log_9 x = 6 \\implies \\log_3 x + \\frac{1}{2}\\log_3 x = 6 \\implies \\frac{3}{2}\\log_3 x = 6 \\implies x = 3^4 = 81$.</p><p><strong>Example C (Quotient rule):</strong> $\\log_5(5x+10) - \\log_5 x = 2 \\implies \\frac{5x+10}{x} = 25 \\implies 20x = 10 \\implies x = \\frac{1}{2}$ (domain $x>0$ ✓).</p>"
          }
        },
        {
          "type": "trap",
          "title": {
            "ru": "3. Главные ловушки",
            "mix": "3. Частые ошибки",
            "en": "3. Common Traps"
          },
          "content": {
            "ru": "<ul><li>При решении $2\\log_2 x = \\log_2(x+6)$ превращать $2\\log_2 x$ в $\\log_2(x^2)$ можно, но потом <strong>отрицательный корень $x$ нужно выбросить</strong>, потому что в исходном уравнении стояло $\\log_2 x$ ($x > 0$)!</li><li>В показательных уравнениях с модулем забытый корень или не отброшенный посторонний корень — самая частая ошибка. Всегда подставляй ответ обратно.</li></ul>",
            "mix": "<ul><li>Из $2\\log_2 x = \\log_2(x+6)$ получаем $x^2 = x+6 \\implies x = 3$ или $x = -2$. Корень $-2$ нужно отбросить из-за исходного $\\log_2 x$ ($x > 0$).</li><li>Всегда подставляй корни из модульных уравнений обратно в исходную запись.</li></ul>",
            "en": "<ul><li>When solving $2\\log_2 x = \\log_2(x+6)$, converting to $\\log_2(x^2)$ yields $x=3$ and $x=-2$, but $x=-2$ violates the original domain $x > 0$ and must be rejected.</li><li>Always substitute candidate roots from modulus equations back into the original equation.</li></ul>"
          }
        }
      ]
    },
    {
      "id": "w2x-math-2",
      "subject": "Math",
      "topic": "Progressions",
      "title": {
        "ru": "Практикум: Хитрые трюки в AP/GP, сумма до бесконечности и телескопические ряды",
        "mix": "Практикум: Progressions (AP/GP, $S_\\infty$, $a_n = S_n - S_{n-1}$, телескоп)",
        "en": "Workshop: Advanced AP/GP Tricks, Sum to Infinity & Telescoping Series"
      },
      "readTime": "8 мин",
      "summary": {
        "ru": "Как находить разность между соседними членами последовательности, использовать условие $S_\\infty$ и решать текстовые задачи на прогрессии. Плюс два разбора из банка: мяч с отскоком (физический смысл $S_\\infty$) и сумма при $r < 0$.",
        "mix": "Разбор приёмов $a_n = S_n - S_{n-1}$, $S_\\infty$ и телескопических разностей из Dec26 Mock. Новое: мяч с отскоком ($S_\\infty$ в физике) и GP с $r < 0$.",
        "en": "Using $a_n = S_n - S_{n-1}$, geometric sum to infinity $S_\\infty$, and telescoping differences. New: the bouncing-ball sum ($S_\\infty$ in physics) and a GP with $r < 0$."
      },
      "sections": [
        {
          "type": "theory",
          "title": {
            "ru": "1. Три приёма сверх базовых формул",
            "mix": "1. Три продвинутых приёма для прогрессий",
            "en": "1. Three High-Yield Sequence Techniques"
          },
          "content": {
            "ru": "<ul><li><strong>Связь $a_n$ и $S_n$:</strong> если дана формула суммы $S_n$, то $a_1 = S_1$, а при $n \\ge 2$ всегда $a_n = S_n - S_{n-1}$.</li><li><strong>Бесконечная геометрическая прогрессия:</strong> $S_\\infty = \\dfrac{b_1}{1 - r}$ существует <strong>только при $|r| < 1$</strong> (то есть $-1 < r < 1$). Если $r = 1.2$, сумма не сходится!</li><li><strong>Телескопическая разность:</strong> $\\dfrac{1}{n(n+1)} = \\dfrac{1}{n} - \\dfrac{1}{n+1}$. При сложении или вычитании соседних дробей середина сокращается.</li></ul>",
            "mix": "<ul><li><strong>Из суммы в член:</strong> $a_1 = S_1$, а $a_n = S_n - S_{n-1}$ для $n \\ge 2$.</li><li><strong>Sum to infinity:</strong> $S_\\infty = \\dfrac{b_1}{1-r}$ работает только когда $|r| < 1$.</li><li><strong>Telescoping identity:</strong> $\\dfrac{1}{n(n+1)} = \\dfrac{1}{n} - \\dfrac{1}{n+1}$ — экономит кучу времени в дробях.</li></ul>",
            "en": "<ul><li><strong>Term from partial sum:</strong> $a_1 = S_1$, and for $n \\ge 2$, $a_n = S_n - S_{n-1}$.</li><li><strong>Sum to infinity:</strong> $S_\\infty = \\dfrac{b_1}{1-r}$ is valid only if $|r| < 1$.</li><li><strong>Telescoping identity:</strong> $\\dfrac{1}{n(n+1)} = \\dfrac{1}{n} - \\dfrac{1}{n+1}$.</li></ul>"
          }
        },
        {
          "type": "algorithm",
          "title": {
            "ru": "2. Примеры с полным решением",
            "mix": "2. Примеры с разбором",
            "en": "2. Worked Examples"
          },
          "content": {
            "ru": "<p><strong>Пример 1 (отношение членов AP из пробника):</strong> В AP $a_1 = 4$, а отношение $a_3 : a_2 = 5 : 4$. Найти сумму первых 6 членов.</p><p>Записываем: $\\dfrac{4 + 2d}{4 + d} = \\dfrac{5}{4} \\implies 16 + 8d = 20 + 5d \\implies 3d = 4 \\implies d = \\frac{4}{3}$ (если же в условии $a_3 : a_2 = 3:2$, то $8+4d = 12+3d \\implies d=4$). Тогда $S_6 = \\frac{6}{2}(2a_1 + 5d) = 3\\left(2 \\cdot 4 + 5 \\cdot \\frac{4}{3}\\right) = 3 \\cdot \\left(8 + \\frac{20}{3}\\right) = 24 + 20 = 44$.</p><p><strong>Пример 2 (телескопическая разность из пробника №25):</strong> Для $a_n = \\dfrac{1}{n(n+1)}$ найти $a_n - a_{n+1}$.</p><p>$a_n - a_{n+1} = \\dfrac{1}{n(n+1)} - \\dfrac{1}{(n+1)(n+2)} = \\dfrac{(n+2) - n}{n(n+1)(n+2)} = \\dfrac{2}{n(n+1)(n+2)}$.</p>",
            "mix": "<p><strong>Пример 1:</strong> В AP $a_1 = 3$, а $a_4 : a_2 = 2 : 1$. Найти $S_5$.</p><p>$\\dfrac{3 + 3d}{3 + d} = 2 \\implies 3 + 3d = 6 + 2d \\implies d = 3$. Тогда $S_5 = \\frac{5}{2}(2\\cdot 3 + 4\\cdot 3) = \\frac{5}{2} \\cdot 18 = 45$.</p><p><strong>Пример 2 (Mock #25):</strong> $a_n = \\dfrac{1}{n(n+1)}$. Найти $a_n - a_{n+1}$.</p><p>$\\dfrac{1}{n(n+1)} - \\dfrac{1}{(n+1)(n+2)} = \\dfrac{(n+2) - n}{n(n+1)(n+2)} = \\dfrac{2}{n(n+1)(n+2)}$.</p>",
            "en": "<p><strong>Example 1:</strong> In an AP, $a_1 = 3$ and $a_4 : a_2 = 2 : 1$. Find $S_5$.</p><p>$\\dfrac{3 + 3d}{3 + d} = 2 \\implies 3 + 3d = 6 + 2d \\implies d = 3$. Then $S_5 = \\frac{5}{2}(2(3) + 4(3)) = 45$.</p><p><strong>Example 2 (Mock #25):</strong> If $a_n = \\dfrac{1}{n(n+1)}$, find $a_n - a_{n+1}$.</p><p>$\\dfrac{1}{n(n+1)} - \\dfrac{1}{(n+1)(n+2)} = \\dfrac{(n+2) - n}{n(n+1)(n+2)} = \\dfrac{2}{n(n+1)(n+2)}$.</p>"
          }
        },
        {
          "type": "example",
          "title": {
            "ru": "3. Задачи из банка: мяч с отскоком и прогрессия с $r < 0$",
            "mix": "3. Задачи из банка: отскок мяча ($S_\\infty$) и GP с $r < 0$",
            "en": "3. Bank Problems: the Bouncing Ball and a GP with $r < 0$"
          },
          "content": {
            "ru": "<p><strong>Пример 3 (мяч с отскоком — физический смысл $S_\\infty$):</strong> Мяч сбрасывают с высоты $16$ м; каждый отскок — на $\\frac{1}{4}$ предыдущей высоты. Какое общее расстояние пройдёт мяч до остановки?</p><p><strong>Физика:</strong> первое падение ($16$ м) мяч проходит ОДИН раз — только вниз. Зато каждый отскок — это путь вверх И вниз, то есть двойное расстояние: $2 \\cdot 4$, $2 \\cdot 1$, $2 \\cdot \\frac{1}{4}$, …</p><p>Высоты отскоков образуют убывающую GP с $b_1 = 4$ и $r = \\frac{1}{4}$: сумма одного направления $= \\frac{4}{1 - 1/4} = \\frac{16}{3}$. Удваиваем: $2 \\cdot \\frac{16}{3} = \\frac{32}{3}$.</p><p><strong>Ответ:</strong> $16 + \\frac{32}{3} = 26\\frac{2}{3}$ м. Ловушки: удвоить и первое падение — получится $42\\frac{2}{3}$; забыть $\\times 2$ для отскоков — получится $21\\frac{1}{3}$.</p><p><strong>Пример 4 ($r < 0$: чередование знаков):</strong> Найдите сумму первых $6$ членов GP $2, -4, 8, -16, \\dots$</p><p>Здесь $b_1 = 2$, $r = -2$. При $r < 0$ знаки чередуются: нечётные члены положительны, чётные — отрицательны. Формула суммы работает и при $r < 0$: $S_6 = b_1 \\cdot \\frac{r^6 - 1}{r - 1} = 2 \\cdot \\frac{64 - 1}{-3} = 2 \\cdot (-21) = -42$.</p><p><strong>Проверка выписыванием:</strong> $2 - 4 + 8 - 16 + 32 - 64 = -42$ ✓. И помни ловушку двух знаков: если дано $r^2 = \\frac{1}{9}$, то $r = \\frac{1}{3}$ ИЛИ $r = -\\frac{1}{3}$ — знак выбирает условие «all terms positive» (разбор — в ловушках конспекта w2-math-1).</p>",
            "mix": "<p><strong>Пример 3 (мяч, отскок $\\frac{1}{4}$ — физический смысл $S_\\infty$):</strong> первое падение $16$ м считается ОДИН раз (только вниз); каждый отскок идёт вверх И вниз → $\\times 2$. Итого: $16 + 2 \\cdot \\frac{4}{1 - 1/4} = 16 + \\frac{32}{3} = 26\\frac{2}{3}$ м. Ловушки: удвоить первое падение ($42\\frac{2}{3}$) или забыть $\\times 2$ ($21\\frac{1}{3}$).</p><p><strong>Пример 4 ($r < 0$):</strong> GP $2, -4, 8, -16, \\dots$: $b_1 = 2$, $r = -2$, знаки чередуются. $S_6 = 2 \\cdot \\frac{(-2)^6 - 1}{-2 - 1} = 2 \\cdot \\frac{63}{-3} = -42$ ✓ (сверка: $2-4+8-16+32-64 = -42$). Два знака: $r^2 = \\frac{1}{9} \\implies r = \\pm\\frac{1}{3}$ — выбирай по условию «positive terms».</p>",
            "en": "<p><strong>Example 3 (bouncing ball — the physics of $S_\\infty$):</strong> a ball is dropped from $16$ m and rebounds to $\\frac{1}{4}$ of the previous height. The initial drop counts ONCE (down only), but every bounce is travelled TWICE — up and down — so the bounce heights are doubled. Bounce heights form a decreasing GP with $b_1 = 4$ and $r = \\frac{1}{4}$:</p><p>$16 + 2 \\cdot \\frac{4}{1 - 1/4} = 16 + 2 \\cdot \\frac{16}{3} = 16 + \\frac{32}{3} = 26\\frac{2}{3}$ m. Traps: doubling the first drop too gives $42\\frac{2}{3}$; forgetting $\\times 2$ gives $21\\frac{1}{3}$.</p><p><strong>Example 4 ($r < 0$, alternating signs):</strong> find the sum of the first 6 terms of the GP $2, -4, 8, -16, \\dots$. Here $b_1 = 2$ and $r = -2$, so the signs alternate. The sum formula still works: $S_6 = b_1 \\cdot \\frac{r^6 - 1}{r - 1} = 2 \\cdot \\frac{64 - 1}{-3} = -42$ (check: $2-4+8-16+32-64 = -42$).</p><p><strong>Two-sign trap:</strong> if a problem gives $r^2 = \\frac{1}{9}$, then $r = \\frac{1}{3}$ or $r = -\\frac{1}{3}$ — the condition \"all terms positive\" picks $\\frac{1}{3}$ (worked through in the w2-math-1 traps).</p>"
          }
        }
      ]
    },
    {
      "id": "w2x-math-3",
      "subject": "Math",
      "topic": "Coordinate & Quadratics",
      "title": {
        "ru": "Новый модуль (A-Level / TMUA): Прямые, окружности и касательная",
        "mix": "Новый модуль (A-Level / TMUA): Прямые, окружности и касательная к окружности",
        "en": "New Module (A-Level / TMUA): Lines, Circles & Tangents"
      },
      "readTime": "7 мин",
      "summary": {
        "ru": "Базовая координатная геометрия вступления: наклон и перпендикулярные прямые, середина отрезка и обратная формула $x_B = 2x_M - x_A$, уравнение окружности и касательная — из внешней точки и через расстояние от центра до прямой.",
        "mix": "Базовая координатная геометрия A-Level C1 / TMUA: перпендикуляры ($m_1 m_2 = -1$), середина отрезка и обратный ход $x_B = 2x_M - x_A$, окружность $(x-a)^2+(y-b)^2=r^2$ и касательная. Дискриминант с параметром $k$ и Виета — во втором конспекте темы.",
        "en": "Core A-Level C1 / TMUA coordinate geometry: perpendicular lines, midpoints and the inverse midpoint $x_B = 2x_M - x_A$, circle equations, and tangents — from an external point and via the distance from the centre to a line. The discriminant with parameter $k$ and Vieta are covered in the second lesson of this topic."
      },
      "sections": [
        {
          "type": "theory",
          "title": {
            "ru": "1. Прямая, середина отрезка и окружность",
            "mix": "1. Прямая ($y = mx + c$), середина отрезка и окружность",
            "en": "1. Lines, Midpoints & Circle Equations"
          },
          "content": {
            "ru": "<ul><li><strong>Угловой коэффициент (Gradient):</strong> $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$. Параллельные прямые имеют равные $m_1 = m_2$; <strong>перпендикулярные</strong> дают $m_1 \\cdot m_2 = -1$ (то есть $m_2 = -\\frac{1}{m_1}$).</li><li><strong>Середина отрезка — и обратный ход:</strong> $M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$. Если известны середина $M$ и один конец $A$, второй конец находится удвоением: $x_B = 2x_M - x_A$ и $y_B = 2y_M - y_A$. <strong>Пример:</strong> $M(3, -1)$ — середина отрезка $AB$, $A(-1, 5)$. Тогда $x_B = 2 \\cdot 3 - (-1) = 7$ и $y_B = 2 \\cdot (-1) - 5 = -7$, то есть $B(7, -7)$.</li><li><strong>Уравнение окружности</strong> с центром $(a, b)$ и радиусом $r$: $(x - a)^2 + (y - b)^2 = r^2$.</li><li><strong>Если уравнение раскрыто:</strong> $x^2 + y^2 + Ax + By + C = 0 \\implies$ центр $\\left(-\\frac{A}{2}, -\\frac{B}{2}\\right)$ и $r^2 = \\left(\\frac{A}{2}\\right)^2 + \\left(\\frac{B}{2}\\right)^2 - C$ — либо просто выдели полный квадрат по $x$ и по $y$.</li></ul>",
            "mix": "<ul><li><strong>Gradient:</strong> $m = \\dfrac{y_2-y_1}{x_2-x_1}$. Перпендикулярные прямые: $m_1 m_2 = -1$.</li><li><strong>Midpoint & its inverse:</strong> $M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$; если известны середина $M$ и конец $A$, то второй конец: $x_B = 2x_M - x_A$, $y_B = 2y_M - y_A$. Example: $M(3, -1)$ и $A(-1, 5)$ $\\implies$ $B(7, -7)$.</li><li><strong>Circle equation:</strong> $(x-a)^2 + (y-b)^2 = r^2$, центр $(a, b)$, радиус $r$.</li><li>Из развёрнутой формы $x^2 + y^2 + Ax + By + C = 0$ центр равен $(-A/2, -B/2)$, а $r^2 = (A/2)^2 + (B/2)^2 - C$.</li></ul>",
            "en": "<ul><li><strong>Gradient:</strong> $m = \\dfrac{y_2-y_1}{x_2-x_1}$. Perpendicular lines satisfy $m_1 m_2 = -1$.</li><li><strong>Midpoint & the inverse move:</strong> $M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$; if the midpoint $M$ and one endpoint $A$ are known, the other endpoint is $x_B = 2x_M - x_A$ and $y_B = 2y_M - y_A$. Example: $M(3, -1)$ and $A(-1, 5)$ give $B(7, -7)$.</li><li><strong>Circle equation:</strong> $(x-a)^2 + (y-b)^2 = r^2$ with centre $(a, b)$ and radius $r$.</li><li>From expanded form $x^2 + y^2 + Ax + By + C = 0$, the centre is $(-A/2, -B/2)$ and $r^2 = (A/2)^2 + (B/2)^2 - C$.</li></ul>"
          }
        },
        {
          "type": "algorithm",
          "title": {
            "ru": "2. Касательная к окружности: два рабочих пути",
            "mix": "2. Касательная к окружности: из точки и через расстояние",
            "en": "2. Tangents to a Circle: Two Working Routes"
          },
          "content": {
            "ru": "<p><strong>Путь 1 — касательная из внешней точки $P$ (теорема Пифагора).</strong> Радиус в точке касания перпендикулярен касательной, поэтому для внешней точки $P$ длина касательной равна $PT = \\sqrt{CP^2 - r^2}$.</p><p><strong>Пример из A-Level C1:</strong> Окружность $x^2 + y^2 - 4x - 8y - 5 = 0$, внешняя точка $B(8, 2)$. Найти длину касательной. Центр $(2, 4)$, $r = \\sqrt{2^2 + 4^2 - (-5)} = \\sqrt{25} = 5$. Расстояние $BC^2 = (8-2)^2 + (2-4)^2 = 40$. Длина касательной $= \\sqrt{40 - 25} = \\sqrt{15}$.</p><p><strong>Вырожденный случай — точка НА окружности.</strong> Если $CP^2 = r^2$, то $P$ лежит прямо на окружности, и длина касательной равна $0$; если $CP^2 < r^2$ — точка внутри, и касательных из неё нет вообще. <strong>Пример:</strong> $x^2 + y^2 - 6x + 4y - 12 = 0$, точка $P(7, 1)$. Полный квадрат: $(x-3)^2 + (y+2)^2 = 12 + 9 + 4 = 25$, центр $C(3, -2)$, $r = 5$. Тогда $CP^2 = (7-3)^2 + (1+2)^2 = 25 = r^2$ — точка $P$ лежит на окружности, и длина касательной равна $0$.</p><p><strong>Путь 2 — касательная-прямая: расстояние от центра до прямой равно $r$.</strong> Для прямой $Ax + By + C = 0$ расстояние до точки $(x_0, y_0)$ равно $d = \\dfrac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$, а касание означает $d = r$. <strong>Пример:</strong> при каких $c$ прямая $y = 2x + c$ касается окружности $x^2 + y^2 = 5$? Перепишем прямую как $2x - y + c = 0$; центр $(0, 0)$, $r = \\sqrt{5}$. Тогда $\\dfrac{|c|}{\\sqrt{5}} = \\sqrt{5} \\implies c^2 = 25 \\implies c = \\pm 5$ — у окружности две параллельные касательные с наклоном $2$, и подходят обе.</p>",
            "mix": "<p><strong>Route 1 — касательная из внешней точки $P$ (теорема Пифагора).</strong> Радиус $\\perp$ касательной в точке касания, поэтому для внешней точки: $PT = \\sqrt{CP^2 - r^2}$.</p><p><strong>Example:</strong> $x^2 + y^2 - 4x - 8y - 5 = 0 \\implies$ центр $(2, 4)$, $r = \\sqrt{4 + 16 + 5} = 5$. Из $B(8, 2)$: $BC^2 = 6^2 + (-2)^2 = 40 \\implies$ длина касательной $\\sqrt{40 - 25} = \\sqrt{15}$.</p><p><strong>Degenerate case — точка НА окружности:</strong> если $CP^2 = r^2$, то $P$ лежит на самой окружности и длина касательной равна $0$; если $CP^2 < r^2$ — точка внутри, касательных нет. Example: $x^2+y^2-6x+4y-12=0$, $P(7, 1)$ $\\implies$ $(x-3)^2+(y+2)^2=25$, центр $C(3, -2)$, $r=5$, $CP^2 = 4^2+3^2 = 25 = r^2$ — значит длина $0$.</p><p><strong>Route 2 — касательная-прямая: $d(\\text{центра}, \\text{прямой}) = r$.</strong> Для прямой $Ax + By + C = 0$: $d = \\dfrac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$; касание $\\iff d = r$. Example: $y = 2x + c$ касается $x^2 + y^2 = 5$? Перепишем: $2x - y + c = 0$, центр $(0,0)$, $r = \\sqrt{5}$: $\\dfrac{|c|}{\\sqrt{5}} = \\sqrt{5} \\implies c = \\pm 5$ (две параллельные касательные).</p>",
            "en": "<p><strong>Route 1 — tangent from an external point $P$ (Pythagoras).</strong> The radius is perpendicular to the tangent at the point of contact, so for an external point $P$ the tangent length is $PT = \\sqrt{CP^2 - r^2}$.</p><p><strong>Worked example:</strong> circle $x^2 + y^2 - 4x - 8y - 5 = 0$ has centre $(2, 4)$ and $r = \\sqrt{4 + 16 + 5} = 5$. From $B(8, 2)$, $BC^2 = (8-2)^2 + (2-4)^2 = 40$, so the tangent length is $\\sqrt{40 - 25} = \\sqrt{15}$.</p><p><strong>Degenerate case — the point on the circle itself.</strong> If $CP^2 = r^2$, then $P$ lies on the circle and the tangent length is $0$; if $CP^2 < r^2$, the point is inside and no tangent exists. Example: for $x^2 + y^2 - 6x + 4y - 12 = 0$ and $P(7, 1)$, completing the square gives $(x-3)^2 + (y+2)^2 = 25$, centre $C(3, -2)$, $r = 5$; since $CP^2 = (7-3)^2 + (1+2)^2 = 25 = r^2$, the point lies on the circle and the tangent length is $0$.</p><p><strong>Route 2 — a tangent line: the distance from the centre to the line equals $r$.</strong> For the line $Ax + By + C = 0$, the distance to $(x_0, y_0)$ is $d = \\dfrac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$, and tangency means $d = r$. Example: for which $c$ is $y = 2x + c$ tangent to $x^2 + y^2 = 5$? Rewrite the line as $2x - y + c = 0$; the centre is $(0, 0)$ and $r = \\sqrt{5}$, so $\\dfrac{|c|}{\\sqrt{5}} = \\sqrt{5} \\implies c^2 = 25 \\implies c = \\pm 5$ — a circle has two parallel tangents of gradient $2$, and both work.</p>"
          }
        },
        {
          "type": "trap",
          "title": {
            "ru": "3. ЛОВУШКА: знаки центра окружности и положение точки $P$",
            "mix": "3. ЛОВУШКА: знаки центра и где лежит точка $P$",
            "en": "3. TRAP: the signs of the centre & where $P$ lies"
          },
          "content": {
            "ru": "<ul><li><strong>Знаки центра переворачиваются:</strong> $(x + 3)^2 + (y - 1)^2 = 25$ — это центр $(-3, 1)$ и радиус $r = 5$, а не $(3, -1)$. То же самое в развёрнутом виде: у $x^2 + y^2 - 6x + 4y - 12 = 0$ коэффициент при $x$ равен $-6$, поэтому центр получает $+3$: центр $(3, -2)$.</li><li><strong>Не путай $r$ и $r^2$:</strong> в уравнении записано $r^2 = 25$, значит радиус $r = 5$; ответ «$25$» — классическая потеря балла.</li><li><strong>Сначала проверь, где лежит $P$:</strong> $CP^2 > r^2$ — внешняя точка (касательная есть), $CP^2 = r^2$ — точка на окружности (длина касательной $0$), $CP^2 < r^2$ — внутри (касательных нет). Подстановка «в лоб» без этой проверки оставляет отрицательное число под корнем.</li></ul>",
            "mix": "<ul><li><strong>Знаки центра переворачиваются:</strong> $(x+3)^2 + (y-1)^2 = 25$ имеет центр $(-3, 1)$ и $r = 5$ — не $(3, -1)$. В развёрнутом виде $x^2+y^2-6x+4y-12=0$: коэффициент $-6$ при $x$ даёт центр $+3$, то есть $(3, -2)$.</li><li><strong>$r$ против $r^2$:</strong> в уравнении стоит $r^2 = 25$, поэтому радиус $r = 5$; ответ «$25$» — типичная потеря балла.</li><li><strong>Сначала проверь положение $P$:</strong> $CP^2 > r^2$ — вне (касательная есть), $CP^2 = r^2$ — на окружности (длина $0$), $CP^2 < r^2$ — внутри (касательных нет). Иначе под корнем окажется отрицательное число.</li></ul>",
            "en": "<ul><li><strong>The centre flips its signs:</strong> $(x+3)^2 + (y-1)^2 = 25$ has centre $(-3, 1)$ and radius $r = 5$ — not $(3, -1)$. The same holds in expanded form: in $x^2 + y^2 - 6x + 4y - 12 = 0$ the coefficient of $x$ is $-6$, so the centre gets $+3$: the centre is $(3, -2)$.</li><li><strong>Do not confuse $r$ with $r^2$:</strong> the equation stores $r^2 = 25$, so the radius is $5$; answering «$25$» is the classic lost mark.</li><li><strong>Check where $P$ lies first:</strong> $CP^2 > r^2$ means outside (a tangent exists), $CP^2 = r^2$ means on the circle (tangent length $0$), $CP^2 < r^2$ means inside (no tangent). Plugging in blindly can leave a negative number under the root.</li></ul>"
          }
        }
      ]
    }
  );

  // ================= EXTRA QUESTIONS (WEEK 2: 20 вопросов w2x-q-1..20) =================
  D.questions.push(
    {
      "id": "w2x-q-1",
      "subject": "CT",
      "topic": "Assumptions",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "«У двух купюр в 20 евро в моём кошельке оказался абсолютно одинаковый серийный номер. Значит, хотя бы одна из них поддельная». Какое скрытое допущение необходимо этому аргументу?",
        "mix": "\"Two 20-euro banknotes in my wallet have the exact same serial number. Therefore, at least one of them must be a forgery.\" Which assumption is necessary for this argument?",
        "en": "\"Two 20-euro banknotes in my wallet have the exact same serial number. Therefore, at least one of them must be a forgery.\" Which assumption is necessary for this argument?"
      },
      "options": {
        "ru": [
          "A) Большинство купюр в обращении подлинные.",
          "B) Подлинные купюры в 20 евро имеют уникальные серийные номера.",
          "C) Фальшивомонетчики всегда копируют настоящие серийные номера.",
          "D) Невозможно отличить фальшивую купюру без проверки номера."
        ],
        "mix": [
          "A) Most banknotes in circulation are genuine.",
          "B) Genuine 20-euro banknotes have unique serial numbers.",
          "C) Forgers always copy real serial numbers.",
          "D) Forgeries cannot be detected without checking serial numbers."
        ],
        "en": [
          "A) Most banknotes in circulation are genuine.",
          "B) Genuine 20-euro banknotes have unique serial numbers.",
          "C) Forgers always copy real serial numbers.",
          "D) Forgeries cannot be detected without checking serial numbers."
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "correct": {
          "ru": "B — Negation Test: если некоторые подлинные купюры могли бы иметь одинаковые номера, наличие двух купюр с одним номером не доказывало бы подделку.",
          "mix": "B — по Negation Test: если бы две подлинные купюры могли иметь один и тот же номер, вывод о подделке сразу бы рухнул.",
          "en": "B — by the Negation Test, if genuine banknotes could share serial numbers, having two notes with the same number would not prove either is forged."
        },
        "distractors": {
          "ru": [
            "A, C, D — не требуются для логической связи между одинаковым номером и подделкой."
          ],
          "mix": [
            "A, C, D — при отрицании не ломают конкретный вывод про серийный номер."
          ],
          "en": [
            "A, C, D — negating them does not break the link between duplicate numbers and forgery."
          ]
        }
      }
    },
    {
      "id": "w2x-q-2",
      "subject": "CT",
      "topic": "Assumptions",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "«Сотрудники бухгалтерии показывают резкий скачок продуктивности за две недели до отпуска. Очевидно, что желание быстрее уйти в отпуск мотивирует их работать усерднее». На всех утверждениях ниже строится аргумент, КРОМЕ (EXCEPT):",
        "mix": "\"Accounting staff consistently show a sharp jump in productivity in the two weeks before taking vacation. Clearly, the anticipation of vacation motivates them to work harder.\" The argument relies on all of the following assumptions EXCEPT:",
        "en": "\"Accounting staff consistently show a sharp jump in productivity in the two weeks before taking vacation. Clearly, the anticipation of vacation motivates them to work harder.\" The argument relies on all of the following assumptions EXCEPT:"
      },
      "options": {
        "ru": [
          "A) У сотрудников нет простого требования закрыть все текущие задачи перед отпуском по правилам компании.",
          "B) Сотрудники действительно знают заранее о датах своего отпуска.",
          "C) Скачок продуктивности не объясняется тем, что отпуска в отделе берут только в спокойные месяцы.",
          "D) Сотрудники других отделов работают менее продуктивно перед отпуском."
        ],
        "mix": [
          "A) Company rules do not simply force staff to finish all backlog before leave regardless of motivation.",
          "B) Employees know in advance when their vacation will begin.",
          "C) The productivity jump is not caused by staff taking leave only during quieter periods.",
          "D) Employees in other departments are less productive before their vacations."
        ],
        "en": [
          "A) Company rules do not simply force staff to clear all tasks before leave regardless of motivation.",
          "B) Employees know in advance when their vacation will begin.",
          "C) The productivity jump is not merely because leave is taken during quieter business periods.",
          "D) Employees in other departments are less productive before their vacations."
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "correct": {
          "ru": "D — поведение других отделов вообще не влияет на вывод о мотивации сотрудников бухгалтерии.",
          "mix": "D — продуктивность других отделов никак не участвует в аргументе про бухгалтерию.",
          "en": "D — what happens in other departments is irrelevant to the explanation for the accounting department's productivity."
        },
        "distractors": {
          "ru": [
            "A, B, C — необходимые допущения: если отпуск не знают заранее или скачок вызван правилами/сезонностью, объяснение мотивацией рушится."
          ],
          "mix": [
            "A, B, C — реальные опоры: их отрицание разрушает причинный вывод о мотивации."
          ],
          "en": [
            "A, B, C — genuine assumptions: negating any of them undermines the motivational explanation."
          ]
        }
      }
    },
    {
      "id": "w2x-q-3",
      "subject": "CT",
      "topic": "Assumptions",
      "difficulty": "hard",
      "isMock": false,
      "question": {
        "ru": "«Ни один участник клуба не пропускает утреннюю пробежку. Алия вчера пропустила утреннюю пробежку. Следовательно, Алия не состоит в клубе». Какое утверждение ГАРАНТИРУЕТ (makes airtight) этот вывод, если не считать скрытых оговорок?",
        "mix": "\"No club member ever misses morning training. Aliya missed morning training yesterday. Therefore, Aliya is not a member of the club.\" Which statement ensures the conclusion follows strictly?",
        "en": "\"No club member ever misses morning training. Aliya missed morning training yesterday. Therefore, Aliya is not a member of the club.\" Which statement ensures the conclusion follows strictly?"
      },
      "options": {
        "ru": [
          "A) В клубе состоят только профессиональные бегуны.",
          "B) Алия раньше никогда не бегала по утрам.",
          "C) Правило «не пропускать пробежку» действовало и вчера.",
          "D) Утренняя пробежка проходит в городском парке."
        ],
        "mix": [
          "A) Only professional runners belong to the club.",
          "B) Aliya has never run in the mornings before.",
          "C) The rule about never missing training applied yesterday as well (and Aliya was not exempt).",
          "D) Morning training takes place in the city park."
        ],
        "en": [
          "A) Only professional runners belong to the club.",
          "B) Aliya has never run in the mornings before.",
          "C) The rule about never missing training applied yesterday as well.",
          "D) Morning training takes place in the city park."
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "correct": {
          "ru": "C — закрывает возможный временной разрыв («клуб не пропускает сейчас, но вчера мог быть выходной»): правило действовало именно вчера.",
          "mix": "C — закрывает временной разрыв между общим правилом настоящего времени и событием «вчера».",
          "en": "C — bridges the time gap between the present-tense rule and yesterday's event."
        },
        "distractors": {
          "ru": [
            "A, B, D — лишние детали, не влияющие на логическую связку «состоит в клубе → не пропускает»."
          ],
          "mix": [
            "A, B, D — лишние детали вне логической связки."
          ],
          "en": [
            "A, B, D — irrelevant details outside the conditional link."
          ]
        }
      }
    },
    {
      "id": "w2x-q-4",
      "subject": "CT",
      "topic": "Assumptions",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "«В следующем году город сократит маршруты ночных автобусов, потому что их заполняемость упала на 15%». Выберите НЕОБХОДИМОЕ допущение, без которого план не имеет смысла:",
        "mix": "\"Next year the city will cut night bus routes because ridership fell by 15%.\" Which assumption does this reasoning depend on?",
        "en": "\"Next year the city will cut night bus routes because ridership fell by 15%.\" Which assumption does this reasoning depend on?"
      },
      "options": {
        "ru": [
          "A) Цены на топливо выросли ровно на 15%.",
          "B) Дневные автобусы полностью заполнены круглый год.",
          "C) Все жители города пользуются собственными автомобилями ночью.",
          "D) Ночные автобусы теперь нерентабельны или перестали оправдывать расходы при сниженном спросе."
        ],
        "mix": [
          "A) Fuel prices rose by exactly 15%.",
          "B) Daytime buses are completely full all year round.",
          "C) All residents drive private cars at night.",
          "D) The reduced ridership makes keeping all current night routes unjustified or unsustainable."
        ],
        "en": [
          "A) Fuel prices rose by exactly 15%.",
          "B) Daytime buses are completely full all year round.",
          "C) All residents drive private cars at night.",
          "D) The reduced ridership makes keeping all current night routes unjustified or unsustainable."
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "correct": {
          "ru": "D — связывает факт падения на 15% с действием «сократить маршруты». Если бы при -15% маршруты всё равно оставались выгодными и нужными, сокращение не следовало бы из посылки.",
          "mix": "D — связывает падение на 15% с решением о сокращении; если бы маршруты всё равно оставались оправданными, аргумент бы рухнул.",
          "en": "D — bridges the 15% drop to cutting routes; if existing routes remained justified despite a 15% drop, the conclusion would fail."
        },
        "distractors": {
          "ru": [
            "B, A — вне темы; C — экстремальное слово «все» (extreme wording)."
          ],
          "mix": [
            "B, A — out of scope; C — ловушка extreme wording («all residents»)."
          ],
          "en": [
            "B, A — out of scope; C — extreme wording trap ('all')."
          ]
        }
      }
    },
    {
      "id": "w2x-q-5",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Два очевидца ДТП в суде дали абсолютно идентичные показания о том, что виноват водитель синей машины. Однако позже выяснилось, что они приехали в суд вместе на одном такси и 40 минут обсуждали увиденное в коридоре. Как это влияет на достоверность их показаний?",
        "mix": "Two eyewitnesses give identical testimony blaming the blue car. Later it emerges they shared a taxi to court and discussed the crash for 40 minutes beforehand. How does this affect the credibility of their evidence?",
        "en": "Two eyewitnesses give identical testimony blaming the blue car. Later it emerges they shared a taxi to court and discussed the crash for 40 minutes beforehand. How does this affect the credibility of their evidence?"
      },
      "options": {
        "ru": [
          "A) Усиливает, потому что оба согласны друг с другом в деталях.",
          "B) Снижает, потому что их показания перестали быть независимыми (теряется эффект corroboration).",
          "C) Не влияет, если оба водили машину раньше.",
          "D) Доказывает, что оба свидетеля говорят заведомую ложь."
        ],
        "mix": [
          "A) Strengthens it, because detailed agreement proves accuracy.",
          "B) Weakens it, because their accounts are no longer independent (corroboration is compromised).",
          "C) Has no effect, as long as both hold driving licences.",
          "D) Proves that both witnesses are deliberately lying."
        ],
        "en": [
          "A) Strengthens it, because detailed agreement proves accuracy.",
          "B) Weakens it, because their accounts are no longer independent (corroboration is compromised).",
          "C) Has no effect, as long as both hold driving licences.",
          "D) Proves that both witnesses are deliberately lying."
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "correct": {
          "ru": "B — подтверждение (corroboration) ценно лишь при независимости источников. Предварительное обсуждение создаёт риск взаимного влияния или сговора.",
          "mix": "B — corroboration работает только при независимости свидетелей; предварительный разговор снижает ценность совпадения.",
          "en": "B — corroboration requires independent witnesses; conferring beforehand reduces the weight of their agreement."
        },
        "distractors": {
          "ru": [
            "A — путает сговор с независимым подтверждением; D — слишком категорично («заведомая ложь» не доказана, могла быть и неумышленная подгонка памяти)."
          ],
          "mix": [
            "A — ошибка; D — extreme claim (могло быть невольное влияние памяти, а не умышленная ложь)."
          ],
          "en": [
            "A — ignores lack of independence; D — overstates: memory contamination is possible without deliberate lying."
          ]
        }
      }
    },
    {
      "id": "w2x-q-6",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Муниципалитет планирует запретить химикат X на заводах и заявляет, что это вдвое снизит число случаев астмы у детей в городе. Что полезнее всего выяснить по критерию Two-Paths Test, чтобы оценить этот прогноз?",
        "mix": "A city plans to ban chemical X in factories, claiming it will cut childhood asthma cases in half. Which information would be MOST useful to know in order to evaluate this claim?",
        "en": "A city plans to ban chemical X in factories, claiming it will cut childhood asthma cases in half. Which information would be MOST useful to know in order to evaluate this claim?"
      },
      "options": {
        "ru": [
          "A) В каком году химикат X был впервые синтезирован.",
          "B) Сколько заводов в соседнем городе используют химикат X.",
          "C) Какая доля всех случаев детской астмы в городе вообще связана с воздействием химиката X.",
          "D) Нравится ли жителям идея заботы об экологии."
        ],
        "mix": [
          "A) In what year chemical X was first synthesised.",
          "B) How many factories in a neighbouring city use chemical X.",
          "C) What proportion of childhood asthma cases in the city are actually linked to chemical X exposure.",
          "D) Whether residents generally support environmental protection."
        ],
        "en": [
          "A) In what year chemical X was first synthesised.",
          "B) How many factories in a neighbouring city use chemical X.",
          "C) What proportion of childhood asthma cases in the city are actually linked to chemical X exposure.",
          "D) Whether residents generally support environmental protection."
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "correct": {
          "ru": "C — работает Two-Paths Test: если с химикатом X связано 60% случаев астмы — запрет может дать обещанный эффект; если только 5% — снижение вдвое невозможно.",
          "mix": "C — проходит Two-Paths Test: если доля высокая (~50%+), прогноз реалистичен; если 5%, прогноз рушится.",
          "en": "C — passes the Two-Paths Test: if 50%+ of cases are linked to X, the forecast is plausible; if only 5%, halving asthma is impossible."
        },
        "distractors": {
          "ru": [
            "A, B, D — не влияют на масштаб эффекта запрета химиката X в этом городе."
          ],
          "mix": [
            "A, B, D — не дают двух развилок для оценки прогноза."
          ],
          "en": [
            "A, B, D — neither outcome helps verify whether banning X will halve local asthma."
          ]
        }
      }
    },
    {
      "id": "w2x-q-7",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "difficulty": "easy",
      "isMock": false,
      "question": {
        "ru": "Известный футболист снялся в рекламе энергетического напитка и заявил, что напиток «научно доказанно повышает выносливость на 30%». По какому критерию RAVEN его заявление вызывает наибольшие сомнения?",
        "mix": "A famous footballer appears in a paid advert for an energy drink, claiming it is 'scientifically proven to boost stamina by 30%'. Which RAVEN criteria most undermine this source's reliability?",
        "en": "A famous footballer appears in a paid advert for an energy drink, claiming it is 'scientifically proven to boost stamina by 30%'. Which RAVEN criteria most undermine this source's reliability?"
      },
      "options": {
        "ru": [
          "A) Ability to observe: он сам не пил этот напиток.",
          "B) Vested interest и Expertise: ему заплатили за рекламу, и он не специалист по биохимии.",
          "C) Corroboration: другие спортсмены тоже пьют воду.",
          "D) Plausibility: люди не могут бегать быстрее."
        ],
        "mix": [
          "A) Ability to observe: he has never seen an energy drink.",
          "B) Vested interest and Expertise: he is paid to endorse it and lacks scientific expertise.",
          "C) Corroboration: other athletes drink water.",
          "D) Plausibility: humans cannot improve stamina."
        ],
        "en": [
          "A) Ability to observe: he has never seen an energy drink.",
          "B) Vested interest and Expertise: he is paid to endorse it and lacks scientific expertise.",
          "C) Corroboration: other athletes drink water.",
          "D) Plausibility: humans cannot improve stamina."
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "correct": {
          "ru": "B — явная финансовая заинтересованность (Vested interest, оплаченная реклама) и отсутствие научной квалификации (Expertise) для оценки «научных доказательств».",
          "mix": "B — прямой Vested interest (гонорар) и отсутствие научного Expertise.",
          "en": "B — clear Vested interest (paid endorsement) and lack of scientific Expertise to validate 'scientifically proven' claims."
        },
        "distractors": {
          "ru": [
            "A, C, D — неточные или выдуманные претензии."
          ],
          "mix": [
            "A, C, D — не соответствуют критериям RAVEN в данном кейсе."
          ],
          "en": [
            "A, C, D — do not accurately reflect the RAVEN flaws in this scenario."
          ]
        }
      }
    },
    {
      "id": "w2x-q-8",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "difficulty": "hard",
      "isMock": false,
      "question": {
        "ru": "В отчёте о новом учебном приложении сказано: «У пользователей приложения средний балл вырос на 4%, но разница со стандартным классом не является статистически значимой (p = 0.42)». Какой вывод самый аккуратный?",
        "mix": "An educational app report states: 'App users improved by 4%, though the difference over the control class was not statistically significant (p = 0.42).' Which conclusion is MOST justified?",
        "en": "An educational app report states: 'App users improved by 4%, though the difference over the control class was not statistically significant (p = 0.42).' Which conclusion is MOST justified?"
      },
      "options": {
        "ru": [
          "A) Приложение доказанно бесполезно и ухудшает оценки.",
          "B) Статистика доказывает, что приложение работает минимум на 42% лучше.",
          "C) Наблюдаемый перевес в 4% вполне может быть случайным колебанием выборки.",
          "D) Нужно срочно внедрить приложение во все школы страны."
        ],
        "mix": [
          "A) The app is proven to harm student grades.",
          "B) The app is proven to be 42% more effective.",
          "C) The observed 4% advantage could easily be due to random chance.",
          "D) All schools should immediately adopt the app."
        ],
        "en": [
          "A) The app is proven to harm student grades.",
          "B) The app is proven to be 42% more effective.",
          "C) The observed 4% advantage could easily be due to random chance.",
          "D) All schools should immediately adopt the app."
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "correct": {
          "ru": "C — фраза «не является статистически значимой» означает именно то, что наблюдаемая разница легко объясняется случайностью.",
          "mix": "C — 'not statistically significant' означает, что перевес мог возникнуть случайно.",
          "en": "C — 'not statistically significant' means the difference may simply be due to random variation rather than a real effect."
        },
        "distractors": {
          "ru": [
            "A, D — слишком категоричные выводы; B — неверное понимание числа p = 0.42."
          ],
          "mix": [
            "A, D — крайние выводы; B — путает p-value с процентом эффективности."
          ],
          "en": [
            "A, D — unsupported extremes; B — misinterprets the p-value."
          ]
        }
      }
    },
    {
      "id": "w2x-q-9",
      "subject": "Math",
      "topic": "Logs & Powers",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Решите уравнение $49^{|x-1|} = 7^{3x-2}$ и найдите сумму всех его действительных корней.",
        "mix": "Solve $49^{|x-1|} = 7^{3x-2}$ and find the sum of all real solutions.",
        "en": "Solve $49^{|x-1|} = 7^{3x-2}$ and find the sum of all real solutions."
      },
      "options": {
        "ru": [
          "A) $0$",
          "B) $1.8$",
          "C) $-1$",
          "D) $0.8$",
          "E) $2$"
        ],
        "mix": [
          "A) $0$",
          "B) $1.8$",
          "C) $-1$",
          "D) $0.8$",
          "E) $2$"
        ],
        "en": [
          "A) $0$",
          "B) $1.8$",
          "C) $-1$",
          "D) $0.8$",
          "E) $2$"
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "correct": {
          "ru": "D — $7^{2|x-1|} = 7^{3x-2} \\implies 2|x-1| = 3x-2$. Слева стоит $2|x-1| \\ge 0$, значит первое условие: $3x - 2 \\ge 0 \\implies x \\ge \\frac{2}{3}$. При $x \\ge 1$: $2x-2 = 3x-2 \\implies x = 0$ (не подходит под $x \\ge 1$!). При $x < 1$: $2 - 2x = 3x - 2 \\implies 5x = 4 \\implies x = 0.8$ (подходит: $\\frac{2}{3} \\le 0.8 < 1$ ✓). Итого единственный корень $0.8$.",
          "mix": "D — $2|x-1| = 3x-2$; слева $\\ge 0$, поэтому условие $3x-2 \\ge 0$ ($x \\ge \\frac{2}{3}$). При $x \\ge 1 \\implies x = 0$ (отбросили!). При $x < 1 \\implies 2 - 2x = 3x - 2 \\implies x = 0.8$ ✓ (единственный корень).",
          "en": "D — $2|x-1| = 3x-2$. The left side is $\\ge 0$, so we require $3x - 2 \\ge 0$ ($x \\ge \\frac{2}{3}$). For $x \\ge 1$: $2x-2 = 3x-2 \\implies x = 0$ (invalid). For $x < 1$: $2 - 2x = 3x - 2 \\implies 5x = 4 \\implies x = 0.8$ (valid, and $0.8 \\ge \\frac{2}{3}$). Only root is $0.8$."
        },
        "distractors": {
          "ru": [
            "A — посторонний корень $x = 0$ (случай $x \\ge 1$) взяли за ответ: он не удовлетворяет $x \\ge 1$ и условию $3x-2 \\ge 0$.",
            "B — $1.8 = 0.8 + 1$: к корню прибавили лишнюю единицу (границу $x = 1$); единственный корень — $0.8$.",
            "C, E — проверьте подстановкой: ни $-1$, ни $2$ не обращают $2|x-1| = 3x-2$ в верное равенство ($4 \\ne -5$; $2 \\ne 4$)."
          ],
          "mix": [
            "A — посторонний корень $x = 0$ (случай $x \\ge 1$) взяли за ответ.",
            "B — $1.8 = 0.8 + 1$: единственный корень $0.8$, лишней единицы брать неоткуда.",
            "C, E — подстановка не сходится: $x = -1$ и $x = 2$ не удовлетворяют $2|x-1| = 3x-2$."
          ],
          "en": [
            "A — the extraneous root $x = 0$ from the $x \\ge 1$ case was kept as the answer.",
            "B — $1.8 = 0.8 + 1$: the only root is $0.8$; there is no extra unit to add.",
            "C, E — substituting back: neither $-1$ nor $2$ satisfies $2|x-1| = 3x-2$."
          ]
        }
      }
    },
    {
      "id": "w2x-q-10",
      "subject": "Math",
      "topic": "Logs & Powers",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Найдите значение $x$, если $\\log_2 x + \\log_8 x = 8$.",
        "mix": "Find $x$ if $\\log_2 x + \\log_8 x = 8$.",
        "en": "Find $x$ if $\\log_2 x + \\log_8 x = 8$."
      },
      "options": {
        "ru": [
          "A) $64$",
          "B) $32$",
          "C) $16$",
          "D) $128$",
          "E) $256$"
        ],
        "mix": [
          "A) $64$",
          "B) $32$",
          "C) $16$",
          "D) $128$",
          "E) $256$"
        ],
        "en": [
          "A) $64$",
          "B) $32$",
          "C) $16$",
          "D) $128$",
          "E) $256$"
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "correct": {
          "ru": "A — $\\log_8 x = \\log_{2^3} x = \\frac{1}{3}\\log_2 x$. Получаем $\\frac{4}{3}\\log_2 x = 8 \\implies \\log_2 x = 6 \\implies x = 2^6 = 64$.",
          "mix": "A — $\\log_8 x = \\frac{1}{3}\\log_2 x \\implies \\frac{4}{3}\\log_2 x = 8 \\implies \\log_2 x = 6 \\implies x = 64$.",
          "en": "A — $\\log_8 x = \\frac{1}{3}\\log_2 x$, so $\\frac{4}{3}\\log_2 x = 8 \\implies \\log_2 x = 6 \\implies x = 2^6 = 64$."
        },
        "distractors": {
          "ru": [
            "B — ошибка в коэффициенте (1/2 вместо 1/3); E — $2^8$."
          ],
          "mix": [
            "B — спутали $\\log_8$ с $\\log_4$; E — забыли сложить дроби."
          ],
          "en": [
            "B — confused $\\log_8$ with $\\log_4$; E — used $2^8$ directly."
          ]
        }
      }
    },
    {
      "id": "w2x-q-11",
      "subject": "Math",
      "topic": "Logs & Powers",
      "difficulty": "hard",
      "isMock": false,
      "question": {
        "ru": "Решите уравнение $2\\log_3 x = \\log_3(2x + 15)$.",
        "mix": "Solve $2\\log_3 x = \\log_3(2x + 15)$.",
        "en": "Solve $2\\log_3 x = \\log_3(2x + 15)$."
      },
      "options": {
        "ru": [
          "A) $x = -3$ и $x = 5$",
          "B) $x = -3$",
          "C) $x = 3$",
          "D) $x = 5$",
          "E) Корней нет"
        ],
        "mix": [
          "A) $x = -3$ and $x = 5$",
          "B) $x = -3$",
          "C) $x = 3$",
          "D) $x = 5$",
          "E) No solution"
        ],
        "en": [
          "A) $x = -3$ and $x = 5$",
          "B) $x = -3$",
          "C) $x = 3$",
          "D) $x = 5$",
          "E) No solution"
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "correct": {
          "ru": "D — $x^2 = 2x + 15 \\implies x^2 - 2x - 15 = 0 \\implies x = 5$ или $x = -3$. По ОДЗ исходного уравнения $x > 0$, поэтому $x = -3$ отбрасывается. Остаётся $x = 5$.",
          "mix": "D — $x^2 - 2x - 15 = 0 \\implies x = 5$ или $x = -3$. Из-за $\\log_3 x$ ($x > 0$) оставляем только $x = 5$.",
          "en": "D — $x^2 = 2x + 15 \\implies x = 5$ or $x = -3$. Since $\\log_3 x$ requires $x > 0$, $x = -3$ is rejected, leaving $x = 5$."
        },
        "distractors": {
          "ru": [
            "A — классическая ловушка: забыта проверка ОДЗ $x > 0$."
          ],
          "mix": [
            "A — забыта проверка ОДЗ $x > 0$."
          ],
          "en": [
            "A — forgot the domain restriction $x > 0$."
          ]
        }
      }
    },
    {
      "id": "w2x-q-12",
      "subject": "Math",
      "topic": "Logs & Powers",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Вычислите без калькулятора: $\\log_2\\!\\left(\\log_3\\!\\left(\\log_4 64\\right)\\right)$.",
        "mix": "Compute without a calculator: $\\log_2\\!\\left(\\log_3\\!\\left(\\log_4 64\\right)\\right)$.",
        "en": "Evaluate without a calculator: $\\log_2\\!\\left(\\log_3\\!\\left(\\log_4 64\\right)\\right)$."
      },
      "options": {
        "ru": [
          "A) Не определено",
          "B) $1$",
          "C) $2$",
          "D) $3$",
          "E) $0$"
        ],
        "mix": [
          "A) Undefined",
          "B) $1$",
          "C) $2$",
          "D) $3$",
          "E) $0$"
        ],
        "en": [
          "A) Undefined",
          "B) $1$",
          "C) $2$",
          "D) $3$",
          "E) $0$"
        ]
      },
      "correctIndex": 4,
      "explanation": {
        "correct": {
          "ru": "E — считаем изнутри наружу: $\\log_4 64 = 3$ (так как $4^3 = 64$), затем $\\log_3 3 = 1$, затем $\\log_2 1 = 0$.",
          "mix": "E — изнутри наружу: $\\log_4 64 = 3 \\implies \\log_3 3 = 1 \\implies \\log_2 1 = 0$.",
          "en": "E — work from inside out: $\\log_4 64 = 3$, then $\\log_3 3 = 1$, then $\\log_2 1 = 0$."
        },
        "distractors": {
          "ru": [
            "B — перепутано $\\log_2 1 = 0$ с $\\log_2 2 = 1$."
          ],
          "mix": [
            "B — ошибка в последнем шаге $\\log_2 1 = 0$."
          ],
          "en": [
            "B — confused $\\log_2 1 = 0$ with $1$."
          ]
        }
      }
    },
    {
      "id": "w2x-q-13",
      "subject": "Math",
      "topic": "Progressions",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "В арифметической прогрессии первый член равен $4$, а отношение третьего члена ко второму равно $3 : 2$. Найдите сумму первых $6$ членов.",
        "mix": "In an arithmetic progression, the first term is $4$ and the ratio of the 3rd term to the 2nd term is $3 : 2$. Find the sum of the first $6$ terms.",
        "en": "In an arithmetic progression, the first term is $4$ and the ratio of the 3rd term to the 2nd term is $3 : 2$. Find the sum of the first $6$ terms."
      },
      "options": {
        "ru": [
          "A) $72$",
          "B) $84$",
          "C) $90$",
          "D) $96$",
          "E) $108$"
        ],
        "mix": [
          "A) $72$",
          "B) $84$",
          "C) $90$",
          "D) $96$",
          "E) $108$"
        ],
        "en": [
          "A) $72$",
          "B) $84$",
          "C) $90$",
          "D) $96$",
          "E) $108$"
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "correct": {
          "ru": "B — $\\frac{4 + 2d}{4 + d} = \\frac{3}{2} \\implies 8 + 4d = 12 + 3d \\implies d = 4$. Тогда $S_6 = \\frac{6}{2}(2\\cdot 4 + 5\\cdot 4) = 3 \\cdot 28 = 84$.",
          "mix": "B — $\\frac{4+2d}{4+d} = \\frac{3}{2} \\implies d = 4$. $S_6 = 3(8 + 20) = 84$.",
          "en": "B — $\\frac{4 + 2d}{4 + d} = \\frac{3}{2} \\implies 8 + 4d = 12 + 3d \\implies d = 4$. Then $S_6 = 3(8 + 20) = 84$."
        },
        "distractors": {
          "ru": [
            "A, D — ошибка при умножении в $S_6$ или с $n-1$ вместо $n$."
          ],
          "mix": [
            "A, D — ошибка в $S_6 = \\frac{n}{2}(2a_1 + (n-1)d)$."
          ],
          "en": [
            "A, D — arithmetic error in $S_6$ or using $6d$ instead of $5d$."
          ]
        }
      }
    },
    {
      "id": "w2x-q-14",
      "subject": "Math",
      "topic": "Progressions",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Дана последовательность $a_n = \\dfrac{1}{n(n+2)}$. Найдите $a_n - a_{n+1}$.",
        "mix": "Given $a_n = \\dfrac{1}{n(n+2)}$, find $a_n - a_{n+1}$.",
        "en": "Given $a_n = \\dfrac{1}{n(n+2)}$, simplify $a_n - a_{n+1}$."
      },
      "options": {
        "ru": [
          "A) $\\dfrac{2n+3}{n(n+1)(n+2)(n+3)}$",
          "B) $\\dfrac{2}{n(n+1)(n+2)}$",
          "C) $\\dfrac{1}{n(n+3)}$",
          "D) $\\dfrac{3}{n(n+2)(n+3)}$",
          "E) $\\dfrac{2n+1}{n(n+1)(n+2)(n+3)}$"
        ],
        "mix": [
          "A) $\\dfrac{2n+3}{n(n+1)(n+2)(n+3)}$",
          "B) $\\dfrac{2}{n(n+1)(n+2)}$",
          "C) $\\dfrac{1}{n(n+3)}$",
          "D) $\\dfrac{3}{n(n+2)(n+3)}$",
          "E) $\\dfrac{2n+1}{n(n+1)(n+2)(n+3)}$"
        ],
        "en": [
          "A) $\\dfrac{2n+3}{n(n+1)(n+2)(n+3)}$",
          "B) $\\dfrac{2}{n(n+1)(n+2)}$",
          "C) $\\dfrac{1}{n(n+3)}$",
          "D) $\\dfrac{3}{n(n+2)(n+3)}$",
          "E) $\\dfrac{2n+1}{n(n+1)(n+2)(n+3)}$"
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "correct": {
          "ru": "A — $\\frac{1}{n(n+2)} - \\frac{1}{(n+1)(n+3)} = \\frac{(n+1)(n+3) - n(n+2)}{n(n+1)(n+2)(n+3)} = \\frac{(n^2+4n+3) - (n^2+2n)}{n(n+1)(n+2)(n+3)} = \\frac{2n+3}{n(n+1)(n+2)(n+3)}$.",
          "mix": "A — приводим к общему знаменателю: числитель $(n^2+4n+3)-(n^2+2n) = 2n+3$.",
          "en": "A — common denominator gives $(n+1)(n+3) - n(n+2) = (n^2+4n+3)-(n^2+2n) = 2n+3$ in the numerator."
        },
        "distractors": {
          "ru": [
            "B, C, D, E — ошибки при раскрытии скобок $(n+1)(n+3)$ или неверный знаменатель."
          ],
          "mix": [
            "B, C, D, E — ошибки при раскрытии скобок."
          ],
          "en": [
            "B, C, D, E — expansion or denominator mistakes."
          ]
        }
      }
    },
    {
      "id": "w2x-q-15",
      "subject": "Math",
      "topic": "Progressions",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Сумма первых $n$ членов последовательности равна $S_n = 2n^2 + 3n$. Найдите $5$-й член последовательности $a_5$.",
        "mix": "The sum of the first $n$ terms of a sequence is $S_n = 2n^2 + 3n$. Find the 5th term $a_5$.",
        "en": "The sum of the first $n$ terms of a sequence is $S_n = 2n^2 + 3n$. Find the 5th term $a_5$."
      },
      "options": {
        "ru": [
          "A) $17$",
          "B) $25$",
          "C) $21$",
          "D) $44$",
          "E) $65$"
        ],
        "mix": [
          "A) $17$",
          "B) $25$",
          "C) $21$",
          "D) $44$",
          "E) $65$"
        ],
        "en": [
          "A) $17$",
          "B) $25$",
          "C) $21$",
          "D) $44$",
          "E) $65$"
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "correct": {
          "ru": "C — используем $a_5 = S_5 - S_4$. $S_5 = 2(25) + 15 = 65$; $S_4 = 2(16) + 12 = 44$. Тогда $a_5 = 65 - 44 = 21$.",
          "mix": "C — $a_5 = S_5 - S_4 = 65 - 44 = 21$.",
          "en": "C — $a_5 = S_5 - S_4 = (2\\cdot 25 + 15) - (2\\cdot 16 + 12) = 65 - 44 = 21$."
        },
        "distractors": {
          "ru": [
            "D — это $S_4$; E — это вся сумма $S_5$."
          ],
          "mix": [
            "D — $S_4$; E — $S_5$."
          ],
          "en": [
            "D — $S_4$; E — $S_5$."
          ]
        }
      }
    },
    {
      "id": "w2x-q-16",
      "subject": "Math",
      "topic": "Progressions",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Бесконечная геометрическая прогрессия начинается так: $18, 6, 2, \\dots$. Найдите её сумму до бесконечности $S_\\infty$.",
        "mix": "Find the sum to infinity $S_\\infty$ of the geometric progression $18, 6, 2, \\dots$.",
        "en": "Find the sum to infinity $S_\\infty$ of the geometric series $18 + 6 + 2 + \\dots$."
      },
      "options": {
        "ru": [
          "A) $27$",
          "B) $26$",
          "C) $24$",
          "D) $30$",
          "E) $36$"
        ],
        "mix": [
          "A) $27$",
          "B) $26$",
          "C) $24$",
          "D) $30$",
          "E) $36$"
        ],
        "en": [
          "A) $27$",
          "B) $26$",
          "C) $24$",
          "D) $30$",
          "E) $36$"
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "correct": {
          "ru": "A — $b_1 = 18$, $r = \\frac{6}{18} = \\frac{1}{3}$ (подходит: $|r| < 1$). Тогда $S_\\infty = \\frac{18}{1 - 1/3} = \\frac{18}{2/3} = 27$.",
          "mix": "A — $b_1 = 18, r = \\frac{1}{3} \\implies S_\\infty = \\frac{18}{1 - 1/3} = 27$.",
          "en": "A — $b_1 = 18$, $r = \\frac{1}{3}$, so $S_\\infty = \\frac{18}{1 - 1/3} = 27$."
        },
        "distractors": {
          "ru": [
            "B — сумма только первых 3 членов (18+6+2); E — $18/(1/2)$."
          ],
          "mix": [
            "B — только сумма первых 3 членов; E — неверный знаменатель."
          ],
          "en": [
            "B — sum of first 3 terms only; E — used $r = 1/2$."
          ]
        }
      }
    },
    {
      "id": "w2x-q-17",
      "subject": "Math",
      "topic": "Coordinate & Quadratics",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Прямая $L_1$ задана уравнением $2x - 3y + 6 = 0$. Найдите уравнение прямой $L_2$, которая перпендикулярна $L_1$ и проходит через точку $(4, 1)$.",
        "mix": "Line $L_1$ has equation $2x - 3y + 6 = 0$. Find the equation of line $L_2$ perpendicular to $L_1$ passing through $(4, 1)$.",
        "en": "Line $L_1$ has equation $2x - 3y + 6 = 0$. Find the equation of line $L_2$ that is perpendicular to $L_1$ and passes through $(4, 1)$."
      },
      "options": {
        "ru": [
          "A) $2x + 3y - 11 = 0$",
          "B) $2x - 3y - 5 = 0$",
          "C) $3x - 2y - 10 = 0$",
          "D) $3x + 2y - 14 = 0$",
          "E) $3x + 2y + 14 = 0$"
        ],
        "mix": [
          "A) $2x + 3y - 11 = 0$",
          "B) $2x - 3y - 5 = 0$",
          "C) $3x - 2y - 10 = 0$",
          "D) $3x + 2y - 14 = 0$",
          "E) $3x + 2y + 14 = 0$"
        ],
        "en": [
          "A) $2x + 3y - 11 = 0$",
          "B) $2x - 3y - 5 = 0$",
          "C) $3x - 2y - 10 = 0$",
          "D) $3x + 2y - 14 = 0$",
          "E) $3x + 2y + 14 = 0$"
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "correct": {
          "ru": "D — у $L_1$ наклон $m_1 = \\frac{2}{3}$, значит у перпендикуляра $m_2 = -\\frac{3}{2}$. Подставляем $(4, 1)$: $y - 1 = -\\frac{3}{2}(x - 4) \\implies 2y - 2 = -3x + 12 \\implies 3x + 2y - 14 = 0$.",
          "mix": "D — $m_1 = \\frac{2}{3} \\implies m_2 = -\\frac{3}{2}$. Через $(4, 1)$: $y - 1 = -\\frac{3}{2}(x - 4) \\implies 2y - 2 = -3x + 12 \\implies 3x + 2y - 14 = 0$.",
          "en": "D — $L_1$ has gradient $m_1 = \\frac{2}{3}$, so $m_2 = -\\frac{3}{2}$. Using $(4, 1)$: $y - 1 = -\\frac{3}{2}(x - 4) \\implies 3x + 2y - 14 = 0$."
        },
        "distractors": {
          "ru": [
            "B — параллельная прямая; C, A — неверный знак или перевёрнутые коэффициенты."
          ],
          "mix": [
            "B — параллельная прямая; C, A — ошибка в $m_1 m_2 = -1$."
          ],
          "en": [
            "B — parallel line; C, A — incorrect gradient sign or reciprocal."
          ]
        }
      }
    },
    {
      "id": "w2x-q-18",
      "subject": "Math",
      "topic": "Coordinate & Quadratics",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Окружность задана уравнением $x^2 + y^2 - 6x + 4y - 12 = 0$. Из точки $P(7, 1)$ к окружности проведена касательная. Найдите длину отрезка касательной от $P$ до точки касания.",
        "mix": "A tangent is drawn from $P(7, 1)$ to the circle $x^2 + y^2 - 6x + 4y - 12 = 0$. Find the length of the tangent.",
        "en": "A tangent is drawn from point $P(7, 1)$ to the circle $x^2 + y^2 - 6x + 4y - 12 = 0$. Find the length of the tangent from $P$ to the point of contact."
      },
      "options": {
        "ru": [
          "A) $0$",
          "B) $2\\sqrt{6}$",
          "C) $5$",
          "D) $25$",
          "E) $\\sqrt{13}$"
        ],
        "mix": [
          "A) $0$",
          "B) $2\\sqrt{6}$",
          "C) $5$",
          "D) $25$",
          "E) $\\sqrt{13}$"
        ],
        "en": [
          "A) $0$",
          "B) $2\\sqrt{6}$",
          "C) $5$",
          "D) $25$",
          "E) $\\sqrt{13}$"
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "correct": {
          "ru": "A — выделяем квадраты: $(x - 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25$, центр $C(3, -2)$, радиус $r = 5$. Расстояние $CP^2 = (7-3)^2 + (1-(-2))^2 = 16 + 9 = 25 = r^2$, значит точка $P(7, 1)$ лежит прямо на окружности, и длина касательной равна $0$!",
          "mix": "A — центр $C(3, -2)$, $r = 5$. $CP^2 = 4^2 + 3^2 = 25 = r^2$, точка $P$ лежит на самой окружности $\\implies$ длина $0$.",
          "en": "A — completing the square gives $(x-3)^2 + (y+2)^2 = 25$ (centre $(3, -2)$, $r = 5$). Since $CP^2 = (7-3)^2 + (1+2)^2 = 25 = r^2$, $P$ lies on the circle itself, so tangent length is $0$."
        },
        "distractors": {
          "ru": [
            "C — это радиус; D — это $r^2$."
          ],
          "mix": [
            "C — радиус; D — $r^2$."
          ],
          "en": [
            "C — the radius; D — $r^2$."
          ]
        }
      }
    },
    {
      "id": "w2x-q-19",
      "subject": "Math",
      "topic": "Coordinate & Quadratics",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Окружность $(x - 2)^2 + (y + 1)^2 = 9$ имеет центр $C$. Из внешней точки $P(7, 1)$ проведена касательная к окружности. Найдите длину отрезка касательной.",
        "mix": "A tangent is drawn from $P(7, 1)$ to the circle $(x - 2)^2 + (y + 1)^2 = 9$. Find the length of the tangent.",
        "en": "A tangent is drawn from $P(7, 1)$ to the circle $(x - 2)^2 + (y + 1)^2 = 9$. Find the length of the tangent."
      },
      "options": {
        "ru": [
          "A) $\\sqrt{38}$",
          "B) $4$",
          "C) $\\sqrt{29}$",
          "D) $20$",
          "E) $2\\sqrt{5}$"
        ],
        "mix": [
          "A) $\\sqrt{38}$",
          "B) $4$",
          "C) $\\sqrt{29}$",
          "D) $20$",
          "E) $2\\sqrt{5}$"
        ],
        "en": [
          "A) $\\sqrt{38}$",
          "B) $4$",
          "C) $\\sqrt{29}$",
          "D) $20$",
          "E) $2\\sqrt{5}$"
        ]
      },
      "correctIndex": 4,
      "explanation": {
        "correct": {
          "ru": "E — центр $C(2, -1)$, $r^2 = 9$. Расстояние $CP^2 = (7-2)^2 + (1-(-1))^2 = 25 + 4 = 29$. По Пифагору длина касательной $= \\sqrt{CP^2 - r^2} = \\sqrt{29 - 9} = \\sqrt{20} = 2\\sqrt{5}$.",
          "mix": "E — $CP^2 = 5^2 + 2^2 = 29$, $r^2 = 9 \\implies \\sqrt{29 - 9} = \\sqrt{20} = 2\\sqrt{5}$.",
          "en": "E — centre is $C(2, -1)$ and $r^2 = 9$. $CP^2 = (7-2)^2 + (1+1)^2 = 29$. By Pythagoras, tangent length $= \\sqrt{29 - 9} = \\sqrt{20} = 2\\sqrt{5}$."
        },
        "distractors": {
          "ru": [
            "C — это расстояние $CP$ (гипотенуза); D — не извлечён корень; A — сложили $29 + 9$ вместо вычитания."
          ],
          "mix": [
            "C — это $CP$; D — забыли корень; A — сложили вместо вычитания."
          ],
          "en": [
            "C — distance $CP$; D — forgot square root; A — added $r^2$ instead of subtracting."
          ]
        }
      }
    },
    {
      "id": "w2x-q-20",
      "subject": "Math",
      "topic": "Coordinate & Quadratics",
      "difficulty": "hard",
      "isMock": false,
      "question": {
        "ru": "При каких значениях $k$ квадратное уравнение $x^2 - 2kx + (k + 6) = 0$ не имеет действительных корней?",
        "mix": "For what values of $k$ does $x^2 - 2kx + (k + 6) = 0$ have no real roots?",
        "en": "For which values of $k$ does the quadratic equation $x^2 - 2kx + (k + 6) = 0$ have no real roots?"
      },
      "options": {
        "ru": [
          "A) $k < -2$ или $k > 3$",
          "B) $-2 \\le k \\le 3$",
          "C) $-2 < k < 3$",
          "D) $-3 < k < 2$",
          "E) $k > 3$"
        ],
        "mix": [
          "A) $k < -2$ or $k > 3$",
          "B) $-2 \\le k \\le 3$",
          "C) $-2 < k < 3$",
          "D) $-3 < k < 2$",
          "E) $k > 3$"
        ],
        "en": [
          "A) $k < -2$ or $k > 3$",
          "B) $-2 \\le k \\le 3$",
          "C) $-2 < k < 3$",
          "D) $-3 < k < 2$",
          "E) $k > 3$"
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "correct": {
          "ru": "C — нет действительных корней при $\\Delta < 0$: $(-2k)^2 - 4(1)(k + 6) < 0 \\implies 4k^2 - 4k - 24 < 0 \\implies k^2 - k - 6 < 0 \\implies (k - 3)(k + 2) < 0 \\implies -2 < k < 3$.",
          "mix": "C — $\\Delta < 0 \\implies 4k^2 - 4k - 24 < 0 \\implies (k-3)(k+2) < 0 \\implies -2 < k < 3$.",
          "en": "C — no real roots means $\\Delta < 0$: $(-2k)^2 - 4(k + 6) < 0 \\implies 4(k^2 - k - 6) < 0 \\implies (k - 3)(k + 2) < 0 \\implies -2 < k < 3$."
        },
        "distractors": {
          "ru": [
            "A — решение для $\\Delta > 0$ (два корня); B — включены границы $\\Delta = 0$ (один корень); D — перепутаны знаки корней."
          ],
          "mix": [
            "A — перепутан знак неравенства ($\\Delta > 0$); B — нестрогий знак; D — перепутаны знаки корней."
          ],
          "en": [
            "A — reversed inequality ($\\Delta > 0$); B — included $\\Delta = 0$; D — flipped signs of roots."
          ]
        }
      }
    }
  );
})();
