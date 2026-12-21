/* The Art of Adornment · l'atlas de la une.
   Rétablit l'atlas validé avec Laura-Rachel le 17 décembre (148 lieux, Atlas en italique et sa phrase, les époques,
   l'index des lieux, la date en tête de fiche, la règle du temps, « Voir de près », les planètes, les dessins des lieux).
   Il vit dans sa propre page (atlas/), montrée dans un cadre à la place du globe des quinze lieux du 15 décembre.
   ?atlas=15 remontre l'ancien globe (globe.js), pour comparer. */
(function () {
  'use strict';
  var DIR = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/', Q = '?v=1950';
  if (/[?&]atlas=15\b/.test(location.search)) { var g = document.createElement('script'); g.src = DIR + 'globe.js?v=1250'; document.head.appendChild(g); return; }
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver || !window.postMessage) return;
  var host = B.host, box, hd, fr, io, lang = '', on = false;
  function L() { return B.lang ? B.lang() : 'en'; }
  function make() {
    if (!document.getElementById('at-une-css')) { var s = document.createElement('style'); s.id = 'at-une-css'; s.textContent = '.tg.tg-at{position:relative;margin:0 0 34px}.tg-at .at-hd{position:relative;padding:calc(var(--at-fs,238px)*.16) 0 0;margin:0 0 calc(var(--at-fs,238px)*-.12);pointer-events:none}.tg-at iframe{position:relative;z-index:1}.tg-at .at-mj{display:flex;justify-content:space-between;margin:0;font:400 var(--at-fs,238px)/.8 "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;color:var(--at-c,#D0BB96);letter-spacing:0}.tg-at .at-mj i{font-style:normal}.tg-at iframe{display:block;width:100%;height:1300px;border:0;background:transparent}@media (max-width:560px){.tg.tg-at{margin-bottom:26px}}'; document.head.appendChild(s); }
    box = document.createElement('div'); box.className = 'tg tg-at'; box.id = 'atlas';
    /* 21 décembre (Laura-Rachel) : « Atlas » s'écrit comme les titres des rubriques, en grandes capitales sur toute la largeur */
    hd = document.createElement('div'); hd.className = 'at-hd'; hd.innerHTML = '<h2 class="at-mj" aria-label="Atlas"></h2>'; box.appendChild(hd);
    fr = document.createElement('iframe'); fr.title = 'Atlas'; fr.setAttribute('loading', 'lazy'); fr.setAttribute('allowtransparency', 'true'); box.appendChild(fr);
    if (window.IntersectionObserver) { io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) load(); }, { rootMargin: '1200px 0px' }); io.observe(box); } else load();
  }
  function load() { if (on) return; on = true; if (io) { io.disconnect(); io = null; } var xp = (location.search.match(/[?&](ep|rg|al)=[0-9a-z]+/g) || []).map(function (x) { return x.slice(1); }).join('&'); fr.src = DIR + 'atlas/?une=1&v=2110' + (xp ? '&' + xp : ''); fr.addEventListener('load', langue); }
  function langue() { if (fr && fr.contentWindow) fr.contentWindow.postMessage({ taoaAtlas: 'l', l: L() }, location.origin); }
  window.addEventListener('message', function (ev) {
    if (ev.origin !== location.origin || !fr || ev.source !== fr.contentWindow || !ev.data) return;
    var d = ev.data;
    if (d.taoaAtlas === 'h' && d.h > 200) { var v = d.h + 'px'; if (fr.style.height !== v) fr.style.height = v; }
    if (d.taoaAtlas === 'e' && /^[a-z0-9-]{1,80}$/.test(d.slug)) { var t = document.createElement('a'); t.href = DIR + d.slug; t.dataset.slug = d.slug; t.style.display = 'none'; host.appendChild(t); t.click(); if (t.parentNode) t.parentNode.removeChild(t); }
  });
  /* la une se recompose à chaque changement de langue et à chaque retour d'un essai : le cadre, gardé entier, y reprend sa place */
  function ensure() {
    var ct = host.querySelector('.pv-ct'); if (!ct || ct.querySelector('.pv-ar')) return; var rs = ct.querySelectorAll('.pv-rs'); if (rs.length < 3) return;
    if (!box) make();
    var ok = false; for (var n = rs[2].nextElementSibling; n && !n.classList.contains('pv-rs'); n = n.nextElementSibling) if (n === box) { ok = true; break; }
    if (!ok) rs[2].parentNode.insertBefore(box, rs[2].nextSibling);
    var l = L(); if (l !== lang) { lang = l; if (on) langue(); }
    titre();
  }
  /* le titre prend la taille et la couleur d'un titre de rubrique d'une ligne (Gemmes, Marchés) */
  var TT = { fr: 'Atlas', en: 'Atlas', it: 'Atlante', zh: '地图集' };
  function titre() {
    if (!hd) return; var h = hd.firstChild, w = TT[L()] || 'Atlas', up = w.toLocaleUpperCase(L());
    if (h.dataset.w !== w) { h.dataset.w = w; h.setAttribute('aria-label', w); h.innerHTML = up.split('').map(function (c) { return '<i>' + c + '</i>'; }).join(''); }
    var m = host.querySelector('.n-rk .mj.n1') || host.querySelector('.n-rk .mj'); if (!m) return; var fs = getComputedStyle(m).fontSize;
    if (box.style.getPropertyValue('--at-fs') !== fs) box.style.setProperty('--at-fs', fs);
  }
  window.addEventListener('resize', function () { setTimeout(titre, 300); });
  new MutationObserver(ensure).observe(host, { childList: true, subtree: true }); ensure();
})();
