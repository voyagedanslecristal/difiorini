/* le fond grège du Fil des âges : derrière son titre, et dans son cadre sous la barre. Voir grege.css */
(function () {
  if (!document.documentElement.classList.contains('gr')) return;
  var U = '#D7CEBF';
  function pose() {
    document.querySelectorAll('.pv-ct>:is(.up-pi,.tg-at,.iv,.nv.bz-nv).gp-cq').forEach(function (e) { if (e.querySelector(':scope>.gr-f')) return; var g = document.createElement('div'); g.className = 'gr-f'; g.setAttribute('aria-hidden', 'true'); e.insertBefore(g, e.firstChild); });
    var t = document.querySelector('.pv-ct>.tf'), f = t && t.querySelector('iframe'), d; try { d = f && f.contentDocument; } catch (e) { return; }
    if (!d || !d.head) return;
    if (!d.getElementById('gr-b')) {
      var s = d.createElement('style'); s.id = 'gr-b';
      s.textContent = 'html.vt .dhv,html.vt.lo[data-dh="8"] .dhv{background:' + U + '!important}' + 'html{background:linear-gradient(transparent var(--gp,100%),' + U + ' 0) fixed!important}@media(max-width:760px){html.vt .dhv{background:none!important;box-shadow:none!important}html.vt .dhv::after,html.vt .dhv::before,html.vt .dhv .vt-c{display:none!important}}';
      d.head.appendChild(s);
    }
    {
      var z = d.querySelector('.zst'), T = t.getBoundingClientRect(), F = f.getBoundingClientRect(), k = t.offsetHeight ? T.height / t.offsetHeight : 1;
      if (z) d.documentElement.style.setProperty('--gp', z.getBoundingClientRect().bottom + 'px');
      t.style.setProperty('--gh', (F.top - T.top) / k + 'px'); t.style.setProperty('--gb', Math.max(0, (T.bottom - F.bottom) / k) + 60 + 'px');
    }
  }
  setInterval(pose, 700);
})();
