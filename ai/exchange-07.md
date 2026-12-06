---
id: 7
date: 2026-12-06
tool: Claude Code (desktop app, Code tab), separate review agent started by the main agent
model: claude-opus-5-5 (Claude Opus 5.5)
stage: review
---
## Prompt summary

Agentic code review of `src/` before the v1.0 tag. The owner told the main agent to start the remaining T7 work
("все начинай тогда"); the main agent started a separate, read-only Claude Code agent with the prompt below. Context
engineering: the reviewer was pointed to AGENTS.md first (conventions and acceptance criteria), given the exact
file list, five review areas, a required output format and an instruction to report only what it verified.

## Exact prompt

> You are reviewing the code of a small static personal website before its v1.0 release. Repository root: C:\Users\tempadmin\Desktop\aibar\swe\TSIS\tsis01-StudentID. Read AGENTS.md first: it lists the conventions and acceptance criteria. The website is everything in src/ (index.html, 404.html, .htaccess, css/styles.css, js/i18n.js, js/nav.js, js/typing.js, js/lang/ru.js, en.js, kk.js). Do not modify any file; this is a read-only review.
>
> Review for:
> 1. Correctness bugs in the JavaScript (i18n switching, localStorage handling, mobile menu, IntersectionObserver, typing effect, MutationObserver loops).
> 2. Accessibility (WCAG 2.1 AA): focus order, aria attributes, contrast of the colour tokens in :root, reduced motion, screen-reader behaviour of the typing effect and of the hover-text button.
> 3. Security and privacy: anything that is not HTTPS, unsafe DOM insertion (innerHTML), missing rel attributes on external links, .htaccess problems, private data on the page.
> 4. Consistency: the three dictionaries have the same keys as the data-i18n attributes in index.html; CSS follows the rules in AGENTS.md (custom properties in :root, mobile-first, breakpoints 768/1200 px, no inline styles).
> 5. Maintainability: dead code, unused CSS selectors, duplication.
>
> Report between 6 and 10 findings, most important first. For each give: an ID (R-01, R-02, ...), file and line, what is wrong, a concrete suggested fix (code if short), and how confident you are. Only report things you actually verified by reading the files; if you computed something (e.g. a contrast ratio), show the numbers. Do not pad the list with style preferences. End with one sentence on whether you would block the release.

## Complete response

The review agent's final report, verbatim (it used 9 tool calls to read the files; it changed nothing).

Code review of src/ before v1.0. I changed no files. All paths are under C:\Users\tempadmin\Desktop\aibar\swe\TSIS\tsis01-StudentID\src\.

**What passed (checked, nothing to report)**
- **Dictionaries:** ru/en/kk each have 113 keys, with identical key sets and no duplicates. index.html uses 111 distinct keys. The 2 extra keys, `meta.title` and `meta.description`, are used by i18n.js.
- **Insertion and URLs:** no `innerHTML`, no `http://` and no `style=` anywhere.
- **External links:** all 12 `target="_blank"` links have `rel="noopener noreferrer"`.
- **Markers:** all present.
- **Fonts:** every font file referenced is there, and the Cyrillic and Cyrillic-ext ranges cover the Kazakh letters.
- **Typing script:** the MutationObserver cannot loop, because typing.js writes only to `.type-live` and observes `.type-full`.
- **localStorage:** read and write are wrapped in try/catch, and invalid stored values are ignored.
- **Student ID:** it appears only in the footer repo URL, which docs/02_content_privacy.md:55 allows.
- **Contrast (WCAG relative luminance):**

| Colours | Ratio | Result |
| --- | --- | --- |
| text #e8ece9 on bg #0b0d0c (L 0.8303 / 0.0039) | 16.35:1 | pass |
| muted #9aa39d on bg (L 0.3550) | 7.52:1 | pass |
| muted on bg-raised #111412 (L 0.0066) | 7.15:1 | pass |
| accent #3dff7a on bg (L 0.7392), and bg on accent | 14.65:1 | pass |
| accent on bg-raised | 13.94:1 | pass |
| --line #2a2f2c on bg (L 0.0271) | 1.43:1 | see below |

--line is only used for decorative borders and link underlines. The menu button is identified by its 16:1 icon, so 1.4.11 still passes. Fine for now, but don't use --line as the only boundary of a control.

