/* Voyage et Cabinet sous la revue (voir dessous.css) : où l'on est quand ils sont entièrement découverts. Le fil, le Sommaire, le pied et le menu du téléphone s'en servent : leur bord réel reste caché sous la feuille qui précède. */
(function () {
  'use strict';
  function barre() { return innerWidth < 760 ? 52 : 48; }
  /* ce qu'il reste à découvrir, en pixels d'écran (négatif : on est passé) */
  function reste(e) {
    var n = e.closest('.pv-ct > .nv'), h = n && parseFloat(n.style.getPropertyValue('--vl-h')); if (!h) return null;
    var r = parseFloat(n.style.getPropertyValue('--vl-r')) || 0;
    return n.getBoundingClientRect().top + (r + (e.classList.contains('vit') ? h : 0)) * (n.getBoundingClientRect().width / n.offsetWidth || 1) - barre();
  }
  /* le haut d'une partie, comme si rien ne la couvrait ; 60 : la marge que prennent ceux qui y mènent */
  window.TAOA_HAUT = function (e) { var r = document.documentElement.classList.contains('vl') && /(^| )(vtb|vit)( |$)/.test(e.className) ? reste(e) : null; return r === null ? e.getBoundingClientRect().top : r + 60; };
  /* 2 janvier 2027, Laura-Rachel : « sur la partie cabinet il y a plus d'espace en dessous qu'en haut ». Le même blanc entre la barre et le mot CABINET qu'entre « Tout voir » et le pied de page.
     Il vaut ce qui reste de l'écran, partagé en deux, entre la place naturelle du mot et 120 px (50 et 70 au téléphone). --cb-t : où le Cabinet se pose ; --cb-b : ce que le pied remonte. Mesuré tant que la peinture le couvre en entier, ou si la fenêtre change. */
  var vu = '', cx = document.createElement('canvas').getContext('2d');
  function egal(n, w) {
    var t = w.querySelector('.mj'), x = t && (t.querySelector('i,span') || t), b = w.querySelector('.cb-to'), p = document.querySelector('footer.pp'), nav = document.querySelector('nav.tb'); if (scrollY < 600 || !x || !x.offsetHeight || !b || !b.offsetHeight || !p || !nav) return;
    var tel = innerWidth < 760, N = nav.getBoundingClientRect().height, H = tel && window.TAOA_GLISSE ? TAOA_GLISSE.H() : innerHeight, cle = innerWidth + '|' + H + '|' + Math.round(N) + '|' + document.documentElement.lang; if (cle === vu && !(reste(w) > innerHeight * .9 && p.getBoundingClientRect().top > innerHeight + 200)) return;
    var s = getComputedStyle(x), r = x.getBoundingClientRect(), v = w.getBoundingClientRect(), z = v.width / w.offsetWidth || 1; cx.font = '400 200px ' + s.fontFamily;
    var m = cx.measureText('E'), c = r.top - v.top + r.height * (m.fontBoundingBoxAscent - m.actualBoundingBoxAscent) / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent), f = b.getBoundingClientRect().bottom - v.top;   /* N : la barre repliée ; en haut de la page l'en-tête est déplié, on attend */
    var G = Math.max(barre() + c - N, tel ? 50 : 0, Math.min(tel ? 70 : 120, (H - N - (f - c)) / 2)), mb = parseFloat(getComputedStyle(n).marginBottom) * z || 0;
    var d = G - (p.getBoundingClientRect().top - n.getBoundingClientRect().bottom + v.height - f) + mb; vu = cle;
    var ct = ((G + N - c) / z).toFixed(1) + 'px', cb = (d / z).toFixed(1) + 'px'; if (n.style.getPropertyValue('--cb-t') !== ct) n.style.setProperty('--cb-t', ct); if (Math.abs(parseFloat(n.style.getPropertyValue('--cb-b')) - d / z) < 1) return; n.style.setProperty('--cb-b', cb);
  }
  /* la part que la feuille cache, et l'ombre de son bord, qui s'éteint quand elle s'en va ; tant qu'elle n'a pas fini de monter, rien dessous */
  var dem = 0, C = null, R = 0;
  function suis() {
    dem = 0; var H = document.documentElement, v = H.classList.contains('vl') && document.querySelector('.pv-ct .vtb.tbv'); if (!v || !v.offsetWidth) return; var n = v.parentNode, f = document.querySelector('.pv-ct .bz-nv>.gr-f'), h = parseFloat(n.style.getPropertyValue('--vl-h')); if (!h) return;
    var k = n.getBoundingClientRect().width / n.offsetWidth || 1, b = f && f.getBoundingClientRect(), r = b && b.height ? Math.min(h, Math.floor((b.height - 40) / k)) : 0; if (Math.abs(r - R) > 1 || !n.style.getPropertyValue('--vl-r')) { R = r; n.style.setProperty('--vl-r', r + 'px'); b = f && f.getBoundingClientRect(); }
    var c = !!(r && b.bottom > innerHeight * 1.1); if (c !== C || n.classList.contains('vl-c') !== c) { C = c; n.classList.toggle('vl-c', c); }
    if (f) f.style.setProperty('--vl-o', Math.max(0, Math.min(1, reste(v) / 160)).toFixed(2)); var w = n.querySelector('.vit'); if (w) egal(n, w); if (w) v.style.setProperty('--vl-o', Math.max(0, Math.min(1, reste(w) / 160)).toFixed(2));
  }
  function dis() { if (!dem) dem = requestAnimationFrame(suis); }
  addEventListener('scroll', dis, { passive: true }); addEventListener('resize', dis); setInterval(dis, 700);
  /* le Cabinet touché alors qu'il n'est découvert qu'à moitié : la peinture finit de se lever */
  document.addEventListener('click', function (ev) { var v = ev.target.closest && ev.target.closest('.pv-ct .vit'), r = v && document.documentElement.classList.contains('vl') ? reste(v) : 0; if (r > 4) scrollBy({ top: r, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }, true);
})();
