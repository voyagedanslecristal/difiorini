/* The Art of Adornment · les articles des grandes rubriques sur téléphone : essais de présentation
   (demande de Laura-Rachel, 30 décembre 2026 : « de meilleures façons de présenter les articles, plus beau et plus facile à naviguer »).
   Sans ?ra=, rien ne change. ?ra=1 un seul titre · ?ra=2 le sommaire · ?ra=3 les trois vignettes · ?ra=4 trois scènes.
   S'appuie sur rubriques-mobile.js (l'œuvre en scène, le doigt, le rythme). Styles : articles-mobile.css. Au-dessus de 760 px, rien. */
(function () {
  'use strict';
  var B = window.TAOA, m = /[?&]ra=([1-4])/.exec(location.search), V = m ? +m[1] : 0; if (!V || !B || !B.host || !window.MutationObserver) return;
  var root = document.documentElement, petit = matchMedia('(max-width:760px)'), host = B.host;
  root.classList.add('ra', 'ra-' + V);
  function $(q, r) { return [].slice.call(r.querySelectorAll(q)); }
  function poser(rk) {
    if (rk.dataset.ra || !rk.dataset.rm || !rk._rmVa) return; var ca = rk.querySelector('.ca'), es = $('.es', rk); if (!ca || !es.length) return; rk.dataset.ra = '1';
    var suivre = [];
    function act() { return +rk.dataset.act || 0; }
    if (V === 1) {
      /* trois tirets, comme sous la une : on voit où l'on est, on touche pour passer */
      var ti = document.createElement('div'); ti.className = 'ra-ti'; ti.innerHTML = es.map(function (e, j) { return '<button type="button" data-k="' + j + '" aria-label="' + (j + 1) + ' / ' + es.length + '"><i></i></button>'; }).join(''); ca.appendChild(ti);
      ti.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); rk._rmVa(+b.dataset.k); }, true);
      suivre.push(function (k) { $('button', ti).forEach(function (b, j) { b.classList.toggle('on', j === k); }); });
    }
    if (V === 2) {
      /* le chapeau ne s'ouvre que sous le titre en scène ; la hauteur totale ne bouge pas */
      var P = es.map(function (e) { return e.querySelector(':scope > div > p'); });
      var mes = function () { var k = act(), H = P.map(function (p) { return p ? p.scrollHeight : 0; }), mx = Math.max.apply(0, H); P.forEach(function (p, j) { if (p) p.style.height = (j === k ? H[j] : 0) + 'px'; }); ca.style.paddingBottom = (mx - H[k]) + 'px'; };
      suivre.push(mes); addEventListener('resize', mes); if (document.fonts && document.fonts.ready) document.fonts.ready.then(mes);
    }
    if (V === 3) {
      /* les trois œuvres en petit, toujours là : on touche celle que l'on veut voir */
      var vg = document.createElement('div'); vg.className = 'ra-vg';
      es.forEach(function (e, j) { var im = e.querySelector('.im'), b = document.createElement('button'); b.type = 'button'; b.dataset.k = j; b.className = 'ra-v' + (im.classList.contains('jo') ? ' jo' : ''); b.setAttribute('style', im.getAttribute('style') || ''); var g = im.querySelector('img'), c = new Image(); c.alt = ''; c.decoding = 'async'; c.src = g.getAttribute('src'); b.appendChild(c); b.setAttribute('aria-label', e.querySelector('h4') ? e.querySelector('h4').textContent : ''); vg.appendChild(b); });
      ca.appendChild(vg);
      vg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); rk._rmVa(+b.dataset.k); }, true);
      suivre.push(function (k) { $('button', vg).forEach(function (b, j) { b.classList.toggle('on', j === k); }); });
    }
    if (V === 4) {
      /* trois scènes l'une sous l'autre : rien ne défile tout seul, les lettres du grand titre suivent la scène que l'on regarde */
      rk._rmVa(0, true); var f = 0;
      var pas = function () { f = 0; if (!petit.matches || !document.contains(rk)) return; var H = innerHeight, r = rk.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) return; var best = 0, d = 1e9; es.forEach(function (e, j) { var b = e.querySelector('.im').getBoundingClientRect(), x = Math.abs((b.top + b.bottom) / 2 - H * .46); if (x < d) { d = x; best = j; } }); if (best !== act()) rk._rmVa(best, true); };
      addEventListener('scroll', function () { if (!f) f = requestAnimationFrame(pas); }, { passive: true }); pas();
    }
    var maj = function () { var k = act(); suivre.forEach(function (s) { s(k); }); }; maj();
    new MutationObserver(maj).observe(rk, { attributes: true, attributeFilter: ['data-act'] });
  }
  var f0 = 0; function tout() { f0 = 0; var reste = 0; $('.n-rk', host).forEach(function (rk) { poser(rk); if (!rk.dataset.ra) reste = 1; }); if (reste) setTimeout(function () { if (!f0) f0 = requestAnimationFrame(tout); }, 120); }
  new MutationObserver(function () { if (!f0) f0 = requestAnimationFrame(tout); }).observe(host, { childList: true, subtree: true }); tout();
})();
