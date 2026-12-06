# First usable output (T4)

Snapshot of `src/` produced from [../initial-prompt.md](../initial-prompt.md) on 2026-12-06, before any later
changes. Fonts are not copied here; they are unchanged in `src/fonts/`.

Fixes made during generation, before this snapshot, after checking in the browser:

- Two content lines were removed because they were not facts the owner gave ("first paid project",
  a paraphrase of the OptoMarket role).
- `aria-label` on the language buttons was removed so the accessible name matches the visible label (RU / EN / KZ).
- The name in the intro wrapped mid-word at 375 px; the font size was reduced (15vw to 12vw) and a gap added
  between the two lines so the Kazakh letter Й does not touch the line above.

Checks run in the local preview (Chromium, `python -m http.server`):

- 4 `data-testid` markers and 8 `data-section` markers present once each; no `http://` URLs;
  every `target="_blank"` link has `rel="noopener noreferrer"`.
- EN switch: `<html lang="en">`, English title, `aria-pressed`, `localStorage.lang = en`, no Cyrillic left.
- KK chosen, page reloaded: opens in Kazakh.
- 375 px in Kazakh: `scrollWidth` 375 (no horizontal scroll), RU / EN / KZ buttons visible,
  menu opens, tapping a section scrolls to it and closes the menu.
- 768 px: header stays one row in all three languages.
