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

  var tabs = demo.querySelectorAll("[data-locale]");
  var place = demo.querySelector("[data-place]");
  var student = demo.querySelector("[data-student]");
  var tutor = demo.querySelector("[data-tutor]");

  function show(key) {
    var ex = examples[key];
    place.textContent = ex.place;
    student.textContent = ex.student;
    tutor.textContent = ex.tutor;
    tabs.forEach(function (t) {
      t.setAttribute("aria-selected", t.dataset.locale === key ? "true" : "false");
    });
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () { show(t.dataset.locale); });
  });
  show("nairobi");
})();
