# Design

Design baseline date: 2026-12-05. All diagram sources are editable Mermaid or Markdown files in [diagrams/](diagrams/).

## Sitemap and wireframes

- Sitemap: [diagrams/sitemap.mmd](diagrams/sitemap.mmd). One page (`index.html`) with anchored sections in the
  visitor order agreed in T1: intro, projects, activities, education (with subjects), plans, contact, privacy.
  A separate `404.html` leads back home.
- Desktop wireframe (1200 px+): [diagrams/wireframe-desktop.md](diagrams/wireframe-desktop.md).
- Mobile wireframe (375 px): [diagrams/wireframe-mobile.md](diagrams/wireframe-mobile.md).

## UML diagrams

| Diagram | File | Shows |
| --- | --- | --- |
| Sequence | [diagrams/sequence-language-switch.mmd](diagrams/sequence-language-switch.mmd) | Page load, saved-language restore and a language switch, including the no-JavaScript and missing-key fallbacks |
| Class (components) | [diagrams/class-components.mmd](diagrams/class-components.mmd) | Files of the site, their responsibilities and dependencies |

## Architecture and page structure

The site is static: the server only returns files, and all behaviour runs in the visitor's browser.
There is no backend, database, build step or package manager. What is in `src/` is exactly what is uploaded to
InfinityFree `htdocs/`.

```
src/
  index.html        one page; Russian text inline; data-section, data-i18n and data-testid markers
  404.html          custom not-found page
  fonts/            IBM Plex Sans (400, 700) and IBM Plex Mono (400), woff2, latin + cyrillic + cyrillic-ext; OFL.txt
  css/styles.css    design tokens, layout, responsive rules, focus and motion rules
  js/lang/ru.js     dictionary: key -> Russian text (also page title and meta description)
  js/lang/en.js     dictionary: key -> English text
  js/lang/kk.js     dictionary: key -> Kazakh text
  js/i18n.js        language switching and persistence
  js/nav.js         mobile menu and active-section highlight
  js/typing.js      decorative typing effect of the status line (off under reduced motion)
  .htaccess         custom 404 page and HTTP -> HTTPS redirect (Apache on InfinityFree)
```

Responsibilities:

- **index.html** holds structure and the default (Russian) text. Every translatable element has a `data-i18n` key.
- **Dictionaries** hold all text per language. Content is separate from presentation: changing a sentence never
  touches HTML or CSS.
- **i18n.js** replaces texts, updates `<html lang>`, title and meta description, marks the active button and
  saves the choice.
- **nav.js** opens and closes the mobile menu and highlights the section currently on screen.
- **typing.js** only decorates: it types the status line once on load and after each language switch
  (under 3 s, then it stops, WCAG 2.2.2; changed after agent review R-01); the real text stays in the page for
  screen readers and translation, and nothing moves when the visitor prefers reduced motion.
- **styles.css** contains all visual rules; no inline styles.

## Navigation

- Sticky header on every screen size: name (link to top), section links, language buttons `RU / EN / KK`.
- Desktop: section links are always visible; the link of the section on screen is highlighted.
- Below 768 px: section links move into a menu opened by a button with `data-testid="menu"` and `aria-expanded`;
  the menu closes after a link is chosen. Language buttons stay outside the menu, visible at all times.
- A "skip to content" link is the first focusable element. Every section is reachable in at most two taps (NFR-02).

## Language switching

1. The HTML already contains the Russian text, so the page is readable before or without JavaScript (FR-11).
2. On load, `i18n.js` reads `localStorage.lang`. If it is `en` or `kk`, that dictionary is applied; otherwise Russian stays.
3. Clicking `data-testid="lang-ru|lang-en|lang-kk"` calls `setLanguage(lang)`, which:
   - replaces the text of every `[data-i18n]` element and translatable attributes (`alt`, `aria-label`);
   - sets `<html lang>` to `ru`, `en` or `kk`, updates `<title>` and `<meta name="description">`;
   - sets `aria-pressed="true"` on the active button;
   - saves the choice to `localStorage` (ignored safely if storage is blocked).
