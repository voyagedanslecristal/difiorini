/* une-titre.js : essais du titre de la une au téléphone (?tu=1 à 3). Styles : une-titre.css. */
(function () {
  var m = /[?&]tu=([1-3])/.exec(location.search), host = document.getElementById('host'), root = document.documentElement; if (!m || !host) return;
  root.classList.add('tu-' + m[1]);
  var cr = null;
  function mes() {
    var hr = host.querySelector('.hr.hr-f'); if (!hr) return;
    var b = hr.querySelector('.hr-b'), c = hr.querySelector('.hr-c');
    if (m[1] === '2' && b) hr.style.setProperty('--tu-h', b.offsetHeight + 'px');
    if (m[1] === '3' && c) {
      if (!cr || !cr.isConnected) { cr = document.createElement('p'); cr.className = 'tu-cr'; hr.parentNode.insertBefore(cr, hr.nextSibling); }
      if (cr.textContent !== c.textContent) cr.textContent = c.textContent;
    }
  }
  var att = 0; function plus_tard() { if (att) return; att = requestAnimationFrame(function () { att = 0; mes(); }); }
  new MutationObserver(plus_tard).observe(host, { childList: true, subtree: true, characterData: true });
  addEventListener('resize', plus_tard); addEventListener('une-tableau', function () { setTimeout(mes, 60); setTimeout(mes, 700); }); mes();
})();