**Findings, most important first**

**R-01: The typing effect loops forever with no way to pause it (WCAG 2.2.2, Level A)**
- Where: js/typing.js:27-37 (type → erase → `schedule(start, GAP_MS)`), and css/styles.css:441 (`blink 1s steps(1) infinite`).
- What is wrong: the status line types, erases and retypes indefinitely, and the cursor blinks indefinitely. Nothing lets the user stop it. `prefers-reduced-motion` is only a user preference, not the pause control 2.2.2 requires. Also, the preference is checked once at load (typing.js:13), so turning it on later does not stop the loop.
- Fix: type the text once, then stop. One pass takes 46/44/54 characters × 55 ms = 2.53 / 2.42 / 2.97 s (ru/en/kk), which is under the 5-second exception. The MutationObserver already restarts it once after a language switch. In `type()`, replace the else branch with `else box.classList.remove("is-typing");`, and add `box.classList.add("is-typing")` at the start of `start()`. Also delete `erase()` and `ERASE_MS`/`HOLD_MS`/`GAP_MS`. This contradicts docs/03_design.md:49 ("retypes the status line in a loop"), so the owner must approve the design change.
- Confidence: high.

**R-02: On mobile, Tab order does not match the visual order (WCAG 2.4.3)**
- Where: index.html:26-44, css/styles.css:195 (`.lang-switch { order: 2 }`) and 215 (`.site-nav { order: 3 }`).
- What is wrong: below 768 px the screen shows brand → RU/EN/KZ → menu button, but Tab goes brand → menu button → (menu links, if open) → RU/EN/KZ. With the menu open, Tab moves from the last link at the bottom of the dropdown back up to the language buttons, and the menu stays open over the content. Tablet and desktop orders match.
- Fix (choose one):
  - Option 1: move the `.lang-switch` div before `<nav>` in the DOM. Then drop the mobile `order` rules and keep `order` only inside the 768 px media query, which still leaves a small mismatch on tablet.
  - Option 2: render the menu button before the language switch on mobile.
  - With either option, close the menu when focus leaves it: `list.addEventListener("focusout", e => { if (!e.relatedTarget || !e.relatedTarget.closest(".site-nav")) setOpen(false); });`
- Confidence: high on the mismatch, medium on how strictly an auditor would grade it.

**R-03: Restoring the scroll position after a language switch fights the browser and animates**
- Where: js/i18n.js:66-72 (`window.scrollX`/`scrollY` … `window.scrollTo(x, y)`).
- What is wrong: this restores the absolute pixel offset, not "the same place". If translated text above the viewport changes height, browsers with scroll anchoring (overflow-anchor: auto) have already kept the visible content in place, and `scrollTo` undoes that. Browsers without anchoring keep the same offset anyway, so there the call does nothing. Because `scrollTo` uses the default behaviour and html has `scroll-behavior: smooth` (styles.css:111), the correction also animates as a visible slide.
- Fix: delete the three lines and rely on scroll anchoring. If you keep them, use `window.scrollTo({ left: x, top: y, behavior: "instant" })`.
- Confidence: medium. This is reasoned from the CSSOM View and scroll-anchoring specs; I did not observe it in a browser.

**R-04: In Windows High Contrast / forced-colors mode the status line shows garbled overlapping text**
- Where: css/styles.css:428-432.
- What is wrong: `.type.is-typing .type-full { color: transparent }` hides the full text so the typed copy can be drawn over it in the same grid cell. Forced-colors mode replaces `color` with a system colour, so both texts become visible on top of each other while typing.
- Fix: `@media (forced-colors: active) { .type-live { display: none !important; } .type.is-typing .type-full { color: CanvasText; } }`, or in typing.js bail out when `matchMedia("(forced-colors: active)").matches`.
- Confidence: medium. Transparent text showing up in high-contrast mode is a known issue, but I did not test it.

**R-05: The Contact button's label changes on keyboard focus but its spoken name does not (WCAG 2.5.3 Label in Name)**
- Where: index.html:63, css/styles.css:410-415.
- What is wrong: on `:focus-visible` (and hover) the visible label becomes "ну нажми, pls :3" / "pls click me :3", which is `aria-hidden`. Screen readers and speech input still use "Связаться" / "Contact", which is not visible at that moment. The default label is the persistent one, so this is borderline. Still, keyboard users get a label swap and a rotation animation on every focus.
- Fix: limit the swap to pointer hover. Remove the three `.btn-beg:focus-visible …` selectors (lines 411, 413, 415), or wrap the effect in `@media (hover: hover)`.
- Confidence: medium (whether this fails 2.5.3 is a judgment call; the behaviour itself is verified).

