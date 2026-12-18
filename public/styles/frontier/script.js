(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* demo tabs */
  var data = [
    { place: 'Nairobi, Kenya · English', s: "I don't get why 1/3 is bigger than 1/4. Four is bigger than three.", t: "Good question. Say your mum makes two chapatis the same size. She shares one between 3 children and the other between 4. Which group gets the bigger piece each?", lang: 'en', sl: 'Student, age 9' },
    { place: 'Monterrey, México · Español', s: 'No entiendo por qué 1/3 es más grande que 1/4. Cuatro es más que tres.', t: 'Buena pregunta. Imagina dos tortillas del mismo tamaño. Una se parte en 3 pedazos y la otra en 4. Si te toca un pedazo, ¿de cuál tortilla lo quieres?', lang: 'es', sl: 'Estudiante, 9 años' },
    { place: 'Austin, USA · English', s: "I don't get why 1/3 is bigger than 1/4. Four is bigger than three.", t: 'Good question. Picture two pizzas the same size. One is cut into 3 slices, the other into 4. If you could grab one slice, which pizza would you take it from?', lang: 'en', sl: 'Student, age 9' }
  ];
  var tabs = [].slice.call(document.querySelectorAll('[role="tab"]'));
  var panel = document.getElementById('dp');
  var place = document.querySelector('[data-place]'), st = document.querySelector('[data-student]'), tu = document.querySelector('[data-tutor]');
  var lab = document.querySelector('.msg.s .lab');
  function show(i, focus) {
    var d = data[i];
    tabs.forEach(function (t, k) { var on = k === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tabs[i].id);
    place.textContent = d.place; st.textContent = d.s; tu.textContent = d.t; lab.textContent = d.sl;
    st.lang = d.lang; tu.lang = d.lang;
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(i); });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length, k = i;
      if (e.key === 'ArrowRight') k = (i + 1) % n; else if (e.key === 'ArrowLeft') k = (i + n - 1) % n;
      else if (e.key === 'Home') k = 0; else if (e.key === 'End') k = n - 1; else return;
      e.preventDefault(); show(k, true);
    });
  });

  /* pause (orb + marquee) */
  var pbs = [].slice.call(document.querySelectorAll('[data-pause]'));
  pbs.forEach(function (b) {
    b.addEventListener('click', function () {
      var p = root.classList.toggle('paused');
      pbs.forEach(function (x) { x.setAttribute('aria-pressed', p); x.textContent = p ? 'Play animation' : 'Pause animation'; });
    });
  });

  /* card hover light */
  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.card, .step');
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* pinned how-it-works */
  var pin = document.querySelector('[data-pin]');
  var steps = [].slice.call(document.querySelectorAll('.step')), rail = [].slice.call(document.querySelectorAll('.rail li'));
  var mq = window.matchMedia('(min-width:900px) and (prefers-reduced-motion: no-preference)');
  var cur = 0, tick = false;
  function setStep(i) {
    if (i === cur) return; cur = i;
    steps.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    rail.forEach(function (s, k) { s.classList.toggle('on', k === i); });
  }
  function onScroll() {
    tick = false;
    if (!pin) return;
    if (!mq.matches) { steps.forEach(function (s) { s.classList.add('on'); }); cur = -1; return; }
    if (cur === -1) { cur = 0; steps.forEach(function (s, k) { s.classList.toggle('on', k === 0); }); }
    var r = pin.getBoundingClientRect(), span = pin.offsetHeight - window.innerHeight;
    var p = Math.max(0, Math.min(0.9999, -r.top / span));
    setStep(Math.floor(p * steps.length));
  }
  function req() { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  if (mq.addEventListener) mq.addEventListener('change', req);
  onScroll();

  /* reveal on scroll */
  if (!reduce.matches && 'IntersectionObserver' in window) {
    var els = [].slice.call(document.querySelectorAll('.why .card, .problem .card, .build .card, .measure table, .everywhere .two'));
    els.forEach(function (e) { e.classList.add('reveal'); });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
})();
