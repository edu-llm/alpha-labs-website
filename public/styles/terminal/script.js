(function () {
  'use strict';
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- digit rain ---- */
  var cv = document.getElementById('rain'), btn = document.getElementById('rain-toggle');
  var ctx = cv.getContext('2d'), FS = 16, cols = [], running = false, userOff = false, last = 0, raf = 0;
  var BG = '#0b0f14';
  function size() {
    cv.width = window.innerWidth; cv.height = window.innerHeight;
    var n = Math.ceil(cv.width / FS); cols = [];
    for (var i = 0; i < n; i++) cols.push(Math.floor(Math.random() * -40 + Math.random() * cv.height / FS));
    ctx.fillStyle = BG; ctx.fillRect(0, 0, cv.width, cv.height);
    if (mqReduce.matches) staticFrame();
  }
  function ch() { return Math.random() < .5 ? '0' : '1'; }
  ctx.font = FS + 'px "JetBrains Mono", monospace';
  function staticFrame() {
    ctx.fillStyle = BG; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.font = FS + 'px "JetBrains Mono", monospace';
    for (var x = 0; x < cols.length; x++) {
      var len = 6 + (x * 7) % 14, y0 = (x * 53) % Math.ceil(cv.height / FS);
      for (var k = 0; k < len; k++) {
        ctx.fillStyle = 'rgba(126,231,135,' + (0.16 * (1 - k / len)).toFixed(3) + ')';
        ctx.fillText(ch(), x * FS, (y0 - k) * FS);
      }
    }
  }
  function frame(t) {
    raf = 0; if (!running) return;
    raf = requestAnimationFrame(frame);
    if (t - last < 110) return; last = t;
    ctx.fillStyle = 'rgba(11,15,20,0.09)'; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.font = FS + 'px "JetBrains Mono", monospace';
    for (var i = 0; i < cols.length; i++) {
      var y = cols[i] * FS;
      if (y > 0) { ctx.fillStyle = 'rgba(126,231,135,0.3)'; ctx.fillText(ch(), i * FS, y); }
      if (y > cv.height && Math.random() > 0.975) cols[i] = 0; else cols[i]++;
    }
  }
  function start() { if (running || mqReduce.matches || userOff || document.hidden) return; running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  size();
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 200); });
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  if (btn) btn.addEventListener('click', function () {
    userOff = !userOff; btn.setAttribute('aria-pressed', String(userOff)); btn.textContent = userOff ? 'rain: off' : 'rain: on';
    userOff ? stop() : start();
  });
  if (mqReduce.addEventListener) mqReduce.addEventListener('change', function () { if (mqReduce.matches) { stop(); staticFrame(); } else { size(); start(); } });
  start();

  /* ---- typed commands ---- */
  function typeInto(el, done) {
    el.classList.add('go');
    var full = el.textContent;
    var ps = el.querySelector('.ps');
    var html = el.innerHTML;
    var nodes = [];
    // keep inline markup: type plain text of everything after the prompt, then restore markup
    var plain = full.replace(/^\$\s*/, '');
    var sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = full;
    var vis = document.createElement('span'); vis.setAttribute('aria-hidden', 'true');
    el.textContent = ''; el.appendChild(sr);
    var p = document.createElement('span'); p.className = 'ps'; p.textContent = '$'; p.setAttribute('aria-hidden', 'true');
    vis.appendChild(p); vis.appendChild(document.createTextNode(' ')); var tx = document.createTextNode(''); vis.appendChild(tx);
    el.appendChild(vis); el.classList.add('typing');
    var i = 0, speed = plain.length > 40 ? 16 : 38;
    (function step() {
      i++; tx.nodeValue = plain.slice(0, i);
      if (i < plain.length) setTimeout(step, speed);
      else { el.classList.remove('typing'); el.innerHTML = html; if (done) done(); }
    })();
  }
  var cmds = [].slice.call(document.querySelectorAll('.cmd[data-type]'));
  if (!mqReduce.matches) {
    var hero = document.querySelector('.hero .out');
    var first = cmds[0];
    var failsafe = setTimeout(function () { if (hero) hero.classList.add('shown'); }, 4000);
    if (first) setTimeout(function () { typeInto(first, function () { clearTimeout(failsafe); if (hero) hero.classList.add('shown'); }); }, 350);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); typeInto(e.target); } });
      }, { rootMargin: '0px 0px -25% 0px' });
      cmds.slice(1).forEach(function (c) { io.observe(c); });
    } else cmds.forEach(function (c) { c.classList.add('go'); });
  }

  /* ---- tabs ---- */
  var tabs = [].slice.call(document.querySelectorAll('[role="tab"]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
  function select(i, focus) {
    tabs.forEach(function (t, k) {
      var on = k === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; panels[k].hidden = !on;
    });
    if (focus) tabs[i].focus();
  }
  panels.forEach(function (p, k) { p.hidden = k !== 0; });
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i); });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length, k = i;
      if (e.key === 'ArrowRight') k = (i + 1) % n; else if (e.key === 'ArrowLeft') k = (i + n - 1) % n;
      else if (e.key === 'Home') k = 0; else if (e.key === 'End') k = n - 1; else return;
      e.preventDefault(); select(k, true);
    });
  });
})();
