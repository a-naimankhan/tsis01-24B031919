# TSIS #01 personal website

Personal business-card website of Aibar Naimankhan in Russian, English and Kazakh, built for recruiters
and team leads through a documented AI-assisted (vibe-coding) workflow.

## Student

- Naimankhan Aibar, KBTU, Information Systems (SITE), 3rd year
- Student ID: 24B031919
- Group: Tue, 16 - 19

## Links

- Website: https://24b031919.freedev.app
- Repository: https://github.com/a-naimankhan/tsis01-24B031919
- AI tool: Claude Code (model claude-opus-5-5); no hosted vibe-platform project

## Scope

One static page with sections: intro, projects, activities, education with completed subjects, plans,
contact links and a privacy statement, plus a custom 404 page.

- Three languages (RU default, EN, KK) switched with one tap from anywhere; the choice is remembered in the
  browser (`localStorage`), and the page source is complete in Russian without JavaScript
  (on InfinityFree the hosting's own anti-bot check needs JavaScript on the first visit).
- No login, forms, analytics, trackers or third-party requests (the free hosting adds one anti-bot cookie, disclosed on the site); contact is by Telegram, LinkedIn and GitHub links.
- Responsive from 375 px, keyboard accessible, reduced-motion aware, HTTPS only.

Requirements, privacy decisions, design and test results are in [docs/](docs/).

## How to run

No build step or dependencies. From the repository root:

```
python -m http.server 5500 --directory src
```

Open http://localhost:5500. Any static web server works; opening `src/index.html` directly also works.

To deploy, upload the contents of `src/` (including the hidden `.htaccess`) to `htdocs/` on InfinityFree;
see [docs/06_deployment.md](docs/06_deployment.md).

## Repository map

| Path | Contents |
| --- | --- |
| `src/` | The website exactly as deployed: `index.html`, `404.html`, `.htaccess`, `css/`, `js/` (`i18n.js`, `nav.js`, `typing.js`, `lang/ru|en|kk.js`), `fonts/` |
| `docs/01_requirements.md`, `docs/requirements.csv` | T1: vision, audience, scope, risks, FR / NFR / user stories / acceptance criteria, backlog |
| `docs/02_content_privacy.md` | T2: content inventory, public / private / omitted details, permissions, risks |
| `docs/03_design.md`, `docs/diagrams/` | T3: sitemap, wireframes, UML (Mermaid), architecture, design decisions |
| `docs/evidence/` | Initial prompt, first usable output, screenshots |
| `docs/04_testing.md`, `docs/tests.csv` | T6: test plan and results traced to acceptance criteria |
| `docs/05_ai_review.md`, `ai/` | T7: AI exchanges and the agent code review |
| `docs/06_deployment.md`, `docs/07_reflection.md`, `docs/08_checkpoints.md` | T8: deployment record, reflection, teacher checkpoints |
| `submission/` | Report PDFs, source and demo notes, presentation |
| `AGENTS.md` | Rules for AI agents working in this repository |
| `LICENSES.md`, `LICENSE` | Third-party assets (IBM Plex, OFL 1.1) and the MIT licence of the site code |

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
