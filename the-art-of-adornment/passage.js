/* The Art of Adornment · PASSER D'UNE RUBRIQUE À L'AUTRE (27 décembre 2026). Essai, sans effet sans ?ps=.
   ?ps=1 les grands titres se suivent sur une seule ligne, d'un bord à l'autre de la fenêtre : en descendant, la rubrique que l'on quitte s'en va à gauche, la suivante vient au centre.
   ?ps=2 l'ouverture : cinq bijoux, un par rubrique, posés côte à côte avant la première rubrique.
   ?ps=3 les deux. */
(function () {
  'use strict';
  var B = window.TAOA, PS = +(location.search.match(/[?&]ps=([123])/) || [])[1]; if (!B || !B.host || !PS) return;
  var H = document.documentElement, host = B.host, large = matchMedia('(min-width:901px)');
  var R = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'],
    /* œuvre, hauteur dans la rangée */
    O = { heritage: ['frise/a/c-bona.webp', 240], diamonds: ['une/t-lab-grown.webp', 250], markets: ['une/t-gold.webp', 168], maisons: ['une/t-icon.webp', 225], clients: ['une/t-virtues.webp', 210] },
    EN = {
      heritage: { fr: ['Le Fil des âges'], en: ['The Thread of Ages'], it: ['Il filo delle età'], zh: ['时光之线'] },
      diamonds: { fr: ['Lexique des pierres'], en: ['Lexicon of Stones'], it: ['Lessico delle pietre'], zh: ['宝石词汇'] },
      markets: { fr: ['Atlas de la parure'], en: ['Atlas of Adornment'], it: ['Atlante dell’ornamento'], zh: ['装饰地图集'] },
      maisons: { fr: ['Entretiens'], en: ['Interviews'], it: ['Interviste'], zh: ['影像访谈'] },
      clients: { fr: ['À quoi sert un bijou ?', 'Voyage dans un tableau', 'Cabinet de curiosités'], en: ['What Is a Jewel For?', 'Into a Painting', 'Cabinet of Curiosities'], it: ['A che serve un gioiello?', 'Viaggio in un quadro', 'Gabinetto delle curiosità'], zh: ['珠宝何用？', '走进一幅画', '珍奇柜'] } };
  /* la barre du haut change de rubrique quand le titre arrive au centre */
  if (PS !== 2) window.TAOA_SEUIL = function () { return large.matches ? innerHeight * .6 : B.nav.getBoundingClientRect().height + 110; };
  function q(s, r) { return (r || document).querySelector(s); }
  function nom(r) { var a = q('.hd-2 a[data-sec="' + r + '"]'); return a ? a.textContent.trim() : r; }
  function sec(r) { return q('.pv-ct > .pv-rs[data-rb="' + r + '"]', host); }
  var L = [], sig = '';

  /* le but est relu à chaque image : les blocs traversés prennent leur hauteur en route, ou juste après l'arrivée ; le moindre geste rend la main */
  function aller(r) {
    var e = sec(r), a = scrollY, t0 = performance.now(), D = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 1300, fini = false, ro, S = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    function but() { return e.getBoundingClientRect().top - innerHeight * .16; }
    function stop() { fini = true; S.forEach(function (k) { removeEventListener(k, stop); }); if (ro) ro.disconnect(); } S.forEach(function (k) { addEventListener(k, stop, { passive: true }); });
    function tenir() { if (fini) return; ro = new ResizeObserver(function () { var b = but(); if (!fini && Math.abs(b) > 1) scrollTo({ top: scrollY + b, behavior: 'instant' }); }); ro.observe(q('.pv-ct', host)); setTimeout(stop, 20000); }
    (function f(n) { if (fini) return; var u = Math.min(1, Math.max(0, n - t0) / D), g = u < .5 ? 4 * u * u * u : 1 - Math.pow(2 - 2 * u, 3) / 2; scrollTo({ top: a + (scrollY + but() - a) * g, behavior: 'instant' }); if (u < 1) requestAnimationFrame(f); else tenir(); })(t0);
  }

  function lire() {
    H.classList.toggle('pa', large.matches); if (!large.matches || !sec('clients')) return;
    var lg = B.lang(), s = [lg, innerWidth].join() + R.map(nom).join(), ok = s === sig && R.every(function (r) { return PS === 2 || q('.pa-l', sec(r)); }) && (PS === 1 || q('.pa-o', host)); if (ok) return; sig = s;
    if (PS !== 2) { L = []; R.forEach(function (r, i) { ligne(r, i, lg); }); }
    if (PS !== 1) ouverture(lg);
  }
  function ligne(r, i) {
    var hd = q('.n-rb', sec(r)), mj = hd && q('.mj', hd); if (!mj) { sig = ''; return; }
    var v = q('.pa-l', hd); if (v) v.remove(); mj.classList.add('pa-x');
    var b = hd.getBoundingClientRect(), m = mj.getBoundingClientRect(), k = b.width / hd.offsetWidth || 1, f = innerWidth * .09, d = document.createElement('div'); d.className = 'pa-l'; d.setAttribute('aria-hidden', 'true');
    d.style.cssText = 'left:' + (-b.left / k) + 'px;width:' + (innerWidth / k) + 'px;font-size:' + (f / k) + 'px;top:' + ((m.bottom - b.top - f - Math.max(0, m.height - f) * .3) / k) + 'px';
    var t = document.createElement('div'); d.appendChild(t); R.forEach(function (x) { var w = document.createElement('span'); w.textContent = nom(x).toUpperCase(); w.addEventListener('click', function () { aller(x); }); t.appendChild(w); }); hd.appendChild(d);
    var o = t.getBoundingClientRect().left; L.push({ i: i, d: d, t: t, k: k, w: [].slice.call(t.children), c: [].map.call(t.children, function (w) { var z = w.getBoundingClientRect(); return z.left - o + z.width / 2; }) });
  }
  function ouverture(lg) {
    var v = q('.pa-o', host); if (v) v.remove(); var d = document.createElement('div'); d.className = 'pa-o';
    R.forEach(function (r) {
      var a = document.createElement('div'); a.className = 'pa-c'; a.innerHTML = '<div class="pa-j"><img alt="" src="' + (window.TAOA_BASE || '.') + '/' + O[r][0] + '"></div><p class="pa-n"></p><p class="pa-e"></p>'; q('img', a).style.setProperty('--h', O[r][1]);
      q('.pa-n', a).textContent = nom(r); (EN[r][lg] || EN[r].en).forEach(function (x) { var y = document.createElement('span'); y.textContent = x; q('.pa-e', a).appendChild(y); }); a.addEventListener('click', function () { aller(r); }); d.appendChild(a);
    });
    var h = sec('heritage'); h.insertBefore(d, q('.nv', h));
  }
  function pas() {
    requestAnimationFrame(pas); if (!large.matches) return; var h = innerHeight;
    L.forEach(function (o) {
      var y = o.d.getBoundingClientRect().top; if (y > h * 1.2 || y < -h * .4) return;
      var u = Math.max(0, Math.min(1, (h * .92 - y) / (h * .5))), g = u * u * (3 - 2 * u), a = o.i ? o.c[o.i - 1] : o.c[0] - innerWidth * .5, x = a + (o.c[o.i] - a) * g;
      o.t.style.transform = 'translateX(' + ((innerWidth / 2 - x) / o.k).toFixed(2) + 'px)'; o.w.forEach(function (w, n) { w.classList.toggle('on', n === (g > .5 || !o.i ? o.i : o.i - 1)); });
    });
  }
  setInterval(lire, 700); lire(); pas();
})();
