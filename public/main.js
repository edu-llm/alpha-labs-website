// Theme + effect state. Runs first (script is in <head>, deferred) so there is no flash.
(function () {
  var h = document.documentElement;
  var THEMES = ["lab", "editorial", "classroom", "midnight"];
  var FX = ["reveal", "transitions", "story", "count", "glow"];
  var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var saved = {};
  if (local) {
    try { saved = JSON.parse(localStorage.getItem("alpha-labs-dev") || "{}") || {}; } catch (e) {}
  }
  var q = null;
  try { q = new URLSearchParams(location.search).get("theme"); } catch (e) {}
  var theme = THEMES.indexOf(q) > -1 ? q : (THEMES.indexOf(saved.theme) > -1 ? saved.theme : null);
  if (theme) h.setAttribute("data-theme", theme);
  // Cursor effect ("glow") is off by default; everything else is on unless switched off in the dev panel
  if (saved.fx) FX.forEach(function (k) { h.classList.toggle("fx-" + k, k === "glow" ? saved.fx[k] === true : saved.fx[k] !== false); });
  if (saved.reduce) h.classList.add("reduce-motion");

  // Dev panel: local only, never deployed (public/dev is in .assetsignore)
  if (local) {
    var css = document.createElement("link");
    css.rel = "stylesheet"; css.href = "/dev/devpanel.css";
    document.head.appendChild(css);
    var js = document.createElement("script");
    js.src = "/dev/devpanel.js"; js.defer = true;
    document.head.appendChild(js);
  }
})();

function alphaReducedMotion() {
  return document.documentElement.classList.contains("reduce-motion") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Mobile navigation
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  });
})();

// Hero example: same question, answered for students in different places
(function () {
  var demo = document.querySelector("[data-demo]");
  if (!demo) return;

  var examples = {
    austin: {
      place: "Austin, USA · English",
      student: "I don't get why 1/3 is bigger than 1/4. Four is bigger than three.",
      tutor:
        "Good question. Picture two pizzas the same size. One is cut into 3 slices, the other into 4. If you could grab one slice, which pizza would you take it from?"
    },
    nairobi: {
      place: "Nairobi, Kenya · English",
      student: "I don't get why 1/3 is bigger than 1/4. Four is bigger than three.",
      tutor:
        "Good question. Say your mum makes two chapatis the same size. She shares one between 3 children and the other between 4. Which group gets the bigger piece each?"
    },
    monterrey: {
      place: "Monterrey, México · Español",
      student: "No entiendo por qué 1/3 es más grande que 1/4. Cuatro es más que tres.",
      tutor:
        "Buena pregunta. Imagina dos tortillas del mismo tamaño. Una se parte en 3 pedazos y la otra en 4. Si te toca un pedazo, ¿de cuál tortilla lo quieres?"
    }
  };

  var tabs = Array.prototype.slice.call(demo.querySelectorAll("[data-locale]"));
  var panel = demo.querySelector('[role="tabpanel"]');
  var place = demo.querySelector("[data-place]");
  var student = demo.querySelector("[data-student]");
  var tutor = demo.querySelector("[data-tutor]");

  function show(key, focus) {
    var ex = examples[key];
    place.textContent = ex.place;
    student.textContent = ex.student;
    tutor.textContent = ex.tutor;
    tabs.forEach(function (t) {
      var on = t.dataset.locale === key;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on) {
        if (panel) panel.setAttribute("aria-labelledby", t.id);
        if (focus) t.focus();
      }
    });
  }

  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { show(t.dataset.locale); });
    t.addEventListener("keydown", function (e) {
      var n = tabs.length, k = e.key, to = -1;
      if (k === "ArrowRight" || k === "ArrowDown") to = (i + 1) % n;
      else if (k === "ArrowLeft" || k === "ArrowUp") to = (i - 1 + n) % n;
      else if (k === "Home") to = 0;
      else if (k === "End") to = n - 1;
      if (to < 0) return;
      e.preventDefault();
      show(tabs[to].dataset.locale, true);
    });
  });
  show("nairobi");
})();

// Greetings marquee: explicit pause/play (WCAG 2.2.2)
(function () {
  var strip = document.querySelector(".greetings");
  var btn = strip && strip.querySelector(".greetings-toggle");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var paused = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", paused ? "true" : "false");
    strip.classList.toggle("is-paused", paused);
  });
})();

