# AI workflow and agentic review

## Tool, model and how the work was split

- **Tool:** Claude Code in the Claude desktop app (Code tab), running locally on the owner's Windows laptop in the
  repository folder. There is no hosted vibe-platform project.
- **Model:** claude-opus-5-5 (Claude Opus 5.5) for all exchanges and for the review agent.
- **Roles:** the owner is the architect and reviewer: he gives facts, decides, reviews every result and approves
  every push. The agent writes the documents and code, runs the checks and never pushes, deploys or publishes
  without his approval (written in [AGENTS.md](../AGENTS.md)). Deployment to InfinityFree is done by the owner
  by hand; hosting credentials were never given to the agent.
- **Exchanges:** seven real exchanges are recorded in [ai/](../ai/), one per stage: planning (01),
  implementation (02, 03), debugging (04), refactoring (05), testing (06) and this review (07).

## Context given to the agent (context engineering)

- **Course rules first.** The two course PDFs (lesson brief and submission guide) were read at the start, and a
  condensed spec was kept next to the repository so every later turn had the exact formats, markers and hard
  rules. These rules were then moved into [AGENTS.md](../AGENTS.md), which Claude Code reads in every session.
- **Specification before code.** T1–T3 (`docs/01`–`03`, `requirements.csv`, `diagrams/`) were written and reviewed
  before the site was generated. The initial prompt ([evidence/initial-prompt.md](evidence/initial-prompt.md))
  points the agent to those files instead of repeating them, so requirements, content and design were in its
  context when it wrote the code.
- **Only confirmed facts.** [02_content_privacy.md](02_content_privacy.md) lists every fact the owner confirmed and
  what must never appear. When the agent invented two phrases in the first output, they were removed against
  this list (exchange 02).
- **Persistent memory.** Claude Code's project memory kept the owner's working rules (answer in Russian, ask only
  real decisions, ask before every push) and the collected facts between sessions.
- **Verification in a real browser.** The agent checked its own work in the built-in Chromium browser of the
  desktop app with JavaScript run in the page (markers, languages, 375 px, keyboard, live site). Results are in
  [tests.csv](tests.csv).

## Agentic code review

On 2026-12-06, before the v1.0 tag, a separate Claude Code agent (same model, read-only, no files changed) reviewed
`src/` against AGENTS.md for correctness, accessibility, security and privacy, consistency and maintainability.
Exact prompt and complete report: [ai/exchange-07.md](../ai/exchange-07.md).

The reviewer also confirmed, with numbers, what was already right: 113 keys in each dictionary with identical sets;
no `innerHTML`, `http://` or inline styles; all 12 external links have `rel="noopener noreferrer"`; colour
contrast 16.35:1 (text), 7.52:1 (muted), 14.65:1 (accent) on the background.

Every finding was checked by reading the code before a decision; behaviour changes were then checked in the
browser (T-26, T-27) and, after the owner uploaded them, on the live site (T-28).

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | The status line types, erases and retypes forever and the caret blinks forever, with no pause: fails WCAG 2.2.2 (Level A). Type once and stop. | Accepted | Verified in `typing.js`: an endless loop. The looping effect was the owner's own idea, so he decided: type once on load and after each language switch (under 3 s), then stop. | `src/js/typing.js`, `docs/03_design.md`, class diagram; T-26 |
| R-02 | On mobile the Tab order (brand, menu, languages) differs from the visual order (brand, languages, menu); an open menu stays open when Tab leaves it. | Accepted | Verified: the CSS `order` values put the language switch before the menu button on screen. Fixed the visual order to match the DOM and close the menu on `focusout`. | `src/css/styles.css`, `src/js/nav.js`; T-27 |
| R-03 | Restoring the scroll position after a language switch fights scroll anchoring and animates because of `scroll-behavior: smooth`. | Accepted | Verified: `scrollTo(x, y)` with `html { scroll-behavior: smooth }`. Kept the restore (needed in browsers without anchoring) but with `behavior: "instant"`. | `src/js/i18n.js`; T-27 (language switch rechecked) |
| R-04 | In Windows High Contrast (forced colours) the transparent full text is recoloured, so two copies of the status overlap while typing. | Accepted | The hiding relies on `color: transparent`, which forced-colours mode overrides. Added a `forced-colors` media query that shows only the full text. Not tested in High Contrast mode. | `src/css/styles.css` |
| R-05 | The Contact button swaps its visible text on keyboard focus while its accessible name stays "Связаться" (Label in Name); limit the swap to mouse hover. | Rejected | Showing the effect on keyboard focus too was a deliberate choice in exchange 03, accepted by the owner, so keyboard users see the same thing as mouse users. The persistent, default label equals the accessible name; the swapped text is a short, `aria-hidden` joke, and the reviewer itself called this borderline. | `src/index.html`, `src/css/styles.css` unchanged; decision in exchange 03 |
| R-06 | `.htaccess` sends no security headers and does not turn off directory listing: add `Options -Indexes`, HSTS, `X-Content-Type-Options`, `Referrer-Policy` and a CSP. | Corrected | Added `Options -Indexes`, `nosniff` and `Referrer-Policy: no-referrer`. Did not add the CSP: InfinityFree first serves its own anti-bot page with a script (`aes.js`), and a CSP we cannot test against it could lock visitors out. Did not add HSTS: the free `freedev.app` subdomain belongs to the host. | `src/.htaccess`; T-28 (403 on folders, both headers sent) |
| R-07 | Without JavaScript the language buttons are visible but do nothing. | Accepted | Verified: only the menu button was hidden under `html:not(.js)`. The switch is now hidden too; the page stays complete in Russian. | `src/css/styles.css` |
| R-08 | Dead and duplicated CSS: unused `counter-reset: step`, `box-shadow: none` where no shadow exists, `.cards` declared twice. | Accepted | Verified all three. Removed the dead rules and merged `.cards`. `main { display: block }` kept as harmless. | `src/css/styles.css`; project numbers 01–07 rechecked |

Summary: 6 accepted, 1 corrected, 1 rejected. The reviewer would not block the release on security or
correctness; R-01 and R-02 were fixed before the tag as it advised.

## What the review did not cover

- No automated accessibility scanner or screen reader was used; findings come from reading the code and from
  browser checks.
- R-04 (High Contrast mode) is fixed in CSS but was not tested in that mode.
