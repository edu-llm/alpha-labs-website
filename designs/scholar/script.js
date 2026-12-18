(function () {
  "use strict";
  var de = document.documentElement;
  de.classList.add("js");
  var anim = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
  /* demo tabs */
  var ex = {
    nairobi: { place: "Nairobi, Kenya · English", lang: "en",
      student: "I don’t get why 1/3 is bigger than 1/4. Four is bigger than three.",
      tutor: "Good question. Say your mum makes two chapatis the same size. She shares one between 3 children and the other between 4. Which group gets the bigger piece each?" },
    monterrey: { place: "Monterrey, México · Español", lang: "es",
      student: "No entiendo por qué 1/3 es más grande que 1/4. Cuatro es más que tres.",
      tutor: "Buena pregunta. Imagina dos tortillas del mismo tamaño. Una se parte en 3 pedazos y la otra en 4. Si te toca un pedazo, ¿de cuál tortilla lo quieres?" },
    austin: { place: "Austin, USA · English", lang: "en",
      student: "I don’t get why 1/3 is bigger than 1/4. Four is bigger than three.",
      tutor: "Good question. Picture two pizzas the same size. One is cut into 3 slices, the other into 4. If you could grab one slice, which pizza would you take it from?" }
  };
  var demo = document.querySelector("[data-demo]");
  if (demo) {
    var tabs = [].slice.call(demo.querySelectorAll("[role=tab]"));
    var panel = demo.querySelector("[role=tabpanel]");
    var show = function (k, focus) {
      var d = ex[k];
      tabs.forEach(function (t) {
        var on = t.getAttribute("data-locale") === k;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        if (on) { panel.setAttribute("aria-labelledby", t.id); if (focus) t.focus(); }
      });
      demo.querySelector("[data-place]").textContent = d.place;
      var s = demo.querySelector("[data-student]"), t2 = demo.querySelector("[data-tutor]");
      s.textContent = d.student; t2.textContent = d.tutor;
      s.lang = d.lang; t2.lang = d.lang;
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { show(t.getAttribute("data-locale")); });
      t.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") n = (i + tabs.length - 1) % tabs.length;
        else if (e.key === "Home") n = 0; else if (e.key === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); show(tabs[n].getAttribute("data-locale"), true); }
      });
    });
  }

  if (!anim || !("IntersectionObserver" in window)) return;
  de.classList.add("anim");

  /* reading progress hairline */
  var bar = document.querySelector(".progress span");
  var ticking = false;
  function upd() {
    var h = de.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ")";
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();

  /* numerals slide in, sidenotes fade in */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.25 });
  [].forEach.call(document.querySelectorAll(".reveal"), function (el) { io.observe(el); });
})();
