/* Voyage et Cabinet hors des rubriques : essais ?vl=4, 5, 6 (voir volantes.css) */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]vl=([456])/) || [])[1], H = document.documentElement, B = window.TAOA; if (!V || !B || !B.host) return; H.classList.add('vl' + V);
  function el(s) { return B.host.querySelector('.pv-ct ' + s); }
  function pas() {
    requestAnimationFrame(pas); var t = el('.vtb'), c = el('.vit'); if (!t || !c) return; var ih = innerHeight, n = t.parentNode, k = n.getBoundingClientRect().width / n.offsetWidth || 1, h0 = innerWidth < 760 ? 52 : 48, y = n.getBoundingClientRect().top, hT = t.offsetHeight * k, yc = y + c.offsetTop * k;
    if (V === '4') {
      /* immobiles sous la feuille qui se lève : on annule le défilement tant qu'elle n'est pas partie, et l'on découpe ce qu'elle couvre encore */
      [[t, y, h0], [c, y + hT, h0]].forEach(function (a) { var d = Math.max(0, Math.min(ih, a[1]) - a[2]), on = d > 0; a[0].style.transform = on ? 'translateY(' + -d / k + 'px)' : ''; a[0].style.clipPath = on ? 'inset(' + d / k + 'px 0 0 0)' : '';
        var o = a[0].querySelector(':scope>.vl-o'); if (!o) { o = document.createElement('div'); o.className = 'vl-o'; a[0].appendChild(o); } o.style.opacity = Math.min(1, d / 160); o.style.transform = 'translateY(' + d / k + 'px)'; });
      t.style.zIndex = 2; c.style.zIndex = 1; t.style.position = c.style.position = 'relative';
    }
    if (V === '5') { H.classList.toggle('vl-ici', y < ih * .3); H.classList.toggle('vl-net', y < 24); H.classList.toggle('vl-clair', y < 24 && y + hT > 30); }
    if (V === '6' && innerWidth >= 1000) { if (!c.querySelector(':scope>.vl-p')) { var p = document.createElement('div'); p.className = 'vl-p'; while (c.firstChild) p.appendChild(c.firstChild); c.appendChild(p); } }
  }
  pas();
})();
