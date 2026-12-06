/*
 * typing.js — the status line types itself once (on load and after each language switch).
 *
 * Only decoration: the real text stays in .type-full (read by screen readers, translated by
 * i18n.js). This script copies it letter by letter into .type-live, which is aria-hidden.
 * With prefers-reduced-motion the effect does not start and the static text is shown.
 * One pass takes under 3 s and then stops, so there is no motion longer than 5 s (WCAG 2.2.2).
 */
(function () {
  "use strict";

  var box = document.querySelector("[data-typing]");
  if (!box) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var full = box.querySelector(".type-full");
  var live = box.querySelector(".type-live");
  if (!full || !live) return;

  var TYPE_MS = 55;     // per letter while typing
  var timer = null;

  function schedule(fn, ms) { timer = window.setTimeout(fn, ms); }

  function type(text, i) {
    live.textContent = text.slice(0, i);
    if (i < text.length) schedule(function () { type(text, i + 1); }, TYPE_MS);
    else box.classList.remove("is-typing");   // done: show the static text, caret stops
  }

  // Reads the current text, so the new language is typed after a switch.
  function start() {
    window.clearTimeout(timer);
    box.classList.add("is-typing");
    type(full.textContent, 0);
  }

  // Restart at once when i18n.js replaces the text.
  if ("MutationObserver" in window) {
    new MutationObserver(start).observe(full, { childList: true, characterData: true, subtree: true });
  }

  start();
})();
