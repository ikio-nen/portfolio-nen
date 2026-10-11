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

  /* Playing a clip swaps the tile for a player: a <video controls> is
     interactive content, so it cannot stay inside the tile's <button>. The
     player is therefore a different element that inherits nothing from the
     tile on its own, so two things are carried across — the tile's layout
     classes (see openClip) and, in this map, the tile itself, which is what
     lets Close put the poster back exactly as it was. */
  var openClips = new WeakMap(); /* open player -> the tile it replaced */

  function openClip(tile) {
    var src = tile.getAttribute("data-video");
    if (!src) return;

    var meta = tile.querySelector(".shot__meta");
    var name = tile.querySelector(".shot__name");
    var label = name ? name.textContent : "Showreel";

    var player = document.createElement("div");
    /* Carry the tile's own classes over (notably .shot--wide) so the player
       occupies exactly the grid span the tile did. Dropping them collapses a
       full-width tile into a single column and leaves a void beside it. */
    player.className = tile.className;
    player.classList.add("shot--stack");

    var video = document.createElement("video");
    video.className = "shot__video";
    video.src = src;
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("controlslist", "nodownload");
    video.setAttribute("aria-label", label + " — video");

    var poster = tile.getAttribute("data-poster");
    if (poster) video.poster = poster;

    var close = document.createElement("button");
    close.type = "button";
    close.className = "mono shot__close";
    close.textContent = "\u2715";
    close.setAttribute("aria-label", "Close " + label);
    close.addEventListener("click", function () {
      closeClip(player);
    });

    player.appendChild(video);
    if (meta) player.appendChild(meta);
    player.appendChild(close);
    openClips.set(player, tile);

    tile.replaceWith(player);

    var attempt = video.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(function () {
        /* controls are right there if the browser wants a second click */
      });
    }
    if (typeof video.focus === "function") video.focus({ preventScroll: true });
  }

  /* Back to the poster, so the grid is left as it was found. */
  function closeClip(player) {
    var tile = openClips.get(player);
    if (!tile) return;

    openClips.delete(player);

    var video = player.querySelector("video");
    if (video) video.pause();

    var meta = player.querySelector(".shot__meta");
    if (meta) tile.appendChild(meta);

    player.replaceWith(tile);
  }

  var tiles = document.querySelectorAll(".shot[data-video]");
  Array.prototype.forEach.call(tiles, function (tile) {
    tile.addEventListener("click", function () {
      openClip(tile);
    });
  });

  /* Escape closes the player that has focus, as it does the nav panel. */
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var active = document.activeElement;
    var player = active && active.closest ? active.closest(".shot--stack") : null;
    if (player) closeClip(player);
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

/* Ericode pass: live IST clock + scroll reveal. Additive; touches nothing above. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* Ticking clock, Asia/Kolkata. */
  var clock = document.getElementById("clock");
  function tick() {
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    } catch (e) {
      clock.textContent = "";
    }
  }
  if (clock) {
    tick();
    setInterval(tick, 20000);
  }

  /* Scroll reveal: sections rise in once. */
  var els = document.querySelectorAll(".rv");
  if (!("IntersectionObserver" in window) || !els.length) {
    Array.prototype.forEach.call(els, function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  Array.prototype.forEach.call(els, function (el) { io.observe(el); });
})();

