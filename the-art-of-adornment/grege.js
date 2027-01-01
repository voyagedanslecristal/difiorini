/* à l'essai (?gr=1 ou 2) : la barre du Fil des âges, dans son cadre, prend le grège. Voir grege.css */
(function () {
  var n = (document.documentElement.className.match(/\bgr-([12])\b/) || [])[1]; if (!n) return;
  var C = n === '1' ? '#D7CEBF' : 'linear-gradient(180deg,rgba(215,206,191,.66),rgba(215,206,191,.82) var(--mo),#DDD5C7 calc(var(--mo) + 1px),#D7CEBF)';
  function pose() {
    var f = document.querySelector('.tf iframe'), d; try { d = f && f.contentDocument; } catch (e) { return; }
    if (!d || !d.head || d.getElementById('gr-b')) return;
    var s = d.createElement('style'); s.id = 'gr-b'; s.textContent = 'html.vt .dhv,html.vt.lo[data-dh="8"] .dhv{background:' + C + '!important}' + (n === '1' ? '@media(max-width:760px){html.vt .dhv{box-shadow:none!important}html.vt .dhv::after,html.vt .dhv::before,html.vt .dhv .vt-c{display:none!important}}' : ''); d.head.appendChild(s);
  }
  setInterval(pose, 700);
})();
