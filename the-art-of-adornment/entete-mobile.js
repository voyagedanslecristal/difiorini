/* L'en-tête de la une au téléphone (30 décembre 2026), styles et intention : entete-mobile.css.
   L'en-tête déployé est posé sur la page (position absolue) : il monte avec elle sans retard d'image, jusqu'à ce que les rubriques touchent le haut de l'écran.
   window.TAOA_PLI (lu par essai.js) dit à quel défilement la barre repliée prend le relais, exactement au même endroit. */
(function () {
  var H = document.documentElement, mq = matchMedia('(max-width:900px)'), nav = document.querySelector('nav.glass-nav.tb'), pli = 0, y0 = 37, f = 0, large = 0; if (!nav) return;
  function borne(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function doux(x) { x = borne(x); return x * x * (3 - 2 * x); }
  /* page rechargée ou tournée alors qu'on est déjà descendu : l'en-tête est déployé le temps d'une mesure, avant tout affichage */
  function mesure() {
    if (large !== innerWidth) { large = innerWidth; pli = 0; }
    if (nav.classList.contains('ov')) { lire(); return; }
    if (pli) return;
    var c = nav.className; nav.classList.remove('sc', 'nav-scrolled'); nav.classList.add('ov'); lire(); nav.className = c;
  }
  function lire() {
    var n = nav.getBoundingClientRect().top, r = nav.querySelector('.hd-2').getBoundingClientRect(), t = nav.querySelector('.hd-t .tt'), b = t && t.getBoundingClientRect();
    if (r.top - n > 40) pli = Math.round(r.top - n);
    if (b && b.height) y0 = (b.top + b.bottom) / 2 - n;
  }
  function regle() {
    f = 0;
    var em = mq.matches && H.classList.contains('nv-une') && H.classList.contains('ovh') && !H.classList.contains('rq-on');
    if (em !== H.classList.contains('em')) { H.classList.toggle('em', em); if (!em) { if (mq.matches) window.TAOA_PLI = 0; return; } }
    if (!em) return;
    mesure(); if (!pli) return;
    if (window.TAOA_PLI !== pli) { window.TAOA_PLI = pli; dispatchEvent(new Event('scroll')); }
    var y = scrollY, p = borne(y / pli);
    nav.style.setProperty('--em-q', doux((p - .2) / .55).toFixed(3));
    nav.style.setProperty('--em-y', (y < 0 ? y0 - y : y0 + (23 - y0) * doux(p)).toFixed(1) + 'px');
  }
  function demande() { if (!f) f = requestAnimationFrame(regle); }
  addEventListener('scroll', demande, { passive: true }); addEventListener('resize', demande); addEventListener('load', demande);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(demande);
  new MutationObserver(demande).observe(H, { attributes: true, attributeFilter: ['class', 'lang'] });
  var sc = nav.classList.contains('sc'), t = 0;
  new MutationObserver(function () {
    var s = nav.classList.contains('sc'); demande(); if (s === sc) return; sc = s;
    clearTimeout(t); if (!s && mq.matches) { nav.dataset.pli = '1'; t = setTimeout(function () { delete nav.dataset.pli; }, 600); } else delete nav.dataset.pli;
  }).observe(nav, { attributes: true, attributeFilter: ['class'] });
  if (window.ResizeObserver) new ResizeObserver(demande).observe(nav);
  regle();
})();