4. If a key is missing in a dictionary, the Russian text is used, so no element is ever left empty.
5. The scroll position does not change, so the visitor stays in the same section.

Button order is RU, EN, KK; the visible label for Kazakh is "KZ" for recognisability, while all codes use the
language code `kk`.

## Storage

| What | Where | Why |
| --- | --- | --- |
| Site files | InfinityFree `htdocs/` (copy of `src/`) | Static hosting over HTTPS |
| Source and history | GitHub repository (public) | Version control and backup of the source |
| Visitor's language choice | Browser `localStorage`, key `lang` | Remember the choice without cookies or a server |
| Visitor data | Not stored anywhere | No forms, tracking cookies or analytics (see T2) |
| Hosting anti-bot cookie `__test` | Visitor's browser, set by InfinityFree | Hosting protection on the free plan; outside the site's control, disclosed in the privacy section |

## Visual design

Direction "tech brutalism", decided with the owner in T1:

| Token | Value | Use |
| --- | --- | --- |
| Background | near-black `#0b0d0c` | Page |
| Text | off-white `#e8ece9` | Body and headings |
| Muted text | grey `#9aa39d` | Labels, metadata |
| Accent | acid green `#3dff7a` | Status tag, active link, focus ring, key numbers |
| Lines | `#2a2f2c` | Thin grid and card borders |
| Display and body type | IBM Plex Sans 700 / 400 (self-hosted) | Name and section titles very bold and very large; body text |
| Label type | IBM Plex Mono 400 (self-hosted), small, uppercase | Section numbers (`01 / PROJECTS`), dates, tags |

Rules: sharp corners, no gradients, no glass, no shadows, no skill bars. Motion only for the intro reveal, the typing status line,
active-link change and hover (the Contact button pleads "pls :3" on hover or focus); all of it is disabled under `prefers-reduced-motion`. Colour pairs are checked
for WCAG 2.1 AA contrast during testing (NFR-03).

## Design decisions and trade-offs

| ID | Decision | Alternatives considered | Gained | Lost / accepted cost |
| --- | --- | --- | --- | --- |
| D-01 | Plain HTML, CSS and JavaScript, no framework or build step | React + Vite; a static site generator | Repository equals deployed site; no dependencies to audit; fast load; every line explainable | No components, so repeated markup (project cards) is written by hand |
| D-02 | One page with anchored sections | Separate page per section | Simple navigation, language switch exists once, matches recruiter "scroll once" reading | Long page; sections have no separate URLs beyond `#anchors` |
| D-03 | Client-side dictionaries with Russian inline in HTML | Three pre-rendered copies (`/ru/`, `/en/`, `/kk/`) | One HTML file to maintain; instant switch without reload; content separate from layout | English and Kazakh need JavaScript (Russian is the fallback); search engines index Russian first |
| D-04 | No contact form; professional links only | Mail-client form; third-party form service | No visitor data collected; no third-party service or secrets; nothing to validate or abuse | No in-page message option; visitors must use Telegram or LinkedIn |
| D-05 | One self-hosted font family (IBM Plex Sans + Plex Mono, OFL 1.1) | System font stacks; Google Fonts CDN | Same look on every device; full Kazakh Cyrillic support (verified); files served from our own domain, so no third-party requests | About 130 KB of font files to load; licence must be tracked (see LICENSES.md) |
| D-06 | Language buttons outside the mobile menu | Buttons inside the menu | One tap to switch language on any device (NFR-02); fewer steps for automated checks | Header on 375 px is denser; labels must stay short (RU / EN / KZ) |

## Reused components

The only reused component is the IBM Plex font family (OFL 1.1), self-hosted in `src/fonts/` with its licence
text. Nine woff2 subset files (latin, cyrillic, cyrillic-ext) were downloaded from Fontsource on 2026-12-05;
a rendering check confirmed that all Kazakh letters (Ә Ғ Қ Ң Ө Ұ Ү Һ І, upper and lower case) come from Plex,
not from a fallback font. No third-party code, icons or images are used; all HTML, CSS and JavaScript is written
for this project. Details are in [LICENSES.md](../LICENSES.md).
