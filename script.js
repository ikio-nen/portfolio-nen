/* Ikio — portfolio (Ericode build)
   Two behaviours: the mobile nav panel, and click-to-play media tiles.
   No dependencies, no network requests. */

(function () {
  "use strict";

  /* ------------------------------------------------------------ mobile nav */

  var toggle = document.getElementById("navToggle");
  var panel = document.getElementById("navPanel");

  function setPanel(open) {
    if (!toggle || !panel) return;
    panel.setAttribute("data-open", open ? "true" : "false");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  }

  if (toggle && panel) {
    setPanel(false);

    toggle.addEventListener("click", function () {
      setPanel(panel.getAttribute("data-open") !== "true");
    });

    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) setPanel(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panel.getAttribute("data-open") === "true") {
        setPanel(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) setPanel(false);
    });
  }

  /* ----------------------------------------------- click-to-play video tiles */

  function activate(tile) {
    var src = tile.getAttribute("data-video");
    if (!src || tile.dataset.activated === "true") return;
    tile.dataset.activated = "true";

    var stack = document.createElement("div");
    /* Carry the tile's own classes over (notably .shot--wide) so the player
       occupies exactly the grid span the tile did. Dropping them collapses a
       full-width tile into a single column and leaves a void beside it. */
    stack.className = tile.className;
    stack.classList.add("shot--stack");

    var video = document.createElement("video");
    video.className = "shot__video";
    video.src = src;
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("controlslist", "nodownload");

    var poster = tile.getAttribute("data-poster");
    if (poster) video.poster = poster;

    var name = tile.querySelector(".shot__name");
    video.setAttribute("aria-label", (name ? name.textContent : "Showreel") + " — video");

    stack.appendChild(video);

    var meta = tile.querySelector(".shot__meta");
    if (meta) stack.appendChild(meta);

    tile.replaceWith(stack);

    var attempt = video.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(function () {
        /* controls are right there if the browser wants a second click */
      });
    }
    if (typeof video.focus === "function") video.focus();
  }

  var tiles = document.querySelectorAll(".shot[data-video]");
  Array.prototype.forEach.call(tiles, function (tile) {
    tile.addEventListener("click", function () {
      activate(tile);
    });
  });

  /* Only one clip with sound at a time. */
  document.addEventListener(
    "play",
    function (event) {
      var playing = event.target;
      if (!playing || playing.tagName !== "VIDEO") return;
      Array.prototype.forEach.call(document.querySelectorAll("video"), function (other) {
        if (other !== playing && !other.paused) other.pause();
      });
    },
    true
  );
})();
