# Requirements baseline

Project: personal website of Naimankhan Aibar (KBTU, Information Systems, 3rd year).
Baseline date: 2026-12-05. Requirement IDs are stable; the full list with priorities and
iterations is in [requirements.csv](requirements.csv) (source of truth).

## Product vision

A one-page personal site that a recruiter or team lead opens after reading the CV and gets the
detailed answer to three questions: who Aibar is, what he has built, and how to contact him.

Positioning: an engineer who builds systems and understands the business value they create
(Information Systems sits exactly between the two). Status line: open to internships and junior roles.

Character: "tech brutalism": dark background, one acid-green accent, large grotesque typography,
sharp edges and thin grid lines; monospace only for small labels. Motion only where it helps
orientation. No template look (no gradients, glass cards or skill bars).

## Target audience

| Priority | Visitor | What they need |
| --- | --- | --- |
| 1 | Recruiter / HR | Name, role, availability, key facts and a contact path within one screen |
| 2 | Team lead / engineer | Real projects: role, stack, outcome, code links |
| 3 | Teacher (TSIS #01 assessment) | All required sections in RU, EN and KK, engineering evidence |
| 4 | Classmates, acquaintances | Activities, hobbies, plans |

## User goals

- G-01: Understand who Aibar is and what he is looking for in under a minute.
- G-02: See evidence of skills through projects rather than self-rated lists.
- G-03: Read the whole site in Russian, English or Kazakh.
- G-04: Contact Aibar without searching for details, on any device.
- G-05: Know what the site does with visitor data.

## Scope

In scope:

- One page with sections in this order: intro, projects, activities, education, plans, contact, privacy
  (marked with `data-section`, as required by the automated checks).
- Full Russian, English and Kazakh content, navigation, buttons, validation messages and metadata.
- Language order RU, EN, KK with Russian as the default, because the main audience is the local IT market.
- Sticky top navigation with section anchors; mobile menu on small screens; language buttons always visible.
- Contact links (Telegram, LinkedIn, GitHub, LeetCode); no email address, phone number or contact form.
- Static deployment on InfinityFree free subdomain over HTTPS.

## Constraints

- Deadline: 2026-12-06 23:59 (UTC+5). Individual work.
- Hosting: InfinityFree free plan (`24b031919.freedev.app`). PHP `mail()` is not available on the free plan,
  so the site cannot send email from the server; this supports the decision to have no contact form.
- No paid hosting, domains or AI subscriptions bought for this project.
- Public repository: no secrets, passwords, phone number, home address, grades or documents, including history.
- HTTPS for every platform, URL and asset; UTF-8 everywhere.
- Required markers: `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`, `data-section="…"`,
  `<html lang>` updated on switch, viewport meta, meaningful `<title>`, alt text, no horizontal scroll at 375 px.
- Technology: plain HTML, CSS and JavaScript, no framework, no build step, no npm packages.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| RISK-01 | Deadline is about 1.5 days away | High | High | Small scope, two short iterations, required items first |
| RISK-02 | Kazakh or English translation is wrong or machine-like | Medium | High | Owner reviews every string; one dictionary per language |
| RISK-03 | Personal data is overshared (repo is public) | Medium | High | Public/private/omitted classification in T2; review before each commit |
| RISK-04 | AI-generated text contains false or inflated claims | Medium | High | Every claim checked by the owner; only real projects and results |
| RISK-05 | Automated checker misses a required marker | Medium | High | Marker checklist in AGENTS.md; dedicated tests in tests.csv |
| RISK-06 | Free hosting outage, SSL delay or DNS propagation delay | Medium | Medium | Deploy a prototype early; source backed up on GitHub |
| RISK-07 | Hosting or GitHub account compromise | Low | High | Unique passwords and email sign-in confirmation codes; no credentials in the repository |

## Exclusions

- Login or restricted area (`has_auth: false`): no private content needs protection, and a cosmetic login earns no credit.
- Blog or diary: planned as a future improvement; content is kept separate from layout so it can be added later.
- Payments, analytics, cookies and third-party trackers.
- Self-rated skill bars and decorative animation.
- Contact form and email address: the target visitors (recruiters, engineers) already use Telegram and LinkedIn,
  and a form would collect personal data and need a third-party service.

## Requirements overview

| Group | IDs | Count |
| --- | --- | --- |
| Functional | FR-01 … FR-11 | 11 |
| Non-functional | NFR-01 … NFR-08 (responsiveness, usability, accessibility, privacy, security, performance, maintainability, compatibility) | 8 |
| User stories | US-01 … US-08 | 8 |
| Acceptance criteria (Given / When / Then) | AC-01 … AC-11 | 11 |

## Backlog and iterations

Priority: high = needed for the definition of done; medium = improves quality; low = only if time remains.

| Rank | Backlog item | Requirements | Priority | Iteration |
| --- | --- | --- | --- | --- |
| 1 | Page skeleton with all seven sections and markers | FR-03 … FR-07, FR-09 | high | 1 |
| 2 | Three-language switching with `<html lang>` update | FR-01, US-01 | high | 1 |
| 3 | Sticky navigation and mobile menu | FR-10, US-06, US-08 | high | 1 |
| 4 | Responsive and accessible layout | NFR-01, NFR-02, NFR-03 | high | 1 |
| 5 | Privacy and security baseline | NFR-04, NFR-05 | high | 1 |
| 6 | Content separated into per-language dictionaries | NFR-07 | medium | 1 |
| 7 | First deployment to InfinityFree (prototype) | NFR-05 | high | 1 |
| 8 | Contact section with professional links | FR-08, US-05 | high | 1 |
| 9 | Remember language choice | FR-02 | medium | 2 |
| 10 | No-JavaScript fallback and 404 page | FR-11 | medium | 2 |
| 11 | Performance and browser compatibility pass | NFR-06, NFR-08 | medium | 2 |
| 12 | Fixes from testing, peer test and agentic review | all | high | 2 |

Iteration 1 (2026-12-05): working one-page site with all required content in three languages, deployed as a prototype.
Iteration 2 (2026-12-06): persistence, fallback, quality pass, test and review fixes, final release `v1.0`.

Changes after each teacher supervision checkpoint are recorded in [08_checkpoints.md](08_checkpoints.md).
