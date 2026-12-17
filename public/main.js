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
  if (saved.fx) FX.forEach(function (k) { h.classList.toggle("fx-" + k, saved.fx[k] !== false); });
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

// Cursor glow with a wispy trail (all themes, mouse only).
// A soft core follows the pointer; movement sheds soft "puffs" on a canvas that expand, drift and fade,
// blending into a continuous cloud-like tail. Nothing runs while the mouse is still and the trail has faded.
(function () {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var root = document.documentElement;
  var canvas = document.createElement("canvas");
  canvas.className = "cursor-trail";
  canvas.setAttribute("aria-hidden", "true");
  var core = document.createElement("div");
  core.className = "cursor-glow";
  core.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  document.body.appendChild(core);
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

  // Soft round sprite in the theme's glow color, rebuilt when the theme changes
  var sprite = document.createElement("canvas"), spriteColor = "";
  sprite.width = sprite.height = 128;
  function refreshSprite() {
    var c = getComputedStyle(root).getPropertyValue("--glow").trim() || "rgba(16,0,255,0.06)";
    if (c === spriteColor) return;
    spriteColor = c;
    var m = c.match(/rgba?\(([^)]+)\)/), parts = m ? m[1].split(",") : ["16", "0", "255"];
    var rgb = parts.slice(0, 3).join(",");
    var s = sprite.getContext("2d");
    s.clearRect(0, 0, 128, 128);
    var g = s.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(" + rgb + ",1)");
    g.addColorStop(0.45, "rgba(" + rgb + ",0.45)");
    g.addColorStop(1, "rgba(" + rgb + ",0)");
    s.fillStyle = g;
    s.fillRect(0, 0, 128, 128);
    baseAlpha = Math.min(parseFloat(parts[3] || "0.08") * 0.22, 0.035);
  }
  var baseAlpha = 0.1;

  var puffs = [], x = 0, y = 0, lx = null, ly = null, cx = 0, cy = 0, raf = null, on = false, last = 0;
  function emit(px, py, vx, vy) {
    var speed = Math.min(Math.sqrt(vx * vx + vy * vy), 60) || 1;
    // scatter each puff a little to the side of the path so the tail breaks into wisps instead of a tube
    var nx = -vy / speed, ny = vx / speed, off = (Math.random() - 0.5) * 36;
    puffs.push({
      x: px + nx * off, y: py + ny * off,
      // drift: opposite to travel plus a sideways curl, so the tail streams out like smoke
      vx: -vx * 0.03 + (Math.random() - 0.5) * 1.4,
      vy: -vy * 0.03 + (Math.random() - 0.5) * 1.4 - 0.2,
      r: (80 + speed * 1.4) * (0.7 + Math.random() * 0.6),
      grow: 1 + Math.random() * 1.2,
      life: 0, max: 700 + Math.random() * 500
    });
    if (puffs.length > 140) puffs.shift();
  }
  function frame(t) {
    var dt = last ? Math.min(t - last, 50) : 16; last = t;
    cx += (x - cx) * 0.25; cy += (y - cy) * 0.25;
    core.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
    ctx.clearRect(0, 0, W, H);
    for (var i = puffs.length - 1; i >= 0; i--) {
      var p = puffs[i];
      p.life += dt;
      if (p.life >= p.max) { puffs.splice(i, 1); continue; }
      var k = p.life / p.max;
      p.x += p.vx * dt * 0.06; p.y += p.vy * dt * 0.06;
      p.vx *= 0.985; p.vy *= 0.985;
      var r = p.r * (1 + k * p.grow);
      ctx.globalAlpha = baseAlpha * (1 - k) * (1 - k);
      ctx.drawImage(sprite, p.x - r, p.y - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1;
    raf = (puffs.length || Math.abs(x - cx) > 0.5 || Math.abs(y - cy) > 0.5) ? requestAnimationFrame(frame) : (last = 0, null);
  }
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || alphaReducedMotion() || !root.classList.contains("fx-glow")) return;
    x = e.clientX; y = e.clientY;
    if (!on) { on = true; cx = x; cy = y; lx = x; ly = y; refreshSprite(); core.classList.add("is-on"); }
    var dx = x - lx, dy = y - ly, d = Math.sqrt(dx * dx + dy * dy);
    // fill in puffs along the path so fast moves still give a continuous wisp
    var steps = Math.min(Math.floor(d / 22), 6);
    for (var s = 1; s <= steps; s++) emit(lx + dx * s / steps, ly + dy * s / steps, dx, dy);
    if (d > 2 && !steps) emit(x, y, dx, dy);
    lx = x; ly = y;
    if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });
  root.addEventListener("mouseleave", function () { on = false; core.classList.remove("is-on"); });
  new MutationObserver(function () { spriteColor = ""; if (on) refreshSprite(); })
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
