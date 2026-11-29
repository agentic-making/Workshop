// Agentic Making workshop site: small progressive enhancements only.
// The page is fully readable with JavaScript turned off.

(function () {
  // Mobile menu
  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Portraits: each .person[data-photo] shows initials until its photo loads.
  // Drop a square image at the data-photo path and it appears automatically.
  document.querySelectorAll(".person[data-photo]").forEach(function (card) {
    var slot = card.querySelector(".person__photo");
    var src = card.getAttribute("data-photo");
    if (!slot || !src) return;
    var img = new Image();
    img.onload = function () {
      slot.style.backgroundImage = 'url("' + src + '")';
      slot.classList.add("has-photo");
    };
    img.src = src;
  });

  if (!("IntersectionObserver" in window)) return;

  // Fade sections in as they scroll into view
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    var items = document.querySelectorAll(".section h2, .section__intro, .about, .figure, .theme, .session, .person, .cfp");
    var observed = false;
    var io = new IntersectionObserver(function (entries) {
      observed = true;
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
    // Safety net: an observer always reports once after observe(). If it has not
    // by now, this environment is not delivering callbacks, so show everything
    // rather than leave content invisible.
    setTimeout(function () {
      if (observed) return;
      io.disconnect();
      items.forEach(function (el) { el.classList.add("is-in"); });
    }, 1500);
  }

  // Highlight the current section in the nav
  var navLinks = {};
  document.querySelectorAll('.nav__links a[href^="#"]').forEach(function (a) { navLinks[a.getAttribute("href").slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      Object.keys(navLinks).forEach(function (id) { navLinks[id].classList.toggle("is-active", id === en.target.id); });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
})();
