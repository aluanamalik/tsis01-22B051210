/* Behaviour: language switching, rendering lists from content.js, menu, animations. */
(function () {
  "use strict";
  var LANGS = ["kk", "ru", "en"];
  var KEY = "am-lang";
  document.documentElement.classList.remove("no-js");
  var C = window.CONTENT || {};
  var S = window.SITE || { links: {}, defaultLang: "kk" };

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o && o[k] !== undefined ? o[k] : undefined; }, obj);
  }
  function isFill(s) { return typeof s === "string" && s.indexOf("FILL:") === 0; }
  function hasFill(v) {
    if (typeof v === "string") return isFill(v);
    if (v && typeof v === "object") {
      for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k) && hasFill(v[k])) return true;
    }
    return false;
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function safeStorage(fn) { try { return fn(); } catch (e) { return null; } }

  function pickLang() {
    var saved = safeStorage(function () { return localStorage.getItem(KEY); });
    if (LANGS.indexOf(saved) > -1) return saved;
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (LANGS.indexOf(nav) > -1) return nav;
    return S.defaultLang || "kk";
  }

  var colors = ["var(--lilac)", "var(--orchid)", "var(--mint)", "var(--sun)"];

  function render(t) {
    var edu = document.getElementById("education-list"); edu.innerHTML = "";
    t.education.items.forEach(function (it) {
      // Hide a card only when its title is unfilled (the school card).
      // Keep KBTU etc. and omit only the FILL: line (e.g. the major).
      if (isFill(it.title)) return;
      var row = el("article", "tl-item reveal in");
      if (!isFill(it.when)) row.appendChild(el("div", "tl-when", it.when));
      var b = el("div");
      b.appendChild(el("h3", "", it.title));
      if (it.text && !isFill(it.text)) b.appendChild(el("p", "", it.text));
      row.appendChild(b); edu.appendChild(row);
    });

    var sub = document.getElementById("subjects-list"); sub.innerHTML = "";
    t.subjects.items.forEach(function (it, i) {
      if (hasFill(it)) return;
      var c = el("article", "card reveal in"); c.style.setProperty("--c", colors[i % colors.length]);
      c.appendChild(el("span", "tag", it.tag)); c.appendChild(el("h3", "", it.title)); c.appendChild(el("p", "", it.text));
      sub.appendChild(c);
    });

    [["interests-list", t.activities.interests], ["achievements-list", t.activities.achievements], ["activities-list", t.activities.extra]]
      .forEach(function (pair) {
        var ul = document.getElementById(pair[0]); ul.innerHTML = "";
        pair[1].forEach(function (s) { if (!isFill(s)) ul.appendChild(el("li", "", s)); });
      });

    var pr = document.getElementById("projects-list"); pr.innerHTML = "";
    t.projects.items.forEach(function (it, i) {
      if (hasFill(it)) return;
      var a = el("a", "project reveal in");
      a.href = S.links[it.link]; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.style.setProperty("--c", colors[(i + 1) % colors.length]);
      a.appendChild(el("span", "tag", it.tag)); a.appendChild(el("h3", "", it.title)); a.appendChild(el("p", "", it.text));
      a.appendChild(el("span", "go", t.projects.open));
      pr.appendChild(a);
    });

    var pl = document.getElementById("plans-list"); pl.innerHTML = "";
    t.plans.items.forEach(function (it) {
      if (hasFill(it)) return;
      var li = el("li", "reveal in"); var d = el("div");
      d.appendChild(el("strong", "", it.title)); d.appendChild(el("span", "", it.text));
      li.appendChild(d); pl.appendChild(li);
    });

    var cl = document.getElementById("contact-list"); cl.innerHTML = "";
    ["github", "behance", "dprofile", "telegram"].forEach(function (k) {
      var li = el("li"); var a = el("a", "", t.contact.labels[k] + " ↗");
      a.href = S.links[k]; a.target = "_blank"; a.rel = "noopener noreferrer me";
      li.appendChild(a); cl.appendChild(li);
    });

    var mq = document.getElementById("marquee"); mq.innerHTML = "";
    t.intro.marquee.concat(t.intro.marquee).forEach(function (w) { if (!isFill(w)) mq.appendChild(el("span", "", w)); });
  }

  function setLang(lang, animate) {
    if (LANGS.indexOf(lang) < 0) lang = "kk";
    var t = C[lang]; if (!t) return;
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", t.meta.description);
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = get(t, n.getAttribute("data-i18n"));
      if (typeof v === "string") {
        if (isFill(v)) { n.textContent = ""; n.hidden = true; }
        else { n.textContent = v; n.hidden = false; }
      }
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (n) {
      var v = get(t, n.getAttribute("data-i18n-alt")); if (v) n.alt = v;
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    render(t);
    safeStorage(function () { localStorage.setItem(KEY, lang); });
    if (animate) {
      document.body.classList.remove("switching"); void document.body.offsetWidth; document.body.classList.add("switching");
    }
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });

  // mobile menu
  var menu = document.querySelector('[data-testid="menu"]');
  var nav = document.getElementById("site-nav");
  function closeMenu() { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
  menu.addEventListener("click", function () {
    var open = !nav.classList.contains("open");
    nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  // header state + active nav link
  var bar = document.querySelector(".topbar");
  window.addEventListener("scroll", function () { bar.classList.toggle("scrolled", window.scrollY > 10); }, { passive: true });

  // reveal on scroll + active section
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (n) { io.observe(n); });
    var links = {};
    nav.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var a = links[e.target.id]; if (!a) return;
        if (e.isIntersecting) { Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); }); a.classList.add("active"); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("section[id]").forEach(function (s) { so.observe(s); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });
  }

  // soft cursor glow (pointer devices only)
  var glow = document.querySelector(".cursor-glow");
  if (window.matchMedia && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("pointermove", function (e) {
      document.body.classList.add("has-pointer");
      glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
    }, { passive: true });
  }

  document.getElementById("year").textContent = String(new Date().getFullYear());
  setLang(pickLang(), false);
})();
