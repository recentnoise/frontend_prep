/* ============================================================
   data/week3-v2.js — Неделя 3: Причинность, выборка, логика, ОДЗ и геометрия
   Полная 3-язычная версия (ru / mix / en) с подробными примерами.
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= LESSONS (WEEK 3) =================
  D.lessons.push(
    {
      id: "w3-ct-1",
      subject: "CT",
      topic: "Causal Flaws",
      title: {
        ru: "Неделя 3: Корреляция ≠ Причинность и обратная причинность",
        mix: "Неделя 3: Корреляция ≠ Причинность (Causal Flaws)",
        en: "Week 3: Correlation ≠ Causation and Reverse Causation"
      },
      readTime: "8 мин",
      summary: {
        ru: "Три главные ошибки в причинно-следственных связях: совпадение во времени (post hoc), перевёрнутая стрелка и скрытая третья переменная.",
        mix: "Три главные ошибки в причинно-следственных связях: post hoc, reverse causation и third factor.",
        en: "Three core causal reasoning flaws: post hoc fallacy, reverse causation, and hidden third variables."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Три классических сбоя логики",
            mix: "1. Три классических сбоя логики (Causal Flaws)",
            en: "1. Three Classic Causal Flaws"
          },
          content: {
            ru: "<p>Если два события $A$ и $B$ происходят вместе или одно за другим, это ещё <strong>НЕ доказывает</strong>, что $A$ вызвало $B$. На экзамене проверяют три ошибки:</p>" +
                "<ol>" +
                "<li><strong>После — не значит вследствие (Post hoc):</strong> «Надел красную футболку → команда победила». События просто совпали во времени.</li>" +
                "<li><strong>Обратная причинность (Reverse causation):</strong> автор утверждает $A \\to B$, а на самом деле $B \\to A$. Например: «У шахматистов отличная концентрация → значит, шахматы развивают концентрацию». Наоборот: усидчивые дети чаще сами записываются в шахматный клуб!</li>" +
                "<li><strong>Скрытая третья переменная (Common cause / Third factor):</strong> существует фактор $C$, который вызывает и $A$, и $B$. Например: «Летом растут продажи мороженого и число утоплений» — причина обоих явлений в жаркой погоде, а не в мороженом.</li>" +
                "</ol>",
            mix: "<p>Если два события $A$ и $B$ происходят вместе или одно за другим, это ещё <strong>НЕ доказывает</strong>, что $A$ вызвало $B$:</p>" +
                "<ol>" +
                "<li><strong>Post hoc ergo propter hoc:</strong> «Надел красную футболку → команда победила». Простое совпадение во времени.</li>" +
                "<li><strong>Reverse causation:</strong> автор утверждает $A \\to B$, хотя реально $B \\to A$. Пример: «Шахматисты лучше концентрируются → шахматы учат концентрации». Возможно, усидчивые дети сами чаще выбирают шахматы.</li>" +
                "<li><strong>Common cause / Third factor:</strong> скрытый фактор $C$ вызывает сразу и $A$, и $B$ (жара вызывает и рост продаж мороженого, и рост числа купающихся).</li>" +
                "</ol>",
            en: "<p>If two events $A$ and $B$ occur together or one follows the other, this does <strong>NOT prove</strong> that $A$ caused $B$. Admissions tests focus on three flaws:</p>" +
                "<ol>" +
                "<li><strong>Post hoc fallacy:</strong> assuming that because $B$ happened after $A$, $A$ must have caused $B$.</li>" +
                "<li><strong>Reverse causation:</strong> mistaking the effect for the cause ($B \\to A$ instead of $A \\to B$). For example, calm and focused students may choose to join a chess club rather than chess creating their focus.</li>" +
                "<li><strong>Hidden third variable (Common cause):</strong> an unmentioned factor $C$ drives both $A$ and $B$ (e.g., hot weather increases both ice cream sales and swimming accidents).</li>" +
                "</ol>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "2. Ловушка слишком категоричного вывода",
            mix: "2. Ловушка абсолютных слов (cannot / no effect)",
            en: "2. The Extreme-Claim Trap"
          },
          content: {
            ru: "<p>Если в варианте ответа написано: <em>«X вообще не может влиять на Y»</em> — это почти всегда ловушка! Критика в тесте не доказывает, что связь равна нулю; она аккуратно показывает, что <strong>связь может объясняться другой причиной</strong> (<em>может не быть причинной</em>).</p>",
            mix: "<p>Если в варианте ответа написано <em>«X cannot possibly have any effect on Y»</em> — это почти всегда ловушка! Правильная критика звучит мягче: <strong>«the link may not be causal»</strong> (связь может объясняться другим фактором).</p>",
            en: "<p>An option claiming <em>'X cannot possibly have any effect on Y'</em> is almost always a trap. Valid criticism does not prove zero effect; it shows that <strong>the observed link may be explained by another factor</strong> (<em>may not be causal</em>).</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Разобранные примеры и алгоритм за 15 секунд",
            mix: "3. Разобранные примеры и алгоритм за 15 секунд",
            en: "3. Worked Examples & 15-Second Checklist"
          },
          content: {
            ru: "<p><strong>Пример 1 (Обратная причинность):</strong> «Сотрудники, посещающие утреннюю йогу в офисе, реже жалуются на стресс. Значит, йога снижает стресс».</p>" +
                "<p><em>Разбор:</em> Возможно, на йогу приходят именно те сотрудники, у которых изначально меньше авралов и ниже стресс (стрелка направлена в обратную сторону).</p>" +
                "<p><strong>Разбор вариантов (A–D):</strong> A) «Post hoc» — ловушка: здесь нет утверждения «после ⇒ вследствие», сравниваются две группы; B) «Reverse causation / самоотбор» — <strong>верно</strong>: на йогу с большей вероятностью записываются менее загруженные сотрудники, и стресс у них от природы ниже; C) «Малая выборка» — ловушка: число сотрудников не при чём, дело в направлении стрелки; D) «Wrong level of analysis» — ловушка: вывод делается о группах сотрудников, а не об одном случае.</p>" +
                "<p><strong>Пример 2 (Третья переменная):</strong> «В районах с большим числом кофеен выше зарплаты. Значит, открытие кофеен повышает доходы жителей».</p>" +
                "<p><em>Разбор:</em> Богатые районы с дорогими офисами привлекают и высокооплачиваемых специалистов, и сети кофеен. Общий фактор — экономический уровень района.</p>" +
                "<p><strong>Алгоритм:</strong> увидел связку «A и B растут вместе → A вызывает B» — сразу ищи в ответах либо <strong>B вызывает A</strong>, либо <strong>фактор C, вызывающий оба</strong>.</p>",
            mix: "<p><strong>Пример 1 (Reverse causation):</strong> «Employees who attend office yoga report lower stress → yoga reduces stress».</p>" +
                "<p><em>Разбор:</em> Возможно, сотрудники с меньшей нагрузкой просто имеют время и силы ходить на занятия.</p>" +
                "<p><strong>Разбор вариантов (A–D):</strong> A) Post hoc — ловушка (две группы, а не порядок событий); B) Reverse causation / self-selection — <strong>верно</strong>: менее загруженные сотрудники сами идут на йогу; C) малая выборка — ловушка; D) wrong level — ловушка (данные о группах).</p>" +
                "<p><strong>Пример 2 (Third factor):</strong> «Cities with more coffee shops have higher average incomes → coffee shops boost incomes».</p>" +
                "<p><em>Разбор:</em> Wealthier cities attract both high-paying jobs and cafés — экономическое благополучие является третьей переменной.</p>" +
                "<p><strong>Алгоритм:</strong> увидел связку «A и B растут вместе → A вызывает B» — ищи либо <strong>B → A</strong>, либо <strong>C → (A и B)</strong>.</p>",
            en: "<p><strong>Example 1 (Reverse causation):</strong> 'Employees attending workplace yoga report lower stress, so yoga reduces stress.'</p>" +
                "<p><em>Analysis:</em> Less stressed employees with lighter workloads may simply have more time and energy to attend yoga.</p>" +
                "<p><strong>Option breakdown (A–D):</strong> A) 'post hoc' — a trap: two groups are compared, not a time sequence; B) 'reverse causation / self-selection' — <strong>right</strong>: less busy employees choose yoga and already have lower stress; C) 'small sample' — a trap: the number of employees is irrelevant; D) 'wrong level of analysis' — a trap: the claim is about groups, not a single case.</p>" +
                "<p><strong>Example 2 (Third variable):</strong> 'Cities with more cafés have higher household incomes, so opening cafés raises incomes.'</p>" +
                "<p><em>Analysis:</em> Economic prosperity attracts both higher-paying employers and more cafés.</p>" +
                "<p><strong>Checklist:</strong> whenever an argument jumps from correlation to causation, check for <strong>B → A</strong> or a common cause <strong>C → (A and B)</strong>.</p>"
          }
        }
      ]
    },
    {
      id: "w3-ct-2",
      subject: "CT",
      topic: "Sampling & Controls",
      title: {
        ru: "Неделя 3: Смещение выборки и контрольная группа",
        mix: "Неделя 3: Смещение выборки (Sampling Bias) и Control Group",
        en: "Week 3: Sampling Bias and Control Groups"
      },
      readTime: "8 мин",
      summary: {
        ru: "Почему огромное исследование по желанию участников хуже маленькой случайной лотереи, и зачем нужна контрольная группа.",
        mix: "Почему большое исследование с self-selection хуже маленькой лотереи (RCT), и зачем нужна control group.",
        en: "Why a large volunteer study is weaker than a small randomised trial, and why control groups are essential."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Три главные ошибки в исследованиях",
            mix: "1. Три главные ошибки: Selection Bias, No Control Group и отбор по показателю",
            en: "1. Three Major Study Flaws"
          },
          content: {
            ru: "<ol>" +
                "<li><strong>Смещение выборки / самоотбор (Selection Bias):</strong> когда люди или школы <em>сами выбирают</em> участвовать в программе, сравниваемые группы изначально не равны. Например, добровольные курсы выбирают самые мотивированные ученики — их оценки выросли бы и без курсов.</li>" +
                "<li><strong>Отсутствие контрольной группы (No Control Group):</strong> «50 человек с простудой пили травяной чай, и через неделю 42 выздоровели — значит, чай лечит простуду». Мы не знаем, сколько людей выздоровели бы за неделю <strong>сами по себе без чая</strong>!</li>" +
                "<li><strong>Группы, отобранные по экстремальному показателю:</strong> фонари поставили на 10 <em>самых криминальных</em> улиц и сравнили с 10 тихими. Группы различались <em>до</em> вмешательства: на самых криминальных улицах краж могло упасть и без фонарей (усиленное патрулирование, естественное снижение). Нельзя сравнивать группу, отобранную по уже известному экстремальному показателю, с «спокойной» группой без случайного распределения.</li>" +
                "</ol>",
            mix: "<ol>" +
                "<li><strong>Selection Bias / Self-selection:</strong> если участники сами записываются на программу, группы изначально не равны (добровольцы более мотивированы).</li>" +
                "<li><strong>Missing Control Group:</strong> «50 человек с болью в спине делали растяжку, 42 стало легче через 3 недели». Мы не знаем, сколько человек поправились бы <strong>без всякой растяжки</strong>.</li>" +
                "<li><strong>Отбор по экстремальному показателю:</strong> фонари — на 10 самых криминальных улицах vs 10 тихих. Группы были неравны <em>до</em> вмешательства: на криминальных улицах кражи могли упасть сами. Group selected by an extreme indicator cannot be fairly compared with a calm one without random assignment.</li>" +
                "</ol>",
            en: "<ol>" +
                "<li><strong>Selection Bias / Self-selection:</strong> when participants choose whether to join a programme, the groups differ from the start (e.g., volunteers are already more motivated or healthier).</li>" +
                "<li><strong>Missing Control Group:</strong> '50 people with mild knee pain tried a stretch, and 42 improved after three weeks.' Without a control group, we do not know how many would have recovered naturally over three weeks.</li>" +
                "<li><strong>Groups selected by an extreme indicator:</strong> lamps were installed on the 10 <em>most crime-ridden</em> streets and compared with 10 quiet ones. The groups differed BEFORE the intervention — thefts on the worst streets could fall on their own. A group selected by an already-known extreme indicator cannot be fairly compared with a calm one without random assignment.</li>" +
                "</ol>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "2. Ловушка большого числа (Sample Size Trap)",
            mix: "2. Ловушка большого числа (Sample Size Trap)",
            en: "2. The Large-Sample Trap"
          },
          content: {
            ru: "<p>В тесте часто сравнивают два исследования: <strong>Исследование A</strong> (500 школ, сами вызвались участвовать) и <strong>Исследование B</strong> (40 школ, выбраны случайной лотереей). <strong>Надёжнее Исследование B!</strong> Огромный размер выборки не исправляет ошибку самоотбора.</p>",
            mix: "<p>Если сравнивают Study A (500 школ, <em>volunteered</em>) и Study B (40 школ, <em>random lottery</em>), <strong>надёжнее Study B</strong>! Огромная выборка не исправляет self-selection bias.</p>",
            en: "<p>When comparing Study A (500 volunteer schools) with Study B (40 schools assigned by random lottery), <strong>Study B is more reliable</strong>. A massive sample size cannot cure self-selection bias.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Разобранные примеры (больницы и опросы)",
            mix: "3. Разобранные примеры (больницы и опросы)",
            en: "3. Worked Examples"
          },
          content: {
            ru: "<p><strong>Пример 1 (Больница vs Клиника):</strong> В крупном медцентре осложнения возникают в 14% операций, а в маленькой районной клинике — только в 2%. Вывод «в медцентре опаснее оперироваться» неверен, если медцентр берёт самые тяжёлые экстренные случаи, а клиника — только лёгкие плановые процедуры.</p>" +
                "<p><strong>Пример 2 (Опрос в журнале):</strong> Журнал провёл опрос читателей и заявил, что «90% населения поддерживают налог на пластик». Ошибка: читатели одного журнала не отражают всё население страны (<em>нерепрезентативная выборка</em>).</p>" +
                "<p><strong>Пример 3 (Числовое сравнение долей):</strong> 42 из 50 = $84\\%$, а 52 из 60 ≈ $87\\%$ — обе доли «высокие», но сама по себе большая доля не доказывает эффективность. Сравнивай так: (1) переведи обе группы в <strong>проценты</strong>; (2) сверь с <strong>базой</strong> — сколько поправилось бы само, без растяжки или имбиря (лёгкие боли и простуды часто проходят за те же недели); (3) учти <strong>тяжесть случаев</strong>: 14% против 2% — не «в 7 раз хуже», если знаменатели и тяжесть разные. Вывод: $84\\%$ — это много, но не доказательство.</p>",
            mix: "<p><strong>Пример 1 (Medical centre vs Clinic):</strong> В крупном центре 14% осложнений, в маленькой клинике 2%. Объяснение: центр берёт тяжёлых пациентов (<em>high-risk cases</em>), а не хуже лечит.</p>" +
                "<p><strong>Пример 2 (Magazine poll):</strong> Опрос читателей эко-журнала нельзя переносить на всё население страны (<em>unrepresentative sample</em>).</p>" +
                "<p><strong>Пример 3 (Числовое сравнение долей):</strong> 42 из 50 = $84\\%$, 52 из 60 ≈ $87\\%$. Алгоритм: (1) переведи в проценты; (2) сверь с baseline (сколько поправилось бы само); (3) учти тяжесть случаев (14% vs 2% — не «в 7 раз хуже» при разных знаменателях). Big share ≠ proof.</p>",
            en: "<p><strong>Example 1 (Hospital vs Clinic):</strong> A regional hospital has a 14% complication rate versus 2% at a small clinic. The hospital is not necessarily less safe if it handles complex, high-risk emergencies while the clinic only performs minor routine procedures.</p>" +
                "<p><strong>Example 2 (Reader poll):</strong> A magazine survey of its own subscribers cannot be generalised to the entire population because the sample is self-selected and unrepresentative.</p>" +
                "<p><strong>Example 3 (Comparing shares numerically):</strong> 42 out of 50 = $84\\%$, and 52 out of 60 ≈ $87\\%$ — both shares look high, but a big share alone proves nothing. The algorithm: (1) convert both groups to <strong>percentages</strong>; (2) check them against a <strong>baseline</strong> — how many would have recovered on their own (mild aches and colds often pass within the same weeks); (3) account for <strong>case severity</strong>: 14% versus 2% is not 'seven times worse' when the denominators and the severity differ. So $84\\%$ is a lot, but not proof.</p>"
          }
        }
      ]
    },
    {
      id: "w3-ct-3",
      subject: "CT",
      topic: "Formal Logic",
      title: {
        ru: "Неделя 3: Силлогизмы, круги Эйлера и пересечение множеств",
        mix: "Неделя 3: Силлогизмы (All / Some) и пересечение множеств",
        en: "Week 3: Syllogisms, Venn Diagrams and Set Overlap"
      },
      readTime: "6 мин",
      summary: {
        ru: "Бесплатные баллы на кругах Эйлера: «Все A — это B, некоторые B — это C», нарушение правил «Если A, то B» и минимальное пересечение групп.",
        mix: "Круги Эйлера для All/Some, опровержение правила «If A then B» и формула минимального пересечения множеств.",
        en: "Venn diagrams for All/Some statements, falsifying 'If A then B' rules, and minimum set overlap."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Три железных закона формальной логики",
            mix: "1. Три железных закона формальной логики",
            en: "1. Three Iron Rules of Formal Logic"
          },
          content: {
            ru: "<ol>" +
                "<li><strong>Круги Эйлера:</strong> если <em>«Все A являются B»</em> (круг A полностью внутри круга B) и <em>«Некоторые B являются C»</em> (круг C задевает круг B), то круг C <strong>НЕ обязан</strong> пересекать круг A! Вывод «Некоторые A являются C» — <strong>НЕВЕРЕН</strong>.</li>" +
                "<li><strong>Опровержение правила «Если A, то B»:</strong> правило <em>«Если прозвучит сирена (A), все выходят из здания (B)»</em> нарушается ровно в <strong>одном</strong> случае — когда <strong>A произошло, а B не выполнено</strong> (сирена прозвучала, но кто-то остался внутри). Если сирены не было, правило не нарушено, что бы люди ни делали!</li>" +
                "<li><strong>Минимальное пересечение множеств:</strong> если всего $N$ человек, минимум $a$ занимаются первым делом и минимум $b$ — вторым, то обоими делами гарантированно занимаются минимум:<br>$$\\text{Min}(A \\cap B) = \\max(0,\\; a + b - N)$$<br>Отсечка $\\max(0, \\ldots)$ нужна при $a + b < N$: отрицательного «минимума» не бывает — пересечение просто может быть пустым.</li>" +
                "</ol>",
            mix: "<ol>" +
                "<li><strong>Круги Эйлера:</strong> если <em>All A are B</em> и <em>Some B are C</em>, круг C <strong>НЕ обязан</strong> касаться A. Вывод <em>Some A are C</em> — неверен.</li>" +
                "<li><strong>Правило «If A, then B»:</strong> нарушается ТОЛЬКО когда <strong>A = True и B = False</strong>. Если A не произошло, правило не нарушено.</li>" +
                "<li><strong>Минимальное пересечение:</strong> $$\\text{Min}(A \\cap B) = \\max(0,\\; |A| + |B| - \\text{Total})$$ — если сумма меньше Total, пересечение может быть пустым (0).</li>" +
                "</ol>",
            en: "<ol>" +
                "<li><strong>Venn Diagrams:</strong> if <em>All A are B</em> and <em>Some B are C</em>, circle C does <strong>NOT</strong> have to overlap circle A. Therefore, <em>'Some A are C'</em> does not follow.</li>" +
                "<li><strong>Conditional Rule ('If A, then B'):</strong> the rule is broken in ONLY one situation: when <strong>A occurs and B does not occur</strong>.</li>" +
                "<li><strong>Minimum Overlap:</strong> given total size $N$ with at least $a$ in group A and at least $b$ in group B, the minimum number in both is:<br>$$\\text{Min}(A \\cap B) = \\max(0,\\; a + b - N)$$<br>The $\\max(0, \\ldots)$ clamp matters when $a + b < N$: a negative 'minimum' only means the overlap may be empty.</li>" +
                "</ol>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "2. Ловушка «Минимум» (At least) вместо «Ровно» (Exactly)",
            mix: "2. Ловушка «At least» vs «Exactly» vs «At most»",
            en: "2. 'At least' vs 'Exactly' vs 'At most'"
          },
          content: {
            ru: "<p>Пусть в клубе 15 человек: 9 играют в шахматы, 10 — в теннис. По формуле $9 + 10 - 15 = 4$. Правильный вывод: <strong>«Минимум 4 человека (at least 4) играют и в то, и в другое»</strong>, а НЕ «ровно 4»! Ведь в оба кружка могут ходить и все 9 шахматистов.</p>",
            mix: "<p>Если в клубе 15 человек (9 шахматы, 10 теннис), $9 + 10 - 15 = 4$. Ответ всегда <strong>«at least 4»</strong>, а не <em>«exactly 4»</em> (ведь пересекаться могут и 5, и 9 человек).</p>",
            en: "<p>If a 15-member club has 9 chess players and 10 tennis players, $9 + 10 - 15 = 4$. The guaranteed conclusion is <strong>'at least 4'</strong>, never <em>'exactly 4'</em>, because up to 9 members could play both.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Разобранный пример с контрапозитивом",
            mix: "3. Разобранный пример (Contrapositive)",
            en: "3. Worked Example: The Contrapositive"
          },
          content: {
            ru: "<p><strong>Утверждение:</strong> «Все участники школьной команды дебатов учатся в 10 классе» ($\\text{Дебаты} \\to \\text{10 класс}$).</p>" +
                "<p>Что следует железно? <strong>Ни один участник команды дебатов не учится в 11 классе</strong> (раз все они в 10-м!). А вот утверждение «Все десятиклассники в команде дебатов» — ложно, так как стрелка работает только в одну сторону.</p>",
            mix: "<p><strong>Утверждение:</strong> «Every member of the debate team is in Grade 10».</p>" +
                "<p>Железный вывод: <strong>No member of the debate team is in Grade 11</strong>. А вот <em>All Grade 10 students are on the debate team</em> — ошибка обращения стрелки.</p>",
            en: "<p><strong>Statement:</strong> 'Every member of the debate team is in Grade 10.'</p>" +
                "<p>Valid deduction: <strong>No member of the debate team is in Grade 11</strong>. Invalid reversal: <em>'All Grade 10 students are on the debate team'</em>.</p>"
          }
        }
      ]
    },
    {
      id: "w3-ct-4",
      subject: "CT",
      topic: "Logic Puzzles",
      title: {
        ru: "Неделя 3: Таблицы исключений и «Рыцари и лжецы»",
        mix: "Неделя 3: Logic Grids и «Рыцари и лжецы» (Knights & Knaves)",
        en: "Week 3: Logic Grids and Truth-Tellers vs Liars"
      },
      readTime: "9 мин",
      summary: {
        ru: "Как решать головоломки на правду/ложь и рассадку без путаницы в голове за 60 секунд.",
        mix: "Быстрый перебор гипотез в Knights & Knaves и мини-таблицы для Logic Grids.",
        en: "Solving truth-teller puzzles via hypothesis testing and grid-elimination in under 60 seconds."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Два типа логических головоломок",
            mix: "1. Два типа головоломок на экзамене",
            en: "1. Two Types of Exam Logic Puzzles"
          },
          content: {
            ru: "<ol>" +
                "<li><strong>Правда и ложь:</strong> каждый человек либо всегда говорит правду (П), либо всегда врёт (Л). Если человек Л говорит: «И Амир, и Дана оба врут», значит на самом деле <strong>хотя бы один</strong> из них говорит правду (не обязательно оба!). <strong>Поиск противоречащей пары:</strong> если по условию правду говорит <strong>ровно один</strong>, а трое лгут, сначала найди два высказывания, которые не могут быть ложными одновременно (например, «Это сделал Ерлан» и «Бекжан лжёт»). В такой паре правдив ровно один — значит, при условии «ровно одна правда» <strong>все остальные гарантированно лгут</strong>, и их ложь можно читать напрямую.</li>" +
                "<li><strong>Распределение / порядок (Logic Grid):</strong> 4–5 человек и 4–5 предметов или мест на полке с условиями «ни то, ни другое», «выше, чем…», «не рядом с…». Порядок решается цепочкой $A > B > C$ с якорями позиций — правило и пример в разделе 4.</li>" +
                "</ol>",
            mix: "<ol>" +
                "<li><strong>Knights & Knaves (Правда и ложь):</strong> отрицание фразы «A and B are both lying» означает «хотя бы один из них говорит правду» (не обязательно оба!). <strong>Contradictory pair:</strong> если <em>exactly one</em> говорит правду, а трое лгут — сначала найди пару высказываний, которые не могут быть ложными вместе («Erlan did it» vs «Bekzhan is lying»): правда гарантированно внутри пары, значит <strong>остальные точно лгут</strong>.</li>" +
                "<li><strong>Logic Grids & Ordering:</strong> задачи с условиями <em>neither ... nor ...</em> и порядком объектов. Порядок — цепочкой $A > B > C$ с якорями позиций (правило и пример — в разделе 4).</li>" +
                "</ol>",
            en: "<ol>" +
                "<li><strong>Truth-Tellers and Liars:</strong> every speaker either always tells the truth or always lies. Note that the negation of 'Both A and B are lying' is 'At least one of A or B is telling the truth'. <strong>Contradictory-pair rule:</strong> when exactly one person tells the truth and three lie, first look for two statements that cannot both be false (for example 'Erlan did it' versus 'Bekzhan is lying'). The single truth-teller is inside that pair, so everyone else is <strong>guaranteed to be lying</strong> — and their lies can be read directly.</li>" +
                "<li><strong>Logic Grids & Ordering:</strong> matching 4–5 people to items or positions using <em>neither... nor...</em> clues. Ordering is solved as a chain $A > B > C$ with position anchors — rule and example in section 4.</li>" +
                "</ol>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Пошаговый пример «Рыцари и лжецы»",
            mix: "2. Пошаговый пример «Рыцари и лжецы»",
            en: "2. Worked Example: Truth-Tellers & Liars"
          },
          content: {
            ru: "<p>Али говорит: «Дана врёт». Дана говорит: «Тимур врёт». Тимур говорит: «Али и Дана оба врут». Кто говорит правду?</p>" +
                "<ul>" +
                "<li><strong>Гипотеза 1: Али говорит правду (П).</strong> Тогда Дана врёт (Л) → значит, Тимур говорит правду (П). Но Тимур сказал «Али и Дана оба врут», что противоречит тому, что Али (П)! Гипотеза 1 невозможна.</li>" +
                "<li><strong>Гипотеза 2: Али врёт (Л).</strong> Тогда Дана говорит правду (П) → значит, Тимур врёт (Л). Проверяем фразу Тимура: он врёт, что оба врут (и правда, Дана не врёт!). Всё сошлось! Ответ: <strong>только Дана</strong>.</li>" +
                "</ul>",
            mix: "<p>Ali: 'Dana is lying.' Dana: 'Timur is lying.' Timur: 'Ali and Dana are both lying.'</p>" +
                "<ul>" +
                "<li>Предположим, Ali = <strong>Truth</strong> → Dana = Lie → Timur = Truth → противоречие (Timur говорит, что Ali врёт).</li>" +
                "<li>Значит Ali = <strong>Lie</strong> → Dana = Truth → Timur = Lie. Противоречий нет! Ответ: <strong>Only Dana</strong>.</li>" +
                "</ul>",
            en: "<p>Ali: 'Dana is lying.' Dana: 'Timur is lying.' Timur: 'Ali and Dana are both lying.'</p>" +
                "<ul>" +
                "<li>Assume Ali = <strong>Truth</strong> → Dana = Lie → Timur = Truth → contradiction (Timur claims Ali is lying).</li>" +
                "<li>Therefore Ali = <strong>Lie</strong> → Dana = Truth → Timur = Lie. Consistent! Answer: <strong>Only Dana</strong>.</li>" +
                "</ul>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Не держи таблицу в голове",
            mix: "3. Рисуй мини-таблицу на полях",
            en: "3. Draw a Mini-Grid on Paper"
          },
          content: {
            ru: "<p>В задачах «Амир заказал не чай и не кофе…» за 5 секунд нарисуй на черновике сетку 4×4, вычеркни невозможные клетки и найди строку с единственным свободным вариантом (например, Белла не пьёт 3 напитка из 4 — значит, у неё точно 4-й). Никогда не решай цепочку в уме.</p>" +
                "<p><strong>Ловушка шире сеток:</strong> «не решай в уме» касается задач любого типа. Порядковую цепочку выписывай строкой $A > B > C$ с якорями позиций (правило и пример — в разделе 4); пересечение множеств рисуй двумя кругами и считай $\\max(0,\\; A + B - N)$; встречное движение — отрезком времени. Голова путает стрелки именно там, где можно нарисовать.</p>",
            mix: "<p>Для задач <em>neither ... nor ...</em> сразу нарисуй на полях таблицу 4×4 и ставь минусы. Ищи строку, где остался 1 вариант — она раскрутит всю таблицу.</p>" +
                "<p><strong>Не только сетки:</strong> цепочки выписывай строкой $A > B > C$ с якорями позиций, пересечения рисуй двумя кругами ($\\max(0,\\; A + B - N)$), встречное движение — отрезком времени. Не решай ничего в уме.</p>",
            en: "<p>For matching puzzles, immediately sketch a 4×4 grid with dashes for eliminated options. Start from the person with the most restrictions (e.g., 3 out of 4 drinks ruled out).</p>" +
                "<p><strong>The trap is wider than grids:</strong> never solve chains in your head either — write $A > B > C$ with position anchors on paper, draw two circles for set overlaps and compute $\\max(0,\\; A + B - N)$, and sketch a time segment for meeting problems. Heads tangle the arrows exactly where a drawing would help.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "4. Порядковые цепочки: правило $A > B > C$ и якоря позиций",
            mix: "4. Порядковые цепочки: $A > B > C$ и якоря позиций (ordering)",
            en: "4. Ordering Chains: the $A > B > C$ Rule and Position Anchors"
          },
          content: {
            ru: "<p>Задачи «кто выше / раньше / глубже» решаются не сеткой, а <strong>цепочкой на черновике</strong>. Три инструмента:</p>" +
                "<ol>" +
                "<li><strong>Цепочка $A > B > C$:</strong> «A раньше B, B раньше C» выписывай строкой $A > B > C$ — каждая стрелка фиксирует строгий порядок. «Сразу перед», «прямо над» — это плотная пара (блок): D сразу перед E $\\implies$ блок DE занимает соседние места.</li>" +
                "<li><strong>Якорь-позиция:</strong> «самый низкий», «последний ($N$-й)», «самый верхний», «первый» прямо вписывают объект в место. «Не последний», «не первый» — запрещают место и сужают круг кандидатов.</li>" +
                "<li><strong>Связка цепочки с якорями:</strong> вопрос «кто последний?» отвечай исключением: чьё место уже занято цепочкой или запрещено якорем — тот не последний.</li>" +
                "</ol>" +
                "<p><strong>Разобранный пример (финиш — паттерн «цепочка + якорь»):</strong> Пять бегунов финишировали без ничьих. • B финишировал раньше C, но позже A. • D финишировал сразу перед E. • E не был последним. Кто финишировал последним (5-м)?</p>" +
                "<ol>" +
                "<li>Цепочка из первого условия: $A > B > C$ — перед C финишировали как минимум A и B, поэтому C — главный кандидат на последнее место.</li>" +
                "<li>Якорь «E не последний» вычёркивает E. Плотная пара DE: если бы D стал 5-м, E пришлось бы быть 6-м — невозможно; значит, D тоже не последний.</li>" +
                "<li>A и B по цепочке раньше C — тем более не последние. Остаётся только C: <strong>ответ — C</strong>. Проверка: порядок A, B, D, E, C удовлетворяет всем трём условиям.</li>" +
                "</ol>" +
                "<p><strong>Мини-пример (стопка книг — якорь «самый низкий»):</strong> История лежит прямо над Математикой (плотная пара); Биология — в самом низу, место 5 (якорь-позиция); Искусство выше Физики, но ниже Математики (звенья цепочки: Математика $>$ Искусство $>$ Физика). Якорь фиксирует Биологию, плотная пара и цепочка достраивают остальное единственно: 1 История, 2 Математика, 3 Искусство, 4 Физика, 5 Биология.</p>",
            mix: "<p>Порядковые задачи — это <strong>цепочка на черновике</strong>, а не сетка: «A раньше B, B раньше C» $\\implies A > B > C$; «сразу перед / прямо над» — плотная пара (блок DE); якоря «самый низкий / последний» фиксируют место, «не последний / не первый» запрещают его. Вопрос «кто последний?» отвечай исключением.</p>" +
                "<p><strong>Пример (финиш):</strong> $A > B > C$; блок DE; E не последний. D не может быть 5-м (тогда E был бы 6-м), A и B раньше C — значит, <strong>последний только C</strong> (порядок A, B, D, E, C проходит проверку).</p>" +
                "<p><strong>Мини-пример (стопка):</strong> якорь «Биология — место 5» + плотная пара «История прямо над Математикой» + цепочка «Математика $>$ Искусство $>$ Физика» дают единственный порядок: История, Математика, Искусство, Физика, Биология.</p>",
            en: "<p>Ordering puzzles are solved with a <strong>chain on scrap paper</strong>, not a grid: 'A before B, B before C' $\\implies A > B > C$; 'immediately before / directly above' is a tight pair (a block, like DE); anchors like 'the very bottom / last' fix a position, while 'not last / not first' rule one out. Answer 'who is last?' by elimination.</p>" +
                "<p><strong>Worked example (a race):</strong> $A > B > C$; the DE block; E was not last. D cannot be 5th (then E would be 6th), and A and B are ahead of C — so <strong>only C can be last</strong> (the order A, B, D, E, C satisfies all three clues).</p>" +
                "<p><strong>Mini-example (a book stack):</strong> the anchor 'Biology is 5th' plus the tight pair 'History directly above Math' and the chain 'Math $>$ Art $>$ Physics' force the unique order: History, Math, Art, Physics, Biology.</p>"
          }
        }
      ]
    },
    {
      id: "w3-math-1",
      subject: "Math",
      topic: "Inequalities & Modulus",
      title: {
        ru: "Неделя 3: Логарифмические неравенства (ОДЗ!) и модули",
        mix: "Неделя 3: Логарифмические неравенства (ОДЗ!) и модули",
        en: "Week 3: Logarithmic Inequalities (Domain!) and Modulus Equations"
      },
      readTime: "9 мин",
      summary: {
        ru: "Главная ловушка в математике: основание меньше 1 переворачивает знак, проверка ОДЗ и дискриминант в уравнениях с модулем. Плюс контраст с основанием a > 1, метод интервалов для дробных неравенств и счёт целых решений.",
        mix: "Основание логарифма меньше 1, пересечение с ОДЗ и проверка дискриминанта в |f(x)| = c; контраст с основанием a > 1, метод интервалов и счёт целых.",
        en: "Logarithmic base less than 1 flipping the inequality sign, strict domain checks, and discriminant checks for modulus equations — plus the base-above-1 contrast, the sign (interval) method for rational inequalities, and counting integer solutions."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Железный алгоритм для $\\log_a f(x) \\ge b$",
            mix: "1. Железный алгоритм для $\\log_a f(x) \\ge b$",
            en: "1. Three-Step Method for $\\log_a f(x) \\ge b$"
          },
          content: {
            ru: "<ol>" +
                "<li><strong>ОДЗ:</strong> аргумент логарифма всегда строго больше нуля: $f(x) > 0$.</li>" +
                "<li><strong>Знак неравенства:</strong><br>• если основание $a > 1$ — знак сохраняется;<br>• если $0 < a < 1$ (например, $\\frac{1}{2}$ или $\\frac{1}{3}$) — <strong>знак переворачивается</strong> на противоположный!</li>" +
                "<li><strong>Пересечение:</strong> обязательно пересеки полученный интервал с ОДЗ из шага 1!</li>" +
                "</ol>",
            mix: "<ol>" +
                "<li><strong>Domain (ОДЗ):</strong> $f(x) > 0$ (строго больше 0!).</li>" +
                "<li><strong>Sign rule:</strong> если $a > 1$ — знак сохраняется; если $0 < a < 1$ — <strong>знак переворачивается</strong>!</li>" +
                "<li><strong>Intersection:</strong> обязательно пересеки ответ с ОДЗ.</li>" +
                "</ol>",
            en: "<ol>" +
                "<li><strong>Domain:</strong> require $f(x) > 0$ (strictly positive).</li>" +
                "<li><strong>Inequality sign:</strong> keep the sign if $a > 1$; <strong>flip the sign</strong> if $0 < a < 1$ (e.g., $\\frac{1}{2}$ or $\\frac{1}{3}$).</li>" +
                "<li><strong>Intersect:</strong> combine the algebraic solution with the domain from step 1.</li>" +
                "</ol>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Три подробно разобранных примера",
            mix: "2. Три подробно разобранных примера",
            en: "2. Three Fully Worked Examples"
          },
          content: {
            ru: "<p><strong>Пример 1 (Неравенство с основанием $1/3$):</strong> Решить $\\log_{1/3}(x^2 - 2x) \\ge -1$.</p>" +
                "<ol>" +
                "<li>ОДЗ: $x^2 - 2x > 0 \\implies x(x - 2) > 0 \\implies x < 0$ или $x > 2$.</li>" +
                "<li>Основание $1/3 < 1$, переворачиваем знак: $x^2 - 2x \\le (1/3)^{-1} = 3 \\implies x^2 - 2x - 3 \\le 0 \\implies -1 \\le x \\le 3$.</li>" +
                "<li>Пересекаем $[-1; 3]$ с $( -\\infty; 0 ) \\cup (2; +\\infty)$: ответ <strong>$-1 \\le x < 0$ или $2 < x \\le 3$</strong>.</li>" +
                "</ol>" +
                "<p><strong>Пример 2 (Модуль и ловушка Виета):</strong> Найти сумму действительных корней $|x^2 - 5x + 4| = 4$.</p>" +
                "<ul>" +
                "<li>Случай 1: $x^2 - 5x + 4 = 4 \\implies x^2 - 5x = 0 \\implies x = 0, x = 5$ (сумма $5$).</li>" +
                "<li>Случай 2: $x^2 - 5x + 4 = -4 \\implies x^2 - 5x + 8 = 0$. Проверяем дискриминант: $\\Delta = 25 - 32 = -7 < 0$ — <strong>корней нет!</strong> Итоговая сумма: $5$.</li>" +
                "</ul>" +
                "<p><strong>Пример 3 (контраст: основание $2 > 1$ — знак сохраняется):</strong> Решите $\\log_2(x - 1) \\ge 1$.</p>" +
                "<ol>" +
                "<li>ОДЗ: $x - 1 > 0 \\implies x > 1$.</li>" +
                "<li>Основание $2 > 1$ — знак НЕ переворачивается: $x - 1 \\ge 2^1 = 2 \\implies x \\ge 3$.</li>" +
                "<li>Пересечение с ОДЗ: $x \\ge 3$ (условие $x > 1$ уже выполнено).</li>" +
                "</ol>" +
                "<p><em>Сравните с Примером 1:</em> алгоритм тот же, но при $a < 1$ знак переворачивается, а при $a > 1$ — сохраняется. Первое, что делаешь, — смотришь на основание!</p>",
            mix: "<p><strong>Пример 1:</strong> $\\log_{1/3}(x^2 - 2x) \\ge -1$.</p>" +
                "<p>ОДЗ: $x < 0$ или $x > 2$. Переворачиваем знак: $x^2 - 2x \\le 3 \\implies -1 \\le x \\le 3$. Пересечение: $-1 \\le x < 0$ или $2 < x \\le 3$.</p>" +
                "<p><strong>Пример 2:</strong> $|x^2 - 5x + 4| = 4$.</p>" +
                "<p>1) $x^2 - 5x = 0 \\implies x = 0, 5$. 2) $x^2 - 5x + 8 = 0 \\implies \\Delta = -7 < 0$ (корней нет!). Сумма корней = $5$.</p>" +
                "<p><strong>Пример 3 (контраст, основание $2 > 1$):</strong> $\\log_2(x-1) \\ge 1$. ОДЗ: $x > 1$. Основание $> 1$ — знак сохраняется: $x - 1 \\ge 2 \\implies x \\ge 3$. Пересечение с ОДЗ: $x \\ge 3$.</p>" +
                "<p><em>Ср. с Примером 1:</em> $a < 1$ — знак переворачивается, $a > 1$ — сохраняется.</p>",
            en: "<p><strong>Example 1:</strong> Solve $\\log_{1/3}(x^2 - 2x) \\ge -1$.</p>" +
                "<ol>" +
                "<li>Domain: $x^2 - 2x > 0 \\implies x < 0$ or $x > 2$.</li>" +
                "<li>Flip sign ($1/3 < 1$): $x^2 - 2x \\le 3 \\implies -1 \\le x \\le 3$.</li>" +
                "<li>Intersect: <strong>$-1 \\le x < 0$ or $2 < x \\le 3$</strong>.</li>" +
                "</ol>" +
                "<p><strong>Example 2:</strong> Sum of real roots of $|x^2 - 5x + 4| = 4$.</p>" +
                "<p>Case 1: $x^2 - 5x = 0 \\implies x = 0, 5$. Case 2: $x^2 - 5x + 8 = 0$ has $\\Delta = 25 - 32 = -7 < 0$ (no real roots). Total sum = $5$.</p>" +
                "<p><strong>Example 3 (contrast — base $2 > 1$, sign preserved):</strong> Solve $\\log_2(x - 1) \\ge 1$. Domain: $x > 1$. The base is above $1$, so the sign is kept: $x - 1 \\ge 2^1 = 2 \\implies x \\ge 3$. Intersecting with the domain gives $x \\ge 3$.</p>" +
                "<p><em>Compare with Example 1:</em> the algorithm is identical — a base below $1$ flips the sign, a base above $1$ keeps it. Read the base first!</p>"
          }
        },
        {
          type: "theory",
          title: {
            ru: "3. Раскрытие простых неравенств с модулем",
            mix: "3. Быстрое раскрытие $|A| < c$ и $|A| > c$",
            en: "3. Fast Rules for $|A| < c$ and $|A| > c$"
          },
          content: {
            ru: "<p>$$|A| < c \\iff -c < A < c$$<br>$$|A| > c \\iff A < -c \\text{ или } A > c$$<br>Никогда не применяй теорему Виета к квадратному уравнению, пока не проверишь $\\Delta \\ge 0$!</p>" +
                "<p><strong>Счёт целых решений:</strong> если ответ — отрезок $a \\le x \\le b$ (оба конца входят), целых решений ровно $b - a + 1$ — единица считает сами концы! Пример: $-3 \\le x \\le 4 \\Rightarrow 4 - (-3) + 1 = 8$ целых. При строгом неравенстве $a < x < b$ концы отбрасываются: целые идут от $a+1$ до $b-1$; пример: $-1 < x < 4 \\Rightarrow$ целые $0, 1, 2, 3$ — их $4$.</p>",
            mix: "<p>$$|A| < c \\iff -c < A < c$$<br>$$|A| > c \\iff A < -c \\text{ or } A > c$$<br>И всегда проверяй $\\Delta \\ge 0$ перед теоремой Виета!</p>" +
                "<p><strong>Счёт целых:</strong> на отрезке $a \\le x \\le b$ целых ровно $b - a + 1$ (единица — сами концы!). При $a < x < b$ концы отбрасываются: $-1 < x < 4 \\Rightarrow$ целые $0, 1, 2, 3$ — это $4$ числа.</p>",
            en: "<p>$$|A| < c \\iff -c < A < c$$<br>$$|A| > c \\iff A < -c \\text{ or } A > c$$<br>Never apply Vieta's sum formula without checking $\\Delta \\ge 0$ first.</p>" +
                "<p><strong>Counting integers:</strong> the segment $a \\le x \\le b$ contains exactly $b - a + 1$ integers (the $+1$ counts the endpoints themselves!). With a strict $a < x < b$ the endpoints drop out: $-1 < x < 4$ gives the integers $0, 1, 2, 3$ — four of them.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "4. Метод интервалов: дробные неравенства",
            mix: "4. Метод интервалов для дробных неравенств",
            en: "4. Sign (Interval) Method for Rational Inequalities"
          },
          content: {
            ru: "<p><strong>Приём:</strong> в дробном неравенстве знаменатель не умножают «вслепую» — вместо этого ставят критические точки (нули числителя и знаменателя) и определяют знак на каждом интервале.</p>" +
                "<p><strong>Разобранный пример:</strong> решите $\\frac{x - 3}{x + 2} \\le 0$.</p>" +
                "<ol>" +
                "<li><strong>Критические точки:</strong> ноль числителя $x = 3$ и ноль знаменателя $x = -2$.</li>" +
                "<li><strong>Типы точек:</strong> $x = -2$ — <strong>выколотая</strong> (на ноль делить нельзя!), $x = 3$ — <strong>закрашенная</strong> (нестрогое $\\le 0$, и в этой точке дробь равна нулю).</li>" +
                "<li><strong>Знаки по интервалам:</strong> при $x < -2$ (проверка $x = -3$): $\\frac{-6}{-1} > 0$; при $-2 < x < 3$ (проверка $x = 0$): $\\frac{-3}{2} < 0$; при $x > 3$ (проверка $x = 4$): $\\frac{1}{6} > 0$. Нас устраивает знак $\\le 0$ — средний интервал.</li>" +
                "<li><strong>Ответ:</strong> $x \\in (-2;\\, 3]$.</li>" +
                "</ol>" +
                "<p><strong>Тот же метод, если числитель квадратный:</strong> $\\frac{x^2 - 9}{x - 1} \\le 0$ — нули $-3$ и $3$ (закрашенные), выкол $1$; знак $\\le 0$ на $(-\\infty; -3] \\cup (1; 3]$. Если сверху дано $x \\ge -4$, целые решения: $-4, -3, 2, 3$ — ровно $4$ числа (счёт по правилу $b - a + 1$ из блока 3).</p>",
            mix: "<p><strong>Метод интервалов:</strong> критические точки — нули числителя и знаменателя; ноль знаменателя всегда выколот.</p>" +
                "<p><strong>Пример:</strong> $\\frac{x-3}{x+2} \\le 0$. Точки: $x = 3$ (закрашенная, так как $\\le 0$) и $x = -2$ (выколотая, деление на ноль). Дробь отрицательна ровно на $(-2;\\, 3]$.</p>" +
                "<p><strong>С квадратом в числителе:</strong> $\\frac{x^2-9}{x-1} \\le 0 \\Rightarrow (-\\infty; -3] \\cup (1; 3]$; при условии $x \\ge -4$ целые решения $-4, -3, 2, 3$ — их $4$.</p>",
            en: "<p><strong>The method:</strong> critical points are the zeros of the numerator and of the denominator; the denominator's zero is always an open (excluded) point. Test a value in each interval to find where the fraction has the required sign.</p>" +
                "<p><strong>Worked example:</strong> solve $\\frac{x - 3}{x + 2} \\le 0$. Points: $x = 3$ (filled — the fraction equals zero and the sign is $\\le$) and $x = -2$ (open — division by zero). The fraction is negative exactly on $(-2;\\, 3]$, so the answer is $(-2;\\, 3]$.</p>" +
                "<p><strong>With a quadratic numerator:</strong> $\\frac{x^2 - 9}{x - 1} \\le 0$ gives $(-\\infty; -3] \\cup (1; 3]$; with the extra condition $x \\ge -4$ the integer solutions are $-4, -3, 2, 3$ — four of them.</p>"
          }
        }
      ]
    },
    {
      id: "w3-math-2",
      subject: "Math",
      topic: "Geometry & Trig",
      title: {
        ru: "Неделя 3: Прямоугольный треугольник и тригонометрия",
        mix: "Неделя 3: Треугольник $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$, высота $CH$ и тригонометрия",
        en: "Week 3: Right Triangles ($30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$), Altitude and Trigonometry"
      },
      readTime: "6 мин",
      summary: {
        ru: "Катет против $30^\\circ$, формула высоты к гипотенузе $CH^2 = AH \\cdot HB$ и формулы двойного угла без калькулятора.",
        mix: "Треугольник $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$, высота к гипотенузе и формулы двойного угла.",
        en: "Special $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ triangles, altitude to the hypotenuse, and double-angle identities."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Золотой набор геометрии и тригонометрии",
            mix: "1. Золотой набор формул",
            en: "1. Essential Geometry & Trig Toolkit"
          },
          content: {
            ru: "<ol>" +
                "<li><strong>Треугольник $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$:</strong> если гипотенуза равна $c$, то катет напротив $30^\\circ$ равен $\\frac{c}{2}$, а катет напротив $60^\\circ$ равен $\\frac{c\\sqrt{3}}{2}$.</li>" +
                "<li><strong>Высота к гипотенузе:</strong> если высота $CH$ делит гипотенузу $AB$ на отрезки $AH$ и $HB$, то:<br>$$CH^2 = AH \\cdot HB$$</li>" +
                "<li><strong>Тригонометрия двойного угла:</strong><br>$$\\sin^2 x + \\cos^2 x = 1, \\quad \\sin(2x) = 2\\sin x\\cos x$$<br>$$\\cos(2x) = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$$</li>" +
                "</ol>",
            mix: "<ol>" +
                "<li><strong>$30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ triangle:</strong> стороны относятся как $1 : \\sqrt{3} : 2$.</li>" +
                "<li><strong>Altitude to hypotenuse:</strong> $$CH^2 = AH \\cdot HB$$</li>" +
                "<li><strong>Double-angle identities:</strong> $\\sin(2x) = 2\\sin x\\cos x$, $\\cos(2x) = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$.</li>" +
                "</ol>",
            en: "<ol>" +
                "<li><strong>$30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ triangle:</strong> sides are in the ratio $1 : \\sqrt{3} : 2$.</li>" +
                "<li><strong>Altitude to hypotenuse:</strong> if $CH \\perp AB$, then $CH^2 = AH \\cdot HB$.</li>" +
                "<li><strong>Double-angle identities:</strong> $\\sin(2x) = 2\\sin x\\cos x$ and $\\cos(2x) = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$.</li>" +
                "</ol>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Пошаговые примеры (прямо из пробника)",
            mix: "2. Пошаговые примеры (прямо из пробника)",
            en: "2. Worked Exam Examples"
          },
          content: {
            ru: "<p><strong>Пример 1 (Разность 4-х степеней в тригонометрии):</strong> Упростить $\\cos^4(3\\alpha) - \\sin^4(3\\alpha)$.</p>" +
                "<p>Раскладываем как разность квадратов: $(\\cos^2 3\\alpha - \\sin^2 3\\alpha)(\\cos^2 3\\alpha + \\sin^2 3\\alpha) = \\cos(6\\alpha) \\cdot 1 = \\cos(6\\alpha)$.</p>" +
                "<p><strong>Пример 2 (Дробь с двойным углом):</strong> Упростить $\\frac{\\sin(2\\alpha)}{1 + \\cos(2\\alpha)}$.</p>" +
                "<p>Подставляем $1 + \\cos(2\\alpha) = 2\\cos^2\\alpha$ и $\\sin(2\\alpha) = 2\\sin\\alpha\\cos\\alpha$: получаем $\\frac{2\\sin\\alpha\\cos\\alpha}{2\\cos^2\\alpha} = \\tan\\alpha$.</p>",
            mix: "<p><strong>Пример 1:</strong> $\\cos^4(3\\alpha) - \\sin^4(3\\alpha) = (\\cos^2 3\\alpha - \\sin^2 3\\alpha)(\\cos^2 3\\alpha + \\sin^2 3\\alpha) = \\cos(6\\alpha) \\cdot 1 = \\cos(6\\alpha)$.</p>" +
                "<p><strong>Пример 2:</strong> $\\frac{\\sin(2\\alpha)}{1 + \\cos(2\\alpha)} = \\frac{2\\sin\\alpha\\cos\\alpha}{2\\cos^2\\alpha} = \\tan\\alpha$.</p>",
            en: "<p><strong>Example 1:</strong> $\\cos^4(3\\alpha) - \\sin^4(3\\alpha) = (\\cos^2 3\\alpha - \\sin^2 3\\alpha)(\\cos^2 3\\alpha + \\sin^2 3\\alpha) = \\cos(6\\alpha) \\cdot 1 = \\cos(6\\alpha)$.</p>" +
                "<p><strong>Example 2:</strong> $\\frac{\\sin(2\\alpha)}{1 + \\cos(2\\alpha)} = \\frac{2\\sin\\alpha\\cos\\alpha}{2\\cos^2\\alpha} = \\tan\\alpha$.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Две частые ошибки",
            mix: "3. Две частые ошибки",
            en: "3. Two Common Traps"
          },
          content: {
            ru: "<ul>" +
                "<li>Забыть удвоить аргумент $3\\alpha \\to 6\\alpha$ при сворачивании $\\cos^2(3\\alpha) - \\sin^2(3\\alpha)$.</li>" +
                "<li>Взять среднее арифметическое $(AH + HB)/2$ вместо среднего геометрического $\\sqrt{AH \\cdot HB}$ для высоты $CH$.</li>" +
                "</ul>",
            mix: "<ul>" +
                "<li>Забыть удвоить угол $3\\alpha \\to 6\\alpha$.</li>" +
                "<li>Перепутать $CH = \\sqrt{AH \\cdot HB}$ со средним арифметическим $(AH + HB)/2$.</li>" +
                "</ul>",
            en: "<ul>" +
                "<li>Forgetting to double the angle ($3\\alpha \\to 6\\alpha$) in $\\cos^2(3\\alpha) - \\sin^2(3\\alpha) = \\cos(6\\alpha)$.</li>" +
                "<li>Using the arithmetic mean $(AH + HB)/2$ instead of the geometric mean $\\sqrt{AH \\cdot HB}$ for altitude $CH$.</li>" +
                "</ul>"
          }
        }
      ]
    }
  );

  // ================= QUESTIONS (WEEK 3 — 28 вопросов: 20 CT + 5 Inequalities & Modulus + 3 Geometry & Trig; дубли w3-q-m-9/10 удалены — см. w5m-q-16/15) =================
  D.questions.push(
    // --- CT: Causal Flaws (5) ---
    {
      id: "w3-q-ct-1",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Опрос показал, что сотрудники, регулярно посещающие офисные занятия по медитации, сообщают о более низком уровне стресса, чем остальные. HR-менеджер делает вывод: «Наши занятия по медитации эффективно снижают стресс у сотрудников». Какое утверждение показывает, что причина и следствие могут быть перепутаны местами?",
        en: "A survey shows that employees who regularly attend workplace mindfulness sessions report lower stress levels than those who do not. The HR manager concludes: 'Our mindfulness sessions effectively reduce employee stress.' Which statement shows how this conclusion could be the wrong way round?"
      },
      options: {
        ru: [
          "A) Сотрудники, у которых изначально меньше стресса, могут иметь больше времени и сил, чтобы ходить на эти занятия.",
          "B) Занятия по медитации проводятся в обеденный перерыв, когда в офисе тихо.",
          "C) Некоторые сотрудники, посещавшие занятия, всё равно испытывали стресс перед дедлайнами.",
          "D) HR-менеджер не опросил сотрудников из конкурирующих компаний."
        ],
        en: [
          "A) Employees who already experience less stress may have more time and energy to attend the sessions.",
          "B) Mindfulness sessions are held during lunch breaks when the office is quiet.",
          "C) Some employees who attended the sessions still reported high stress during deadlines.",
          "D) The HR manager did not survey employees from rival companies."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — обратная причинность (reverse causation): не сессии снижают стресс, а изначально менее загруженные сотрудники чаще приходят на занятия.",
          en: "A identifies reverse causation: calmer employees with lighter workloads may simply be more able to attend the sessions."
        },
        distractors: {
          ru: [
            "B — деталь расписания.",
            "C — частное исключение не отменяет общую корреляцию.",
            "D — не относится к обратной причинности."
          ],
          en: [
            "B — a scheduling detail.",
            "C — an isolated exception does not reverse the causal arrow.",
            "D — comparing rival firms does not explain reverse causation."
          ]
        }
      }
    },
    {
      id: "w3-q-ct-2",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Исследование показало, что в городах с большим числом кофеен на квадратный километр выше средний доход домохозяйств. Журналист пишет: «Открытие новых кофеен повышает доходы жителей». Какова самая сильная критика этого вывода?",
        en: "A study finds that cities with more coffee shops per square kilometre also have higher average household incomes. A journalist writes: 'Opening more coffee shops boosts residents' incomes.' Which is the strongest criticism of the journalist's conclusion?"
      },
      options: {
        ru: [
          "A) Вывод ложен, потому что кофейни вообще никак не могут влиять на местные зарплаты.",
          "B) Более богатые города привлекают и больше кофеен, и высокооплачиваемую работу, поэтому связь может не быть причинной.",
          "C) Вывод надёжен, так как закономерность наблюдается сразу во многих городах.",
          "D) Города отличаются друг от друга климатом и географическим положением."
        ],
        en: [
          "A) The conclusion is false because coffee shops cannot possibly affect local wages.",
          "B) Wealthier cities may attract both more coffee shops and higher-paying jobs, so the link may not be causal.",
          "C) The conclusion is reliable because the pattern appears across many cities.",
          "D) Cities differ in their climate and geographic location."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — скрытая третья переменная (общее экономическое благополучие города) объясняет оба явления без прямой причинности между кофейнями и зарплатами.",
          en: "B points out a common third variable (city wealth) driving both outcomes, so the correlation may not be causal."
        },
        distractors: {
          ru: [
            "A — слишком категоричное утверждение («никак не могут»).",
            "C — повторяемость корреляции не делает её причиной.",
            "D — климат не объясняет связь кофеен и доходов."
          ],
          en: [
            "A — overly extreme ('cannot possibly').",
            "C — repeated correlation is still not causation.",
            "D — climate does not explain the café–income link."
          ]
        }
      }
    },
    {
      id: "w3-q-ct-3",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Даниэль говорит: «В понедельник я забыл зонт — и пошёл дождь. В четверг я снова забыл зонт — и опять пошёл дождь. Значит, то, что я забываю зонт, вызывает дождь». В чём главная ошибка рассуждения Даниэля?",
        en: "Daniel says: 'I forgot my umbrella on Monday and it rained. I forgot it again on Thursday and it rained again. Forgetting my umbrella causes it to rain.' What is the main flaw in Daniel's reasoning?"
      },
      options: {
        ru: [
          "A) Он предполагает, что дождь идёт только по понедельникам и четвергам.",
          "B) Он игнорирует то, что зонты созданы для защиты от влаги.",
          "C) Он считает, что одно событие вызвало другое лишь потому, что произошло раньше него.",
          "D) Он уверен, что зонт гарантирует солнечную погоду."
        ],
        en: [
          "A) It assumes that rain only falls on Mondays and Thursdays.",
          "B) It ignores the fact that umbrellas are designed to keep people dry.",
          "C) It assumes one event caused another simply because it happened beforehand.",
          "D) It assumes that carrying an umbrella guarantees sunny weather."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — классическая ошибка post hoc: принятие простого совпадения во времени за причинно-следственную связь.",
          en: "C correctly identifies the post hoc fallacy: mistaking temporal sequence for causation."
        },
        distractors: {
          ru: ["A, B, D — искажают логическую ошибку аргумента."],
          en: ["A, B, D — misrepresent the reasoning error."]
        }
      }
    },
    {
      id: "w3-q-ct-4",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В странах с самым высоким потреблением шоколада на душу населения больше лауреатов Нобелевской премии на миллион жителей. Журналист заключает: «Шоколад улучшает работу мозга на уровне целых наций». Какое альтернативное объяснение лучше всего опровергает этот вывод?",
        en: "Countries with the highest chocolate consumption per capita also have more Nobel laureates per million residents. A journalist concludes: 'Eating chocolate boosts national brainpower.' Which alternative explanation best undermines this conclusion?"
      },
      options: {
        ru: [
          "A) Многие лауреаты Нобелевской премии предпочитают тёмный шоколад молочному.",
          "B) Более богатые страны тратят больше как на фундаментальную науку, так и на дорогие кондитерские изделия.",
          "C) Шоколад содержит сахар, который даёт кратковременный прилив энергии.",
          "D) Некоторые страны с маленьким населением не имеют ни одного нобелевского лауреата."
        ],
        en: [
          "A) Many Nobel laureates prefer dark chocolate over milk chocolate.",
          "B) Wealthier countries spend more on both advanced research and luxury foods such as chocolate.",
          "C) Chocolate contains sugar, which provides a short-term energy boost.",
          "D) Some small countries have never produced a Nobel laureate."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — скрытая третья переменная (уровень благосостояния страны) объясняет и бюджет на науку, и траты на шоколад.",
          en: "B provides the confounding third factor (national wealth) that drives both research funding and chocolate consumption."
        },
        distractors: {
          ru: ["A, C, D — не объясняют связь между двумя показателями."],
          en: ["A, C, D — do not explain the correlation between both variables."]
        }
      }
    },
    {
      id: "w3-q-ct-5",
      subject: "CT",
      topic: "Causal Flaws",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Исследование показало, что дети, в чьих домах больше 100 книг, читают быстрее сверстников. Благотворительный фонд предлагает просто разослать по 100 книг в каждый дом, чтобы все дети стали быстрее читать. На каком сомнительном допущении строится план фонда?",
        en: "A study finds that children raised in homes with over 100 books read faster than their peers. A charity proposes mailing 100 books to every household so that all children will read faster. What questionable assumption does the charity's plan rely on?"
      },
      options: {
        ru: [
          "A) Дети предпочитают бумажные книги электронным ридерам.",
          "B) Само по себе физическое наличие книг в доме вызывает быстрое чтение, а не является признаком семей, где родители любят читать с детьми.",
          "C) Почтовая доставка 100 книг обойдётся дороже, чем покупка планшетов.",
          "D) Школьные библиотеки не работают во время летних каникул."
        ],
        en: [
          "A) Children prefer printed books over electronic readers.",
          "B) The mere physical presence of books causes faster reading, rather than reflecting parents who value and practise reading.",
          "C) Mailing 100 books costs more than buying digital tablets.",
          "D) School libraries remain closed during the summer holidays."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — фонд путает индикатор (много книг дома) с причиной: если родители не читают с ребёнком, одни полки с книгами не научат его читать быстрее.",
          en: "B exposes the causal flaw: home book count may merely reflect parental reading habits (third factor), so mailing books alone may not work."
        },
        distractors: {
          ru: ["A, C, D — второстепенные логистические детали."],
          en: ["A, C, D — secondary logistical points unrelated to the causal leap."]
        }
      }
    },

    // --- CT: Sampling & Controls (5) ---
    {
      id: "w3-q-ct-6",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В региональном медцентре осложнения после операций возникли у 14% пациентов, а в небольшой пригородной клинике — только у 2%. Статья заявляет: «Региональный медцентр намного опаснее для операций». Какой факт лучше всего даёт альтернативное объяснение?",
        en: "At a regional medical centre, 14% of surgery patients experienced complications, compared with only 2% at a small suburban clinic. A news article claims: 'The regional medical centre is far less safe for surgery.' Which fact provides the BEST alternative explanation?"
      },
      options: {
        ru: [
          "A) В региональном центре ежегодно лечится гораздо больше пациентов.",
          "B) Пациенты любят пригородную клинику за бесплатную парковку.",
          "C) В пригородной клинике работают более молодые врачи.",
          "D) Региональный медцентр берёт самые сложные и рискованные случаи, а клиника проводит только лёгкие плановые операции."
        ],
        en: [
          "A) The regional medical centre treats far more patients every year.",
          "B) Patients prefer visiting the suburban clinic because parking is free.",
          "C) Younger doctors work at the suburban clinic.",
          "D) The regional centre handles the most complex and high-risk cases, while the clinic only performs minor routine procedures."
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — смещение по тяжести пациентов: сравнивать проценты осложнений при разной сложности операций некорректно.",
          en: "D explains the gap via patient-mix bias: high-risk surgeries naturally carry higher complication rates."
        },
        distractors: {
          ru: ["A — число пациентов не объясняет разницу в ПРОЦЕНТАХ (14% vs 2%).", "B, C — не объясняют 7-кратную разницу."],
          en: ["A — total volume does not explain a higher percentage rate.", "B, C — do not account for the sevenfold difference."]
        }
      }
    },
    {
      id: "w3-q-ct-7",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Фитнес-блогер заявляет: «В прошлом месяце 50 моих подписчиков с болью в коленях попробовали мою растяжку. Через три недели 42 из них почувствовали себя намного лучше — значит, растяжка лечит боль в коленях». В чём САМЫЙ серьёзный недостаток этого доказательства?",
        en: "A fitness influencer says: 'Last month, 50 of my followers with knee pain tried my stretching routine. Three weeks later, 42 of them felt much better, proving the routine cures knee pain.' What is the MOST serious weakness of this evidence?"
      },
      options: {
        ru: [
          "A) 42 из 50 — слишком низкий показатель успеха.",
          "B) Нет контрольного сравнения, показывающего, сколько людей с болью в коленях поправились бы за три недели без этой растяжки.",
          "C) Блогер не указал точный возраст каждого подписчика.",
          "D) Растяжка может помогать и при боли в плечах."
        ],
        en: [
          "A) 42 out of 50 is too low a success rate to show the routine works.",
          "B) There is no comparison showing how many people with knee pain improved over three weeks without doing the routine.",
          "C) The influencer did not reveal the exact age of every follower.",
          "D) The stretching routine might also help with shoulder pain."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — отсутствие контрольной группы: лёгкие боли часто проходят сами по себе за три недели без всяких упражнений.",
          en: "B points out the missing control group: many minor knee pains resolve naturally over three weeks."
        },
        distractors: {
          ru: ["A — 84% высокий результат сам по себе, проблема в отсутствии базы.", "C, D — второстепенные детали."],
          en: ["A — 84% is high on its own; the missing baseline is the flaw.", "C, D — secondary details."]
        }
      }
    },
    {
      id: "w3-q-ct-8",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Два исследования проверяют, повышает ли онлайн-платформа оценки. В Исследовании X (600 учеников) студенты добровольно записались на платформу, и их баллы выросли на 15%. В Исследовании Y (60 учеников) случайная лотерея разделила учеников пополам, и разницы в оценках не оказалось. Какое решение разумнее?",
        en: "Two studies test whether an online platform improves grades. In Study X (600 students), students volunteered to use the platform, and their grades rose by 15%. In Study Y (60 students), a random lottery assigned half to use it and half not to, showing no difference. Which approach is most reasonable?"
      },
      options: {
        ru: [
          "A) Доверять Исследованию X, потому что в нём в десять раз больше участников.",
          "B) Усреднить оба результата и считать, что рост составляет 7.5%.",
          "C) Больше доверять Исследованию Y, потому что случайное распределение исключает ошибку самоотбора.",
          "D) Отвергнуть оба исследования, так как их выводы противоречат друг другу."
        ],
        en: [
          "A) Trust Study X because it has ten times as many students.",
          "B) Average the two results to estimate a 7.5% improvement.",
          "C) Rely more on Study Y because random assignment avoids self-selection bias.",
          "D) Reject both studies because their conclusions disagree."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — в Study X сработал самоотбор: на платформу добровольно пошли самые старательные ученики. Случайная лотерея надёжнее даже при меньшем числе участников.",
          en: "C is right: Study X suffers from self-selection bias, whereas randomisation in Study Y creates fair comparison groups."
        },
        distractors: {
          ru: ["A — ловушка размера выборки.", "B, D — методологически неверные шаги."],
          en: ["A — sample-size trap.", "B, D — unsound research practices."]
        }
      }
    },
    {
      id: "w3-q-ct-9",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Веб-сайт провёл опрос посетителей: «Нужно ли запретить рекламу фастфуда?» — и 82% из 4 000 ответивших проголосовали «да». Редактор пишет: «Подавляющее большинство граждан страны поддерживают запрет». Почему этот вывод ненадёжен?",
        en: "A website polls its visitors: 'Should fast-food ads be banned?' and 82% of 4,000 respondents vote 'Yes'. The editor writes: 'An overwhelming majority of the country supports the ban.' Why is this conclusion unreliable?"
      },
      options: {
        ru: [
          "A) 4 000 ответов — это слишком мало для любого опроса.",
          "B) В добровольном онлайн-опросе обычно участвуют люди с уже сильным мнением, поэтому они не отражают всё население.",
          "C) В вопросе использовано слишком мало технических терминов.",
          "D) Опрос не спрашивал мнение владельцев ресторанов."
        ],
        en: [
          "A) 4,000 responses is far too small for any national poll.",
          "B) Voluntary online polls attract people with strong existing opinions and do not represent the whole population.",
          "C) The poll question lacked technical vocabulary.",
          "D) The poll did not ask restaurant owners separately."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — добровольный интернет-опрос подвержен самоотбору (self-selection): нейтральные граждане его просто пропускают.",
          en: "B explains self-selection bias in voluntary online polls: respondents are not a representative cross-section of the country."
        },
        distractors: {
          ru: ["A — 4 000 респондентов при случайной выборке было бы более чем достаточно.", "C, D — не объясняют смещение выборки."],
          en: ["A — 4,000 is plenty if randomly sampled.", "C, D — miss the sampling bias."]
        }
      }
    },
    {
      id: "w3-q-ct-10",
      subject: "CT",
      topic: "Sampling & Controls",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Чтобы проверить, снижают ли уличные фонари число ночных краж, мэрия установила фонари на 10 самых криминальных улицах города и сравнила их с 10 тихими улицами, где фонари не ставили. Через год число краж на освещённых улицах снизилось на 20%, а на тихих осталось прежним. Что делает такой дизайн эксперимента слабым?",
        en: "To test whether street lamps reduce night-time theft, a council installs lamps on the 10 highest-crime streets and compares them with 10 quiet streets left unlit. A year later, thefts fell by 20% on the lit streets and stayed flat on the quiet streets. What weakens this experimental design?"
      },
      options: {
        ru: [
          "A) Эксперимент длился ровно один год вместо двух.",
          "B) Группы не были сопоставимы с самого начала: на самых криминальных улицах уровень краж мог упасть сам или из-за усиленного патрулирования.",
          "C) Тихие улицы не нуждались в освещении.",
          "D) Уличные фонари потребляют слишком много электроэнергии."
        ],
        en: [
          "A) The experiment lasted only one year instead of two.",
          "B) The groups were not comparable from the start: crime on peak-crime streets may have fallen due to regression or extra policing.",
          "C) Quiet streets did not need street lamps anyway.",
          "D) Street lamps consume too much electricity."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — нарушено правило равных групп (Fair Test): сравнивать пиково-криминальные улицы с тихими некорректно без случайного распределения.",
          en: "B highlights non-comparable groups: assigning treatment only to extreme-crime streets breaks fair-test controls."
        },
        distractors: {
          ru: ["A, C, D — не касаются чистоты контрольного сравнения."],
          en: ["A, C, D — do not address the control-group flaw."]
        }
      }
    },

    // --- CT: Formal Logic (5) ---
    {
      id: "w3-q-ct-11",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Каждый участник школьной команды дебатов учится в 10 классе. Некоторые десятиклассники играют в школьном оркестре. Какое утверждение ОБЯЗАТЕЛЬНО верно?",
        en: "Every member of the school debate team is in Grade 10. Some Grade 10 students play in the school orchestra. Which statement MUST be true?"
      },
      options: {
        ru: [
          "A) Некоторые музыканты оркестра входят в команду дебатов.",
          "B) Все десятиклассники входят в команду дебатов.",
          "C) Некоторые участники команды дебатов играют в оркестре.",
          "D) Ни один участник команды дебатов не учится в 11 классе."
        ],
        en: [
          "A) Some orchestra players are on the debate team.",
          "B) All Grade 10 students are on the debate team.",
          "C) Some members of the debate team play in the orchestra.",
          "D) No member of the debate team is in Grade 11."
        ]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — раз каждый участник команды дебатов учится в 10 классе, ни один из них не может учиться в 11 классе.",
          en: "D follows directly: since every debater is in Grade 10, none can be in Grade 11."
        },
        distractors: {
          ru: ["A, C — круги «оркестр» и «дебаты» внутри 10 класса могут вообще не пересекаться.", "B — обращение стрелки неверно."],
          en: ["A, C — the orchestra and debate subsets inside Grade 10 need not overlap.", "B — reverses 'All A are B'."]
        }
      }
    },
    {
      id: "w3-q-ct-12",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В молодёжном клубе 15 участников. Минимум 9 из них играют в шахматы, и минимум 10 — в теннис. Какое утверждение ОБЯЗАТЕЛЬНО верно?",
        en: "A youth club has 15 members. At least 9 members play chess, and at least 10 members play tennis. Which statement MUST be true?"
      },
      options: {
        ru: [
          "A) Максимум 4 человека играют и в шахматы, и в теннис.",
          "B) Ровно 4 человека играют и в шахматы, и в теннис.",
          "C) Минимум 4 человека играют и в шахматы, и в теннис.",
          "D) Минимум 6 человек играют и в шахматы, и в теннис.",
          "E) В клубе нет людей, которые не играют ни во что."
        ],
        en: [
          "A) At most 4 members play both chess and tennis.",
          "B) Exactly 4 members play both chess and tennis.",
          "C) At least 4 members play both chess and tennis.",
          "D) At least 6 members play both chess and tennis.",
          "E) No member plays neither chess nor tennis."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — минимальное пересечение: $9 + 10 - 15 = 4$. Гарантировано минимум 4 человека (at least 4).",
          en: "C uses minimum overlap: $9 + 10 - 15 = 4$, so at least 4 members play both."
        },
        distractors: {
          ru: ["A, B — пересекаться могут и 5–9 человек.", "D — гарантируется 4, а не 6.", "E — 10 человек могут играть в оба спорта, тогда 5 не играют ни во что."],
          en: ["A, B — up to 9 could play both.", "D — 4 is the guaranteed minimum, not 6.", "E — 5 members could still play neither."]
        }
      }
    },
    {
      id: "w3-q-ct-13",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Правило гласит: «Если сработает лабораторная сирена, все студенты обязаны немедленно покинуть здание». Какое наблюдение доказывает, что правило было НАРУШЕНО?",
        en: "Rule: 'If the laboratory alarm sounds, all students must leave the building immediately.' Which observation proves that the rule was broken?"
      },
      options: {
        ru: [
          "A) Сирена не сработала, но все студенты вышли из здания.",
          "B) Сирена сработала, и один студент остался внутри лаборатории.",
          "C) Сирена не сработала, и все студенты остались внутри.",
          "D) Большинство студентов вышли из здания ещё до включения сирены."
        ],
        en: [
          "A) The alarm did not sound, yet all students left the building.",
          "B) The alarm sounded, and one student remained inside the laboratory.",
          "C) The alarm did not sound, and all students stayed inside.",
          "D) Most students left the building before the alarm sounded."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — правило «Если A, то B» нарушено, только когда A произошло (сирена сработала), а B не выполнено (хотя бы один студент остался внутри).",
          en: "B is the sole counterexample to 'If A then B': A happened (alarm sounded), yet B failed (one student stayed inside)."
        },
        distractors: {
          ru: ["A, C, D — не нарушают условие «Если сирена → выйти»."],
          en: ["A, C, D — do not violate the conditional rule."]
        }
      }
    },
    {
      id: "w3-q-ct-14",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Ни один студент, не сдавший экзамен по безопасности, не допускается к работе с лазерами. Айдана допущена к работе с лазерами. Какой вывод ОБЯЗАТЕЛЬНО следует?",
        en: "No student who fails the safety exam is permitted to use the lasers. Aidana is permitted to use the lasers. Which conclusion MUST follow?"
      },
      options: {
        ru: [
          "A) Айдана сдала экзамен по безопасности.",
          "B) Все студенты, сдавшие экзамен по безопасности, работают с лазерами.",
          "C) Айдана набрала высший балл на экзамене по безопасности.",
          "D) Только отличники допускаются к работе с лазерами."
        ],
        en: [
          "A) Aidana passed the safety exam.",
          "B) Every student who passed the safety exam uses the lasers.",
          "C) Aidana got the highest score on the safety exam.",
          "D) Only top-grade students are allowed to use the lasers."
        ]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — контрапозитив: «не сдал → не допущен» равносильно «допущен → сдал».",
          en: "A is the contrapositive: 'permitted to use lasers → passed the safety exam'."
        },
        distractors: {
          ru: ["B — путает необходимое условие с достаточным.", "C, D — домыслы о баллах."],
          en: ["B — confuses necessary with sufficient.", "C, D — unsupported details about grades."]
        }
      }
    },
    {
      id: "w3-q-ct-15",
      subject: "CT",
      topic: "Formal Logic",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "В группе из 20 школьников 14 изучают английский, 12 изучают китайский, а 3 не изучают ни один из этих языков. Сколько школьников изучают ОБА языка?",
        en: "In a group of 20 students, 14 study English, 12 study Chinese, and 3 study neither language. How many students study BOTH languages?"
      },
      options: ["A) 6", "B) 8", "C) 9", "D) 11", "E) 3"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — хотя бы один язык изучают $20 - 3 = 17$ человек. Тогда оба языка изучают ровно $14 + 12 - 17 = 9$ человек.",
          en: "C — $20 - 3 = 17$ study at least one language, so $14 + 12 - 17 = 9$ study both."
        },
        distractors: {
          ru: [
            "A — забыли вычесть 3 из общего числа 20 ($14 + 12 - 20 = 6$).",
            "B — $20 - 12 = 8$: это все, кто не изучает китайский, то есть «только английский» (5) плюс «ни одного» (3).",
            "D — $20 - 9 = 11$: это дополнение — школьники, не изучающие оба языка сразу, а не изучающие оба.",
            "E — это просто число тех, кто не изучает ни одного языка, из условия."
          ],
          mix: [
            "A — забыли вычесть 3 из общего числа 20 ($14 + 12 - 20 = 6$).",
            "B — $20 - 12 = 8$: это «только английский» (5) плюс «ни одного языка» (3), а не оба языка.",
            "D — $20 - 9 = 11$: это дополнение (не изучают оба сразу), а не пересечение.",
            "E — просто число тех, кто не изучает ни одного языка."
          ],
          en: [
            "A — forgot to subtract the 3 students studying neither ($14 + 12 - 20 = 6$).",
            "B — $20 - 12 = 8$: everyone who does not study Chinese, that is 'English only' (5) plus 'neither' (3).",
            "D — $20 - 9 = 11$: the complement — students who do not study both languages at once, not both.",
            "E — that is just the number studying neither language, taken straight from the question."
          ]
        }
      }
    },

    // --- CT: Logic Puzzles (5) ---
    {
      id: "w3-q-ct-16",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Трое учеников — Али, Дана и Тимур — либо всегда говорят правду, либо всегда врут. Али говорит: «Дана врёт». Дана говорит: «Тимур врёт». Тимур говорит: «Али и Дана оба врут». Кто говорит правду?",
        en: "Three students — Ali, Dana, and Timur — each either always tell the truth or always lie. Ali says: 'Dana is lying.' Dana says: 'Timur is lying.' Timur says: 'Ali and Dana are both lying.' Who is telling the truth?"
      },
      options: {
        ru: ["A) Только Али", "B) Только Дана", "C) Только Тимур", "D) Али и Тимур", "E) Невозможно определить"],
        en: ["A) Only Ali", "B) Only Dana", "C) Only Timur", "D) Ali and Timur", "E) It cannot be determined"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — если Али говорит правду, то Дана врёт, значит Тимур говорит правду, но его слова «Али и Дана оба врут» противоречат правдивости Али. Значит Али врёт → Дана говорит правду → Тимур врёт. Противоречий нет.",
          en: "B — assuming Ali tells the truth leads to a contradiction via Timur's claim. Thus Ali lies, Dana tells the truth, and Timur lies."
        },
        distractors: {
          ru: ["A, C, D, E — дают логическое противоречие при подстановке."],
          en: ["A, C, D, E — create a logical contradiction."]
        }
      }
    },
    {
      id: "w3-q-ct-17",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Четверо друзей — Амир, Белла, Дастан и Карина — заказали разные напитки: чай, кофе, сок и молоко. • Амир не заказывал ни чай, ни кофе. • Карина не заказывала ни сок, ни молоко. • Белла не заказывала ни чай, ни кофе, ни сок. • Дастан не заказывал ни кофе, ни молоко. Что заказал Дастан?",
        en: "Four friends — Amir, Bella, Dastan, and Karina — each order a different drink: tea, coffee, juice, or milk. • Amir orders neither tea nor coffee. • Karina orders neither juice nor milk. • Bella orders neither tea, coffee, nor juice. • Dastan orders neither coffee nor milk. What does Dastan order?"
      },
      options: {
        ru: ["A) Чай", "B) Кофе", "C) Сок", "D) Молоко"],
        en: ["A) Tea", "B) Coffee", "C) Juice", "D) Milk"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — у Беллы остаётся только молоко. Тогда у Амира (не чай и не кофе) — сок. Для Карины и Дастана остаются чай и кофе: так как Дастан не пьёт кофе, Дастан берёт чай.",
          en: "A — Bella must have milk, leaving juice for Amir. Between tea and coffee, Dastan avoids coffee, so Dastan orders tea."
        },
        distractors: {
          ru: ["B, C, D — нарушают условия задачи."],
          en: ["B, C, D — violate the given constraints."]
        }
      }
    },
    {
      id: "w3-q-ct-18",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Пять учебников (Математика, Физика, История, Искусство, Биология) лежат стопкой от 1 (сверху) до 5 (снизу). • История лежит прямо над Математикой. • Биология — в самом низу (место 5). • Искусство выше Физики, но ниже Математики. Какой учебник лежит на 3-м месте?",
        en: "Five books (Math, Physics, History, Art, Biology) are stacked from 1 (top) to 5 (bottom). • History is directly above Math. • Biology is at the very bottom (position 5). • Art is higher than Physics, but lower than Math. Which book is in position 3?"
      },
      options: {
        ru: ["A) История", "B) Математика", "C) Искусство", "D) Физика", "E) Биология"],
        en: ["A) History", "B) Math", "C) Art", "D) Physics", "E) Biology"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — Биология = 5. Порядок сверху вниз: 1. История, 2. Математика, 3. Искусство, 4. Физика, 5. Биология. На 3-м месте — Искусство.",
          en: "C — the unique top-to-bottom order is 1. History, 2. Math, 3. Art, 4. Physics, 5. Biology."
        },
        distractors: {
          ru: ["A (1), B (2), D (4), E (5)."],
          en: ["A (1st), B (2nd), D (4th), E (5th)."]
        }
      }
    },
    {
      id: "w3-q-ct-19",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Пять бегунов (A, B, C, D, E) финишировали в забеге без ничьих. • B финишировал раньше C, но позже A. • D финишировал сразу перед E. • E не был последним. Кто финишировал последним (5-м)?",
        en: "Five runners (A, B, C, D, E) finish a race with no ties. • B finished ahead of C, but behind A. • D finished immediately ahead of E. • E was not last. Who finished last (5th)?"
      },
      options: ["A) A", "B) B", "C) C", "D) D", "E) E"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — порядок A > B > C означает, что C позже A и B. Пара DE не может стоять в конце, так как E не последний, и D перед E. Значит, последним мог быть только C!",
          en: "C — A and B are ahead of C, D is ahead of E, and E is not last. Thus C is the only runner who can be 5th."
        },
        distractors: {
          ru: ["A, B, D, E — перед каждым из этих мест кто-то не может быть последним."],
          en: ["A, B, D, E — all contradicted by the conditions."]
        }
      }
    },
    {
      id: "w3-q-ct-20",
      subject: "CT",
      topic: "Logic Puzzles",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Четыре конверта разных цветов (красный, синий, зелёный, жёлтый) содержат 1 000, 2 000, 5 000 и 10 000 тенге. • В красном больше, чем в жёлтом, но меньше, чем в синем. • В зелёном не 1 000 и не 10 000. • В жёлтом ровно 1 000. Сколько денег в синем конверте?",
        en: "Four envelopes (Red, Blue, Green, Yellow) contain 1,000, 2,000, 5,000, and 10,000 tenge. • Red has more than Yellow, but less than Blue. • Green has neither 1,000 nor 10,000. • Yellow has exactly 1,000. How much is in the Blue envelope?"
      },
      options: ["A) 1,000", "B) 2,000", "C) 5,000", "D) 10,000"],
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — Жёлтый = 1 000. Зелёный не 1 000 и не 10 000, значит, либо 2 000, либо 5 000. Если Зелёный = 5 000, то Красный (> 1 000) = 2 000, а Синий (> Красного) = 10 000. Если Зелёный = 2 000, то Красный = 5 000, а Синий = 10 000. В обоих случаях в синем конверте 10 000!",
          en: "D — Yellow = 1,000. Green is neither 1,000 nor 10,000, so Green is 2,000 or 5,000. Either way, Red and Blue take the remaining two values above 1,000, making Blue (the largest) 10,000."
        },
        distractors: {
          ru: ["A, B, C — не оставляют места для цепочки Жёлтый < Красный < Синий."],
          en: ["A, B, C — break the chain Yellow < Red < Blue."]
        }
      }
    },

    // --- MATH: Inequalities & Modulus (5) ---
    {
      id: "w3-q-m-1",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Решите логарифмическое неравенство: $\\log_{1/3}(x^2 - 2x) \\ge -1$.",
        en: "Solve the logarithmic inequality: $\\log_{1/3}(x^2 - 2x) \\ge -1$."
      },
      options: {
        ru: [
          "A) $-1 \\le x \\le 3$",
          "B) $-1 \\le x < 0 \\text{ или } 2 < x \\le 3$",
          "C) $x \\le -1 \\text{ или } x \\ge 3$",
          "D) $0 < x < 2$",
          "E) $-1 < x < 0 \\text{ или } 2 < x < 3$"
        ],
        en: [
          "A) $-1 \\le x \\le 3$",
          "B) $-1 \\le x < 0 \\text{ or } 2 < x \\le 3$",
          "C) $x \\le -1 \\text{ or } x \\ge 3$",
          "D) $0 < x < 2$",
          "E) $-1 < x < 0 \\text{ or } 2 < x < 3$"
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — 1) ОДЗ: $x^2 - 2x > 0 \\implies x < 0$ или $x > 2$. 2) Основание $1/3 < 1$ переворачивает знак: $x^2 - 2x \\le 3 \\implies -1 \\le x \\le 3$. 3) Пересечение с ОДЗ: $-1 \\le x < 0$ или $2 < x \\le 3$.",
          en: "B — Domain: $x < 0$ or $x > 2$. Flip sign ($1/3 < 1$): $x^2 - 2x \\le 3 \\implies -1 \\le x \\le 3$. Intersecting gives $-1 \\le x < 0$ or $2 < x \\le 3$."
        },
        distractors: {
          ru: ["A — забыли проверить ОДЗ.", "C — не перевернули знак неравенства.", "E — строгие неравенства вместо нестрогих на $-1$ и $3$."],
          en: ["A — omitted domain check.", "C — forgot to flip the sign.", "E — used strict inequalities at $-1$ and $3$."]
        }
      }
    },
    {
      id: "w3-q-m-2",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Найдите сумму всех действительных корней уравнения $|x^2 - 5x + 4| = 4$.",
        en: "Find the sum of all real roots of the equation $|x^2 - 5x + 4| = 4$."
      },
      options: ["A) 0", "B) 4", "C) 5", "D) 9", "E) 10"],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — 1) $x^2 - 5x + 4 = 4 \\implies x = 0, 5$. 2) $x^2 - 5x + 4 = -4 \\implies x^2 - 5x + 8 = 0$, здесь $\\Delta = 25 - 32 = -7 < 0$ (действительных корней нет!). Сумма: $0 + 5 = 5$.",
          en: "C — Case 1 gives $x = 0, 5$. Case 2 gives $x^2 - 5x + 8 = 0$ with $\\Delta = -7 < 0$ (no real roots). Sum = $5$."
        },
        distractors: {
          ru: ["E — применили теорему Виета к обоим уравнениям, не проверив $\\Delta < 0$."],
          en: ["E — applied Vieta's formula to Case 2 without checking $\\Delta < 0$."]
        }
      }
    },
    {
      id: "w3-q-m-3",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Решите неравенство $|2x - 3| < 5$.",
        en: "Solve the inequality $|2x - 3| < 5$."
      },
      options: {
        ru: ["A) $-1 < x < 4$", "B) $x < 4$", "C) $-4 < x < 1$", "D) $x < -1 \\text{ или } x > 4$", "E) $-1 \\le x \\le 4$"],
        en: ["A) $-1 < x < 4$", "B) $x < 4$", "C) $-4 < x < 1$", "D) $x < -1 \\text{ or } x > 4$", "E) $-1 \\le x \\le 4$"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — $-5 < 2x - 3 < 5 \\implies -2 < 2x < 8 \\implies -1 < x < 4$.",
          en: "A — $-5 < 2x - 3 < 5 \\implies -2 < 2x < 8 \\implies -1 < x < 4$."
        },
        distractors: {
          ru: ["B — забыли левую границу.", "D — перепутали знак неравенства."],
          en: ["B — omitted the lower bound $-5$.", "D — reversed the inequality sign."]
        }
      }
    },
    {
      id: "w3-q-m-4",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "hard",
      isMock: true,
      question: {
        ru: "Решите неравенство: $\\log_{0.5}(2x - 4) > -2$.",
        en: "Solve the inequality: $\\log_{0.5}(2x - 4) > -2$."
      },
      options: {
        ru: ["A) $x < 4$", "B) $x > 4$", "C) $2 < x < 4$", "D) $2 < x \\le 4$", "E) $0 < x < 4$"],
        en: ["A) $x < 4$", "B) $x > 4$", "C) $2 < x < 4$", "D) $2 < x \\le 4$", "E) $0 < x < 4$"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — ОДЗ: $2x - 4 > 0 \\implies x > 2$. Основание $0.5 < 1$, меняем знак: $2x - 4 < (0.5)^{-2} = 4 \\implies 2x < 8 \\implies x < 4$. Пересечение: $2 < x < 4$.",
          en: "C — Domain: $x > 2$. Flip sign ($0.5 < 1$): $2x - 4 < 4 \\implies x < 4$. Intersecting gives $2 < x < 4$."
        },
        distractors: {
          ru: ["A — забыли ОДЗ $x > 2$.", "B — забыли перевернуть знак при $0.5 < 1$."],
          en: ["A — omitted domain $x > 2$.", "B — forgot to flip the inequality sign."]
        }
      }
    },
    {
      id: "w3-q-m-5",
      subject: "Math",
      topic: "Inequalities & Modulus",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Сколько целых решений имеет неравенство $\\frac{x^2 - 9}{x - 1} \\le 0$ для $x \\ge -4$?",
        en: "How many integer solutions satisfy $\\frac{x^2 - 9}{x - 1} \\le 0$ for $x \\ge -4$?"
      },
      options: ["A) 3", "B) 4", "C) 5", "D) 6", "E) 7"],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — метод интервалов с корнями $-3, 1$ (выколота!), $3$: знак $\\le 0$ на $(-\\infty; -3] \\cup (1; 3]$. При условии $x \\ge -4$ целые решения: $-4, -3, 2, 3$ — всего 4 числа.",
          en: "B — intervals: $(-\\infty, -3] \\cup (1, 3]$. With $x \\ge -4$, the integer solutions are $-4, -3, 2, 3$ — 4 integers in total."
        },
        distractors: {
          ru: ["C — включили точку $x = 1$, делящую знаменатель на ноль."],
          en: ["C — mistakenly included $x = 1$, which makes the denominator zero."]
        }
      }
    },

    // --- MATH: Geometry & Trig (5) ---
    {
      id: "w3-q-m-6",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В прямоугольном треугольнике $ABC$ ($\\angle C = 90^\\circ$) угол $A = 2\\angle B$. Если гипотенуза $AB = 12\\text{ см}$, найдите площадь треугольника $ABC$.",
        en: "In right triangle $ABC$, $\\angle C = 90^\\circ$ and $\\angle A = 2\\angle B$. If hypotenuse $AB = 12\\text{ cm}$, find the area of triangle $ABC$."
      },
      options: {
        ru: ["A) $18\\text{ см}^2$", "B) $18\\sqrt{3}\\text{ см}^2$", "C) $36\\sqrt{3}\\text{ см}^2$", "D) $36\\text{ см}^2$", "E) $9\\sqrt{3}\\text{ см}^2$"],
        en: ["A) $18\\text{ cm}^2$", "B) $18\\sqrt{3}\\text{ cm}^2$", "C) $36\\sqrt{3}\\text{ cm}^2$", "D) $36\\text{ cm}^2$", "E) $9\\sqrt{3}\\text{ cm}^2$"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $\\angle B = 30^\\circ, \\angle A = 60^\\circ$. Катет $AC = 6$, катет $BC = 6\\sqrt{3}$. Площадь: $\\frac{1}{2} \\cdot 6 \\cdot 6\\sqrt{3} = 18\\sqrt{3}$.",
          en: "B — $\\angle B = 30^\\circ$, so legs are $6$ and $6\\sqrt{3}$. Area $= \\frac{1}{2} \\cdot 6 \\cdot 6\\sqrt{3} = 18\\sqrt{3}$."
        },
        distractors: {
          ru: ["C — забыли множитель $1/2$ в формуле площади."],
          en: ["C — forgot the $1/2$ factor in the triangle area formula."]
        }
      }
    },
    {
      id: "w3-q-m-7",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В треугольнике $ABC$ ($\\angle C = 90^\\circ$) высота $CH$, опущенная на гипотенузу $AB$, делит её на отрезки $AH = 3\\text{ см}$ и $HB = 12\\text{ см}$. Найдите $CH$.",
        en: "In triangle $ABC$, $\\angle C = 90^\\circ$. The perpendicular from $C$ to hypotenuse $AB$ meets it at $H$. If $AH = 3\\text{ cm}$ and $HB = 12\\text{ cm}$, find the length of $CH$."
      },
      options: {
        ru: ["A) 4 см", "B) 5 см", "C) 6 см", "D) 7.5 см", "E) 36 см"],
        en: ["A) 4 cm", "B) 5 cm", "C) 6 cm", "D) 7.5 cm", "E) 36 cm"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $CH^2 = AH \\cdot HB = 3 \\cdot 12 = 36 \\implies CH = 6\\text{ см}$.",
          en: "C — $CH^2 = AH \\cdot HB = 3 \\cdot 12 = 36 \\implies CH = 6\\text{ cm}$."
        },
        distractors: {
          ru: ["D — взяли среднее арифметическое $(3+12)/2$.", "E — забыли извлечь корень."],
          en: ["D — took the arithmetic mean.", "E — forgot the square root."]
        }
      }
    },
    {
      id: "w3-q-m-8",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Упростите выражение $\\cos^4(3\\alpha) - \\sin^4(3\\alpha)$.",
        en: "Simplify $\\cos^4(3\\alpha) - \\sin^4(3\\alpha)$."
      },
      options: [
        "A) $\\cos(3\\alpha)$",
        "B) $\\sin(6\\alpha)$",
        "C) $\\cos(6\\alpha)$",
        "D) $1$",
        "E) $\\cos(9\\alpha)$"
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $(\\cos^2 3\\alpha - \\sin^2 3\\alpha)(\\cos^2 3\\alpha + \\sin^2 3\\alpha) = \\cos(6\\alpha) \\cdot 1 = \\cos(6\\alpha)$.",
          en: "C — $(\\cos^2 3\\alpha - \\sin^2 3\\alpha)(\\cos^2 3\\alpha + \\sin^2 3\\alpha) = \\cos(6\\alpha)$."
        },
        distractors: {
          ru: ["A — забыли удвоить угол $3\\alpha$.", "D — перепутали с $\\cos^2 + \\sin^2 = 1$."],
          en: ["A — forgot to double $3\\alpha$.", "D — confused with $\\cos^2 + \\sin^2 = 1$."]
        }
      }
    }
  );
})();
