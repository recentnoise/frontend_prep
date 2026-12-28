/* ============================================================
   data/week2.js — Неделя 2 (v2): Скелет аргумента, допущения,
   оценка доказательств, прогрессии, логарифмы и степени.
   Полная поддержка 3 режимов языка: ru | mix | en.
   Источники: Cambridge Thinking Skills (9694), Stella Cottrell,
   Alec Fisher, Manhattan Prep GMAT CR, A-Level Maths Notes,
   Cardiff Mock Papers.
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= LESSONS (WEEK 2 — 5 подробных конспектов на 3 языках) =================
  D.lessons.push(
    {
      id: "w2-ct-1",
      subject: "CT",
      topic: "Argument Structure",
      title: {
        ru: "Неделя 2: Скелет аргумента — Посылка, Вывод, Промежуточный вывод",
        mix: "Неделя 2: Скелет аргумента (Premise → Intermediate → Conclusion)",
        en: "Week 2: Argument Structure — Premise, Intermediate & Main Conclusion"
      },
      readTime: "10 мин",
      summary: {
        ru: "Как разбирать любой текст на 4 строительных блока по методикам Cambridge Thinking Skills, Alec Fisher и Manhattan CR — и находить главный вывод за 15 секунд.",
        mix: "Разбор текста на 4 блока (Premise, Conclusion, Background, Counterpoint) и проверка через Therefore Test.",
        en: "How to deconstruct any argument into 4 building blocks and isolate the Main Conclusion in 15 seconds using the Therefore Test."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Четыре строительных блока любого текста",
            mix: "1. Четыре блока аргумента (Building Blocks)",
            en: "1. The Four Building Blocks of an Argument"
          },
          content: {
            ru:
              "<p>По методике <strong>Manhattan Critical Reasoning</strong> и <strong>Cambridge Thinking Skills</strong> почти любой абзац на экзамене состоит из 4 ролей. Важно не просто понять смысл, а определить <em>функцию</em> каждого предложения:</p>" +
              "<ul>" +
              "<li><strong>Посылка (Premise / Reason):</strong> факт, цифра или наблюдение, которым автор доказывает свою мысль. Маркеры: <em>потому что, так как, поскольку, согласно исследованию</em>.</li>" +
              "<li><strong>Главный вывод (Main Conclusion):</strong> главная точка зрения, рекомендация или прогноз автора — то, ради чего написан весь текст. Маркеры: <em>поэтому, следовательно, таким образом, значит, следует</em>.</li>" +
              "<li><strong>Фон (Background):</strong> вводный контекст или общеизвестный факт, чтобы читатель понял ситуацию.</li>" +
              "<li><strong>Контраргумент (Counterpoint):</strong> мысль, которая идёт <em>против</em> вывода автора! Маркеры: <em>однако, тем не менее, хотя, несмотря на</em>.</li>" +
              "</ul>" +
              "<p><strong>Важно:</strong> Главный вывод <em>не обязан</em> стоять в конце! В половине заданий экзамена он спрятан в <strong>первом предложении</strong>, а дальше идут доказательства со словом «потому что».</p>",
            mix:
              "<p>По методике <strong>Manhattan CR</strong> и <strong>Cambridge Thinking Skills</strong> каждый текст состоит из 4 ролей:</p>" +
              "<ul>" +
              "<li><strong>Premise (Посылка):</strong> факт, статистика или наблюдение, поддерживающее вывод. Маркеры: <code>because</code>, <code>since</code>, <code>given that</code>, <code>due to</code>.</li>" +
              "<li><strong>Main Conclusion (Главный вывод):</strong> главная позиция или рекомендация автора. Маркеры: <code>therefore</code>, <code>so</code>, <code>thus</code>, <code>consequently</code>, <code>should</code>.</li>" +
              "<li><strong>Background (Фон):</strong> нейтральный контекст в начале.</li>" +
              "<li><strong>Counterpoint (Контраргумент):</strong> факт <em>против</em> вывода. Маркеры: <code>however</code>, <code>yet</code>, <code>although</code>, <code>despite</code>.</li>" +
              "</ul>" +
              "<p><strong>Важно:</strong> Main Conclusion часто стоит в <strong>первом предложении</strong> (<em>«Нам следует запретить X, потому что...»</em>).</p>",
            en:
              "<p>Following <strong>Manhattan CR</strong> and <strong>Cambridge Thinking Skills</strong>, almost every test passage is built from four functional roles:</p>" +
              "<ul>" +
              "<li><strong>Premise (Reason):</strong> evidence, data, or a claim used to support a conclusion. Signalled by <code>because</code>, <code>since</code>, <code>given that</code>, <code>as a result of</code>.</li>" +
              "<li><strong>Main Conclusion:</strong> the author's primary claim, recommendation, or prediction. Signalled by <code>therefore</code>, <code>so</code>, <code>thus</code>, <code>consequently</code>, <code>must</code>, <code>should</code>.</li>" +
              "<li><strong>Background:</strong> neutral context setting the scene.</li>" +
              "<li><strong>Counterpoint (Counterpremise):</strong> evidence that goes <em>against</em> the author's conclusion, signalled by <code>however</code>, <code>yet</code>, <code>although</code>.</li>" +
              "</ul>" +
              "<p><strong>Key rule:</strong> The Main Conclusion does <em>not</em> have to be the last sentence — it frequently appears in the very first sentence.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Промежуточный вывод и «Тест ПОЭТОМУ» (Therefore Test)",
            mix: "2. Intermediate Conclusion и Therefore Test",
            en: "2. Intermediate Conclusions & The Therefore Test"
          },
          content: {
            ru:
              "<p>Самая частая ловушка в вопросах «What is the main conclusion?» — в тексте есть <strong>два вывода</strong>: один промежуточный (<em>Intermediate Conclusion</em>), а второй — главный. Промежуточный вывод сначала доказывается фактами, а затем сам становится ступенькой к главному выводу.</p>" +
              "<p><strong>Пример из учебника Manhattan CR (Сокращение уроков физкультуры):</strong></p>" +
              "<p><em>«Сокращение часов физкультуры мешает ученикам сдавать норматив (A). В этом году у старшеклассников было меньше занятий, что привело к снижению их физической формы (B) — а это, в свою очередь, вызвало больше провалов на экзамене».</em></p>" +
              "<p>Что здесь главный вывод — A или B? Подставляем оба в <strong>«Тест ПОЭТОМУ»</strong>:</p>" +
              "<ul>" +
              "<li>Вариант 1: <em>«Сокращение физкультуры ведёт к провалам (A), ПОЭТОМУ у детей снизилась форма (B)»</em> — нелогично!</li>" +
              "<li>Вариант 2: <em>«У детей снизилась форма (B), ПОЭТОМУ сокращение физкультуры ведёт к провалам (A)»</em> — <strong>логично!</strong> Значит, B — промежуточный вывод, а <strong>A (в самом первом предложении!) — главный вывод</strong>.</li>" +
              "</ul>" +
              "<p><strong>Схема-контраст: главный vs промежуточный вывод.</strong></p>" +
              "<table><thead><tr><th>Признак</th><th>Главный вывод (Main Conclusion)</th><th>Промежуточный вывод (Intermediate)</th></tr></thead><tbody>" +
              "<tr><td>Роль</td><td>Финальное требование автора — ради него написан весь текст</td><td>Ступенька: сам доказывается посылками И сам поддерживает главный вывод</td></tr>" +
              "<tr><td>Где стоит</td><td>В НАЧАЛЕ или в КОНЦЕ текста</td><td>В середине или непосредственно ПЕРЕД главным выводом</td></tr>" +
              "<tr><td>Проверка</td><td>«Всё остальное ПОЭТОМУ, что [главный вывод]» — сходится</td><td>«Посылки → ПОЭТОМУ [промежуточный] → ПОЭТОМУ [главный]» — работают обе стрелки</td></tr>" +
              "<tr><td>Пример</td><td>«Вузам следует шире использовать тестовые задания»</td><td>«Тесты дают более быструю и справедливую проверку, чем эссе»</td></tr>" +
              "</tbody></table>" +
              "<p><strong>Особый случай — промежуточный вывод в КОНЦЕ абзаца.</strong> «Фонари снижают расход электроэнергии на 50% и затраты на замену ламп. <em>Следовательно, светодиодное освещение окупит себя за три года.</em> Поэтому совет должен одобрить замену.» Фраза после «Следовательно» стоит в хвосте абзаца, непосредственно перед главным выводом, и звучит как итог — но она мост к главному выводу: сначала её доказывают посылки, потом она доказывает главный вывод. Сам маркер «следовательно» не делает фразу главной — решает функция!</p>",
            mix:
              "<p>Если в тексте два вывода (<em>Intermediate Conclusion</em> и <em>Main Conclusion</em>), примени <strong>Therefore Test</strong>:</p>" +
              "<p><strong>Пример (из Manhattan CR):</strong> <em>«Cutbacks in gym are causing more kids to fail the fitness exam (A). Seniors had fewer gym classes, leading to reduced fitness (B), which caused more failures».</em></p>" +
              "<ul>" +
              "<li><em>«A, THEREFORE B»</em> — не имеет смысла.</li>" +
              "<li><em>«B (reduced fitness), THEREFORE A (more exam failures)»</em> — <strong>правильная цепочка!</strong> Значит, B — Intermediate Conclusion, а <strong>A — Main Conclusion</strong>.</li>" +
              "</ul>" +
              "<p><strong>Схема-контраст:</strong></p>" +
              "<table><thead><tr><th>Признак</th><th>Main Conclusion</th><th>Intermediate Conclusion</th></tr></thead><tbody>" +
              "<tr><td>Роль</td><td>Финальное требование автора</td><td>Ступенька: доказывается посылками и поддерживает главный вывод</td></tr>" +
              "<tr><td>Где стоит</td><td>В начале или в конце</td><td>В середине или прямо перед главным</td></tr>" +
              "<tr><td>Проверка</td><td>«Всё остальное ПОЭТОМУ, что [главный]»</td><td>«Premises → ПОЭТОМУ [intermediate] → ПОЭТОМУ [main]» — обе стрелки работают</td></tr>" +
              "</tbody></table>" +
              "<p><strong>Intermediate в хвосте абзаца:</strong> «Следовательно, освещение окупится за три года. Поэтому совет должен одобрить замену» — фраза после 'следовательно', стоящая ПЕРЕД главным выводом, всё равно Intermediate: она мост к нему, а не итог. Маркер не решает — решает функция.</p>",
            en:
              "<p>When a passage contains two claims that both look like conclusions, one is an <strong>Intermediate Conclusion</strong> (supported by premises, and in turn supporting the final claim). Separate them with the <strong>Therefore Test</strong>:</p>" +
              "<p><strong>Example (Manhattan CR):</strong> <em>\"Cutbacks in gym are causing more kids to fail the fitness exam (A). This year's seniors had fewer gym classes, leading to reduced fitness levels (B), which caused more kids to fail.\"</em></p>" +
              "<ul>" +
              "<li>Test 1: <em>\"More kids fail (A), THEREFORE they have reduced fitness (B).\"</em> — Backwards!</li>" +
              "<li>Test 2: <em>\"Kids have reduced fitness (B), THEREFORE cutbacks cause more exam failures (A).\"</em> — <strong>Logical!</strong> Thus (B) is the Intermediate Conclusion and <strong>(A) is the Main Conclusion</strong>.</li>" +
              "</ul>" +
              "<p><strong>Contrast scheme:</strong></p>" +
              "<table><thead><tr><th>Feature</th><th>Main Conclusion</th><th>Intermediate Conclusion</th></tr></thead><tbody>" +
              "<tr><td>Role</td><td>The author's final claim — everything else exists to support it</td><td>A stepping stone: itself proved by premises, and itself supporting the main conclusion</td></tr>" +
              "<tr><td>Position</td><td>At the BEGINNING or the END of the passage</td><td>In the middle, or right BEFORE the main conclusion</td></tr>" +
              "<tr><td>Test</td><td>'Everything else follows BECAUSE of [main]' — holds</td><td>'Premises → BECAUSE [intermediate] → BECAUSE [main]' — both arrows work</td></tr>" +
              "<tr><td>Example</td><td>'Universities should use more test-based assessment'</td><td>'Tests give faster, fairer checking than essays'</td></tr>" +
              "</tbody></table>" +
              "<p><strong>Special case — an intermediate conclusion at the END of the paragraph.</strong> 'LED lighting cuts power use by 50% and lamp-replacement costs. Therefore, it pays for itself within three years. So the council should approve the replacement.' The 'Therefore' sentence sits at the tail of the argument, right before the main conclusion, and sounds like a summary — yet it is the bridge to the main conclusion: premises prove it first, and it proves the main claim. The marker word does not make it main; the function does.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Три ловушки квантификаторов и формулировок",
            mix: "3. Ловушки квантификаторов (All / Most / Some / Unless)",
            en: "3. Three Classic Traps: Quantifiers & Scope Shifts"
          },
          content: {
            ru:
              "<p>При разборе структуры и выводов (<em>Inference</em>) проверяй точность каждого слова:</p>" +
              "<ul>" +
              "<li><strong>«Многие / некоторые» ≠ «Все / большинство»:</strong> если в тексте сказано <em>«Многие выпускники»</em> (many) или <em>«Некоторые»</em> (some), вариант ответа со словом <em>«Большинство»</em> (most — это строго >50%) или <em>«Все»</em> (all) — <strong>ловушка!</strong></li>" +
              "<li><strong>Ловушка «Только A являются B»:</strong> фраза <em>«Только студенты с проходным баллом (B) попадают в финал (A)»</em> означает $A \\to B$ (если ты в финале, у тебя точно есть проходной балл), но <strong>НЕ означает</strong>, что все с проходным баллом попадут в финал!</li>" +
              "<li><strong>Спор двух людей (Example — Sania & Carlos, Manhattan CR):</strong> если второй собеседник говорит <em>«Да, твоя статистика верна, но есть ещё один фактор...»</em>, он <strong>не оспаривает факты</strong> первого, а бьёт по его <strong>допущению</strong> (что первый фактор — единственный или главный).</li>" +
              "</ul>",
            mix:
              "<ul>" +
              "<li><strong><code>Some / Many</code> ≠ <code>Most (>50%)</code> ≠ <code>All</code>:</strong> никогда не усиливай квантификатор в выводе.</li>" +
              "<li><strong><code>Only A are B</code>:</strong> означает $B \\to A$, а НЕ $A \\to B$! (Пример из пробника: <em>«Only top scorers get the scholarship»</em> $\\neq$ <em>«All top scorers get it»</em>).</li>" +
              "<li><strong><code>A unless B or C</code>:</strong> если A не произошло, значит сработало хотя бы одно из B или C. Если A произошло, B и C знать не обязательно.</li>" +
              "</ul>",
            en:
              "<ul>" +
              "<li><strong>Quantifier escalation:</strong> <code>some</code> or <code>many</code> never implies <code>most</code> (>50%) or <code>all</code>.</li>" +
              "<li><strong>\"Only A are B\":</strong> translates to \"If B, then A\" ($B \\to A$), NOT \"All A are B\".</li>" +
              "<li><strong>Two-speaker disputes:</strong> when a second speaker accepts the first speaker's data but introduces a missing factor, they challenge an <em>assumption</em>, not the factual accuracy of the premise.</li>" +
              "</ul>"
          }
        },
        {
          type: "theory",
          title: {
            ru: "4. Составные условия: два необходимых («и») и отрицание «либо…либо» (де Морган)",
            mix: "4. Составные условия: «и» двух необходимых и де Морган для «либо…либо»",
            en: "4. Compound Conditions: Two Necessaries Joined by 'and' and De Morgan for 'Either…or'"
          },
          content: {
            ru:
              "<p><strong>Часть 1. Два необходимых условия через «и».</strong> «Выпуститься с Honours можно, <em>только если</em> студент держит GPA выше 3.7 <em>и</em> пишет выпускную дипломную работу (senior thesis)» = Honours → (GPA > 3.7 ∧ Thesis). Оба условия — <strong>необходимые</strong> (necessary conditions): без каждого из них Honours не получить. Зара получила диплом с Honours ⇒ она выполнила <strong>оба</strong> — в частности, написала дипломную работу. Ловушка: «only if» ≠ «if» — из правила НЕ следует, что каждый студент с GPA 3.7 получает Honours.</p>" +
              "<p><strong>Часть 2. Отрицание «либо…либо» — закон де Моргана.</strong> «Музей закроется, если <em>ни</em> город не выделит экстренный грант ($G$), <em>ни</em> частный спонсор не покроет долги ($S$)» — то есть закроется, когда ¬$G$ ∧ ¬$S$ (оба условия провала). Отрицание по де Моргану: ¬(¬$G$ ∧ ¬$S$) ⇔ $G$ ∨ $S$. Музей НЕ закрылся ⇒ сработало <strong>хотя бы одно</strong> из двух: либо грант города, либо помощь спонсора (или оба сразу). Общий закон: ¬($A$ ∨ $B$) = ¬$A$ ∧ ¬$B$; «ни того ни другого» отрицается как «хотя бы одно».</p>" +
              "<p><strong>Полный ход (задача про музей):</strong> закрытие гарантируют ¬$G$ ∧ ¬$S$; дано «музей не закрылся» ⇒ ¬(¬$G$ ∧ ¬$S$) ⇒ $G$ ∨ $S$ — верный ответ: «сработало хотя бы одно из двух». Вариант «и город выделил грант, и спонсор покрыл долги» слишком силён: для вывода достаточно одного условия.</p>",
            mix:
              "<p><strong>Часть 1. Два necessary conditions через «и».</strong> «Honours только если GPA > 3.7 AND senior thesis» = Honours → (GPA > 3.7 ∧ Thesis). Зара получила Honours ⇒ выполнила ОБА условия. Ловушка: 'only if' ≠ 'if' — обратное не следует.</p>" +
              "<p><strong>Часть 2. Де Морган для «ни…ни».</strong> «Музей закроется, если ни грант ($G$), ни спонсор ($S$)» = закроется при ¬$G$ ∧ ¬$S$. Музей не закрылся ⇒ ¬(¬$G$ ∧ ¬$S$) ⇔ $G$ ∨ $S$ — сработало хотя бы одно. LAW: ¬($A$ ∨ $B$) = ¬$A$ ∧ ¬$B$; «ни того ни другого» → «хотя бы одно».</p>" +
              "<p>Вариант «и то, и другое» слишком силён — для вывода достаточно одного условия.</p>",
            en:
              "<p><strong>Part 1. Two necessary conditions joined by 'and'.</strong> 'You graduate with Honours only if you keep a GPA above 3.7 AND write a senior thesis' means Honours → (GPA > 3.7 ∧ Thesis). Both are necessary conditions: without either, no Honours. Zara got the Honours diploma ⇒ she satisfied BOTH — in particular, she wrote the thesis. Trap: 'only if' is not 'if' — it does NOT follow that every 3.7-GPA student gets Honours.</p>" +
              "<p><strong>Part 2. Negating 'either…or' — De Morgan's law.</strong> 'The museum will close if NEITHER the city grants emergency money ($G$) NOR a private sponsor covers the debts ($S$)' means it closes when ¬G ∧ ¬S (both fail). Negating: ¬(¬G ∧ ¬S) ⇔ G ∨ S. The museum did NOT close ⇒ at least ONE of the two happened. General law: ¬(A ∨ B) = ¬A ∧ ¬B; 'neither…nor' negates to 'at least one'.</p>" +
              "<p><strong>Full move (the museum item):</strong> closing is guaranteed by (¬G ∧ ¬S); given 'the museum did not close' ⇒ ¬(¬G ∧ ¬S) ⇒ G ∨ S — the right answer is 'at least one of the two worked'. The option 'both the grant AND the sponsorship' is too strong: one condition alone suffices.</p>"
          }
        }
      ]
    },
    {
      id: "w2-ct-2",
      subject: "CT",
      topic: "Assumptions",
      title: {
        ru: "Неделя 2: Скрытые допущения (Assumptions) и Тест отрицания",
        mix: "Неделя 2: Скрытые допущения (Necessary Assumptions) и Negation Test",
        en: "Week 2: Hidden Assumptions & The Negation Test"
      },
      readTime: "10 мин",
      summary: {
        ru: "Как находить невысказанный мостик между фактом и выводом (примеры из Cambridge Thinking Skills и Manhattan CR) и проверять ответ за 10 секунд через отрицание.",
        mix: "Поиск логического разрыва (Gap) между Premise и Conclusion + пошаговый Negation Test.",
        en: "How to spot the unstated bridge between premise and conclusion and verify it in 10 seconds with the Negation Test."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Что такое допущение (Assumption)?",
            mix: "1. Что такое Necessary Assumption (пример из учебников)",
            en: "1. What Is a Necessary Assumption?"
          },
          content: {
            ru:
              "<p><strong>Допущение (Assumption)</strong> — это утверждение, которое автор <em>не написал вслух</em>, но в которое обязан верить, чтобы его вывод вообще держался. Между посылкой и выводом всегда есть логический разрыв (<strong>Gap</strong>) — допущение является мостиком через этот разрыв.</p>" +
              "<p><strong>Пример 1 (из учебника Cambridge Thinking Skills):</strong><br>" +
              "<em>«У двух найденных купюр одинаковый серийный номер. Следовательно, хотя бы одна из них фальшивая».</em><br>" +
              "Что здесь не сказано? Автор молча предполагает: <strong>«Настоящие купюры всегда имеют уникальные (разные) номера»</strong>. Если бы настоящие купюры могли иметь дубликаты, вывод бы рухнул!</p>" +
              "<p><strong>Пример 2 (из Manhattan CR):</strong><br>" +
              "<em>«Эми получила пятёрку за тест. Значит, она долго готовилась».</em><br>" +
              "Скрытое допущение: <strong>«Долгая подготовка — единственный способ получить пятёрку»</strong> (нельзя получить 5 случайно или за счёт старых знаний).</p>",
            mix:
              "<p><strong>Necessary Assumption</strong> — невысказанный мостик между <em>Premise</em> и <em>Conclusion</em>.</p>" +
              "<p><strong>Пример 1 (Cambridge Thinking Skills):</strong> <em>«Two banknotes have the same serial number. Therefore, at least one is counterfeit.»</em> — Скрытый мостик: <strong>genuine banknotes have unique serial numbers</strong>.</p>" +
              "<p><strong>Пример 2 (Manhattan CR):</strong> <em>«Amy got an A on the test. Therefore, Amy must have studied for a long time.»</em> — Мостик: <strong>studying for a long time is the only way to get an A</strong>.</p>",
            en:
              "<p>A <strong>Necessary Assumption</strong> is an unstated claim that the author <em>must</em> believe for the conclusion to follow from the premises — it bridges the logical <strong>gap</strong>.</p>" +
              "<p><strong>Example 1 (Cambridge Thinking Skills):</strong> <em>\"Two banknotes share the same serial number. Therefore, at least one is fake.\"</em> — Unstated bridge: <strong>Genuine banknotes always have unique serial numbers.</strong></p>" +
              "<p><strong>Example 2 (Manhattan CR):</strong> <em>\"Amy got an A on the test. Therefore, Amy must have studied for a long time.\"</em> — Unstated bridge: <strong>Studying for a long time is the only way to get an A.</strong></p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Главное оружие: Тест отрицания (Negation Test)",
            mix: "2. Главное оружие: Negation Test (Тест отрицания)",
            en: "2. Your Best Weapon: The Negation Test"
          },
          content: {
            ru:
              "<p>Если сомневаешься между двумя вариантами — используй <strong>Тест отрицания</strong>:</p>" +
              "<ol>" +
              "<li>Возьми вариант ответа и скажи ему <strong>«НЕТ / это неправда»</strong> (поставь перед ним <em>«не обязательно так»</em> или замени «все» на «не все / хотя бы один нет»).</li>" +
              "<li>Подставь это отрицание в текст.</li>" +
              "<li><strong>Если вывод автора сразу рассыпался — перед тобой правильный ответ!</strong> Если вывод всё ещё может быть верным — вариант лишний.</li>" +
              "</ol>" +
              "<p><strong>Разбор на примере (Фуд-трак у вокзала):</strong> <em>«Мэрия разрешила поставить фуд-трак у вокзала. Мимо проходят 10 000 человек в день, значит выручка трака будет огромной».</em></p>" +
              "<ul>" +
              "<li>Кандидат А: <em>«Пассажиры на вокзале любят вкусную еду»</em> → Отрицание: <em>«Не любят»</em> (а вдруг у трака покупают кофе и воду?). Слабовато.</li>" +
              "<li>Кандидат B: <em>«Хотя бы часть пассажиров захочет покупать еду именно у этого трака»</em> → Отрицание: <em>«Ни один пассажир не захочет покупать там еду»</em> → <strong>Выручка = 0! Вывод полностью разрушен!</strong> Значит, B — верное допущение.</li>" +
              "</ul>",
            mix:
              "<p>Чтобы проверить <em>Necessary Assumption</em>, прогони <strong>Negation Test</strong>:</p>" +
              "<ol>" +
              "<li>Отрицай вариант: <code>all</code> $\\to$ <code>not all</code>; <code>some</code> $\\to$ <code>none</code>; <code>is</code> $\\to$ <code>is not</code>.</li>" +
              "<li>Если после отрицания <strong>Conclusion рушится</strong> — это правильный ответ!</li>" +
              "</ol>" +
              "<p><strong>Пример (Фуд-трак):</strong> <em>«Thousands walk past the station $\\to$ food truck revenue will surge».</em> Отрицаем: <em>«No commuters will want to buy from this truck»</em> $\\to$ выручка падает в ноль, вывод мёртв. ✓</p>",
            en:
              "<p>To verify a Necessary Assumption between two finalists, run the <strong>Negation Test</strong>:</p>" +
              "<ol>" +
              "<li>Logically negate the choice: <code>all</code> $\\to$ <code>not all</code>; <code>some</code> $\\to$ <code>none</code>; <code>must</code> $\\to$ <code>need not</code>.</li>" +
              "<li>Plug the negated statement into the argument.</li>" +
              "<li>If the negated statement <strong>destroys the conclusion</strong>, that choice is the necessary assumption. If the conclusion survives, eliminate it.</li>" +
              "</ol>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Четыре ловушки в неверных вариантах",
            mix: "3. Четыре ловушки: Restatement, Out of Scope, Reverse Logic",
            en: "3. Four Classic Assumption Traps"
          },
          content: {
            ru:
              "<ul>" +
              "<li><strong>Пересказ (Restatement):</strong> вариант просто повторяет другими словами то, что уже написано в тексте. Он верный, но не закрывает логический разрыв.</li>" +
              "<li><strong>Выход за рамки (Out of Scope):</strong> вариант говорит о том, чего нет в выводе (например, про стоимость аренды, когда автор спорит только про количество клиентов).</li>" +
              "<li><strong>Обратная логика (Reverse Logic):</strong> вариант на самом деле <em>ослабляет</em> вывод автора вместо того, чтобы поддерживать его.</li>" +
              "<li><strong>Слишком сильное слово (Extreme wording):</strong> автор говорит про «улучшение», а вариант требует «полного искоренения всех проблем» (<em>all, only, completely</em>) — при отрицании «не всех» вывод спокойно выживает.</li>" +
              "</ul>",
            mix:
              "<ul>" +
              "<li><strong>Restatement:</strong> перефразирует посылку или вывод, не закрывая разрыв.</li>" +
              "<li><strong>Out of Scope:</strong> уводит в постороннюю тему (цены, другие города), которой нет в ядре.</li>" +
              "<li><strong>Reverse Logic:</strong> вредит выводу вместо поддержки.</li>" +
              "<li><strong>Extreme Trap:</strong> слова <code>always</code>, <code>never</code>, <code>completely</code>, <code>the best</code> — при мягком отрицании (<code>not always</code>) аргумент выживает!</li>" +
              "</ul>",
            en:
              "<ul>" +
              "<li><strong>Restatement:</strong> merely repeats a stated premise or conclusion without bridging the gap.</li>" +
              "<li><strong>Out of Scope:</strong> introduces an irrelevant factor outside the core's scope.</li>" +
              "<li><strong>Reverse Logic:</strong> actually weakens the conclusion instead of supporting it.</li>" +
              "<li><strong>Extreme Wording:</strong> uses <code>always</code>, <code>never</code>, or <code>completely</code> when the conclusion only needs a moderate claim — its negation leaves the argument intact.</li>" +
              "</ul>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "4. Недостающий знаменатель: доля от целого",
            mix: "4. Недостающий знаменатель: доля от целого (Share of the Whole)",
            en: "4. The Missing Denominator: Share of the Whole"
          },
          content: {
            ru:
              "<p><strong>Правило.</strong> Когда вывод говорит «упадёт вдвое», «срезает уровень», «снизит число», а посылка называет лишь один фактор — скрытое допущение почти всегда о <strong>доле</strong>: названный фактор должен составлять существенную часть целого (<em>the missing denominator</em>, недостающий знаменатель). Без «доли от целого» вывод не держится.</p>" +
              "<ul>" +
              "<li><strong>Краситель К:</strong> завод перешёл на безопасный краситель → «уровень токсинов в реке скоро упадёт вдвое». Критическое допущение: остатки красителя К давали <strong>существенную долю</strong> загрязнения реки, а не крошечный процент.</li>" +
              "<li><strong>MTC в клеях:</strong> запретить все товары с MTC → «срезать национальный уровень астмы вдвое». Допущение: на долю MTC приходится <strong>не меньше половины</strong> всех случаев астмы; если, скажем, 10% — запрет не спасёт.</li>" +
              "<li><strong>Гены BRCA:</strong> тест на два гена всем женщинам → «ежегодное число скринингов маммографией снизится». Допущение: <strong>хотя бы часть</strong> женщин с отрицательным результатом по обоим генам станет проходить скрининг реже (отрицание «ни одна не изменит поведения» → вывод мёртв).</li>" +
              "</ul>" +
              "<p><strong>Negation Test для этого типа:</strong> отрицай долю — «эта доля ничтожна» / «никто не изменит поведения» — и смотри, рушится ли вывод. Рушится → допущение найдено.</p>",
            mix:
              "<p><strong>Правило «доля от целого».</strong> Вывод «упадёт вдвое / срезает уровень» держится на допущении о <strong>доле</strong>: названный фактор должен составлять significant part of the whole (missing denominator).</p>" +
              "<ul><li>Краситель К → «токсины упадут вдвое»: нужен <strong>significant share</strong> загрязнения реки, а не крошечный процент.</li><li>MTC → «астма режется вдвое»: на MTC должно приходиться <strong>не меньше половины</strong> всех случаев астмы.</li><li>BRCA → «маммографий станет меньше»: <strong>хотя бы часть</strong> женщин с отрицательным тестом изменит поведение.</li></ul>" +
              "<p>Negation Test: отрицай долю — и проверяй, рушится ли вывод.</p>",
            en:
              "<p><strong>The rule.</strong> When the conclusion says 'will fall by half' or 'will cut the level' while the premise names only one factor, the hidden assumption is about the <strong>share</strong>: the named factor must account for a significant part of the whole (the missing denominator).</p>" +
              "<ul><li><strong>Dye K:</strong> switching to a safe dye halves river toxins only if the old dye accounted for a significant share of the pollution, not a tiny percent.</li><li><strong>MTC in glues:</strong> banning it cuts national asthma in half only if MTC causes at least half of the cases; at 10% the ban will not deliver.</li><li><strong>BRCA genes:</strong> testing every woman reduces mammogram counts only if at least some women with a negative result change their screening behaviour.</li></ul>" +
              "<p><strong>Negation Test for this type:</strong> negate the share ('it is negligible' / 'nobody changes behaviour') — if the conclusion collapses, the assumption is found.</p>"
          }
        },
        {
          type: "theory",
          title: {
            ru: "5. Выручка ≠ прибыль (Profit = Revenue − Cost)",
            mix: "5. Выручка ≠ прибыль (Revenue vs Profit)",
            en: "5. Revenue Is Not Profit"
          },
          content: {
            ru:
              "<p><strong>Формула (Manhattan CR):</strong> <em>Прибыль (Profit) = Выручка (Revenue) − Издержки (Cost)</em>. Опрос о желаниях обещает только спрос — то есть возможную выручку; прибыль будет, только если выручка перекроет расходы.</p>" +
              "<p><strong>Пример:</strong> «70% опрошенных жителей хотят ночную доставку → ночная смена сразу принесёт прибыль». Необходимое (и наиболее уязвимое) допущение: выручка от <em>реальных</em> ночных заказов покроет затраты на ночные зарплаты и логистику. Желание ≠ заказ ≠ прибыль.</p>" +
              "<p><strong>Где встречается:</strong> в вопросах Assumptions, Evaluate и Weaken — вариант про покрытие затрат почти всегда и есть «самое уязвимое допущение».</p>",
            mix:
              "<p><strong>Profit = Revenue − Cost.</strong> Опрос о желаниях обещает лишь спрос (possible revenue); прибыль есть, только если выручка покроет издержки.</p>" +
              "<p><strong>Пример:</strong> «70% хотят ночную доставку → смена принесёт прибыль» — necessary assumption: выручка от реальных заказов покроет ночные зарплаты и логистику. Desire ≠ orders ≠ profit.</p>",
            en:
              "<p><strong>The formula:</strong> Profit = Revenue − Cost. A poll about wants promises demand only — a possible revenue; profit exists only if revenue covers the costs.</p>" +
              "<p><strong>Example:</strong> '70% of shoppers want night delivery, so the night shift will pay off at once' — the necessary (and most vulnerable) assumption is that revenue from real night orders covers night wages and logistics. A desire is not an order and not a profit.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "6. Если вопрос просит ОСЛАБИТЬ (Weaken)",
            mix: "6. Если вопрос просит ОСЛАБИТЬ (Weaken-шаблон)",
            en: "6. When the Question Asks You to Weaken"
          },
          content: {
            ru:
              "<p><strong>Шаблон weaken.</strong> Вопрос «какой факт сильнее всего ОСЛАБИТ прогноз/вывод?» — это не поиск допущения в лоб, а два шага:</p>" +
              "<ol>" +
              "<li>Найди допущение, на котором держится прогноз (обычно: «источники X будут единственными» или «доля останется прежней»).</li>" +
              "<li>Выбери факт, который <strong>ломает это допущение</strong> или открывает альтернативный канал.</li>" +
              "</ol>" +
              "<p><strong>Пример (театр Smithtown):</strong> все нынешние зрители живут в городе, население не растёт → расширение (мест и расходов ×2) принесёт убыток. Скрытое допущение: зрители будут приходить только из Смиттауна. <strong>Ослабляет — C:</strong> большая сцена привлечёт гастролирующие спектакли из соседних городов → доходы могут вырасти сильнее расходов. A (новый кинотеатр рядом) — только усиливает убыточность; B и D — не решают проблему числа зрителей.</p>",
            mix:
              "<p><strong>Шаблон weaken:</strong> (1) найди assumption, на котором держится прогноз; (2) выбери факт, который его ломает или открывает альтернативу.</p>" +
              "<p><strong>Пример (театр Smithtown):</strong> прогноз «убыток» держится на допущении «зрители только из города». C — гастроли из соседних городов — ломает его (destroys the forecast). A только усиливает вывод; B, D — не про число зрителей.</p>",
            en:
              "<p><strong>The weaken template:</strong> (1) find the assumption the forecast rests on; (2) pick the fact that breaks it or opens an alternative channel.</p>" +
              "<p><strong>Example (Smithtown theatre):</strong> 'all current audiences live in town and the population is not growing, so doubling the venue and costs means a loss' rests on the assumption that audiences come only from town. Option C — the bigger stage attracts touring shows from neighbouring cities — breaks it, so revenues may outgrow costs. A (a new cinema nearby) only strengthens the loss; B and D say nothing about the number of spectators.</p>"
          }
        }
      ]
    },
    {
      id: "w2-ct-3",
      subject: "CT",
      topic: "Evaluating Evidence",
      title: {
        ru: "Неделя 2: Оценка доказательств — Strengthen, Weaken и Fair Test",
        mix: "Неделя 2: Evaluating Evidence — Strengthen / Weaken / Evaluate",
        en: "Week 2: Evaluating Evidence — Strengthen, Weaken & Fair Tests"
      },
      readTime: "10 мин",
      summary: {
        ru: "Как отличать честный эксперимент от манипуляции (Stella Cottrell и Manhattan CR) и отвечать на вопросы «Что сильнее всего ослабит/усилит аргумент?».",
        mix: "Принцип одной переменной (Fair Test), Two-Paths Test для Evaluate и ловушка «прошлого результата».",
        en: "How to spot flawed experiments, use the Two-Paths Test for Evaluate questions, and beat Strengthen/Weaken items."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Как работают вопросы Strengthen, Weaken и Evaluate",
            mix: "1. Механика Strengthen, Weaken и Evaluate (Manhattan CR)",
            en: "1. How Strengthen, Weaken, and Evaluate Work"
          },
          content: {
            ru:
              "<p>Все три типа вопросов бьют в одну и ту же точку — <strong>в скрытое допущение аргумента</strong>, но требуют <em>новой информации</em>, которой не было в тексте:</p>" +
              "<ul>" +
              "<li><strong>Усилить (Strengthen):</strong> новый факт подтверждает, что допущение автора верно (например, исключает альтернативную причину).</li>" +
              "<li><strong>Ослабить (Weaken):</strong> новый факт ломает допущение автора — показывает <em>другую причину</em> или доказывает, что эксперимент был нечестным.</li>" +
              "<li><strong>Оценить (Evaluate — «Что полезнее всего узнать?»):</strong> используй <strong>«Тест двух путей» (Two-Paths Test)</strong>! Задай выбранный вопрос с ответами «ДА» и «НЕТ»: если при «ДА» вывод усиливается, а при «НЕТ» — рушится, ты нашла правильный ответ!</li>" +
              "</ul>",
            mix:
              "<ul>" +
              "<li><strong>Strengthen:</strong> новая информация подтверждает допущение или убирает альтернативу.</li>" +
              "<li><strong>Weaken:</strong> новая информация бьёт по допущению, вводит альтернативную причину или показывает ошибку сравнения.</li>" +
              "<li><strong>Evaluate (Two-Paths Test):</strong> правильный вопрос при ответе <em>«Да»</em> усиливает вывод, а при ответе <em>«Нет»</em> — разрушает его.</li>" +
              "</ul>",
            en:
              "<p>All three question types target the argument's core assumption by introducing <em>new information</em>:</p>" +
              "<ul>" +
              "<li><strong>Strengthen:</strong> new evidence supports an unstated assumption or rules out an alternative explanation.</li>" +
              "<li><strong>Weaken:</strong> new evidence undermines an assumption, reveals a confound, or breaks a comparison.</li>" +
              "<li><strong>Evaluate (Two-Paths Test):</strong> the right question yields opposite effects: one answer strengthens the conclusion, while the opposite answer weakens it.</li>" +
              "</ul>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Разобранный пример (Пример из книги Stella Cottrell — Аэропорт)",
            mix: "2. Кейс с двумя переменными (Stella Cottrell — Фанаты в аэропорту)",
            en: "2. Worked Example (Stella Cottrell — Airport Security)"
          },
          content: {
            ru:
              "<p><strong>Текст:</strong> <em>«В этом году доля футбольных фанатов среди пассажиров аэропорта резко выросла. Потребуется усилить охрану, так как футбольные фанаты часто устраивают беспорядки».</em></p>" +
              "<p><strong>Как ослабить этот вывод?</strong> Нужно проверить, действительно ли это «те самые» фанаты, о которых думает автор. Если выяснится, что нефтяники улетели, а аэропорт запустил <strong>дешёвые семейные билеты для фанатов с маленькими детьми</strong> — допущение о риске беспорядков рушится!</p>" +
              "<p><strong>Разбор вариантов (та же задача, A–D):</strong> A) «рост обеспечен дешёвыми семейными билетами для родителей с маленькими детьми» — профиль группы сменился, допущение о беспорядках не работает → <strong>ослабляет</strong> ✓; B) «терминал отремонтировали и расширили» — не про риск, а деталь; C) «матчи чаще всего проходят по субботам днём» — расписание, а не профиль болельщиков; D) «два года назад болельщиков оштрафовали на вокзале в другом городе» — не про этот аэропорт (Out of Scope). Верный ход — только A.</p>" +
              "<p><strong>Правило честного эксперимента (Fair Test):</strong> если в школе поменяли сразу <em>две вещи</em> (дали новые учебники <strong>И</strong> наняли лучших репетиторов), то рост баллов нельзя приписать только учебникам!</p>",
            mix:
              "<p><strong>Кейс (Stella Cottrell):</strong> <em>«Доля футбольных фанатов в аэропорту выросла $\\to$ нужно срочно усилить охрану».</em></p>" +
              "<p><strong>Weaken:</strong> аэропорт запустил семейные акции для болельщиков с детьми (<em>changed profile</em> — фанаты изменились!).</p>" +
              "<p><strong>Почему остальные — ловушки (задача, A–D):</strong> B) ремонт терминала и C) дни матчей — не про профиль группы; D) другой город и два года назад — Out of Scope. Только A меняет допущение о риске беспорядков.</p>" +
              "<p><strong>Fair Test (Правило одной переменной):</strong> нельзя менять два фактора сразу (и учебник, и учителя) и хвалить только один.</p>",
            en:
              "<p><strong>Example (Stella Cottrell):</strong> <em>\"The share of football fans using the airport rose sharply. Therefore, security must be tightened.\"</em></p>" +
              "<p><strong>How to weaken:</strong> Show that the group changed — e.g., the airport introduced cheap family packages for fans travelling with young children.</p>" +
              "<p><strong>Why the rest fail (task options A–D):</strong> B) a renovated terminal and C) match days say nothing about the fans' profile; D) a fine issued in another city two years ago is out of scope. Only A changes the assumed risk profile.</p>" +
              "<p>Also apply the <strong>Fair Test</strong> rule: if two variables changed at once (new curriculum AND smaller classes), you cannot credit only one.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Четыре частые ловушки в выборе ответа",
            mix: "3. Ловушки: цифры без базы, популярность, «пересчёт того же» и общее преимущество",
            en: "3. Four Classic Evidence Traps"
          },
          content: {
            ru:
              "<ul>" +
              "<li><strong>«Так делают многие» ≠ «Это эффективно»:</strong> то, что 80% школ купили планшеты, не доказывает, что планшеты повышают оценки.</li>" +
              "<li><strong>Рост без контрольной группы:</strong> «Участники курса сдали тест на 15% лучше, чем в начале года» — а на сколько процентов за это же время выросли баллы у тех, кто <em>не</em> ходил на курс?</li>" +
              "<li><strong>Удар не по тому звену:</strong> в вопросе «Что ослабит аргумент?» один из вариантов обычно <em>усиливает</em> его (проверь направление стрелки!).</li>" +
              "<li><strong>Преимущество, которое есть у всех:</strong> «в нашей клинике работают только сертифицированные врачи → она надёжнее всех конкурентов» — слабое доказательство, если у конкурентов сертифицированные врачи тоже. Преимущество засчитывается, только если оно <strong>отличает</strong> (differentiates) от конкурентов, а не просто присутствует.</li>" +
              "</ul>",
            mix:
              "<ul>" +
              "<li><strong>Popularity ≠ Effectiveness:</strong> «многие используют» не доказывает пользу.</li>" +
              "<li><strong>No Baseline / Control:</strong> прогресс группы без сравнения с контрольной группой за то же время.</li>" +
              "<li><strong>Wrong Direction:</strong> в задаче на <em>Weaken</em> часто подсовывают вариант, который на самом деле <em>Strengthen</em>.</li>" +
              "<li><strong>Общее преимущество:</strong> «only certified doctors → more reliable than rivals» слабое, если у конкурентов они тоже. Advantage должен <strong>отличать</strong> (differentiate), а не просто присутствовать у всех.</li>" +
              "</ul>",
            en:
              "<ul>" +
              "<li><strong>Popularity ≠ Effectiveness:</strong> widespread adoption never proves a method works.</li>" +
              "<li><strong>Missing Baseline:</strong> improvement over time means nothing without comparing against a control group.</li>" +
              "<li><strong>Wrong Direction:</strong> Weaken questions always include a strong Strengthen distractor (and vice versa).</li>" +
              "<li><strong>A shared advantage:</strong> 'only certified doctors, so we are more reliable than every rival' fails when competitors also hire certified doctors. An advantage counts only when it <em>differentiates</em> you from them, not merely when it is present.</li>" +
              "</ul>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "4. Тип «объясни парадокс / расхождение»",
            mix: "4. Тип «объясни парадокс / расхождение» (Resolve the Paradox)",
            en: "4. The Paradox / Discrepancy Question Type"
          },
          content: {
            ru:
              "<p><strong>Признак типа:</strong> текст даёт два факта, которые выглядят противоречием («2D-коды вмещают в десять раз больше информации и печатаются не дороже — и всё же большинство складов использует 1D»), а вопрос спрашивает: «что ЛУЧШЕ всего объясняет это расхождение?» (<em>best explains the discrepancy</em>). Это четвёртый тип наряду со Strengthen / Weaken / Evaluate.</p>" +
              "<p><strong>Алгоритм из 3 шагов:</strong></p>" +
              "<ol>" +
              "<li>Найди <strong>скрытый фактор</strong>, который совместим сразу с ОБЕИМИ фактами парадокса.</li>" +
              "<li>Проверь вариант: объясняет ли он <strong>обе стороны</strong>? Если усиливает только одну — ловушка.</li>" +
              "<li>Отбрось варианты, которые делают парадокс ещё сильнее или не относятся к делу.</li>" +
              "</ol>" +
              "<p><strong>Разбор (QR-коды):</strong> A) «некоторые потребители сканируют 2D камерой смартфона» и B) «печать 2D даже дешевле» — наоборот, делают 2D привлекательнее и только усиливают парадокс; D) «продажи смартфонов росли» — не про склады. Верный ход — C: 1D остаётся читаемым, когда поцарапан или испачкан, а повреждённый 2D часто не сканируется — скрытый фактор, совместимый с обоими фактами.</p>",
            mix:
              "<p><strong>Признак типа:</strong> два факта выглядят противоречием («2D-коды вместительнее и не дороже — и всё же warehouses используют 1D»), вопрос: «what BEST explains the discrepancy?»</p>" +
              "<p><strong>Алгоритм:</strong> (1) найди hidden factor, совместимый с обоими фактами; (2) верный вариант объясняет ОБЕ стороны, ловушка усиливает только одну; (3) отбрасывай «усиливающих парадокс» и out of scope.</p>" +
              "<p><strong>Разбор (QR):</strong> A, B делают 2D ещё привлекательнее — усиливают парадокс; D — не про склады. Верно C: 1D читается при повреждениях, повреждённый 2D — нет. Это explains both facts.</p>",
            en:
              "<p><strong>The sign:</strong> the passage gives two facts that look contradictory ('2D codes hold ten times more information and cost no more to print — yet most warehouses still use 1D'), and the question asks what BEST explains the discrepancy. This is a fourth type alongside Strengthen / Weaken / Evaluate.</p>" +
              "<p><strong>Three-step algorithm:</strong></p>" +
              "<ol>" +
              "<li>Find the <strong>hidden factor</strong> compatible with BOTH facts at once.</li>" +
              "<li>Check that the option explains <em>both sides</em> of the paradox; an option that only strengthens one side is a trap.</li>" +
              "<li>Drop options that deepen the paradox or are out of scope.</li>" +
              "</ol>" +
              "<p><strong>Worked case (QR codes):</strong> A ('some consumers scan 2D with a phone') and B ('2D is even cheaper to print') make 2D more attractive — they deepen the paradox; D (smartphone sales) is about something else. C is right: a scratched or dirty 1D stays readable while a damaged 2D often fails to scan — a factor compatible with both facts.</p>"
          }
        },
        {
          type: "theory",
          title: {
            ru: "5. Статистическая значимость (p-value) и аккуратный вывод",
            mix: "5. Статистическая значимость (p-value) и аккуратный вывод",
            en: "5. Statistical Significance (p-value) and the Careful Conclusion"
          },
          content: {
            ru:
              "<p><strong>Правило p-value.</strong> В отчётах встречается «разница <em>не является статистически значимой</em> ($p = 0.42$)». $p$ — вероятность увидеть такую разницу, если на самом деле её нет (чистая случайность). Порог значимости — $0.05$: $p < 0.05$ → разница скорее настоящая; $p \\ge 0.05$ → разница <strong>может быть случайным колебанием выборки</strong>.</p>" +
              "<p><strong>Правило аккуратного вывода.</strong> Когда просят «самый аккуратный вывод» (<em>most careful conclusion</em>), выбирай формулировку, которая не усиливает данные: «наблюдаемый перевес вполне может быть случайным» — да; «доказанно бесполезно» / «внедрить во все школы» — нет (данные не тянут категоричность). И помни: $p = 0.42$ — это НЕ «на 42% лучше».</p>" +
              "<p><strong>Пример:</strong> «средний балл вырос на 4%, но разница со стандартным классом не статистически значима ($p = 0.42$)» → верный вывод: «наблюдаемый перевес в 4% вполне может быть случайным колебанием выборки».</p>",
            mix:
              "<p><strong>p-value rule.</strong> «Not statistically significant ($p = 0.42$)» значит: при $p \\ge 0.05$ наблюдаемая разница легко объясняется случайностью. $p < 0.05$ → разница, скорее всего, настоящая.</p>" +
              "<p><strong>Careful conclusion.</strong> Для «most careful conclusion» выбирай не-категоричную формулировку: «the 4% gap may well be random fluctuation» — да; «proved useless / roll out nationwide» — нет. И $p = 0.42$ ≠ «42% better».</p>",
            en:
              "<p><strong>The p-value rule.</strong> 'The difference is not statistically significant ($p = 0.42$)' means the observed gap could easily be sampling noise: the significance threshold is $0.05$ — $p < 0.05$ suggests a real difference, $p \\ge 0.05$ leaves it explainable by chance.</p>" +
              "<p><strong>The careful-conclusion rule.</strong> For 'the most careful / most accurate conclusion', pick the wording that does not overstate the data: 'the 4% gap may well be a random fluctuation' — yes; 'proved useless' or 'roll out nationwide' — no. And $p = 0.42$ does NOT mean '42% better'.</p>"
          }
        },
        {
          type: "theory",
          title: {
            ru: "6. Прибыль, объём продаж и маржа",
            mix: "6. Прибыль, объём продаж и маржа (Volume ≠ Profit)",
            en: "6. Profit, Sales Volume and Margin"
          },
          content: {
            ru:
              "<p><strong>Три разных числа:</strong> <em>sales volume</em> (объём в штуках), <em>маржа</em> (прибыль с единицы: цена минус себестоимость) и <em>прибыль</em> (маржа × количество). Наибольший объём в штуках ≠ наибольший вклад в прибыль.</p>" +
              "<p><strong>Пример:</strong> организация хочет, чтобы бойкот лампочек нанес наибольший ущерб прибыли — потому что лампочки дают компании наибольший объём продаж в штуках. Изъян: лампочки могут быть дешёвыми с мизерной маржой, а основную прибыль приносить другой товар с меньшим объёмом, но большей маржой.</p>" +
              "<p><strong>Проверка:</strong> в вопросах Evaluate/Weaken ищи вариант, который бьёт именно в разрыв между «объёмом в штуках» и «прибылью».</p>",
            mix:
              "<p><strong>Sales volume ≠ profit.</strong> Объём в штуках, маржа с единицы и прибыль — три разных числа. Наибольший sales volume ≠ наибольший вклад в прибыль: дешёвый товар с мизерной margin может уступать другому — с меньшей продажей, но большей маржой.</p>" +
              "<p><strong>Пример:</strong> бойкот лампочек (наибольший объём в штуках) не обязательно максимальный удар по прибыли. В Evaluate/Weaken ищи вариант, который бьёт в разрыв 'volume vs profit'.</p>",
            en:
              "<p><strong>Three different numbers:</strong> sales volume (units sold), margin (profit per unit: price minus cost) and total profit (margin × volume). The highest unit volume is NOT the biggest contribution to profit.</p>" +
              "<p><strong>Example:</strong> a group claims boycotting light bulbs hurts the company's profit most, because bulbs have the highest sales volume in units. The flaw: bulbs may be cheap items with a tiny margin, while another product with fewer units but a higher margin carries the profit. In Evaluate/Weaken items, look for the option that hits the volume-vs-profit gap.</p>"
          }
        }
      ]
    },
    {
      id: "w2-math-1",
      subject: "Math",
      topic: "Progressions",
      title: {
        ru: "Неделя 2: Арифметическая и геометрическая прогрессии без калькулятора",
        mix: "Неделя 2: Progressions (AP, GP и $S_\\infty$)",
        en: "Week 2: Arithmetic & Geometric Progressions (AP, GP & $S_\\infty$)"
      },
      readTime: "8 мин",
      summary: {
        ru: "Все формулы AP и GP из A-Level и пробника Cardiff, трюк с прыжком между далёкими членами (AP и GP), свойство среднего члена, счёт кратных и 4 примера с полным решением.",
        mix: "Формулы AP/GP, $S_\\infty = \\frac{b_1}{1-r}$, свойство среднего члена $b_2^2 = b_1 b_3$, правило $a_n = S_n - S_{n-1}$ и 4 разобранных примера.",
        en: "Core AP & GP formulas, sum to infinity, the middle-term property, the $S_n - S_{n-1}$ shortcut, and four worked non-calculator examples."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Шпаргалка формул (AP и GP)",
            mix: "1. Шпаргалка формул AP и GP",
            en: "1. Essential AP & GP Formulas"
          },
          content: {
            ru:
              "<p><strong>Арифметическая прогрессия (AP — прибавляем одно и то же число $d$):</strong></p>" +
              "<ul>" +
              "<li>$n$-й член: $a_n = a_1 + (n - 1)d$</li>" +
              "<li>Сумма $n$ членов: $S_n = \\frac{2a_1 + (n - 1)d}{2} \\cdot n = \\frac{a_1 + a_n}{2} \\cdot n$</li>" +
              "<li><strong>Счёт кратных = счёт членов AP:</strong> числа от $a$ до $b$, делящиеся на $k$, образуют AP с разностью $k$; количество $= \\frac{\\text{последнее} - \\text{первое}}{k} + 1$ <em>(правило $+1$: включаем обе границы)</em>. <em>Пример:</em> от $10$ до $100$ делятся на $3$ числа $12, 15, \\dots, 99$ — это $\\frac{99 - 12}{3} + 1 = 30$ чисел.</li>" +
              "</ul>" +
              "<p><strong>Геометрическая прогрессия (GP — умножаем на одно и то же число $r$):</strong></p>" +
              "<ul>" +
              "<li>$n$-й член: $b_n = b_1 \\cdot r^{n - 1}$</li>" +
              "<li>Сумма $n$ членов: $S_n = b_1 \\cdot \\frac{r^n - 1}{r - 1}$</li>" +
              "<li><strong>Бесконечная убывающая сумма (при $|r| < 1$):</strong> $S_\\infty = \\frac{b_1}{1 - r}$</li>" +
              "<li><strong>Свойство среднего члена (GP):</strong> квадрат среднего члена равен произведению соседних: $b_2^2 = b_1 \\cdot b_3$ (и вообще $b_k^2 = b_{k-1} \\cdot b_{k+1}$). <em>Пример:</em> если $k-1$, $k+3$, $3k+1$ — три последовательных члена GP, то $(k+3)^2 = (k-1)(3k+1) \\implies k^2 - 4k - 5 = 0 \\implies k = 5$ (корень $k = -1$ отбрасываем: члены $-2, 2, -2$ не положительны).</li>" +
              "</ul>" +
              "<p><strong>Универсальный шаблон прогрессий (три приёма в одном месте):</strong> (1) член через сумму: $a_1 = S_1$, а при $n \\ge 2$ — $a_n = S_n - S_{n-1}$; (2) бесконечная сумма GP: $S_\\infty = \\frac{b_1}{1-r}$, только при $|r| < 1$; (3) телескопическая разность: $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$ — при суммировании соседние члены взаимно уничтожаются.</p>",
            mix:
              "<p><strong>AP (Arithmetic):</strong> $a_n = a_1 + (n - 1)d$; $\\quad S_n = \\frac{2a_1 + (n - 1)d}{2} \\cdot n = \\frac{a_1 + a_n}{2} \\cdot n$.</p>" +
              "<p><strong>GP (Geometric):</strong> $b_n = b_1 r^{n-1}$; $\\quad S_n = \\frac{b_1(r^n - 1)}{r - 1}$; $\\quad S_\\infty = \\frac{b_1}{1 - r}$ при $|r| < 1$.</p>" +
              "<p><strong>Счёт кратных:</strong> кратные $k$ от $a$ до $b$ — это AP с разностью $k$: количество $= \\frac{\\text{последнее} - \\text{первое}}{k} + 1$ (правило $+1$ для включительных границ!). От $10$ до $100$ кратно $3$: $12, \\dots, 99$ → $\\frac{99 - 12}{3} + 1 = 30$.</p>" +
              "<p><strong>Mean-term property (GP):</strong> $b_2^2 = b_1 \\cdot b_3$ — квадрат среднего равен произведению соседних. Пример: $k-1$, $k+3$, $3k+1$ — члены GP → $(k+3)^2 = (k-1)(3k+1) \\implies k = 5$ ($k = -1$ отбрасываем: члены не положительны).</p>" +
              "<p><strong>Универсальный шаблон (три приёма):</strong> (1) $a_1 = S_1$, при $n \\ge 2$ — $a_n = S_n - S_{n-1}$; (2) $S_\\infty = \\frac{b_1}{1-r}$ только при $|r| < 1$; (3) телескопическая разность: $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$ — соседние члены сокращаются.</p>",
            en:
              "<p><strong>Arithmetic Progression (AP):</strong> $a_n = a_1 + (n - 1)d$; $\\quad S_n = \\frac{n}{2}[2a_1 + (n - 1)d] = \\frac{n}{2}(a_1 + a_n)$.</p>" +
              "<p><strong>Geometric Progression (GP):</strong> $b_n = b_1 r^{n-1}$; $\\quad S_n = \\frac{b_1(r^n - 1)}{r - 1}$; $\\quad S_\\infty = \\frac{b_1}{1 - r}$ for $|r| < 1$.</p>" +
              "<p><strong>Counting multiples:</strong> multiples of $k$ from $a$ to $b$ form an AP with difference $k$; the count is $\\frac{\\text{last} - \\text{first}}{k} + 1$ (the $+1$ rule for inclusive endpoints!). From $10$ to $100$: $12, \\dots, 99$ → $\\frac{99 - 12}{3} + 1 = 30$ numbers.</p>" +
              "<p><strong>Middle-term property (GP):</strong> $b_2^2 = b_1 \\cdot b_3$ — the square of a middle term equals the product of its neighbours. Example: if $k-1$, $k+3$, $3k+1$ are consecutive GP terms, then $(k+3)^2 = (k-1)(3k+1) \\implies k = 5$ (reject $k = -1$: the terms would not all be positive).</p>" +
              "<p><strong>Universal progressions template (the three techniques in one place):</strong> (1) term from a partial sum: $a_1 = S_1$ and, for $n \\ge 2$, $a_n = S_n - S_{n-1}$; (2) infinite GP sum: $S_\\infty = \\frac{b_1}{1-r}$, only for $|r| < 1$; (3) telescoping difference: $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$ — adjacent terms cancel when summed.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Четыре приёма с разобранными примерами",
            mix: "2. Четыре приёма и 4 разобранных примера",
            en: "2. Four Fast Shortcuts with Worked Examples"
          },
          content: {
            ru:
              "<p><strong>Приём 1 — Прыжок между далёкими членами (AP и GP):</strong> чтобы найти $d$, не нужно $a_1$! В AP: $d = \\frac{a_m - a_k}{m - k}$; в GP тот же прыжок: $r^{m-k} = \\frac{b_m}{b_k}$.<br>" +
              "<em>Пример AP:</em> Дано $a_3 = 11$ и $a_8 = 31$. Тогда $d = \\frac{31 - 11}{8 - 3} = \\frac{20}{5} = 4$. А $a_1 = 11 - 2 \\cdot 4 = 3$.<br>" +
              "<em>Пример GP:</em> Дано $b_2 = 6$ и $b_5 = 48$. Тогда $r^3 = \\frac{48}{6} = 8 \\implies r = 2$, а $b_1 = \\frac{b_2}{r} = \\frac{6}{2} = 3$.</p>" +
              "<p><strong>Приём 2 — Найти член по формуле суммы:</strong> $a_n = S_n - S_{n-1}$.<br>" +
              "<em>Пример (из A-Level Notes):</em> Сумма первых $n$ членов равна $S_n = 3n^2 + 2n$. Найти 5-й член $a_5$.<br>" +
              "Считаем: $S_5 = 3(25) + 10 = 85$, а $S_4 = 3(16) + 8 = 56$. Значит $a_5 = 85 - 56 = 29$! <em>Никаких систем уравнений!</em></p>" +
              "<p><strong>Приём 3 — Смешанная задача (AP с условием отношения):</strong><br>" +
              "<em>Пример:</em> В AP $a_6 : a_{16} = 4 : 9$, а $a_1 \\cdot a_3 = 135$ ($a_1, d > 0$). Найти $d$.<br>" +
              "$9(a_1 + 5d) = 4(a_1 + 15d) \\implies 5a_1 = 15d \\implies a_1 = 3d$. Подставляем в $a_1(a_1 + 2d) = 135$: $3d(5d) = 135 \\implies 15d^2 = 135 \\implies d^2 = 9 \\implies d = 3$.</p>" +
              "<p><strong>Приём 4 — Найти количество членов $n$ через квадратное уравнение:</strong> когда даны отношение членов и условие на сумму, вырази всё через $a_1$ и $d$; $n$ придёт из квадратного уравнения.<br>" +
              "<em>Пример (пробник):</em> Третий член AP в 3 раза больше второго, а сумма всех членов в 40 раз больше третьего. Найдите $n$.<br>" +
              "Из $a_3 = 3a_2$: $a_1 + 2d = 3(a_1 + d) \\implies d = -2a_1$, значит $a_3 = a_1 + 2d = -3a_1$. Сумма: $S_n = \\frac{2a_1 + (n-1)d}{2} \\cdot n = a_1(2 - n)n$. Условие $S_n = 40 \\cdot a_3$: $a_1(2-n)n = -120a_1 \\implies n^2 - 2n - 120 = 0 \\implies (n-12)(n+10) = 0$. Корень $n = -10$ отбрасываем ($n > 0$) — <strong>ответ: $n = 12$</strong>.</p>",
            mix:
              "<p><strong>1. Прыжок в AP и GP:</strong> $d = \\frac{a_m - a_k}{m - k}$ (например, $a_3=11, a_8=31 \\implies d = 4$); в GP — $r^{m-k} = \\frac{b_m}{b_k}$ ($b_2=6, b_5=48 \\implies r^3 = 8 \\implies r = 2 \\implies b_1 = 3$).</p>" +
              "<p><strong>2. $a_n = S_n - S_{n-1}$:</strong> если $S_n = 3n^2 + 2n$, то $a_5 = S_5 - S_4 = 85 - 56 = 29$.</p>" +
              "<p><strong>3. Отношение в AP:</strong> $a_6 / a_{16} = 4/9 \\implies 9(a_1+5d) = 4(a_1+15d) \\implies a_1 = 3d$.</p>" +
              "<p><strong>4. Найти $n$ через квадратное уравнение:</strong> $a_3 = 3a_2 \\implies d = -2a_1$, $a_3 = -3a_1$; $S_n = a_1(2-n)n = 40a_3 \\implies n^2 - 2n - 120 = 0 \\implies (n-12)(n+10) = 0 \\implies n = 12$ (корень $-10$ не подходит).</p>",
            en:
              "<p><strong>1. Direct step in AP and GP:</strong> $d = \\frac{a_m - a_k}{m - k}$ (e.g., $a_3=11, a_8=31 \\implies d = 4$); in a GP use $r^{m-k} = \\frac{b_m}{b_k}$ ($b_2=6$, $b_5=48 \\implies r^3 = 8 \\implies r = 2 \\implies b_1 = 3$).</p>" +
              "<p><strong>2. Term from sum:</strong> $a_n = S_n - S_{n-1}$. If $S_n = 3n^2 + 2n$, then $a_5 = S_5 - S_4 = 85 - 56 = 29$.</p>" +
              "<p><strong>3. Ratio equations:</strong> if $a_6 : a_{16} = 4 : 9$, write $9(a_1+5d) = 4(a_1+15d) \\implies a_1 = 3d$ and substitute into the second equation.</p>" +
              "<p><strong>4. Finding $n$ via a quadratic:</strong> if $a_3 = 3a_2$ and $S_n = 40a_3$, then $d = -2a_1$, so $a_3 = -3a_1$ and $S_n = a_1(2-n)n$; then $n^2 - 2n - 120 = 0 \\implies (n-12)(n+10) = 0 \\implies n = 12$ (reject $-10$: $n$ must be positive).</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Четыре частые ошибки («Heinous Howlers» из A-Level)",
            mix: "3. Ловушки AP и GP (сдвиг на 1, $S_\\infty$ только при $|r|<1$)",
            en: "3. Four Classic Progression Traps"
          },
          content: {
            ru:
              "<ul>" +
              "<li><strong>Сдвиг индекса на 1:</strong> в формулах стоит $(n - 1)$, а не $n$! Для 6-го члена пиши $a_1 + 5d$ и $b_1 \\cdot r^5$.</li>" +
              "<li><strong>Порядок степени в GP:</strong> $b_1 \\cdot r^{n-1}$, а не $(b_1 r)^{n-1}$!</li>" +
              "<li><strong>Убывающая AP:</strong> если числа уменьшаются, $d$ строго <strong>отрицательное</strong>!</li>" +
              "<li><strong>Условие сходимости $S_\\infty$ и два знака:</strong> формула $\\frac{b_1}{1-r}$ работает <em>только</em> при $-1 < r < 1$ ($r \\neq 0$). Если дано $r^2 = \\frac{1}{9}$, то $r = \\frac{1}{3}$ ИЛИ $r = -\\frac{1}{3}$ — оба годятся по модулю; знак диктует условие. <em>Контраст ($b_1 = 54$):</em> при $r = \\frac{1}{3}$ сумма $S_\\infty = \\frac{54}{1 - 1/3} = 81$, а при $r = -\\frac{1}{3}$ — $\\frac{54}{1 + 1/3} = 40.5$: два разных ответа! При $r < 0$ знаки чередуются ($2, -4, 8, \\dots$), и формула суммы всё равно работает: $S_6 = \\frac{2 \\cdot ((-2)^6 - 1)}{-2 - 1} = \\frac{2 \\cdot 63}{-3} = -42$.</li>" +
              "</ul>",
            mix:
              "<ul>" +
              "<li>В $a_n$ и $b_n$ всегда $(n-1)$, а не $n$.</li>" +
              "<li>$b_1 r^{n-1} \\neq (b_1 r)^{n-1}$.</li>" +
              "<li>В убывающей AP разность $d < 0$.</li>" +
              "<li>$S_\\infty$ существует только при $|r| < 1$. При $r^2 = \\frac{1}{9}$ проверяй условие «all terms positive»: $r = +1/3$ или $-1/3$ — разные ответы (при $b_1 = 54$: $81$ против $40.5$). При $r < 0$ знаки чередуются: $2, -4, 8, \\dots$ → $S_6 = -42$.</li>" +
              "</ul>",
            en:
              "<ul>" +
              "<li>Always use $(n-1)$, never $n$, in $a_1 + (n-1)d$ and $b_1 r^{n-1}$.</li>" +
              "<li>$b_1 r^{n-1}$ is NOT $(b_1 r)^{n-1}$.</li>" +
              "<li>For decreasing APs, $d$ is negative.</li>" +
              "<li>$S_\\infty = \\frac{b_1}{1-r}$ is valid ONLY when $|r| < 1$. And watch for TWO signs: if a problem gives $r^2 = \\frac{1}{9}$, then $r = \\frac{1}{3}$ or $r = -\\frac{1}{3}$ — both fit $|r| < 1$, so check whether the problem says all terms are positive: with $b_1 = 54$ the two signs give $S_\\infty = 81$ versus $40.5$. With $r < 0$ the terms alternate ($2, -4, 8, \\dots$) and the sum formula still works: $S_6 = \\frac{2 \\cdot ((-2)^6 - 1)}{-2 - 1} = -42$.</li>" +
              "</ul>"
          }
        }
      ]
    },
    {
      id: "w2-math-2",
      subject: "Math",
      topic: "Logs & Powers",
      title: {
        ru: "Неделя 2: Логарифмы, показательные уравнения и ОДЗ",
        mix: "Неделя 2: Logs & Powers — свойства, замена и вложенные логарифмы",
        en: "Week 2: Logarithms, Exponential Equations & Domain Checks"
      },
      readTime: "7 мин",
      summary: {
        ru: "Все свойства логарифмов, вынос степени из основания, вынос меньшей степени за скобку и квадратная замена без калькулятора.",
        mix: "Законы логарифмов, правило $\\log_{a^k}(b) = \\frac{1}{k}\\log_a b$, вынос меньшей степени и замена $a^x = t$.",
        en: "Log laws, power-in-base rule, factoring the smallest exponent, quadratic substitution, and mandatory domain checks."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Золотой набор формул логарифмов",
            mix: "1. Главные свойства логарифмов (A-Level Digest)",
            en: "1. Essential Laws of Logarithms"
          },
          content: {
            ru:
              "<p>Главное определение: $\\log_b x = y \\iff b^y = x$ (всегда $x > 0$, $b > 0$, $b \\neq 1$). Остальные формулы вытекают из него:</p>" +
              "<ul>" +
              "<li>$\\log_b(xy) = \\log_b x + \\log_b y$ и $\\log_b\\!\\left(\\frac{x}{y}\\right) = \\log_b x - \\log_b y$</li>" +
              "<li>$\\log_b(x^n) = n\\log_b x$</li>" +
              "<li><strong>Степень в основании (супер-полезно!):</strong> $\\log_{b^k}(x) = \\frac{1}{k}\\log_b x$</li>" +
              "<li><strong>Переход к новому основанию:</strong> $\\log_a N = \\frac{\\log_c N}{\\log_c a}$, откуда $\\log_a b \\cdot \\log_b a = 1$</li>" +
              "<li><strong>Цепочка логарифмов:</strong> $\\log_a b \\cdot \\log_b c = \\log_a c$ — промежуточные основания сокращаются. Вывод через смену основания: $\\log_a b \\cdot \\log_b c = \\frac{\\log b}{\\log a} \\cdot \\frac{\\log c}{\\log b} = \\frac{\\log c}{\\log a} = \\log_a c$. Пример: $\\log_2 3 \\cdot \\log_3 4 = \\log_2 4 = 2$.</li>" +
              "<li><strong>Основное тождество:</strong> $b^{\\log_b m} = m$</li>" +
              "</ul>",
            mix:
              "<ul>" +
              "<li>$\\log_b x = y \\iff b^y = x$ ($x > 0, b > 0, b \\neq 1$).</li>" +
              "<li>$\\log_b(xy) = \\log_b x + \\log_b y$; $\\quad \\log_b(x/y) = \\log_b x - \\log_b y$.</li>" +
              "<li>$\\log_{b^k}(x^m) = \\frac{m}{k}\\log_b x$.</li>" +
              "<li><strong>Chain rule:</strong> $\\log_a b \\cdot \\log_b c = \\log_a c$ — промежуточные основания сокращаются. Пример: $\\log_2 3 \\cdot \\log_3 4 = \\log_2 4 = 2$.</li>" +
              "<li>$b^{\\log_b m} = m$; $\\quad \\log_a b = \\frac{1}{\\log_b a}$.</li>" +
              "</ul>",
            en:
              "<ul>" +
              "<li>Definition: $\\log_b x = y \\iff b^y = x$ (requires $x > 0$, $b > 0$, $b \\neq 1$).</li>" +
              "<li>Product & Quotient: $\\log_b(xy) = \\log_b x + \\log_b y$, $\\quad \\log_b(x/y) = \\log_b x - \\log_b y$.</li>" +
              "<li>Powers: $\\log_{b^k}(x^m) = \\frac{m}{k}\\log_b x$.</li>" +
              "<li><strong>Chain rule:</strong> $\\log_a b \\cdot \\log_b c = \\log_a c$ — derive it by change of base: $\\frac{\\log b}{\\log a} \\cdot \\frac{\\log c}{\\log b} = \\frac{\\log c}{\\log a}$. Example: $\\log_2 3 \\cdot \\log_3 4 = \\log_2 4 = 2$.</li>" +
              "<li>Inverse & Base-change: $b^{\\log_b m} = m$, $\\quad \\log_a b = \\frac{1}{\\log_b a}$.</li>" +
              "</ul>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Четыре типовых примера из пробника Cardiff",
            mix: "2. Четыре типовых примера из пробника Cardiff",
            en: "2. Four Worked Exam Templates"
          },
          content: {
            ru:
              "<p><strong>Пример 1 — Вынос степени из основания:</strong> вычислить $\\log_8(32) + \\log_{27}(9)$.<br>" +
              "Приводим к общим основаниям $2$ и $3$: $\\log_{2^3}(2^5) + \\log_{3^3}(3^2) = \\frac{5}{3} + \\frac{2}{3} = \\frac{7}{3}$.</p>" +
              "<p><strong>Пример 2 — Вложенный логарифм (раскручивай снаружи внутрь!):</strong> решить $\\log_2(\\log_3(x - 1)) = 1$.<br>" +
              "Шаг 1: $\\log_3(x - 1) = 2^1 = 2$. Шаг 2: $x - 1 = 3^2 = 9 \\implies x = 10$.<br>" +
              "<em>Другое направление:</em> если вложенный логарифм нужно не раскручивать, а <strong>вычислить</strong> (везде числа), работай <strong>изнутри наружу</strong>: $\\log_2(\\log_3(\\log_4 64))$ — сначала $\\log_4 64 = 3$, затем $\\log_3 3 = 1$, затем $\\log_2 1 = 0$.</p>" +
              "<p><strong>Пример 3 — Показательное уравнение:</strong> решить $3^{x+2} - 3^x = 72$.<br>" +
              "Выносим <strong>меньшую</strong> степень $3^x$ за скобку: $3^x(3^2 - 1) = 72 \\implies 3^x \\cdot 8 = 72 \\implies 3^x = 9 \\implies x = 2$.</p>" +
              "<p><strong>Пример 4 — Квадратная замена:</strong> решить $2^{2x} - 6 \\cdot 2^x + 8 = 0$.<br>" +
              "Пусть $t = 2^x > 0$. Тогда $t^2 - 6t + 8 = 0 \\implies t = 2$ или $t = 4 \\implies x = 1$ или $x = 2$.</p>",
            mix:
              "<p><strong>1. Вынос степени из основания:</strong> $\\log_8(32) = \\log_{2^3}(2^5) = \\frac{5}{3}$.</p>" +
              "<p><strong>2. Вложенные логарифмы (снаружи внутрь):</strong> $\\log_2(\\log_3(x-1)) = 1 \\implies \\log_3(x-1) = 2 \\implies x - 1 = 9 \\implies x = 10$.</p>" +
              "<p><em>Вычисление значения — изнутри наружу:</em> $\\log_2(\\log_3(\\log_4 64))$: $\\log_4 64 = 3 \\Rightarrow \\log_3 3 = 1 \\Rightarrow \\log_2 1 = 0$.</p>" +
              "<p><strong>3. Вынос меньшей степени:</strong> $3^{x+2} - 3^x = 72 \\implies 3^x(9 - 1) = 72 \\implies 3^x = 9 \\implies x = 2$.</p>" +
              "<p><strong>4. Квадратная замена:</strong> решить $2^{2x} - 6 \\cdot 2^x + 8 = 0$. Пусть $t = 2^x > 0$: $t^2 - 6t + 8 = 0 \\implies t = 2$ или $t = 4 \\implies x = 1$ или $x = 2$.</p>",
            en:
              "<p><strong>1. Power in base:</strong> $\\log_8(32) = \\log_{2^3}(2^5) = \\frac{5}{3}$.</p>" +
              "<p><strong>2. Nested logs (outside-in):</strong> $\\log_2(\\log_3(x-1)) = 1 \\implies \\log_3(x-1) = 2 \\implies x - 1 = 9 \\implies x = 10$.</p>" +
              "<p><em>Evaluating a nested log — work inside-out:</em> $\\log_2(\\log_3(\\log_4 64))$: first $\\log_4 64 = 3$, then $\\log_3 3 = 1$, then $\\log_2 1 = 0$.</p>" +
              "<p><strong>3. Factor smallest power:</strong> $3^{x+2} - 3^x = 72 \\implies 3^x(3^2 - 1) = 72 \\implies 3^x = 9 \\implies x = 2$.</p>" +
              "<p><strong>4. Quadratic substitution:</strong> solve $2^{2x} - 6 \\cdot 2^x + 8 = 0$.<br>Let $t = 2^x > 0$. Then $t^2 - 6t + 8 = 0 \\implies t = 2$ or $t = 4 \\implies x = 1$ or $x = 2$.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Главные ловушки логарифмов (ОДЗ!)",
            mix: "3. Главные ловушки: забытое ОДЗ и $\\log(x+y)$",
            en: "3. Critical Traps: Domain & Illegal Splits"
          },
          content: {
            ru:
              "<ul>" +
              "<li><strong>Забытое ОДЗ при склейке!</strong> Когда решаешь $\\log_2(x - 1) + \\log_2(x + 1) = 3$, ты сворачиваешь сумму в $\\log_2(x^2 - 1) = 3 \\implies x^2 = 9 \\implies x = \\pm 3$. Но при $x = -3$ исходные скобки $(x-1)$ и $(x+1)$ отрицательны! <strong>Корень $x = -3$ нужно выкинуть!</strong></li>" +
              "<li><strong>Несуществующее свойство суммы:</strong> $\\log(a + b) \\neq \\log a + \\log b$.</li>" +
              "<li><strong>Отношение логарифмов:</strong> $\\frac{\\log_2 8}{\\log_2 4} = \\frac{3}{2}$, а вовсе не $\\log_2(8/4) = 1$.</li>" +
              "<li><strong>Отрицательная замена:</strong> если при $t = 2^x$ получилось $t = -4$, это уравнение решений не даёт ($2^x$ всегда $> 0$).</li>" +
              "</ul>",
            mix:
              "<ul>" +
              "<li><strong>ОДЗ:</strong> в $\\log_2(x-1) + \\log_2(x+1) = 3$ после возведения получаются корни $x = \\pm 3$, но $x = -3$ отбрасывается (аргумент $> 0$)!</li>" +
              "<li>$\\log(a+b) \\neq \\log a + \\log b$.</li>" +
              "<li>$\\frac{\\log a}{\\log b} \\neq \\log(a/b)$.</li>" +
              "<li>В замене $t = a^x$ всегда требуется $t > 0$.</li>" +
              "</ul>",
            en:
              "<ul>" +
              "<li><strong>Domain trap after combining logs:</strong> $\\log_2(x-1)+\\log_2(x+1)=3$ gives $x^2=9 \\implies x=\\pm 3$, but $x=-3$ is invalid because $x-1>0$ is required in the original equation!</li>" +
              "<li>Never split $\\log(a+b)$ into $\\log a + \\log b$.</li>" +
              "<li>Never turn $\\frac{\\log a}{\\log b}$ into $\\log(a/b)$.</li>" +
              "<li>Exponential substitution $t = a^x$ strictly requires $t > 0$.</li>" +
              "</ul>"
          }
        }
      ]
    }
  );

  // ================= QUESTIONS (WEEK 2 — 30 выверенных вопросов на 3 языках) =================
  D.questions.push(
    {
      "id": "w2-q-ct-1",
      "subject": "CT",
      "topic": "Argument Structure",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Муниципалитет должен прекратить выдавать бесплатные разрешения на парковку в центре города. Привлечение водителей в центр усиливает пробки, которые задерживают автобусы и скорую помощь. Хотя некоторые владельцы магазинов опасаются потерять покупателей, пешеходы тратят в розничных лавках больше, чем автомобилисты.\n\nКакое утверждение является ГЛАВНЫМ выводом (Main Conclusion) этого аргумента?",
        "mix": "The city council should end free parking permits in the downtown district. Encouraging drivers into the centre worsens congestion, which delays buses and ambulances. Although some shop owners fear losing customers, pedestrians actually spend more per visit at local retailers than drivers do.\n\nWhich statement is the MAIN CONCLUSION of the argument?",
        "en": "The city council should end free parking permits in the downtown district. Encouraging drivers into the centre worsens congestion, which delays buses and ambulances. Although some shop owners fear losing customers, pedestrians actually spend more per visit at local retailers than drivers do.\n\nWhich statement is the MAIN CONCLUSION of the argument?"
      },
      "options": {
        "ru": [
          "A) Машины создают пробки, мешающие автобусам и скорой помощи.",
          "B) Владельцы магазинов боятся потерять клиентов из-за отмены парковки.",
          "C) Пешеходы тратят в местных магазинах больше денег, чем водители.",
          "D) Муниципалитету следует отменить бесплатные разрешения на парковку в центре."
        ],
        "mix": [
          "A) Cars create congestion that delays buses and ambulances.",
          "B) Shop owners fear losing customers if permits are removed.",
          "C) Pedestrians spend more per visit than drivers at local retailers.",
          "D) The city council should end free parking permits in the downtown district."
        ],
        "en": [
          "A) Cars create congestion that delays buses and ambulances.",
          "B) Shop owners fear losing customers if permits are removed.",
          "C) Pedestrians spend more per visit than drivers at local retailers.",
          "D) The city council should end free parking permits in the downtown district."
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "ru": {
          "correct": "D — главный вывод стоит в самом первом предложении (рекомендация со словом «следует»); остальные предложения объясняют причины этого решения.",
          "distractors": [
            "A, C — это посылки (Premises), поддерживающие решение.",
            "B — это контраргумент (Counterpoint), введённый словом «Хотя»."
          ]
        },
        "mix": {
          "correct": "D — главный вывод (Main Conclusion) расположен в первом предложении ('should end...'); все остальные фразы — аргументы или контраргумент.",
          "distractors": [
            "A, C — посылки (Premises).",
            "B — контраргумент (Counterpoint, слово 'Although')."
          ]
        },
        "en": {
          "correct": "D — the Main Conclusion is the policy recommendation in the first sentence ('should end...'); the rest of the passage provides supporting premises and a counterpoint.",
          "distractors": [
            "A, C — supporting premises.",
            "B — counterpoint introduced by 'Although'."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-2",
      "subject": "CT",
      "topic": "Argument Structure",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Использование электронных учебников экономит студентам деньги и бережёт спины, потому что им не нужно носить тяжёлые рюкзаки. Следовательно, электронные учебники делают обучение удобнее, а значит школам следует перейти на них к следующему году.\n\nКакую роль в тексте играет фраза «электронные учебники делают обучение удобнее»?",
        "mix": "Using digital textbooks saves students money and prevents back strain from heavy bags. Therefore, digital textbooks make studying more convenient, and thus schools should switch to them by next year.\n\nWhat role does 'digital textbooks make studying more convenient' play in the argument?",
        "en": "Using digital textbooks saves students money and prevents back strain from heavy bags. Therefore, digital textbooks make studying more convenient, and thus schools should switch to them by next year.\n\nWhat role does 'digital textbooks make studying more convenient' play in the argument?"
      },
      "options": {
        "ru": [
          "A) Это главный вывод всего аргумента.",
          "B) Это промежуточный вывод (Intermediate Conclusion), ведущий к главному выводу.",
          "C) Это контраргумент против перехода на электронные учебники.",
          "D) Это фоновая информация, не связанная с доводами автора."
        ],
        "mix": [
          "A) It is the main conclusion of the entire argument.",
          "B) It is an intermediate conclusion that supports the final recommendation.",
          "C) It is a counterpoint opposing the switch to digital textbooks.",
          "D) It is background information unrelated to the author's reasoning."
        ],
        "en": [
          "A) It is the main conclusion of the entire argument.",
          "B) It is an intermediate conclusion that supports the final recommendation.",
          "C) It is a counterpoint opposing the switch to digital textbooks.",
          "D) It is background information unrelated to the author's reasoning."
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "ru": {
          "correct": "B — цепь рассуждения: (Экономия и лёгкость) -> ПОЭТОМУ (Удобнее) -> ПОЭТОМУ (Школам стоит перейти). Утверждение об удобстве сначала доказывается, а потом само доказывает главный вывод.",
          "distractors": [
            "A — главный вывод здесь про переход школ в следующем году ('and thus schools should switch...').",
            "C, D — противоречат структуре цепи."
          ]
        },
        "mix": {
          "correct": "B — классический Intermediate Conclusion: поддерживается первыми двумя фактами и сам служит опорой для финального 'and thus schools should switch'.",
          "distractors": [
            "A — главный вывод идёт после 'and thus'.",
            "C, D — не соответствуют роли в цепочке."
          ]
        },
        "en": {
          "correct": "B — it is supported by the opening premises ('saves money / prevents strain') and in turn supports the final recommendation ('and thus schools should switch').",
          "distractors": [
            "A — the final recommendation is the main conclusion.",
            "C, D — misidentify its structural role."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-3",
      "subject": "CT",
      "topic": "Argument Structure",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "За последний год некоторые учителя музыки открыли частные онлайн-студии. Никто не может открыть сертифицированную онлайн-студию без диплома о высшем образовании. Однако далеко не все обладатели такого диплома умеют играть на фортепиано.\n\nКакой вывод ОБЯЗАТЕЛЬНО следует из этих фактов?",
        "mix": "Over the past year, some music teachers have opened certified online studios. No one can open a certified online studio without a university degree. However, not all university degree holders can play the piano.\n\nWhich conclusion MUST be true based on the statements above?",
        "en": "Over the past year, some music teachers have opened certified online studios. No one can open a certified online studio without a university degree. However, not all university degree holders can play the piano.\n\nWhich conclusion MUST be true based on the statements above?"
      },
      "options": {
        "ru": [
          "A) Некоторые учителя музыки имеют диплом о высшем образовании.",
          "B) Большинство учителей музыки открыли собственные онлайн-студии.",
          "C) Ни один учитель музыки не умеет играть на фортепиано.",
          "D) Все обладатели дипломов открыли сертифицированные студии."
        ],
        "mix": [
          "A) Some music teachers hold a university degree.",
          "B) Most music teachers have opened online studios.",
          "C) No music teachers can play the piano.",
          "D) All university degree holders have opened certified studios."
        ],
        "en": [
          "A) Some music teachers hold a university degree.",
          "B) Most music teachers have opened online studios.",
          "C) No music teachers can play the piano.",
          "D) All university degree holders have opened certified studios."
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "ru": {
          "correct": "A — некоторые учителя открыли студии, а без диплома студию открыть нельзя -> значит, эти учителя точно имеют диплом.",
          "distractors": [
            "B — 'некоторые' (some) нельзя усиливать до 'большинства' (most).",
            "C — 'не все с дипломом играют на пианино' не означает 'никто из учителей не играет'.",
            "D — перепутано направление условия ('без диплома нельзя' ≠ 'все с дипломом открыли')."
          ]
        },
        "mix": {
          "correct": "A — 'some' учителей открыли студии, а диплом обязателен для студии $\\implies$ эти учителя точно имеют диплом.",
          "distractors": [
            "B — подмена 'some' на 'most'.",
            "C — нельзя исключать умение играть у учителей.",
            "D — путаница необходимого и достаточного условия."
          ]
        },
        "en": {
          "correct": "A — some music teachers opened certified studios, and a degree is required to do so; therefore, those teachers must hold a degree.",
          "distractors": [
            "B — escalates 'some' to 'most'.",
            "C — goes far beyond 'not all'.",
            "D — reverses the necessary condition."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-4",
      "subject": "CT",
      "topic": "Argument Structure",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Музей науки закроется в следующем месяце, если ни город не выделит экстренный грант, ни частный спонсор не покроет долги.\n\nЕсли известно, что музей НЕ закрылся в следующем месяце, что можно утверждать наверняка?",
        "mix": "The Science Museum will close next month unless either the city approves an emergency grant or a private donor pays off its debts.\n\nIf the museum does NOT close next month, which statement MUST be true?",
        "en": "The Science Museum will close next month unless either the city approves an emergency grant or a private donor pays off its debts.\n\nIf the museum does NOT close next month, which statement MUST be true?"
      },
      "options": {
        "ru": [
          "A) И город выделил грант, и спонсор покрыл долги.",
          "B) Город выделил грант, а спонсор отказался помогать.",
          "C) Сработало хотя бы одно из двух: грант от города или помощь спонсора.",
          "D) В следующем месяце у музея больше не останется долгов."
        ],
        "mix": [
          "A) Both the city grant and the private donor's payment occurred.",
          "B) The city approved the grant, and no private donor helped.",
          "C) Either the city grant was approved, or a private donor paid the debts, or both.",
          "D) The museum will never face financial trouble again."
        ],
        "en": [
          "A) Both the city grant and the private donor's payment occurred.",
          "B) The city approved the grant, and no private donor helped.",
          "C) Either the city grant was approved, or a private donor paid the debts, or both.",
          "D) The museum will never face financial trouble again."
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "ru": {
          "correct": "C — условие «закроется, если не выполнится ни одно» = ¬(A ∨ B) (закон де Моргана: «ни то, ни другое» = «не A и не B»). Раз музей не закрылся — сработало хотя бы одно из спасительных условий: грант города ИЛИ помощь спонсора (возможно, оба). Это и утверждает C; вариант A («сработали оба сразу») из условия не следует.",
          "distractors": [
            "A, B — требуют слишком многого (мы не знаем, сработало одно условие или сразу оба).",
            "D — выходит далеко за рамки условия."
          ]
        },
        "mix": {
          "correct": "C — конструкция 'unless A or B' (= закроется, если ¬(A∨B)): если музей выжил, сработало хотя бы одно из условий (A, B или оба), но не обязательно оба.",
          "distractors": [
            "A, B — необоснованно сужают варианты.",
            "D — преувеличение ('never')."
          ]
        },
        "en": {
          "correct": "C — 'Close unless A or B' means surviving requires at least one of A or B (or both) to happen; both happening (option A) is not guaranteed.",
          "distractors": [
            "A, B — we cannot know which specific option occurred or whether both did.",
            "D — unsupported future claim."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-5",
      "subject": "CT",
      "topic": "Argument Structure",
      "difficulty": "hard",
      "isMock": false,
      "question": {
        "ru": "Сания: «Новые стажёры в нашей команде — самые продуктивные дизайнеры, потому что они быстрее всех освоили новый ИИ-редактор».\nКарлос: «Они действительно отлично владеют этим редактором, но для сильного дизайна в нашей компании важнее умение вести сложные переговоры с заказчиком, которое нарабатывается годами».\n\nКак Карлос отвечает на аргумент Сании?",
        "mix": "Sania: 'Our newest interns are the most effective designers on the team because they mastered the new AI editor faster than anyone else.'\nCarlos: 'They certainly use that tool well, yet strong design here depends far more on handling tough client negotiations, a skill built only over years of experience.'\n\nHow does Carlos respond to Sania's argument?",
        "en": "Sania: 'Our newest interns are the most effective designers on the team because they mastered the new AI editor faster than anyone else.'\nCarlos: 'They certainly use that tool well, yet strong design here depends far more on handling tough client negotiations, a skill built only over years of experience.'\n\nHow does Carlos respond to Sania's argument?"
      },
      "options": {
        "ru": [
          "A) Он отрицает, что стажёры быстро освоили ИИ-редактор.",
          "B) Он доказывает, что ИИ-редактор вообще бесполезен для работы.",
          "C) Он принимает факт Сании, но оспаривает её критерий оценки эффективности дизайнера.",
          "D) Он показывает, что стажёры в будущем превзойдут опытных сотрудников."
        ],
        "mix": [
          "A) He denies that the interns mastered the AI editor quickly.",
          "B) He argues that the AI editor has no value at all in design work.",
          "C) He accepts Sania's evidence but challenges the main criterion she uses to judge effectiveness.",
          "D) He concludes that interns will eventually outperform senior staff."
        ],
        "en": [
          "A) He denies that the interns mastered the AI editor quickly.",
          "B) He argues that the AI editor has no value at all in design work.",
          "C) He accepts Sania's evidence but challenges the main criterion she uses to judge effectiveness.",
          "D) He concludes that interns will eventually outperform senior staff."
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "ru": {
          "correct": "C — Карлос прямо соглашается с её фактом ('действительно отлично владеют'), но указывает на скрытое допущение: скорость в инструменте — не главный критерий эффективности.",
          "distractors": [
            "A — Карлос не спорит про ИИ-редактор: он соглашается («действительно отлично владеют»).",
            "B — Карлос не называет редактор бесполезным.",
            "D — про будущее (превзойти опытных сотрудников) Карлос ничего не утверждает."
          ]
        },
        "mix": {
          "correct": "C — Карлос не отрицает посылку Сании, а бьёт по её допущению о главном критерии оценки (Manhattan CR two-speaker pattern).",
          "distractors": [
            "A, B, D — не отражают ответ Карлоса."
          ]
        },
        "en": {
          "correct": "C — Carlos concedes Sania's factual premise ('certainly use that tool well') and instead attacks her underlying criterion for effectiveness.",
          "distractors": [
            "A, B, D — misstate Carlos's position."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-6",
      "subject": "CT",
      "topic": "Argument Structure",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Только выпускники с баллом IELTS от 7.5 и выше допускаются к собеседованию на стипендию. На прошлой неделе Амир прошёл собеседование на эту стипендию.\n\nЧто из перечисленного ДОЛЖНО быть верным?",
        "mix": "Only applicants with an IELTS score of 7.5 or higher are invited to the scholarship interview. Last week, Amir attended the scholarship interview.\n\nWhich of the following MUST be true?",
        "en": "Only applicants with an IELTS score of 7.5 or higher are invited to the scholarship interview. Last week, Amir attended the scholarship interview.\n\nWhich of the following MUST be true?"
      },
      "options": {
        "ru": [
          "A) Амир точно получит стипендию.",
          "B) Каждый кандидат с IELTS 7.5 получил приглашение на собеседование.",
          "C) Балл IELTS у Амира не ниже 7.5.",
          "D) Амир набрал ровно 7.5 по IELTS."
        ],
        "mix": [
          "A) Amir will definitely win the scholarship.",
          "B) Every applicant with an IELTS score of 7.5 was invited to the interview.",
          "C) Amir has an IELTS score of at least 7.5.",
          "D) Amir scored exactly 7.5 on IELTS."
        ],
        "en": [
          "A) Amir will definitely win the scholarship.",
          "B) Every applicant with an IELTS score of 7.5 was invited to the interview.",
          "C) Amir has an IELTS score of at least 7.5.",
          "D) Amir scored exactly 7.5 on IELTS."
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "ru": {
          "correct": "C — правило 'Только с 7.5+ допускаются' значит: если Амир попал на собеседование, то у него точно $\\ge 7.5$.",
          "distractors": [
            "A — собеседование не гарантирует победу.",
            "B — 'Только с 7.5+' не значит 'Все с 7.5+ приглашены' (могут быть и другие требования).",
            "D — может быть и 8.0 или 8.5."
          ]
        },
        "mix": {
          "correct": "C — 'Only A are B' даёт $B \\to A$: раз Амир был на интервью (B), у него точно IELTS $\\ge 7.5$ (A).",
          "distractors": [
            "A, D — домыслы.",
            "B — обратная ошибка ($A \\to B$ не дано)."
          ]
        },
        "en": {
          "correct": "C — 'Only A are B' implies 'if B, then A'. Attending the interview guarantees Amir meets the 7.5+ threshold.",
          "distractors": [
            "A, D — unsupported assumptions.",
            "B — reverses 'only'."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-7",
      "subject": "CT",
      "topic": "Assumptions",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Мэрия открыла новый веломаршрут вдоль проспекта, по которому ежедневно проезжают тысячи офисных работников. Значит, число поездок на велосипеде резко вырастет.\n\nКакое скрытое ДОПУЩЕНИЕ необходимо для этого вывода?",
        "mix": "The city opened a new cycle lane along an avenue used daily by thousands of office workers. Therefore, the number of cycling trips will rise sharply.\n\nWhich unstated ASSUMPTION is required for this conclusion to hold?",
        "en": "The city opened a new cycle lane along an avenue used daily by thousands of office workers. Therefore, the number of cycling trips will rise sharply.\n\nWhich unstated ASSUMPTION is required for this conclusion to hold?"
      },
      "options": {
        "ru": [
          "A) Офисные работники раньше ездили на автобусах или метро.",
          "B) Все офисные работники живут в радиусе 5 километров от проспекта.",
          "C) Велосипед обходится городу дешевле, чем содержание дорог.",
          "D) Значительная часть этих работников захочет и сможет пересесть на велосипеды."
        ],
        "mix": [
          "A) Office workers previously commuted by bus or metro.",
          "B) All office workers live within 5 kilometres of the avenue.",
          "C) Cycle lanes cost the city less to maintain than car roads.",
          "D) A substantial share of those workers will be willing and able to switch to cycling."
        ],
        "en": [
          "A) Office workers previously commuted by bus or metro.",
          "B) All office workers live within 5 kilometres of the avenue.",
          "C) Cycle lanes cost the city less to maintain than car roads.",
          "D) A substantial share of those workers will be willing and able to switch to cycling."
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "ru": {
          "correct": "D — разрыв между 'много людей рядом' и 'много велосипедистов'. Тест отрицания: если работники НЕ захотят или не смогут (нет велосипедов, далеко живут) пересесть, роста не будет!",
          "distractors": [
            "A, C — не влияют на сам факт пересадки на велосипед.",
            "B — слишком сильное слово «Все» (extreme trap): для вывода достаточно значительной части работников."
          ]
        },
        "mix": {
          "correct": "D — по Negation Test: если работники не захотят/не смогут пересесть, вывод рушится.",
          "distractors": [
            "A, C — Out of Scope.",
            "B — крайность («All»): достаточно «значительной доли»."
          ]
        },
        "en": {
          "correct": "D — Negation Test: if office workers are unwilling or unable to switch to bikes, cycling trips will not rise sharply.",
          "distractors": [
            "A, C — out of scope.",
            "B — overly extreme ('All'): a substantial share would suffice."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-8",
      "subject": "CT",
      "topic": "Assumptions",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Во время проверки на складе обнаружили две накладные с одинаковым регистрационным кодом. Следовательно, по крайней мере одна из этих накладных является поддельной.\n\nНа каком допущении строится это рассуждение?",
        "mix": "During an audit, inspectors found two invoices bearing the exact same registration code. Therefore, at least one of those two invoices is fake.\n\nOn which assumption does this reasoning depend?",
        "en": "During an audit, inspectors found two invoices bearing the exact same registration code. Therefore, at least one of those two invoices is fake.\n\nOn which assumption does this reasoning depend?"
      },
      "options": {
        "ru": [
          "A) Каждая настоящая накладная имеет уникальный регистрационный код.",
          "B) Поддельные накладные всегда оформляются на крупные суммы.",
          "C) Все остальные накладные на складе прошли проверку успешно.",
          "D) Оба документа были распечатаны на одном принтере."
        ],
        "mix": [
          "A) Every genuine invoice is assigned a unique registration code.",
          "B) Fake invoices are always written for large sums of money.",
          "C) All other invoices in the warehouse passed the audit.",
          "D) Both documents were printed on the same printer."
        ],
        "en": [
          "A) Every genuine invoice is assigned a unique registration code.",
          "B) Fake invoices are always written for large sums of money.",
          "C) All other invoices in the warehouse passed the audit.",
          "D) Both documents were printed on the same printer."
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "ru": {
          "correct": "A — классический мостик (пример из Cambridge Thinking Skills): если бы у настоящих накладных код мог повторяться из-за сбоя, обе накладные могли бы оказаться настоящими!",
          "distractors": [
            "B, C, D — не связаны с выводом о подделке из-за совпадения кода."
          ]
        },
        "mix": {
          "correct": "A — при отрицании ('не у всех настоящих код уникален') две настоящие бумаги могли бы совпасть, и вывод бы рухнул.",
          "distractors": [
            "B, C, D — не закрывают логический разрыв."
          ]
        },
        "en": {
          "correct": "A — Negation Test: if genuine invoices could share duplicate codes, both invoices could be authentic, breaking the conclusion.",
          "distractors": [
            "B, C, D — irrelevant to the duplicate-code inference."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-9",
      "subject": "CT",
      "topic": "Assumptions",
      "difficulty": "hard",
      "isMock": true,
      "question": {
        "ru": "Футбольная команда «Степные волки» проиграла финал в прошлом году. В этом году в финале играют те же два клуба, и игроки «Волков» заметно прибавили в скорости и тактике. Следовательно, в этом году «Степные волки» выиграют финал.\n\nКакое допущение необходимо для этого прогноза?",
        "mix": "The Steppe Wolves lost last year's championship final. This year the exact same two teams meet in the final, and the Wolves' players have improved markedly. Therefore, the Steppe Wolves will win this year's final.\n\nWhich assumption must the author be making?",
        "en": "The Steppe Wolves lost last year's championship final. This year the exact same two teams meet in the final, and the Wolves' players have improved markedly. Therefore, the Steppe Wolves will win this year's final.\n\nWhich assumption must the author be making?"
      },
      "options": {
        "ru": [
          "A) Команда-соперник не усилилась настолько, чтобы по-прежнему превосходить «Волков».",
          "B) «Степные волки» ни разу не выигрывали чемпионат за всю свою историю.",
          "C) Прошлогодний финал проходил при плохой погоде.",
          "D) Каждый без исключения игрок «Волков» прибавил одинаково."
        ],
        "mix": [
          "A) The defending champions have not also improved enough to stay ahead of the Wolves.",
          "B) The Wolves have never won a championship in their history.",
          "C) Last year's final was played in bad weather conditions.",
          "D) Every single player on the Wolves' roster improved equally."
        ],
        "en": [
          "A) The defending champions have not also improved enough to stay ahead of the Wolves.",
          "B) The Wolves have never won a championship in their history.",
          "C) Last year's final was played in bad weather conditions.",
          "D) Every single player on the Wolves' roster improved equally."
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "ru": {
          "correct": "A — прогресс «Волков» не гарантирует победу, если соперник тоже прибавил (или изначально был намного сильнее). Если отрицать A ('соперник тоже усилился и остался впереди'), вывод про победу рушится!",
          "distractors": [
            "B, C — прошлые детали не влияют на исход этого года.",
            "D — не нужно, чтобы прибавил каждый без исключения (extreme trap)."
          ]
        },
        "mix": {
          "correct": "A — пример из Manhattan CR: собственный рост не даёт победы, если конкурент вырос так же или сильнее.",
          "distractors": [
            "B, C — Out of Scope.",
            "D — слишком жёсткое условие ('every single player')."
          ]
        },
        "en": {
          "correct": "A — Negation Test: if the defending champions improved just as much and stayed ahead, the Wolves will still lose.",
          "distractors": [
            "B, C — out of scope.",
            "D — overly extreme ('every single player')."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-10",
      "subject": "CT",
      "topic": "Assumptions",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Завод использовал токсичный краситель К, остатки которого попадали в реку. В прошлом месяце завод перешёл на безопасный краситель без К. Значит, уровень токсинов в реке скоро упадёт вдвое.\n\nКакое допущение здесь критически важно?",
        "mix": "A factory used chemical dye Q, whose residue polluted the local river. Last month the factory switched to a Q-free dye. Therefore, toxin levels in the river will soon drop by half.\n\nWhich assumption does this claim depend on?",
        "en": "A factory used chemical dye Q, whose residue polluted the local river. Last month the factory switched to a Q-free dye. Therefore, toxin levels in the river will soon drop by half.\n\nWhich assumption does this claim depend on?"
      },
      "options": {
        "ru": [
          "A) Новый краситель стоит дороже старого красителя К.",
          "B) Остатки красителя К давали существенную долю загрязнения реки, а не крошечный процент.",
          "C) Все жители города используют воду из этой реки для питья.",
          "D) Ни один другой завод на территории страны не применяет краситель К."
        ],
        "mix": [
          "A) The new Q-free dye is more expensive than chemical Q.",
          "B) Dye Q accounted for a substantial share of the river's toxins rather than a tiny fraction.",
          "C) Every resident in town drinks water directly from that river.",
          "D) No other factory in the entire country uses chemical dye Q."
        ],
        "en": [
          "A) The new Q-free dye is more expensive than chemical Q.",
          "B) Dye Q accounted for a substantial share of the river's toxins rather than a tiny fraction.",
          "C) Every resident in town drinks water directly from that river.",
          "D) No other factory in the entire country uses chemical dye Q."
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "ru": {
          "correct": "B — если краситель К давал лишь 2% всех токсинов в реке (а 98% — другие источники), то отказ от него никогда не снизит загрязнение вдвое!",
          "distractors": [
            "A — цена не влияет на химический уровень токсинов.",
            "C, D — крайности ('Все жители', 'во всей стране')."
          ]
        },
        "mix": {
          "correct": "B — для падения токсинов вдвое доля этого завода должна быть значительной (Negation: если доля мизерная, падения вдвое не будет).",
          "distractors": [
            "A — Out of Scope.",
            "C, D — Extreme traps ('Every', 'entire country')."
          ]
        },
        "en": {
          "correct": "B — Negation Test: if dye Q contributed only a tiny fraction of river toxins, removing it cannot cut total toxins in half.",
          "distractors": [
            "A — irrelevant to pollution levels.",
            "C, D — extreme and out-of-scope claims."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-11",
      "subject": "CT",
      "topic": "Assumptions",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "За последний год продажи бумажных словарей в магазине снизились на 40%. Следовательно, школьники стали меньше учить иностранные языки.\n\nНа каком допущении держится вывод?",
        "mix": "Sales of printed dictionaries at local bookstores fell by 40% over the past year. Therefore, students are studying foreign languages less than before.\n\nWhich assumption is the author making?",
        "en": "Sales of printed dictionaries at local bookstores fell by 40% over the past year. Therefore, students are studying foreign languages less than before.\n\nWhich assumption is the author making?"
      },
      "options": {
        "ru": [
          "A) Бумажные словари за год стали заметно дороже.",
          "B) В школах сократили количество уроков родного языка.",
          "C) Ученики не перешли массово на бесплатные онлайн-словари и приложения.",
          "D) Книжные магазины стали открываться на час позже."
        ],
        "mix": [
          "A) Printed dictionaries became noticeably more expensive this year.",
          "B) Schools reduced the number of native-language classes.",
          "C) Students have not simply switched to online dictionaries and translation apps.",
          "D) Bookstores started opening one hour later in the morning."
        ],
        "en": [
          "A) Printed dictionaries became noticeably more expensive this year.",
          "B) Schools reduced the number of native-language classes.",
          "C) Students have not simply switched to online dictionaries and translation apps.",
          "D) Bookstores started opening one hour later in the morning."
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "ru": {
          "correct": "C — автор приравнивает «покупают меньше бумажных словарей» к «меньше учат языки». Это верно только если ученики не заменили бумагу электронными словарями.",
          "distractors": [
            "A — это дало бы альтернативное объяснение, т.е. ОСЛАБИЛО бы вывод (Reverse Logic trap!).",
            "B, D — не относятся к изучению иностранных языков (родной язык и часы работы магазина)."
          ]
        },
        "mix": {
          "correct": "C — классическое исключение очевидной замены (онлайн-словари). Вариант A — Reverse Logic (ослабляет аргумент).",
          "distractors": [
            "A — Reverse Logic.",
            "B, D — Out of Scope (родной язык и часы магазина — не про иностранные языки)."
          ]
        },
        "en": {
          "correct": "C — if students simply moved from print to digital dictionaries, falling print sales do not show less language study.",
          "distractors": [
            "A — Reverse Logic trap (it weakens rather than supports the conclusion).",
            "B, D — out of scope (native-language lessons and shop hours are not about foreign languages)."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-12",
      "subject": "CT",
      "topic": "Assumptions",
      "difficulty": "hard",
      "isMock": false,
      "question": {
        "ru": "Сеть супермаркетов запустила ночную доставку за 20 минут. Менеджер уверен: «Поскольку 70% опрошенных жителей сказали, что хотели бы заказывать продукты ночью, ночная смена сразу принесёт прибыль».\n\nКакое допущение здесь НЕОБХОДИМО (и наиболее уязвимо)?",
        "mix": "A supermarket chain launched 20-minute night delivery. The manager says: 'Since 70% of surveyed residents said they would like to order groceries at night, the night shift will immediately be profitable.'\n\nWhich assumption is REQUIRED for this claim?",
        "en": "A supermarket chain launched 20-minute night delivery. The manager says: 'Since 70% of surveyed residents said they would like to order groceries at night, the night shift will immediately be profitable.'\n\nWhich assumption is REQUIRED for this claim?"
      },
      "options": {
        "ru": [
          "A) Дневная доставка в сети супермаркетов работает без задержек.",
          "B) Выручка от реальных ночных заказов покроет затраты на ночные зарплаты и логистику.",
          "C) Все 70% опрошенных живут в многоэтажных домах.",
          "D) Конкуренты не продают продукты в дневное время."
        ],
        "mix": [
          "A) Daytime delivery already runs without any delays.",
          "B) Revenue from actual night orders will exceed the extra costs of night wages and logistics.",
          "C) All 70% of surveyed residents live in apartment buildings.",
          "D) Competitors do not sell groceries during daytime hours."
        ],
        "en": [
          "A) Daytime delivery already runs without any delays.",
          "B) Revenue from actual night orders will exceed the extra costs of night wages and logistics.",
          "C) All 70% of surveyed residents live in apartment buildings.",
          "D) Competitors do not sell groceries during daytime hours."
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "ru": {
          "correct": "B — ловушка «Выручка vs Прибыль» (Profit = Revenue − Cost из Manhattan CR): даже при высоком спросе ночная смена может быть убыточной из-за двойной оплаты курьерам!",
          "distractors": [
            "A, D — не влияют на прибыльность ночной смены.",
            "C — крайность ('All 70%')."
          ]
        },
        "mix": {
          "correct": "B — формула Profit = Revenue − Cost: опрос обещает спрос, но прибыль возможна только если выручка перекроет ночные расходы.",
          "distractors": [
            "A, D — Out of Scope.",
            "C — Extreme wording."
          ]
        },
        "en": {
          "correct": "B — Profit = Revenue − Cost: even strong night demand will not yield profit unless actual revenue covers higher night-shift costs.",
          "distractors": [
            "A, D — out of scope.",
            "C — overly extreme."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-13",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "За последний год доля футбольных болельщиков среди пассажиров прибрежного аэропорта выросла втрое. Директор аэропорта требует нанять дополнительный отряд охраны, так как болельщики часто устраивают стычки.\n\nКакой новый факт СИЛЬНЕЕ ВСЕГО ослабит требование директора?",
        "mix": "Over the past year, the proportion of football fans using a coastal airport has tripled. The airport director demands extra security guards because football fans often cause disturbances.\n\nWhich new fact would MOST WEAKEN the director's demand?",
        "en": "Over the past year, the proportion of football fans using a coastal airport has tripled. The airport director demands extra security guards because football fans often cause disturbances.\n\nWhich new fact would MOST WEAKEN the director's demand?"
      },
      "options": {
        "ru": [
          "A) Рост произошёл из-за дешёвых семейных билетов, по которым летают родители с маленькими детьми.",
          "B) Главный терминал аэропорта недавно отремонтировали и расширили.",
          "C) Футбольные матчи чаще всего проходят по субботам днём.",
          "D) Два года назад нескольких болельщиков оштрафовали на вокзале в другом городе."
        ],
        "mix": [
          "A) The increase comes from cheap family deals attracting parents travelling with young children.",
          "B) The airport's main terminal was recently painted and expanded.",
          "C) Football matches are mostly played on Saturday afternoons.",
          "D) Two years ago, several fans were fined at a train station in another city."
        ],
        "en": [
          "A) The increase comes from cheap family deals attracting parents travelling with young children.",
          "B) The airport's main terminal was recently painted and expanded.",
          "C) Football matches are mostly played on Saturday afternoons.",
          "D) Two years ago, several fans were fined at a train station in another city."
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "ru": {
          "correct": "A — пример из учебника Stella Cottrell: меняет профиль группы («семейные пары с детьми» вряд ли устроят погром), подрывая необходимость усиленной охраны.",
          "distractors": [
            "B, C — не влияют на уровень риска безопасности.",
            "D — не относится к делу: другой город и два года назад (Irrelevant)."
          ]
        },
        "mix": {
          "correct": "A — разрушает допущение, что новые болельщики в этом аэропорту склонны к беспорядкам.",
          "distractors": [
            "B, C — нейтральны.",
            "D — Out of Scope: другой город и два года назад."
          ]
        },
        "en": {
          "correct": "A — breaks the assumption that the incoming fans match the high-risk profile.",
          "distractors": [
            "B, C — neutral details.",
            "D — irrelevant: a different city, two years ago."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-14",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Колледж раздал студентам первого курса бесплатные учебные планшеты и одновременно перевёл все группы с 30 человек на 12 человек. К концу семестра средний балл на экзамене вырос на 18%. Декан заявил: «Планшеты доказали свою эффективность».\n\nВ чём главная слабость доказательства декана?",
        "mix": "A college gave free study tablets to first-year students and, in the same term, cut class sizes from 30 to 12 students. By the end of term, average exam scores rose by 18%. The dean declared: 'The tablets have proved their effectiveness.'\n\nWhat is the main weakness in the dean's evidence?",
        "en": "A college gave free study tablets to first-year students and, in the same term, cut class sizes from 30 to 12 students. By the end of term, average exam scores rose by 18%. The dean declared: 'The tablets have proved their effectiveness.'\n\nWhat is the main weakness in the dean's evidence?"
      },
      "options": {
        "ru": [
          "A) Некоторые студенты могли использовать планшеты для игр.",
          "B) Не все первокурсники раньше пользовались планшетами.",
          "C) Закупка планшетов обошлась колледжу слишком дорого.",
          "D) Рост баллов мог быть вызван сокращением размера групп, а не планшетами."
        ],
        "mix": [
          "A) Some students may have used the tablets for games.",
          "B) Not all first-year students had used tablets before.",
          "C) Buying the tablets was too expensive for the college budget.",
          "D) The score rise could have been caused by the smaller class sizes rather than the tablets."
        ],
        "en": [
          "A) Some students may have used the tablets for games.",
          "B) Not all first-year students had used tablets before.",
          "C) Buying the tablets was too expensive for the college budget.",
          "D) The score rise could have been caused by the smaller class sizes rather than the tablets."
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "ru": {
          "correct": "D — нарушение правила одной переменной (Fair Test): изменились два фактора сразу, поэтому нельзя приписать весь результат только планшетам.",
          "distractors": [
            "A — игры на планшетах не снимают вторую изменённую переменную (размер групп).",
            "B — прежний опыт студентов не объясняет рост баллов.",
            "C — вопрос бюджета не отменяет эффективности для оценок."
          ]
        },
        "mix": {
          "correct": "D — нарушен Fair Test: две переменные изменились одновременно (планшеты + малые группы).",
          "distractors": [
            "A, B, C — не объясняют ошибку причинности в эксперименте."
          ]
        },
        "en": {
          "correct": "D — violates the Fair Test principle: two interventions happened simultaneously, so we cannot isolate the effect of the tablets.",
          "distractors": [
            "A, B, C — do not address the confounding variable."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-15",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "difficulty": "hard",
      "isMock": true,
      "question": {
        "ru": "Небольшая компания провела редизайн главной страницы сайта, и в следующем месяце количество онлайн-заказов выросло на 25%. Руководитель заключил: «Новый дизайн привлёк больше покупателей».\n\nКакой вопрос ВАЖНЕЕ ВСЕГО задать, чтобы оценить вывод руководителя?",
        "mix": "A small company redesigned its website homepage, and online orders rose by 25% the following month. The manager concluded: 'The new design attracted more buyers.'\n\nWhich question is MOST USEFUL to evaluate the manager's conclusion?",
        "en": "A small company redesigned its website homepage, and online orders rose by 25% the following month. The manager concluded: 'The new design attracted more buyers.'\n\nWhich question is MOST USEFUL to evaluate the manager's conclusion?"
      },
      "options": {
        "ru": [
          "A) Понравилась ли новая цветовая палитра дизайнерам компании?",
          "B) Сколько времени программисты потратили на вёрстку страницы?",
          "C) Запускала ли компания в том же месяце сезонные скидки или крупную рекламу?",
          "D) Есть ли у компании офлайн-магазины в других районах города?"
        ],
        "mix": [
          "A) Did the company's designers like the new colour palette?",
          "B) How many hours did developers spend coding the new homepage?",
          "C) Did the company also run seasonal discounts or a major ad campaign that same month?",
          "D) Does the company operate physical stores in other districts?"
        ],
        "en": [
          "A) Did the company's designers like the new colour palette?",
          "B) How many hours did developers spend coding the new homepage?",
          "C) Did the company also run seasonal discounts or a major ad campaign that same month?",
          "D) Does the company operate physical stores in other districts?"
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "ru": {
          "correct": "C — Тест двух путей (Evaluate): если ДА (были скидки/реклама) — вывод про дизайн рушится; если НЕТ (условия были равны) — вывод усиливается!",
          "distractors": [
            "A, B, D — не влияют на причину роста заказов."
          ]
        },
        "mix": {
          "correct": "C — проходит Two-Paths Test: 'Да' (была реклама) ослабляет вывод, 'Нет' (ничего больше не менялось) усиливает.",
          "distractors": [
            "A, B, D — не дают противоположного влияния на вывод."
          ]
        },
        "en": {
          "correct": "C — passes the Two-Paths Test: 'Yes' (discounts/ads ran too) weakens the design claim; 'No' strengthens it.",
          "distractors": [
            "A, B, D — do not test alternative causes."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-16",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "В школе ввели утреннюю 10-минутную зарядку. Через месяц опозданий на первый урок стало на 30% меньше. Директор заключил, что зарядка приучила детей к пунктуальности.\n\nЧто из перечисленного УСИЛИТ вывод директора?",
        "mix": "A school introduced a 10-minute morning warm-up. One month later, late arrivals to first period dropped by 30%. The principal concluded that the warm-up made students more punctual.\n\nWhich finding would STRENGTHEN the principal's conclusion?",
        "en": "A school introduced a 10-minute morning warm-up. One month later, late arrivals to first period dropped by 30%. The principal concluded that the warm-up made students more punctual.\n\nWhich finding would STRENGTHEN the principal's conclusion?"
      },
      "options": {
        "ru": [
          "A) В соседних школах без зарядки опоздания за тот же месяц снизились на 35%.",
          "B) Некоторым старшеклассникам не понравилась музыка на зарядке.",
          "C) В том же месяце городской транспорт перешёл на более частый график движения.",
          "D) Опоздания сократились только в тех классах, где проводилась зарядка, а в контрольных классах без неё остались прежними."
        ],
        "mix": [
          "A) Neighbouring schools without a warm-up saw late arrivals drop by 35% that month.",
          "B) Some senior students disliked the music played during the warm-up.",
          "C) Public buses switched to a more frequent morning schedule that same month.",
          "D) Lateness fell only in classes that held the warm-up, while control classes without it saw no change."
        ],
        "en": [
          "A) Neighbouring schools without a warm-up saw late arrivals drop by 35% that month.",
          "B) Some senior students disliked the music played during the warm-up.",
          "C) Public buses switched to a more frequent morning schedule that same month.",
          "D) Lateness fell only in classes that held the warm-up, while control classes without it saw no change."
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "ru": {
          "correct": "D — контрольная группа показывает, что эффект проявился строго там, где была зарядка (исключает погоду, транспорт и т.д.).",
          "distractors": [
            "A, C — ослабляют вывод (показывают внешнюю причину).",
            "B — музыка на зарядке не про пунктуальность (Out of Scope)."
          ]
        },
        "mix": {
          "correct": "D — контрольные классы (control group) подтверждают, что причина именно в зарядке, а не в автобусах/погоде.",
          "distractors": [
            "A, C — Weaken (внешняя причина).",
            "B — Out of Scope (музыка не про пунктуальность)."
          ]
        },
        "en": {
          "correct": "D — a control group showing no change rules out external factors (like buses or weather) and strengthens the causal link.",
          "distractors": [
            "A, C — weaken the conclusion (an external cause).",
            "B — irrelevant to punctuality."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-17",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "«В нашей клинике лазерной коррекции работают только сертифицированные врачи, поэтому она надёжнее всех конкурентов». Почему это доказательство слабое?",
        "mix": "'Our eye clinic employs only board-certified surgeons, so it is more reliable than all its competitors.' Why is this evidence weak?",
        "en": "'Our eye clinic employs only board-certified surgeons, so it is more reliable than all its competitors.' Why is this evidence weak?"
      },
      "options": {
        "ru": [
          "A) Конкурирующие клиники также могут нанимать исключительно сертифицированных врачей.",
          "B) Лазерная коррекция стоит дороже обычных очков.",
          "C) Некоторые пациенты боятся любых медицинских процедур.",
          "D) В клинике работают врачи разного возраста."
        ],
        "mix": [
          "A) Rival clinics may also employ only board-certified surgeons.",
          "B) Laser surgery costs more than buying ordinary eyeglasses.",
          "C) Some patients feel nervous before any medical procedure.",
          "D) The clinic employs surgeons of varying ages."
        ],
        "en": [
          "A) Rival clinics may also employ only board-certified surgeons.",
          "B) Laser surgery costs more than buying ordinary eyeglasses.",
          "C) Some patients feel nervous before any medical procedure.",
          "D) The clinic employs surgeons of varying ages."
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "ru": {
          "correct": "A — чтобы заявлять «мы лучше всех», нужно преимущество перед конкурентами, а наличие лицензии/сертификата может быть обязательным требованием для ВСЕХ клиник.",
          "distractors": [
            "B, C, D — не объясняют сравнение с конкурентами."
          ]
        },
        "mix": {
          "correct": "A — стандартное требование отрасли (сертификация) не делает одну клинику лучше других без сравнения с конкурентами.",
          "distractors": [
            "B, C, D — Out of Scope."
          ]
        },
        "en": {
          "correct": "A — a standard qualification shared by competitors cannot prove superiority over them.",
          "distractors": [
            "B, C, D — irrelevant to the comparison."
          ]
        }
      }
    },
    {
      "id": "w2-q-ct-18",
      "subject": "CT",
      "topic": "Evaluating Evidence",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Защитник экологии: «85% школ округа уже перешли на электронные дневники вместо бумажных. Это доказывает, что электронные дневники повышают успеваемость».\n\nКакая ошибка допущена в этом выводе?",
        "mix": "An advocate says: '85% of schools in the district now use digital gradebooks instead of paper ones. This proves that digital gradebooks raise student grades.'\n\nWhat flaw is present in this reasoning?",
        "en": "An advocate says: '85% of schools in the district now use digital gradebooks instead of paper ones. This proves that digital gradebooks raise student grades.'\n\nWhat flaw is present in this reasoning?"
      },
      "options": {
        "ru": [
          "A) Игнорируются оставшиеся 15% школ.",
          "B) Популярность метода принимается за доказательство его пользы для оценок.",
          "C) Электронные дневники зависят от наличия интернета.",
          "D) Бумажные дневники производятся из переработанной бумаги."
        ],
        "mix": [
          "A) It ignores the remaining 15% of schools.",
          "B) It treats popularity as proof that the tool improves grades.",
          "C) Digital gradebooks require an internet connection.",
          "D) Paper gradebooks can be made from recycled paper."
        ],
        "en": [
          "A) It ignores the remaining 15% of schools.",
          "B) It treats popularity as proof that the tool improves grades.",
          "C) Digital gradebooks require an internet connection.",
          "D) Paper gradebooks can be made from recycled paper."
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "ru": {
          "correct": "B — школы могли перейти на электронные дневники ради экономии бумаги или удобства отчётов; массовость ничего не говорит об оценках.",
          "distractors": [
            "A, C, D — не описывают логическую ошибку аргумента."
          ]
        },
        "mix": {
          "correct": "B — ошибка «Popularity ≠ Effectiveness»: доля внедрения не доказывает рост успеваемости.",
          "distractors": [
            "A, C, D — не объясняют логический сбой."
          ]
        },
        "en": {
          "correct": "B — widespread adoption does not prove academic effectiveness.",
          "distractors": [
            "A, C, D — miss the reasoning flaw."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-1",
      "subject": "Math",
      "topic": "Progressions",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "В арифметической прогрессии 3-й член равен $11$, а 8-й член равен $31$. Найдите сумму первых $10$ членов этой прогрессии.",
        "mix": "In an arithmetic progression, the 3rd term is $11$ and the 8th term is $31$. Find the sum of the first $10$ terms.",
        "en": "In an arithmetic progression, the 3rd term is $11$ and the 8th term is $31$. Find the sum of the first $10$ terms."
      },
      "options": {
        "ru": [
          "A) 190",
          "B) 210",
          "C) 220",
          "D) 230",
          "E) 250"
        ],
        "mix": [
          "A) 190",
          "B) 210",
          "C) 220",
          "D) 230",
          "E) 250"
        ],
        "en": [
          "A) 190",
          "B) 210",
          "C) 220",
          "D) 230",
          "E) 250"
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "ru": {
          "correct": "B — прыжок: $d = \\frac{31 - 11}{8 - 3} = 4$. Тогда $a_1 = 11 - 2 \\cdot 4 = 3$. Сумма: $S_{10} = \\frac{2(3) + 9(4)}{2} \\cdot 10 = 21 \\cdot 10 = 210$.",
          "distractors": [
            "A — ошибка в $a_1$: вычли $2 \\cdot 5 = 10$ (число шагов $8 - 3$) вместо $2d = 8$, получили $a_1 = 1$ и $S_{10} = 5(2 + 36) = 190$.",
            "C, D, E — ошибки с числом шагов $(n - 1)$."
          ]
        },
        "mix": {
          "correct": "B — $d = \\frac{31-11}{5} = 4$, $a_1 = 11 - 8 = 3$, $S_{10} = \\frac{6 + 36}{2} \\cdot 10 = 210$.",
          "distractors": [
            "A — ошибки индексации: $a_1 = 11 - 2 \\cdot 5 = 1$ (перепутали $d$ с числом шагов), сумма $190$ вместо $210$.",
            "C, D, E — ошибки индексации $(n-1)$."
          ]
        },
        "en": {
          "correct": "B — $d = \\frac{31-11}{8-3} = 4$, so $a_1 = 11 - 2(4) = 3$. Thus $S_{10} = \\frac{10}{2}[2(3) + 9(4)] = 5 \\times 42 = 210$.",
          "distractors": [
            "A — indexing slip: $a_1 = 11 - 2(5) = 1$ (mixing up $d$ with the number of steps), giving $190$ instead of $210$.",
            "C, D, E — off-by-one errors in $a_1$ or $(n-1)$."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-2",
      "subject": "Math",
      "topic": "Progressions",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Сумма первых $n$ членов последовательности задаётся формулой $S_n = 3n^2 + 2n$. Чему равен $5$-й член $a_5$ этой последовательности?",
        "mix": "The sum of the first $n$ terms of a sequence is given by $S_n = 3n^2 + 2n$. Find the 5th term $a_5$.",
        "en": "The sum of the first $n$ terms of a sequence is given by $S_n = 3n^2 + 2n$. Find the 5th term $a_5$."
      },
      "options": {
        "ru": [
          "A) 23",
          "B) 35",
          "C) 29",
          "D) 56",
          "E) 85"
        ],
        "mix": [
          "A) 23",
          "B) 35",
          "C) 29",
          "D) 56",
          "E) 85"
        ],
        "en": [
          "A) 23",
          "B) 35",
          "C) 29",
          "D) 56",
          "E) 85"
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "ru": {
          "correct": "C — $a_5 = S_5 - S_4$. Считаем: $S_5 = 3(25) + 10 = 85$, $S_4 = 3(16) + 8 = 56$. Разность: $85 - 56 = 29$.",
          "distractors": [
            "E — это сумма всех пяти членов $S_5$, а не сам 5-й член!",
            "D — это $S_4$."
          ]
        },
        "mix": {
          "correct": "C — $a_5 = S_5 - S_4 = (75 + 10) - (48 + 8) = 85 - 56 = 29$.",
          "distractors": [
            "E — это $S_5$, а не $a_5$."
          ]
        },
        "en": {
          "correct": "C — $a_5 = S_5 - S_4 = [3(25)+10] - [3(16)+8] = 85 - 56 = 29$.",
          "distractors": [
            "E — that is $S_5$, not $a_5$."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-3",
      "subject": "Math",
      "topic": "Progressions",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Первый член бесконечной геометрической прогрессии равен $12$, а её сумма равна $18$. Найдите знаменатель прогрессии $r$.",
        "mix": "The first term of an infinite geometric progression is $12$ and its sum to infinity is $18$. Find the common ratio $r$.",
        "en": "The first term of an infinite geometric progression is $12$ and its sum to infinity is $18$. Find the common ratio $r$."
      },
      "options": {
        "ru": [
          "A) $1/3$",
          "B) $2/3$",
          "C) $1/2$",
          "D) $-1/3$",
          "E) $3/2$"
        ],
        "mix": [
          "A) $1/3$",
          "B) $2/3$",
          "C) $1/2$",
          "D) $-1/3$",
          "E) $3/2$"
        ],
        "en": [
          "A) $1/3$",
          "B) $2/3$",
          "C) $1/2$",
          "D) $-1/3$",
          "E) $3/2$"
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "ru": {
          "correct": "A — $S_\\infty = \\frac{b_1}{1 - r} \\implies 18 = \\frac{12}{1 - r} \\implies 1 - r = \\frac{12}{18} = \\frac{2}{3} \\implies r = \\frac{1}{3}$.",
          "distractors": [
            "B — это $1 - r = 2/3$, забыли вычесть из 1.",
            "E — $|r| = 3/2 > 1$, такая прогрессия расходится!"
          ]
        },
        "mix": {
          "correct": "A — $18 = \\frac{12}{1-r} \\implies 1 - r = \\frac{2}{3} \\implies r = \\frac{1}{3}$.",
          "distractors": [
            "B — нашли $1-r$ вместо $r$."
          ]
        },
        "en": {
          "correct": "A — $\\frac{12}{1 - r} = 18 \\implies 1 - r = \\frac{2}{3} \\implies r = \\frac{1}{3}$.",
          "distractors": [
            "B — found $1-r$ instead of $r$.",
            "E — $|r| > 1$ diverges."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-4",
      "subject": "Math",
      "topic": "Progressions",
      "difficulty": "hard",
      "isMock": true,
      "question": {
        "ru": "Отношение 6-го члена арифметической прогрессии к 16-му равно $4 : 9$. Произведение 1-го и 3-го членов равно $135$. Считая все члены положительными, найдите разность $d$.",
        "mix": "The ratio of the 6th and 16th terms of an arithmetic progression is $4 : 9$. The product of the 1st and 3rd terms is $135$. Assuming all terms are positive, find the common difference $d$.",
        "en": "The ratio of the 6th and 16th terms of an arithmetic progression is $4 : 9$. The product of the 1st and 3rd terms is $135$. Assuming all terms are positive, find the common difference $d$."
      },
      "options": {
        "ru": [
          "A) 2",
          "B) 9",
          "C) 5",
          "D) 3",
          "E) 15"
        ],
        "mix": [
          "A) 2",
          "B) 9",
          "C) 5",
          "D) 3",
          "E) 15"
        ],
        "en": [
          "A) 2",
          "B) 9",
          "C) 5",
          "D) 3",
          "E) 15"
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "ru": {
          "correct": "D — из $\\frac{a_1 + 5d}{a_1 + 15d} = \\frac{4}{9}$ следует $9a_1 + 45d = 4a_1 + 60d \\implies 5a_1 = 15d \\implies a_1 = 3d$. Тогда $a_1(a_1 + 2d) = 3d \\cdot 5d = 15d^2 = 135 \\implies d^2 = 9 \\implies d = 3$.",
          "distractors": [
            "B — это $d^2 = 9$ (или $a_1 = 3d = 9$), а спрашивали $d = 3$.",
            "E — это $a_3 = 15$ (третий член), а не разность.",
            "A, C — не проходят проверку $15d^2 = 135$: при $d = 2$ это $60$, при $d = 5$ это $375$."
          ]
        },
        "mix": {
          "correct": "D — $9(a_1+5d) = 4(a_1+15d) \\implies a_1 = 3d$. Тогда $3d(5d) = 135 \\implies d^2 = 9 \\implies d = 3$.",
          "distractors": [
            "B — это $a_1 = 9$ (и $d^2 = 9$), а спрашивали $d = 3$.",
            "E — это $a_3 = 15$, а не разность.",
            "A, C — проверка $15d^2 = 135$ не проходит ($60$ и $375$)."
          ]
        },
        "en": {
          "correct": "D — $9(a_1+5d) = 4(a_1+15d) \\implies a_1 = 3d$. Substituting into $a_1(a_1+2d) = 135$ gives $15d^2 = 135 \\implies d = 3$.",
          "distractors": [
            "B — that is $a_1 = 9$ (or $d^2 = 9$), not the difference $d$.",
            "E — that is $a_3 = 15$, not the difference.",
            "A, C — fail the check $15d^2 = 135$ (they give $60$ and $375$)."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-5",
      "subject": "Math",
      "topic": "Progressions",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "В геометрической прогрессии $b_2 = 6$ и $b_5 = 48$. Найдите первый член $b_1$.",
        "mix": "In a geometric progression, the 2nd term is $6$ and the 5th term is $48$. Find the first term $b_1$.",
        "en": "In a geometric progression, the 2nd term is $6$ and the 5th term is $48$. Find the first term $b_1$."
      },
      "options": {
        "ru": [
          "A) 1.5",
          "B) 2",
          "C) 3",
          "D) 4",
          "E) 6"
        ],
        "mix": [
          "A) 1.5",
          "B) 2",
          "C) 3",
          "D) 4",
          "E) 6"
        ],
        "en": [
          "A) 1.5",
          "B) 2",
          "C) 3",
          "D) 4",
          "E) 6"
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "ru": {
          "correct": "C — $b_5 / b_2 = r^3 = 48 / 6 = 8 \\implies r = 2$. Тогда $b_1 = b_2 / r = 6 / 2 = 3$.",
          "distractors": [
            "B — это знаменатель $r = 2$, а не первый член $b_1$."
          ]
        },
        "mix": {
          "correct": "C — $r^3 = 48/6 = 8 \\implies r = 2 \\implies b_1 = 6/2 = 3$.",
          "distractors": [
            "B — нашли $r$ вместо $b_1$."
          ]
        },
        "en": {
          "correct": "C — $r^3 = 48 / 6 = 8 \\implies r = 2$, so $b_1 = 6 / 2 = 3$.",
          "distractors": [
            "B — that is the ratio $r$, not $b_1$."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-6",
      "subject": "Math",
      "topic": "Progressions",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Мяч сбрасывают с высоты $16\\text{ м}$. Каждый раз после удара о землю он отскакивает ровно на $\\frac{1}{4}$ предыдущей высоты. Какое общее расстояние (вверх + вниз) пройдёт мяч до полной остановки?",
        "mix": "A ball is dropped from a height of $16\\text{ m}$. Each time it hits the ground, it bounces back to $\\frac{1}{4}$ of its previous height. Find the total vertical distance travelled before coming to rest.",
        "en": "A ball is dropped from a height of $16\\text{ m}$. Each time it hits the ground, it bounces back to $\\frac{1}{4}$ of its previous height. Find the total vertical distance travelled before coming to rest."
      },
      "options": {
        "ru": [
          "A) $21\\tfrac{1}{3}\\text{ м}$",
          "B) $26\\tfrac{2}{3}\\text{ м}$",
          "C) $32\\text{ м}$",
          "D) $42\\tfrac{2}{3}\\text{ м}$",
          "E) $64\\text{ м}$"
        ],
        "mix": [
          "A) $21\\tfrac{1}{3}\\text{ m}$",
          "B) $26\\tfrac{2}{3}\\text{ m}$",
          "C) $32\\text{ m}$",
          "D) $42\\tfrac{2}{3}\\text{ m}$",
          "E) $64\\text{ m}$"
        ],
        "en": [
          "A) $21\\tfrac{1}{3}\\text{ m}$",
          "B) $26\\tfrac{2}{3}\\text{ m}$",
          "C) $32\\text{ m}$",
          "D) $42\\tfrac{2}{3}\\text{ m}$",
          "E) $64\\text{ m}$"
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "ru": {
          "correct": "B — первое падение $16\\text{ м}$ (только вниз!). Далее каждый отскок идёт и вверх, и вниз: $2 \\cdot \\left(4 + 1 + \\frac{1}{4} + \\dots\\right) = 2 \\cdot \\frac{4}{1 - 1/4} = 2 \\cdot \\frac{16}{3} = 10\\tfrac{2}{3}\\text{ м}$. Итого $16 + 10\\tfrac{2}{3} = 26\\tfrac{2}{3}\\text{ м}$.",
          "distractors": [
            "A — забыли удвоить отскоки (учли только подъёмы или только спуски).",
            "D — удвоили ещё и самое первое падение 16 м."
          ]
        },
        "mix": {
          "correct": "B — $16 + 2 \\cdot \\frac{4}{1 - 1/4} = 16 + \\frac{32}{3} = 26\\tfrac{2}{3}\\text{ m}$.",
          "distractors": [
            "A — забыли $\\times 2$ для отскоков.",
            "D — удвоили первое падение."
          ]
        },
        "en": {
          "correct": "B — initial drop is $16\\text{ m}$ once, then each bounce goes up and down: $16 + 2 \\cdot \\frac{4}{1 - 1/4} = 16 + \\frac{32}{3} = 26\\tfrac{2}{3}\\text{ m}$.",
          "distractors": [
            "A — forgot to double the bounces.",
            "D — doubled the initial drop too."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-7",
      "subject": "Math",
      "topic": "Logs & Powers",
      "difficulty": "easy",
      "isMock": true,
      "question": {
        "ru": "Вычислите: $\\log_8(32) + \\log_{27}(9)$.",
        "mix": "Evaluate: $\\log_8(32) + \\log_{27}(9)$.",
        "en": "Evaluate: $\\log_8(32) + \\log_{27}(9)$."
      },
      "options": {
        "ru": [
          "A) $5/3$",
          "B) $2$",
          "C) $7/3$",
          "D) $8/3$",
          "E) $3$"
        ],
        "mix": [
          "A) $5/3$",
          "B) $2$",
          "C) $7/3$",
          "D) $8/3$",
          "E) $3$"
        ],
        "en": [
          "A) $5/3$",
          "B) $2$",
          "C) $7/3$",
          "D) $8/3$",
          "E) $3$"
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "ru": {
          "correct": "C — $\\log_{2^3}(2^5) = \\frac{5}{3}$ и $\\log_{3^3}(3^2) = \\frac{2}{3}$. Сумма: $\\frac{5}{3} + \\frac{2}{3} = \\frac{7}{3}$.",
          "distractors": [
            "B, D — перепутали показатели основания и числа под логарифмом."
          ]
        },
        "mix": {
          "correct": "C — $\\frac{5}{3} + \\frac{2}{3} = \\frac{7}{3}$.",
          "distractors": [
            "B, D — ошибки при выносе степеней."
          ]
        },
        "en": {
          "correct": "C — $\\log_{2^3}(2^5) + \\log_{3^3}(3^2) = \\frac{5}{3} + \\frac{2}{3} = \\frac{7}{3}$.",
          "distractors": [
            "B, D — inverted the base and argument exponents."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-8",
      "subject": "Math",
      "topic": "Logs & Powers",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Решите уравнение: $\\log_2(\\log_3(x - 1)) = 1$.",
        "mix": "Solve for $x$: $\\log_2(\\log_3(x - 1)) = 1$.",
        "en": "Solve for $x$: $\\log_2(\\log_3(x - 1)) = 1$."
      },
      "options": {
        "ru": [
          "A) 4",
          "B) 7",
          "C) 8",
          "D) 9",
          "E) 10"
        ],
        "mix": [
          "A) 4",
          "B) 7",
          "C) 8",
          "D) 9",
          "E) 10"
        ],
        "en": [
          "A) 4",
          "B) 7",
          "C) 8",
          "D) 9",
          "E) 10"
        ]
      },
      "correctIndex": 4,
      "explanation": {
        "ru": {
          "correct": "E — раскручиваем снаружи внутрь: $\\log_3(x - 1) = 2^1 = 2 \\implies x - 1 = 3^2 = 9 \\implies x = 10$.",
          "distractors": [
            "D — забыли прибавить $+1$ к $9$."
          ]
        },
        "mix": {
          "correct": "E — $\\log_3(x-1) = 2 \\implies x - 1 = 9 \\implies x = 10$.",
          "distractors": [
            "D — забыли $+1$."
          ]
        },
        "en": {
          "correct": "E — working outside-in: $\\log_3(x - 1) = 2^1 = 2 \\implies x - 1 = 3^2 = 9 \\implies x = 10$.",
          "distractors": [
            "D — forgot to add $1$ to $9$."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-9",
      "subject": "Math",
      "topic": "Logs & Powers",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Решите уравнение: $3^{x+2} - 3^x = 72$.",
        "mix": "Solve for $x$: $3^{x+2} - 3^x = 72$.",
        "en": "Solve for $x$: $3^{x+2} - 3^x = 72$."
      },
      "options": {
        "ru": [
          "A) 2",
          "B) 1",
          "C) 3",
          "D) 4",
          "E) 9"
        ],
        "mix": [
          "A) 2",
          "B) 1",
          "C) 3",
          "D) 4",
          "E) 9"
        ],
        "en": [
          "A) 2",
          "B) 1",
          "C) 3",
          "D) 4",
          "E) 9"
        ]
      },
      "correctIndex": 0,
      "explanation": {
        "ru": {
          "correct": "A — выносим меньшую степень $3^x$: $3^x(3^2 - 1) = 72 \\implies 8 \\cdot 3^x = 72 \\implies 3^x = 9 \\implies x = 2$.",
          "distractors": [
            "E — это значение $3^x = 9$, а не $x$."
          ]
        },
        "mix": {
          "correct": "A — $3^x(9-1) = 72 \\implies 3^x = 9 \\implies x = 2$.",
          "distractors": [
            "E — нашли $3^x$ вместо $x$."
          ]
        },
        "en": {
          "correct": "A — factor $3^x$: $3^x(3^2 - 1) = 72 \\implies 8 \\cdot 3^x = 72 \\implies 3^x = 9 \\implies x = 2$.",
          "distractors": [
            "E — that is $3^x$, not $x$."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-10",
      "subject": "Math",
      "topic": "Logs & Powers",
      "difficulty": "medium",
      "isMock": true,
      "question": {
        "ru": "Решите уравнение: $\\log_2(x - 1) + \\log_2(x + 1) = 3$.",
        "mix": "Solve for $x$: $\\log_2(x - 1) + \\log_2(x + 1) = 3$.",
        "en": "Solve for $x$: $\\log_2(x - 1) + \\log_2(x + 1) = 3$."
      },
      "options": {
        "ru": [
          "A) $-3$ и $3$",
          "B) только $3$",
          "C) только $2$",
          "D) только $4$",
          "E) нет решений"
        ],
        "mix": [
          "A) $-3$ and $3$",
          "B) $3$ only",
          "C) $2$ only",
          "D) $4$ only",
          "E) no real solutions"
        ],
        "en": [
          "A) $-3$ and $3$",
          "B) $3$ only",
          "C) $2$ only",
          "D) $4$ only",
          "E) no real solutions"
        ]
      },
      "correctIndex": 1,
      "explanation": {
        "ru": {
          "correct": "B — ОДЗ исходного уравнения: $x - 1 > 0 \\implies x > 1$. После объединения: $\\log_2(x^2 - 1) = 3 \\implies x^2 - 1 = 8 \\implies x = \\pm 3$. Корень $-3$ не проходит по ОДЗ!",
          "distractors": [
            "A — забыли проверить ОДЗ исходных логарифмов!"
          ]
        },
        "mix": {
          "correct": "B — $x^2 - 1 = 8 \\implies x = \\pm 3$, но $x = -3$ нарушает ОДЗ $x > 1$. Ответ: $3$ only.",
          "distractors": [
            "A — забыли ОДЗ."
          ]
        },
        "en": {
          "correct": "B — domain requires $x > 1$. Combining logs gives $x^2 - 1 = 8 \\implies x = \\pm 3$, so $x = -3$ is rejected.",
          "distractors": [
            "A — forgot to check the domain $x - 1 > 0$."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-11",
      "subject": "Math",
      "topic": "Logs & Powers",
      "difficulty": "hard",
      "isMock": true,
      "question": {
        "ru": "Найдите сумму всех корней уравнения: $2^{2x} - 6 \\cdot 2^x + 8 = 0$.",
        "mix": "Find the sum of all real solutions to $2^{2x} - 6 \\cdot 2^x + 8 = 0$.",
        "en": "Find the sum of all real solutions to $2^{2x} - 6 \\cdot 2^x + 8 = 0$."
      },
      "options": {
        "ru": [
          "A) 2",
          "B) 6",
          "C) 4",
          "D) 3",
          "E) 8"
        ],
        "mix": [
          "A) 2",
          "B) 6",
          "C) 4",
          "D) 3",
          "E) 8"
        ],
        "en": [
          "A) 2",
          "B) 6",
          "C) 4",
          "D) 3",
          "E) 8"
        ]
      },
      "correctIndex": 3,
      "explanation": {
        "ru": {
          "correct": "D — замена $t = 2^x > 0$: $t^2 - 6t + 8 = 0 \\implies t_1 = 2, t_2 = 4$. Тогда $2^x = 2 \\implies x_1 = 1$ и $2^x = 4 \\implies x_2 = 2$. Сумма корней: $1 + 2 = 3$.",
          "distractors": [
            "B — это сумма $t_1 + t_2 = 6$ (по теореме Виета для $t$), а не $x_1 + x_2 = 3$!"
          ]
        },
        "mix": {
          "correct": "D — $t^2 - 6t + 8 = 0 \\implies t = 2, 4 \\implies x = 1, 2$. Сумма $1 + 2 = 3$.",
          "distractors": [
            "B — сумма $t$ по Виету ($6$) вместо суммы $x$ ($3$)."
          ]
        },
        "en": {
          "correct": "D — let $t = 2^x > 0$: $t^2 - 6t + 8 = 0 \\implies t = 2$ or $4$, giving $x = 1$ or $2$. Sum: $1 + 2 = 3$.",
          "distractors": [
            "B — that is the sum of $t$ ($6$), not of $x$ ($3$)."
          ]
        }
      }
    },
    {
      "id": "w2-q-m-12",
      "subject": "Math",
      "topic": "Logs & Powers",
      "difficulty": "medium",
      "isMock": false,
      "question": {
        "ru": "Упростите: $\\log_3(5) \\cdot \\log_5(27)$.",
        "mix": "Simplify: $\\log_3(5) \\cdot \\log_5(27)$.",
        "en": "Simplify: $\\log_3(5) \\cdot \\log_5(27)$."
      },
      "options": {
        "ru": [
          "A) 1",
          "B) 2",
          "C) 3",
          "D) 5",
          "E) 9"
        ],
        "mix": [
          "A) 1",
          "B) 2",
          "C) 3",
          "D) 5",
          "E) 9"
        ],
        "en": [
          "A) 1",
          "B) 2",
          "C) 3",
          "D) 5",
          "E) 9"
        ]
      },
      "correctIndex": 2,
      "explanation": {
        "ru": {
          "correct": "C — по формуле перехода к новому основанию $\\log_3(5) \\cdot \\log_5(3^3) = 3 \\cdot \\log_3(5) \\cdot \\log_5(3) = 3 \\cdot 1 = 3$.",
          "distractors": [
            "A — забыли степень $27 = 3^3$."
          ]
        },
        "mix": {
          "correct": "C — $\\log_3(5) \\cdot 3\\log_5(3) = 3$.",
          "distractors": [
            "A — потеряли показатель $3$."
          ]
        },
        "en": {
          "correct": "C — by change of base, $\\log_3(5) \\cdot \\log_5(3^3) = 3 \\cdot \\log_3(5) \\cdot \\log_5(3) = 3$.",
          "distractors": [
            "A — missed the exponent $27 = 3^3$."
          ]
        }
      }
    }
  );
})();
