# Agent instructions

Instructions for any AI coding agent (Claude Code was used) working in this repository.
The human owner, Naimankhan Aibar, reviews and approves every change; the agent never pushes,
deploys or publishes without his explicit approval.

## Scope

- Personal business-card website for recruiters and team leads, in Russian (default), English and Kazakh.
  Course: TSIS #01, Software Engineering (CSCI2208), KBTU.
- The specification lives in `docs/`: requirements (`01_requirements.md`, `requirements.csv`), content and
  privacy rules (`02_content_privacy.md`), design and architecture (`03_design.md`, `diagrams/`).
  Read them before changing anything. If a request conflicts with them, stop and say so.
- `src/` is the whole website and is uploaded as-is to InfinityFree `htdocs/`. Everything else is documentation.
- Out of scope: login, accounts, blog, payments, analytics, contact forms, email, any backend or database.

## Commands

There is no build step, package manager or dependency.

| Task | Command |
| --- | --- |
| Local preview | `python -m http.server 5500 --directory src`, then open http://localhost:5500 |
| Release tag (owner only, after `submission.json` is committed) | `git tag v1.0` then `git push origin v1.0` |
| SHA for the submission form | `git rev-parse v1.0` |

Deployment is manual: the owner uploads the contents of `src/` to `htdocs/` through the InfinityFree
File Manager or FTP (see `docs/06_deployment.md`). Hosting credentials are never given to the agent.

## Conventions

- Plain HTML, CSS and JavaScript. No framework, library, CDN, tracker or third-party request.
  The only reused asset is IBM Plex (OFL 1.1) in `src/fonts/`; any new asset is added to `LICENSES.md`.
- Files: `index.html` (Russian text inline), `404.html`, `css/styles.css`, `js/i18n.js`, `js/nav.js`,
  `js/typing.js`, `js/lang/ru.js|en.js|kk.js`, `.htaccess`.
- Texts: every translatable element has `data-i18n="key"` (attributes: `data-i18n-attr="aria-label:key"`).
  A new text is added to `index.html` and to all three dictionaries with the same key. Text is inserted
  with `textContent`, never `innerHTML`.
- Language codes are `ru`, `en`, `kk`; button order RU, EN, KZ (visible label "KZ", code `kk`).
- CSS: design tokens as custom properties in `:root`; mobile-first; breakpoints 768 px and 1200 px;
  no inline styles; sharp corners, no gradients, shadows or skill bars; all motion off under
  `prefers-reduced-motion`.
- External links: HTTPS only, `target="_blank" rel="noopener noreferrer"`.
- Content: only facts confirmed by the owner (see `docs/02_content_privacy.md`). Never add a student ID to
  the page text, an email, phone, address, grades, documents, photos, family members' or teammates' names.
- Never commit passwords, API keys, tokens, test logins or hosting credentials, in any file or commit.
- Commits: small and meaningful, author email is the GitHub no-reply address; files are UTF-8 with LF.
- Documentation records only what really happened (tests, AI exchanges, checkpoints).

## Acceptance criteria

A change is done when all of these hold (automated browser checks depend on the markers):

- [ ] `<button>`s with `data-testid="lang-ru"`, `"lang-en"`, `"lang-kk"` on every main page; switching
      changes all visible text, `<title>`, meta description and `<html lang>` to `ru` / `en` / `kk`.
- [ ] Mobile menu button `data-testid="menu"` with `aria-expanded`; menu closes after a link is chosen.
- [ ] Sections `data-section="intro|projects|activities|education|subjects|plans|contact|privacy"`, each once.
- [ ] `<meta charset="utf-8">`, viewport meta, meaningful `<title>`; every `<img>` has `alt`.
- [ ] No horizontal scrolling at 375 px in any language; language buttons visible without opening the menu.
- [ ] No `http://` URLs, broken links or missing files; site served over HTTPS.
- [ ] The three dictionaries have the same keys; page is complete in Russian without JavaScript.
- [ ] Keyboard: skip link first, visible focus, everything reachable with Tab.
- [ ] No secrets or private data in the diff; `docs/tests.csv` updated when behaviour changes.
- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
