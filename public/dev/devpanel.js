// Local-only design panel (loaded by main.js on localhost / 127.0.0.1 only).
(function () {
  var KEY = "alpha-labs-dev";
  var h = document.documentElement;
  var THEMES = [["lab", "Lab"], ["editorial", "Editorial"], ["classroom", "Classroom"], ["midnight", "Midnight"]];
  var FX = [["reveal", "Scroll reveals"], ["transitions", "Page transitions"], ["story", "Scrollytelling"], ["count", "Count-up stats"], ["glow", "Cursor glow"]];

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save() {
    var st = { theme: h.getAttribute("data-theme") || "lab", fx: {}, reduce: h.classList.contains("reduce-motion") };
    FX.forEach(function (f) { st.fx[f[0]] = h.classList.contains("fx-" + f[0]); });
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function row(type, name, value, text, checked, onchange) {
    var i = el("input", { type: type, name: name, value: value });
    i.checked = checked;
    i.addEventListener("change", function () { onchange(i); save(); });
    return el("label", {}, [i, text]);
  }

  var cur = h.getAttribute("data-theme") || "lab";
  var themeSet = el("fieldset", {}, [el("legend", {}, ["Theme"])]);
  THEMES.forEach(function (t) {
    themeSet.appendChild(row("radio", "dp-theme", t[0], t[1], cur === t[0], function () { h.setAttribute("data-theme", t[0]); }));
  });
  var fxSet = el("fieldset", {}, [el("legend", {}, ["Effects"])]);
  FX.forEach(function (f) {
    fxSet.appendChild(row("checkbox", "dp-fx", f[0], f[1], h.classList.contains("fx-" + f[0]), function (i) { h.classList.toggle("fx-" + f[0], i.checked); }));
  });
  var rmSet = el("fieldset", {}, [row("checkbox", "dp-rm", "rm", "Simulate reduced motion", h.classList.contains("reduce-motion"), function (i) { h.classList.toggle("reduce-motion", i.checked); })]);

  var body = el("div", { class: "dp-body", id: "dp-body", hidden: "" }, [themeSet, fxSet, rmSet, el("p", { class: "dp-note" }, [el("a", { href: location.port === "8788" ? "/styles/" : "http://localhost:8788/styles/" }, ["Styles"]), " (design directions)"]), el("p", { class: "dp-note" }, ["Local only. Not deployed."])]);
  var toggle = el("button", { type: "button", class: "dp-toggle", "aria-expanded": "false", "aria-controls": "dp-body" }, ["Design"]);
  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    body.hidden = !open;
  });
  body.addEventListener("keydown", function (e) { if (e.key === "Escape") { toggle.click(); toggle.focus(); } });
  var panel = el("aside", { class: "dp", "aria-label": "Design dev panel" }, [body, toggle]);
  document.body.appendChild(panel);
  if (!load().theme) save();
})();
