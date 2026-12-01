/* Le blog de Kaci : mode sombre, sommaire, barre de lecture, partage. */
(function () {
  "use strict";

  var root = document.documentElement;

  /* --- Mode clair / sombre ------------------------------------ */
  var toggle = document.querySelector(".theme-toggle");

  function updateToggleLabel() {
    if (!toggle) return;
    var dark = root.getAttribute("data-theme") === "dark";
    var label = dark ? "Passer en mode clair" : "Passer en mode sombre";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }

  if (toggle) {
    updateToggleLabel();
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      updateToggleLabel();
    });
  }

  /* --- Typographie française : espaces insécables ------------- */
  var proseBlock = document.querySelector(".prose");
  var lang = (proseBlock && proseBlock.closest("[lang]") ? proseBlock.closest("[lang]").getAttribute("lang") : "fr") || "fr";
  if (proseBlock && lang.indexOf("fr") === 0 && document.createTreeWalker) {
    var walker = document.createTreeWalker(proseBlock, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        return node.parentNode.closest("pre, code, script, style") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var textNode;
    while ((textNode = walker.nextNode())) {
      var before = textNode.nodeValue;
      var after = before.replace(/ ([:;!?\u00bb])/g, "\u00a0$1").replace(/\u00ab /g, "\u00ab\u00a0");
      if (after !== before) textNode.nodeValue = after;
    }
  }

  /* --- Tableaux : défilement horizontal sur petit écran -------- */
  var tables = document.querySelectorAll(".prose table");
  for (var t = 0; t < tables.length; t++) {
    var wrapper = document.createElement("div");
    wrapper.className = "table-wrap";
    tables[t].parentNode.insertBefore(wrapper, tables[t]);
    wrapper.appendChild(tables[t]);
  }

  /* --- Sommaire ------------------------------------------------ */
  var prose = document.querySelector(".post .prose");
  var toc = document.querySelector(".toc");
  var headings = prose ? prose.querySelectorAll("h2") : [];
  var tocLinks = [];

  if (toc && headings.length >= 3) {
    var list = toc.querySelector("ul");
    for (var i = 0; i < headings.length; i++) {
      var h = headings[i];
      if (!h.id) h.id = "section-" + (i + 1);
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      li.appendChild(a);
      list.appendChild(li);
      tocLinks.push(a);
    }
    toc.hidden = false;

    var wide = window.matchMedia("(min-width: 64em)");
    var syncOpen = function () { toc.open = wide.matches; };
    syncOpen();
    if (wide.addEventListener) wide.addEventListener("change", syncOpen);
    else if (wide.addListener) wide.addListener(syncOpen);
  }

  /* --- Barre de lecture + section en cours --------------------- */
  var bar = document.querySelector(".reading-progress span");
  var ticking = false;

  function onScroll() {
    ticking = false;
    var vh = window.innerHeight;

    if (bar && prose) {
      var r = prose.getBoundingClientRect();
      var distance = r.height - vh * 0.5;
      var p = distance > 0 ? (vh * 0.5 - r.top) / distance : 1;
      p = Math.min(1, Math.max(0, p));
      bar.style.transform = "scaleX(" + p + ")";
    }

    if (tocLinks.length) {
      var current = -1;
      for (var j = 0; j < headings.length; j++) {
        if (headings[j].getBoundingClientRect().top < vh * 0.3) current = j;
      }
      for (var k = 0; k < tocLinks.length; k++) {
        var active = k === current;
        tocLinks[k].classList.toggle("is-active", active);
        if (active) tocLinks[k].setAttribute("aria-current", "location");
        else tocLinks[k].removeAttribute("aria-current");
      }
    }
  }

  if (bar || tocLinks.length) {
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    }, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  /* --- Partage ------------------------------------------------- */
  var share = document.querySelector(".share");
  var status = document.querySelector(".share-status");

  if (share) {
    share.addEventListener("click", function () {
      var data = { title: document.title, url: window.location.href };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(data.url).then(function () {
          if (status) {
            status.textContent = "Lien copié";
            setTimeout(function () { status.textContent = ""; }, 2500);
          }
        }, function () {
          if (status) status.textContent = "Copie impossible\u00a0: copie l’adresse dans la barre du navigateur.";
        });
      }
    });
  }
})();