**R-06: .htaccess sends no security headers and does not block directory listing**
- Where: src/.htaccess (8 lines, only ErrorDocument and the HTTPS redirect).
- What is wrong: no HSTS, no `X-Content-Type-Options`, no `Referrer-Policy`, no CSP, and no `Options -Indexes`. Without the last one, /js/, /css/ and /fonts/ may list their contents if the host enables indexes.
- Suggested addition:
  ```
  Options -Indexes
  <IfModule mod_headers.c>
    Header always set Strict-Transport-Security "max-age=31536000"
    Header always set X-Content-Type-Options "nosniff"
    Header always set Referrer-Policy "no-referrer"
    Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'sha256-WZRJfWvsnNCPcxzZwvyhovnZGqhZaC+8gPGPRbx6wTk='; style-src 'self'; font-src 'self'; img-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
  </IfModule>
  ```
  The hash is computed over the exact inline script at index.html:11, `document.documentElement.classList.add("js");`.
- Before release: test the CSP on the live site, because InfinityFree's `__test` cookie challenge page may conflict with it. I did not verify which modules the free plan allows.
- Confidence: high that the headers are missing; medium that the free plan honours them.

**R-07: Without JavaScript the language buttons are shown but do nothing**
- Where: index.html:40-44. css/styles.css hides only the menu button under `html:not(.js)` (line 259).
- What is wrong: with JS off, RU/EN/KZ are visible, focusable and announced as toggle buttons, but clicking them does nothing.
- Fix: `html:not(.js) .lang-switch { display: none; }`. The automated checks run with JS, so the acceptance criterion is unaffected.
- Confidence: high.

**R-08: Dead and duplicated CSS**
- css/styles.css:630: `.steps { counter-reset: step; }`. No rule uses a `step` counter, so delete it.
- css/styles.css:411: `box-shadow: none` on `.btn-beg:hover/:focus-visible`. No box-shadow is set anywhere in the file, so delete it.
- css/styles.css:462 and 481: `.cards` is declared twice. Move `counter-reset: project` into the first block.
- css/styles.css:283: `main { display: block; }` is only needed for very old browsers (IE). Optional removal.
- Confidence: high.

**Release decision:** I would not block v1.0 on security or correctness. R-01 (an infinite animation with no pause, a Level A failure) and R-02 (mobile focus order) are small, low-risk fixes I'd make before tagging. The rest can follow in a patch release.

## Output used

Six findings accepted (R-01, R-02, R-03, R-04, R-07, R-08), one corrected (R-06), one rejected (R-05). Decisions
and reasons are in [docs/05_ai_review.md](../docs/05_ai_review.md).

## Problems found

- R-01 changed a design the owner had asked for (a looping effect), so the main agent did not apply it alone: the
  owner chose "type once" from three options (once, three cycles, keep the loop).
- R-03 was reasoned from specifications, not observed; the suggested deletion would lose the restore in browsers
  without scroll anchoring, so only the `behavior: "instant"` part was used.
- R-06 proposed a CSP and HSTS that could not be tested against InfinityFree's own anti-bot page; applying them
  untested could lock visitors out, so only the safe part was applied.
- R-05 contradicted a deliberate choice from exchange 03 and was judged borderline by the reviewer itself.

## Changes made

- `src/js/typing.js` (type once), `src/js/nav.js` (close menu on focusout), `src/js/i18n.js` (instant scroll
  restore), `src/css/styles.css` (mobile header order, forced colours, no-JS language switch hidden, dead rules
  removed), `src/.htaccess` (no directory listing, two headers); `docs/03_design.md` and the class diagram updated.

## Verification sources

- The main agent re-read every cited line before deciding.
- Browser checks on the local preview: T-26 (typing stops after one pass) and T-27 (mobile visual order equals Tab
  order, menu closes on focusout, first screen unchanged) in [docs/tests.csv](../docs/tests.csv).
