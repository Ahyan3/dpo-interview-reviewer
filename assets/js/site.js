/* ==========================================================================
   Site-wide behaviour — loaded on every page.

   Currently one job: stamp the current year into the footer so the copyright
   line never goes stale. Any element with class "js-year" gets filled.
   The markup carries a sensible fallback year in case scripts are blocked.
   ========================================================================== */

(function () {
  "use strict";

  var year = String(new Date().getFullYear());

  Array.prototype.forEach.call(
    document.querySelectorAll(".js-year"),
    function (el) { el.textContent = year; }
  );

})();
