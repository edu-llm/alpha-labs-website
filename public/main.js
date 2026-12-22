(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* demo tabs (home) */
  var tabs = [].slice.call(document.querySelectorAll('.demo [role="tab"]'));
  if (tabs.length) {
    var data = [
      { place: 'Nairobi, Kenya · English', s: "I don't get why 1/3 is bigger than 1/4. Four is bigger than three.", t: "Good question. Say your mum makes two chapatis the same size. She shares one between 3 children and the other between 4. Which group gets the bigger piece each?", lang: 'en', sl: 'Student, age 9' },
      { place: 'Monterrey, México · Español', s: 'No entiendo por qué 1/3 es más grande que 1/4. Cuatro es más que tres.', t: 'Buena pregunta. Imagina dos tortillas del mismo tamaño. Una se parte en 3 pedazos y la otra en 4. Si te toca un pedazo, ¿de cuál tortilla lo quieres?', lang: 'es', sl: 'Estudiante, 9 años' },
      { place: 'Austin, USA · English', s: "I don't get why 1/3 is bigger than 1/4. Four is bigger than three.", t: 'Good question. Picture two pizzas the same size. One is cut into 3 slices, the other into 4. If you could grab one slice, which pizza would you take it from?', lang: 'en', sl: 'Student, age 9' }
    ];
    var panel = document.getElementById('dp');
    var place = document.querySelector('[data-place]'), st = document.querySelector('[data-student]'), tu = document.querySelector('[data-tutor]');
    var lab = document.querySelector('.msg.s .lab');
    var show = function (i, focus) {
      var d = data[i];
      tabs.forEach(function (t, k) { var on = k === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
      panel.setAttribute('aria-labelledby', tabs[i].id);
      place.textContent = d.place; st.textContent = d.s; tu.textContent = d.t; lab.textContent = d.sl;
      st.lang = d.lang; tu.lang = d.lang;
      if (focus) tabs[i].focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length, k = i;
        if (e.key === 'ArrowRight') k = (i + 1) % n; else if (e.key === 'ArrowLeft') k = (i + n - 1) % n;
        else if (e.key === 'Home') k = 0; else if (e.key === 'End') k = n - 1; else return;
        e.preventDefault(); show(k, true);
      });
    });
  }

  /* one pause control for all auto-motion (globe, glows, greetings) */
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

  /* reveal on scroll */
  if (!reduce.matches && 'IntersectionObserver' in window) {
    var els = [].slice.call(document.querySelectorAll('.why .card, .problem .card, .build .card, .measure table, .everywhere .two'));
    els.forEach(function (e) { e.classList.add('reveal'); });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* hero globe: dot-matrix land on an orthographic sphere, canvas 2D */
  (function () {
    var orb = document.querySelector('.hero .orb');
    var hero = document.querySelector('.hero');
    if (!orb || !hero || !document.createElement('canvas').getContext) return;
    var LAND = [
      // North America
      "-168 66 -165 68.5 -156 71.3 -141 69.7 -128 70 -115 68.5 -108 68 -98 68 -90 68.5 -85 69.5 -82 67 -86 65 -88 64 -93 61 -94.5 59 -92 57 -85 55.5 -82 53 -79 51.5 -79 54.5 -77 58 -78 62.5 -73 62 -69 60 -65 59.5 -61 56 -57 53.5 -56 51.5 -60 50 -66 50 -70 47.5 -66 45 -67 44.5 -70 43.5 -70 41.8 -74 40.5 -76 37 -75.5 35 -78 33.8 -81 31.5 -80 27 -80 25.2 -81.5 25.8 -83 29 -85 29.7 -89 30 -90 29 -94 29.5 -97 27.5 -97.5 24 -97.5 21 -96 19 -94.5 18.2 -91 18.7 -90.5 21 -87 21.5 -87.5 18 -88.5 15.8 -84 15.5 -83 12 -83.5 10 -81 8.8 -79 9.5 -77.5 8.5 -78 7.5 -80 7.3 -83 8.2 -85.8 10 -87.5 13 -92 14.5 -95 16 -98 16 -101 17.5 -105 20 -105.5 22.5 -109 25.5 -112.5 29.5 -114.7 31.7 -117 32.5 -118.5 34 -120.6 34.5 -122.5 37.5 -124 40.3 -124.3 43 -124 46.5 -124.7 48.4 -127 50.5 -130 54 -133 57 -137 59 -141 60 -146 60.8 -151.5 59.5 -154 57.5 -158 56 -162 55 -165 54.5 -160 58.5 -162 60 -165 61.5 -166 64",
      "-114.7 31.7 -115 29.5 -112 26 -110 23 -109.5 23.2 -111 26 -113.5 29.5",
      "-73 78 -60 82 -30 83.5 -18 81 -20 74 -22 70 -32 68 -42 60 -48 61 -52 65 -54 69 -58 75.5 -68 76.5",
      "-80 73.5 -68 70 -62 66.5 -65 62.5 -72 64 -78 65 -74 68 -90 73",
      "-118 72 -105 73 -100 70 -110 68.5 -118 70",
      "-90 76.5 -70 77 -62 82 -80 83 -90 81",
      "-85 22 -80 23.2 -74 20.2 -78 20 -82 22.5",
      "-74.3 18.5 -72 19.9 -68.5 18.6 -71 17.8",
      "-59 47.6 -56 51.5 -53 47 -55 46.8",
      // South America
      "-77.5 8.5 -75.5 10.8 -72 12 -71 11 -68 10.6 -62 10.7 -60 8.5 -57 6 -52 5 -50 1.5 -48 -1 -44 -2.5 -39 -3 -35 -5.5 -35 -9 -37.5 -12.5 -39 -17 -41 -22 -45 -23.5 -48.5 -26 -49 -29 -52 -33 -54 -34.5 -58 -34.5 -57 -37 -62 -39 -65 -41 -65 -45 -67.5 -46.5 -66 -48 -69 -51 -68.5 -52.5 -71 -54 -74 -52 -75 -47 -73.5 -42 -73.5 -37 -71.6 -30 -70.3 -18.5 -76 -14 -79 -8 -81.2 -5 -80 -2 -80.5 0 -79 2 -77.5 4 -77.7 7",
      // Africa
      "-17 21 -16.5 24 -13 27.5 -10 29.5 -9.5 32 -6.5 34 -5.5 35.8 -2 35 3 36.8 10 37.3 11 35 10.2 33.5 15 32.5 20 32.8 20 31 25 31.8 32 31.3 32.5 30 33.5 27 35.5 23.5 37.5 18 39 15.5 43 12.5 44.5 10.5 51 11.8 51 10 48 5 44 1 41 -2 39.5 -5 39 -8.5 40.5 -11 40.5 -15 35 -19.5 35.5 -24 33 -26 32.5 -28.8 30 -31.5 27 -33.8 22 -34.2 18.4 -34.2 17.5 -30 15 -26.5 14 -22 12 -17 13.5 -12 12 -6 9 -1 9.5 3.5 7 4.4 4.5 6.2 1 6 -3 5 -7.5 4.4 -10 6 -13.5 9.5 -15 11.5 -16.8 13.5 -17.5 14.7 -16.5 19",
      "49.3 -12 50.4 -15.5 47.5 -25 44 -24.5 43.5 -20 44.5 -16",
      // Eurasia
      "-9 43 -9 37 -6 36.2 -2 36.7 0 38.5 3 42 3.5 43.3 6 43 8.5 44.3 10 44 12.5 41.8 16 38 18 40 16 41.5 12.5 44.5 13.5 45.7 15.5 44 19 42 19.5 40.5 21.5 38 23.5 37.5 24 40 26 40.8 27 40.3 26.5 38.5 28 36.8 31 36.8 34 36.2 36 36 35.8 34 34.8 32 34.3 31.3 32.5 29.9 34 27.8 35 28.3 38 24 39 21.5 42 16 43 13 45 12.8 48.5 14 52 16 55 17.5 57.5 19 59.8 22.5 58 23.6 56.5 25 56.3 26.3 54 24.2 51.5 24.5 50.8 25.5 50.5 26 48.5 28.8 48 30 49 30.2 50.5 29.5 51.5 27.8 54 26.5 56.2 27.2 57 25.8 61.5 25.2 66.5 25.4 68 23.7 70 21 72.8 19.5 73.5 16 75 12.5 77 8.2 78.2 8.8 80 10 80 13.5 80.3 15.5 82 17 85 19.5 87 21.5 89 22 91.5 22.5 92 20.5 94 18 94.5 16 97.5 16.5 98.5 13 98.5 10 99.2 7.5 100.3 6 101.5 3 103.5 1.5 103.7 1.3 104.2 2.5 103.4 3.5 102.2 6.2 100.5 7.5 100 10 99.2 12.5 100 13.5 102 12.2 103 10.8 105 8.7 106.8 10.4 108 11.5 109.4 12 109 15 106.5 18 105.7 19.5 107.5 21.2 108 21.6 110 21 111 21.5 114 22.3 117 23.2 119.5 25.5 121.8 28.5 121.5 31 120.8 32.5 119.5 34.5 121 37 118.8 37.2 118 39 121.5 39 121.8 40.8 124.5 40 126 37.5 126.5 34.5 129 35.2 129.5 36.5 129.7 40.5 131 42.7 135 43.8 138 47 140.5 50 141.5 53 140.5 54 138 56 143 59.3 150 59.5 155 59.2 156.5 61.5 160 61.8 163.5 59.8 162 57.8 160 54.5 156.7 51 158.5 53 162 57.7 163.5 59.8 165 61 170 60 173 62 177 62.5 179.5 65 185 67 190 66.2 185 69 180 68.8 170 70 160 69.5 150 71 142 72.8 131 71 128 73 113 73.8 110 76.5 105 77.5 100 76.5 95 76 87 75 80 73.5 73 72.5 69 73 72 68.5 68 68.5 66 70.5 60 69.5 55 68.5 45 68.5 41 67 34 66.7 33 69.3 30 70.5 25 71 18 69.7 14 67.5 12 65 8 63 5 61 5.5 58.8 8 58 8 57 8.2 55.5 8.8 54 8 53.5 5 53.2 4 52 3.5 51.3 1.7 50.9 1 49.8 -1.5 49.7 -1.5 48.7 -4.6 48.4 -4.5 47.8 -2.2 47.3 -1.2 46 -1.3 44.7 -1.8 43.4 -4 43.5 -8 43.7",
      // islands
      "-5.5 50 1.5 51 1.7 52.8 0 54 -1.5 55.8 -2 57.5 -3.5 58.6 -5 58.5 -6 56.5 -5 54.8 -3 54 -3 53.3 -4.7 52.5 -5.2 51.7 -3.5 51.2",
      "-10 51.8 -6 52 -6 54.5 -8 55.2 -10 54",
      "-24 65.5 -22 66.4 -15 66.3 -13.5 65 -18 63.4 -22.5 63.8",
      "130.8 33.9 132.5 35.5 136 36 137 37.3 139.5 38.8 140 40.5 141.5 41.2 142 39.5 141 37 140.7 35.7 138.8 34.6 136.8 34.6 135.2 33.6 133 34.2 131 33.9",
      "129.8 33.2 131.5 33.5 131.5 31.3 130.5 31 129.7 32.5",
      "140 41.5 141 45.4 145.5 43.5 143 42 141 42.5",
      "142 46 143.5 49 143 53 142.3 54 141.7 51",
      "120.2 22.5 121.8 25 121 25.2 120 23.5",
      "120 18.5 122.3 18.3 122 14 124 13 121 13.5 120 15.5",
      "122 7 125.5 9.5 126.5 7 125.5 5.8 123.5 7.5",
      "95.3 5.6 98 4 100.5 2 104 -1.5 106 -3 105.8 -5.8 103 -4.5 100.5 -1.5 98.5 1.5",
      "109 1.5 111 2 113 3.2 115 5 117 7 119 5 117.5 1 116.5 -3.5 114 -3.8 111 -3 110 -1.5 109 0",
      "105.2 -6.8 108 -6.3 111 -6.5 114.5 -7.8 114.5 -8.7 108 -7.8 106 -7.3",
      "119.5 0.5 120 1.5 125 1.5 121 -0.5 123 -1 122.5 -4 121 -3 120.5 -5.5 119.5 -5.5 119 -3",
      "131 -0.8 134 -0.8 138 -1.7 141 -2.6 145 -4.5 147.5 -6 147.5 -8 150.5 -10.5 147 -10 144 -7.8 141 -9.2 138 -8.3 138 -6 135 -4.5 133 -4 132 -2.5",
      "79.8 9.8 81.8 7.5 81 6 80 6.5 79.8 8.5",
      "52 71 57 70.7 68 76.7 61 76.2 53 73.5",
      // Australasia
      "113.5 -22 114 -26 115 -30 115 -34 118 -35 123.5 -34 126 -32.3 131 -31.5 134 -32.7 137.7 -33.3 138 -35 140 -37.8 144 -38.5 147 -38.3 150 -37.3 151.3 -33.8 153.2 -30 153 -26 150.8 -22.8 148.5 -20.3 146 -18.5 145.3 -15 143.5 -14 142.5 -10.8 141.5 -13 141.3 -17 139.5 -17.5 136.8 -15.5 135.5 -15 136.8 -12.2 132.5 -11.3 130 -12.5 129.5 -15 127 -14 125 -15 123 -17 122 -18 119 -20 116 -21",
      "144.7 -40.7 148.3 -41 148 -43.2 146 -43.6 145 -42",
      "172.7 -34.4 175.5 -37 178.5 -37.7 176.8 -39.5 175 -41.6 174.8 -39.5 173.8 -39.2 174.5 -37.5",
      "172.7 -40.6 174.3 -41.7 172.7 -43.8 171 -44.5 169 -46.6 166.5 -46 168 -44 170 -43 171.5 -41.8"
    ];
    var WATER = [
      "28 41.5 28.5 43.5 30 45.5 33.5 46 35 45 37.5 47 39 47 41.5 42 41.5 41.5 36 41.5 31 41.2",
      "47 45 50 46.5 53 46.7 53.5 42 53 40 54 37 50 37 49 39.5 48 41.5 47 43",
      "10.5 55 10 56.5 12 56.5 16 58 17 61 21.5 63 25.3 65.5 25.5 63.5 21.5 60.5 23 59.7 30 60 23.5 57.5 21 56 21 54.5 14 54 12 54.2",
      "9.5 57.7 11 59 12.2 57.5 12.6 56 11 55.5 10.3 56.5 10.5 57.7"
    ];
    function parse(s) { var n = s.split(' ').map(Number), p = []; for (var i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]); return p; }
    var landP = LAND.map(parse), waterP = WATER.map(parse);
    function inside(x, y, poly) {
      var c = false;
      for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
      }
      return c;
    }
    function anyIn(x, y, set) {
      for (var i = 0; i < set.length; i++) if (inside(x, y, set[i]) || inside(x + 360, y, set[i])) return true;
      return false;
    }
    var D2R = Math.PI / 180, pts = [], STEP = 1.1;
    for (var lat = 82; lat > -58; lat -= STEP) {
      var n = Math.max(1, Math.round(360 / STEP * Math.cos(lat * D2R))), dl = 360 / n;
      for (var k = 0; k < n; k++) {
        var lon = -180 + k * dl + dl / 2;
        if (anyIn(lon, lat, landP) && !anyIn(lon, lat, waterP)) {
          var la = lat * D2R, lo = lon * D2R;
          pts.push([Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]);
        }
      }
    }
    var lines = [], i, j;
    for (i = -180; i < 180; i += 30) { var m = []; for (j = -80; j <= 80; j += 4) { m.push([Math.cos(j * D2R) * Math.sin(i * D2R), Math.sin(j * D2R), Math.cos(j * D2R) * Math.cos(i * D2R)]); } lines.push(m); }
    for (j = -60; j <= 60; j += 30) { var p = []; for (i = -180; i <= 180; i += 4) { p.push([Math.cos(j * D2R) * Math.sin(i * D2R), Math.sin(j * D2R), Math.cos(j * D2R) * Math.cos(i * D2R)]); } lines.push(p); }

    var cv = document.createElement('canvas');
    cv.className = 'globe';
    cv.setAttribute('aria-hidden', 'true');
    orb.insertBefore(cv, orb.firstChild);
    var ctx = cv.getContext('2d');
    var TILT = 20 * D2R, ct = Math.cos(TILT), st = Math.sin(TILT);
    var W = 0, H = 0, R = 0, dpr = 1, ang = -0.45, last = 0, raf = 0, visible = true;

    function size() {
      var w = cv.clientWidth, h = cv.clientHeight;
      if (!w || !h) return false;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = w; H = h; R = w / 2;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      return true;
    }
    function proj(v, ca, sa) {
      var x = v[0] * ca + v[2] * sa, z = -v[0] * sa + v[2] * ca, y = v[1];
      var y2 = y * ct - z * st, z2 = y * st + z * ct;
      return [x, y2, z2];
    }
    function draw() {
      if (!W && !size()) return;
      var ca = Math.cos(ang), sa = Math.sin(ang), cx = W / 2, cy = R;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var g = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.02);
      g.addColorStop(0, 'rgba(61,77,255,0)'); g.addColorStop(0.9, 'rgba(61,77,255,.16)'); g.addColorStop(1, 'rgba(142,162,255,.32)');
      var b = ctx.createRadialGradient(cx, cy - R * 0.5, R * 0.1, cx, cy, R);
      b.addColorStop(0, 'rgba(40,55,190,.20)'); b.addColorStop(1, 'rgba(5,7,13,.0)');
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = b; ctx.fill(); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R - 0.5, 0, 7); ctx.strokeStyle = 'rgba(170,185,255,.5)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(142,162,255,.2)';
      ctx.beginPath();
      for (var a = 0; a < lines.length; a++) {
        var on = false, L = lines[a];
        for (var q = 0; q < L.length; q++) {
          var r = proj(L[q], ca, sa);
          if (r[2] > 0) { var X = cx + r[0] * R, Y = cy - r[1] * R; if (on) ctx.lineTo(X, Y); else { ctx.moveTo(X, Y); on = true; } } else on = false;
        }
      }
      ctx.stroke();
      ctx.fillStyle = '#8ea2ff';
      var s = Math.max(1.4, R / 560);
      for (var d = 0; d < pts.length; d++) {
        var t = proj(pts[d], ca, sa), z = t[2];
        if (z <= 0.02) continue;
        var Yd = cy - t[1] * R;
        if (Yd > H + 4) continue;
        ctx.globalAlpha = 0.25 + 0.75 * Math.pow(z, 0.7);
        var sz = s * (0.7 + 0.6 * z);
        ctx.fillRect(cx + t[0] * R - sz / 2, Yd - sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
    }
    function frame(t) {
      raf = 0;
      if (!visible || document.hidden || root.classList.contains('paused')) { last = 0; return; }
      if (last) ang += (t - last) / 1000 * (2 * Math.PI / 80);
      last = t;
      draw();
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (reduce.matches || raf || !visible || document.hidden || root.classList.contains('paused')) return;
      last = 0; raf = requestAnimationFrame(frame);
    }
    draw();
    window.addEventListener('resize', function () { W = 0; draw(); });
    if (window.ResizeObserver) new ResizeObserver(function () { W = 0; draw(); }).observe(cv);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); }).observe(hero);
    document.addEventListener('visibilitychange', start);
    pbs.forEach(function (x) { x.addEventListener('click', function () { setTimeout(start, 0); }); });
    reduce.addEventListener && reduce.addEventListener('change', function () { draw(); start(); });
    start();
  })();
})();
