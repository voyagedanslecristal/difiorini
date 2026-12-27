/* The Art of Adornment · LE REPÈRE, à gauche (27 décembre 2026).
   Une vraie colonne : les rubriques et leurs encarts se décalent vers la droite, le repère s'aligne sous le nom de la revue. Texte droit, rien de dessiné.
   ?rp=1 la rubrique en cours, seule, en grand, et son encart dessous.
   ?rp=2 le sommaire : les cinq rubriques, celle en cours à l'encre, son encart dessous. */
(function () {
  'use strict';
  var B = window.TAOA, RP = (location.search.match(/[?&]rp=([12])/) || [])[1]; if (!B || !B.host || !RP) return;
  var H = document.documentElement, host = B.host, large = matchMedia('(min-width:1100px)'); H.classList.add('repe', 'repe' + RP);
  /* la barre du haut et le repère changent de rubrique au même moment */
  window.TAOA_SEUIL = function () { return large.matches ? innerHeight * .45 : B.nav.getBoundingClientRect().height + 110; };
  var R = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], EN = [
    ['heritage', '.tf', { fr: 'Le Fil des âges', en: 'The Thread of Ages', it: 'Il filo delle età', zh: '时光之线' }],
    ['diamonds', '.up-pi', { fr: 'Lexique des pierres', en: 'Lexicon of Stones', it: 'Lessico delle pietre', zh: '宝石词汇' }],
    ['markets', '.tg-at', { fr: 'Atlas de la parure', en: 'Atlas of Adornment', it: 'Atlante dell’ornamento', zh: '装饰地图集' }],
    ['maisons', '.iv', { fr: 'Entretiens', en: 'Interviews', it: 'Interviste', zh: '影像访谈' }],
    ['clients', '.phr', { fr: 'À quoi sert un bijou ?', en: 'What Is a Jewel For?', it: 'A che serve un gioiello?', zh: '珠宝何用？' }],
    ['clients', '.vtb', { fr: 'Voyage dans un tableau', en: 'Into a Painting', it: 'Viaggio in un quadro', zh: '走进一幅画' }],
    ['clients', '.vit', { fr: 'Cabinet de curiosités', en: 'Cabinet of Curiosities', it: 'Gabinetto delle curiosità', zh: '珍奇柜' }]];
  function q(s, r) { return (r || document).querySelector(s); }
  function nom(r) { var a = q('.hd-2 a[data-sec="' + r + '"]'); return a ? a.textContent.trim() : ''; }
  var P = [], box, sig = '', der = '', DEC = ['.pv-rs[data-rb]', '.up-pi', '.tg-at', '.iv'];

  /* relu quand la une se recompose ou change de langue */
  function lire() {
    if (!large.matches || !q('.pv-ct', host)) return; var lg = B.lang(), L = [];
    R.forEach(function (r) { var e = q('.pv-ct > .pv-rs[data-rb="' + r + '"]', host); if (e) L.push({ el: e, n: nom(r), e: EN.filter(function (x) { return x[0] === r; }).map(function (x) { return { el: q('.pv-ct ' + x[1], host), n: x[2][lg] || x[2].en }; }).filter(function (x) { return x.el; }) }); });
    if (L.length < 5) return;
    /* la place de la colonne s'ajoute à la marge propre de chaque bloc */
    DEC.forEach(function (x) { [].forEach.call(host.querySelectorAll('.pv-ct > ' + x), function (e) { if (e.dataset.repw === '' + innerWidth) return; e.classList.remove('repe-d'); e.style.setProperty('--repm', getComputedStyle(e).marginLeft); e.classList.add('repe-d'); e.dataset.repw = innerWidth; }); });
    var ct = q('.pv-ct', host), g = ct.getBoundingClientRect(), mg = g.left + parseFloat(getComputedStyle(ct).paddingLeft) * (g.width / ct.offsetWidth), S = Math.max(150, Math.min(250, innerWidth * .144)); H.style.setProperty('--mg', mg.toFixed(1) + 'px'); H.style.setProperty('--rep', S.toFixed(1) + 'px'); H.style.setProperty('--repk', (g.width / ct.offsetWidth).toFixed(4)); H.style.setProperty('--repz', (1 - S / (innerWidth - 2 * mg)).toFixed(4));
    var s = lg + L.map(function (p) { return p.n; }).join(); if (s === sig && box && P.length && L.every(function (p, i) { return p.el === P[i].el && p.e.length === P[i].e.length; })) return; P = L; sig = s; der = '';
    if (box) box.remove(); box = document.createElement('div'); box.className = 'repe-b'; box.setAttribute('aria-hidden', 'true'); document.body.appendChild(box);
    P.forEach(function (p, i) {
      var d = document.createElement('div'); d.className = 'repe-r'; d.innerHTML = '<p class="repe-n"></p><div class="repe-e"><div></div></div>'; aller(d.firstChild, p.n, p.el);
      p.e.forEach(function (e) { var x = document.createElement('p'); aller(x, e.n, e.el); q('.repe-e>div', d).appendChild(x); }); box.appendChild(d); p.d = d;
    });
  }
  /* le but est relu à chaque image : les blocs traversés prennent leur hauteur en route, ou juste après l'arrivée ; le moindre geste rend la main */
  function aller(x, t, e) {
    x.textContent = t; x.addEventListener('click', function () {
      var a = scrollY, t0 = performance.now(), D = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 1100, fini = false, S = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
      function stop() { fini = true; S.forEach(function (k) { removeEventListener(k, stop); }); } S.forEach(function (k) { addEventListener(k, stop, { passive: true }); });
      (function f(n) { if (fini) return; var u = Math.min(1, Math.max(0, n - t0) / D), g = u < .5 ? 4 * u * u * u : 1 - Math.pow(2 - 2 * u, 3) / 2, b = e.getBoundingClientRect().top + scrollY - 60; scrollTo({ top: a + (b - a) * g, behavior: 'instant' }); if (n - t0 < D + 4000) requestAnimationFrame(f); else stop(); })(t0);
    });
  }
  function pas() {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, T = P.map(function (p) { return p.el.getBoundingClientRect().top; }), v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6, d = '';
    var vis = H.classList.contains('nv-une') && T[0] < h * .6 && fin > h * .55; H.classList.toggle('repe-vu', vis); if (!vis) return;
    var i = 0, j = -1; T.forEach(function (t, k) { if (t < m) i = k; }); P[i].e.forEach(function (e, k) { if (e.el.getBoundingClientRect().top < h * .5) j = k; });
    if (der !== i + '|' + j) { der = i + '|' + j; P.forEach(function (p, k) { p.d.classList.toggle('on', k === i); p.d.classList.toggle('av', k < i); [].forEach.call(p.d.querySelectorAll('.repe-e p'), function (x, n) { x.classList.toggle('on', k === i && n === j); }); }); }
    /* les images à fond perdu passent devant le repère : jamais de lettres sur une image */
    ['.tf iframe', '.phr', '.vtb', '.vit'].forEach(function (x) { var e = q(x, host), r = e && e.getBoundingClientRect(); if (!r || r.left > 4) return; var a = Math.max(0, r.top), b = Math.min(h, r.bottom); if (b > a) d += 'M0 ' + a.toFixed(1) + 'H600V' + b.toFixed(1) + 'H0z'; });
    box.style.clipPath = d ? 'path(evenodd,"M0 0H600V' + h + 'H0z' + d + '")' : 'none';
  }
  setInterval(lire, 700); lire(); pas();
})();