// Cursor "pinch": a soft dimple of shading (multiply) at the pointer, as if the page were being picked up.
// A chain of followers each eases toward the previous one, so fast moves smear into a tapering tail that
// catches up and contracts into one dimple. Fades out after ~1.5s idle. Mouse only; rAF only while visible.
(function () {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var root = document.documentElement;
  var canvas = document.createElement("canvas");
  canvas.className = "cursor-pinch";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var dpr = 1, W = 0, H = 0;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  var N = 14, EASE = 0.4, RADIUS = 300, IDLE = 1500;
  var fx = [], fy = [], i;
  for (i = 0; i < N; i++) { fx.push(0); fy.push(0); }

  // Soft sprite: deepest at the centre, smooth (gaussian-like) falloff, no edge. Rebuilt on theme change.
  var sprite = document.createElement("canvas"), spriteKey = "", peak = 0.08;
  sprite.width = sprite.height = 256;
  function refresh() {
    var c = getComputedStyle(root).getPropertyValue("--pinch").trim() || "rgba(16,0,60,0.08)";
    if (c === spriteKey) return;
    spriteKey = c;
    var p = (c.match(/rgba?\(([^)]+)\)/) || [0, "16,0,60,0.08"])[1].split(",");
    var rgb = p.slice(0, 3).join(",");
    peak = parseFloat(p[3] || "0.08");
    var s = sprite.getContext("2d");
    s.clearRect(0, 0, 256, 256);
    var g = s.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (var k = 0; k <= 10; k++) {
      var t = k / 10;
      g.addColorStop(t, "rgba(" + rgb + "," + Math.exp(-3.2 * t * t) * (1 - t * t * t * t) + ")");
    }
    s.fillStyle = g;
    s.fillRect(0, 0, 256, 256);
  }

  var tx = 0, ty = 0, on = false, level = 0, lastMove = 0, raf = null, last = 0;
  function frame(t) {
    var dt = last ? Math.min(t - last, 50) : 16; last = t;
    var ease = 1 - Math.pow(1 - EASE, dt / 16.7);
    var px = tx, py = ty, moving = false;
    for (var j = 0; j < N; j++) {
      fx[j] += (px - fx[j]) * ease; fy[j] += (py - fy[j]) * ease;
      if (Math.abs(px - fx[j]) > 0.5 || Math.abs(py - fy[j]) > 0.5) moving = true;
      px = fx[j]; py = fy[j];
    }
    var want = on && t - lastMove < IDLE ? 1 : 0;
    level += (want - level) * (want ? 0.12 : 0.05) * (dt / 16.7);
    ctx.clearRect(0, 0, W, H);
    if (level > 0.01) {
      // head is darkest and largest; followers are weaker and slightly smaller, so the tail tapers
      for (var k = N - 1; k >= 0; k--) {
        var f = k / (N - 1);
        var r = RADIUS * (1 - 0.35 * f);
        ctx.globalAlpha = Math.min(1, peak * level * (0.34 - 0.2 * f) * 1.2);
        ctx.drawImage(sprite, fx[k] - r, fy[k] - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
    }
    if (level > 0.01 || moving || want) raf = requestAnimationFrame(frame);
    else { raf = null; last = 0; ctx.clearRect(0, 0, W, H); }
  }
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || alphaReducedMotion() || !root.classList.contains("fx-glow")) return;
    tx = e.clientX; ty = e.clientY; lastMove = performance.now();
    if (!on) {
      on = true; refresh();
      for (var j = 0; j < N; j++) { fx[j] = tx; fy[j] = ty; }
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });
  root.addEventListener("mouseleave", function () { on = false; });
  new MutationObserver(function () { spriteKey = ""; if (on) refresh(); })
    .observe(root, { attributes: true, attributeFilter: ["data-theme"] });
})();

// Scrollytelling: highlight the diagram stage that matches the step in view
(function () {
  var story = document.querySelector(".story");
  if (!story || !("IntersectionObserver" in window)) return;
  var steps = story.querySelectorAll(".story-step");
  var stages = story.querySelectorAll(".stage");
  function activate(n) {
    story.classList.add("is-live");
    stages.forEach(function (g) { g.classList.toggle("is-active", g.getAttribute("data-stage") === n); });
    steps.forEach(function (li) { li.classList.toggle("is-current", li.getAttribute("data-step") === n); });
  }
  activate("1");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) activate(en.target.getAttribute("data-step"));
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach(function (li) { io.observe(li); });
})();

// Count-up stats: final value is already in the HTML; animate once when visible
(function () {
  var els = document.querySelectorAll("[data-count]");
  if (!els.length || !("IntersectionObserver" in window)) return;
  function run(el) {
    var to = parseFloat(el.getAttribute("data-count"));
    var suf = el.getAttribute("data-suffix") || "";
    var final = el.textContent;
    var dur = 1200, t0 = null;
    function tick(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = p < 1 ? Math.round(to * eased) + suf : final;
      if (p < 1) requestAnimationFrame(tick);
    }
    el.textContent = "0" + suf;
    requestAnimationFrame(tick);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      if (document.documentElement.classList.contains("fx-count") && !alphaReducedMotion()) run(en.target);
    });
  }, { threshold: 0.6 });
  els.forEach(function (el) { io.observe(el); });
})();
