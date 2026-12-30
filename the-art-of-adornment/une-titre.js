/* une-titre.js : la une au téléphone, « Le titre en grand » (choix du 30 décembre 2026). La référence de l'œuvre est recopiée sous le tableau, sur le papier.
   Styles : une-titre.css. ?tu=0 rend l'ancienne présentation. */
(function () {
  var host = document.getElementById('host'), root = document.documentElement; if (!host || /[?&]tu=0/.test(location.search)) return;
  root.classList.add('tu-3');
  var cr = null, att = 0;
  function mes() {
    var hr = host.querySelector('.hr.hr-f'), c = hr && hr.querySelector('.hr-c'); if (!c) return;
    if (!cr || !cr.isConnected || cr.previousSibling !== hr) { if (cr) cr.remove(); cr = document.createElement('p'); cr.className = 'tu-cr'; hr.parentNode.insertBefore(cr, hr.nextSibling); }
    if (cr.textContent !== c.textContent) cr.textContent = c.textContent;
    /* un titre long prend un corps plus petit, pour ne pas monter jusqu'au nom de la rubrique */
    [].forEach.call(hr.querySelectorAll('.hr-h'), function (h) { var l = h.textContent.length > 30; if (h.classList.contains('tu-l') !== l) h.classList.toggle('tu-l', l); });
  }
  function plus_tard() { if (att) return; att = requestAnimationFrame(function () { att = 0; mes(); }); }
  new MutationObserver(plus_tard).observe(host, { childList: true, subtree: true, characterData: true, attributes: false });
  addEventListener('une-tableau', function () { setTimeout(mes, 60); setTimeout(mes, 700); }); mes();
})();
