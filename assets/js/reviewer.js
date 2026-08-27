/* ==========================================================================
   Reviewer page — contents, scroll spy, reading progress

   The table of contents is generated from the sections in the document, so
   adding a <section class="sec"> with an id and an <h2> is enough to make it
   appear here. Nothing needs updating by hand.
   ========================================================================== */

(function () {
  "use strict";

  var DESKTOP = 1000;   // matches the breakpoint in reviewer.css

  var secs = Array.prototype.slice.call(document.querySelectorAll(".sec"));
  var $list = document.getElementById("tocList");
  var $toc = document.getElementById("toc");
  var $toggle = document.getElementById("tocToggle");
  var $now = document.getElementById("tocNow");
  var $fill = document.getElementById("readbarFill");

  // These pages share one script, so bail out cleanly if the shell is absent
  if (!secs.length || !$list || !$toc || !$toggle) return;

  function isDesktop() {
    return window.innerWidth >= DESKTOP;
  }

  /* ======================================================================
     Build the contents from the document
     ====================================================================== */

  var entries = secs.map(function (s) {
    var num = s.querySelector(".sec-num");
    var h2 = s.querySelector("h2");
    return {
      id: s.id,
      el: s,
      num: num ? num.textContent.trim() : "",
      title: h2 ? h2.textContent.trim() : s.id
    };
  });

  $list.innerHTML = entries.map(function (e) {
    var n = e.num && /^Part/i.test(e.num)
      ? '<span class="toc-n">' + e.num.replace(/^Part\s*/i, "") + "</span>"
      : "";
    return '<li><a href="#' + e.id + '" data-id="' + e.id + '">' + n + e.title + "</a></li>";
  }).join("");

  var links = Array.prototype.slice.call($list.querySelectorAll("a"));

  /* ======================================================================
     Contents drawer — mobile only
     ====================================================================== */

  function openToc(open) {
    if (isDesktop()) { $toc.hidden = false; return; }
    $toc.hidden = !open;
    $toggle.setAttribute("aria-expanded", String(open));
  }

  $toggle.addEventListener("click", function () {
    openToc($toc.hidden);
  });

  // Choosing a section closes the drawer so the reader sees the content
  links.forEach(function (a) {
    a.addEventListener("click", function () {
      if (!isDesktop()) openToc(false);
    });
  });

  window.addEventListener("resize", function () {
    if (isDesktop()) {
      $toc.hidden = false;
    } else if ($toggle.getAttribute("aria-expanded") !== "true") {
      $toc.hidden = true;
    }
  });

  /* ======================================================================
     Scroll spy and reading progress
     ====================================================================== */

  var ticking = false;

  function paint() {
    ticking = false;

    // Reading progress across the whole document
    var doc = document.documentElement;
    var scrolled = doc.scrollTop || document.body.scrollTop;
    var height = doc.scrollHeight - doc.clientHeight;
    var pct = height > 0 ? (scrolled / height) * 100 : 0;
    if ($fill) $fill.style.width = Math.max(0, Math.min(100, pct)) + "%";

    // Which section is currently in view — the last one whose top has passed
    var line = scrolled + Math.round(window.innerHeight * 0.28);
    var active = entries[0];

    for (var i = 0; i < entries.length; i++) {
      if (entries[i].el.offsetTop <= line) active = entries[i];
    }

    // Near the bottom, favour the final section over whatever the maths says
    if (height > 0 && scrolled >= height - 8) active = entries[entries.length - 1];

    links.forEach(function (a) {
      a.classList.toggle("here", a.dataset.id === active.id);
    });

    if ($now) $now.textContent = active.title;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(paint);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ======================================================================
     Checklist — in memory, matching the practice app's stance on state
     ====================================================================== */

  Array.prototype.forEach.call(
    document.querySelectorAll(".checklist input"),
    function (box) {
      box.addEventListener("change", function () {
        box.closest("label").classList.toggle("done", box.checked);
      });
    }
  );

  /* ======================================================================
     Copy buttons on code blocks
     ====================================================================== */

  Array.prototype.forEach.call(
    document.querySelectorAll(".code-copy"),
    function (btn) {
      btn.addEventListener("click", function () {
        var block = btn.closest(".codeblock");
        var code = block && block.querySelector("pre.code");
        if (!code) return;

        var done = function () {
          btn.textContent = "Copied";
          btn.classList.add("done");
          setTimeout(function () {
            btn.textContent = "Copy";
            btn.classList.remove("done");
          }, 1600);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code.textContent).then(done, fallback);
        } else {
          fallback();
        }

        // Older browsers, and any page not served over https
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = code.textContent;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); }
          catch (err) { btn.textContent = "Select it"; }
          document.body.removeChild(ta);
        }
      });
    }
  );

  /* ======================================================================
     Go
     ====================================================================== */

  openToc(false);
  paint();

})();
