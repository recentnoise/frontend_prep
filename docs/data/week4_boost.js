/* ============================================================
   data/week4_boost.js — Добивка Geometry & Trig (3D-векторы, теоремы синусов/косинусов, радианы)
   и Argument Structure (Point of Disagreement & Intermediate Conclusion)
   Полная 3-язычная версия (ru / mix / en). Префикс: w4b-
   ============================================================ */
(function () {
  const D = window.CARDIFF_DATA;

  // ================= LESSONS (1) =================
  D.lessons.push({
    id: "w4b-math-1",
    subject: "Math",
    topic: "Geometry & Trig",
    title: {
      ru: "Добивка: 3D-векторы, теоремы синусов/косинусов и радианы",
      mix: "Добивка: 3D Vectors, Sine/Cosine Rules & Radians",
      en: "Boost: 3D Vectors, Sine/Cosine Rules & Radians"
    },
    readTime: "9 мин",
    summary: {
      ru: "Полное закрытие геометрии без калькулятора: скалярное произведение и перпендикулярность 3D-векторов, расстояние между точками и угол между векторами, теоремы синусов/косинусов с полными разборами и сектора в радианах.",
      mix: "Полное закрытие геометрии: 3D dot product ($a\\cdot b = 0$), расстояние и угол по векторам, Sine/Cosine Rules с полными разборами и Arcs & Sectors в радианах.",
      en: "Closing all remaining geometry gaps without a calculator: 3D dot product, distance and angle via vectors, sine/cosine rules with full worked solutions, and radians/sectors."
    },
    sections: [
      {
        type: "theory",
        title: {
          ru: "1. 3D-векторы и скалярное произведение (как №26 пробника)",
          mix: "1. 3D Vectors & Dot Product (Mock #26)",
          en: "1. 3D Vectors & Scalar (Dot) Product"
        },
        content: {
          ru: "<p>Для векторов $\\vec{a} = (x_1, y_1, z_1)$ и $\\vec{b} = (x_2, y_2, z_2)$:</p>" +
              "<ul>" +
              "<li><strong>Длина (модуль):</strong> $|\\vec{a}| = \\sqrt{x_1^2 + y_1^2 + z_1^2}$.</li>" +
              "<li><strong>Вектор перемещения $\\overrightarrow{AB}$:</strong> из конца вычитаем начало: $\\overrightarrow{AB} = B - A$.</li>" +
              "<li><strong>Скалярное произведение (Dot product):</strong> $\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2 = |\\vec{a}||\\vec{b}|\\cos\\theta$.</li>" +
              "<li><strong>Главный критерий перпендикулярности ($\\theta = 90^\\circ$):</strong> $\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0$.</li>" +
              "</ul>" +
              "<p><strong>Пример (как №26):</strong> При каких $k$ векторы $\\vec{a} = (k, 2, -1)$ и $\\vec{b} = (k, k, 3)$ перпендикулярны?<br>" +
              "Считаем $\\vec{a} \\cdot \\vec{b} = k^2 + 2k - 3 = 0 \\implies (k+3)(k-1) = 0 \\implies k = -3$ или $k = 1$.</p>" +
              "<p><strong>Пример (две точки → расстояние, как №10 пробника):</strong> Точки $A(1, -2, 3)$ и $B(3, 4, 0)$. Найдите длину $\\overrightarrow{AB}$.<br>" +
              "Шаг 1 — вектор: $\\overrightarrow{AB} = B - A = (3-1;\\; 4-(-2);\\; 0-3) = (2;\\; 6;\\; -3)$. Шаг 2 — длина: $|\\overrightarrow{AB}| = \\sqrt{2^2 + 6^2 + (-3)^2} = \\sqrt{4 + 36 + 9} = \\sqrt{49} = 7$. Обе формулы склеиваются: сначала вычитание координат, потом корень — частая ошибка считать «расстояние» сразу из координат точек, не построив вектор.</p>" +
              "<p><strong>Пример (угол между векторами, как №11):</strong> Найдите угол между $\\vec{p} = (1, 1, 0)$ и $\\vec{q} = (0, 1, 1)$.<br>" +
              "Шаг 1 — формула: $\\cos\\theta = \\frac{\\vec{p} \\cdot \\vec{q}}{|\\vec{p}|\\,|\\vec{q}|} = \\frac{1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2}$. Шаг 2 — обратное чтение таблицы: $\\cos 60^\\circ = \\frac{1}{2} \\Rightarrow \\theta = 60^\\circ$ (а не $30^\\circ$ — это значение синуса; формула всегда даёт КОСИНУС, ищи его по таблице косинусов!).</p>",
          mix: "<p>Для векторов $\\vec{a} = (x_1, y_1, z_1)$ и $\\vec{b} = (x_2, y_2, z_2)$:</p>" +
              "<ul>" +
              "<li><strong>Magnitude:</strong> $|\\vec{a}| = \\sqrt{x_1^2 + y_1^2 + z_1^2}$.</li>" +
              "<li><strong>Displacement vector $\\overrightarrow{AB}$:</strong> $B - A$ (из конца вычитаем начало).</li>" +
              "<li><strong>Dot product:</strong> $\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2 = |\\vec{a}||\\vec{b}|\\cos\\theta$.</li>" +
              "<li><strong>Perpendicularity ($\\theta = 90^\\circ$):</strong> $\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0$.</li>" +
              "</ul>" +
              "<p><strong>Пример (Mock #26):</strong> При каких $k$ векторы $\\vec{a} = (k, 2, -1)$ и $\\vec{b} = (k, k, 3)$ перпендикулярны?<br>" +
              "$\\vec{a} \\cdot \\vec{b} = k^2 + 2k - 3 = 0 \\implies (k+3)(k-1) = 0 \\implies k \\in \\{-3, 1\\}$.</p>" +
              "<p><strong>Пример (две точки → расстояние):</strong> $A(1, -2, 3)$, $B(3, 4, 0)$: $\\overrightarrow{AB} = B - A = (2;\\, 6;\\, -3)$, $|\\overrightarrow{AB}| = \\sqrt{4 + 36 + 9} = 7$.</p>" +
              "<p><strong>Пример (угол):</strong> $\\vec{p} = (1, 1, 0)$, $\\vec{q} = (0, 1, 1)$: $\\cos\\theta = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\Rightarrow \\theta = 60^\\circ$ (таблицу читаем ОБРАТНО: $\\cos 60^\\circ = \\frac{1}{2}$, а $30^\\circ$ — это синус!).</p>",
          en: "<p>For vectors $\\vec{a} = (x_1, y_1, z_1)$ and $\\vec{b} = (x_2, y_2, z_2)$:</p>" +
              "<ul>" +
              "<li><strong>Magnitude:</strong> $|\\vec{a}| = \\sqrt{x_1^2 + y_1^2 + z_1^2}$.</li>" +
              "<li><strong>Displacement vector:</strong> $\\overrightarrow{AB} = B - A$ (head minus tail).</li>" +
              "<li><strong>Dot product:</strong> $\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2 = |\\vec{a}||\\vec{b}|\\cos\\theta$.</li>" +
              "<li><strong>Perpendicularity ($\\theta = 90^\\circ$):</strong> $\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0$.</li>" +
              "</ul>" +
              "<p><strong>Example:</strong> Find $k$ if $\\vec{a} = (k, 2, -1)$ and $\\vec{b} = (k, k, 3)$ are perpendicular.<br>" +
              "$\\vec{a} \\cdot \\vec{b} = k^2 + 2k - 3 = 0 \\implies (k+3)(k-1) = 0 \\implies k = -3$ or $k = 1$.</p>" +
              "<p><strong>Example (two points → distance):</strong> $A(1, -2, 3)$ and $B(3, 4, 0)$: step 1 — $\\overrightarrow{AB} = B - A = (2, 6, -3)$; step 2 — $|\\overrightarrow{AB}| = \\sqrt{2^2 + 6^2 + (-3)^2} = \\sqrt{49} = 7$.</p>" +
              "<p><strong>Example (angle between vectors):</strong> $\\vec{p} = (1, 1, 0)$ and $\\vec{q} = (0, 1, 1)$. Step 1 — $\\cos\\theta = \\frac{\\vec{p} \\cdot \\vec{q}}{|\\vec{p}|\\,|\\vec{q}|} = \\frac{1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2}$; step 2 — read the table backwards: $\\cos 60^\\circ = \\frac{1}{2}$, so $\\theta = 60^\\circ$ (not $30^\\circ$ — that is the sine value; the formula always yields the COSINE).</p>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "2. Теоремы синусов, косинусов и радианы (без калькулятора)",
          mix: "2. Sine/Cosine Rules & Radians (No Calculator)",
          en: "2. Sine/Cosine Rules, Radians & Sectors"
        },
        content: {
          ru: "<p>Для любого треугольника со сторонами $a, b, c$ и углами $A, B, C$:</p>" +
              "<ul>" +
              "<li><strong>Теорема синусов:</strong> $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.</li>" +
              "<li><strong>Теорема косинусов:</strong> $a^2 = b^2 + c^2 - 2bc\\cos A$ (помни: $\\cos 120^\\circ = -\\frac{1}{2}$, $\\cos 135^\\circ = -\\frac{\\sqrt{2}}{2}$, $\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$).</li>" +
              "<li><strong>Площадь треугольника:</strong> $S = \\frac{1}{2}ab\\sin C$.</li>" +
              "</ul>" +
              "<p><strong>Радианы и секторы ($\\pi \\text{ рад} = 180^\\circ$):</strong></p>" +
              "<ul>" +
              "<li>Длина дуги: $L = r\\theta$ ($\\theta$ строго в радианах!).</li>" +
              "<li>Площадь сектора: $S_{\\text{сект}} = \\frac{1}{2}r^2\\theta$.</li>" +
              "<li>Площадь сегмента: $S_{\\text{сегм}} = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$.</li>" +
              "</ul>",
          mix: "<p>Для любого треугольника ($a, b, c$ и углы $A, B, C$):</p>" +
              "<ul>" +
              "<li><strong>Sine Rule:</strong> $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.</li>" +
              "<li><strong>Cosine Rule:</strong> $a^2 = b^2 + c^2 - 2bc\\cos A$ (для тупых углов $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$).</li>" +
              "<li><strong>Area:</strong> $S = \\frac{1}{2}ab\\sin C$.</li>" +
              "</ul>" +
              "<p><strong>Radians & Sectors ($\\pi\\text{ rad} = 180^\\circ$):</strong></p>" +
              "<ul>" +
              "<li>Arc length: $L = r\\theta$ ($\\theta$ в радианах).</li>" +
              "<li>Sector area: $A = \\frac{1}{2}r^2\\theta$.</li>" +
              "<li>Segment area: $A = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$.</li>" +
              "</ul>",
          en: "<p>For any triangle with sides $a, b, c$ opposite angles $A, B, C$:</p>" +
              "<ul>" +
              "<li><strong>Sine Rule:</strong> $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.</li>" +
              "<li><strong>Cosine Rule:</strong> $a^2 = b^2 + c^2 - 2bc\\cos A$ (for obtuse angles, $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$).</li>" +
              "<li><strong>Area:</strong> $A = \\frac{1}{2}ab\\sin C$.</li>" +
              "</ul>" +
              "<p><strong>Radians & Sectors ($\\pi\\text{ rad} = 180^\\circ$):</strong></p>" +
              "<ul>" +
              "<li>Arc length: $L = r\\theta$ ($\\theta$ in radians).</li>" +
              "<li>Sector area: $A = \\frac{1}{2}r^2\\theta$.</li>" +
              "<li>Segment area: $A = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$.</li>" +
              "</ul>"
        }
      },
      {
        type: "algorithm",
        title: {
          ru: "3. Теоремы синусов и косинусов: два полных разбора",
          mix: "3. Sine/Cosine Rules: два полных разбора",
          en: "3. Sine and Cosine Rules: Two Full Worked Solutions"
        },
        content: {
          ru: "<p><strong>Разбор 1 (теорема косинусов):</strong> В треугольнике $ABC$ даны $AB = 5$, $AC = 8$ и угол $\\angle A = 60^\\circ$. Найдите $BC$. Сторона $BC$ лежит напротив угла $A$, поэтому:</p>" +
              "$$BC^2 = AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos A$$" +
              "<p>Считаем по шагам: $BC^2 = 25 + 64 - 2 \\cdot 5 \\cdot 8 \\cdot \\frac{1}{2} = 89 - 40 = 49 \\Rightarrow BC = 7$.</p>" +
              "<p><strong>Разбор 2 (теорема синусов — самая длинная арифметика банка):</strong> В треугольнике $ABC$ угол $\\angle A = 30^\\circ$, угол $\\angle B = 45^\\circ$, сторона $BC = 6\\sqrt{2}$. Найдите $AC$. Сторона $BC$ лежит напротив угла $A$, а сторона $AC$ — напротив угла $B$:</p>" +
              "$$\\frac{AC}{\\sin B} = \\frac{BC}{\\sin A}$$" +
              "<p>Подставляем табличные значения: $\\frac{AC}{\\sqrt{2}/2} = \\frac{6\\sqrt{2}}{1/2} = 12\\sqrt{2}$. Умножаем обе части на $\\frac{\\sqrt{2}}{2}$: $AC = 12\\sqrt{2} \\cdot \\frac{\\sqrt{2}}{2} = 12 \\cdot \\frac{2}{2} = 12$. Запомни: деление на $\\sin 30^\\circ = \\frac{1}{2}$ — это то же самое, что умножение на $2$.</p>",
          mix: "<p><strong>Cosine Rule:</strong> $AB = 5$, $AC = 8$, $\\angle A = 60^\\circ$ $\\Rightarrow BC^2 = 25 + 64 - 2 \\cdot 5 \\cdot 8 \\cdot \\frac{1}{2} = 49 \\Rightarrow BC = 7$.</p>" +
              "<p><strong>Sine Rule:</strong> $\\angle A = 30^\\circ$, $\\angle B = 45^\\circ$, $BC = 6\\sqrt{2}$ $\\Rightarrow \\frac{AC}{\\sin 45^\\circ} = \\frac{6\\sqrt{2}}{\\sin 30^\\circ} = 12\\sqrt{2} \\Rightarrow AC = 12\\sqrt{2} \\cdot \\frac{\\sqrt{2}}{2} = 12$.</p>",
          en: "<p><strong>Worked solution 1 (Cosine Rule):</strong> in triangle $ABC$, $AB = 5$, $AC = 8$ and $\\angle A = 60^\\circ$. Side $BC$ lies opposite angle $A$, so:</p>" +
              "$$BC^2 = AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos A$$" +
              "<p>Step by step: $BC^2 = 25 + 64 - 2 \\cdot 5 \\cdot 8 \\cdot \\frac{1}{2} = 89 - 40 = 49$, hence $BC = 7$.</p>" +
              "<p><strong>Worked solution 2 (Sine Rule — the longest arithmetic in the bank):</strong> $\\angle A = 30^\\circ$, $\\angle B = 45^\\circ$ and $BC = 6\\sqrt{2}$. Side $BC$ is opposite $\\angle A$ and side $AC$ is opposite $\\angle B$, so:</p>" +
              "$$\\frac{AC}{\\sin B} = \\frac{BC}{\\sin A}$$" +
              "<p>Substituting the table values: $\\frac{AC}{\\sqrt{2}/2} = \\frac{6\\sqrt{2}}{1/2} = 12\\sqrt{2}$; multiplying both sides by $\\frac{\\sqrt{2}}{2}$ gives $AC = 12\\sqrt{2} \\cdot \\frac{\\sqrt{2}}{2} = 12$. Remember: dividing by $\\sin 30^\\circ = \\frac{1}{2}$ is the same as multiplying by $2$.</p>"
        }
      },
      {
        type: "trap",
        title: {
          ru: "4. Три частые ловушки",
          mix: "4. Три частые ловушки",
          en: "4. Three Common Traps"
        },
        content: {
          ru: "<ol>" +
              "<li><strong>Знак косинуса в тупом угле:</strong> при $\\angle A = 120^\\circ$ в теореме косинусов $-2bc\\cos 120^\\circ = -2bc(-\\frac{1}{2}) = +bc$ — минус на минус даёт ПЛЮС!</li>" +
              "<li><strong>Градусы вместо радианов:</strong> формула $S = \\frac{1}{2}r^2\\theta$ работает ТОЛЬКО в радианах. Если дано $60^\\circ$, сначала переведи в $\\frac{\\pi}{3}$.</li>" +
              "<li><strong>Нулевой вектор или знак при переносе в $\\overrightarrow{AB}$:</strong> $\\overrightarrow{AB} = B - A$, а не $A - B$ (для длины не важно, а для угла — знак перевернётся!).</li>" +
              "</ol>",
          mix: "<ol>" +
              "<li><strong>Sign of obtuse cosine:</strong> для $\\angle A = 120^\\circ$ имеем $-2bc\\cos 120^\\circ = +bc$ — минус на минус даёт ПЛЮС.</li>" +
              "<li><strong>Degrees in $r\\theta$:</strong> формулы $L = r\\theta$ и $A = \\frac{1}{2}r^2\\theta$ верны ТОЛЬКО для $\\theta$ в радианах ($60^\\circ = \\frac{\\pi}{3}$).</li>" +
              "<li><strong>Head minus tail:</strong> $\\overrightarrow{AB} = B - A$, а не $A - B$ (перепутанный знак меняет $\\cos\\theta$ на $-\\cos\\theta$).</li>" +
              "</ol>",
          en: "<ol>" +
              "<li><strong>Obtuse cosine sign:</strong> for $\\angle A = 120^\\circ$, $-2bc\\cos 120^\\circ = -2bc(-\\frac{1}{2}) = +bc$ — double negative becomes PLUS.</li>" +
              "<li><strong>Degrees vs radians:</strong> $L = r\\theta$ and $A = \\frac{1}{2}r^2\\theta$ ONLY work when $\\theta$ is in radians ($60^\\circ = \\frac{\\pi}{3}$).</li>" +
              "<li><strong>Vector direction:</strong> $\\overrightarrow{AB} = B - A$, not $A - B$ (reversing flips the sign of $\\cos\\theta$).</li>" +
              "</ol>"
        }
      }
    ]
  });

  // ================= QUESTIONS (12) =================
  D.questions.push(
    // --- Geometry & Trig: 3D Vectors (4) ---
    {
      id: "w4b-q-1",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Векторы $\\vec{a} = (k, 3, -2)$ и $\\vec{b} = (k, k, 5)$ перпендикулярны. Найдите все значения $k$.",
        mix: "The vectors $\\vec{a} = (k, 3, -2)$ and $\\vec{b} = (k, k, 5)$ are perpendicular. Find all possible values of $k$.",
        en: "The vectors $\\vec{a} = (k, 3, -2)$ and $\\vec{b} = (k, k, 5)$ are perpendicular. Find all possible values of $k$."
      },
      options: {
        ru: ["A) $-5$ и $2$", "B) $-2$ и $5$", "C) $2$ и $5$", "D) $-5$ и $-2$", "E) Только $2$"],
        mix: ["A) $-5$ and $2$", "B) $-2$ and $5$", "C) $2$ and $5$", "D) $-5$ and $-2$", "E) Only $2$"],
        en: ["A) $-5$ and $2$", "B) $-2$ and $5$", "C) $2$ and $5$", "D) $-5$ and $-2$", "E) Only $2$"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — условие перпендикулярности: $\\vec{a}\\cdot\\vec{b} = k^2 + 3k - 10 = 0 \\implies (k+5)(k-2) = 0 \\implies k = -5$ или $k = 2$.",
          mix: "A — dot product $= 0$: $k^2 + 3k - 10 = 0 \\implies (k+5)(k-2) = 0 \\implies k = -5, 2$.",
          en: "A — dot product equals $0$: $k^2 + 3k - 10 = 0 \\implies (k+5)(k-2) = 0 \\implies k = -5$ or $k = 2$."
        },
        distractors: {
          ru: ["B — перепутаны знаки корней при разложении $(k+5)(k-2)=0$."],
          mix: ["B — перепутаны знаки корней."],
          en: ["B — reversed the signs of the roots."]
        }
      }
    },
    {
      id: "w4b-q-2",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Точки имеют координаты $A(1, -2, 3)$ и $B(3, 4, 0)$. Найдите длину вектора $\\overrightarrow{AB}$.",
        mix: "Points $A$ and $B$ have coordinates $A(1, -2, 3)$ and $B(3, 4, 0)$. Find the magnitude of $\\overrightarrow{AB}$.",
        en: "Points $A$ and $B$ have coordinates $A(1, -2, 3)$ and $B(3, 4, 0)$. Find the magnitude of $\\overrightarrow{AB}$."
      },
      options: {
        ru: ["A) $5$", "B) $7$", "C) $\\sqrt{17}$", "D) $49$", "E) $\\sqrt{41}$"],
        mix: ["A) $5$", "B) $7$", "C) $\\sqrt{17}$", "D) $49$", "E) $\\sqrt{41}$"],
        en: ["A) $5$", "B) $7$", "C) $\\sqrt{17}$", "D) $49$", "E) $\\sqrt{41}$"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — $\\overrightarrow{AB} = (3-1,\\, 4-(-2),\\, 0-3) = (2, 6, -3)$, длина $= \\sqrt{2^2 + 6^2 + (-3)^2} = \\sqrt{4 + 36 + 9} = \\sqrt{49} = 7$.",
          mix: "B — $\\overrightarrow{AB} = (2, 6, -3)$, $|\\overrightarrow{AB}| = \\sqrt{4 + 36 + 9} = \\sqrt{49} = 7$.",
          en: "B — $\\overrightarrow{AB} = (2, 6, -3)$, so $|\\overrightarrow{AB}| = \\sqrt{2^2 + 6^2 + (-3)^2} = \\sqrt{49} = 7$."
        },
        distractors: {
          ru: ["C — ошибка со знаком: $4 + (-2) = 2$ вместо $4 - (-2) = 6$; D — забыт квадратный корень."],
          mix: ["C — $4 + (-2)$ вместо $4 - (-2)$; D — забыт корень."],
          en: ["C — added $-2$ instead of subtracting; D — forgot the square root."]
        }
      }
    },
    {
      id: "w4b-q-3",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Найдите угол между векторами $\\vec{p} = (1, 1, 0)$ и $\\vec{q} = (0, 1, 1)$.",
        mix: "Find the angle between the vectors $\\vec{p} = (1, 1, 0)$ and $\\vec{q} = (0, 1, 1)$.",
        en: "Find the angle between the vectors $\\vec{p} = (1, 1, 0)$ and $\\vec{q} = (0, 1, 1)$."
      },
      options: {
        ru: ["A) $30^\\circ$", "B) $45^\\circ$", "C) $60^\\circ$", "D) $90^\\circ$", "E) $120^\\circ$"],
        mix: ["A) $30^\\circ$", "B) $45^\\circ$", "C) $60^\\circ$", "D) $90^\\circ$", "E) $120^\\circ$"],
        en: ["A) $30^\\circ$", "B) $45^\\circ$", "C) $60^\\circ$", "D) $90^\\circ$", "E) $120^\\circ$"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — $\\cos\\theta = \\frac{\\vec{p}\\cdot\\vec{q}}{|\\vec{p}||\\vec{q}|} = \\frac{1\\cdot 0 + 1\\cdot 1 + 0\\cdot 1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\implies \\theta = 60^\\circ$.",
          mix: "C — $\\cos\\theta = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\implies \\theta = 60^\\circ$.",
          en: "C — $\\cos\\theta = \\frac{1\\cdot 0 + 1\\cdot 1 + 0\\cdot 1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\implies \\theta = 60^\\circ$."
        },
        distractors: {
          ru: ["A — нашли $30^\\circ$: считали угол по синусу ($\\sin 30^\\circ = 1/2$), но здесь $\\cos\\theta = 1/2 \\implies \\theta = 60^\\circ$ (одно и то же значение $1/2$ — это $60^\\circ$ для косинуса и $30^\\circ$ для синуса); B — забыли $\\sqrt{2}\\cdot\\sqrt{2}=2$."],
          mix: ["A — $30^\\circ$: угол считали по синусу ($\\sin 30^\\circ = 1/2$), но $\\cos\\theta = 1/2 \\implies \\theta = 60^\\circ$."],
          en: ["A — $30^\\circ$: the angle was read off the sine ($\\sin 30^\\circ = 1/2$), but $\\cos\\theta = 1/2$ gives $\\theta = 60^\\circ$."]
        }
      }
    },
    {
      id: "w4b-q-4",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Вектор $\\vec{u} = (2, -1, 2)$ образует с единичным вектором $\\vec{v}$ угол $120^\\circ$. Чему равно скалярное произведение $\\vec{u} \\cdot \\vec{v}$?",
        mix: "Vector $\\vec{u} = (2, -1, 2)$ makes an angle of $120^\\circ$ with a unit vector $\\vec{v}$. What is $\\vec{u} \\cdot \\vec{v}$?",
        en: "Vector $\\vec{u} = (2, -1, 2)$ makes an angle of $120^\\circ$ with a unit vector $\\vec{v}$. What is $\\vec{u} \\cdot \\vec{v}$?"
      },
      options: {
        ru: ["A) $3$", "B) $\\frac{3}{2}$", "C) $\\frac{3\\sqrt{3}}{2}$", "D) $-\\frac{3}{2}$", "E) $-3$"],
        mix: ["A) $3$", "B) $\\frac{3}{2}$", "C) $\\frac{3\\sqrt{3}}{2}$", "D) $-\\frac{3}{2}$", "E) $-3$"],
        en: ["A) $3$", "B) $\\frac{3}{2}$", "C) $\\frac{3\\sqrt{3}}{2}$", "D) $-\\frac{3}{2}$", "E) $-3$"]
      },
      correctIndex: 3,
      explanation: {
        correct: {
          ru: "D — $|\\vec{u}| = \\sqrt{4+1+4} = 3$, $|\\vec{v}| = 1$ (единичный вектор). Тогда $\\vec{u}\\cdot\\vec{v} = 3 \\cdot 1 \\cdot \\cos 120^\\circ = 3 \\cdot (-\\frac{1}{2}) = -\\frac{3}{2}$.",
          mix: "D — $|\\vec{u}| = 3$, $|\\vec{v}| = 1$, $\\cos 120^\\circ = -\\frac{1}{2} \\implies 3 \\cdot 1 \\cdot (-\\frac{1}{2}) = -\\frac{3}{2}$.",
          en: "D — $|\\vec{u}| = \\sqrt{4+1+4} = 3$ and $|\\vec{v}| = 1$. Thus $\\vec{u}\\cdot\\vec{v} = 3 \\cdot 1 \\cdot \\cos 120^\\circ = -\\frac{3}{2}$."
        },
        distractors: {
          ru: ["B — забыли минус у $\\cos 120^\\circ$; C — подставили $\\sin 120^\\circ$ вместо $\\cos 120^\\circ$."],
          mix: ["B — потеряли знак минус; C — взяли $\\sin 120^\\circ$."],
          en: ["B — dropped the minus sign; C — used $\\sin 120^\\circ$ instead of $\\cos 120^\\circ$."]
        }
      }
    },
    // --- Geometry & Trig: Sine/Cosine Rules & Radians/Sectors (4) ---
    {
      id: "w4b-q-5",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В треугольнике $ABC$ даны стороны $AB = 5$, $AC = 8$ и угол $\\angle A = 60^\\circ$. Найдите длину стороны $BC$.",
        mix: "In triangle $ABC$, $AB = 5$, $AC = 8$, and $\\angle A = 60^\\circ$. Find the length of $BC$.",
        en: "In triangle $ABC$, $AB = 5$, $AC = 8$, and $\\angle A = 60^\\circ$. Find the length of $BC$."
      },
      options: {
        ru: ["A) $7$", "B) $\\sqrt{129}$", "C) $\\sqrt{89}$", "D) $6$", "E) $\\sqrt{49 - 40\\sqrt{3}}$"],
        mix: ["A) $7$", "B) $\\sqrt{129}$", "C) $\\sqrt{89}$", "D) $6$", "E) $\\sqrt{49 - 40\\sqrt{3}}$"],
        en: ["A) $7$", "B) $\\sqrt{129}$", "C) $\\sqrt{89}$", "D) $6$", "E) $\\sqrt{49 - 40\\sqrt{3}}$"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — по теореме косинусов: $BC^2 = 5^2 + 8^2 - 2\\cdot 5\\cdot 8\\cdot\\cos 60^\\circ = 25 + 64 - 80\\cdot\\frac{1}{2} = 49 \\implies BC = 7$.",
          mix: "A — Cosine Rule: $BC^2 = 25 + 64 - 2(5)(8)(\\frac{1}{2}) = 49 \\implies BC = 7$.",
          en: "A — Cosine Rule: $BC^2 = 5^2 + 8^2 - 2(5)(8)\\cos 60^\\circ = 25 + 64 - 40 = 49 \\implies BC = 7$."
        },
        distractors: {
          ru: ["B — поставили $+$ вместо $-$ в теореме косинусов; C — забыли вычесть $2bc\\cos A$."],
          mix: ["B — плюс вместо минуса; C — теорема Пифагора вместо косинусов."],
          en: ["B — used $+$ instead of $-$; C — used Pythagoras instead of the cosine rule."]
        }
      }
    },
    {
      id: "w4b-q-6",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "В треугольнике $ABC$ угол $\\angle A = 30^\\circ$, угол $\\angle B = 45^\\circ$, а сторона $BC = 6\\sqrt{2}$. Найдите сторону $AC$.",
        mix: "In triangle $ABC$, $\\angle A = 30^\\circ$, $\\angle B = 45^\\circ$, and $BC = 6\\sqrt{2}$. Find the length of $AC$.",
        en: "In triangle $ABC$, $\\angle A = 30^\\circ$, $\\angle B = 45^\\circ$, and $BC = 6\\sqrt{2}$. Find the length of $AC$."
      },
      options: {
        ru: ["A) $6$", "B) $12$", "C) $6\\sqrt{3}$", "D) $3\\sqrt{2}$", "E) $12\\sqrt{2}$"],
        mix: ["A) $6$", "B) $12$", "C) $6\\sqrt{3}$", "D) $3\\sqrt{2}$", "E) $12\\sqrt{2}$"],
        en: ["A) $6$", "B) $12$", "C) $6\\sqrt{3}$", "D) $3\\sqrt{2}$", "E) $12\\sqrt{2}$"]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — по теореме синусов $\\frac{AC}{\\sin B} = \\frac{BC}{\\sin A} \\implies \\frac{AC}{\\sqrt{2}/2} = \\frac{6\\sqrt{2}}{1/2} = 12\\sqrt{2} \\implies AC = 12\\sqrt{2}\\cdot\\frac{\\sqrt{2}}{2} = 12$.",
          mix: "B — Sine Rule: $\\frac{AC}{\\sin 45^\\circ} = \\frac{6\\sqrt{2}}{\\sin 30^\\circ} \\implies AC = 12\\sqrt{2}\\cdot\\frac{\\sqrt{2}}{2} = 12$.",
          en: "B — Sine Rule: $\\frac{AC}{\\sin 45^\\circ} = \\frac{6\\sqrt{2}}{\\sin 30^\\circ} = 12\\sqrt{2} \\implies AC = 12\\sqrt{2}\\cdot\\frac{\\sqrt{2}}{2} = 12$."
        },
        distractors: {
          ru: ["A — забыли умножить на $2$ при делении на $\\sin 30^\\circ = 1/2$; E — забыли умножить на $\\sin 45^\\circ$."],
          mix: ["A — потеряли деление на $1/2$; E — забыли $\\sin 45^\\circ$."],
          en: ["A — forgot to divide by $1/2$; E — forgot to multiply by $\\sin 45^\\circ$."]
        }
      }
    },
    {
      id: "w4b-q-7",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "easy",
      isMock: false,
      question: {
        ru: "Радиус сектора круга равен $6$ см, а длина его дуги равна $4\\pi$ см. Найдите площадь этого сектора.",
        mix: "A sector of a circle has radius $6\\text{ cm}$ and arc length $4\\pi\\text{ cm}$. Find the area of the sector.",
        en: "A sector of a circle has radius $6\\text{ cm}$ and arc length $4\\pi\\text{ cm}$. Find the area of the sector."
      },
      options: {
        ru: ["A) $6\\pi\\text{ см}^2$", "B) $24\\pi\\text{ см}^2$", "C) $12\\pi\\text{ см}^2$", "D) $18\\pi\\text{ см}^2$", "E) $36\\pi\\text{ см}^2$"],
        mix: ["A) $6\\pi\\text{ cm}^2$", "B) $24\\pi\\text{ cm}^2$", "C) $12\\pi\\text{ cm}^2$", "D) $18\\pi\\text{ cm}^2$", "E) $36\\pi\\text{ cm}^2$"],
        en: ["A) $6\\pi\\text{ cm}^2$", "B) $24\\pi\\text{ cm}^2$", "C) $12\\pi\\text{ cm}^2$", "D) $18\\pi\\text{ cm}^2$", "E) $36\\pi\\text{ cm}^2$"]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — из $L = r\\theta$ находим $\\theta = \\frac{4\\pi}{6} = \\frac{2\\pi}{3}$ рад. Площадь $A = \\frac{1}{2}r^2\\theta = \\frac{1}{2}Lr = \\frac{1}{2}\\cdot 4\\pi\\cdot 6 = 12\\pi\\text{ см}^2$.",
          mix: "C — $A = \\frac{1}{2}Lr = \\frac{1}{2}\\cdot 4\\pi\\cdot 6 = 12\\pi\\text{ cm}^2$ (или через $\\theta = \\frac{2\\pi}{3}$).",
          en: "C — since $L = r\\theta$, $A = \\frac{1}{2}r^2\\theta = \\frac{1}{2}Lr = \\frac{1}{2}(4\\pi)(6) = 12\\pi\\text{ cm}^2$."
        },
        distractors: {
          ru: ["B — забыли коэффициент $\\frac{1}{2}$ в формуле площади сектора."],
          mix: ["B — забыли $\\frac{1}{2}$."],
          en: ["B — forgot the $\\frac{1}{2}$ factor in the sector area formula."]
        }
      }
    },
    {
      id: "w4b-q-8",
      subject: "Math",
      topic: "Geometry & Trig",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "В окружности радиуса $r = 4$ центральный угол сектора равен $\\theta = \\frac{\\pi}{3}$ рад. Найдите площадь сегмента, отсекаемого хордой этого угла.",
        mix: "In a circle of radius $r = 4$, a sector has central angle $\\theta = \\frac{\\pi}{3}$ radians. Find the area of the minor segment cut off by the chord.",
        en: "In a circle of radius $r = 4$, a sector has central angle $\\theta = \\frac{\\pi}{3}$ radians. Find the area of the minor segment cut off by the chord."
      },
      options: {
        ru: ["A) $\\frac{8\\pi}{3} - 4\\sqrt{3}$", "B) $\\frac{4\\pi}{3} - 2\\sqrt{3}$", "C) $\\frac{8\\pi}{3} - 8\\sqrt{3}$", "D) $\\frac{16\\pi}{3} - 4\\sqrt{3}$", "E) $\\frac{8\\pi}{3} + 4\\sqrt{3}$"],
        mix: ["A) $\\frac{8\\pi}{3} - 4\\sqrt{3}$", "B) $\\frac{4\\pi}{3} - 2\\sqrt{3}$", "C) $\\frac{8\\pi}{3} - 8\\sqrt{3}$", "D) $\\frac{16\\pi}{3} - 4\\sqrt{3}$", "E) $\\frac{8\\pi}{3} + 4\\sqrt{3}$"],
        en: ["A) $\\frac{8\\pi}{3} - 4\\sqrt{3}$", "B) $\\frac{4\\pi}{3} - 2\\sqrt{3}$", "C) $\\frac{8\\pi}{3} - 8\\sqrt{3}$", "D) $\\frac{16\\pi}{3} - 4\\sqrt{3}$", "E) $\\frac{8\\pi}{3} + 4\\sqrt{3}$"]
      },
      correctIndex: 0,
      explanation: {
        correct: {
          ru: "A — $S_{\\text{сегм}} = \\frac{1}{2}r^2(\\theta - \\sin\\theta) = \\frac{1}{2}\\cdot 16\\left(\\frac{\\pi}{3} - \\frac{\\sqrt{3}}{2}\\right) = \\frac{8\\pi}{3} - 4\\sqrt{3}$.",
          mix: "A — $A = \\frac{1}{2}r^2(\\theta - \\sin\\theta) = 8\\left(\\frac{\\pi}{3} - \\frac{\\sqrt{3}}{2}\\right) = \\frac{8\\pi}{3} - 4\\sqrt{3}$.",
          en: "A — $A = \\frac{1}{2}r^2(\\theta - \\sin\\theta) = 8\\left(\\frac{\\pi}{3} - \\frac{\\sqrt{3}}{2}\\right) = \\frac{8\\pi}{3} - 4\\sqrt{3}$."
        },
        distractors: {
          ru: ["C — забыли $\\frac{1}{2}$ при вычислении площади треугольника; D — забыли $\\frac{1}{2}$ у сектора."],
          mix: ["C — забыли $\\frac{1}{2}$ у треугольника; D — забыли $\\frac{1}{2}$ у сектора."],
          en: ["C — forgot $\\frac{1}{2}$ for the triangle area; D — forgot $\\frac{1}{2}$ for the sector area."]
        }
      }
    },

    // --- CT: Argument Structure — Point of Disagreement & Intermediate Conclusion (4) ---
    {
      id: "w4b-q-9",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Алина: «Автоматические камеры скорости снизили число аварий на главной трассе на 35%. Поэтому город должен установить их на каждом перекрёстке». Дамир: «Камеры действительно помогли на трассе, но на жилых улицах они лишь заставляют водителей тормозить перед самой камерой и резко разгоняться после. Вместо камер там нужны лежачие полицейские». В чём именно заключается их разногласие?",
        mix: "Alina: 'Speed cameras cut accidents on the main highway by 35%, so the city should install them at every junction.' Damir: 'Cameras worked on the highway, but on residential streets drivers just brake for the camera and speed up afterwards. Speed bumps are needed there instead.' What is the point of disagreement between Alina and Damir?",
        en: "Alina: 'Speed cameras cut accidents on the main highway by 35%, so the city should install them at every junction.' Damir: 'Cameras worked on the highway, but on residential streets drivers just brake for the camera and speed up afterwards. Speed bumps are needed there instead.' What is the point of disagreement between Alina and Damir?"
      },
      options: {
        ru: [
          "A) Снизили ли камеры аварийность на главной трассе.",
          "B) Является ли превышение скорости проблемой в городе.",
          "C) Стоит ли устанавливать камеры скорости на всех городских перекрёстках.",
          "D) Могут ли лежачие полицейские повредить подвеску автомобилей."
        ],
        mix: [
          "A) Whether cameras reduced accidents on the main highway.",
          "B) Whether speeding is a problem in the city.",
          "C) Whether speed cameras should be installed at every junction in the city.",
          "D) Whether speed bumps damage car suspension."
        ],
        en: [
          "A) Whether cameras reduced accidents on the main highway.",
          "B) Whether speeding is a problem in the city.",
          "C) Whether speed cameras should be installed at every junction in the city.",
          "D) Whether speed bumps damage car suspension."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — Алина выступает за установку камер на каждом перекрёстке, а Дамир возражает именно против них на жилых улицах. По снижению аварий на трассе (A) они оба согласны.",
          mix: "C — Alina recommends cameras at every junction; Damir rejects cameras on residential streets. Both agree on A.",
          en: "C — Alina argues for cameras at every junction, while Damir argues against using them on residential streets. Both explicitly agree on A."
        },
        distractors: {
          ru: ["A — оба прямо согласились с цифрой 35%; B, D — не обсуждаются как предмет спора."],
          mix: ["A — оба согласны; B, D — мимо спора."],
          en: ["A — both agree on the highway result; B and D are not disputed."]
        }
      }
    },
    {
      id: "w4b-q-10",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Тимур: «Наш стартап не должен нанимать стажёров без опыта, потому что первые три месяца старшие разработчики тратят время на их обучение, что замедляет выпуск продукта». Динара: «Да, в первый квартал скорость падает, но уже через полгода бывшие стажёры закрывают до 40% рутинных задач и освобождают старших инженеров. В итоге за год команда выпускает больше». В чём суть их спора?",
        mix: "Timur: 'Our startup should not hire inexperienced interns because senior devs lose time training them in the first three months, slowing releases.' Dinara: 'True, speed drops in Q1, yet within six months former interns handle 40% of routine tasks and free up seniors, so annual output rises.' What is the core point of disagreement?",
        en: "Timur: 'Our startup should not hire inexperienced interns because senior devs lose time training them in the first three months, slowing releases.' Dinara: 'True, speed drops in Q1, yet within six months former interns handle 40% of routine tasks and free up seniors, so annual output rises.' What is the core point of disagreement?"
      },
      options: {
        ru: [
          "A) Тратится ли время старших разработчиков на обучение стажёров в первые месяцы.",
          "B) Приносит ли наём стажёров без опыта пользу или вред компании с учётом долгосрочного эффекта.",
          "C) Справляются ли стажёры с 40% рутинных задач после шести месяцев работы.",
          "D) Нуждаются ли стартапы в быстром выпуске новых функций."
        ],
        mix: [
          "A) Whether senior devs spend time training interns in the first months.",
          "B) Whether hiring inexperienced interns is beneficial for the company overall.",
          "C) Whether interns handle 40% of routine tasks after six months.",
          "D) Whether startups need fast product releases."
        ],
        en: [
          "A) Whether senior devs spend time training interns in the first months.",
          "B) Whether hiring inexperienced interns is beneficial for the company overall.",
          "C) Whether interns handle 40% of routine tasks after six months.",
          "D) Whether startups need fast product releases."
        ]
      },
      correctIndex: 1,
      explanation: {
        correct: {
          ru: "B — Динара соглашается с падением скорости в начале (A), но оспаривает итоговый вывод Тимура о том, что стажёров не стоит нанимать.",
          mix: "B — Динара согласна с фактом A, но не согласна с главным выводом Тимура against hiring interns.",
          en: "B — Dinara concedes the short-term slowdown (A) but rejects Timur's overall conclusion against hiring interns."
        },
        distractors: {
          ru: ["A — оба с этим согласны; C — Тимур это не комментировал; D — фоновый факт."],
          mix: ["A — согласие; C — не обсуждалось Тимуром."],
          en: ["A — agreed by both; C — unaddressed by Timur; D — background assumption."]
        }
      }
    },
    {
      id: "w4b-q-11",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "medium",
      isMock: false,
      question: {
        ru: "Прочитайте аргумент: «Поскольку тесты с выбором ответа имеют только один правильный вариант, их проверка полностью объективна и занимает считанные секунды на компьютере. Значит, такие тесты обеспечивают более быструю и справедливую проверку работ, чем эссе. С ростом числа студентов университетам нужно экономить время преподавателей, поэтому вузам следует шире использовать тестовые задания». Какое утверждение является ПРОМЕЖУТОЧНЫМ выводом (Intermediate Conclusion)?",
        mix: "Read the argument: 'Since multiple-choice tests have only one right answer, marking them is objective and takes seconds by computer. Thus, multiple-choice tests offer a quicker and fairer way of marking than essays. With rising student numbers, universities must save staff time, so they should use multiple-choice tests more often.' Which statement is an intermediate conclusion?",
        en: "Read the argument: 'Since multiple-choice tests have only one right answer, marking them is objective and takes seconds by computer. Thus, multiple-choice tests offer a quicker and fairer way of marking than essays. With rising student numbers, universities must save staff time, so they should use multiple-choice tests more often.' Which statement is an intermediate conclusion?"
      },
      options: {
        ru: [
          "A) Тесты с выбором ответа имеют только один правильный вариант.",
          "B) Число студентов в университетах продолжает расти.",
          "C) Тесты с выбором ответа обеспечивают более быструю и справедливую проверку, чем эссе.",
          "D) Вузам следует шире использовать тестовые задания."
        ],
        mix: [
          "A) Multiple-choice tests have only one right answer.",
          "B) Student numbers in universities are rising.",
          "C) Multiple-choice tests offer a quicker and fairer way of marking than essays.",
          "D) Universities should use multiple-choice tests more often."
        ],
        en: [
          "A) Multiple-choice tests have only one right answer.",
          "B) Student numbers in universities are rising.",
          "C) Multiple-choice tests offer a quicker and fairer way of marking than essays.",
          "D) Universities should use multiple-choice tests more often."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — это промежуточный вывод: он следует из факта об объективности и скорости компьютера (A), а затем сам служит опорой для главного вывода (D).",
          mix: "C — Intermediate Conclusion: опирается на (A) и затем поддерживает Main Conclusion (D).",
          en: "C — it is inferred from the premise about objectivity and speed, and then serves as a reason supporting the main conclusion (D)."
        },
        distractors: {
          ru: ["A, B — исходные посылки (premises); D — главный итоговый вывод (main conclusion)."],
          mix: ["A, B — premises; D — main conclusion."],
          en: ["A and B are premises; D is the main conclusion."]
        }
      }
    },
    {
      id: "w4b-q-12",
      subject: "CT",
      topic: "Argument Structure",
      difficulty: "hard",
      isMock: false,
      question: {
        ru: "Прочитайте аргумент: «Перевод уличных фонарей на светодиоды снижает расход электроэнергии на 50% и сокращает затраты на замену ламп. Следовательно, светодиодное освещение окупит себя за три года. Поэтому городской совет должен одобрить полную замену фонарей уже в этом бюджете». Какую роль играет фраза «светодиодное освещение окупит себя за три года»?",
        mix: "Read the argument: 'Switching streetlamps to LEDs cuts electricity use by 50% and lowers bulb-replacement costs. Consequently, LED lighting will pay for itself within three years. Therefore, the city council should approve a full switch in this year's budget.' What role does the statement 'LED lighting will pay for itself within three years' play?",
        en: "Read the argument: 'Switching streetlamps to LEDs cuts electricity use by 50% and lowers bulb-replacement costs. Consequently, LED lighting will pay for itself within three years. Therefore, the city council should approve a full switch in this year's budget.' What role does the statement 'LED lighting will pay for itself within three years' play?"
      },
      options: {
        ru: [
          "A) Это главный вывод всего аргумента.",
          "B) Это фоновая информация, не влияющая на вывод.",
          "C) Это промежуточный вывод, который следует из экономии и поддерживает призыв одобрить замену.",
          "D) Это контраргумент против замены фонарей."
        ],
        mix: [
          "A) Main conclusion of the whole argument.",
          "B) Background context with no logical role.",
          "C) Intermediate conclusion supported by cost savings and supporting the recommendation.",
          "D) Counterargument against switching streetlamps."
        ],
        en: [
          "A) It is the main conclusion of the entire argument.",
          "B) It is background information that does not support the conclusion.",
          "C) It is an intermediate conclusion supported by the savings premises and used to support the main recommendation.",
          "D) It is a counterargument against the switch."
        ]
      },
      correctIndex: 2,
      explanation: {
        correct: {
          ru: "C — проверка «Therefore Test»: «окупится за 3 года → ПОЭТОМУ совет должен одобрить замену» звучит логично (а не наоборот). Значит, окупаемость — промежуточный вывод.",
          mix: "C — по Therefore Test: окупаемость следует из экономии и ведёт к решению совета (Main Conclusion).",
          en: "C — by the Therefore Test, 'LED lighting pays for itself within 3 years, THEREFORE the council should approve the switch' makes sense, making it an intermediate conclusion."
        },
        distractors: {
          ru: ["A — главный вывод стоит в конце ('Поэтому городской совет должен одобрить...'); B, D — неверно описывают роль."],
          mix: ["A — main conclusion в последнем предложении."],
          en: ["A — the main conclusion is the final recommendation ('Therefore, the city council should approve...')."]
        }
      }
    }
  );
})();
