/*
 * nav.js — mobile menu and active-section highlight (FR-10).
 */
(function () {
  "use strict";

  var button = document.querySelector('[data-testid="menu"]');
  var list = document.getElementById("nav-list");
  if (!button || !list) return;

  var links = Array.prototype.slice.call(list.querySelectorAll('a[href^="#"]'));

  function setOpen(open) {
    button.setAttribute("aria-expanded", open ? "true" : "false");
    list.classList.toggle("is-open", open);
  }

  function toggleMenu() {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  }

  button.addEventListener("click", toggleMenu);

  // Close after a section is chosen (on desktop the menu is never "open", so this is harmless).
  links.forEach(function (link) {
    link.addEventListener("click", function () { setOpen(false); });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });

  // Keyboard: leaving the menu with Tab closes it, so it does not stay open over the content.
  list.addEventListener("focusout", function (event) {
    if (!event.relatedTarget || !event.relatedTarget.closest(".site-nav")) setOpen(false);
  });

  // Tap outside the header closes the menu.
  document.addEventListener("click", function (event) {
    if (button.getAttribute("aria-expanded") === "true" && !event.target.closest(".site-header")) {
      setOpen(false);
    }
  });

  // Highlight the link of the section currently on screen.
  if (!("IntersectionObserver" in window)) return;

  var byId = {};
  links.forEach(function (link) { byId[link.getAttribute("href").slice(1)] = link; });

  function highlight(id) {
    links.forEach(function (link) { link.removeAttribute("aria-current"); });
    if (byId[id]) byId[id].setAttribute("aria-current", "true");
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) highlight(entry.target.id);
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  document.querySelectorAll("main > section[id]").forEach(function (section) {
    observer.observe(section);
  });
})();
