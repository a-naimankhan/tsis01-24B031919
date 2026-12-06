/*
 * i18n.js — language switching and persistence (FR-01, FR-02, FR-11).
 *
 * Russian text is written in index.html, so the page is complete without JavaScript.
 * Dictionaries (js/lang/*.js) register themselves on window.I18N_DICT.
 * Text is set with textContent only, never innerHTML.
 */
(function () {
  "use strict";

  var SUPPORTED = ["ru", "en", "kk"];
  var FALLBACK = "ru";
  var STORAGE_KEY = "lang";
  var dicts = window.I18N_DICT || {};

  // Look up a key in the chosen dictionary; a missing key falls back to Russian.
  function t(dict, key) {
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    var ru = dicts[FALLBACK];
    if (ru && Object.prototype.hasOwnProperty.call(ru, key)) return ru[key];
    return null;
  }

  function applyTexts(dict) {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(dict, el.getAttribute("data-i18n"));
      if (value !== null) el.textContent = value;
    });

    // data-i18n-attr="aria-label:key; title:other.key"
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length !== 2) return;
        var value = t(dict, parts[1].trim());
        if (value !== null) el.setAttribute(parts[0].trim(), value);
      });
    });
  }

  function applyMeta(dict, lang) {
    document.documentElement.lang = lang;
    var title = t(dict, "meta.title");
    if (title !== null) document.title = title;
    var description = t(dict, "meta.description");
    var meta = document.querySelector('meta[name="description"]');
    if (meta && description !== null) meta.setAttribute("content", description);

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  // Storage can be blocked (private mode, strict settings); the site then just does not remember.
  function saveChoice(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  function readChoice() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function setLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = FALLBACK;
    // Changing text can shift layout; keep the visitor at the same place.
    var x = window.scrollX;
    var y = window.scrollY;
    var dict = dicts[lang] || dicts[FALLBACK];
    applyTexts(dict);
    applyMeta(dict, lang);
    saveChoice(lang);
    window.scrollTo({ left: x, top: y, behavior: "instant" });
  }

  function init() {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"));
      });
    });

    var saved = readChoice();
    if (saved && saved !== FALLBACK && SUPPORTED.indexOf(saved) !== -1) {
      var dict = dicts[saved];
      applyTexts(dict);
      applyMeta(dict, saved);
    }
  }

  window.I18N = { init: init, setLanguage: setLanguage };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
