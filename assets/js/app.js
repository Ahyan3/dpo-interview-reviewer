/* ==========================================================================
   DPO Practice Docket — application logic

   Depends on data/questions.js, which must load first and defines
   window.QUESTION_BANK and window.QUESTION_SETS.

   Screens: welcome -> card -> summary. Session state is memory-only and
   clears on reload, by design — you want to answer cold each time.
   ========================================================================== */

(function () {
  "use strict";

  var BANK = window.QUESTION_BANK || [];
  var SETS = window.QUESTION_SETS || [];

  /* ---- tunables -------------------------------------------------------- */
  var MISS_GAP = 3;    // cards until a missed question returns
  var TARGET = 90;     // clock turns amber here
  var LONG = 150;      // clock turns red here

  /* ---- state ----------------------------------------------------------- */
  var screen = "welcome";
  var activeSet = "all";
  var queue = [];
  var startCount = 0;
  var current = null;
  var revealed = false;
  var hintShown = false;
  var tally = { know: 0, shaky: 0, miss: 0 };
  var weak = [];
  var seconds = 0;
  var ticker = null;
  var running = false;

  var $stage = document.getElementById("stage");
  var $grade = document.getElementById("grade");
  var $tabs = document.getElementById("tabs");
  var $tally = document.getElementById("tally");
  var $progress = document.getElementById("progress");
  var $progressBar = document.getElementById("progressBar");
  var $footBar = document.getElementById("footBar");

  var STAMPS = { know: "Cleared", shaky: "For review", miss: "Refiled" };

  /* Blurbs shown on the welcome screen, one per set. */
  var BLURB = {
    basics:   "Plain-language foundations. Start here if privacy is new to you.",
    role:     "Independence, conflict of interest, and what the job actually involves.",
    doctrine: "The law itself — principles, lawful bases, rights, security.",
    enforce:  "What the NPC can do to you, and the numbers they expect you to know.",
    build:    "Privacy in the software lifecycle. Your edge for a tech employer.",
    scenario: "Situational drills. Practise these last, and again before the interview."
  };

  /* ======================================================================
     Helpers
     ====================================================================== */

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function countIn(id) {
    if (id === "all") return BANK.length;
    return BANK.filter(function (q) { return q.set === id; }).length;
  }

  function labelFor(id) {
    for (var i = 0; i < SETS.length; i++) {
      if (SETS[i].id === id) return SETS[i].label;
    }
    return id;
  }

  function esc(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }

  /* ======================================================================
     Chrome — header and footer respond to which screen is showing
     ====================================================================== */

  function setChrome(mode) {
    var drilling = mode === "card" || mode === "summary";
    $tabs.hidden = !drilling;
    $progress.hidden = !drilling;
    $footBar.hidden = !drilling;
    if (!drilling) $tally.innerHTML = "";
  }

  function buildTabs() {
    $tabs.innerHTML = SETS.map(function (s) {
      return '<button class="tab" role="tab" data-set="' + s.id + '" aria-selected="' +
        (s.id === activeSet) + '">' + s.label +
        '<span class="tab-n">' + countIn(s.id) + "</span></button>";
    }).join("");

    Array.prototype.forEach.call($tabs.querySelectorAll(".tab"), function (t) {
      t.addEventListener("click", function () {
        activeSet = t.dataset.set;
        startSet();
      });
    });
  }

  function updateTally() {
    var done = startCount - queue.length;
    $tally.innerHTML =
      "<b>" + tally.know + "</b> retired &nbsp;·&nbsp; " +
      "<b>" + queue.length + "</b> left &nbsp;·&nbsp; " + countIn(activeSet) + " in set";

    var pct = startCount ? Math.round((done / startCount) * 100) : 0;
    $progressBar.style.width = Math.max(0, Math.min(100, pct)) + "%";
  }

  /* ======================================================================
     Welcome screen
     ====================================================================== */

  function renderWelcome() {
    screen = "welcome";
    stopClock();
    setChrome("welcome");
    $grade.hidden = true;

    var picks = SETS.filter(function (s) { return s.id !== "all"; }).map(function (s) {
      return '<button class="pick" data-set="' + s.id + '">' +
               '<span class="pick-top">' +
                 '<span class="pick-name">' + s.label + "</span>" +
                 '<span class="pick-n">' + countIn(s.id) + "</span>" +
               "</span>" +
               '<span class="pick-blurb">' + (BLURB[s.id] || "") + "</span>" +
             "</button>";
    }).join("");

    $stage.innerHTML =
      '<section class="welcome">' +

        '<p class="welcome-eyebrow">Interview preparation · Data Privacy Act of 2012</p>' +
        '<h2 class="welcome-title">You will not be judged on what you memorised.</h2>' +
        '<p class="welcome-lede">' +
          "You will be judged on whether you can explain it out loud, under mild pressure, " +
          "without notes. Those are different skills, and only one of them is trained by reading." +
        "</p>" +

        '<div class="how">' +
          '<h3 class="how-hd">How this works</h3>' +
          '<ol class="how-steps">' +
            "<li><strong>A question appears and a clock starts.</strong> Read it, then answer " +
              "<em>aloud</em> — actually speaking, not thinking it through silently.</li>" +
            "<li><strong>Stuck? Press the hint.</strong> It tells you what the question is really " +
              "getting at, without giving away the answer.</li>" +
            "<li><strong>Reveal the points a good answer hits.</strong> Not a script — the four to " +
              "six things you should have said, in any order.</li>" +
            "<li><strong>Grade yourself honestly.</strong> Anything less than fluent is " +
              "<em>shaky</em>. Being generous here only fools you.</li>" +
          "</ol>" +
          '<p class="how-note">' +
            "The clock turns amber at " + TARGET + " seconds and red at " + LONG + ". " +
            "Most people either ramble past two minutes or give a shapeless fifteen-second answer. " +
            "Aim for the middle." +
          "</p>" +
        "</div>" +

        '<div class="newhere">' +
          '<h3 class="newhere-hd">New to privacy work?</h3>' +
          "<p>Read <a href=\"reviewer.html\">the beginner's reviewer</a> first — it assumes " +
            "you know nothing and builds the vocabulary from scratch. Then start with " +
            "<strong>Start here</strong> below, which covers the same ground as questions.</p>" +
          "<p>Do not begin with the full docket. Fifty-eight questions cold is discouraging " +
            "rather than useful, and discouragement is not a study technique.</p>" +
        "</div>" +

        '<h3 class="pick-hd">Choose a set</h3>' +
        '<div class="picks">' + picks + "</div>" +

        '<button class="pick-all" data-set="all">' +
          "Run the full docket &nbsp;·&nbsp; " + BANK.length + " questions" +
        "</button>" +

      "</section>";

    Array.prototype.forEach.call($stage.querySelectorAll("[data-set]"), function (b) {
      b.addEventListener("click", function () {
        activeSet = b.dataset.set;
        startSet();
      });
    });
  }

  /* ======================================================================
     Session
     ====================================================================== */

  function startSet() {
    var pool = [];
    for (var i = 0; i < BANK.length; i++) {
      if (activeSet === "all" || BANK[i].set === activeSet) pool.push(i);
    }
    queue = shuffle(pool);
    startCount = queue.length;
    tally = { know: 0, shaky: 0, miss: 0 };
    weak = [];
    setChrome("card");
    buildTabs();
    nextCard();
  }

  /* ======================================================================
     Clock
     ====================================================================== */

  function fmt(n) {
    var m = String(Math.floor(n / 60));
    var s = String(n % 60);
    return (m.length < 2 ? "0" + m : m) + ":" + (s.length < 2 ? "0" + s : s);
  }

  function paintClock() {
    var face = document.getElementById("clockFace");
    if (!face) return;
    face.textContent = fmt(seconds);
    face.classList.toggle("over", seconds >= TARGET && seconds < LONG);
    face.classList.toggle("way-over", seconds >= LONG);
  }

  function tick() { seconds++; paintClock(); }

  function stopClock() {
    running = false;
    if (ticker) clearInterval(ticker);
    ticker = null;
  }

  function startClock() {
    stopClock();
    seconds = 0;
    running = true;
    paintClock();
    ticker = setInterval(tick, 1000);
  }

  function toggleClock() {
    if (running) { stopClock(); }
    else { running = true; ticker = setInterval(tick, 1000); }
    var btn = document.getElementById("clockCtl");
    if (btn) btn.textContent = running ? "Pause" : "Resume";
  }

  /* ======================================================================
     Card
     ====================================================================== */

  function nextCard() {
    revealed = false;
    hintShown = false;
    $grade.hidden = true;

    if (queue.length === 0) { renderSummary(); return; }

    screen = "card";
    current = queue[0];
    var q = BANK[current];

    var hintBlock = q.hint
      ? '<button class="hint-btn" id="hintBtn">Give me a hint</button>' +
        '<p class="hint" id="hint" hidden><span class="hint-lbl">What they are really asking</span>' +
          esc(q.hint) + "</p>"
      : "";

    $stage.innerHTML =
      '<article class="sheet">' +
        '<div class="slug">' +
          '<span class="ref">' + q.ref + "</span>" +
          '<span class="kind">' + labelFor(q.set) + "</span>" +
        "</div>" +

        '<h2 class="prompt">' + q.q + "</h2>" +

        hintBlock +

        '<div class="clock">' +
          '<span class="clock-face" id="clockFace">00:00</span>' +
          '<span class="clock-note">Answer out loud<br>Target under ' + TARGET + "s</span>" +
          '<button class="clock-ctl" id="clockCtl">Pause</button>' +
        "</div>" +

        '<button class="reveal-btn" id="revealBtn">Show the points to hit</button>' +

        '<section class="answer" id="answer" hidden>' +
          '<p class="answer-hd">Points to hit</p>' +
          '<ol class="points">' +
            q.pts.map(function (p) { return "<li>" + p + "</li>"; }).join("") +
          "</ol>" +
          '<p class="cite"><span class="cite-lbl">Authority</span>' + q.cite + "</p>" +
        "</section>" +

        '<div class="stamp" id="stamp"></div>' +
      "</article>";

    document.getElementById("revealBtn").addEventListener("click", reveal);
    document.getElementById("clockCtl").addEventListener("click", toggleClock);
    var hb = document.getElementById("hintBtn");
    if (hb) hb.addEventListener("click", showHint);

    updateTally();
    startClock();
  }

  function showHint() {
    if (hintShown) return;
    hintShown = true;
    var h = document.getElementById("hint");
    var b = document.getElementById("hintBtn");
    if (h) h.hidden = false;
    if (b) b.remove();
  }

  function reveal() {
    if (revealed) return;
    revealed = true;
    stopClock();

    var btn = document.getElementById("revealBtn");
    if (btn) btn.remove();
    var hb = document.getElementById("hintBtn");
    if (hb) hb.remove();
    document.getElementById("answer").hidden = false;

    $grade.innerHTML =
      '<button class="gbtn g-know" data-g="know">' +
        '<span class="gbtn-k">Knew it</span><span class="gbtn-s">Retire</span></button>' +
      '<button class="gbtn g-shaky" data-g="shaky">' +
        '<span class="gbtn-k">Shaky</span><span class="gbtn-s">Back of queue</span></button>' +
      '<button class="gbtn g-miss" data-g="miss">' +
        '<span class="gbtn-k">Missed it</span><span class="gbtn-s">Comes back soon</span></button>';

    $grade.hidden = false;

    Array.prototype.forEach.call($grade.querySelectorAll(".gbtn"), function (b) {
      b.addEventListener("click", function () { grade(b.dataset.g); });
    });
  }

  function grade(g) {
    if (!revealed) return;
    tally[g]++;

    var already = weak.some(function (w) { return w.i === current; });
    if (g !== "know" && !already) weak.push({ i: current, level: g });
    if (g === "know") weak = weak.filter(function (w) { return w.i !== current; });

    var st = document.getElementById("stamp");
    if (st) {
      st.textContent = STAMPS[g];
      st.style.color = g === "know" ? "var(--green)"
                     : g === "shaky" ? "var(--amber)"
                     : "var(--seal)";
      st.classList.remove("hit");
      void st.offsetWidth;
      st.classList.add("hit");
    }

    queue.shift();
    if (g === "shaky") queue.push(current);
    if (g === "miss") queue.splice(Math.min(MISS_GAP, queue.length), 0, current);

    $grade.hidden = true;
    updateTally();
    setTimeout(nextCard, 460);
  }

  /* ======================================================================
     Summary
     ====================================================================== */

  function renderSummary() {
    screen = "summary";
    stopClock();
    setChrome("summary");

    var total = tally.know + tally.shaky + tally.miss;
    var clean = weak.length === 0;

    var list = clean
      ? '<li><span class="r-ref">—</span><span>Nothing flagged. Try a harder set, ' +
        "or reshuffle this one and run it again cold.</span></li>"
      : weak.map(function (w) {
          return '<li><span class="r-ref">' + BANK[w.i].ref + "</span><span>" +
                 BANK[w.i].q + "</span></li>";
        }).join("");

    $stage.innerHTML =
      '<section class="summary">' +
        "<h2>Docket cleared</h2>" +
        '<p class="summary-sub">' + labelFor(activeSet) + " · " + total + " responses graded</p>" +

        '<div class="scoreline">' +
          '<div class="score s-know"><div class="score-n">' + tally.know +
            '</div><div class="score-l">Knew it</div></div>' +
          '<div class="score s-shaky"><div class="score-n">' + tally.shaky +
            '</div><div class="score-l">Shaky</div></div>' +
          '<div class="score s-miss"><div class="score-n">' + tally.miss +
            '</div><div class="score-l">Missed</div></div>' +
        "</div>" +

        '<p class="relist-hd">' +
          (clean ? "Nothing to review" : "Take these back to the reviewer") + "</p>" +
        '<ul class="relist">' + list + "</ul>" +

        '<div class="summary-acts">' +
          '<button class="restart" id="restartBtn">Run this set again</button>' +
          '<button class="restart ghost" id="backBtn">Choose another set</button>' +
        "</div>" +
      "</section>";

    $grade.hidden = true;
    $tally.innerHTML = "<b>" + tally.know + "</b> retired &nbsp;·&nbsp; session complete";
    $progressBar.style.width = "100%";

    document.getElementById("restartBtn").addEventListener("click", startSet);
    document.getElementById("backBtn").addEventListener("click", renderWelcome);
  }

  /* ======================================================================
     Keyboard
     ====================================================================== */

  document.addEventListener("keydown", function (e) {
    var tag = e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (screen !== "card") return;

    if ((e.key === " " || e.key === "Enter") && !revealed &&
        document.getElementById("revealBtn")) {
      e.preventDefault();
      reveal();
      return;
    }

    if (revealed) {
      if (e.key === "1") { grade("know"); return; }
      if (e.key === "2") { grade("shaky"); return; }
      if (e.key === "3") { grade("miss"); return; }
    }

    if (e.key.toLowerCase() === "h" && !revealed) { showHint(); return; }

    if (e.key.toLowerCase() === "s" && queue.length) {
      var skipped = queue.shift();
      queue.push(skipped);
      nextCard();
    }
  });

  document.getElementById("reshuffle").addEventListener("click", startSet);
  document.getElementById("homeBtn").addEventListener("click", renderWelcome);

  /* ======================================================================
     Boot
     ====================================================================== */

  if (!BANK.length) {
    setChrome("welcome");
    $stage.innerHTML =
      '<article class="sheet"><h2 class="prompt">No questions loaded.</h2>' +
      '<p class="cite"><span class="cite-lbl">Fix</span>' +
      "data/questions.js did not load. Check the file is present, and that index.html " +
      "is opened from inside the project folder rather than moved out on its own.</p></article>";
  } else {
    renderWelcome();
  }

})();
