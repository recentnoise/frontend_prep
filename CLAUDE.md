# Project Rules: Cardiff Exam Prep Trainer

## 1. Critical Technical Constraints (DO NOT VIOLATE)
- This app MUST run locally by double-clicking `index.html` via `file://` protocol (distributed as a ZIP archive).
- NO build tools (no Vite, Webpack, React, Node.js dependencies in runtime).
- NO ES Modules (`<script type="module">` and `import/export` are FORBIDDEN because browsers block them on `file://` due to CORS).
- NO `fetch()` or `XMLHttpRequest` for local `.json` files (blocked on `file://`).
- ALL data files (lessons, roadmaps, questions) MUST be plain `.js` files loaded via standard `<script src="data/..."></script>` tags, attaching data to a single global object `window.CARDIFF_DATA`.
- Internet is available for CDN libraries ONLY (Tailwind CSS CDN and KaTeX CDN for math formulas). Everything else must be self-contained.
- Always validate JS syntax of all created/edited `.js` files using `node -c <filename>` if Node is available in the environment.

## 2. Content & Language Design
- Target student: 11th grade, English C1 (IELTS 7.0), Math ~60% (ENT 30/50), deadline Feb 1.
- Exam questions, options, and key terminology: strictly in **English**.
- Theory cards, tips, trap alerts, and answer explanations: **Russian with English key terms** (mixed/combined style).
- Math rendering: use KaTeX (`$...$` for inline, `$$...$$` for block) and ensure auto-render runs every time dynamic content is injected into the DOM.

## 3. Data Schema Contract
Every data file in `data/` must append to `window.CARDIFF_DATA`:
- `window.CARDIFF_DATA.modules` (array of study modules/lessons)
- `window.CARDIFF_DATA.questions` (array of question objects)
- `window.CARDIFF_DATA.openQuestions` (array of CT open-ended prompts)
Never change existing keys in `localStorage` (`cardiff_prep_state_v1`) without preserving backward compatibility.