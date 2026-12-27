/* ============================================================
   data/resources.js — внешние ресурсы: видеоразборы и книги.
   Attaches to window.CARDIFF_DATA.resources (classic script, no modules).
   ============================================================ */
(function () {
  var D = window.CARDIFF_DATA;
  D.resources = D.resources || [];

  D.resources.push(

    /* ================= 1. CT — видеоразборы (7) ================= */
    {
      id: "cat-video-ct",
      subject: "CT",
      kind: "video",
      icon: "play",
      title: {
        ru: "Видеоразборы по Critical Thinking",
        en: "Critical Thinking video walkthroughs",
        mix: "Critical Thinking: видеоразборы"
      },
      desc: {
        ru: "TSA и Thinking Skills на видео: стратегия, типы вопросов, полные разборы вариантов.",
        en: "TSA and Thinking Skills on video: strategy, question types and full paper walkthroughs.",
        mix: "TSA и Thinking Skills на видео: стратегия, типы вопросов, полные разборы вариантов."
      },
      items: [
        {
          id: "res-ct-v1",
          yt: "lxTed3XZR6Q",
          url: "https://www.youtube.com/watch?v=lxTed3XZR6Q",
          badge: "Video",
          title: {
            ru: "Оксфордский Tutor решает TSA-тест",
            en: "Oxford Tutor Takes TSA Test — Jesus College Oxford",
            mix: "Oxford Tutor Takes TSA Test"
          },
          desc: {
            ru: "Tutor из Оксфорда решает TSA в прямом эфире — видно живой ход мысли по вопросам.",
            en: "An Oxford tutor solves the TSA live — you see the real-time thinking on each question.",
            mix: "Tutor из Оксфорда решает TSA в прямом эфире — видно живой ход thought по вопросам."
          }
        },
        {
          id: "res-ct-v2",
          yt: "3dLajtrn8ZY",
          url: "https://www.youtube.com/watch?v=3dLajtrn8ZY",
          badge: "Video",
          title: {
            ru: "Как «победить» TSA",
            en: "How to Beat the TSA!! — Jesus College Oxford",
            mix: "How to Beat the TSA!!"
          },
          desc: {
            ru: "Стратегия прохождения TSA: тайминг и подход к каждому типу вопросов.",
            en: "Strategy for the TSA: timing and how to approach each question type.",
            mix: "Стратегия прохождения TSA: тайминг и подход к каждому типу вопросов."
          }
        },
        {
          id: "res-ct-v3",
          yt: "9Dv-B_jOuTw",
          url: "https://www.youtube.com/watch?v=9Dv-B_jOuTw",
          badge: "Video",
          title: {
            ru: "Полный гид по TSA 2025",
            en: "The Ultimate TSA Guide 2025 — examrizz",
            mix: "The Ultimate TSA Guide 2025"
          },
          desc: {
            ru: "Все типы вопросов TSA: Main Conclusion, Flaw, Assumption, Weakening, Parallel Reasoning.",
            en: "Every TSA question type: Main Conclusion, Flaw, Assumption, Weakening, Parallel Reasoning.",
            mix: "Все типы вопросов TSA: Main Conclusion, Flaw, Assumption, Weakening, Parallel Reasoning."
          }
        },
        {
          id: "res-ct-v4",
          yt: "jSRfsect8IQ",
          url: "https://www.youtube.com/watch?v=jSRfsect8IQ",
          badge: "Video",
          title: {
            ru: "TSA 2021 — полный разбор вариантов",
            en: "TSA 2021 Paper — Explained Answers (Full Paper) — Arthur",
            mix: "TSA 2021 Paper — Explained Answers (Full Paper)"
          },
          desc: {
            ru: "Полный paper за 2021 год с таймкодами — удобно идти по разделам.",
            en: "Full 2021 paper walkthrough with timestamps — easy to follow section by section.",
            mix: "Полный paper за 2021 год с таймкодами — удобно идти по разделам."
          }
        },
        {
          id: "res-ct-v5",
          yt: "n1AiIDLUTy8",
          url: "https://www.youtube.com/watch?v=n1AiIDLUTy8",
          badge: "Video",
          title: {
            ru: "TSA 2020 — полный разбор вариантов",
            en: "TSA 2020 Paper — Explained Answers (Full Paper) — Arthur",
            mix: "TSA 2020 Paper — Explained Answers (Full Paper)"
          },
          desc: {
            ru: "Полный paper за 2020 год с объяснениями к каждому вопросу.",
            en: "Full 2020 paper walkthrough with an explanation for every question.",
            mix: "Полный paper за 2020 год с объяснениями к каждому вопросу."
          }
        },
        {
          id: "res-ct-v6",
          yt: "nm2bdoZj8lE",
          url: "https://www.youtube.com/watch?v=nm2bdoZj8lE",
          badge: "Video",
          title: {
            ru: "Примеры вопросов TSA с подробными ответами",
            en: "TSA Example Questions with Detailed Answers — Arthur",
            mix: "TSA Example Questions with Detailed Answers"
          },
          desc: {
            ru: "Точечные примеры заданий TSA с детальными explanations.",
            en: "Individual TSA example questions with detailed explanations.",
            mix: "Точечные примеры заданий TSA с детальными explanations."
          }
        },
        {
          id: "res-ct-v7",
          yt: "wBI1KLHuMVg",
          url: "https://www.youtube.com/watch?v=wBI1KLHuMVg",
          badge: "Video",
          title: {
            ru: "AS Thinking Skills — Evaluating Evidence (Cambridge 9694)",
            en: "AS Thinking Skills — Evaluating Evidence — Cambridge 9694",
            mix: "AS Thinking Skills — Evaluating Evidence (Cambridge 9694)"
          },
          desc: {
            ru: "Как оценивать evidence (доказательства) в Cambridge Thinking Skills 9694.",
            en: "How to evaluate evidence in Cambridge Thinking Skills 9694.",
            mix: "Как оценивать evidence (доказательства) в Cambridge Thinking Skills 9694."
          }
        }
      ]
    },

    /* ================= 2. Math — видеоразборы без калькулятора (4) ================= */
    {
      id: "cat-video-math",
      subject: "Math",
      kind: "video",
      icon: "play",
      title: {
        ru: "Видеоразборы по Математике (без калькулятора)",
        en: "Maths video walkthroughs (no calculator)",
        mix: "Maths: видеоразборы без калькулятора"
      },
      desc: {
        ru: "TMUA и IB Paper 1, решаемые без калькулятора: полные paper с комментариями.",
        en: "TMUA and IB Paper 1 solved without a calculator: full papers with commentary.",
        mix: "TMUA и IB Paper 1, решаемые без калькулятора: полные paper с комментариями."
      },
      items: [
        {
          id: "res-math-v1",
          yt: "8WM6JVQXnVk",
          url: "https://www.youtube.com/watch?v=8WM6JVQXnVk",
          badge: "Video",
          title: {
            ru: "TMUA 2022 Paper 1 — Tutor Live Solve",
            en: "TMUA 2022 Paper 1 — Tutor Live Solve — Patrick Flynn Tutoring",
            mix: "TMUA 2022 Paper 1 — Tutor Live Solve"
          },
          desc: {
            ru: "Tutor решает Paper 1 TMUA 2022 в прямом эфире — видно выбор тактики под тайминг.",
            en: "A tutor solves TMUA 2022 Paper 1 live — you see the tactics under exam timing.",
            mix: "Tutor решает Paper 1 TMUA 2022 в прямом эфире — видно выбор тактики под тайминг."
          }
        },
        {
          id: "res-math-v2",
          yt: "jF6YCG6rQFs",
          url: "https://www.youtube.com/watch?v=jF6YCG6rQFs",
          badge: "Video",
          title: {
            ru: "TMUA 2023 Paper 1 — полный paper",
            en: "TMUA 2023 Paper 1: Full Paper",
            mix: "TMUA 2023 Paper 1: Full Paper"
          },
          desc: {
            ru: "Полный paper TMUA 2023 от начала до конца с решениями.",
            en: "The whole TMUA 2023 paper, start to finish, with worked solutions.",
            mix: "Полный paper TMUA 2023 от начала до конца с решениями."
          }
        },
        {
          id: "res-math-v3",
          yt: "brvbteUv_64",
          url: "https://www.youtube.com/watch?v=brvbteUv_64",
          badge: "Video",
          title: {
            ru: "TMUA 2020 Paper 2 — полный walkthrough",
            en: "TMUA 2020 Paper 2 — Full Paper Walkthrough",
            mix: "TMUA 2020 Paper 2 — Full Paper Walkthrough"
          },
          desc: {
            ru: "Разбор Paper 2 TMUA 2020: решения и ловушки по каждому вопросу.",
            en: "TMUA 2020 Paper 2 walkthrough: solutions and traps for every question.",
            mix: "Разбор Paper 2 TMUA 2020: решения и ловушки по каждому вопросу."
          }
        },
        {
          id: "res-math-v4",
          yt: "XDG116vH2vA",
          url: "https://www.youtube.com/watch?v=XDG116vH2vA",
          badge: "Video",
          title: {
            ru: "IB Math AA SL Mock Paper 1 (No Calculator)",
            en: "IB Math AA SL Mock Exam Paper 1 (No Calculator) — Tutorio Math",
            mix: "IB Math AA SL Mock Exam Paper 1 (No Calculator)"
          },
          desc: {
            ru: "IB Math AA SL, Paper 1 без калькулятора — тренировка скорости и точности.",
            en: "IB Math AA SL Paper 1 without a calculator — speed and accuracy training.",
            mix: "IB Math AA SL, Paper 1 без калькулятора — тренировка скорости и точности."
          }
        }
      ]
    },

    /* ================= 3. Учебники (PDF) и архивы тестов (12) ================= */
    {
      id: "cat-books",
      subject: "All",
      kind: "books",
      icon: "book",
      title: {
        ru: "Учебники (PDF) и официальные архивы тестов",
        en: "Textbooks (PDF) and official past-paper archives",
        mix: "Учебники (PDF) и архивы тестов"
      },
      desc: {
        ru: "Теория, банк вопросов и архивы прошлых лет: TSA, TMUA, Cambridge 9694, IB.",
        en: "Theory, question banks and past papers: TSA, TMUA, Cambridge 9694, IB.",
        mix: "Теория, банк вопросов и архивы прошлых лет: TSA, TMUA, Cambridge 9694, IB."
      },
      items: [
        {
          id: "res-b1",
          url: "https://ebooks.papacambridge.com/directories/CAIE/CAIE-ebooks/upload/cambridge-thinking%20skills-critical%20thinking%20and%20problem%20solving-second-edition.pdf",
          badge: "PDF",
          title: {
            ru: "Thinking Skills (2-е изд.) — Butterworth & Thwaites",
            en: "Thinking Skills (2nd ed.) — Butterworth & Thwaites",
            mix: "Thinking Skills (2nd ed.) — Butterworth & Thwaites"
          },
          desc: {
            ru: "Базовый учебник по Critical Thinking: логика, аргументы, решение проблем.",
            en: "The core Critical Thinking textbook: logic, arguments, problem solving.",
            mix: "Базовый учебник по Critical Thinking: логика, аргументы, решение problems."
          }
        },
        {
          id: "res-b2",
          url: "https://nielibrary.com/stream_pdf/publication/1269/1765422880yjEa1BMpNG.pdf",
          badge: "PDF",
          title: {
            ru: "Critical Thinking: An Introduction — Alec Fisher",
            en: "Critical Thinking: An Introduction — Alec Fisher",
            mix: "Critical Thinking: An Introduction — Alec Fisher"
          },
          desc: {
            ru: "Классическое введение в аргументацию: что такое вывод, допущение и ошибка.",
            en: "A classic introduction to argument: conclusions, assumptions and fallacies.",
            mix: "Классическое введение в аргументацию: что такое вывод, assumption и ошибка."
          }
        },
        {
          id: "res-b3",
          url: "https://nisaktobegp.weebly.com/uploads/9/3/3/7/9337118/ebooksclub_org_critical_thinking_skills_devel.pdf",
          badge: "PDF",
          title: {
            ru: "Critical Thinking Skills — Stella Cottrell",
            en: "Critical Thinking Skills — Stella Cottrell",
            mix: "Critical Thinking Skills — Stella Cottrell"
          },
          desc: {
            ru: "Практикум по развитию критического мышления с упражнениями.",
            en: "A practical workbook for developing critical thinking, with exercises.",
            mix: "Практикум по развитию critical thinking с упражнениями."
          }
        },
        {
          id: "res-b4",
          url: "https://static.zollege.in/public/image/7a6c96bdba6d962f299fdeb0f828ea7c.pdf",
          badge: "PDF",
          title: {
            ru: "Manhattan Prep: Critical Reasoning",
            en: "Manhattan Prep: Critical Reasoning",
            mix: "Manhattan Prep: Critical Reasoning"
          },
          desc: {
            ru: "Гайд по типу вопросов Critical Reasoning — прямо ложится на TSA.",
            en: "A guide to the Critical Reasoning question type — maps straight onto the TSA.",
            mix: "Гайд по типу вопросов Critical Reasoning — прямо ложится на формат TSA."
          }
        },
        {
          id: "res-b5",
          url: "https://fresh-teacher.github.io/secondary/My%20A%20Level%20Maths%20Notes.pdf",
          badge: "PDF",
          title: {
            ru: "My A-Level Core Maths Notes — No Calculator C1",
            en: "My A-Level Core Maths Notes — No Calculator C1",
            mix: "My A-Level Core Maths Notes — No Calculator C1"
          },
          desc: {
            ru: "Конспект формул A-Level Core Maths C1 для работы без калькулятора.",
            en: "A-Level Core Maths C1 formula notes for working without a calculator.",
            mix: "Конспект формул A-Level Core Maths C1 для работы без калькулятора."
          }
        },
        {
          id: "res-b6",
          url: "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026-06-01154234/TSA-2022-Section-1-Question-Paper.pdf",
          badge: "PDF",
          title: {
            ru: "Oxford TSA 2022 Section 1 — Question Paper (PDF)",
            en: "Oxford TSA 2022 Section 1 Question Paper (PDF)",
            mix: "Oxford TSA 2022 Section 1 Question Paper"
          },
          desc: {
            ru: "Официальный бланк Section 1 TSA 2022 — тренируйся на реальном формате.",
            en: "The official TSA 2022 Section 1 paper — practise on the real format.",
            mix: "Официальный бланк Section 1 TSA 2022 — тренируйся на реальном формате."
          }
        },
        {
          id: "res-b7",
          url: "https://www.physicsandmathstutor.com/admissions/tsa/",
          badge: "Archive",
          title: {
            ru: "Oxford TSA — Past Papers & Answer Keys (PMT)",
            en: "Oxford TSA Past Papers & Answer Keys (PMT)",
            mix: "Oxford TSA Past Papers & Answer Keys (PMT)"
          },
          desc: {
            ru: "Архив вариантов TSA с ключами ответов — главный банк для drill-режима.",
            en: "An archive of TSA papers with answer keys — the main drill bank.",
            mix: "Архив вариантов TSA с ключами ответов — главный банк для drill-режима."
          }
        },
        {
          id: "res-b8",
          url: "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-thinking-skills-9694/past-papers/",
          badge: "Archive",
          title: {
            ru: "Cambridge Thinking Skills (9694) — Past Papers",
            en: "Cambridge Thinking Skills (9694) Past Papers",
            mix: "Cambridge Thinking Skills (9694) Past Papers"
          },
          desc: {
            ru: "Официальные past papers и mark schemes по Cambridge 9694.",
            en: "Official past papers and mark schemes for Cambridge 9694.",
            mix: "Официальные past papers и mark schemes по Cambridge 9694."
          }
        },
        {
          id: "res-b9",
          url: "https://www.thinka.ai/en-GB/Cambridge-International-A-Level/Thinking-Skills-9694",
          badge: "Portal",
          title: {
            ru: "Thinka: Revision Notes по Thinking Skills (9694)",
            en: "Thinka: Thinking Skills (9694) Revision Notes",
            mix: "Thinka: Thinking Skills (9694) Revision Notes"
          },
          desc: {
            ru: "Компактные Notes для повторения курса 9694 перед экзаменом.",
            en: "Compact revision notes for the 9694 course before the exam.",
            mix: "Компактные Notes для повторения курса 9694 перед экзаменом."
          }
        },
        {
          id: "res-b10",
          url: "https://warwick.ac.uk/fac/sci/maths/studywithus/ug/entrance-exams/tmua-support/",
          badge: "Portal",
          title: {
            ru: "University of Warwick: TMUA Video Walkthroughs",
            en: "University of Warwick: TMUA Video Walkthroughs",
            mix: "University of Warwick: TMUA Video Walkthroughs"
          },
          desc: {
            ru: "Видеоразборы вступительного TMUA от Warwick — authoritative источник.",
            en: "TMUA entrance-exam walkthroughs from Warwick — the authoritative source.",
            mix: "Видеоразборы вступительного TMUA от Warwick — authoritative источник."
          }
        },
        {
          id: "res-b11",
          url: "https://cogniviatutoring.com/guides/tmua-past-papers/",
          badge: "Archive",
          title: {
            ru: "TMUA Past Papers & Official Notes Guide",
            en: "TMUA Past Papers & Official Notes Guide",
            mix: "TMUA Past Papers & Official Notes Guide"
          },
          desc: {
            ru: "Гайд по архивам TMUA: где брать варианты и как ими пользоваться.",
            en: "A guide to the TMUA archive: where to get papers and how to use them.",
            mix: "Гайд по архивам TMUA: где брать варианты и как их использовать."
          }
        },
        {
          id: "res-b12",
          url: "https://examtex.com/free-exams/ib-maths",
          badge: "Portal",
          title: {
            ru: "IB Math AA SL Paper 1 Practice (No Calculator)",
            en: "IB Math AA SL Paper 1 Practice (No Calculator)",
            mix: "IB Math AA SL Paper 1 Practice (No Calculator)"
          },
          desc: {
            ru: "Бесплатные варианты Paper 1 без калькулятора для IB Maths AA SL.",
            en: "Free no-calculator Paper 1 practice for IB Maths AA SL.",
            mix: "Бесплатные варианты Paper 1 без калькулятора для IB Maths AA SL."
          }
        }
      ]
    }
  );
})();