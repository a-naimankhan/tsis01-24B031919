# Initial prompt (T4)

Tool: Claude Code (desktop app), model claude-opus-5-5. Prepared 2026-12-06 from T1–T3 and reviewed by the
owner before it was run. The first usable output is saved next to this file as `first-output/`.

---

You are building the first working version of a personal website for Aibar Naimankhan, a 3rd-year
Information Systems student at KBTU (Almaty). Audience: recruiters and team leads deciding in under a minute
whether to contact him for a backend internship. Read `docs/01_requirements.md`, `docs/requirements.csv`,
`docs/02_content_privacy.md` and `docs/03_design.md` first; they are the specification. If anything below
conflicts with them, stop and say so instead of guessing.

## Technical constraints

- Plain HTML, CSS and JavaScript only. No framework, no build step, no npm, no CDN, no external requests.
  Everything lives in `src/`, which is uploaded as-is to static hosting (InfinityFree `htdocs/`).
- Files to create, exactly:
  `src/index.html`, `src/404.html`, `src/css/styles.css`, `src/js/i18n.js`, `src/js/nav.js`,
  `src/js/lang/ru.js`, `src/js/lang/en.js`, `src/js/lang/kk.js`. Fonts already exist in `src/fonts/`.
- One page, sections in this order, each a `<section>` with an `id` and a `data-section` marker:
  `intro`, `projects`, `activities`, `education` (contains a nested block `data-section="subjects"`),
  `plans`, `contact`, `privacy`.
- Required markers (automated checks depend on them):
  - three `<button>`s with `data-testid="lang-ru"`, `"lang-en"`, `"lang-kk"`, in this order, visible labels
    `RU`, `EN`, `KZ`, with `aria-pressed`; they stay outside the mobile menu and visible at 375 px;
  - the mobile menu button `data-testid="menu"` with `aria-expanded` and `aria-controls`;
  - `<html lang="ru">` by default, changed to `en` / `kk` on switch;
  - `<meta charset="utf-8">`, viewport meta, meaningful `<title>` and `<meta name="description">`;
  - every `<img>` (if any) has `alt`; no horizontal scroll at 375 px; no `http://` URLs anywhere.
- i18n (see the sequence diagram in `docs/diagrams/`):
  - Russian text is written inline in `index.html`, so the page is complete without JavaScript.
  - Each translatable element has `data-i18n="key"`; attributes use `data-i18n-attr="aria-label:key"`.
  - Dictionaries are plain objects assigned to `window.I18N_DICT.ru / .en / .kk`, loaded with `defer`,
    including `meta.title` and `meta.description`.
  - `i18n.js` exposes `init()` and `setLanguage(lang)`; internal `applyTexts`, `applyMeta`, `saveChoice`.
    Supported `ru, en, kk`; fallback `ru` for a missing key; choice saved in `localStorage` key `lang`
    inside `try/catch`; scroll position unchanged; use `textContent`, never `innerHTML`.
- `nav.js`: sticky header; below 768 px section links collapse into a menu that closes after a link is
  chosen and on Escape; the link of the section on screen gets `aria-current="true"` (IntersectionObserver).
- Accessibility: skip link as the first focusable element, landmarks (`header`, `nav`, `main`, `footer`),
  one `h1`, logical headings, visible focus ring in the accent colour, touch targets at least 44 px,
  `prefers-reduced-motion` disables all motion.
- External links: `target="_blank" rel="noopener noreferrer"`, HTTPS only.
- `404.html`: same header style, short message in RU / EN / KK side by side (no JS needed), link home.

## Visual direction: "tech brutalism"

Not a template look. Near-black background `#0b0d0c`, off-white text `#e8ece9`, muted `#9aa39d`,
acid green accent `#3dff7a` used sparingly (status tag, active link, focus, key numbers), thin lines
`#2a2f2c`. IBM Plex Sans 700 for a very large, tight name and section titles; Plex Sans 400 body; Plex Mono
400 uppercase small labels such as `01 / PROJECTS`, dates and stack tags. Declare `@font-face` for the
files in `src/fonts/` with `unicode-range` per subset and `font-display: swap`. Sharp corners; no gradients,
glass, shadows, emoji, icons or skill bars. Layout is a visible grid of thin lines, like an engineering
sheet. Motion only: a short intro reveal, the active-link change and hover. CSS custom properties for all
tokens; mobile-first; breakpoints 768 px and 1200 px; no inline styles.

## Content (facts only; do not invent anything)

Write in first person, professional with a few confident and lightly humorous lines. Short sentences.
Russian first; then English and Kazakh with the same meaning (natural Kazakh, Cyrillic script, correct
letters ә ғ қ ң ө ұ ү һ і). The owner reviews all translations.

