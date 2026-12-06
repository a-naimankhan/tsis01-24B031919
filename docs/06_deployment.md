# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Use | HTTPS |
| --- | --- | --- |
| InfinityFree (free plan, free subdomain on `freedev.app`) | Public website: contents of `src/` in `htdocs/` | Yes, valid certificate; `.htaccess` redirects HTTP to HTTPS (T-15) |
| GitHub | Public source repository and release tag | Yes |

Nothing was bought: no paid hosting, domain or vibe-platform subscription. Hosting and GitHub passwords were
never given to the AI agent and are not in the repository.

## Public URL

https://24b031919.freedev.app

## Release tag

`v1.0`, created after `submission.json` is committed. The full 40-character SHA is printed by
`git rev-parse v1.0` and entered in the submission form; the tag itself is on GitHub.

## Launch date

- 2026-12-05, about 17:15 (UTC+5): InfinityFree account and the free subdomain created by the owner in the browser;
  no files yet.
- 2026-12-06, before 12:00 (UTC+5): first upload of `src/` to `htdocs/` through the InfinityFree File Manager by
  the owner. The owner reviewed the live site and reported the broken project grid (exchange 04).
- 2026-12-06: the owner re-uploaded changed files after each fix (grid and projects list; then the fixes found by
  the T6 tests). After the second re-upload all 9 site files on the server were byte-for-byte identical to the
  repository (T-22).
- Final upload: the files changed by the agent code review (`.htaccess`, `css/styles.css`, `js/typing.js`,
  `js/nav.js`, `js/i18n.js`) before the v1.0 tag; all 9 files identical to the repository afterwards (T-28).

Deployment is manual (File Manager or FTP); there is no build step, so `src/` is uploaded as it is, including the
hidden `.htaccess`.

## Screenshots

Taken from the live site on 2026-12-06 with headless Microsoft Edge:

- [Desktop, first screen, Russian](evidence/screenshots/live-desktop-ru.png)
- [Desktop, full page down to activities](evidence/screenshots/live-desktop-projects.png)
- [Custom 404 page](evidence/screenshots/live-404.png)

Mobile (375 px) and the English and Kazakh versions were checked by scripts in the browser (T-01, T-02, T-10,
T-23) and by hand on an iPhone (T-25); no screenshots of those were saved.

## Checks on hosted site

All on https://24b031919.freedev.app, details in [tests.csv](tests.csv) and [04_testing.md](04_testing.md):

- All three languages, `<html lang>`, title and description switch; choice remembered (T-01, T-02).
- Navigation, mobile menu, keyboard order (T-09, T-12), no horizontal scroll at 375 px (T-10, T-23).
- Assets: 13 files, all status 200, about 122 KB; no `http://` references (T-13, T-18).
- HTTP redirects to HTTPS (T-15); unknown URL shows the custom 404 with status 404 (T-14).
- Forms: the site has none by design (T-17).
- Live files identical to the repository after re-upload (T-22); fixes for T-03 and T-11 retested live (T-23, T-24).
- Manual test by another person on an iPhone in Safari (T-25).
- After the review fixes: files identical, typing once, folders 403, `nosniff` and `no-referrer` headers sent (T-28).

## Hosting limitations

- InfinityFree serves a JavaScript anti-bot check on the first visit and sets the technical cookie `__test`; without
  JavaScript the page cannot be reached on the live site, although the HTML itself is complete in Russian (T-20).
  The cookie is disclosed in the privacy section.
- Free plan: no uptime guarantee and daily usage limits set by the host; the site may be slow or unavailable at
  times.
- No server-side code is used (PHP `mail()` is not available on the free plan anyway), so there is no contact form.
- Security headers depend on what the free plan allows in `.htaccess`; a Content-Security-Policy was not added
  because it could not be tested against the host's anti-bot page (review R-06).
