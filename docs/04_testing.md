# Testing, security and quality

Test log: [tests.csv](tests.csv) (28 tests on 2026-12-06; every acceptance criterion AC-01…AC-11 is covered
at least once). Traceability: requirement (FR/NFR) → user story → acceptance criterion → test → result,
using the `parent` column of [requirements.csv](requirements.csv) and the `ac_id` column of tests.csv.

| AC | Tests | Result |
| --- | --- | --- |
| AC-01 language switch to EN | T-01 | PASS |
| AC-02 language remembered | T-02 | PASS |
| AC-03 first screen | T-03 (FAIL), T-04 local retest, T-23 live retest | PASS after fix |
| AC-04 project cards | T-05 | PASS |
| AC-05 education, no grades | T-06 | PASS |
| AC-06 Telegram / LinkedIn links | T-07 | PASS |
| AC-07 contact labels, no email or phone | T-08 | PASS |
| AC-08 mobile menu | T-09 | PASS |
| AC-09 privacy statement | T-11 (FAIL), T-21 local retest, T-24 live retest | PASS after fix |
| AC-10 keyboard order | T-12, T-27 (after review fixes), T-28 live | PASS |
| AC-11 language buttons on 375 px | T-10 | PASS |

## Automated checks

Tool: the built-in Chromium browser of the Claude Code desktop app, driven by JavaScript run in the page
(the same kind of checks the course's automated browser tests perform). Run on 2026-12-06 against the
deployed site https://24b031919.freedev.app and, for retests of fixes, against the local preview
(`python -m http.server 5500 --directory src`).

What the scripts checked and returned on the live site:

- Markers: `data-testid` lang-ru, lang-en, lang-kk, menu — one each; `data-section` intro, education,
  subjects, activities, projects, plans, contact, privacy — one each.
- `document.characterSet` UTF-8, viewport meta present, title meaningful; 0 images, so 0 images without `alt`.
- 0 `http://` references; all 12 external links have `target="_blank"` and `rel="noopener noreferrer"`.
- Language: after clicking EN, `<html lang>` = `en`, English title and meta description, `aria-pressed="true"`;
  after clicking KZ `lang` = `kk` and `localStorage.lang` = `kk`; after reload the page opened in Kazakh.
- Dictionaries: 113 keys in each of RU / EN / KK; 0 `data-i18n` keys missing from any dictionary.
- 375 × 812: `scrollWidth` 375 in all three languages; the three language buttons are at least 44 × 44 px and
  inside the viewport; the menu opens, a tap on Contact scrolls there and closes the menu.
- Keyboard (Tab pressed 14 times, `focusin` logged): skip link → brand → 5 nav links → RU → EN …;
  every focused element had a solid outline.
- Resources (`performance.getEntriesByType`): 13 files, all status 200, about 122 KB transferred in total.
- `http://24b031919.freedev.app/` redirected to HTTPS; `/no-such-page` showed the custom 404 page with status 404.
- After the re-upload of the fixes (T-22): all 9 site files fetched from the live site have the same size and
  SHA-256 as `src/`; Contact button visible on the first screen at 1280 × 800, 1366 × 768 and 375 × 812 (T-23);
  privacy text names `__test` in all three languages (T-24).
- Secrets: `git log -p --all` filtered for password, API key, secret, token, private-key and GitHub/OpenAI
  token patterns returned nothing; `git ls-files` shows no `.env` or credential files.

## Manual user testing

On 2026-12-06 one other person (not named here) opened the live site on their own iPhone in Safari (the default browser, from a shared
link), together with the
owner (T-25). The page looked the same as on the owner's device, all text was read without problems and the
animations (typing status line, Contact button) worked. Neither of them found a defect. The Safari version was not
recorded and no screenshot was taken.

Browsers covered: Chromium (Claude Code built-in browser) for all automated tests, the owner's desktop Chrome
while reviewing the deployed site, and Safari on an iPhone in the manual test. Firefox and Edge were not tested.

## Defects and corrections

| Defect | Found by | Fix | Retest |
| --- | --- | --- | --- |
| Project grid on desktop left a grey block in the half-empty last row | Owner, reviewing the live site | Cards draw their own borders (`7ca119e`), later one project per row (`7631862`) | Checked at 1440 px |
| Contact button below the fold at 1280 × 800 (T-03) | Automated check | Smaller intro padding and name size | T-04 PASS locally at four screen sizes, T-23 PASS on the live site |
| Privacy text said "no cookies", but the hosting sets `__test` (T-11) | Automated check of `document.cookie` | Text in three languages, FR-09, AC-09 and T2 now name the hosting cookie | T-21 PASS locally, T-24 PASS on the live site |
| Without JavaScript the live site shows only the hosting's anti-bot page (T-20) | Raw request of `index.html` | Cannot be fixed on the free plan | Recorded as a known limitation |
| Endless typing loop (WCAG 2.2.2), mobile focus order, no-JS language buttons and three smaller issues | Agent code review R-01…R-08 ([05_ai_review.md](05_ai_review.md)) | Six accepted, one corrected, one rejected | T-26, T-27 PASS locally; T-28 PASS live |
| Name wrapped mid-word at 375 px; language buttons' accessible names differed from their labels | Checks during implementation (T4) | See [evidence/first-output/README.md](evidence/first-output/README.md) | Rechecked before the first commit |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** InfinityFree serves the free subdomain with a valid certificate; `.htaccess` redirects HTTP to
  HTTPS (T-15); every asset and link uses HTTPS.
- **Input validation:** the site has no forms or inputs (T-17, decision D-04), so there is no user input to
  validate or store. Text from dictionaries is inserted with `textContent`, never `innerHTML`.
- **Secrets:** none exist in the project; history scan clean (T-16). Hosting and GitHub passwords are never
  given to the AI tool or written in the repository.
- **Authentication:** none (no login, `has_auth: false`).
- **Failure handling:** unknown URLs show a custom 404 (T-14); a missing translation key falls back to
  Russian; blocked `localStorage` is caught and the site still works without remembering the language;
  the raw HTML is complete in Russian without JavaScript (local check; on the live site see T-20).
- **Backup:** the full source and history are on GitHub; `src/` can be re-uploaded to any static host.
