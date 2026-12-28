/* ============================================================
   data/week1-v2.js — Неделя 1: Быстрые победы (редакция v2: расширенные примеры для школьника)
   Источники: Cardiff Mock Papers, Cambridge Thinking Skills (9694),
   Stella Cottrell (Critical Thinking Skills), Alec Fisher, A-Level Core.

   Локализация: каждое локализуемое поле — объект { ru, en, mix }.
     mix — конспекты, ловушки и разборы по-русски, а вопросы и опции по-английски;
     ru  — всё по-русски (английские маркеры с переводом в скобках);
     en  — всё по-английски (уровень Oxford TSA / Cardiff Mock Paper).
   Читается через CDPi18n.L() / Ll() / Lq(), поэтому старые файлы
   week2..week5 со строками продолжают работать без изменений.
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= LESSONS (WEEK 1) =================
  D.lessons.push(
    {
      id: "w1-ct-1",
      subject: "CT",
      topic: "Tone & Neutrality",
      title: {
        ru: "Неделя 1: Нейтральность заголовков, «тихая» предвзятость и факт vs оценка",
        en: "Week 1: Headline Neutrality, “Quiet” Bias and Fact against Opinion",
        mix: "Неделя 1: Нейтральность заголовков, «тихая» предвзятость и факт vs оценка"
      },
      readTime: "8 мин",
      summary: {
        ru: "Учимся за 20 секунд отличать сухой факт от эмоциональной оценки и «тихой» предвзятости (at last (наконец-то), merely (всего лишь), clearly (очевидно), refused to (отказался)) на 4 подробных примерах.",
        en: "In twenty seconds, learn to tell a dry fact from an emotional judgement and from quiet bias (at last, merely, clearly, refused to), on four fully worked examples.",
        mix: "Учимся за 20 секунд отличать сухой факт от эмоциональной оценки и «тихой» предвзятости (at last, merely, clearly, refused to) на 4 подробных примерах."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Главная идея: как выглядит идеальный нейтральный текст",
            en: "1. The core idea: what a perfectly neutral text looks like",
            mix: "1. Главная идея: как выглядит идеальный нейтральный текст"
          },
          content: {
            ru:
              "<p>В тесте Cardiff и Cambridge Thinking Skills тебя часто просят выбрать <strong>самый нейтральный заголовок или пересказ</strong> (<em>most neutral / most objective / least biased</em>).</p>" +
              "<p><strong>Золотое правило:</strong> нейтральный текст похож на сухой протокол робота. В нём есть только <strong>что произошло</strong>, <strong>какие цифры</strong> и <strong>почему (по словам отчёта)</strong> — и <strong>ноль эмоций, советов или намёков на то, хорошо это или плохо</strong>.</p>" +
              "<p>По учебникам <strong>Stella Cottrell</strong> и <strong>Alec Fisher</strong> предвзятость прячется в трёх вещах:</p>" +
              "<ul>" +
              "<li><strong>1) Громкие эмоции (эмоционально окрашенная лексика):</strong> слова, которые вызывают жалость, злость или восторг: <em>бессердечный, катастрофа, чудо, гениальный</em>.</li>" +
              "<li><strong>2) «Тихая» предвзятость (самая частая ловушка!):</strong> текст выглядит спокойным, но в нём стоит маленькое слово-оценка: <code>at last</code> («наконец-то» — автор рад!), <code>merely</code> («всего лишь» — принижает), <code>claimed</code> («заявил» — автор сомневается), <code>admitted</code> («признался» — как будто виноват), <code>failed to</code> / <code>refused to</code> («не смог» / «отказался» — приписывает плохие намерения).</li>" +
              "<li><strong>3) Факт наблюдения против домисла:</strong> пиши то, что реально зафиксировано (<em>«не пожертвовал»</em>), а не домысел о характере человека (<em>«жадно отказался помочь»</em>).</li>" +
              "</ul>",
            en:
              "<p>In the Cardiff and Cambridge Thinking Skills papers you are often asked to pick <strong>the most neutral headline or summary</strong> (<em>most neutral / most objective / least biased</em>).</p>" +
              "<p><strong>The golden rule:</strong> a neutral text reads like a machine's dry record. It contains only <strong>what happened</strong>, <strong>which figures</strong> and <strong>why, according to the report</strong> — and <strong>no emotion, advice or hint as to whether that is good or bad</strong>.</p>" +
              "<p>Following <strong>Stella Cottrell</strong> and <strong>Alec Fisher</strong>, bias hides in three places:</p>" +
              "<ul>" +
              "<li><strong>1) Loud emotion (emotive language):</strong> words that provoke pity, anger or delight: <em>heartless, disastrous, a miracle, brilliant</em>.</li>" +
              "<li><strong>2) Quiet bias, the commonest trap of all:</strong> the text looks calm, yet a small evaluative word is doing the work — <code>at last</code> (the writer is pleased), <code>merely</code> (belittles), <code>claimed</code> (the writer doubts it), <code>admitted</code> (as if guilty), <code>failed to</code> / <code>refused to</code> (imputing bad intent).</li>" +
              "<li><strong>3) Observation against judgement:</strong> record what was actually observed (<em>'made no donation'</em>), not a guess about the person's character (<em>'greedily refused to help'</em>).</li>" +
              "</ul>",
            mix:
              "<p>В тесте Cardiff и Cambridge Thinking Skills тебя часто просят выбрать <strong>самый нейтральный заголовок или пересказ</strong> (<em>most neutral / most objective / least biased</em>).</p>" +
              "<p><strong>Золотое правило:</strong> нейтральный текст похож на сухой протокол робота. В нём есть только <strong>что произошло</strong>, <strong>какие цифры</strong> и <strong>почему (по словам отчёта)</strong> — и <strong>ноль эмоций, советов или намёков на то, хорошо это или плохо</strong>.</p>" +
              "<p>По учебникам <strong>Stella Cottrell</strong> и <strong>Alec Fisher</strong> предвзятость прячется в трёх вещах:</p>" +
              "<ul>" +
              "<li><strong>1) Громкие эмоции (Emotive language):</strong> слова, которые вызывают жалость, злость или восторг: <em>бессердечный, катастрофа, чудо, гениальный</em>.</li>" +
              "<li><strong>2) «Тихая» предвзятость (самая частая ловушка!):</strong> текст выглядит спокойным, но в нём стоит маленькое слово-оценка: <code>at last</code> («наконец-то» — автор рад!), <code>merely</code> («всего лишь» — принижает), <code>claimed</code> («заявил» — автор сомневается), <code>admitted</code> («признался» — как будто виноват), <code>failed to</code> / <code>refused to</code> (приписывает плохие намерения).</li>" +
              "<li><strong>3) Факт наблюдения vs Домысел (Observation vs Judgement):</strong> пиши то, что реально зафиксировано (<em>«не пожертвовал»</em>), а не домысел о характере человека (<em>«жадно отказался помочь»</em>).</li>" +
              "</ul>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "2. Словарь «красных флагов»",
            en: "2. The red-flag word bank",
            mix: "2. Словарь «красных флагов» (English Red-Flag Bank)"
          },
          content: {
            ru:
              "<p>Если видишь в варианте ответа хотя бы одно слово из списка ниже — ставь крестик и ищи более сухой вариант:</p>" +
              "<ul>" +
              "<li><strong>Кричащие эмоции (сразу минус):</strong> <code>shocking</code> (потрясающий), <code>disastrous</code> (катастрофический), <code>heartless</code> (бессердечный), <code>reckless</code> (безрассудный), <code>catastrophic</code> (губительный), <code>miracle</code> (чудо), <code>brilliant</code> (блестящий), <code>ruin</code> (губить), <code>cripple</code> (калечить), <code>for good</code> (навсегда, с драмой), <code>much-loved</code> (любимый всеми).</li>" +
              "<li><strong>«Тихие» слова-ловушки:</strong> <code>at last</code> (наконец-то), <code>finally</code> (наконец), <code>merely</code> (всего лишь), <code>actually</code> (на самом деле), <code>claimed</code> (заявил), <code>admitted</code> (признался), <code>refused to</code> (отказался), <code>failed to</code> (не смог), <code>selfishly</code> (эгоистично), <code>pointless</code> (бессмысленно), <code>outdated</code> (устаревший), <code>rigid</code> (негнущийся).</li>" +
              "<li><strong>Давление и абсолюты:</strong> <code>obviously</code> (очевидно), <code>clearly</code> (несомненно), <code>naturally</code> (естественно), <code>everyone knows</code> (все знают), <code>proves</code> (доказывает), <code>guarantees</code> (гарантирует), <code>eliminates all</code> (устраняет всё), <code>always</code> (всегда), <code>never</code> (никогда).</li>" +
              "</ul>" +
              "<p><strong>Как звучат правильные нейтральные слова:</strong> <code>reports</code> (сообщает), <code>states</code> (отмечает), <code>suggests</code> (позволяет предположить), <code>may be associated with</code> (может быть связано с), <code>following a review</code> (по итогам проверки), <code>rather than</code> (вместо), <code>alongside</code> (наряду с).</p>",
            en:
              "<p>If an option contains even one word from the lists below, cross it out and look for a drier one:</p>" +
              "<ul>" +
              "<li><strong>Shouting emotion, an instant minus:</strong> <code>shocking</code>, <code>disastrous</code>, <code>heartless</code>, <code>reckless</code>, <code>catastrophic</code>, <code>miracle</code>, <code>brilliant</code>, <code>ruin</code>, <code>cripple</code>, <code>for good</code> (used dramatically to mean 'for ever'), <code>much-loved</code>.</li>" +
              "<li><strong>Quiet trap words:</strong> <code>at last</code>, <code>finally</code>, <code>merely</code>, <code>actually</code>, <code>claimed</code>, <code>admitted</code>, <code>refused to</code>, <code>failed to</code>, <code>selfishly</code>, <code>pointless</code>, <code>outdated</code>, <code>rigid</code>.</li>" +
              "<li><strong>Pressure and absolutes:</strong> <code>obviously</code>, <code>clearly</code>, <code>naturally</code>, <code>everyone knows</code>, <code>proves</code>, <code>guarantees</code>, <code>eliminates all</code>, <code>always</code>, <code>never</code>.</li>" +
              "</ul>" +
              "<p><strong>What sound neutral wording looks like:</strong> <code>reports</code>, <code>states</code>, <code>suggests</code>, <code>may be associated with</code>, <code>following a review</code>, <code>rather than</code>, <code>alongside</code>.</p>",
            mix:
              "<p>Если видишь в варианте ответа хотя бы одно слово из левой колонки — ставь крестик и ищи более сухой вариант:</p>" +
              "<ul>" +
              "<li><strong>Кричащие эмоции (сразу минус):</strong> <code>shocking</code>, <code>disastrous</code>, <code>heartless</code>, <code>reckless</code>, <code>catastrophic</code>, <code>miracle</code>, <code>brilliant</code>, <code>ruin</code>, <code>cripple</code>, <code>for good</code> (в значении «навсегда с драмой»), <code>much-loved</code>.</li>" +
              "<li><strong>«Тихие» слова-ловушки:</strong> <code>at last</code>, <code>finally</code>, <code>merely</code>, <code>actually</code>, <code>claimed</code>, <code>admitted</code>, <code>refused to</code>, <code>failed to</code>, <code>selfishly</code>, <code>pointless</code>, <code>outdated</code>, <code>rigid</code>.</li>" +
              "<li><strong>Давление и абсолюты:</strong> <code>obviously</code>, <code>clearly</code>, <code>naturally</code>, <code>everyone knows</code>, <code>proves</code>, <code>guarantees</code>, <code>eliminates all</code>, <code>always</code>, <code>never</code>.</li>" +
              "</ul>" +
              "<p><strong>Как звучат правильные нейтральные слова:</strong> <code>reports</code>, <code>states</code>, <code>suggests</code>, <code>may be associated with</code>, <code>following a review</code>, <code>rather than</code>, <code>alongside</code>.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Четыре разобранных примера (как рассуждать на тесте)",
            en: "3. Four worked examples: how to reason through the paper",
            mix: "3. Четыре разобранных примера (как рассуждать на тесте)"
          },
          content: {
            ru:
              "<p><strong>Пример 1 (Закрытие бассейна — «тихая» ловушка):</strong> Городской совет закрывает старый бассейн после проверки расходов.</p>" +
              "<ul>" +
              "<li>❌ <em>Heartless officials kill much-loved pool</em> («Бессердечные чиновники губят любимый бассейн») — кричащие эмоции (<code>heartless</code>, <code>kill</code>, <code>much-loved</code>).</li>" +
              "<li>❌ <em>City saves money <strong>at last</strong> by closing old pool</em> («Город наконец-то экономит, закрыв старый бассейн») — <strong>ловушка!</strong> Написано спокойно, но <code>at last</code> («наконец-то») выдаёт радость автора.</li>" +
              "<li>✅ <em>City to close pool after review of running costs</em> («Город закроет бассейн по итогам проверки расходов на содержание») — сухое действие и причина из отчёта.</li>" +
              "</ul>" +
              "<p><strong>Пример 2 (Баланс двух сторон):</strong> В школе обсуждают продлить учебный год на 2 недели: сторонники говорят о пользе для знаний, профсоюз учителей — об усталости и счетах за электричество.</p>" +
              "<ul>" +
              "<li>❌ <em>Greedy unions block vital reform</em> («Жадные профсоюзы тормозят нужную реформу») — односторонне и грубо.</li>" +
              "<li>❌ <em>Extending the school year guarantees better grades</em> («Продление учебного года гарантирует лучшие оценки») — абсолют <code>guarantees</code>, которого в тексте нет.</li>" +
              "<li>✅ <em>The proposal faces debate over learning benefits versus staff workload and costs</em> («Предложение вызывает спор: польза для учёбы против нагрузки учителей и расходов») — названы <strong>обе</strong> стороны, без оценки, кто прав.</li>" +
              "</ul>" +
              "<p><strong>Пример 3 (Машина и проволока — наблюдение против домисла):</strong></p>" +
              "<ul>" +
              "<li>✅ <em>«Я видел, как мужчина открыл дверь машины проволокой и уехал»</em> — чистое наблюдение.</li>" +
              "<li>❌ <em>«Я видел, как мужчина <strong>угнал</strong> машину»</em> — домысел: возможно, он просто захлопнул ключи внутри своей машины!</li>" +
              "</ul>" +
              "<p><strong>Пример 4 (Научное исследование):</strong> Небольшое исследование показало связь между зелёным чаем и меньшим стрессом.</p>" +
              "<ul>" +
              "<li>❌ <em>Study proves green tea eliminates all stress</em> («Исследование доказывает, что зелёный чай устраняет весь стресс») — слова <code>proves</code> («доказывает») и <code>eliminates all</code> («устраняет всё») слишком категоричны.</li>" +
              "<li>✅ <em>Early findings suggest green tea may be associated with slightly lower stress levels in some adults</em> («Ранние данные позволяют предположить, что зелёный чай может быть связан с несколько более низким уровнем стресса у части взрослых») — аккуратные слова <code>suggest</code>, <code>may</code>, <code>some</code>.</li>" +
              "</ul>",
            en:
              "<p><strong>Example 1, closing the pool, the quiet trap:</strong> a city council closes an old swimming pool after reviewing its running costs.</p>" +
              "<ul>" +
              "<li>❌ <em>Heartless officials kill much-loved pool.</em> — shouting emotion (<code>heartless</code>, <code>kill</code>, <code>much-loved</code>).</li>" +
              "<li>❌ <em>City saves money <strong>at last</strong> by closing old pool.</em> — <strong>the trap:</strong> it reads calmly, but <code>at last</code> gives the writer's satisfaction away.</li>" +
              "<li>✅ <em>City to close pool after review of running costs.</em> — a dry action plus the reason taken from the report.</li>" +
              "</ul>" +
              "<p><strong>Example 2, balancing two sides:</strong> a school debates extending the year by two weeks; supporters cite the benefit to learning, the teachers' union cites fatigue and electricity bills.</p>" +
              "<ul>" +
              "<li>❌ <em>Greedy unions block vital reform.</em> — one-sided and blunt.</li>" +
              "<li>❌ <em>Extending the school year guarantees better grades.</em> — the absolute <code>guarantees</code>, which the text never claims.</li>" +
              "<li>✅ <em>The proposal faces debate over learning benefits versus staff workload and costs.</em> — <strong>both</strong> sides are named, with no verdict on who is right.</li>" +
              "</ul>" +
              "<p><strong>Example 3, the car and the wire, observation against judgement:</strong></p>" +
              "<ul>" +
              "<li>✅ <em>'I saw a man open the car door with a wire and drive off.'</em> — pure observation.</li>" +
              "<li>❌ <em>'I saw a man <strong>steal</strong> the car.'</em> — a judgement: he may simply have locked his own keys inside!</li>" +
              "</ul>" +
              "<p><strong>Example 4, a scientific study:</strong> a small study found a link between green tea and lower stress.</p>" +
              "<ul>" +
              "<li>❌ <em>Study proves green tea eliminates all stress.</em> — <code>proves</code> and <code>eliminates all</code> are far too categorical.</li>" +
              "<li>✅ <em>Early findings suggest green tea may be associated with slightly lower stress levels in some adults.</em> — the careful words <code>suggest</code>, <code>may</code> and <code>some</code>.</li>" +
              "</ul>",
            mix:
              "<p><strong>Пример 1 (Закрытие бассейна — «тихая» ловушка):</strong> Городской совет закрывает старый бассейн после проверки расходов.</p>" +
              "<ul>" +
              "<li>❌ <em>Heartless officials kill much-loved pool.</em> — Кричащие эмоции (<code>heartless</code>, <code>kill</code>, <code>much-loved</code>).</li>" +
              "<li>❌ <em>City saves money <strong>at last</strong> by closing old pool.</em> — <strong>Ловушка!</strong> Написано спокойно, но <code>at last</code> («наконец-то») показывает радость автора.</li>" +
              "<li>✅ <em>City to close pool after review of running costs.</em> — Сухое действие + причина из отчёта.</li>" +
              "</ul>" +
              "<p><strong>Пример 2 (Баланс двух сторон):</strong> В школе обсуждают продление учебного года на 2 недели: сторонники говорят о пользе для знаний, профсоюз учителей — об усталости и счетах за свет.</p>" +
              "<ul>" +
              "<li>❌ <em>Greedy unions block vital reform.</em> — Однобоко и грубо.</li>" +
              "<li>❌ <em>Extending the school year guarantees better grades.</em> — Абсолют <code>guarantees</code>, о котором не сказано в тексте.</li>" +
              "<li>✅ <em>The proposal faces debate over learning benefits versus staff workload and costs.</em> — Названы <strong>обе</strong> стороны без оценки, кто прав.</li>" +
              "</ul>" +
              "<p><strong>Пример 3 (Машина и проволока — Observation vs Judgement):</strong></p>" +
              "<ul>" +
              "<li>✅ <em>«Я видел, как мужчина открыл дверь машины проволокой и уехал»</em> — чистое наблюдение.</li>" +
              "<li>❌ <em>«Я видел, как мужчина <strong>угнал</strong> машину»</em> — домысел: может, он просто захлопнул ключи внутри своей машины!</li>" +
              "</ul>" +
              "<p><strong>Пример 4 (Научное исследование):</strong> Небольшое исследование показало связь между зелёным чаем и меньшим стрессом.</p>" +
              "<ul>" +
              "<li>❌ <em>Study proves green tea eliminates all stress.</em> — Слова <code>proves</code> и <code>eliminates all</code> слишком категоричны.</li>" +
              "<li>✅ <em>Early findings suggest green tea may be associated with slightly lower stress levels in some adults.</em> — Аккуратные слова <code>suggest</code>, <code>may</code>, <code>some</code>.</li>" +
              "</ul>"
          }
        }
      ]
    },    {
      id: "w1-ct-2",
      subject: "CT",
      topic: "Data & Number Traps",
      title: {
        ru: "Неделя 1: Четыре числовые ловушки (графики, среднее, база процента, доля на человека)",
        en: "Week 1: Four Numerical Traps (charts, averages, percentage base, per head)",
        mix: "Неделя 1: Четыре числовые ловушки (графики, среднее, база процента, per capita)"
      },
      readTime: "8 мин",
      summary: {
        ru: "Разбираем на простых цифрах 4 трюка, которыми авторы теста пытаются обмануть внимание: обрезанная ось, среднее против медианы, доля на человека и база процента.",
        en: "Four tricks the paper's authors use to bend your attention, worked through on plain numbers: a truncated axis, mean against median, rates per head and the base of a percentage.",
        mix: "Разбираем на простых цифрах 4 трюка, которыми авторы теста пытаются обмануть внимание: обрезанная ось, mean vs median, доля на человека и база процента."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Четыре числовые ловушки простым языком",
            en: "1. The four numerical traps in plain language",
            mix: "1. Четыре числовые ловушки простым языком"
          },
          content: {
            ru:
              "<ol>" +
              "<li><strong>Обрезанная ось графика:</strong> продажи выросли с 92 до 96 (чуть больше 4%), но ось Y на картинке начинается не с 0, а с 90. Тогда столбик 92 имеет высоту 2 клетки, а столбик 96 — высоту 6 клеток (визуально <strong>в 3 раза выше</strong>!). Всегда проверяй, начинается ли ось с нуля.</li>" +
              "<li><strong>Среднее значение против медианы:</strong><br>" +
              "• <em>Медиана</em> — это оценка ученика, который стоит <strong>ровно посередине</strong> шеренги. Если медиана = 50, значит <strong>минимум половина класса</strong> набрала 50 и выше.<br>" +
              "• <em>Среднее значение</em> — это сумма всех баллов, поделённая на число людей. Оно легко «уезжает» вверх из-за пары отличников! Например, у 5 учеников баллы <code>50, 50, 50, 100, 100</code>. Медиана = 50, среднее = $(50+50+50+100+100)/5 = 70$. При этом 70 и выше набрали только 2 человека из 5 (меньше половины!).</li>" +
              "<li><strong>Штуки против доли на душу населения:</strong> сравнивать города по общему числу аварий нечестно, если в одном городе 30 000 человек, а в другом 3 000. Всегда дели на население!</li>" +
              "<li><strong>Процентные пункты против относительного роста:</strong> если рейтинг вырос с 80% до 90%, он вырос на <strong>10 процентных пунктов</strong>, но относительно старых 80% это рост на $\\frac{10}{80} = 12.5\\%$ (а не «на 10%»!). А вот рост с 10% до 20% — это тоже 10 п.п., но уже $\\frac{10}{10} = +100\\%$ (в 2 раза!).</li>" +
              "</ol>",
            en:
              "<ol>" +
              "<li><strong>The truncated axis:</strong> sales rose from 92 to 96, a little over four per cent, yet the vertical axis on the chart starts at 90 rather than 0. The bar for 92 is then two units tall and the bar for 96 six units tall, so February looks <strong>three times higher</strong> for no reason. Always check whether the axis starts at zero.</li>" +
              "<li><strong>The mean against the median:</strong><br>" +
              "• The <em>median</em> is the mark of the pupil standing <strong>exactly in the middle</strong> of the line. A median of 50 means <strong>at least half the class</strong> scored 50 or more.<br>" +
              "• The <em>mean</em> is the total of all marks divided by the number of people, and a couple of high scorers push it up easily. With five pupils scoring <code>50, 50, 50, 100, 100</code> the median is 50 and the mean is $(50+50+50+100+100)/5 = 70$, yet only two of the five, fewer than half, scored 70 or more.</li>" +
              "<li><strong>Raw counts against rates per head:</strong> comparing two towns on total accidents is unfair when one has 30,000 residents and the other 3,000. Always divide by the population.</li>" +
              "<li><strong>Percentage points against relative growth:</strong> a rating rising from 80% to 90% has risen by <strong>ten percentage points</strong>, but relative to the old 80% that is growth of $\\frac{10}{80} = 12.5\\%$, not 10%. A rise from 10% to 20% is also ten points, yet here $\\frac{10}{10} = +100\\%$, a doubling.</li>" +
              "</ol>",
            mix:
              "<ol>" +
              "<li><strong>Обрезанная ось графика (Truncated Axis):</strong> продажи выросли с 92 до 96 (чуть больше 4%), но ось Y на картинке начинается не с 0, а с 90. Тогда столбик 92 имеет высоту 2 клетки, а столбик 96 — высоту 6 клеток (визуально <strong>в 3 раза выше</strong>!). Всегда проверяй, с нуля ли начинается ось.</li>" +
              "<li><strong>Среднее (Mean) vs Медиана (Median):</strong><br>" +
              "• <em>Медиана</em> — это оценка ученика, который стоит <strong>ровно посередине</strong> шеренги. Если медиана = 50, значит <strong>минимум половина класса</strong> набрала 50 и выше.<br>" +
              "• <em>Среднее (Mean)</em> — это сумма всех баллов, поделённая на число людей. Оно легко «уезжает» вверх из-за пары отличников! Например, у 5 учеников баллы <code>50, 50, 50, 100, 100</code>. Медиана = 50, Среднее = $(50+50+50+100+100)/5 = 70$. При этом 70+ набрали только 2 человека из 5 (меньше половины!).</li>" +
              "<li><strong>Штуки vs На душу населения (Per capita / Like with like):</strong> сравнивать города по общему числу аварий нечестно, если в одном городе 30 000 человек, а в другом 3 000. Всегда дели на население!</li>" +
              "<li><strong>Процентные пункты vs Относительный рост:</strong> если рейтинг вырос с 80% до 90%, он вырос на <strong>10 процентных пунктов</strong>, но относительно старых 80% это рост на $\\frac{10}{80} = 12.5\\%$ (а не «на 10%»!). А вот рост с 10% до 20% — это тоже 10 п.п., но уже $\\frac{10}{10} = +100\\%$ (в 2 раза!).</li>" +
              "</ol>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "2. Ловушка «База процента» и «Маленькая база»",
            en: "2. The percentage-base trap and the small base",
            mix: "2. Ловушка «База процента» и «Маленькая база»"
          },
          content: {
            ru:
              "<ul>" +
              "<li><strong>Перестановка базы процента:</strong> фраза <em>«80% тех, кто играет в шахматы, учатся на пятёрки»</em> <strong>НЕ означает</strong>, что 80% отличников играют в шахматы! Процент взят от шахматистов, а не от всех отличников.</li>" +
              "<li><strong>Маленькая база:</strong> заголовок <em>«Кражи выросли на 50%!»</em> звучит страшно. Но если в прошлом году было 2 кражи, а в этом стало 3, то рост $(3-2)/2 = 50\\%$ — <strong>математически правда, но вводящая в заблуждение</strong>. Важно: это именно <em>вводящее в заблуждение</em>, а не <em>ложь</em>!</li>" +
              "</ul>",
            en:
              "<ul>" +
              "<li><strong>Reversing the base of a percentage:</strong> the claim that <em>'80% of those who play chess get top marks'</em> does <strong>not</strong> mean that 80% of the top pupils play chess. The percentage is taken from the chess players, not from all the high achievers.</li>" +
              "<li><strong>The small base:</strong> the headline <em>'Thefts up 50%'</em> sounds alarming. If there were 2 thefts last year and 3 this year, the rise $(3-2)/2 = 50\\%$ is <strong>arithmetically true yet misleading</strong>. The point is that it is <em>misleading</em>, not <em>false</em>.</li>" +
              "</ul>",
            mix:
              "<ul>" +
              "<li><strong>Перестановка базы процента:</strong> фраза <em>«80% тех, кто играет в шахматы, учатся на пятёрки»</em> <strong>НЕ означает</strong>, что 80% отличников играют в шахматы! Процент взят от шахматистов, а не от всех отличников.</li>" +
              "<li><strong>Маленькая база (Small Base):</strong> заголовок <em>«Кражи выросли на 50%!»</em> звучит страшно. Но если в прошлом году было 2 кражи, а в этом стало 3, то рост $(3-2)/2 = 50\\%$ — <strong>математически правда, но вводящая в заблуждение (true, but misleading)</strong>. Важно: это именно <em>misleading</em>, а не «ложь» (<em>false</em>)!</li>" +
              "</ul>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "3. Три разобранных примера с числами",
            en: "3. Three worked numerical examples",
            mix: "3. Три разобранных примера с числами"
          },
          content: {
            ru:
              "<p><strong>Пример 1 (Трюк с подстановкой удобного числа):</strong> В школе 80% шахматистов входят в сборную по олимпиадной математике. Значит ли это, что большинство в сборной играет в шахматы?</p>" +
              "<p><em>Решение:</em> Придумай удобные числа! Пусть в школе всего <strong>5 шахматистов</strong> $\\to$ 4 из них (80%) в сборной. А в самой сборной может быть <strong>100 человек</strong>! Тогда шахматистов в сборной всего $4/100 = 4\\%$. Вывод: 80% относится только к группе шахматистов.</p>" +
              "<p><strong>Пример 2 (Доля на человека):</strong> В городе A (3 000 жителей) было 45 аварий, а в городе B (30 000 жителей) — 300 аварий. Где опаснее на одного жителя?</p>" +
              "<p><em>Решение:</em> В городе A: $45 / 3000 = 15$ аварий на 1 000 жителей. В городе B: $300 / 30000 = 10$ аварий на 1 000 жителей. В маленьком городе A риск на жителя в 1.5 раза выше!</p>" +
              "<p><strong>Пример 3 (Среднее и медиана):</strong> В отделе из 5 человек зарплата 4 сотрудников по 100 000 тг, а у директора 600 000 тг. Медиана = 100 000 тг (реальная картина), а среднее = $(400 + 600)/5 = 200\\,000$ тг — вдвое больше, чем получает почти весь отдел!</p>",
            en:
              "<p><strong>Example 1, substituting a convenient number:</strong> in a school, 80% of the chess players are on the mathematics olympiad team. Does that mean most of the team play chess?</p>" +
              "<p><em>Solution:</em> invent convenient numbers. Let the school have just <strong>five chess players</strong>, of whom 4 (80%) are on the team, while the team itself holds <strong>a hundred students</strong>. Chess players are then $4/100 = 4\\%$ of it. The 80% describes the chess players and nobody else.</p>" +
              "<p><strong>Example 2, rates per head:</strong> town A (3,000 residents) had 45 accidents and town B (30,000 residents) had 300. Which is the more dangerous place per resident?</p>" +
              "<p><em>Solution:</em> in town A, $45 / 3000 = 15$ accidents per 1,000 residents; in town B, $300 / 30000 = 10$ per 1,000. The risk per head is 1.5 times higher in the smaller town A.</p>" +
              "<p><strong>Example 3, the mean and the median:</strong> in a department of five people, four staff earn 100,000 tenge and the director earns 600,000. The median is 100,000 tenge, which is the real picture, while the mean is $(400 + 600)/5 = 200\\,000$ tenge, twice what almost the whole department actually earns.</p>",
            mix:
              "<p><strong>Пример 1 (Трюк с подстановкой числа 100):</strong> В школе 80% шахматистов входят в сборную по математике. Значит ли это, что большинство в сборной играет в шахматы?</p>" +
              "<p><em>Решение:</em> Придумай удобные числа! Пусть в школе всего <strong>5 шахматистов</strong> $\\to$ 4 из них (80%) в сборной. А в самой сборной может быть <strong>100 человек</strong>! Тогда шахматистов в сборной всего $4/100 = 4\\%$. Вывод: 80% относится только к группе шахматистов.</p>" +
              "<p><strong>Пример 2 (Per capita):</strong> В городе A (3 000 жителей) было 45 аварий, а в городе B (30 000 жителей) — 300 аварий. Где опаснее на одного жителя?</p>" +
              "<p><em>Решение:</em> В городе A: $45 / 3000 = 15$ аварий на 1 000 жителей. В городе B: $300 / 30000 = 10$ аварий на 1 000 жителей. В маленьком городе A риск на жителя в 1.5 раза выше!</p>" +
              "<p><strong>Пример 3 (Среднее и медиана):</strong> В отделе из 5 человек зарплата 4 сотрудников по 100 000 тг, а у директора 600 000 тг. Медиана = 100 000 тг (реальная картина), а среднее = $(400 + 600)/5 = 200\\,000$ тг — вдвое больше, чем получает почти весь отдел!</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "4. Два процента подряд — цепочка множителей",
            en: "4. Two percentages in a row: the multiplier chain",
            mix: "4. Два процента подряд — цепочка множителей (multiplier chain)"
          },
          content: {
            ru:
              "<p><strong>Правило:</strong> каждое процентное изменение — это множитель: снижение на 50% = $\\times 0.5$, снижение на 20% = $\\times 0.8$, рост на 50% = $\\times 1.5$. Последовательные проценты <strong>умножаются</strong>, а не складываются: у каждого процента своя база.</p>" +
              "<p><strong>Пример 1: снижение на 50%, затем ещё на 20% — уже от новой цены.</strong> Пусть цена была 100:</p>" +
              "<ul>" +
              "<li>Первое снижение: $100 \\times 0.5 = 50$.</li>" +
              "<li>Второе снижение (считается уже от 50!): $50 \\times 0.8 = 40$.</li>" +
              "<li>Цепочка множителей: $0.5 \\times 0.8 = 0.4$ — итоговая цена составляет 40% от исходной, значит чистое снижение $= 100\\% - 40\\% = 60\\%$.</li>" +
              "</ul>" +
              "<p>❌ Ловушка школьной интуиции: складывать проценты, $-50\\% + (-20\\%) = -70\\%$, — неверно: второй процент берётся от <em>новой</em> базы (50), а не от исходных 100.</p>" +
              "<p><strong>Пример 2: рост на 50%, затем снижение на 20%.</strong> Цепочка: $1.5 \\times 0.8 = 1.2$ — чистый рост $+20\\%$ (а не $+30\\%$!). Проверка на цене 100: $100 \\times 1.5 = 150$, затем $150 \\times 0.8 = 120$.</p>" +
              "<p><strong>Бонус-ловушка:</strong> «снизить на 50%, затем поднять на 50%» — это НЕ возврат к старту: $0.5 \\times 1.5 = 0.75$, итог на 25% ниже исходного.</p>",
            en:
              "<p><strong>The rule:</strong> every percentage change is a multiplier: a 50% cut is $\\times 0.5$, a 20% cut is $\\times 0.8$, a 50% rise is $\\times 1.5$. Consecutive percentages <strong>multiply</strong>; they do not add, because each percentage has its own base.</p>" +
              "<p><strong>Example 1: down 50%, then down a further 20% of the new price.</strong> Let the price be 100:</p>" +
              "<ul>" +
              "<li>First cut: $100 \\times 0.5 = 50$.</li>" +
              "<li>Second cut (now off 50!): $50 \\times 0.8 = 40$.</li>" +
              "<li>The multiplier chain: $0.5 \\times 0.8 = 0.4$ — the final price is 40% of the original, so the net change is a 60% drop.</li>" +
              "</ul>" +
              "<p>The school-intuition trap: adding the percentages, $-50\\% + (-20\\%) = -70\\%$, is wrong — the second percentage is taken off the <em>new</em> base (50), not the original 100.</p>" +
              "<p><strong>Example 2: up 50%, then down 20%.</strong> The chain: $1.5 \\times 0.8 = 1.2$ — a net rise of $+20\\%$ (not $+30\\%$!). Check on a price of 100: $100 \\times 1.5 = 150$, then $150 \\times 0.8 = 120$.</p>" +
              "<p><strong>Bonus trap:</strong> 'down 50%, then up 50%' is NOT a return to the start: $0.5 \\times 1.5 = 0.75$, so the result sits 25% below the original.</p>",
            mix:
              "<p><strong>Правило:</strong> каждое процентное изменение — это множитель (multiplier): снижение на 50% = $\\times 0.5$, снижение на 20% = $\\times 0.8$, рост на 50% = $\\times 1.5$. Последовательные проценты <strong>умножаются</strong>, а не складываются: у каждого процента своя база.</p>" +
              "<p><strong>Пример 1: снижение на 50%, затем ещё на 20% — уже от новой цены.</strong> Пусть цена была 100:</p>" +
              "<ul>" +
              "<li>Первое снижение: $100 \\times 0.5 = 50$.</li>" +
              "<li>Второе снижение (считается уже от 50!): $50 \\times 0.8 = 40$.</li>" +
              "<li>Цепочка множителей (multiplier chain): $0.5 \\times 0.8 = 0.4$ — итоговая цена составляет 40% от исходной, значит чистое снижение $= 100\\% - 40\\% = 60\\%$.</li>" +
              "</ul>" +
              "<p>❌ Ловушка школьной интуиции: складывать проценты, $-50\\% + (-20\\%) = -70\\%$, — неверно: второй процент берётся от <em>новой</em> базы (50), а не от исходных 100.</p>" +
              "<p><strong>Пример 2: рост на 50%, затем снижение на 20%.</strong> Цепочка: $1.5 \\times 0.8 = 1.2$ — чистый рост $+20\\%$ (а не $+30\\%$!). Проверка на цене 100: $100 \\times 1.5 = 150$, затем $150 \\times 0.8 = 120$.</p>" +
              "<p><strong>Бонус-ловушка:</strong> «снизить на 50%, затем поднять на 50%» — это НЕ возврат к старту: $0.5 \\times 1.5 = 0.75$, итог на 25% ниже исходного.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "5. Если знаменателя нет — ищи его среди данных",
            en: "5. When the denominator is missing: find it among the data",
            mix: "5. Если знаменателя нет — ищи его среди данных (найти denominator)"
          },
          content: {
            ru:
              "<p><strong>Правило:</strong> сравнение «на душу населения» (per capita) требует деления на население. Если численность не дана прямо — <strong>найди её среди данных</strong>: в сноске, в другой строке таблицы или как отношение между объектами. Сравнение голых абсолютных чисел без знаменателя — ловушка.</p>" +
              "<p><strong>Мини-пример (паттерн задач №7/№11).</strong> Дано: в школе A — 60 компьютеров на 1 500 учеников; в школе B — 90 компьютеров, а про учеников школы B сказано лишь одно: что их <strong>вдвое больше</strong>, чем в школе A. Где компьютеров на ученика больше?</p>" +
              "<ol>" +
              "<li><strong>Шаг 1.</strong> Запиши, что именно сравниваешь: «компьютеры <em>на ученика</em>» — значит знаменатель — ученики, и он нужен для обеих школ.</li>" +
              "<li><strong>Шаг 2.</strong> Знаменатель школы B прямо не назван — вычисли его: $1500 \\times 2 = 3000$ учеников.</li>" +
              "<li><strong>Шаг 3.</strong> Посчитай оба отношения: школа A — $60/1500 = 0.04$, то есть 1 компьютер на 25 учеников; школа B — $90/3000 = 0.03$, то есть 1 компьютер на 33-го ученика.</li>" +
              "<li><strong>Шаг 4.</strong> Вывод: в школе A обеспеченность выше ($\\frac{1}{25} > \\frac{1}{33}$), хотя в штуках у школы B компьютеров в полтора раза больше.</li>" +
              "</ol>" +
              "<p><strong>Алгоритм на экзамен:</strong> 1) запиши, «на что делить»; 2) найди знаменатель — прямой или через отношение; 3) посчитай оба отношения; 4) сравни только их — никогда голые штуки.</p>",
            en:
              "<p><strong>The rule:</strong> a per-capita comparison requires dividing by the population. When the population is not given directly, <strong>find it among the data</strong>: in a footnote, in another row of the table, or as a relation between the objects. Comparing bare counts without a denominator is the trap.</p>" +
              "<p><strong>Mini example (the pattern of tasks #7/#11).</strong> Given: school A has 60 computers for 1,500 pupils; school B has 90 computers, and about school B's pupils we are told only one thing — that there are <strong>twice as many</strong> as in school A. Where are there more computers per pupil?</p>" +
              "<ol>" +
              "<li><strong>Step 1.</strong> Write down what is being compared: computers <em>per pupil</em> — so the denominator is pupils, and both schools need one.</li>" +
              "<li><strong>Step 2.</strong> School B's denominator is not stated — compute it: $1500 \\times 2 = 3000$ pupils.</li>" +
              "<li><strong>Step 3.</strong> Compute both ratios: school A — $60/1500 = 0.04$, that is one computer per 25 pupils; school B — $90/3000 = 0.03$, one computer per 33rd pupil.</li>" +
              "<li><strong>Step 4.</strong> Conclusion: school A is better equipped ($\\frac{1}{25} > \\frac{1}{33}$), even though school B has one and a half times more computers in total.</li>" +
              "</ol>" +
              "<p><strong>Exam algorithm:</strong> 1) write down what to divide by; 2) find the denominator — directly or through a relation; 3) compute both ratios; 4) compare only those — never the bare counts.</p>",
            mix:
              "<p><strong>Правило:</strong> сравнение «на душу населения» (per capita) требует деления на население. Если численность не дана прямо — <strong>найди её среди данных</strong>: в сноске, в другой строке таблицы или как отношение между объектами. Сравнение голых абсолютных чисел без знаменателя (denominator) — ловушка.</p>" +
              "<p><strong>Мини-пример (паттерн задач №7/№11).</strong> Дано: в школе A — 60 компьютеров на 1 500 учеников; в школе B — 90 компьютеров, а про учеников школы B сказано лишь одно: что их <strong>вдвое больше</strong>, чем в школе A. Где компьютеров на ученика больше?</p>" +
              "<ol>" +
              "<li><strong>Шаг 1.</strong> Запиши, что именно сравниваешь: «компьютеры <em>на ученика</em>» — значит знаменатель (denominator) — ученики, и он нужен для обеих школ.</li>" +
              "<li><strong>Шаг 2.</strong> Знаменатель школы B прямо не назван — вычисли его: $1500 \\times 2 = 3000$ учеников.</li>" +
              "<li><strong>Шаг 3.</strong> Посчитай оба отношения: школа A — $60/1500 = 0.04$, то есть 1 компьютер на 25 учеников; школа B — $90/3000 = 0.03$, то есть 1 компьютер на 33-го ученика.</li>" +
              "<li><strong>Шаг 4.</strong> Вывод: в школе A обеспеченность выше ($\\frac{1}{25} > \\frac{1}{33}$), хотя в штуках у школы B компьютеров в полтора раза больше.</li>" +
              "</ol>" +
              "<p><strong>Алгоритм на экзамен:</strong> 1) запиши, «на что делить»; 2) найди знаменатель — прямой или через отношение; 3) посчитай оба отношения; 4) сравни только их — никогда голые штуки.</p>"
          }
        }
      ]
    },
    {
      id: "w1-ct-3",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      title: {
        ru: "Неделя 1: Контрпримеры (Все против Некоторых) и таблицы выбора с условиями",
        en: "Week 1: Counterexamples (All against Some) and Selection Tables with Conditions",
        mix: "Неделя 1: Контрпримеры (All vs Some) и таблицы выбора с условиями"
      },
      readTime: "7 мин",
      summary: {
        ru: "Как одним исключением разрушить правило со словом «все», почему нельзя так же сломать правило со словом «некоторые» и как без ошибок решать таблицы тарифов.",
        en: "How a single exception destroys a rule stated with 'all', why the same cannot break a rule stated with 'some', and how to work a conditions table without losing marks.",
        mix: "Как одним исключением разрушить правило со словом All, почему нельзя так же сломать Some и как без ошибок решать таблицы тарифов."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Как работают контрпримеры (Все против Некоторых)",
            en: "1. How counterexamples work (all against some)",
            mix: "1. Как работают контрпримеры (All vs Some)"
          },
          content: {
            ru:
              "<p><strong>Правило «Все / Каждый»:</strong> если кто-то утверждает <em>«все A есть B»</em> (все птицы умеют летать), это правило держится только до первого исключения. Стоит найти <strong>один пример «A, но НЕ B»</strong> (пингвин — птица, но не летает), и утверждение полностью разрушено!</p>" +
              "<p><strong>Правило «Некоторые» (= «хотя бы один»):</strong> если тренер говорит <em>«некоторые бегуны побеждают на турнирах»</em>, это значит «найдётся хотя бы один такой бегун». Если ты покажешь 10 бегунов, которые проиграли, ты <strong>НЕ опровергнешь</strong> тренера! Чтобы опровергнуть «некоторые», нужно доказать, что таких нет <strong>вообще ни одного</strong>.</p>",
            en:
              "<p><strong>The rule 'all / every':</strong> if someone asserts that <em>all A are B</em> — all birds can fly — the claim holds only until an exception turns up. Find <strong>one case of A that is not B</strong> (a penguin is a bird but does not fly) and the assertion is entirely destroyed.</p>" +
              "<p><strong>The rule 'some', meaning 'at least one':</strong> if a coach says that <em>some runners win their races</em>, that claims only that at least one such runner exists. Show ten runners who lost and you have <strong>not</strong> refuted the coach. To refute 'some' you must show that there is <strong>not a single one</strong>.</p>",
            mix:
              "<p><strong>Правило «All / Every» (Все / Каждый):</strong> если кто-то утверждает <em>«<strong>All</strong> A are B»</em> (Все птицы умеют летать), это правило держится только пока нет ни одного исключения. Стоит найти <strong>один пример «A, но НЕ B»</strong> (пингвин — птица, но не летает) — и утверждение полностью разрушено!</p>" +
              "<p><strong>Правило «Some» (Некоторые = «хотя бы один»):</strong> если тренер говорит <em>«<strong>Some</strong> бегуны побеждают на турнирах»</em>, это значит «найдётся хотя бы один такой бегун». Если ты покажешь 10 бегунов, которые проиграли, ты <strong>НЕ опровергнешь</strong> тренера! Чтобы опровергнуть <code>Some</code>, нужно доказать, что таких нет <strong>вообще ни одного (None / Not a single one)</strong>.</p>"
          }
        },
        {
          type: "theory",
          title: {
            ru: "2. Форма «Ни один A не является B»: куда идёт контрпример",
            en: "2. The 'No A is B' form: which way the counterexample goes",
            mix: "2. Форма «Ни один A не является B» (No A is B): куда идёт контрпример"
          },
          content: {
            ru:
              "<p><strong>Правило:</strong> «Ни один A не является B» — это то же самое, что «все A суть не-B» ($A \\to \\neg B$). Опровергается оно <strong>ровно одним объектом, который одновременно является и A, и B</strong> — в отличие от формы «все A суть B», где контрпример устроен наоборот: «A, но не B».</p>" +
              "<p><strong>Мини-пример.</strong> Утверждение: «Ни один фильм, снятый менее чем за 30 дней, не стал кассовым хитом» (A = «снята менее чем за 30 дней», B = «кассовый хит»).</p>" +
              "<ul>" +
              "<li>✅ Опровергает: <em>фильм, снятый за 21 день, ставший хитом года</em> — он и A ($21 \\lt 30$), и B (хит). Одно такое совпадение разрушает утверждение целиком.</li>" +
              "<li>❌ Не опровергает: <em>фильм, который снимали 45 дней и провалился</em> — он не A, а правило ничего не говорило про не-A.</li>" +
              "</ul>" +
              "<p><strong>Запомни направление:</strong> для «Все A — это B» ищем «A и не-B»; для «Ни один A не B» ищем «A и B». Сначала переведи фразу в стрелку ($A \\to B$ или $A \\to \\neg B$), потом выбирай направление контрпримера.</p>",
            en:
              "<p><strong>The rule:</strong> 'No A is B' says the same as 'all A are not-B' ($A \\to \\neg B$). It is refuted by <strong>exactly one object that is both A and B</strong> — unlike the form 'all A are B', whose counterexample runs the other way: 'A but not B'.</p>" +
              "<p><strong>Mini example.</strong> Claim: 'No film shot in under 30 days has ever become a box-office hit' (A = 'shot in under 30 days', B = 'a box-office hit').</p>" +
              "<ul>" +
              "<li>✅ Refutes it: <em>a film shot in 21 days that became the hit of the year</em> — it is both A ($21 \\lt 30$) and B (a hit). A single such overlap destroys the whole claim.</li>" +
              "<li>❌ Does not refute it: <em>a film shot in 45 days that flopped</em> — it is not A, and the rule said nothing about non-A films.</li>" +
              "</ul>" +
              "<p><strong>Remember the direction:</strong> for 'All A are B' look for 'A and not-B'; for 'No A is B' look for 'A and B'. Translate the sentence into an arrow first ($A \\to B$ or $A \\to \\neg B$), then pick the direction of the counterexample.</p>",
            mix:
              "<p><strong>Правило:</strong> «Ни один A не является B» (No A is B) — это то же самое, что «все A суть не-B» ($A \\to \\neg B$). Опровергается оно <strong>ровно одним объектом, который одновременно является и A, и B</strong> — в отличие от формы «все A суть B», где контрпример устроен наоборот: «A, но не B».</p>" +
              "<p><strong>Мини-пример.</strong> Утверждение: «Ни один фильм, снятый менее чем за 30 дней, не стал кассовым хитом» (A = «снята менее чем за 30 дней», B = «кассовый хит»).</p>" +
              "<ul>" +
              "<li>✅ Опровергает: <em>фильм, снятый за 21 день, ставший хитом года</em> — он и A ($21 \\lt 30$), и B (хит). Одно такое совпадение разрушает утверждение целиком.</li>" +
              "<li>❌ Не опровергает: <em>фильм, который снимали 45 дней и провалился</em> — он не A, а правило ничего не говорило про не-A.</li>" +
              "</ul>" +
              "<p><strong>Запомни направление:</strong> для «Все A — это B» ищем «A и не-B»; для «Ни один A не B» ищем «A и B». Сначала переведи фразу в стрелку ($A \\to B$ или $A \\to \\neg B$), потом выбирай направление контрпримера.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Ловушка направления в контрпримере",
            en: "3. The direction trap in a counterexample",
            mix: "3. Ловушка направления в контрпримере"
          },
          content: {
            ru:
              "<p>Утверждение: <em>«каждый магазин, который работает после полуночи, дорогой»</em> (открыт после полуночи $\\to$ дорогой).</p>" +
              "<p>Какой пример его опровергает?</p>" +
              "<ul>" +
              "<li>❌ <em>«Дорогой бутик, который закрывается в 8 вечера»</em> — <strong>мимо!</strong> Правило ничего не говорило про магазины, закрывающиеся до полуночи.</li>" +
              "<li>❌ <em>«Дешёвый супермаркет, закрывающийся в 9 вечера»</em> — тоже мимо (не открыт после полуночи).</li>" +
              "<li>✅ <em>«Круглосуточная пекарня с самыми низкими ценами в городе»</em> — <strong>вот контрпример!</strong> Она открыта после полуночи (первое условие выполнено), но НЕ дорогая (второе нарушено).</li>" +
              "</ul>",
            en:
              "<p>The claim is that <em>every shop open past midnight is expensive</em> (open past midnight $\\to$ expensive).</p>" +
              "<p>Which observation refutes it?</p>" +
              "<ul>" +
              "<li>❌ <em>A luxury boutique that closes at 8 p.m.</em> — <strong>no:</strong> the rule said nothing at all about shops that close before midnight.</li>" +
              "<li>❌ <em>A budget supermarket that closes at 9 p.m.</em> — likewise, it is not open past midnight.</li>" +
              "<li>✅ <em>A 24-hour bakery with the lowest prices in town.</em> — <strong>this is the counterexample:</strong> it is open past midnight, so the first condition holds, yet it is not expensive.</li>" +
              "</ul>",
            mix:
              "<p>Утверждение: <em>«<strong>Every</strong> shop that stays open past midnight is expensive»</em> (Если открыт после полуночи $\\to$ дорогой).</p>" +
              "<p>Какой пример его опровергает?</p>" +
              "<ul>" +
              "<li>❌ <em>«Дорогой бутик, который закрывается в 8 вечера»</em> — <strong>мимо!</strong> Правило ничего не говорило про магазины, закрывающиеся до полуночи.</li>" +
              "<li>❌ <em>«Дешёвый супермаркет, закрывающийся в 9 вечера»</em> — тоже мимо (не открыт после полуночи).</li>" +
              "<li>✅ <em>«Круглосуточная пекарня с самыми низкими ценами в городе»</em> — <strong>вот контрпример!</strong> Она открыта после полуночи (первое условие выполнено), но НЕ дорогая (второе нарушено).</li>" +
              "</ul>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "4. Таблицы выбора — пошаговый разбор примера",
            en: "4. Selection tables: a worked example, step by step",
            mix: "4. Таблицы выбора (Decision Tables) — пошаговый разбор примера"
          },
          content: {
            ru:
              "<p><strong>Задача:</strong> клиент ищет отель минимум с <strong>4 звёздами</strong>, <strong>бесплатным завтраком</strong>, не дальше <strong>2 км от центра</strong>, и хочет <strong>самый дешёвый</strong> из подходящих.</p>" +
              "<ul>" +
              "<li><strong>Отель A:</strong> 3★ | Завтрак: да | 1.0 км | 15 000 тг $\\to$ ❌ вычёркиваем (меньше 4★).</li>" +
              "<li><strong>Отель B:</strong> 4★ | Завтрак: нет | 0.5 км | 18 000 тг $\\to$ ❌ вычёркиваем (нет завтрака).</li>" +
              "<li><strong>Отель C:</strong> 4★ | Завтрак: да | 3.5 км | 19 000 тг $\\to$ ❌ вычёркиваем (дальше 2 км).</li>" +
              "<li><strong>Отель D:</strong> 4★ | Завтрак: да | 1.5 км | 24 000 тг $\\to$ ✅ подходит!</li>" +
              "<li><strong>Отель E:</strong> 5★ | Завтрак: да | 1.0 км | 31 000 тг $\\to$ ✅ подходит, но дороже D.</li>" +
              "</ul>" +
              "<p><strong>Ответ: Отель D.</strong></p>" +
              "<p><strong>Запомни порядок:</strong> 1) Сначала вычеркни всех, кто нарушил хотя бы одно жёсткое условие (даже если он самый дешёвый!). 2) Проверь скрытые доплаты в сносках (например, «+20% за багаж» или «цена за 2 дня»). 3) Из оставшихся выбери самый выгодный.</p>",
            en:
              "<p><strong>The task:</strong> a client wants a hotel of at least <strong>four stars</strong>, with <strong>free breakfast</strong>, no more than <strong>2 km from the centre</strong>, and wants the <strong>cheapest</strong> of those that qualify.</p>" +
              "<ul>" +
              "<li><strong>Hotel A:</strong> 3★ | Breakfast: yes | 1.0 km | 15,000 tenge $\\to$ ❌ out (under four stars).</li>" +
              "<li><strong>Hotel B:</strong> 4★ | Breakfast: no | 0.5 km | 18,000 tenge $\\to$ ❌ out (no breakfast).</li>" +
              "<li><strong>Hotel C:</strong> 4★ | Breakfast: yes | 3.5 km | 19,000 tenge $\\to$ ❌ out (more than 2 km).</li>" +
              "<li><strong>Hotel D:</strong> 4★ | Breakfast: yes | 1.5 km | 24,000 tenge $\\to$ ✅ qualifies.</li>" +
              "<li><strong>Hotel E:</strong> 5★ | Breakfast: yes | 1.0 km | 31,000 tenge $\\to$ ✅ qualifies, but costs more than D.</li>" +
              "</ul>" +
              "<p><strong>The answer is hotel D.</strong></p>" +
              "<p><strong>Fix the order in mind:</strong> 1) strike out everyone who breaks even one hard condition, however cheap they are; 2) check the footnotes for hidden extras, such as '+20% for luggage' or a price quoted for two nights; 3) of those that remain, take the best value.</p>",
            mix:
              "<p><strong>Задача:</strong> Клиент ищет отель минимум с <strong>4 звёздами</strong>, <strong>бесплатным завтраком</strong>, не дальше <strong>2 км от центра</strong>, и хочет <strong>самый дешёвый</strong> из подходящих.</p>" +
              "<ul>" +
              "<li><strong>Отель A:</strong> 3★ | Завтрак: Да | 1.0 км | 15 000 тг $\\to$ ❌ вычёркиваем (меньше 4★).</li>" +
              "<li><strong>Отель B:</strong> 4★ | Завтрак: Нет | 0.5 км | 18 000 тг $\\to$ ❌ вычёркиваем (нет завтрака).</li>" +
              "<li><strong>Отель C:</strong> 4★ | Завтрак: Да | 3.5 км | 19 000 тг $\\to$ ❌ вычёркиваем (дальше 2 км).</li>" +
              "<li><strong>Отель D:</strong> 4★ | Завтрак: Да | 1.5 км | 24 000 тг $\\to$ ✅ подходит!</li>" +
              "<li><strong>Отель E:</strong> 5★ | Завтрак: Да | 1.0 км | 31 000 тг $\\to$ ✅ подходит, но дороже D.</li>" +
              "</ul>" +
              "<p><strong>Ответ: Отель D.</strong></p>" +
              "<p><strong>Запомни порядок:</strong> 1) Сначала вычеркни всех, кто нарушил хотя бы одно жёсткое условие (даже если он самый дешёвый!). 2) Проверь скрытые доплаты в сносках (например, «+20% за багаж» или «цена за 2 дня»). 3) Из оставшихся выбери самый выгодный.</p>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "5. Связка «И» — необходимые условия: оба должны держаться",
            en: "5. The connector 'AND': necessary conditions — both must hold",
            mix: "5. Связка «И» (AND) — необходимые условия: оба должны держаться"
          },
          content: {
            ru:
              "<p><strong>Правило:</strong> если правило соединяет два требования связкой «И» (and), у тебя <strong>два необходимых условия</strong>: провал одного убивает весь вывод, даже если второе выполнено. Сильный показатель не «компенсирует» слабый: условия не складываются — оба «да», иначе «нет».</p>" +
              "<p><strong>Мини-пример (паттерн задачи про грант).</strong> Грант дают, если у студента средний балл не ниже 4.5 <strong>И</strong> минимум один научный проект. Проверим трёх студентов:</p>" +
              "<ul>" +
              "<li><strong>Алия:</strong> балл 4.7 и два проекта — выполнены оба условия $\\to$ грант возможен.</li>" +
              "<li><strong>Дамир:</strong> балл 4.8, но проектов ноль — высокий балл НЕ компенсирует отсутствие проекта $\\to$ гранта нет.</li>" +
              "<li><strong>Серик:</strong> три проекта, но балл 4.2 — одно условие не выполнено $\\to$ гранта нет.</li>" +
              "</ul>" +
              "<p><strong>Вывод:</strong> при связке «И» проверяй каждое условие отдельно: одного «нет» достаточно, чтобы всё правило сработало против тебя. Для сравнения — при «ИЛИ» (or) достаточно <em>одного</em> выполненного условия. В таблицах выбора из раздела 4 связка «И» — это и есть набор жёстких условий: вычёркивай строку при любом одном нарушении.</p>",
            en:
              "<p><strong>The rule:</strong> when a rule joins two requirements with 'AND', you have <strong>two necessary conditions</strong>: failing one kills the whole conclusion even if the other holds. A strong score does not 'compensate' for a weak one — the conditions do not add up; both must be yes, otherwise no.</p>" +
              "<p><strong>Mini example (the grant-task pattern).</strong> A grant is awarded only if a student has a GPA of at least 4.5 <strong>AND</strong> at least one research project. Check three students:</p>" +
              "<ul>" +
              "<li><strong>Aliya:</strong> GPA 4.7 and two projects — both conditions hold $\\to$ the grant is possible.</li>" +
              "<li><strong>Damir:</strong> GPA 4.8 but zero projects — the high GPA does NOT compensate $\\to$ no grant.</li>" +
              "<li><strong>Serik:</strong> GPA 4.2 but three projects — one condition fails $\\to$ no grant.</li>" +
              "</ul>" +
              "<p><strong>Takeaway:</strong> with 'AND', test each condition on its own: a single 'no' is enough to break the rule. For comparison, with 'OR' a <em>single</em> satisfied condition suffices. In the selection tables of section 4, 'AND' is exactly the stack of hard conditions: strike a row out on any one violation.</p>",
            mix:
              "<p><strong>Правило:</strong> если правило соединяет два требования связкой «И» (and), у тебя <strong>два необходимых условия (necessary conditions)</strong>: провал одного убивает весь вывод, даже если второе выполнено. Сильный показатель не «компенсирует» слабый: условия не складываются — оба «да», иначе «нет».</p>" +
              "<p><strong>Мини-пример (паттерн задачи про грант).</strong> Грант дают, если у студента средний балл не ниже 4.5 <strong>И</strong> минимум один научный проект. Проверим трёх студентов:</p>" +
              "<ul>" +
              "<li><strong>Алия:</strong> балл 4.7 и два проекта — выполнены оба условия $\\to$ грант возможен.</li>" +
              "<li><strong>Дамир:</strong> балл 4.8, но проектов ноль — высокий балл НЕ компенсирует отсутствие проекта $\\to$ гранта нет.</li>" +
              "<li><strong>Серик:</strong> три проекта, но балл 4.2 — одно условие не выполнено $\\to$ гранта нет.</li>" +
              "</ul>" +
              "<p><strong>Вывод:</strong> при связке «И» проверяй каждое условие отдельно: одного «нет» достаточно, чтобы всё правило сработало против тебя. Для сравнения — при «ИЛИ» (or) достаточно <em>одного</em> выполненного условия. В таблицах выбора из раздела 4 связка «И» — это и есть набор жёстких условий: вычёркивай строку при любом одном нарушении.</p>"
          }
        }
      ]
    },    {
      id: "w1-m-1",
      subject: "Math",
      topic: "Mental Algebra",
      title: {
        ru: "Неделя 1: Быстрый счёт без калькулятора — формулы сокращённого умножения, степени и многоэтажные дроби",
        en: "Week 1: Fast Mental Arithmetic without a Calculator — Identities, Indices and Complex Fractions",
        mix: "Неделя 1: Быстрый счёт без калькулятора — ФСУ, степени и многоэтажные дроби"
      },
      readTime: "9 мин",
      summary: {
        ru: "Разбираем каждый приём с нуля и с готовыми примерами: разность квадратов и четвёртых степеней, сокращение дробей, отрицательные и дробные степени, а также «раскрутка» сложных дробей.",
        en: "Every technique built up from first principles and worked through: the difference of squares and of fourth powers, cancelling fractions, negative and fractional indices, and unwrapping complex fractions.",
        mix: "Разбираем каждый приём с нуля и с готовыми примерами: разность квадратов и 4-х степеней, сокращение дробей, отрицательные/дробные степени и раскрутка дробей."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Формулы сокращённого умножения для устного счёта",
            en: "1. Factorisation identities for mental arithmetic",
            mix: "1. Формулы сокращённого умножения (ФСУ) для устного счёта"
          },
          content: {
            ru:
              "<p>На экзамене калькулятора нет, но все числа специально подобраны так, чтобы сократиться красиво:</p>" +
              "<ul>" +
              "<li><strong>Разность квадратов:</strong> $a^2 - b^2 = (a - b)(a + b)$.<br>" +
              "<em>Пример 1:</em> $73^2 - 27^2 = (73 - 27)(73 + 27) = 46 \\cdot 100 = 4\\,600$.</li>" +
              "<li><strong>Умножение «вокруг круглого числа»:</strong><br>" +
              "<em>Пример 2:</em> $29 \\cdot 31 = (30 - 1)(30 + 1) = 30^2 - 1^2 = 900 - 1 = 899$.</li>" +
              "<li><strong>Разность четвёртых степеней (встречается в пробнике Cardiff):</strong><br>" +
              "$$a^4 - b^4 = (a^2 - b^2)(a^2 + b^2) = (a - b)(a + b)(a^2 + b^2)$$" +
              "<em>Пример 3:</em> вычисли $\\dfrac{13^4 - 7^4}{20}$.<br>" +
              "Разложим числитель: $(13 - 7)(13 + 7)(13^2 + 7^2) = 6 \\cdot 20 \\cdot (169 + 49) = 6 \\cdot 20 \\cdot 218$.<br>" +
              "Делим на $20$: двадцатки сокращаются, остаётся $6 \\cdot 218 = 6 \\cdot 200 + 6 \\cdot 18 = 1\\,200 + 108 = 1\\,308$!</li>" +
              "<li><strong>Сокращение алгебраических дробей:</strong> всегда сначала раскладывай числитель и знаменатель на скобки.<br>" +
              "<em>Пример 4:</em> $\\dfrac{x^2 - 9}{x^2 - 6x + 9} \\cdot \\dfrac{x - 3}{x + 3} = \\dfrac{(x-3)(x+3)}{(x-3)^2} \\cdot \\dfrac{x-3}{x+3} = 1$ (при $x \\neq \\pm 3$).</li>" +
              "</ul>",
            en:
              "<p>There is no calculator in the exam, but every number has been chosen so that it cancels beautifully:</p>" +
              "<ul>" +
              "<li><strong>Difference of squares:</strong> $a^2 - b^2 = (a - b)(a + b)$.<br>" +
              "<em>Example 1:</em> $73^2 - 27^2 = (73 - 27)(73 + 27) = 46 \\cdot 100 = 4\\,600$.</li>" +
              "<li><strong>Multiplying around a round number:</strong><br>" +
              "<em>Example 2:</em> $29 \\cdot 31 = (30 - 1)(30 + 1) = 30^2 - 1^2 = 900 - 1 = 899$.</li>" +
              "<li><strong>Difference of fourth powers, which appears on the Cardiff paper:</strong><br>" +
              "$$a^4 - b^4 = (a^2 - b^2)(a^2 + b^2) = (a - b)(a + b)(a^2 + b^2)$$" +
              "<em>Example 3:</em> evaluate $\\dfrac{13^4 - 7^4}{20}$.<br>" +
              "Factorise the numerator: $(13 - 7)(13 + 7)(13^2 + 7^2) = 6 \\cdot 20 \\cdot (169 + 49) = 6 \\cdot 20 \\cdot 218$.<br>" +
              "Divide by $20$: the twenties cancel, leaving $6 \\cdot 218 = 6 \\cdot 200 + 6 \\cdot 18 = 1\\,200 + 108 = 1\\,308$.</li>" +
              "<li><strong>Cancelling algebraic fractions:</strong> always factorise numerator and denominator into brackets first.<br>" +
              "<em>Example 4:</em> $\\dfrac{x^2 - 9}{x^2 - 6x + 9} \\cdot \\dfrac{x - 3}{x + 3} = \\dfrac{(x-3)(x+3)}{(x-3)^2} \\cdot \\dfrac{x-3}{x+3} = 1$ (for $x \\neq \\pm 3$).</li>" +
              "</ul>",
            mix:
              "<p>На экзамене калькулятора нет, но все числа специально подобраны так, чтобы сократиться красиво:</p>" +
              "<ul>" +
              "<li><strong>Разность квадратов:</strong> $a^2 - b^2 = (a - b)(a + b)$.<br>" +
              "<em>Пример 1:</em> $73^2 - 27^2 = (73 - 27)(73 + 27) = 46 \\cdot 100 = 4\\,600$.</li>" +
              "<li><strong>Умножение «вокруг круглого числа»:</strong><br>" +
              "<em>Пример 2:</em> $29 \\cdot 31 = (30 - 1)(30 + 1) = 30^2 - 1^2 = 900 - 1 = 899$.</li>" +
              "<li><strong>Разность четвёртых степеней (встречается в пробнике Cardiff!):</strong><br>" +
              "$$a^4 - b^4 = (a^2 - b^2)(a^2 + b^2) = (a - b)(a + b)(a^2 + b^2)$$" +
              "<em>Пример 3:</em> Вычисли $\\dfrac{13^4 - 7^4}{20}$.<br>" +
              "Разложим числитель: $(13 - 7)(13 + 7)(13^2 + 7^2) = 6 \\cdot 20 \\cdot (169 + 49) = 6 \\cdot 20 \\cdot 218$.<br>" +
              "Делим на $20$: двадцатки сокращаются, остаётся $6 \\cdot 218 = 6 \\cdot 200 + 6 \\cdot 18 = 1\\,200 + 108 = 1\\,308$!</li>" +
              "<li><strong>Сокращение алгебраических дробей:</strong> всегда сначала раскладывай числитель и знаменатель на скобки.<br>" +
              "<em>Пример 4:</em> $\\dfrac{x^2 - 9}{x^2 - 6x + 9} \\cdot \\dfrac{x - 3}{x + 3} = \\dfrac{(x-3)(x+3)}{(x-3)^2} \\cdot \\dfrac{x-3}{x+3} = 1$ (при $x \\neq \\pm 3$).</li>" +
              "</ul>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Отрицательные и дробные степени, «раскрутка» многоэтажных дробей",
            en: "2. Negative and fractional indices, and unwrapping complex fractions",
            mix: "2. Отрицательные/дробные степени и «раскрутка» многоэтажных дробей"
          },
          content: {
            ru:
              "<p><strong>Правила степеней:</strong></p>" +
              "<ul>" +
              "<li><strong>Минус в степени переворачивает дробь:</strong> $\\left(\\dfrac{a}{b}\\right)^{-n} = \\left(\\dfrac{b}{a}\\right)^n$.</li>" +
              "<li><strong>Дробь $1/2$ в степени — это корень:</strong> $a^{1/2} = \\sqrt{a}$, а $a^{1/3} = \\sqrt[3]{a}$.</li>" +
              "<li><em>Пример 5:</em> вычисли $\\left(\\dfrac{2}{3}\\right)^{-2} + 16^{1/2} - (-2)^3$.<br>" +
              "Шаг 1: $\\left(\\dfrac{2}{3}\\right)^{-2} = \\left(\\dfrac{3}{2}\\right)^2 = \\dfrac{9}{4} = 2.25$.<br>" +
              "Шаг 2: $16^{1/2} = \\sqrt{16} = 4$.<br>" +
              "Шаг 3: $(-2)^3 = -8$, а перед ним ещё минус: $-(-8) = +8$.<br>" +
              "Итого: $2.25 + 4 + 8 = 14.25$.</li>" +
              "</ul>" +
              "<p><strong>Метод «раскрутки» многоэтажных дробей (снаружи внутрь):</strong></p>" +
              "<p><em>Пример 6:</em> реши $\\dfrac{24}{3 + \\dfrac{10}{x - 1}} = 3$.</p>" +
              "<ol>" +
              "<li>На что надо разделить 24, чтобы получить 3? На <strong>8</strong>! Значит, $3 + \\dfrac{10}{x - 1} = 8$.</li>" +
              "<li>Переносим 3: $\\dfrac{10}{x - 1} = 8 - 3 = 5$.</li>" +
              "<li>На что разделить 10, чтобы получить 5? На <strong>2</strong>! Значит, $x - 1 = 2 \\implies x = 3$.</li>" +
              "<li>Быстрая проверка: $x - 1 = 2 \\neq 0$, знаменатель в ноль не обращается. Готово за 10 секунд!</li>" +
              "</ol>",
            en:
              "<p><strong>The index rules:</strong></p>" +
              "<ul>" +
              "<li><strong>A negative index inverts the fraction:</strong> $\\left(\\dfrac{a}{b}\\right)^{-n} = \\left(\\dfrac{b}{a}\\right)^n$.</li>" +
              "<li><strong>An index of $1/2$ is a square root:</strong> $a^{1/2} = \\sqrt{a}$, and $a^{1/3} = \\sqrt[3]{a}$.</li>" +
              "<li><em>Example 5:</em> evaluate $\\left(\\dfrac{2}{3}\\right)^{-2} + 16^{1/2} - (-2)^3$.<br>" +
              "Step 1: $\\left(\\dfrac{2}{3}\\right)^{-2} = \\left(\\dfrac{3}{2}\\right)^2 = \\dfrac{9}{4} = 2.25$.<br>" +
              "Step 2: $16^{1/2} = \\sqrt{16} = 4$.<br>" +
              "Step 3: $(-2)^3 = -8$, and the minus in front gives $-(-8) = +8$.<br>" +
              "Altogether: $2.25 + 4 + 8 = 14.25$.</li>" +
              "</ul>" +
              "<p><strong>The method for unwrapping a complex fraction, working from the outside in:</strong></p>" +
              "<p><em>Example 6:</em> solve $\\dfrac{24}{3 + \\dfrac{10}{x - 1}} = 3$.</p>" +
              "<ol>" +
              "<li>What must 24 be divided by to give 3? By <strong>8</strong>. Hence $3 + \\dfrac{10}{x - 1} = 8$.</li>" +
              "<li>Move the 3 across: $\\dfrac{10}{x - 1} = 8 - 3 = 5$.</li>" +
              "<li>What must 10 be divided by to give 5? By <strong>2</strong>. Hence $x - 1 = 2 \\implies x = 3$.</li>" +
              "<li>Check quickly: $x - 1 = 2 \\neq 0$, so no denominator vanishes. Ten seconds and done.</li>" +
              "</ol>",
            mix:
              "<p><strong>Правило степеней:</strong></p>" +
              "<ul>" +
              "<li><strong>Минус в степени переворачивает дробь:</strong> $\\left(\\dfrac{a}{b}\\right)^{-n} = \\left(\\dfrac{b}{a}\\right)^n$.</li>" +
              "<li><strong>Дробь $1/2$ в степени — это корень:</strong> $a^{1/2} = \\sqrt{a}$, а $a^{1/3} = \\sqrt[3]{a}$.</li>" +
              "<li><em>Пример 5:</em> Вычисли $\\left(\\dfrac{2}{3}\\right)^{-2} + 16^{1/2} - (-2)^3$.<br>" +
              "Шаг 1: $\\left(\\dfrac{2}{3}\\right)^{-2} = \\left(\\dfrac{3}{2}\\right)^2 = \\dfrac{9}{4} = 2.25$.<br>" +
              "Шаг 2: $16^{1/2} = \\sqrt{16} = 4$.<br>" +
              "Шаг 3: $(-2)^3 = -8$, а перед ним ещё минус: $-(-8) = +8$.<br>" +
              "Итого: $2.25 + 4 + 8 = 14.25$.</li>" +
              "</ul>" +
              "<p><strong>Метод «раскрутки» многоэтажных дробей (снаружи внутрь):</strong></p>" +
              "<p><em>Пример 6:</em> Реши $\\dfrac{24}{3 + \\dfrac{10}{x - 1}} = 3$.</p>" +
              "<ol>" +
              "<li>На что надо разделить 24, чтобы получить 3? На <strong>8</strong>! Значит, $3 + \\dfrac{10}{x - 1} = 8$.</li>" +
              "<li>Переносим 3: $\\dfrac{10}{x - 1} = 8 - 3 = 5$.</li>" +
              "<li>На что разделить 10, чтобы получить 5? На <strong>2</strong>! Значит, $x - 1 = 2 \\implies x = 3$.</li>" +
              "<li>Быстрая проверка: $x - 1 = 2 \\neq 0$, знаменатель в ноль не обращается. Готово за 10 секунд!</li>" +
              "</ol>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Четыре ловушки, на которых теряют лёгкие баллы",
            en: "3. Four traps that cost easy marks",
            mix: "3. Четыре ловушки, на которых теряют лёгкие баллы"
          },
          content: {
            ru:
              "<ul>" +
              "<li><strong>Скобки со знаком минус:</strong> $-(-2)^3 = -(-8) = +8$, но $-2^2 = -4$ (минус не в скобках!). А $-(x - 4) = -x + 4$.</li>" +
              "<li><strong>Проверка знаменателя:</strong> если при решении дробного уравнения получился корень $x = 1$, а в знаменателе было $(x - 1)$, этот корень запрещён!</li>" +
              "<li><strong>Не путай степени:</strong> $(2^3)^2 = 2^{3 \\cdot 2} = 2^6 = 64$, а вот $2^{(3^2)} = 2^9 = 512$.</li>" +
              "<li><strong>Деление на $x$:</strong> из $x^2 = 5x$ нельзя просто сократить на $x$ (потеряешь $x = 0$!). Переноси: $x(x - 5) = 0 \\implies x = 0$ или $x = 5$.</li>" +
              "</ul>",
            en:
              "<ul>" +
              "<li><strong>Brackets and the minus sign:</strong> $-(-2)^3 = -(-8) = +8$, yet $-2^2 = -4$, because the minus is not inside the bracket. Note too that $-(x - 4) = -x + 4$.</li>" +
              "<li><strong>Check the denominator:</strong> if a fractional equation yields $x = 1$ while the denominator contains $(x - 1)$, that root must be rejected.</li>" +
              "<li><strong>Do not confuse the indices:</strong> $(2^3)^2 = 2^{3 \\cdot 2} = 2^6 = 64$, whereas $2^{(3^2)} = 2^9 = 512$.</li>" +
              "<li><strong>Dividing by $x$:</strong> from $x^2 = 5x$ you may not simply cancel an $x$, or you lose the root $x = 0$. Bring everything to one side: $x(x - 5) = 0 \\implies x = 0$ or $x = 5$.</li>" +
              "</ul>",
            mix:
              "<ul>" +
              "<li><strong>Скобки со знаком минус:</strong> $-(-2)^3 = -(-8) = +8$, но $-2^2 = -4$ (минус не в скобках!). А $-(x - 4) = -x + 4$.</li>" +
              "<li><strong>Проверка знаменателя:</strong> если при решении дробного уравнения получился корень $x = 1$, а в знаменателе было $(x - 1)$, этот корень запрещён!</li>" +
              "<li><strong>Не путай степени:</strong> $(2^3)^2 = 2^{3 \\cdot 2} = 2^6 = 64$, а вот $2^{(3^2)} = 2^9 = 512$.</li>" +
              "<li><strong>Деление на $x$:</strong> из $x^2 = 5x$ нельзя просто сократить на $x$ (потеряешь $x = 0$!). Переноси: $x(x - 5) = 0 \\implies x = 0$ или $x = 5$.</li>" +
              "</ul>"
          }
        }
      ]
    },
    {
      id: "w1-m-2",
      subject: "Math",
      topic: "Quick Math Wins",
      title: {
        ru: "Неделя 1: Быстрые баллы — проценты, $f(a+1)$, обратная функция и 3D-векторы",
        en: "Week 1: Quick Marks — Percentages, $f(a+1)$, Inverse Functions and 3D Vectors",
        mix: "Неделя 1: Быстрые баллы — проценты, $f(a+1)$, обратная функция и 3D-векторы"
      },
      readTime: "9 мин",
      summary: {
        ru: "Четыре шаблона из пробника Cardiff с подробными пошаговыми примерами: обратные проценты, подстановка в функцию, быстрый поиск значения обратной функции и скалярное произведение векторов.",
        en: "Four templates from the Cardiff practice paper, each with a full worked solution: reverse percentages, substitution into a function, finding an inverse value quickly, and the scalar product of vectors.",
        mix: "Четыре шаблона из пробника Cardiff с подробными пошаговыми примерами: обратные проценты, подстановка в функцию, быстрый поиск f⁻¹(c) и скалярное произведение векторов."
      },
      sections: [
        {
          type: "theory",
          title: {
            ru: "1. Проценты: прямые, последовательные и обратные",
            en: "1. Percentages: direct, successive and reverse",
            mix: "1. Проценты: прямые, последовательные и обратные"
          },
          content: {
            ru:
              "<p>Забудь про «сложение процентов». Всегда переводи процент в <strong>множитель (коэффициент)</strong>:</p>" +
              "<ul>" +
              "<li>Подорожало на $20\\%$ $\\to$ умножай на $1.20$. Подешевело на $25\\%$ $\\to$ умножай на $0.75$.</li>" +
              "<li><strong>Пример 1 (Последовательные проценты):</strong> цену подняли на $20\\%$, потом снизили на $20\\%$. Вернулась ли она?<br>" +
              "Считаем: $1.20 \\times 0.80 = 0.96$. Цена стала $96\\%$ от старой, то есть <strong>упала на $4\\%$</strong>!</li>" +
              "<li><strong>Пример 2 (Обратная задача — самая частая ошибка):</strong> куртка после <strong>скидки $25\\%$</strong> стоит $45\\,000$ тг. Сколько она стоила <strong>до скидки</strong>?<br>" +
              "❌ <em>Ошибка:</em> прибавлять $25\\%$ к $45\\,000$ ($45\\,000 \\times 1.25 = 56\\,250$) — НЕВЕРНО, ведь скидку считали от старой цены, а не от новой!<br>" +
              "✅ <em>Верно:</em> после скидки $25\\%$ осталось $75\\%$ старой цены: $0.75 \\cdot P = 45\\,000 \\implies P = \\dfrac{45\\,000}{0.75} = 45\\,000 \\cdot \\dfrac{4}{3} = 60\\,000$ тг!</li>" +
              "</ul>",
            en:
              "<p>Forget adding percentages on. Always convert a percentage into a <strong>multiplier</strong>:</p>" +
              "<ul>" +
              "<li>A rise of $20\\%$ $\\to$ multiply by $1.20$; a fall of $25\\%$ $\\to$ multiply by $0.75$.</li>" +
              "<li><strong>Example 1, successive percentages:</strong> a price is raised by $20\\%$ and then cut by $20\\%$. Does it return to where it was?<br>" +
              "Work it out: $1.20 \\times 0.80 = 0.96$. The price is $96\\%$ of the original, so it has <strong>fallen by $4\\%$</strong>.</li>" +
              "<li><strong>Example 2, the reverse question, the commonest error of all:</strong> a jacket costs $45\\,000$ tenge after a <strong>25% discount</strong>. What did it cost <strong>before</strong>?<br>" +
              "❌ <em>Wrong:</em> adding $25\\%$ to $45\\,000$ ($45\\,000 \\times 1.25 = 56\\,250$), since the discount was taken off the old price, not the new one.<br>" +
              "✅ <em>Right:</em> a 25% discount leaves $75\\%$ of the original price, so $0.75 \\cdot P = 45\\,000 \\implies P = \\dfrac{45\\,000}{0.75} = 45\\,000 \\cdot \\dfrac{4}{3} = 60\\,000$ tenge.</li>" +
              "</ul>",
            mix:
              "<p>Забудь про «сложение процентов». Всегда переводи процент в <strong>множитель (коэффициент)</strong>:</p>" +
              "<ul>" +
              "<li>Подорожало на $20\\%$ $\\to$ умножай на $1.20$. Подешевело на $25\\%$ $\\to$ умножай на $0.75$.</li>" +
              "<li><strong>Пример 1 (Последовательные проценты):</strong> Цену подняли на $20\\%$, потом снизили на $20\\%$. Вернулась ли она?<br>" +
              "Считаем: $1.20 \\times 0.80 = 0.96$. Цена стала $96\\%$ от старой — то есть <strong>упала на $4\\%$</strong>!</li>" +
              "<li><strong>Пример 2 (Обратная задача — самая частая ошибка!):</strong> Куртка после <strong>скидки $25\\%$</strong> стоит $45\\,000$ тг. Сколько она стоила <strong>до скидки</strong>?<br>" +
              "❌ <em>Ошибка:</em> прибавлять $25\\%$ к $45\\,000$ ($45\\,000 \\times 1.25 = 56\\,250$) — НЕВЕРНО, ведь скидку считали от старой цены, а не от новой!<br>" +
              "✅ <em>Верно:</em> после скидки $25\\%$ осталось $75\\%$ старой цены: $0.75 \\cdot P = 45\\,000 \\implies P = \\dfrac{45\\,000}{0.75} = 45\\,000 \\cdot \\dfrac{4}{3} = 60\\,000$ тг!</li>" +
              "</ul>"
          }
        },
        {
          type: "algorithm",
          title: {
            ru: "2. Подстановка $f(a+1)$ и обратная функция $f^{-1}(c)$",
            en: "2. Substituting $f(a+1)$ and the inverse function $f^{-1}(c)$",
            mix: "2. Функции $f(a+1)$ и обратная функция $f^{-1}(c)$"
          },
          content: {
            ru:
              "<p><strong>Приём А: подстановка $f(a+1)$ (всегда бери в скобки!)</strong></p>" +
              "<p><em>Пример 3:</em> дана функция $f(x) = 2x^2 - 3x + 5$. Найди $f(a + 1)$.</p>" +
              "<ol>" +
              "<li>Везде вместо $x$ пишем $(a+1)$ в скобках: $2(a+1)^2 - 3(a+1) + 5$.</li>" +
              "<li>Сначала возводим $(a+1)^2 = a^2 + 2a + 1$, потом умножаем на $2$: $2a^2 + 4a + 2$.</li>" +
              "<li>Раскрываем $-3(a+1) = -3a - 3$.</li>" +
              "<li>Собираем всё: $(2a^2 + 4a + 2) - 3a - 3 + 5 = 2a^2 + a + 4$.</li>" +
              "</ol>" +
              "<p><strong>Приём Б: обратная функция $f^{-1}(c)$ за 10 секунд (как в №28 пробника)</strong></p>" +
              "<p>Если просят найти <strong>число</strong> $f^{-1}(2)$ для $f(x) = \\dfrac{3x - 2}{x + 1}$, <strong>НЕ нужно</strong> искать общую формулу $f^{-1}(x)$! Просто реши уравнение $f(x) = 2$:</p>" +
              "<p><em>Пример 4:</em> $\\dfrac{3x - 2}{x + 1} = 2 \\implies 3x - 2 = 2(x + 1) \\implies 3x - 2 = 2x + 2 \\implies x = 4$.<br>" +
              "<strong>Проверка:</strong> $f(4) = \\dfrac{12-2}{4+1} = \\dfrac{10}{5} = 2$. Значит $f^{-1}(2) = 4$!</p>" +
              "<p><em>Частая ловушка:</em> не перепутай $f^{-1}(2)$ и $f(2)$! В вариантах ответа почти всегда лежит ловушка $f(2) = 4/3$.</p>",
            en:
              "<p><strong>Technique A: substituting $f(a+1)$, always in brackets</strong></p>" +
              "<p><em>Example 3:</em> given $f(x) = 2x^2 - 3x + 5$, find $f(a + 1)$.</p>" +
              "<ol>" +
              "<li>Replace every $x$ with $(a+1)$ in brackets: $2(a+1)^2 - 3(a+1) + 5$.</li>" +
              "<li>Expand $(a+1)^2 = a^2 + 2a + 1$ first, then multiply by $2$: $2a^2 + 4a + 2$.</li>" +
              "<li>Expand $-3(a+1) = -3a - 3$.</li>" +
              "<li>Collect the terms: $(2a^2 + 4a + 2) - 3a - 3 + 5 = 2a^2 + a + 4$.</li>" +
              "</ol>" +
              "<p><strong>Technique B: an inverse value in ten seconds, as in question 28 of the paper</strong></p>" +
              "<p>If you are asked for the <strong>number</strong> $f^{-1}(2)$ where $f(x) = \\dfrac{3x - 2}{x + 1}$, there is <strong>no need</strong> to find the general formula for $f^{-1}(x)$. Simply solve the equation $f(x) = 2$:</p>" +
              "<p><em>Example 4:</em> $\\dfrac{3x - 2}{x + 1} = 2 \\implies 3x - 2 = 2(x + 1) \\implies 3x - 2 = 2x + 2 \\implies x = 4$.<br>" +
              "<strong>Check:</strong> $f(4) = \\dfrac{12-2}{4+1} = \\dfrac{10}{5} = 2$, so $f^{-1}(2) = 4$.</p>" +
              "<p><em>The common trap:</em> do not confuse $f^{-1}(2)$ with $f(2)$; the distractor $f(2) = 4/3$ is nearly always among the options.</p>",
            mix:
              "<p><strong>Трюк А: Подстановка $f(a+1)$ (всегда бери в скобки!)</strong></p>" +
              "<p><em>Пример 3:</em> Дана функция $f(x) = 2x^2 - 3x + 5$. Найди $f(a + 1)$.</p>" +
              "<ol>" +
              "<li>Везде вместо $x$ пишем $(a+1)$ в скобках: $2(a+1)^2 - 3(a+1) + 5$.</li>" +
              "<li>Сначала возводим $(a+1)^2 = a^2 + 2a + 1$, потом умножаем на $2$: $2a^2 + 4a + 2$.</li>" +
              "<li>Раскрываем $-3(a+1) = -3a - 3$.</li>" +
              "<li>Собираем всё: $(2a^2 + 4a + 2) - 3a - 3 + 5 = 2a^2 + a + 4$.</li>" +
              "</ol>" +
              "<p><strong>Трюк Б: Обратная функция $f^{-1}(c)$ за 10 секунд (как в №28 пробника)</strong></p>" +
              "<p>Если тебя просят найти <strong>число</strong> $f^{-1}(2)$ для $f(x) = \\dfrac{3x - 2}{x + 1}$, <strong>НЕ нужно</strong> искать общую формулу $f^{-1}(x)$! Просто реши уравнение $f(x) = 2$:</p>" +
              "<p><em>Пример 4:</em> $\\dfrac{3x - 2}{x + 1} = 2 \\implies 3x - 2 = 2(x + 1) \\implies 3x - 2 = 2x + 2 \\implies x = 4$.<br>" +
              "<strong>Проверка:</strong> $f(4) = \\dfrac{12-2}{4+1} = \\dfrac{10}{5} = 2$. Значит $f^{-1}(2) = 4$!</p>" +
              "<p><em>Частая ловушка:</em> не перепутай $f^{-1}(2)$ и $f(2)$! В вариантах ответа почти всегда лежит ловушка $f(2) = 4/3$.</p>"
          }
        },
        {
          type: "trap",
          title: {
            ru: "3. Перпендикулярные 3D-векторы (и проверка обоих корней)",
            en: "3. Perpendicular 3D vectors (and checking both roots)",
            mix: "3. Перпендикулярные 3D-векторы (и проверка обоих корней)"
          },
          content: {
            ru:
              "<p>Два вектора $\\vec{a} = (x_1, y_1, z_1)$ и $\\vec{b} = (x_2, y_2, z_2)$ перпендикулярны $\\iff$ их <strong>скалярное произведение равно 0</strong>:</p>" +
              "$$x_1 x_2 + y_1 y_2 + z_1 z_2 = 0$$" +
              "<p><strong>Пример 5:</strong> при каких $k$ векторы $\\vec{a} = (k, 2, -1)$ и $\\vec{b} = (k, k, 3)$ перпендикулярны?<br>" +
              "Перемножаем координаты попарно и складываем: $k \\cdot k + 2 \\cdot k + (-1) \\cdot 3 = 0 \\implies k^2 + 2k - 3 = 0$.<br>" +
              "Раскладываем: $(k + 3)(k - 1) = 0 \\implies k = -3$ или $k = 1$.</p>" +
              "<p><strong>Ловушка:</strong> если просят <em>«сумму всех действительных значений k»</em>, сначала проверь, что дискриминант $\\Delta = b^2 - 4ac \\ge 0$ (иначе действительных корней вообще нет!), а потом уже применяй теорему Виета $k_1 + k_2 = -b/a$.</p>",
            en:
              "<p>Vectors $\\vec{a} = (x_1, y_1, z_1)$ and $\\vec{b} = (x_2, y_2, z_2)$ are perpendicular $\\iff$ their <strong>scalar product is zero</strong>:</p>" +
              "$$x_1 x_2 + y_1 y_2 + z_1 z_2 = 0$$" +
              "<p><strong>Example 5:</strong> for which $k$ are $\\vec{a} = (k, 2, -1)$ and $\\vec{b} = (k, k, 3)$ perpendicular?<br>" +
              "Multiply the coordinates in pairs and add: $k \\cdot k + 2 \\cdot k + (-1) \\cdot 3 = 0 \\implies k^2 + 2k - 3 = 0$.<br>" +
              "Factorise: $(k + 3)(k - 1) = 0 \\implies k = -3$ or $k = 1$.</p>" +
              "<p><strong>The trap:</strong> if the question asks for the <em>sum of all real values of k</em>, first confirm that the discriminant $\\Delta = b^2 - 4ac \\ge 0$, since otherwise there are no real roots at all, and only then apply Vieta's rule $k_1 + k_2 = -b/a$.</p>",
            mix:
              "<p>Два вектора $\\vec{a} = (x_1, y_1, z_1)$ и $\\vec{b} = (x_2, y_2, z_2)$ перпендикулярны $\\iff$ их <strong>скалярное произведение равно 0</strong>:</p>" +
              "$$x_1 x_2 + y_1 y_2 + z_1 z_2 = 0$$" +
              "<p><strong>Пример 5:</strong> При каких $k$ векторы $\\vec{a} = (k, 2, -1)$ и $\\vec{b} = (k, k, 3)$ перпендикулярны?<br>" +
              "Перемножаем координаты попарно и складываем: $k \\cdot k + 2 \\cdot k + (-1) \\cdot 3 = 0 \\implies k^2 + 2k - 3 = 0$.<br>" +
              "Раскладываем: $(k + 3)(k - 1) = 0 \\implies k = -3$ или $k = 1$.</p>" +
              "<p><strong>Ловушка:</strong> если просят <em>«sum of all real values of k»</em>, сначала проверь, что дискриминант $\\Delta = b^2 - 4ac \\ge 0$ (иначе действительных корней вообще нет!), а потом уже применяй теорему Виета $k_1 + k_2 = -b/a$.</p>"
          }
        }
      ]
    }
  );  // ================= QUESTIONS (WEEK 1 — 18 базовых вопросов) =================
  D.questions.push(
    // --- CT: Tone & Neutrality (2) ---
    {
      id: "w1-q-ct-1",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "easy",
      isMock: true,
      question: {
        ru: "Местный сайт рассказывает о плане городского совета закрыть старый общественный бассейн. Какой заголовок самый нейтральный?",
        en: "A local website reports on a city council plan to close an ageing public swimming pool. Which headline is the MOST neutral?",
        mix: "A local website reports on a city council plan to close an ageing public swimming pool. Which headline is the MOST neutral?"
      },
      options: [
        {
          ru: "A) Бессердечные чиновники убивают любимый городом бассейн.",
          en: "A) Heartless officials kill the town's much-loved swimming pool.",
          mix: "A) Heartless officials kill the town's much-loved swimming pool."
        },
        {
          ru: "B) Город наконец-то экономит деньги, закрыв старый бассейн.",
          en: "B) City saves money at last by closing the old pool.",
          mix: "B) City saves money at last by closing the old pool."
        },
        {
          ru: "C) Город закроет бассейн после проверки расходов на содержание.",
          en: "C) City to close pool after review of running costs.",
          mix: "C) City to close pool after review of running costs."
        },
        {
          ru: "D) Потрясающий план закрыть бассейн навсегда объявлен.",
          en: "D) Shocking plan to close the pool for good revealed.",
          mix: "D) Shocking plan to close the pool for good revealed."
        }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — сухо сообщает о решении («город закроет бассейн») и причине из документов («после проверки расходов на содержание»), без оценочных слов.",
          en: "C — it states the decision ('city to close pool') and the reason taken from the documents ('after review of running costs'), with no evaluative wording.",
          mix: "C — сухо сообщает о решении ('to close pool') и причине из документов ('after review of running costs') без оценочных слов."
        },
        distractors: [
          {
            ru: "A, D — явная таблоидная эмоциональность («бессердечные», «убивают», «любимый», «потрясающий», «навсегда»).",
            en: "A and D — plain tabloid emotionality ('heartless', 'kill', 'much-loved', 'shocking', 'for good').",
            mix: "A, D — явная таблоидная эмоциональность ('Heartless', 'kill', 'much-loved', 'Shocking', 'for good')."
          },
          {
            ru: "B — ловушка «тихой» предвзятости: фраза «at last» («наконец-то») выдаёт одобрение автора.",
            en: "B — the quiet-bias trap: 'at last' gives the writer's approval away.",
            mix: "B — ловушка «тихой» предвзятости: фраза 'at last' («наконец-то») выдаёт одобрение автора."
          }
        ]
      }
    },
    {
      id: "w1-q-ct-2",
      subject: "CT",
      topic: "Tone & Neutrality",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Университет вводит новое правило: эссе нужно сдавать через онлайн-платформу, а не на бумаге. Какой пересказ самый объективный?",
        en: "A university introduces a new policy requiring students to submit essays through an online portal instead of paper copies. Which summary is MOST objective?",
        mix: "A university introduces a new policy requiring students to submit essays through an online portal instead of paper copies. Which summary is MOST objective?"
      },
      options: [
        {
          ru: "A) Бессмысленное цифровое правило университета заставляет студентов отказываться от бумаги.",
          en: "A) The university's pointless digital rule forces students to abandon paper.",
          mix: "A) The university's pointless digital rule forces students to abandon paper."
        },
        {
          ru: "B) По новому правилу эссе будут сдавать онлайн, а не на бумаге.",
          en: "B) Essays will now be submitted online rather than on paper under a new policy.",
          mix: "B) Essays will now be submitted online rather than on paper under a new policy."
        },
        {
          ru: "C) Наконец-то устаревшая бумажная система заменена современной онлайн-сдачей.",
          en: "C) Finally, the outdated paper system is replaced by modern online submission.",
          mix: "C) Finally, the outdated paper system is replaced by modern online submission."
        },
        {
          ru: "D) Из-за негнущейся онлайн-платформы университета ученики ждут изнурительных задержек.",
          en: "D) Students face frustrating delays due to the university's rigid online portal.",
          mix: "D) Students face frustrating delays due to the university's rigid online portal."
        }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — чистая констатация изменения формата сдачи эссе без ярлыков.",
          en: "B — a plain statement that the submission format has changed, with no labels attached.",
          mix: "B — чистая констатация изменения формата сдачи эссе без ярлыков."
        },
        distractors: [
          {
            ru: "A, D — негативная оценка («бессмысленное», «заставляет», «изнурительные», «негнущаяся»).",
            en: "A and D — negative evaluation ('pointless', 'forces', 'frustrating', 'rigid').",
            mix: "A, D — негативная оценка ('pointless', 'forces', 'frustrating', 'rigid')."
          },
          {
            ru: "C — скрытая положительная оценка («наконец-то», «устаревшая», «современная»).",
            en: "C — hidden positive evaluation ('finally', 'outdated', 'modern').",
            mix: "C — скрытая положительная оценка ('Finally', 'outdated', 'modern')."
          }
        ]
      }
    },

    // --- CT: Data & Number Traps (5) ---
    {
      id: "w1-q-ct-3",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "easy",
      isMock: true,
      question: {
        ru: "Столбчатая диаграмма показывает продажи по месяцам. Продажи составили 92 в январе и 96 в феврале, но столбик февраля выглядит втрое выше январского. Почему график выглядит именно так?",
        en: "A bar chart shows monthly sales. Sales were 92 in January and 96 in February, yet February's bar looks three times as tall as January's. Why does the chart look like this?",
        mix: "A bar chart shows monthly sales. Sales were 92 in January and 96 in February, yet February's bar looks three times as tall as January's. Why does the chart look like this?"
      },
      options: [
        {
          ru: "A) Продажи в феврале действительно были втрое больше, чем в январе.",
          en: "A) February's sales were actually three times larger than January's.",
          mix: "A) February's sales were actually three times larger than January's."
        },
        {
          ru: "B) Столбики за эти два месяца нарисованы разными цветами.",
          en: "B) The bars for the two months were drawn in different colours.",
          mix: "B) The bars for the two months were drawn in different colours."
        },
        {
          ru: "C) Цифры продаж указаны в тысячах тенге.",
          en: "C) The sales figures are shown in thousands of tenge.",
          mix: "C) The sales figures are shown in thousands of tenge."
        },
        {
          ru: "D) Вертикальная ось начинается не с нуля, из-за чего малая разница выглядит большой.",
          en: "D) The vertical axis does not start at 0, exaggerating a small difference.",
          mix: "D) The vertical axis does not start at 0, exaggerating a small difference."
        }
      ],
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — классическая обрезанная ось: если ось начинается с 90, то 92 имеет высоту 2, а 96 — высоту 6 (визуально в 3 раза выше при реальном росте меньше 5%).",
          en: "D — the classic truncated axis: if the axis starts at 90, then 92 is two units tall and 96 is six units tall, so the bar looks three times higher even though real growth is under five per cent.",
          mix: "D — классическая обрезанная ось (truncated axis): если ось начинается с 90, то 92 имеет высоту 2, а 96 — высоту 6 (визуально в 3 раза выше при реальном росте меньше 5%)."
        },
        distractors: [
          {
            ru: "A — 96 не втрое больше 92.",
            en: "A — 96 is not three times 92.",
            mix: "A — 96 не в 3 раза больше 92."
          },
          {
            ru: "B, C — цвет и единицы измерения не меняют соотношение высот столбцов.",
            en: "B and C — colour and units of measurement do not change the ratio of the bar heights.",
            mix: "B, C — цвет и единицы измерения не меняют соотношение высот столбцов."
          }
        ]
      }
    },
    {
      id: "w1-q-ct-4",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Медианный балл класса — 50, а средний — 70. Учитель 1 говорит: «Как минимум половина класса набрала 50 или больше». Учитель 2 говорит: «Как минимум половина класса набрала 70 или больше». Кто прав?",
        en: "A class test has a median mark of 50 and a mean mark of 70. Teacher 1 says: 'At least half the class scored 50 or more.' Teacher 2 says: 'At least half the class scored 70 or more.' Which statement is correct?",
        mix: "A class test has a median mark of 50 and a mean mark of 70. Teacher 1 says: 'At least half the class scored 50 or more.' Teacher 2 says: 'At least half the class scored 70 or more.' Which statement is correct?"
      },
      options: [
        {
          ru: "A) Прав учитель 1, но учитель 2 может быть неправ.",
          en: "A) Teacher 1 is correct, but Teacher 2 may not be.",
          mix: "A) Teacher 1 is correct, but Teacher 2 may not be."
        },
        {
          ru: "B) Прав учитель 2, но учитель 1 может быть неправ.",
          en: "B) Teacher 2 is correct, but Teacher 1 may not be.",
          mix: "B) Teacher 2 is correct, but Teacher 1 may not be."
        },
        {
          ru: "C) Правы оба, ведь и среднее, и медиана измеряют центр.",
          en: "C) Both teachers are correct because mean and median both measure the centre.",
          mix: "C) Both teachers are correct because mean and median both measure the centre."
        },
        {
          ru: "D) Никто не прав, потому что среднее выше медианы.",
          en: "D) Neither teacher is correct because the mean is higher than the median.",
          mix: "D) Neither teacher is correct because the mean is higher than the median."
        }
      ],
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — медиана 50 гарантирует, что минимум 50% учеников набрали 50 и выше. Среднее 70 может быть завышено несколькими отличниками (например, оценки 50, 50, 50, 100, 100 дают медиану 50 и среднее 70 — выше 70 набрали только 40%).",
          en: "A — a median of 50 guarantees that at least half the class scored 50 or more. A mean of 70 can be pushed up by a few high scores: marks of 50, 50, 50, 100 and 100 give a median of 50 and a mean of 70, yet only 40 per cent scored above 70.",
          mix: "A — медиана 50 гарантирует, что минимум 50% учеников набрали 50 и выше. Среднее 70 может быть завышено несколькими отличниками (например, оценки 50, 50, 50, 100, 100 дают медиану 50 и среднее 70 — выше 70 набрали только 40%)."
        },
        distractors: [
          {
            ru: "B, C, D — путают свойства медианы и среднего арифметического.",
            en: "B, C and D — they confound the properties of the median and the arithmetic mean.",
            mix: "B, C, D — путают свойства медианы и среднего арифметического."
          }
        ]
      }
    },
    {
      id: "w1-q-ct-5",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "easy",
      isMock: true,
      question: {
        ru: "В городе X в прошлом году было 45 аварий при населении 3 000 человек. В городе Y — 300 аварий при населении 30 000 человек. Какое утверждение верное?",
        en: "Town X had 45 road accidents last year and has 3,000 inhabitants. Town Y had 300 road accidents and has 30,000 inhabitants. Which statement is correct?",
        mix: "Town X had 45 road accidents last year and has 3,000 inhabitants. Town Y had 300 road accidents and has 30,000 inhabitants. Which statement is correct?"
      },
      options: [
        {
          ru: "A) В городе Y аварий больше на жителя, потому что 300 намного больше 45.",
          en: "A) Town Y had more accidents per inhabitant because 300 is much larger than 45.",
          mix: "A) Town Y had more accidents per inhabitant because 300 is much larger than 45."
        },
        {
          ru: "B) Частота аварий на жителя в обоих городах одинаковая.",
          en: "B) Both towns had the same accident rate per inhabitant.",
          mix: "B) Both towns had the same accident rate per inhabitant."
        },
        {
          ru: "C) В городе X аварий на жителя больше, чем в городе Y.",
          en: "C) Town X had more accidents per inhabitant than Town Y.",
          mix: "C) Town X had more accidents per inhabitant than Town Y."
        },
        {
          ru: "D) Без числа автомобилей о авариях на жителя сказать ничего нельзя.",
          en: "D) Nothing can be said about accidents per inhabitant without knowing the number of cars.",
          mix: "D) Nothing can be said about accidents per inhabitant without knowing the number of cars."
        }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — считаем долю на жителя: в городе X это $45 / 3000 = 15$ на 1000 жителей, а в городе Y это $300 / 30000 = 10$ на 1000 жителей. В городе X показатель выше.",
          en: "C — take the rate per head: town X has $45 / 3000 = 15$ accidents per 1,000 inhabitants, town Y has $300 / 30000 = 10$ per 1,000. Town X is higher.",
          mix: "C — считаем долю на жителя (per capita): в Town X это $45 / 3000 = 15$ на 1000 жителей, а в Town Y это $300 / 30000 = 10$ на 1000 жителей. В Town X показатель выше."
        },
        distractors: [
          {
            ru: "A — сравнивает абсолютные числа вместо относительных (ловушка «сравнивай равное с равным»).",
            en: "A — it compares absolute numbers rather than rates, the 'like with like' trap.",
            mix: "A — сравнивает абсолютные числа вместо относительных (ловушка 'Like with like')."
          },
          {
            ru: "B — $15 \\neq 10$.",
            en: "B — $15 \\neq 10$.",
            mix: "B — $15 \\neq 10$."
          },
          {
            ru: "D — данных о населении достаточно, ведь вопрос именно про «на жителя».",
            en: "D — the population figures are enough, since the question is about accidents per inhabitant.",
            mix: "D — данных о населении достаточно для ответа именно про 'per inhabitant'."
          }
        ]
      }
    },
    {
      id: "w1-q-ct-6",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "В школе 80% учеников, играющих в шахматы, входят в команду по олимпиадной математике. Какое утверждение верно точно?",
        en: "In a school, 80% of the students who play chess are in the maths olympiad team. Which statement is definitely correct?",
        mix: "In a school, 80% of the students who play chess are in the maths olympiad team. Which statement is definitely correct?"
      },
      options: [
        {
          ru: "A) 80% учеников олимпиадной команды играют в шахматы.",
          en: "A) 80% of the students in the maths olympiad team play chess.",
          mix: "A) 80% of the students in the maths olympiad team play chess."
        },
        {
          ru: "B) Эти 80% описывают группу шахматистов, а не всю олимпиадную команду.",
          en: "B) The 80% describes the group of chess players, not the whole olympiad team.",
          mix: "B) The 80% describes the group of chess players, not the whole olympiad team."
        },
        {
          ru: "C) Большинство учеников школы регулярно играет в шахматы.",
          en: "C) Most students in the school play chess regularly.",
          mix: "C) Most students in the school play chess regularly."
        },
        {
          ru: "D) Шахматы заставляют учеников попадать в олимпиадную команду.",
          en: "D) Playing chess causes students to get into the maths olympiad team.",
          mix: "D) Playing chess causes students to get into the maths olympiad team."
        }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — 80% взято от группы шахматистов. Если в школе всего 5 шахматистов, то 4 из них в сборной, но в самой сборной может быть 100 человек (тогда шахматистов там лишь 4%).",
          en: "B — the 80% is taken from the chess players. If the school has only five chess players, four of them are on the team, yet the team may hold a hundred students, in which case chess players are 4 per cent of it.",
          mix: "B — 80% взято от группы 'chess players'. Если в школе всего 5 шахматистов, то 4 из них в сборной, но в самой сборной может быть 100 человек (тогда шахматистов там лишь 4%)."
        },
        distractors: [
          {
            ru: "A — классическая ошибка перестановки базы процента ($P(B|A) \\neq P(A|B)$).",
            en: "A — the classic reversal of the percentage base ($P(B|A) \\neq P(A|B)$).",
            mix: "A — классическая ошибка перестановки базы процента ($P(B|A) \\neq P(A|B)$)."
          },
          {
            ru: "C — мы не знаем, какая доля всей школы играет в шахматы.",
            en: "C — nothing is known about what share of the whole school plays chess.",
            mix: "C — мы не знаем, какая доля всей школы играет в шахматы."
          },
          {
            ru: "D — путаница корреляции и причины.",
            en: "D — it confuses correlation with causation.",
            mix: "D — путаница корреляции и причины."
          }
        ]
      }
    },
    {
      id: "w1-q-ct-7",
      subject: "CT",
      topic: "Data & Number Traps",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Местный новостной сайт даёт заголовок: «КРАЖИ ВЫРОСЛИ В НАШЕМ ГОРОДЕ НА 50%!». В статье сказано, что кражи велосипедов выросли с 2 в прошлом году до 3 в этом. Что лучше всего описывает заголовок?",
        en: "A local news website prints the headline: 'THEFTS UP 50% IN OUR TOWN!' The article explains that bicycle thefts rose from 2 last year to 3 this year. Which statement best describes the headline?",
        mix: "A local news website prints the headline: 'THEFTS UP 50% IN OUR TOWN!' The article explains that bicycle thefts rose from 2 last year to 3 this year. Which statement best describes the headline?"
      },
      options: [
        {
          ru: "A) Он ложен, ведь кражи выросли всего на 1 штуку, а не на 50%.",
          en: "A) It is false, because thefts rose by only 1, not by 50%.",
          mix: "A) It is false, because thefts rose by only 1, not by 50%."
        },
        {
          ru: "B) Он истинен и доказывает, что город столкнулся с серьёзной волной преступности.",
          en: "B) It is true, and proves the town is facing a severe crime wave.",
          mix: "B) It is true, and proves the town is facing a severe crime wave."
        },
        {
          ru: "C) Он ложен, ведь проценты неприменимы к показателям преступности.",
          en: "C) It is false, because percentages cannot be used for crime figures.",
          mix: "C) It is false, because percentages cannot be used for crime figures."
        },
        {
          ru: "D) Как процент он верен, но вводит в заблуждение, потому что числа крошечные.",
          en: "D) It is true as a percentage, but misleading because the numbers are tiny.",
          mix: "D) It is true as a percentage, but misleading because the numbers are tiny."
        }
      ],
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — $(3-2)/2 = +50\\%$ математически верно, но на сверхмалой базе (2 случая) такой процент создаёт ложное ощущение массовой проблемы.",
          en: "D — $(3-2)/2 = +50\\%$ is arithmetically right, but on such a small base (two cases) the percentage creates a false impression of a widespread problem.",
          mix: "D — $(3-2)/2 = +50\\%$ математически верно, но на сверхмалой базе (2 случая) такой процент создаёт ложное ощущение массовой проблемы."
        },
        distractors: [
          {
            ru: "A, C — математически неверны (процент посчитан правильно).",
            en: "A and C — arithmetically wrong, since the percentage is worked out correctly.",
            mix: "A, C — математически неверны (процент посчитан правильно)."
          },
          {
            ru: "B — поддаётся манипуляции с маленькой базой.",
            en: "B — it is open to manipulation by the small base.",
            mix: "B — поддаётся манипуляции с маленькой базой."
          }
        ]
      }
    },

    // --- CT: Counterexamples & Criteria (3) ---
    {
      id: "w1-q-ct-8",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Ученик утверждает: «Каждый магазин, который работает после полуночи, дорогой». Какое наблюдение доказывает, что его утверждение ЛОЖНО?",
        en: "A student claims: 'Every shop that stays open past midnight is expensive.' Which observation proves the student's claim is FALSE?",
        mix: "A student claims: 'Every shop that stays open past midnight is expensive.' Which observation proves the student's claim is FALSE?"
      },
      options: [
        {
          ru: "A) Дорогой бутик, который закрывается в 8 вечера.",
          en: "A) A luxury boutique that closes at 8 p.m. and is very expensive.",
          mix: "A) A luxury boutique that closes at 8 p.m. and is very expensive."
        },
        {
          ru: "B) Круглосуточная пекарня, продающая хлеб по самым низким ценам в городе.",
          en: "B) A 24-hour bakery that sells bread at the lowest prices in town.",
          mix: "B) A 24-hour bakery that sells bread at the lowest prices in town."
        },
        {
          ru: "C) Неприхотливый супермаркет, закрывающийся в 9 вечера.",
          en: "C) A budget supermarket that closes at 9 p.m.",
          mix: "C) A budget supermarket that closes at 9 p.m."
        },
        {
          ru: "D) Ночное кафе с высокими ценами на кофе.",
          en: "D) A night café that charges high prices for coffee.",
          mix: "D) A night café that charges high prices for coffee."
        }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — правило «если открыт после полуночи, то дорогой» опровергается единственным контрпримером «подходит под первое условие, но не под второе»: магазин работает круглосуточно (то есть после полуночи), но при этом дешёвый.",
          en: "B — the rule 'open past midnight implies expensive' is overturned by the single counterexample of A without B: the shop is open through the night, hence past midnight, yet it is cheap.",
          mix: "B — правило 'Если открыт после полуночи (A) -> дорогой (B)' опровергается единственным контрпримером 'A, но НЕ B': магазин открыт круглосуточно (после полуночи), но при этом дешёвый."
        },
        distractors: [
          {
            ru: "A, C — закрываются до полуночи (не относятся к первому условию).",
            en: "A and C — they close before midnight, so the first condition never applies.",
            mix: "A, C — закрываются до полуночи (не относятся к условию A)."
          },
          {
            ru: "D — лишь подтверждает правило, а не опровергает.",
            en: "D — it merely supports the rule rather than refuting it.",
            mix: "D — лишь подтверждает правило, а не опровергает."
          }
        ]
      }
    },
    {
      id: "w1-q-ct-9",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Тренер заявляет: «Некоторые спортсмены, которые тренируются утром, выигрывают национальные медали». Какое наблюдение докажет, что его заявление точно ЛОЖНО?",
        en: "A coach states: 'Some athletes who train in the morning win national medals.' Which finding would show that the coach's statement is definitely FALSE?",
        mix: "A coach states: 'Some athletes who train in the morning win national medals.' Which finding would show that the coach's statement is definitely FALSE?"
      },
      options: [
        {
          ru: "A) Трое спортсменов, тренирующихся утром, не выиграли ни одной медали.",
          en: "A) Three athletes who train in the morning failed to win any medals.",
          mix: "A) Three athletes who train in the morning failed to win any medals."
        },
        {
          ru: "B) Большинство национальных призёров предпочитает тренироваться вечером.",
          en: "B) Most national medalists prefer to train in the evening.",
          mix: "B) Most national medalists prefer to train in the evening."
        },
        {
          ru: "C) Ни один спортсмен, тренирующийся утром, никогда не выигрывал национальной медали.",
          en: "C) Not a single athlete who trains in the morning has ever won a national medal.",
          mix: "C) Not a single athlete who trains in the morning has ever won a national medal."
        },
        {
          ru: "D) Один спортсмен, тренирующийся утром, выиграл только медаль областного уровня.",
          en: "D) One morning-training athlete won only a regional medal.",
          mix: "D) One morning-training athlete won only a regional medal."
        }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — утверждение со словом «некоторые» («хотя бы один») нельзя опровергнуть отдельными исключениями. Оно ложно только тогда, когда таких нет вообще ни одного.",
          en: "C — a claim resting on 'some' (at least one) cannot be refuted by individual exceptions. It is false only when there is not a single such case at all.",
          mix: "C — утверждение со словом 'Some' («хотя бы один») нельзя опровергнуть отдельными исключениями. Оно ложно только тогда, когда таких нет вообще (None / Not a single one)."
        },
        distractors: [
          {
            ru: "A, B, D — оставляют возможность, что хотя бы один утренний спортсмен всё-таки выиграл медаль.",
            en: "A, B and D — they all leave open the possibility that at least one morning-training athlete has won a medal.",
            mix: "A, B, D — оставляют возможность, что хотя бы один утренний спортсмен всё-таки выиграл медаль."
          }
        ]
      }
    },
    {
      id: "w1-q-ct-10",
      subject: "CT",
      topic: "Counterexamples & Criteria",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Ученику нужен мобильный тариф минимум с <strong>20 ГБ</strong> трафика, <strong>бесплатным роумингом</strong> и <strong>самой низкой</strong> месячной ценой.<br><br>• Тариф A: 15 ГБ | Бесплатный роуминг: Да | 2 900 тг<br>• Тариф B: 25 ГБ | Бесплатный роуминг: Нет | 3 500 тг<br>• Тариф C: 25 ГБ | Бесплатный роуминг: Да | 4 500 тг<br>• Тариф D: 50 ГБ | Бесплатный роуминг: Да | 5 200 тг<br><br>Какой тариф выберет ученик?",
        en: "A student needs a mobile data plan with AT LEAST 20 GB of data, free roaming, and the lowest monthly price.<br><br>• Plan A: 15 GB | Free roaming: Yes | 2,900 tenge<br>• Plan B: 25 GB | Free roaming: No | 3,500 tenge<br>• Plan C: 25 GB | Free roaming: Yes | 4,500 tenge<br>• Plan D: 50 GB | Free roaming: Yes | 5,200 tenge<br><br>Which plan should the student choose?",
        mix: "A student needs a mobile data plan with AT LEAST 20 GB of data, free roaming, and the lowest monthly price.<br><br>• Plan A: 15 GB | Free roaming: Yes | 2,900 tenge<br>• Plan B: 25 GB | Free roaming: No | 3,500 tenge<br>• Plan C: 25 GB | Free roaming: Yes | 4,500 tenge<br>• Plan D: 50 GB | Free roaming: Yes | 5,200 tenge<br><br>Which plan should the student choose?"
      },
      options: [
        { ru: "A) Тариф A", en: "A) Plan A", mix: "A) Plan A" },
        { ru: "B) Тариф B", en: "B) Plan B", mix: "B) Plan B" },
        { ru: "C) Тариф C", en: "C) Plan C", mix: "C) Plan C" },
        { ru: "D) Тариф D", en: "D) Plan D", mix: "D) Plan D" }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — шаг 1 (жёсткие фильтры): тариф A отпадает (меньше 20 ГБ), тариф B отпадает (нет бесплатного роуминга). Остаются C (4 500 тг) и D (5 200 тг). Шаг 2: выбираем самый дешёвый из подходящих — тариф C.",
          en: "C — step one applies the hard filters: plan A fails (under 20 GB) and plan B fails (no free roaming), leaving C at 4,500 tenge and D at 5,200 tenge. Step two takes the cheapest of those that qualify, which is plan C.",
          mix: "C — шаг 1 (жёсткие фильтры): Plan A отпадает (меньше 20 GB), Plan B отпадает (нет бесплатного роуминга). Остаются C (4,500 тг) и D (5,200 тг). Шаг 2: выбираем самый дешёвый из подходящих — Plan C."
        },
        distractors: [
          {
            ru: "A — нарушает условие «минимум 20 ГБ».",
            en: "A — it breaks the 'at least 20 GB' condition.",
            mix: "A — нарушает условие 'минимум 20 GB'."
          },
          {
            ru: "B — нарушает условие «бесплатный роуминг».",
            en: "B — it breaks the free roaming condition.",
            mix: "B — нарушает условие 'бесплатный роуминг'."
          },
          {
            ru: "D — подходит по условиям, но дороже тарифа C.",
            en: "D — it satisfies every condition, but costs more than plan C.",
            mix: "D — подходит по условиям, но дороже Plan C."
          }
        ]
      }
    },    // --- MATH: Mental Algebra (4) ---
    {
      id: "w1-q-m-1",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Вычисли без калькулятора: $\\frac{13^4 - 7^4}{20}$.",
        en: "Calculate without a calculator: $\\frac{13^4 - 7^4}{20}$.",
        mix: "Calculate without a calculator: $\\frac{13^4 - 7^4}{20}$."
      },
      options: [
        { ru: "A) 1 290", en: "A) 1,290", mix: "A) 1,290" },
        { ru: "B) 1 308", en: "B) 1,308", mix: "B) 1,308" },
        { ru: "C) 654", en: "C) 654", mix: "C) 654" },
        { ru: "D) 2 616", en: "D) 2,616", mix: "D) 2,616" },
        { ru: "E) 645", en: "E) 645", mix: "E) 645" }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — раскладываем по формулам сокращённого умножения: $13^4 - 7^4 = (13^2 - 7^2)(13^2 + 7^2) = (13-7)(13+7)(169+49) = 6 \\cdot 20 \\cdot 218$. Делим на $20$: остаётся $6 \\cdot 218 = 1 308$.",
          en: "B — factorise: $13^4 - 7^4 = (13^2 - 7^2)(13^2 + 7^2) = (13-7)(13+7)(169+49) = 6 \\cdot 20 \\cdot 218$. Dividing by $20$ leaves $6 \\cdot 218 = 1{,}308$.",
          mix: "B — раскладываем по ФСУ: $13^4 - 7^4 = (13^2 - 7^2)(13^2 + 7^2) = (13-7)(13+7)(169+49) = 6 \\cdot 20 \\cdot 218$. Делим на $20$: остаётся $6 \\cdot 218 = 1,308$."
        },
        distractors: [
          {
            ru: "C — результат $1 308$ поделили ещё раз на 2.",
            en: "C — the result $1{,}308$ has been divided by 2 a second time.",
            mix: "C — поделили $1,308$ ещё раз на 2."
          },
          {
            ru: "D — это $26160 / 10 = 2616$, а не $26160 / 20$: поделили на 10 вместо 20 (множитель 20 сократили лишь наполовину), поэтому ответ вдвое больше верного.",
            en: "D — that is $26160 / 10 = 2616$, not $26160 / 20$: divided by 10 instead of 20 (the factor of 20 was only half cancelled), so the answer is twice the correct one.",
            mix: "D — это $26160 / 10 = 2616$, а не $26160 / 20$: поделили на 10 вместо 20 — ответ вдвое больше верного."
          }
        ]
      }
    },
    {
      id: "w1-q-m-2",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Реши уравнение относительно $x$: $\\frac{24}{3 + \\frac{10}{x - 1}} = 3$.",
        en: "Solve for $x$: $\\frac{24}{3 + \\frac{10}{x - 1}} = 3$.",
        mix: "Solve for $x$: $\\frac{24}{3 + \\frac{10}{x - 1}} = 3$."
      },
      options: [
        { ru: "A) 1", en: "A) 1", mix: "A) 1" },
        { ru: "B) 2", en: "B) 2", mix: "B) 2" },
        { ru: "C) 3", en: "C) 3", mix: "C) 3" },
        { ru: "D) 4", en: "D) 4", mix: "D) 4" },
        { ru: "E) 5", en: "E) 5", mix: "E) 5" }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — раскручиваем снаружи: $24 / 3 = 8$, значит $3 + \\frac{10}{x-1} = 8 \\implies \\frac{10}{x-1} = 5 \\implies x - 1 = 2 \\implies x = 3$.",
          en: "C — unwrap from the outside: $24 / 3 = 8$, so $3 + \\frac{10}{x-1} = 8 \\implies \\frac{10}{x-1} = 5 \\implies x - 1 = 2 \\implies x = 3$.",
          mix: "C — раскручиваем снаружи: $24 / 3 = 8$, значит $3 + \\frac{10}{x-1} = 8 \\implies \\frac{10}{x-1} = 5 \\implies x - 1 = 2 \\implies x = 3$."
        },
        distractors: [
          {
            ru: "A — обращает знаменатель $x-1$ в 0.",
            en: "A — it makes the denominator $x-1$ equal to zero.",
            mix: "A — обращает знаменатель $x-1$ в 0."
          },
          {
            ru: "B — ошибка при делении $10/5$.",
            en: "B — a slip in dividing $10/5$.",
            mix: "B — ошибка при делении $10/5$."
          }
        ]
      }
    },
    {
      id: "w1-q-m-3",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Упрости выражение: $\\frac{x^2 - 9}{x^2 - 6x + 9} \\cdot \\frac{x - 3}{x + 3}$ (при $x \\neq \\pm 3$).",
        en: "Simplify the expression: $\\frac{x^2 - 9}{x^2 - 6x + 9} \\cdot \\frac{x - 3}{x + 3}$ (for $x \\neq \\pm 3$).",
        mix: "Simplify the expression: $\\frac{x^2 - 9}{x^2 - 6x + 9} \\cdot \\frac{x - 3}{x + 3}$ (for $x \\neq \\pm 3$)."
      },
      options: [
        { ru: "A) $1$", en: "A) $1$", mix: "A) $1$" },
        { ru: "B) $-1$", en: "B) $-1$", mix: "B) $-1$" },
        { ru: "C) $\\frac{x - 3}{x + 3}$", en: "C) $\\frac{x - 3}{x + 3}$", mix: "C) $\\frac{x - 3}{x + 3}$" },
        { ru: "D) $\\frac{x + 3}{x - 3}$", en: "D) $\\frac{x + 3}{x - 3}$", mix: "D) $\\frac{x + 3}{x - 3}$" },
        { ru: "E) $\\frac{1}{x - 3}$", en: "E) $\\frac{1}{x - 3}$", mix: "E) $\\frac{1}{x - 3}$" }
      ],
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — $\\frac{(x-3)(x+3)}{(x-3)^2} \\cdot \\frac{x-3}{x+3} = \\frac{x+3}{x-3} \\cdot \\frac{x-3}{x+3} = 1$.",
          en: "A — $\\frac{(x-3)(x+3)}{(x-3)^2} \\cdot \\frac{x-3}{x+3} = \\frac{x+3}{x-3} \\cdot \\frac{x-3}{x+3} = 1$.",
          mix: "A — $\\frac{(x-3)(x+3)}{(x-3)^2} \\cdot \\frac{x-3}{x+3} = \\frac{x+3}{x-3} \\cdot \\frac{x-3}{x+3} = 1$."
        },
        distractors: [
          {
            ru: "C, D — забыли сократить одну из пар скобок.",
            en: "C and D — one pair of brackets was never cancelled.",
            mix: "C, D — забыли сократить одну из пар скобок."
          }
        ]
      }
    },
    {
      id: "w1-q-m-4",
      subject: "Math",
      topic: "Mental Algebra",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Вычисли $\\left(\\frac{2}{3}\\right)^{-2} + 16^{1/2} - (-2)^3$.",
        en: "Evaluate $\\left(\\frac{2}{3}\\right)^{-2} + 16^{1/2} - (-2)^3$.",
        mix: "Evaluate $\\left(\\frac{2}{3}\\right)^{-2} + 16^{1/2} - (-2)^3$."
      },
      options: [
        { ru: "A) 13/4", en: "A) 13/4", mix: "A) 13/4" },
        { ru: "B) 14.25", en: "B) 14.25", mix: "B) 14.25" },
        { ru: "C) 10.25", en: "C) 10.25", mix: "C) 10.25" },
        { ru: "D) -1.75", en: "D) -1.75", mix: "D) -1.75" },
        { ru: "E) 9.25", en: "E) 9.25", mix: "E) 9.25" }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $\\left(\\frac{2}{3}\\right)^{-2} = \\frac{9}{4} = 2.25$; $16^{1/2} = 4$; $-(-2)^3 = -(-8) = +8$. Итого $2.25 + 4 + 8 = 14.25$.",
          en: "B — $\\left(\\frac{2}{3}\\right)^{-2} = \\frac{9}{4} = 2.25$; $16^{1/2} = 4$; $-(-2)^3 = -(-8) = +8$. Altogether $2.25 + 4 + 8 = 14.25$.",
          mix: "B — $\\left(\\frac{2}{3}\\right)^{-2} = \\frac{9}{4} = 2.25$; $16^{1/2} = 4$; $-(-2)^3 = -(-8) = +8$. Итого $2.25 + 4 + 8 = 14.25$."
        },
        distractors: [
          {
            ru: "D — ошибка со знаком в $-(-2)^3$ (вычли 8 вместо того, чтобы прибавить).",
            en: "D — a sign error in $-(-2)^3$: the 8 is subtracted rather than added.",
            mix: "D — ошибка со знаком в $-(-2)^3$ (вычли 8 вместо прибавления)."
          }
        ]
      }
    },

    // --- MATH: Quick Math Wins (4) ---
    {
      id: "w1-q-m-5",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Куртка после скидки 25% стоит 45 000 тг. Сколько она стоила до скидки?",
        en: "A jacket is priced at 45,000 tenge after a 25% discount. What was its original price before the discount?",
        mix: "A jacket is priced at 45,000 tenge after a 25% discount. What was its original price before the discount?"
      },
      options: [
        { ru: "A) 56 250", en: "A) 56,250", mix: "A) 56,250" },
        { ru: "B) 58 000", en: "B) 58,000", mix: "B) 58,000" },
        { ru: "C) 60 000", en: "C) 60,000", mix: "C) 60,000" },
        { ru: "D) 62 500", en: "D) 62,500", mix: "D) 62,500" },
        { ru: "E) 33 750", en: "E) 33,750", mix: "E) 33,750" }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — после скидки 25% осталось 75% цены ($0.75 P = 45 000$). Делим $45 000 / 0.75 = 45 000 \\cdot \\frac{4}{3} = 60 000$.",
          en: "C — a 25% discount leaves 75% of the price ($0.75 P = 45{,}000$). Divide: $45{,}000 / 0.75 = 45{,}000 \\cdot \\frac{4}{3} = 60{,}000$.",
          mix: "C — после скидки 25% осталось 75% цены ($0.75 P = 45,000$). Делим $45,000 / 0.75 = 45,000 \\cdot \\frac{4}{3} = 60,000$."
        },
        distractors: [
          {
            ru: "A) Типичная ошибка: прибавили 25% к 45 000 ($45 000 \\times 1.25 = 56 250$).",
            en: "A — the classic slip of adding 25% to 45,000 ($45{,}000 \\times 1.25 = 56{,}250$).",
            mix: "A — типичная ошибка: прибавили 25% от 45,000 ($45,000 \\times 1.25 = 56,250$)."
          },
          {
            ru: "E — нашли 75% от 45 000 вместо деления.",
            en: "E — 75% of 45,000 was taken instead of dividing.",
            mix: "E — нашли 75% от 45,000 вместо деления."
          }
        ]
      }
    },
    {
      id: "w1-q-m-6",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Если $f(x) = 2x^2 - 3x + 5$, найди $f(a + 1)$.",
        en: "If $f(x) = 2x^2 - 3x + 5$, find $f(a + 1)$.",
        mix: "If $f(x) = 2x^2 - 3x + 5$, find $f(a + 1)$."
      },
      options: [
        { ru: "A) $2a^2 - 3a + 4$", en: "A) $2a^2 - 3a + 4$", mix: "A) $2a^2 - 3a + 4$" },
        { ru: "B) $2a^2 + a + 4$", en: "B) $2a^2 + a + 4$", mix: "B) $2a^2 + a + 4$" },
        { ru: "C) $2a^2 + a + 6$", en: "C) $2a^2 + a + 6$", mix: "C) $2a^2 + a + 6$" },
        { ru: "D) $2a^2 - a + 4$", en: "D) $2a^2 - a + 4$", mix: "D) $2a^2 - a + 4$" },
        { ru: "E) $2a^2 + 4a + 4$", en: "E) $2a^2 + 4a + 4$", mix: "E) $2a^2 + 4a + 4$" }
      ],
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $f(a+1) = 2(a+1)^2 - 3(a+1) + 5 = 2(a^2 + 2a + 1) - 3a - 3 + 5 = 2a^2 + 4a + 2 - 3a + 2 = 2a^2 + a + 4$.",
          en: "B — $f(a+1) = 2(a+1)^2 - 3(a+1) + 5 = 2(a^2 + 2a + 1) - 3a - 3 + 5 = 2a^2 + 4a + 2 - 3a + 2 = 2a^2 + a + 4$.",
          mix: "B — $f(a+1) = 2(a+1)^2 - 3(a+1) + 5 = 2(a^2 + 2a + 1) - 3a - 3 + 5 = 2a^2 + 4a + 2 - 3a + 2 = 2a^2 + a + 4$."
        },
        distractors: [
          {
            ru: "A — забыли $2a$ при раскрытии $(a+1)^2$ или не домножили скобку на 2.",
            en: "A — the $2a$ term is missing when $(a+1)^2$ is expanded, or the bracket was never multiplied by 2.",
            mix: "A — забыли $2a$ при раскрытии $(a+1)^2$ или не домножили скобку на 2."
          },
          {
            ru: "D — ошибка со знаком при раскрытии $-3(a+1)$.",
            en: "D — a sign error when expanding $-3(a+1)$.",
            mix: "D — ошибка со знаком при раскрытии $-3(a+1)$."
          }
        ]
      }
    },
    {
      id: "w1-q-m-7",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Функция $f$ задана правилом $f(x) = \\frac{3x - 2}{x + 1}$ при $x \\neq -1$. Найди $f^{-1}(2)$.",
        en: "The function $f$ is defined by $f(x) = \\frac{3x - 2}{x + 1}$ for $x \\neq -1$. Find $f^{-1}(2)$.",
        mix: "The function $f$ is defined by $f(x) = \\frac{3x - 2}{x + 1}$ for $x \\neq -1$. Find $f^{-1}(2)$."
      },
      options: [
        { ru: "A) 4/3", en: "A) 4/3", mix: "A) 4/3" },
        { ru: "B) 2", en: "B) 2", mix: "B) 2" },
        { ru: "C) 3", en: "C) 3", mix: "C) 3" },
        { ru: "D) 4", en: "D) 4", mix: "D) 4" },
        { ru: "E) -4", en: "E) -4", mix: "E) -4" }
      ],
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — общую обратную формулу искать не нужно: $f^{-1}(2) = x$ тогда и только тогда, когда $f(x) = 2$. Решаем $\\frac{3x - 2}{x + 1} = 2 \\implies 3x - 2 = 2x + 2 \\implies x = 4$.",
          en: "D — the inverse formula need not be found at all: $f^{-1}(2) = x$ exactly when $f(x) = 2$. Solve $\\frac{3x - 2}{x + 1} = 2 \\implies 3x - 2 = 2x + 2 \\implies x = 4$.",
          mix: "D — решать обратную формулу не нужно: $f^{-1}(2) = x \\iff f(x) = 2$. Решаем $\\frac{3x - 2}{x + 1} = 2 \\implies 3x - 2 = 2x + 2 \\implies x = 4$."
        },
        distractors: [
          {
            ru: "A — это значение $f(2) = \\frac{6-2}{2+1} = 4/3$, а не $f^{-1}(2)$!",
            en: "A — that is $f(2) = \\frac{6-2}{2+1} = 4/3$, not $f^{-1}(2)$.",
            mix: "A — это значение $f(2) = \\frac{6-2}{2+1} = 4/3$, а не $f^{-1}(2)$!"
          }
        ]
      }
    },
    {
      id: "w1-q-m-8",
      subject: "Math",
      topic: "Quick Math Wins",
      difficulty: "medium",
      isMock: true,
      question: {
        ru: "Векторы $\\vec{a} = (k, 2, -1)$ и $\\vec{b} = (k, k, 3)$ перпендикулярны. Найди все возможные значения $k$.",
        en: "Vectors $\\vec{a} = (k, 2, -1)$ and $\\vec{b} = (k, k, 3)$ are perpendicular. Find all possible values of $k$.",
        mix: "Vectors $\\vec{a} = (k, 2, -1)$ and $\\vec{b} = (k, k, 3)$ are perpendicular. Find all possible values of $k$."
      },
      options: [
        { ru: "A) Только $1$", en: "A) $1$ only", mix: "A) $1$ only" },
        { ru: "B) Только $-3$", en: "B) $-3$ only", mix: "B) $-3$ only" },
        { ru: "C) $1$ и $-3$", en: "C) $1$ and $-3$", mix: "C) $1$ and $-3$" },
        { ru: "D) $-1$ и $3$", en: "D) $-1$ and $3$", mix: "D) $-1$ and $3$" },
        { ru: "E) $3/2$", en: "E) $3/2$", mix: "E) $3/2$" }
      ],
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — скалярное произведение равно 0: $k \\cdot k + 2 \\cdot k + (-1) \\cdot 3 = 0 \\implies k^2 + 2k - 3 = 0 \\implies (k + 3)(k - 1) = 0 \\implies k = 1$ или $k = -3$.",
          en: "C — the scalar product is zero: $k \\cdot k + 2 \\cdot k + (-1) \\cdot 3 = 0 \\implies k^2 + 2k - 3 = 0 \\implies (k + 3)(k - 1) = 0 \\implies k = 1$ or $k = -3$.",
          mix: "C — скалярное произведение равно 0: $k \\cdot k + 2 \\cdot k + (-1) \\cdot 3 = 0 \\implies k^2 + 2k - 3 = 0 \\implies (k + 3)(k - 1) = 0 \\implies k = 1$ или $k = -3$."
        },
        distractors: [
          {
            ru: "D — перепутали знаки корней при разложении на множители.",
            en: "D — the signs of the roots are swapped when the quadratic is factorised.",
            mix: "D — перепутали знаки корней при разложении на множители."
          },
          {
            ru: "A, B — потеряли второй корень.",
            en: "A and B — the second root has been lost.",
            mix: "A, B — потеряли второй корень."
          }
        ]
      }
    }
  );
})();