/* Ericode pass 2: cursor-follower pill on project cards + scroll-spy nav. */
(function () {
  "use strict";

  /* "Open →" pill follows the cursor across project cards, eased. */
  var pill = document.getElementById("cursorPill");
  if (pill && window.matchMedia("(pointer: fine)").matches) {
    var tx = 0, ty = 0, px = 0, py = 0, raf = 0, on = false;

    function loop() {
      px += (tx - px) * 0.16;
      py += (ty - py) * 0.16;
      pill.style.transform =
        "translate(" + px + "px," + py + "px) translate(-50%,-130%)" + (on ? " scale(1)" : " scale(.85)");
      if (on || Math.abs(tx - px) > 0.5 || Math.abs(ty - py) > 0.5) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }

    document.addEventListener("mousemove", function (e) {
      tx = e.clientX; ty = e.clientY;
      var card = e.target && e.target.closest ? e.target.closest(".pcard") : null;
      var show = !!card;
      if (show !== on) {
        on = show;
        pill.classList.toggle("on", on);
      }
      if (on) kick();
    });
    document.addEventListener("mouseleave", function () {
      on = false;
      pill.classList.remove("on");
    });
    window.addEventListener("scroll", function () {
      on = false;
      pill.classList.remove("on");
    }, { passive: true });
  }

  /* Scroll-spy: the nav link for the section in view turns accent. */
  var links = document.querySelectorAll('.nav__links a[href^="#"]');
  if (links.length && "IntersectionObserver" in window) {
    var map = {};
    Array.prototype.forEach.call(links, function (a) {
      map[a.getAttribute("href").slice(1)] = a;
    });
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          var a = map[en.target.id];
          if (a && en.isIntersecting) {
            Array.prototype.forEach.call(links, function (x) { x.classList.remove("active"); });
            a.classList.add("active");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    Object.keys(map).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
  }
})();

/* Enhance pass: vitals count-up + magnetic pills. Additive; touches nothing above. */
(function () {
  "use strict";

  /* Count the vital numbers up when they scroll into view. */
  var nums = document.querySelectorAll(".vital__num");
  function countUp(el) {
    var target = parseInt(el.textContent, 10);
    if (isNaN(target)) return;
    var t0 = null, dur = 900;
    function frame(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(frame);
      else el.textContent = target;
    }
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window && nums.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          countUp(en.target);
          cio.unobserve(en.target);
        }
      });
    }, { threshold: 0.5 });
    Array.prototype.forEach.call(nums, function (n) { cio.observe(n); });
  }

  /* Magnetic pull on pills and buttons (fine pointers only). */
  if (window.matchMedia("(pointer: fine)").matches) {
    Array.prototype.forEach.call(
      document.querySelectorAll(".pill, .btn--accent"),
      function (el) {
        el.addEventListener("mousemove", function (e) {
          var r = el.getBoundingClientRect();
          var dx = e.clientX - (r.left + r.width / 2);
          var dy = e.clientY - (r.top + r.height / 2);
          el.style.transform =
            "translate(" + dx * 0.18 + "px," + dy * 0.28 + "px)";
        });
        el.addEventListener("mouseleave", function () {
          el.style.transform = "";
        });
      }
    );
  }
})();

/* MORE BETTER: boot, progress, typing line, portrait parallax, wordmark drift. Additive. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Boot overlay: lift shortly after load, hard fallback at 2.2s. */
  var boot = document.getElementById("boot");
  if (boot) {
    var lifted = false;
    function lift() {
      if (!lifted) { lifted = true; boot.classList.add("done"); }
    }
    window.addEventListener("load", function () { setTimeout(lift, reduced ? 0 : 350); });
    setTimeout(lift, 2200);
  }

  /* Scroll progress bar, rAF-throttled. */
  var bar = document.getElementById("progress");
  if (bar && !reduced) {
    var ticking = false;
    function upd() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(upd); }
    }, { passive: true });
    upd();
  }

  /* Hero terminal typing line. */
  var typed = document.getElementById("typed");
  if (typed && !reduced) {
    var txt = "cat mission.txt  →  ship demos that survive judges.";
    var i = 0;
    function type() {
      if (i <= txt.length) {
        typed.textContent = txt.slice(0, i);
        i++;
        setTimeout(type, i < 16 ? 70 : 34);
      }
    }
    setTimeout(type, 900);
  }

  /* Hero portrait: gentle parallax toward the cursor (fine pointers only). */
  var media = document.querySelector(".hero__media");
  if (media && !reduced && window.matchMedia("(pointer: fine)").matches) {
    var px = 0, py = 0, cx = 0, cy = 0, raf = null;
    function loop() {
      cx += (px - cx) * 0.08;
      cy += (py - cy) * 0.08;
      media.style.transform = "translate(" + cx + "px," + cy + "px)";
      if (Math.abs(px - cx) > 0.1 || Math.abs(py - cy) > 0.1) raf = requestAnimationFrame(loop);
      else raf = null;
    }
    document.querySelector(".hero").addEventListener("mousemove", function (e) {
      var r = media.getBoundingClientRect();
      px = (e.clientX - (r.left + r.width / 2)) * 0.03;
      py = (e.clientY - (r.top + r.height / 2)) * 0.03;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    document.querySelector(".hero").addEventListener("mouseleave", function () {
      px = 0; py = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  /* Footer wordmark: drifts left as you scroll the footer into view. */
  var word = document.querySelector(".footmark");
  if (word && !reduced) {
    var wt = false;
    function wupd() {
      var r = word.getBoundingClientRect();
      var vh = window.innerHeight;
      if (r.top < vh && r.bottom > 0) {
        var k = Math.min(Math.max((vh - r.top) / vh, 0), 1);
        word.style.transform = "translateX(" + (-k * 90) + "px)";
      }
      wt = false;
    }
    window.addEventListener("scroll", function () {
      if (!wt) { wt = true; requestAnimationFrame(wupd); }
    }, { passive: true });
  }
})();
