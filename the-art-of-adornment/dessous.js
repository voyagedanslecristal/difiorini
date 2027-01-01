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
  /* la part que la feuille cache, et l'ombre de son bord, qui s'éteint quand elle s'en va ; tant qu'elle n'a pas fini de monter, rien dessous */
  var dem = 0, C = null, R = 0;
  function suis() {
    dem = 0; var H = document.documentElement, v = H.classList.contains('vl') && document.querySelector('.pv-ct .vtb.tbv'); if (!v || !v.offsetWidth) return; var n = v.parentNode, f = document.querySelector('.pv-ct .bz-nv>.gr-f'), h = parseFloat(n.style.getPropertyValue('--vl-h')); if (!h) return;
    var k = n.getBoundingClientRect().width / n.offsetWidth || 1, b = f && f.getBoundingClientRect(), r = b && b.height ? Math.min(h, Math.floor((b.height - 40) / k)) : 0; if (Math.abs(r - R) > 1 || !n.style.getPropertyValue('--vl-r')) { R = r; n.style.setProperty('--vl-r', r + 'px'); b = f && f.getBoundingClientRect(); }
    var c = !!(r && b.bottom > innerHeight * 1.1); if (c !== C || n.classList.contains('vl-c') !== c) { C = c; n.classList.toggle('vl-c', c); }
    if (f) f.style.setProperty('--vl-o', Math.max(0, Math.min(1, reste(v) / 160)).toFixed(2)); var w = n.querySelector('.vit'); if (w) v.style.setProperty('--vl-o', Math.max(0, Math.min(1, reste(w) / 160)).toFixed(2));
  }
  function dis() { if (!dem) dem = requestAnimationFrame(suis); }
  addEventListener('scroll', dis, { passive: true }); addEventListener('resize', dis); setInterval(dis, 700);
  /* le Cabinet touché alors qu'il n'est découvert qu'à moitié : la peinture finit de se lever */
  document.addEventListener('click', function (ev) { var v = ev.target.closest && ev.target.closest('.pv-ct .vit'), r = v && document.documentElement.classList.contains('vl') ? reste(v) : 0; if (r > 4) scrollBy({ top: r, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }, true);
})();
