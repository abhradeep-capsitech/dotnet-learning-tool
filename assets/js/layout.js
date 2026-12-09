/* ===========================================================
   .NET Learning Hub — shared layout / chrome
   Builds header, sidebar, search, theme toggle, prev/next.
   A page declares its slug via <body data-slug="..."> (lessons)
   or leaves it empty (landing page).
   =========================================================== */
(function () {
  "use strict";

  var TOC = window.TOC || [];
  var body = document.body;
  var slug = body.getAttribute("data-slug") || "";
  // Path depth: lessons live in /lessons/, so they need "../"
  var isLesson = body.getAttribute("data-root") !== "true";
  var base = isLesson ? "../" : "";
  var lessonBase = isLesson ? "" : "lessons/";

  // Flatten lessons for prev/next + search
  var flat = [];
  TOC.forEach(function (sec) {
    sec.lessons.forEach(function (l) {
      flat.push({ slug: l.slug, title: l.title, section: sec.section, done: l.done });
    });
  });

  function lessonHref(s) { return base + "lessons/" + s + ".html"; }

  /* ---------- Theme ---------- */
  function initTheme() {
    var saved = localStorage.getItem("dnh-theme");
    var theme = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    return theme;
  }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute("data-theme");
    var next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("dnh-theme", next);
    var btn = document.getElementById("theme-btn");
    if (btn) btn.textContent = next === "dark" ? "☀" : "☾";
  }

  /* ---------- Header ---------- */
  function buildHeader() {
    var theme = document.documentElement.getAttribute("data-theme");
    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Menu">☰</button>' +
      '<a class="brand" href="' + base + 'index.html">' +
        '<span class="logo">.N</span><span class="full">.NET Learning Hub</span>' +
      '</a>' +
      '<div class="header-search">' +
        '<span class="search-icon">⌕</span>' +
        '<input type="text" id="search-input" placeholder="Search lessons…  (press /)" autocomplete="off">' +
        '<div class="search-results" id="search-results"></div>' +
      '</div>' +
      '<div class="header-actions">' +
        '<button class="icon-btn" id="theme-btn" aria-label="Toggle theme">' + (theme === "dark" ? "☀" : "☾") + '</button>' +
      '</div>';
    body.insertBefore(header, body.firstChild);
    document.getElementById("theme-btn").addEventListener("click", toggleTheme);
    document.getElementById("menu-toggle").addEventListener("click", function () {
      document.querySelector(".sidebar").classList.toggle("open");
    });
    initSearch();
  }

  /* ---------- Sidebar ---------- */
  function buildSidebar() {
    var layout = document.createElement("div");
    layout.className = "layout";

    var sidebar = document.createElement("nav");
    sidebar.className = "sidebar";

    var html = "";
    TOC.forEach(function (sec, i) {
      var hasCurrent = sec.lessons.some(function (l) { return l.slug === slug; });
      var collapsed = (slug && !hasCurrent) ? " collapsed" : "";
      html += '<div class="nav-section' + collapsed + '">';
      html += '<button class="sec-head"><span class="sec-num">' + (i + 1) + '</span>' + esc(sec.section) + '<span class="chev">▾</span></button>';
      html += '<ul>';
      sec.lessons.forEach(function (l) {
        var cls = l.slug === slug ? " current" : (l.done ? "" : " todo");
        var href = l.done || l.slug === slug ? lessonHref(l.slug) : "#";
        html += '<li><a class="' + cls.trim() + '" href="' + href + '"' +
          (l.done ? "" : ' title="Coming soon"') + '>' + esc(l.title) + '</a></li>';
      });
      html += '</ul></div>';
    });
    sidebar.innerHTML = html;

    // Move existing <main> into layout
    var main = document.querySelector("main.main");
    layout.appendChild(sidebar);
    layout.appendChild(main);

    var backdrop = document.createElement("div");
    backdrop.className = "sidebar-backdrop";
    backdrop.addEventListener("click", function () { sidebar.classList.remove("open"); });
    layout.appendChild(backdrop);

    body.appendChild(layout);

    // Section collapse toggles
    sidebar.querySelectorAll(".sec-head").forEach(function (btn) {
      btn.addEventListener("click", function () {
        btn.parentElement.classList.toggle("collapsed");
      });
    });

    // Scroll current item into view
    var cur = sidebar.querySelector("a.current");
    if (cur) cur.scrollIntoView({ block: "center" });
  }

  /* ---------- Prev / Next ---------- */
  function buildPager() {
    if (!slug) return;
    var idx = flat.findIndex(function (l) { return l.slug === slug; });
    if (idx === -1) return;
    var prev = flat[idx - 1], next = flat[idx + 1];
    var content = document.querySelector(".content");
    if (!content) return;
    var pager = document.createElement("nav");
    pager.className = "pager";
    pager.innerHTML =
      pagerLink(prev, "prev", "← Previous") +
      pagerLink(next, "next", "Next →");
    content.appendChild(pager);
  }
  function pagerLink(l, dir, label) {
    if (!l) return '<a class="' + dir + ' disabled"></a>';
    var href = l.done ? lessonHref(l.slug) : "#";
    return '<a class="' + dir + (l.done ? "" : " disabled") + '" href="' + href + '">' +
      '<div class="dir">' + label + '</div>' +
      '<div class="ttl">' + esc(l.title) + '</div></a>';
  }

  /* ---------- Search ---------- */
  function initSearch() {
    var input = document.getElementById("search-input");
    var box = document.getElementById("search-results");
    if (!input) return;
    var active = -1, matches = [];

    function render(q) {
      q = q.trim().toLowerCase();
      if (!q) { box.classList.remove("open"); box.innerHTML = ""; return; }
      matches = flat.filter(function (l) {
        return l.title.toLowerCase().indexOf(q) !== -1 || l.section.toLowerCase().indexOf(q) !== -1;
      }).slice(0, 12);
      active = -1;
      if (!matches.length) {
        box.innerHTML = '<div class="sr-empty">No lessons found.</div>';
      } else {
        box.innerHTML = matches.map(function (l) {
          var href = l.done ? lessonHref(l.slug) : "#";
          return '<a href="' + href + '"><div class="sr-section">' + esc(l.section) +
            (l.done ? "" : " · coming soon") + '</div>' + esc(l.title) + '</a>';
        }).join("");
      }
      box.classList.add("open");
    }

    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("keydown", function (e) {
      var links = box.querySelectorAll("a");
      if (e.key === "ArrowDown") { e.preventDefault(); active = Math.min(active + 1, links.length - 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); active = Math.max(active - 1, 0); }
      else if (e.key === "Enter") { if (links[active]) links[active].click(); return; }
      else if (e.key === "Escape") { input.value = ""; render(""); input.blur(); return; }
      else return;
      links.forEach(function (a, i) { a.classList.toggle("active", i === active); });
      if (links[active]) links[active].scrollIntoView({ block: "nearest" });
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".header-search")) box.classList.remove("open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement !== input) { e.preventDefault(); input.focus(); }
    });
  }

  /* ---------- Code copy buttons ---------- */
  function addCopyButtons() {
    document.querySelectorAll(".content pre").forEach(function (pre) {
      var btn = document.createElement("button");
      btn.className = "copy-btn"; btn.textContent = "Copy";
      btn.addEventListener("click", function () {
        var code = pre.querySelector("code");
        navigator.clipboard.writeText(code ? code.innerText : pre.innerText);
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = "Copy"; }, 1500);
      });
      pre.appendChild(btn);
    });
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---------- Boot ---------- */
  initTheme();
  document.addEventListener("DOMContentLoaded", function () {
    buildHeader();
    if (!body.hasAttribute("data-no-sidebar")) buildSidebar();
    buildPager();
    addCopyButtons();
    if (window.Prism) Prism.highlightAll();
  });
})();