- **Intro.** Name "Aibar Naimankhan" (RU «Айбар Найманхан», KK «Айбар Найманхан»). Positioning line:
  I build backend systems and understand what the business needs from them. Status tag: open to
  internships and junior backend roles. Location: Almaty, Kazakhstan. Buttons: "Contact" (to #contact) and
  "See projects" (to #projects). A one-line humorous self-description: a generalist who "knows a bit too
  much about everything".
- **Projects** (title, role, stack, what it does / outcome, link):
  1. KeyFive WMS — team project, course "Basics of Information Systems" (KBTU, autumn 2026); I am the top
     contributor and built authentication and security: 2FA for admins and managers, sign-in codes via
     Telegram, phone approval of web sign-in, password policy, retry limits with lockout, staff onboarding
     by invite link, manager panel, balance top-ups with locked balance in PostgreSQL, tests and docs.
     Stack: FastAPI, SQLAlchemy, PostgreSQL, React/TypeScript, Kotlin. Link https://github.com/ainiddin/WMS
  2. Food ordering microservices — Go, Gin, PostgreSQL, Redis cache, RabbitMQ events, clean architecture,
     tests and CI; notification service in progress. Link https://github.com/a-naimankhan/a-naimankhan-food-ordering-microservice
  3. Deadline bot — personal Telegram bot that tracks university deadlines; Go, PostgreSQL, scheduler with a
     worker pool, distroless Docker image, CI. Link https://github.com/a-naimankhan/deadline-bot
  4. OptoMarket — B2B wholesale marketplace for agricultural goods, team of 3; I developed features,
     proposed business decisions and kept the GitHub workflow. Angular, Django REST, JWT.
     Link https://github.com/a-naimankhan/Opto-market
  5. File management system — Go API with JWT and bcrypt; a worker pool converts images to PDF.
     Link https://github.com/a-naimankhan/File-managment-system
  6. Freelance: a website for a practising psychologist, built and sold to the client (React, TypeScript,
     Supabase). No link (client's property).
  7. Curtain price calculator — Django REST service for a curtain shop website; the owner sees traffic
     analytics. No link in v1.0.
  Below the cards, a compact skills list grouped as Languages (Go — main, Python, Java), Frameworks
  (Gin, Django, FastAPI, Angular), Data (PostgreSQL, SQLite, MongoDB, Redis), Tools (Git, Docker, Linux,
  RabbitMQ, Figma basics). No levels, percentages or bars.
- **Activities.** Number blocks: "105" solved LeetCode problems (link https://leetcode.com/u/Y6MxNCdAxC/);
  CTF practice on CyLab Academy, web exploitation (https://cylabacademy.org/); "30" days — a summer
  challenge: woke up at 8 a.m., studied and recorded a daily vlog for 30 days straight (no link). Hobbies:
  volleyball with friends (school team placed 5th at a city inter-school tournament — say it modestly),
  boxing for about a year, reading ("Atomic Habits", "Grokking Algorithms"), IT talks and meetups.
  No hackathons are claimed.
- **Education.** 2024–2028: KBTU, Information Systems, School of Information Technology and Engineering
  (SITE), 3rd year. 2023–2024: Private School "Universe", Taldykorgan, grade 11, informatics profile.
  No grades or exam scores.
  Subjects (one accurate line each): Databases — database design and SQL; Data Storage and Analysis —
  data analysis and predictive models, MongoDB; Computer Networks — the OSI model and how networks work;
  Cybersecurity Essentials — social engineering, OS security, firewalls, hashing and encryption, logging
  and alert response; Algorithms and Data Structures — Big-O and choosing the right algorithm;
  Object-Oriented Programming — design patterns such as factory method and observer; Principles of
  Programming 1 and 2 — problem solving and contests; Soft Skills in English — communication, leadership,
  high- and low-context cultures, CV writing.
- **Plans.** Now: backend internship, deepen Go and system design. Next: grow toward fullstack and
  systems analysis. Later: combine engineering with business and build products. Self-study: CTF, Go,
  system design.
- **Contact.** Telegram https://t.me/Itachi0824, LinkedIn https://www.linkedin.com/in/aibar-naimankhan/,
  GitHub https://github.com/a-naimankhan, LeetCode https://leetcode.com/u/Y6MxNCdAxC/. Text labels, no
  email, no phone, no form.
- **Privacy.** The site uses no cookies, analytics or forms and collects no data about visitors. It stores
  only the selected language in the visitor's own browser (localStorage), which the visitor can clear.
- Footer: "© 2026 Aibar Naimankhan", link to the source repository
  https://github.com/a-naimankhan/tsis01-24B031919.

## Do not

- Add a student ID, email, phone, address, grades, photos, family members or teammates' names.
- Add any third-party script, font, icon set, tracker or embedded widget.
- Leave placeholders, lorem ipsum, TODOs, commented-out code or unused files.
- Invent achievements, numbers or links that are not listed above.

## When finished

Report: the files created, how each required marker is satisfied, anything you could not do, and any
assumption you made. Do not deploy or commit.
