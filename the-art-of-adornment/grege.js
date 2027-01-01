/* à l'essai (?gr=1 ou 2) : la barre du Fil des âges, dans son cadre, prend le grège. Voir grege.css */
(function () {
  var n = (document.documentElement.className.match(/\bgr-([12])\b/) || [])[1]; if (!n) return;
  var U = '#D7CEBF', C = n === '1' ? U : 'linear-gradient(180deg,rgba(215,206,191,.66),rgba(215,206,191,.82) var(--mo),#DDD5C7 calc(var(--mo) + 1px),#D7CEBF)';
  function pose() {
    var t = document.querySelector('.pv-ct>.tf'), f = t && t.querySelector('iframe'), d; try { d = f && f.contentDocument; } catch (e) { return; }
    if (!d || !d.head) return;
    if (!d.getElementById('gr-b')) {
      var s = d.createElement('style'); s.id = 'gr-b';
      s.textContent = 'html.vt .dhv,html.vt.lo[data-dh="8"] .dhv{background:' + C + '!important}' + (n === '1' ? 'html{background:linear-gradient(transparent var(--gp,100%),' + U + ' 0) fixed!important}@media(max-width:760px){html.vt .dhv{background:none!important;box-shadow:none!important}html.vt .dhv::after,html.vt .dhv::before,html.vt .dhv .vt-c{display:none!important}}' : '');
      d.head.appendChild(s);
    }
    if (n === '1') {
      var z = d.querySelector('.zst'), T = t.getBoundingClientRect(), F = f.getBoundingClientRect(), k = t.offsetHeight ? T.height / t.offsetHeight : 1;
      if (z) d.documentElement.style.setProperty('--gp', z.getBoundingClientRect().bottom + 'px');
      t.style.setProperty('--gh', (F.top - T.top) / k + 'px'); t.style.setProperty('--gb', Math.max(0, (T.bottom - F.bottom) / k) + 60 + 'px');
    }
  }
  setInterval(pose, 700);
})();
