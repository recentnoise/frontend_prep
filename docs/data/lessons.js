/* ============================================================
   data/lessons.js — конспекты-карточки (демо, до Недель 1–5)

   Локализация: каждое локализуемое поле — объект { ru, mix, en }.
     ru  — всё по-русски (английские маркеры с переводом в скобках);
     mix — русская теория с английскими экзаменационными терминами;
     en  — всё по-английски, без кириллицы.
   Формулы: $...$ (inline), $$...$$ (block) — KaTeX.
   Читается через CDPi18n.Ll().
   ============================================================ */
(function () {
  var D = window.CARDIFF_DATA;

  D.lessons.push({
    id: "ct-1",
    subject: "CT",
    topic: "Assumptions",
    title: {
      ru: "Скрытые допущения (Hidden Assumptions) и тест отрицанием (Negation Test)",
      mix: "Скрытые допущения (Hidden Assumptions) и тест отрицанием (Negation Test)",
      en: "Hidden Assumptions and the Negation Test"
    },
    readTime: "5 мин",
    summary: {
      ru: "Как находить недостающее звено между посылкой (premise) и выводом (conclusion): аргумент почти никогда не опирается на всё, что написано.",
      mix: "Как находить недостающее звено между посылкой (premise) и выводом: аргумент почти никогда не опирается на всё, что написано.",
      en: "How to find the missing link between the premise and the conclusion: an argument almost never rests on everything that is written down."
    },
    sections: [
      {
        type: "theory",
        title: {
          ru: "Что такое assumption (допущение)",
          mix: "Что такое assumption",
          en: "What an assumption is"
        },
        content: {
          ru:
            "<p><strong>Assumption</strong> (допущение) — это положение, которое автор считает верным, но <em>не доказывает</em>. " +
            "Оно лежит между <strong>premise</strong> (посылкой) и <strong>conclusion</strong> (выводом) как недостающее звено.</p>" +
            "<p>Вопросы-маркеры: <code>Which of the following is an assumption on which the argument depends?</code> «Какое из утверждений является допущением, на котором держится аргумент?», " +
            "<code>The conclusion assumes which of the following?</code> «Какое допущение подразумевает вывод?»</p>" +
            "<p>Ключевая мысль: assumption — это то, <strong>без чего вывод рассыпается</strong>. Не «правда вообще», а именно необходимая опора аргумента.</p>",
          mix:
            "<p><strong>Assumption</strong> — это положение, которое автор считает верным, но <em>не доказывает</em>. " +
            "Оно лежит между <strong>premise</strong> (посылкой) и <strong>conclusion</strong> (выводом) как недостающее звено.</p>" +
            "<p>Вопросы-маркеры: <code>Which of the following is an assumption on which the argument depends?</code>, " +
            "<code>The conclusion assumes which of the following?</code></p>" +
            "<p>Ключевая мысль: assumption — это то, <strong>без чего вывод рассыпается</strong>. Не «правда вообще», а именно необходимая опора аргумента.</p>",
          en:
            "<p>An <strong>assumption</strong> is a claim the author treats as true but <em>never proves</em>. " +
            "It sits between the <strong>premise</strong> and the <strong>conclusion</strong> as the missing link.</p>" +
            "<p>Marker questions: <code>Which of the following is an assumption on which the argument depends?</code>, " +
            "<code>The conclusion assumes which of the following?</code></p>" +
            "<p>The key idea: an assumption is what the conclusion <strong>collapses without</strong>. Not 'a general truth', but the very support the argument rests on.</p>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "Алгоритм за 3 шага",
          mix: "Алгоритм за 3 шага",
          en: "The 3-step method"
        },
        content: {
          ru:
            "<ol>" +
            "<li><strong>Раздели аргумент.</strong> Найди <em>indicator words</em> (слова-индикаторы) вывода: <code>therefore</code> (значит), <code>so</code> (итак), <code>thus</code> (таким образом), <code>consequently</code> (следовательно), <code>it follows that</code> (отсюда следует). Всё до них — посылка, всё после — вывод.</li>" +
            "<li><strong>Найди разрыв.</strong> Спроси: какое <em>дополнительное</em> утверждение связывает посылку с выводом? Часто это тождество или исчезновение альтернатив: «если бы X не было верно, аргумент бы работал».</li>" +
            "<li><strong>Прогони Negation Test</strong> (тест отрицанием) для каждого варианта ответа (см. ниже).</li>" +
            "</ol>",
          mix:
            "<ol>" +
            "<li><strong>Раздели аргумент.</strong> Найди <em>indicator words</em> вывода: <code>therefore</code>, <code>so</code>, <code>thus</code>, <code>consequently</code>, <code>it follows that</code>. Всё до них — посылка, всё после — вывод.</li>" +
            "<li><strong>Найди разрыв.</strong> Спроси: какое <em>дополнительное</em> утверждение связывает посылку с выводом? Часто это тождество или исчезновение альтернатив: «если бы X не было верно, аргумент бы работал».</li>" +
            "<li><strong>Прогони Negation Test</strong> для каждого варианта ответа (см. ниже).</li>" +
            "</ol>",
          en:
            "<ol>" +
            "<li><strong>Split the argument.</strong> Find the conclusion's indicator words: <code>therefore</code>, <code>so</code>, <code>thus</code>, <code>consequently</code>, <code>it follows that</code>. Everything before them is premise; everything after is conclusion.</li>" +
            "<li><strong>Find the gap.</strong> Ask: what <em>additional</em> claim links the premise to the conclusion? Often it closes an alternative: 'if X were false, the argument would still work'.</li>" +
            "<li><strong>Run the Negation Test</strong> on every option (see below).</li>" +
            "</ol>"
        }
      },
      {
        type: "trap",
        title: {
          ru: "Главная ловушка: Negation Test (тест отрицанием)",
          mix: "Главная ловушка: Negation Test",
          en: "The main trap: the Negation Test"
        },
        content: {
          ru:
            "<p><strong>Negation Test</strong> (тест отрицанием) — единственный надёжный способ проверить «зависимость» (dependence):</p>" +
            "<p>Возьми вариант, <strong>отриц его</strong> (сделай высказывание максимально ложным), и подставь в аргумент. " +
            "Если вывод <em>разрушился</em> — это и есть necessary assumption (необходимое допущение). Если вывод всё ещё держится — вариант был просто правдой, но не опорой.</p>" +
            "<ul>" +
            "<li>Отрицай <strong>сильно</strong>: не «все студенты не пьют кофе», а «хотя бы один студент пьёт кофе».</li>" +
            "<li>Отрицая <code>all</code> (все), получай <code>not all</code> / <code>at least one ... not</code> (хотя бы один не...); отрицая <code>some</code> (некоторые), получай <code>none</code> (ни один).</li>" +
            "</ul>" +
            "<p><strong>Вторая ловушка:</strong> варианты, которые просто <em>парфразят посылку</em> или <em>парфразят вывод</em>. " +
            "Они верны, но ничего не объясняют — это не assumption, а переупаковка. Третья: вариант «слишком широкий» " +
            "(«все люди всегда ошибаются») — при отрицании вывод обычно выживает.</p>",
          mix:
            "<p><strong>Negation Test</strong> — единственный надёжный способ проверить «зависимость» (dependence):</p>" +
            "<p>Возьми вариант, <strong>отриц его</strong> (сделай высказывание максимально ложным), и подставь в аргумент. " +
            "Если вывод <em>разрушился</em> — это и есть necessary assumption. Если вывод всё ещё держится — вариант был просто правдой, но не опорой.</p>" +
            "<ul>" +
            "<li>Отрицай <strong>сильно</strong>: не «все студенты не пьют кофе», а «хотя бы один студент пьёт кофе».</li>" +
            "<li>Отрицая <code>all</code>, получай <code>not all</code> / <code>at least one ... not</code>; отрицая <code>some</code>, получай <code>none</code>.</li>" +
            "</ul>" +
            "<p><strong>Вторая ловушка:</strong> варианты, которые просто <em>парфразят посылку</em> или <em>парфразят вывод</em>. " +
            "Они верны, но ничего не объясняют — это не assumption, а переупаковка. Третья: вариант «слишком широкий» " +
            "(«все люди всегда ошибаются») — при отрицании вывод обычно выживает.</p>",
          en:
            "<p>The <strong>Negation Test</strong> is the one reliable way to check dependence:</p>" +
            "<p>Take an option, <strong>negate it</strong> (make the statement as false as possible), and plug it into the argument. " +
            "If the conclusion <em>collapses</em>, that option is the necessary assumption. If the conclusion still stands, the option was merely true — not a pillar.</p>" +
            "<ul>" +
            "<li>Negate <strong>strongly</strong>: not 'no students drink coffee', but 'at least one student drinks coffee'.</li>" +
            "<li>Negating <code>all</code> gives <code>not all</code> / <code>at least one ... not</code>; negating <code>some</code> gives <code>none</code>.</li>" +
            "</ul>" +
            "<p><strong>Second trap:</strong> options that merely <em>paraphrase the premise</em> or <em>paraphrase the conclusion</em>. " +
            "They are true but explain nothing — not an assumption, just repackaging. Third: an option that is 'too broad' " +
            "('all people always err') — negated, the conclusion usually survives.</p>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "Пример",
          mix: "Пример",
          en: "Worked example"
        },
        content: {
          ru:
            "<p><em>«Мэрия разрешает фуд-траку работать у станции, значит выручка трака вырастет, потому что мимо него проходят тысячи пассажиров».</em></p>" +
            "<p>Разрыв: «проходят мимо» ≠ «зайдут». Скрытое звено — <strong>пассажиры захотят купить еду именно у этого трака</strong>.</p>" +
            "<p>Negation Test (тест отрицанием): «ни один passenger (пассажир) не захотел бы купить там еду» → вывод о выручке рушится. Значит это necessary assumption (необходимое допущение). ✓</p>",
          mix:
            "<p><em>«Мэрия разрешает фуд-траку работать у станции, значит выручка трака вырастет, потому что мимо него проходят тысячи пассажиров».</em></p>" +
            "<p>Разрыв: «проходят мимо» ≠ «зайдут». Скрытое звено — <strong>пассажиры захотят купить еду именно у этого трака</strong>.</p>" +
            "<p>Negation Test: «ни один passenger не захотел бы купить там еду» → вывод о выручке рушится. Значит это necessary assumption. ✓</p>",
          en:
            "<p><em>'The council lets a food truck operate by the station, so the truck's revenue will rise, because thousands of passengers pass it.'</em></p>" +
            "<p>The gap: 'pass by' is not 'stop by'. The hidden link — <strong>passengers will want to buy food from this very truck</strong>.</p>" +
            "<p>Negation Test: 'not a single passenger would want to buy food there' → the revenue conclusion collapses. So it is the necessary assumption. ✓</p>"
        }
      }
    ]
  });

  D.lessons.push({
    id: "ct-2",
    subject: "CT",
    topic: "Causal Flaws",
    title: {
      ru: "Причинно-следственные ловушки (Causal Reasoning Flaws)",
      mix: "Причинно-следственные ловушки (Causal Reasoning Flaws)",
      en: "Causal-Reasoning Traps (Causal Reasoning Flaws)"
    },
    readTime: "8 мин",
    summary: {
      ru: "Семь способов ошибиться в причине: от «correlation is not causation» (корреляция ≠ причинность) до reverse causation (обратной причинности), third factor (третьего фактора) и несопоставимых групп.",
      mix: "Семь способов ошибиться в причине: от «correlation ≠ causation» до reverse causation, third factor и несопоставимых групп (selection bias по тяжести).",
      en: "Seven ways to get the cause wrong: from 'correlation is not causation' to reverse causation, the third factor, and incomparable groups."
    },
    sections: [
      {
        type: "theory",
        title: {
          ru: "Семь типов дефекта",
          mix: "Семь типов дефекта",
          en: "The seven defect types"
        },
        content: {
          ru:
            "<p>В CT почти каждый вопрос про причину содержит один из этих дефектов. Выучи их как имена — тогда вопрос становится узнаванием:</p>" +
            "<ol>" +
            "<li><strong>Correlation is not causation</strong> (корреляция — не причинность) — два события идут вместе, но одно не причина другого. <strong>Правило: корреляция — это ИНДИКАТОР, а не причина.</strong> Сам признак может быть лишь маркером настоящего фактора: «в домах со сотней книг дети читают быстрее» — маркер того, что родители читают с детьми; «носят бутылку воды → реже головная боль» — маркер общей заботы о здоровье.</li>" +
            "<li><strong>Reverse causation</strong> (обратная причинность) — причина и следствие перепутаны местами: $A \\rightarrow B$, а автор утверждает $B \\rightarrow A$.</li>" +
            "<li><strong>Common cause / third factor</strong> (общая причина, третий фактор) — есть общий фактор $C$, который порождает и $A$, и $B$: «ice cream sales ↔ drownings» (продажи мороженого ↔ утопления) из-за жары.</li>" +
            "<li><strong>Causal oversimplification</strong> (упрощение причинности) — один результат приписан одной причине, хотя причин несколько.</li>" +
            "<li><strong>Wrong level of analysis</strong> (неверный уровень анализа) — вывод о группе делают из данных об одном случае (или наоборот).</li>" +
            "<li><strong>Post hoc</strong> (после ⇒ вследствие) — «после значит вследствие»: $B$ случилось после $A$, авторы делают вывод $A \\rightarrow B$.</li>" +
            "<li><strong>Несопоставимые группы (selection bias по тяжести случаев).</strong> «Осложнения в 14% в медцентре против 2% в клинике → медцентр менее безопасен» — но медцентр берёт самые сложные и рискованные случаи. Проценты несопоставимы, пока группы не уравнены по тяжести.</li>" +
            "</ol>",
          mix:
            "<p>В CT почти каждый вопрос про причину содержит один из этих дефектов. Выучи их как имена — тогда вопрос становится узнаванием:</p>" +
            "<ol>" +
            "<li><strong>Correlation is not causation</strong> — два события идут вместе, но одно не причина другого. <strong>Правило: корреляция — индикатор, а не причина</strong>: сам признак может быть лишь маркером настоящего фактора (книги дома ↔ родители читают с детьми; бутылка воды ↔ общая забота о здоровье).</li>" +
            "<li><strong>Reverse causation</strong> — причина и следствие перепутаны местами: $A \\rightarrow B$, а автор утверждает $B \\rightarrow A$.</li>" +
            "<li><strong>Common cause (third factor)</strong> — есть общий фактор $C$, который порождает и $A$, и $B$: «ice cream sales ↔ drownings» из-за жары.</li>" +
            "<li><strong>Causal oversimplification</strong> — один результат приписан одной причине, хотя причин несколько.</li>" +
            "<li><strong>Wrong level of analysis</strong> — вывод о группе делают из данных об одном случае (или наоборот).</li>" +
            "<li><strong>Post hoc</strong> — «после значит вследствие»: $B$ случилось после $A$, авторы делают вывод $A \\rightarrow B$.</li>" +
            "<li><strong>Несопоставимые группы (selection bias по тяжести).</strong> «14% осложнений в медцентре против 2% в клинике → медцентр хуже» — но медцентр берёт самые тяжёлые случаи. Проценты несопоставимы, пока группы не уравнены по тяжести.</li>" +
            "</ol>",
          en:
            "<p>In CT almost every question about a cause contains one of these defects. Learn them as names — then the question becomes recognition:</p>" +
            "<ol>" +
            "<li><strong>Correlation is not causation</strong> — two events go together, but one is not the cause of the other. <strong>Rule: a correlation is an INDICATOR, not a cause.</strong> The visible sign can be only a marker of the real factor: '100 books at home → faster readers' marks families where parents read with children; 'carrying a water bottle → fewer headaches' marks people who generally look after their health.</li>" +
            "<li><strong>Reverse causation</strong> — cause and effect are swapped: $A \\rightarrow B$, while the author claims $B \\rightarrow A$.</li>" +
            "<li><strong>Common cause (third factor)</strong> — a shared factor $C$ produces both $A$ and $B$: 'ice cream sales ↔ drownings' because of the heat.</li>" +
            "<li><strong>Causal oversimplification</strong> — one result is attributed to one cause although there are several causes.</li>" +
            "<li><strong>Wrong level of analysis</strong> — a conclusion about a group is drawn from data about a single case (or the reverse).</li>" +
            "<li><strong>Post hoc</strong> — 'after means because of': $B$ happened after $A$, so the authors conclude $A \\rightarrow B$.</li>" +
            "<li><strong>Incomparable groups (selection bias by case severity).</strong> 'Complications in 14% at the medical centre versus 2% at the clinic, so the centre is less safe' — but the centre takes the most complex, risky cases. The percentages are incomparable until the groups are matched by severity.</li>" +
            "</ol>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "Алгоритм: 5 вопросов к любому causal-аргументу",
          mix: "Алгоритм: 5 вопросов к любому causal-аргументу",
          en: "Method: 5 questions for any causal argument"
        },
        content: {
          ru:
            "<ol>" +
            "<li><strong>Есть ли вообще причинная связь?</strong> Может, просто совпадение или общий третий фактор (third factor)?</li>" +
            "<li><strong>Какая стрела направлена?</strong> Проверь reverse causation (обратную причинность): «а может, следствие — это причина?»</li>" +
            "<li><strong>Полна ли причина?</strong> Ищи causal oversimplification (упрощение причинности): «что ещё могло повлиять?»</li>" +
            "<li><strong>Как получены данные?</strong> Sampling bias (смещение выборки), малая выборка, самоотчёт → вывод о популяции не доказан.</li>" +
            "<li><strong>Найди группу, где есть один фактор и нет другого.</strong> Если спорят две причины — ищи наблюдение, которое их различает: в ноябре устают и младшие классы (тёмное утро есть, экзаменов нет) → виноват свет; продуктивность падает и у команд без годовых отчётов → виноват декабрь, а не отчёты.</li>" +
            "</ol>" +
            "<p>Полезные формулы для проверки альтернативы:</p>" +
            "$$\\text{if } A \\text{ and } B \\text{ co-vary, then either } A \\to B,\\ B \\to A,\\ \\text{or } C \\to (A \\wedge B)$$",
          mix:
            "<ol>" +
            "<li><strong>Есть ли вообще причинная связь?</strong> Может, просто совпадение или общий третий фактор?</li>" +
            "<li><strong>Какая стрела направлена?</strong> Проверь reverse causation: «а может, следствие — это причина?»</li>" +
            "<li><strong>Полна ли причина?</strong> Ищи causal oversimplification: «что ещё могло повлиять?»</li>" +
            "<li><strong>Как получены данные?</strong> Sampling bias, малая выборка, самоотчёт → вывод о популяции не доказан.</li>" +
            "<li><strong>Найди группу, где есть один фактор и нет другого.</strong> Спорят две причины — ищи наблюдение, которое их различает: младшие классы устают в ноябре (тёмное утро есть, экзаменов нет) → виноват свет; продуктивность падает и без годовых отчётов → виноват декабрь.</li>" +
            "</ol>" +
            "<p>Полезные формулы для проверки альтернативы:</p>" +
            "$$\\text{if } A \\text{ and } B \\text{ co-vary, then either } A \\to B,\\ B \\to A,\\ \\text{or } C \\to (A \\wedge B)$$",
          en:
            "<ol>" +
            "<li><strong>Is there a causal link at all?</strong> Maybe it is mere coincidence or a common third factor?</li>" +
            "<li><strong>Which way does the arrow point?</strong> Check reverse causation: 'could the effect be the cause?'</li>" +
            "<li><strong>Is the cause complete?</strong> Look for causal oversimplification: 'what else could have influenced it?'</li>" +
            "<li><strong>How were the data collected?</strong> Sampling bias, a small sample, self-report → a conclusion about the population is unproven.</li>" +
            "<li><strong>Find the group with one factor and without the other.</strong> When two causes compete, look for an observation that separates them: younger students also tire in November (same dark mornings, no exams) → light is to blame; productivity drops even without annual reports → December is to blame.</li>" +
            "</ol>" +
            "<p>Useful formulas for checking alternatives:</p>" +
            "$$\\text{if } A \\text{ and } B \\text{ co-vary, then either } A \\to B,\\ B \\to A,\\ \\text{or } C \\to (A \\wedge B)$$"
        }
      },
      {
        type: "trap",
        title: {
          ru: "Типичные ловушки в формулировках",
          mix: "Типичные ловушки в формулировках",
          en: "Typical traps in the wording"
        },
        content: {
          ru:
            "<ul>" +
            "<li><strong>«Explains» (объясняет) vs «assumes» (предполагает).</strong> Если вопрос <code>which, if true, most weakens the explanation?</code> — ищи вариант, показывающий third factor или reverse causation.</li>" +
            "<li><strong>Статистика без базы.</strong> «Рост на 300%» при базе в 2 человека — не доказательство. Всегда спрашивай про <em>sample size</em> (объём выборки) и <em>baseline</em> (базовый уровень).</li>" +
            "<li><strong>Слово «because» (потому что) в выводе.</strong> Увидев <code>because</code>, <code>due to</code> (вследствие), <code>as a result of</code> (в результате) — сразу переключайся в режим «найди причину-дефект».</li>" +
            "<li><strong>Не путай flaw (дефект) с conclusion (выводом).</strong> В вопросах <code>which describes a flaw?</code> ответ — про <em>процесс рассуждения</em>, а не про истинность факта.</li>" +
            "</ul>",
          mix:
            "<ul>" +
            "<li><strong>«Explains» vs «assumes».</strong> Если вопрос <code>which, if true, most weakens the explanation?</code> — ищи вариант, показывающий third factor или reverse causation.</li>" +
            "<li><strong>Статистика без базы.</strong> «Рост на 300%» при базе в 2 человека — не доказательство. Всегда спрашивай про <em>sample size</em> и <em>baseline</em>.</li>" +
            "<li><strong>Слово «because» в выводе.</strong> Увидев <code>because</code>, <code>due to</code>, <code>as a result of</code> — сразу переключайся в режим «найди причину-дефект».</li>" +
            "<li><strong>Не путай flaw с conclusion.</strong> В вопросах <code>which describes a flaw?</code> ответ — про <em>процесс рассуждения</em>, а не про истинность факта.</li>" +
            "</ul>",
          en:
            "<ul>" +
            "<li><strong>'Explains' versus 'assumes'.</strong> If the question asks <code>which, if true, most weakens the explanation?</code>, look for the option showing a third factor or reverse causation.</li>" +
            "<li><strong>Statistics without a base.</strong> 'A 300% rise' from a base of 2 people proves nothing. Always ask about <em>sample size</em> and <em>baseline</em>.</li>" +
            "<li><strong>The word 'because' in the conclusion.</strong> On seeing <code>because</code>, <code>due to</code>, <code>as a result of</code>, switch straight into 'find the causal defect' mode.</li>" +
            "<li><strong>Do not confuse the flaw with the conclusion.</strong> In <code>which describes a flaw?</code> questions the answer is about the <em>reasoning process</em>, not about whether a fact is true.</li>" +
            "</ul>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "Пример разбора",
          mix: "Пример разбора",
          en: "Worked example"
        },
        content: {
          ru:
            "<p><em>«В городах, где больше кофеен на душу населения, выше средний доход. Значит, кофе повышает доход жителей».</em></p>" +
            "<p>Дефект: <strong>common cause</strong> (общая причина). Богатый город может позволить себе и больше кофеен, и более высокие зарплаты. " +
            "Стрела $\\text{income} \\rightarrow \\text{caf\\'es}$ (доход → кофейни) не менее правдоподобна (equally plausible).</p>" +
            "<p>Как усилить: показать, что эффект держится <em>внутри одного города</em> во времени — это и называют fixed effects («фиксированные эффекты»): по-простому, сравнивай один и тот же город с ним же во времени, а не разные города между собой. Если в одном городе рост числа кофеен совпал с ростом доходов — версия «общая причина» слабеет.</p>" +
            "<p><strong>Разбор вариантов (типичный вопрос «какой дефект?»):</strong> A) «Post hoc» — ловушка: автор не утверждает «после ⇒ вследствие», данные — один срез; B) «Common cause / третья переменная» — <strong>верно</strong>: фактор C (богатство района) объясняет и кофейни, и зарплаты; C) «Wrong level of analysis» — ловушка: вывод делается о городах (группе), а не об одном случае; D) «Малая выборка» — ловушка: дело не в числе городов, а в пропущенном факторе C.</p>",
          mix:
            "<p><em>«В городах, где больше кофейни на душу населения, выше средний доход. Значит, кофе повышает доход жителей».</em></p>" +
            "<p>Дефект: <strong>common cause</strong>. Богатый город может позволить себе и больше кофеен, и более высокие зарплаты. " +
            "Стрела $\\text{income} \\rightarrow \\text{caf\\'es}$ equally plausible.</p>" +
            "<p>Как усилить: показать, что эффект держится <em>внутри одного города</em> во времени — это и есть fixed effects («фиксированные эффекты»): сравнивай один и тот же город с ним же во времени, а не разные города между собой.</p>" +
            "<p><strong>Разбор вариантов (A–D):</strong> A) Post hoc — ловушка (один срез, а не порядок событий); B) Common cause — <strong>верно</strong> (фактор C объясняет и кофейни, и зарплаты); C) Wrong level — ловушка (данные о группах городов); D) малая выборка — ловушка (дело в пропущенном факторе C).</p>",
          en:
            "<p><em>'Cities with more coffee shops per capita report higher average incomes. Therefore, drinking coffee raises residents' income.'</em></p>" +
            "<p>The defect: <strong>common cause</strong>. A rich city can afford both more cafés and higher salaries. " +
            "The arrow $\\text{income} \\rightarrow \\text{caf\\'es}$ is equally plausible.</p>" +
            "<p>How to strengthen: show the effect holds <em>within a single city</em> over time — the trick called fixed effects: compare the same city with itself over time, not different cities at one moment. If in a single city the rise in cafés coincided with rising incomes, the common-cause version weakens.</p>" +
            "<p><strong>Option breakdown (A–D):</strong> A) 'post hoc' — a trap: one cross-section, no time sequence claimed; B) 'common cause' — <strong>right</strong>: factor C (district wealth) explains both cafés and salaries; C) 'wrong level of analysis' — a trap: the claim is about groups of cities; D) 'small sample' — a trap: the issue is the missing factor C, not the number of cities.</p>"
        }
      }
    ]
  });

  D.lessons.push({
    id: "math-1",
    subject: "Math",
    topic: "Algebra",
    title: {
      ru: "Алгебра без калькулятора: приёмы устного счёта",
      mix: "Алгебра без калькулятора: приёмы устного счёта",
      en: "Algebra without a calculator: mental-arithmetic techniques"
    },
    readTime: "6 мин",
    summary: {
      ru: "Как считать в уме и на полях: распределительное свойство (distributive property), полный квадрат, проверка подстановкой.",
      mix: "Как считать в уме и на полях: распределительное свойство, полный квадрат, проверка подстановкой.",
      en: "How to compute in your head and in the margin: the distributive property, completing the square, checking by substitution."
    },
    sections: [
      {
        type: "theory",
        title: {
          ru: "Зачем это на экзамене",
          mix: "Зачем это на экзамене",
          en: "Why this matters in the exam"
        },
        content: {
          ru:
            "<p>В Mathematics части калькулятора нет вообще. Это не наказание, а фильтр: экзамен проверяет <strong>структуру</strong>, а не арифметику.</p>" +
            "<p>Три приёма, которые закрывают 80% устного счёта:</p>" +
            "<ol>" +
            "<li><strong>Распределительное свойство (distributive property).</strong> $17 \\times 23 = 17 \\times (20 + 3) = 340 + 51 = 391$.</li>" +
            "<li><strong>Полный квадрат.</strong> $(a+b)^2 = a^2 + 2ab + b^2$. Значит $31^2 = (30+1)^2 = 900 + 60 + 1 = 961$.</li>" +
            "<li><strong>Разность квадратов (difference of squares).</strong> $a^2 - b^2 = (a-b)(a+b)$. Значит $51^2 - 49^2 = 2 \\times 100 = 200$.</li>" +
            "</ol>",
          mix:
            "<p>В Mathematics части калькулятора нет вообще. Это не наказание, а фильтр: экзамен проверяет <strong>структуру</strong>, а не арифметику.</p>" +
            "<p>Три приёма, которые закрывают 80% устного счёта:</p>" +
            "<ol>" +
            "<li><strong>Распределительное свойство.</strong> $17 \\times 23 = 17 \\times (20 + 3) = 340 + 51 = 391$.</li>" +
            "<li><strong>Полный квадрат.</strong> $(a+b)^2 = a^2 + 2ab + b^2$. Значит $31^2 = (30+1)^2 = 900 + 60 + 1 = 961$.</li>" +
            "<li><strong>Разность квадратов.</strong> $a^2 - b^2 = (a-b)(a+b)$. Значит $51^2 - 49^2 = 2 \\times 100 = 200$.</li>" +
            "</ol>",
          en:
            "<p>The Mathematics part has no calculator at all. That is not a punishment but a filter: the exam checks <strong>structure</strong>, not arithmetic.</p>" +
            "<p>Three techniques that cover 80% of mental arithmetic:</p>" +
            "<ol>" +
            "<li><strong>The distributive property.</strong> $17 \\times 23 = 17 \\times (20 + 3) = 340 + 51 = 391$.</li>" +
            "<li><strong>Completing the square.</strong> $(a+b)^2 = a^2 + 2ab + b^2$. So $31^2 = (30+1)^2 = 900 + 60 + 1 = 961$.</li>" +
            "<li><strong>Difference of squares.</strong> $a^2 - b^2 = (a-b)(a+b)$. So $51^2 - 49^2 = 2 \\times 100 = 200$.</li>" +
            "</ol>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "Алгоритм: проверяй подстановкой",
          mix: "Алгоритм: проверяй подстановкой",
          en: "Method: check by substitution"
        },
        content: {
          ru:
            "<p>Любое линейное уравнение можно проверить за 5 секунд. Решила $3x - 7 = 2x + 5 \\Rightarrow x = 12$.</p>" +
            "<p>Подставь: $3(12) - 7 = 29$, $2(12) + 5 = 29$. Сходится ✓. Не сходится — ищи ошибку сразу, а не в конце блока.</p>" +
            "<p>Для уравнений с дробями умножь <strong>обе части</strong> на общий знаменатель до раскрытия скобок — меньше шансов ошибиться.</p>",
          mix:
            "<p>Любое линейное уравнение можно проверить за 5 секунд. Решила $3x - 7 = 2x + 5 \\Rightarrow x = 12$.</p>" +
            "<p>Подставь: $3(12) - 7 = 29$, $2(12) + 5 = 29$. Сходится ✓. Не сходится — ищи ошибку сразу, а не в конце блока.</p>" +
            "<p>Для уравнений с дробями умножь <strong>обе части</strong> на общий знаменатель до раскрытия скобок — меньше шансов ошибиться.</p>",
          en:
            "<p>Any linear equation can be checked in five seconds. You solved $3x - 7 = 2x + 5 \\Rightarrow x = 12$.</p>" +
            "<p>Substitute: $3(12) - 7 = 29$, $2(12) + 5 = 29$. They match ✓. If not, hunt the error immediately, not at the end of the block.</p>" +
            "<p>For equations with fractions, multiply <strong>both sides</strong> by the common denominator before expanding brackets — fewer chances to slip.</p>"
        }
      },
      {
        type: "trap",
        title: {
          ru: "Типичные ловушки",
          mix: "Типичные ловушки",
          en: "Typical traps"
        },
        content: {
          ru:
            "<ul>" +
            "<li><strong>Знак при переносе.</strong> $-(x - 3) = -x + 3$, а не $-x - 3$. Самая частая потеря балла.</li>" +
            "<li><strong>Деление на переменную.</strong> Из $x^2 = 3x$ <em>нельзя</em> делить на $x$ (а что, если $x=0$?). Правильно: $x^2 - 3x = 0 \\Rightarrow x(x-3) = 0 \\Rightarrow x \\in \\{0, 3\\}$.</li>" +
            "<li><strong>Квадратный корень.</strong> $\\sqrt{x^2} = |x|$, а не $x$. Уравнение $y^2 = 16$ даёт $y = \\pm 4$ — оба корня.</li>" +
            "<li><strong>Смешение $ (ab)^n $ и $ a^b $.</strong> $2^{3^2} = 2^9 = 512$, а $(2^3)^2 = 64$.</li>" +
            "</ul>",
          mix:
            "<ul>" +
            "<li><strong>Знак при переносе.</strong> $-(x - 3) = -x + 3$, а не $-x - 3$. Самая частая потеря балла.</li>" +
            "<li><strong>Деление на переменную.</strong> Из $x^2 = 3x$ <em>нельзя</em> делить на $x$ (а что, если $x=0$?). Правильно: $x^2 - 3x = 0 \\Rightarrow x(x-3) = 0 \\Rightarrow x \\in \\{0, 3\\}$.</li>" +
            "<li><strong>Квадратный корень.</strong> $\\sqrt{x^2} = |x|$, а не $x$. Уравнение $y^2 = 16$ даёт $y = \\pm 4$ — оба корня.</li>" +
            "<li><strong>Смешение $ (ab)^n $ и $ a^b $.</strong> $2^{3^2} = 2^9 = 512$, а $(2^3)^2 = 64$.</li>" +
            "</ul>",
          en:
            "<ul>" +
            "<li><strong>The sign when moving terms.</strong> $-(x - 3) = -x + 3$, not $-x - 3$. The commonest lost mark.</li>" +
            "<li><strong>Dividing by a variable.</strong> From $x^2 = 3x$ you <em>must not</em> divide by $x$ (what if $x=0$?). Correctly: $x^2 - 3x = 0 \\Rightarrow x(x-3) = 0 \\Rightarrow x \\in \\{0, 3\\}$.</li>" +
            "<li><strong>The square root.</strong> $\\sqrt{x^2} = |x|$, not $x$. The equation $y^2 = 16$ gives $y = \\pm 4$ — both roots.</li>" +
            "<li><strong>Confusing $(ab)^n$ with $a^b$.</strong> $2^{3^2} = 2^9 = 512$, while $(2^3)^2 = 64$.</li>" +
            "</ul>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "Пример: дискриминант в уме",
          mix: "Пример: дискриминант в уме",
          en: "Example: the discriminant in your head"
        },
        content: {
          ru:
            "<p>Реши $x^2 - 5x + 6 = 0$.</p>" +
            "$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\frac{5 \\pm \\sqrt{25 - 24}}{2} = \\frac{5 \\pm 1}{2}$$" +
            "<p>Получаем $x = 3$ или $x = 2$. Проверка через теорему Виета (Vieta): сумма корней $= -b/a = 5$ ✓, произведение $= c/a = 6$ ✓.</p>" +
            "<p>Если $b^2 - 4ac &lt; 0$ — корней нет в $\\mathbb{R}$; на экзамене это обычно и есть ответ. Если $= 0$ — один корень $x = -\\frac{b}{2a}$.</p>",
          mix:
            "<p>Реши $x^2 - 5x + 6 = 0$.</p>" +
            "$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\frac{5 \\pm \\sqrt{25 - 24}}{2} = \\frac{5 \\pm 1}{2}$$" +
            "<p>Получаем $x = 3$ или $x = 2$. Проверка через теорему Виета: сумма корней $= -b/a = 5$ ✓, произведение $= c/a = 6$ ✓.</p>" +
            "<p>Если $b^2 - 4ac &lt; 0$ — корней нет в $\\mathbb{R}$; на экзамене это обычно и есть ответ. Если $= 0$ — один корень $x = -\\frac{b}{2a}$.</p>",
          en:
            "<p>Solve $x^2 - 5x + 6 = 0$.</p>" +
            "$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\frac{5 \\pm \\sqrt{25 - 24}}{2} = \\frac{5 \\pm 1}{2}$$" +
            "<p>We get $x = 3$ or $x = 2$. Check via Vieta: the sum of the roots $= -b/a = 5$ ✓, the product $= c/a = 6$ ✓.</p>" +
            "<p>If $b^2 - 4ac &lt; 0$ there are no real roots; on the exam that is usually the answer. If $= 0$, one root: $x = -\\frac{b}{2a}$.</p>"
        }
      }
    ]
  });

  D.lessons.push({
    id: "math-2",
    subject: "Math",
    topic: "Logarithms",
    title: {
      ru: "Логарифмы: свойства вместо вычислений",
      mix: "Логарифмы: свойства вместо вычислений",
      en: "Logarithms: properties instead of computations"
    },
    readTime: "5 мин",
    summary: {
      ru: "Три свойства логарифма, которые заменяют калькулятор, и типичные ловушки с основаниями.",
      mix: "Три свойства, которые заменяют калькулятор, и типичные ловушки с основаниями.",
      en: "Three properties that replace the calculator, and the typical traps with bases."
    },
    sections: [
      {
        type: "theory",
        title: {
          ru: "Определение и три свойства",
          mix: "Определение и три свойства",
          en: "The definition and the three properties"
        },
        content: {
          ru:
            "<p>$\\log_b x = y$ означает ровно одно: $b^y = x$. Всё выводится из этого.</p>" +
            "$$\\log_b(xy) = \\log_b x + \\log_b y$$" +
            "$$\\log_b\\!\\left(\\frac{x}{y}\\right) = \\log_b x - \\log_b y$$" +
            "$$\\log_b(x^n) = n \\log_b x$$" +
            "<p>Плюс смена основания (change of base): $\\log_b x = \\dfrac{\\log_k x}{\\log_k b}$ — позволяет переводить в десятичный логарифм там, где нужен расчёт.</p>",
          mix:
            "<p>$\\log_b x = y$ означает ровно одно: $b^y = x$. Всё выводится из этого.</p>" +
            "$$\\log_b(xy) = \\log_b x + \\log_b y$$" +
            "$$\\log_b\\!\\left(\\frac{x}{y}\\right) = \\log_b x - \\log_b y$$" +
            "$$\\log_b(x^n) = n \\log_b x$$" +
            "<p>Плюс смена основания: $\\log_b x = \\dfrac{\\log_k x}{\\log_k b}$ — позволяет переводить в десятичный логарифм там, где нужен расчёт.</p>",
          en:
            "<p>$\\log_b x = y$ means exactly one thing: $b^y = x$. Everything follows from this.</p>" +
            "$$\\log_b(xy) = \\log_b x + \\log_b y$$" +
            "$$\\log_b\\!\\left(\\frac{x}{y}\\right) = \\log_b x - \\log_b y$$" +
            "$$\\log_b(x^n) = n \\log_b x$$" +
            "<p>Plus the change of base: $\\log_b x = \\dfrac{\\log_k x}{\\log_k b}$ — it lets you switch to decimal logarithms wherever a computation is needed.</p>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "Алгоритм: сначала упрощай, потом считай",
          mix: "Алгоритм: сначала упрощай, потом считай",
          en: "Method: simplify first, compute second"
        },
        content: {
          ru:
            "<ol>" +
            "<li>Собери всё под один логарифм или разложи на сумму.</li>" +
            "<li>Вынеси показатели вперёд как множители.</li>" +
            "<li>Используй «якорные» (anchor) значения: $\\log_2 2 = 1$, $\\log_2 4 = 2$, $\\log_2 8 = 3$, $\\log_{10} 10 = 1$, $\\log_{10} 100 = 2$, $\\ln e = 1$.</li>" +
            "</ol>" +
            "<p>Пример: $\\log_2 32 = \\log_2 2^5 = 5\\log_2 2 = 5$. Калькулятор не нужен вообще.</p>",
          mix:
            "<ol>" +
            "<li>Собери всё под один логарифм или разложи на сумму.</li>" +
            "<li>Вынеси показатели вперёд как множители.</li>" +
            "<li>Используй «якорные» значения: $\\log_2 2 = 1$, $\\log_2 4 = 2$, $\\log_2 8 = 3$, $\\log_{10} 10 = 1$, $\\log_{10} 100 = 2$, $\\ln e = 1$.</li>" +
            "</ol>" +
            "<p>Пример: $\\log_2 32 = \\log_2 2^5 = 5\\log_2 2 = 5$. Калькулятор не нужен вообще.</p>",
          en:
            "<ol>" +
            "<li>Gather everything under one logarithm, or split it into a sum.</li>" +
            "<li>Pull the exponents out in front as multipliers.</li>" +
            "<li>Use the 'anchor' values: $\\log_2 2 = 1$, $\\log_2 4 = 2$, $\\log_2 8 = 3$, $\\log_{10} 10 = 1$, $\\log_{10} 100 = 2$, $\\ln e = 1$.</li>" +
            "</ol>" +
            "<p>Example: $\\log_2 32 = \\log_2 2^5 = 5\\log_2 2 = 5$. No calculator needed at all.</p>"
        }
      },
      {
        type: "trap",
        title: {
          ru: "Типичные ловушки",
          mix: "Типичные ловушки",
          en: "Typical traps"
        },
        content: {
          ru:
            "<ul>" +
            "<li><strong>Логарифм суммы.</strong> $\\log(x + y) \\ne \\log x + \\log y$. Свойства работают только с произведением и частным.</li>" +
            "<li><strong>Разные основания.</strong> $\\frac{\\log_2 8}{\\log_2 4} = \\frac{3}{2}$, но это <em>не</em> $\\log_2\\!\\left(\\frac{8}{4}\\right) = 2$. Дроби логарифмов не сворачивай.</li>" +
            "<li><strong>Область определения (domain).</strong> $\\log_b x$ существует только при $x > 0$. Если после решения получилось $x = -2$ — корень отбрасывай.</li>" +
            "<li><strong>Основание $b$.</strong> Всегда $b > 0$ и $b \\ne 1$. $\\log_1$ не существует.</li>" +
            "</ul>",
          mix:
            "<ul>" +
            "<li><strong>Логарифм суммы.</strong> $\\log(x + y) \\ne \\log x + \\log y$. Свойства работают только с произведением и частным.</li>" +
            "<li><strong>Разные основания.</strong> $\\frac{\\log_2 8}{\\log_2 4} = \\frac{3}{2}$, но это <em>не</em> $\\log_2\\!\\left(\\frac{8}{4}\\right) = 2$. Дроби логарифмов не сворачивай.</li>" +
            "<li><strong>Область определения.</strong> $\\log_b x$ существует только при $x > 0$. Если после решения получилось $x = -2$ — корень отбрасывай.</li>" +
            "<li><strong>Основание $b$.</strong> Всегда $b > 0$ и $b \\ne 1$. $\\log_1$ не существует.</li>" +
            "</ul>",
          en:
            "<ul>" +
            "<li><strong>The logarithm of a sum.</strong> $\\log(x + y) \\ne \\log x + \\log y$. The properties work only with products and quotients.</li>" +
            "<li><strong>Different bases.</strong> $\\frac{\\log_2 8}{\\log_2 4} = \\frac{3}{2}$, but this is <em>not</em> $\\log_2\\!\\left(\\frac{8}{4}\\right) = 2$. Do not collapse fractions of logarithms.</li>" +
            "<li><strong>The domain.</strong> $\\log_b x$ exists only for $x > 0$. If solving gives $x = -2$, discard that root.</li>" +
            "<li><strong>The base $b$.</strong> Always $b > 0$ and $b \\ne 1$. $\\log_1$ does not exist.</li>" +
            "</ul>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "Пример",
          mix: "Пример",
          en: "Worked example"
        },
        content: {
          ru:
            "<p>Упрости $\\dfrac{\\log 50 - \\log 5}{\\log 2}$.</p>" +
            "<p>Числитель: $\\log 50 - \\log 5 = \\log\\!\\left(\\frac{50}{5}\\right) = \\log 10 = 1$. Ответ: $\\dfrac{1}{\\log 2}$.</p>" +
            "<p>Заметь: ничего не считали численно — только применили свойство частного и «якорь» $\\log_{10} 10 = 1$.</p>",
          mix:
            "<p>Упрости $\\dfrac{\\log 50 - \\log 5}{\\log 2}$.</p>" +
            "<p>Числитель: $\\log 50 - \\log 5 = \\log\\!\\left(\\frac{50}{5}\\right) = \\log 10 = 1$. Ответ: $\\dfrac{1}{\\log 2}$.</p>" +
            "<p>Заметь: ничего не считали численно — только применили свойство частного и «якорь» $\\log_{10} 10 = 1$.</p>",
          en:
            "<p>Simplify $\\dfrac{\\log 50 - \\log 5}{\\log 2}$.</p>" +
            "<p>Numerator: $\\log 50 - \\log 5 = \\log\\!\\left(\\frac{50}{5}\\right) = \\log 10 = 1$. Answer: $\\dfrac{1}{\\log 2}$.</p>" +
            "<p>Note: nothing was computed numerically — only the quotient rule and the anchor $\\log_{10} 10 = 1$ were applied.</p>"
        }
      }
    ]
  });

  D.lessons.push({
    id: "math-3",
    subject: "Math",
    topic: "Combinatorics",
    title: {
      ru: "Комбинаторика: считать, не перебирая",
      mix: "Комбинаторика: считать, не перебирая",
      en: "Combinatorics: counting without enumerating"
    },
    readTime: "5 мин",
    summary: {
      ru: "Правило умножения (rule of product), размещения (permutations) и сочетания (combinations) — и как не путать их на экзамене.",
      mix: "Правило умножения, размещения и сочетания — и как не путать их на экзамене.",
      en: "The multiplication rule, permutations and combinations — and how not to confuse them in the exam."
    },
    sections: [
      {
        type: "theory",
        title: {
          ru: "Когда что использовать",
          mix: "Когда что использовать",
          en: "When to use what"
        },
        content: {
          ru:
            "<p><strong>Rule of product (правило умножения).</strong> Если первый шаг даёт $m$ вариантов, второй — $n$, то всего $m \\times n$ вариантов.</p>" +
            "<p><strong>Permutations (размещения, порядок важен):</strong></p>" +
            "$$P(n, r) = \\frac{n!}{(n-r)!}$$" +
            "<p><strong>Combinations (сочетания, порядок не важен):</strong></p>" +
            "$$C(n, r) = \\binom{n}{r} = \\frac{n!}{r!\\,(n-r)!}$$" +
            "<p>Тест на выбор: <em>поменяй два выбранных элемента местами — получится другой исход?</em> Да → permutations. Нет → combinations.</p>",
          mix:
            "<p><strong>Rule of product (правило умножения).</strong> Если первый шаг даёт $m$ вариантов, второй — $n$, то всего $m \\times n$ вариантов.</p>" +
            "<p><strong>Permutations (размещения, порядок важен):</strong></p>" +
            "$$P(n, r) = \\frac{n!}{(n-r)!}$$" +
            "<p><strong>Combinations (сочетания, порядок не важен):</strong></p>" +
            "$$C(n, r) = \\binom{n}{r} = \\frac{n!}{r!\\,(n-r)!}$$" +
            "<p>Тест на выбор: <em>поменяй два выбранных элемента местами — получится другой исход?</em> Да → permutations. Нет → combinations.</p>",
          en:
            "<p><strong>Rule of product.</strong> If the first step gives $m$ options and the second $n$, there are $m \\times n$ options in total.</p>" +
            "<p><strong>Permutations (order matters):</strong></p>" +
            "$$P(n, r) = \\frac{n!}{(n-r)!}$$" +
            "<p><strong>Combinations (order does not matter):</strong></p>" +
            "$$C(n, r) = \\binom{n}{r} = \\frac{n!}{r!\\,(n-r)!}$$" +
            "<p>The deciding test: <em>swap two chosen elements — does a different outcome appear?</em> Yes → permutations. No → combinations.</p>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "Алгоритм",
          mix: "Алгоритм",
          en: "Method"
        },
        content: {
          ru:
            "<ol>" +
            "<li>Определи: <strong>выбираем</strong> или <strong>распределяем</strong>?</li>" +
            "<li>Порядок важен? → $P$; не важен → $C$.</li>" +
            "<li>Посчитай факториалы малыми числами заранее: $4! = 24$, $5! = 120$, $6! = 720$, $7! = 5040$.</li>" +
            "<li>Проверь симметрию: $C(n, r) = C(n, n-r)$. Если $C(10, 8) = 45$, то $C(10,2) = 45$ — считать надо только один раз.</li>" +
            "</ol>",
          mix:
            "<ol>" +
            "<li>Определи: <strong>выбираем</strong> или <strong>распределяем</strong>?</li>" +
            "<li>Порядок важен? → $P$; не важен → $C$.</li>" +
            "<li>Посчитай факториалы малыми числами заранее: $4! = 24$, $5! = 120$, $6! = 720$, $7! = 5040$.</li>" +
            "<li>Проверь симметрию: $C(n, r) = C(n, n-r)$. Если $C(10, 8) = 45$, то $C(10,2) = 45$ — считать надо только один раз.</li>" +
            "</ol>",
          en:
            "<ol>" +
            "<li>Decide: are we <strong>choosing</strong> or <strong>arranging</strong>?</li>" +
            "<li>Does order matter? → $P$; does not matter → $C$.</li>" +
            "<li>Know the small factorials by heart: $4! = 24$, $5! = 120$, $6! = 720$, $7! = 5040$.</li>" +
            "<li>Check the symmetry: $C(n, r) = C(n, n-r)$. If $C(10, 8) = 45$, then $C(10,2) = 45$ — count only once.</li>" +
            "</ol>"
        }
      },
      {
        type: "trap",
        title: {
          ru: "Типичные ловушки",
          mix: "Типичные ловушки",
          en: "Typical traps"
        },
        content: {
          ru:
            "<ul>" +
            "<li><strong>«Или» vs «и».</strong> Правило <em>сложения</em> (addition rule) — для непересекающихся случаев, правило <em>умножения</em> (multiplication rule) — для последовательных выборов. Путают почти всегда.</li>" +
            "<li><strong>Повторения.</strong> Из 5 людей выбрать президента и вице-президента — это $P(5,2) = 20$, а не $C(5,2) = 10$: роли различны.</li>" +
            "<li><strong>Зеркало.</strong> «Сколько ways (способов) есть хотя бы одно...» часто проще через <em>complement</em> (дополнение): всего минус «ни одного».</li>" +
            "<li><strong>$0! = 1$</strong>, не 0. И $C(n, 0) = C(n, n) = 1$.</li>" +
            "</ul>",
          mix:
            "<ul>" +
            "<li><strong>«Или» vs «и».</strong> Правило <em>сложения</em> — для непересекающихся случаев, правило <em>умножения</em> — для последовательных выборов. Путают почти всегда.</li>" +
            "<li><strong>Повторения.</strong> Из 5 людей выбрать президента и вице-президента — это $P(5,2) = 20$, а не $C(5,2) = 10$: роли различны.</li>" +
            "<li><strong>Зеркало.</strong> «Сколько ways есть хотя бы одно...» часто проще через <em>complement</em>: всего минус «ни одного».</li>" +
            "<li><strong>$0! = 1$</strong>, не 0. И $C(n, 0) = C(n, n) = 1$.</li>" +
            "</ul>",
          en:
            "<ul>" +
            "<li><strong>'Or' versus 'and'.</strong> The <em>addition</em> rule is for disjoint cases, the <em>multiplication</em> rule for sequential choices. They are mixed up almost always.</li>" +
            "<li><strong>Repeats.</strong> Choosing a president and a vice-president from 5 people is $P(5,2) = 20$, not $C(5,2) = 10$: the roles differ.</li>" +
            "<li><strong>The mirror.</strong> 'How many ways is there at least one...' is often easier via the <em>complement</em>: total minus 'none'.</li>" +
            "<li><strong>$0! = 1$</strong>, not $0$. And $C(n, 0) = C(n, n) = 1$.</li>" +
            "</ul>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "Пример",
          mix: "Пример",
          en: "Worked example"
        },
        content: {
          ru:
            "<p>Сколько трёхзначных чисел из цифр $\\{1,2,3,4\\}$ без повторений можно составить?</p>" +
            "<p>Порядок цифр важен (123 ≠ 321) → permutations (размещения): $P(4,3) = 4 \\times 3 \\times 2 = 24$.</p>" +
            "<p>Если бы спрашивали «сколькими способами выбрать три разные цифры» — это $C(4,3) = 4$: уже без учёта порядка.</p>",
          mix:
            "<p>Сколько трёхзначных чисел из цифр $\\{1,2,3,4\\}$ без повторений можно составить?</p>" +
            "<p>Порядок цифр важен (123 ≠ 321) → permutations: $P(4,3) = 4 \\times 3 \\times 2 = 24$.</p>" +
            "<p>Если бы спрашивали «сколькими способами выбрать три разные цифры» — это $C(4,3) = 4$: уже без учёта порядка.</p>",
          en:
            "<p>How many three-digit numbers can be formed from the digits $\\{1,2,3,4\\}$ without repeats?</p>" +
            "<p>Digit order matters ($123 \\ne 321$) → permutations: $P(4,3) = 4 \\times 3 \\times 2 = 24$.</p>" +
            "<p>Had it asked 'in how many ways to choose three different digits', that would be $C(4,3) = 4$: order no longer counted.</p>"
        }
      }
    ]
  });
})();
