/*
 * typing.js — the status line types itself, erases and types again.
 *
 * Only decoration: the real text stays in .type-full (read by screen readers, translated by
 * i18n.js). This script copies it letter by letter into .type-live, which is aria-hidden.
 * With prefers-reduced-motion the effect does not start and the static text is shown.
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
  var ERASE_MS = 25;    // per letter while erasing
  var HOLD_MS = 2400;   // pause with the whole text shown
  var GAP_MS = 500;     // pause on an empty line
  var timer = null;

  function schedule(fn, ms) { timer = window.setTimeout(fn, ms); }

  function type(text, i) {
    live.textContent = text.slice(0, i);
    if (i < text.length) schedule(function () { type(text, i + 1); }, TYPE_MS);
    else schedule(function () { erase(text, i); }, HOLD_MS);
  }

  function erase(text, i) {
    live.textContent = text.slice(0, i);
    if (i > 0) schedule(function () { erase(text, i - 1); }, ERASE_MS);
    else schedule(start, GAP_MS);
  }

  // Each cycle reads the current text, so a language switch is picked up automatically.
  function start() {
    window.clearTimeout(timer);
    type(full.textContent, 0);
  }

  // Restart at once when i18n.js replaces the text.
  if ("MutationObserver" in window) {
    new MutationObserver(start).observe(full, { childList: true, characterData: true, subtree: true });
  }

  box.classList.add("is-typing");
  start();
})();
