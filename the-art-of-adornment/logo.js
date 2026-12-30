/* Le logo reste en haut quand on descend sur la une (21 décembre 2026) : voir logo.css.
   ?lg=c (par défaut, choisi le 22 décembre), a ou b pour comparer ; ?lg=0 rend l'en-tête d'avant, sans logo.
   c (le logo sur la ligne des rubriques) n'a la place qu'à partir de 1200 px de large ; en dessous, il prend la forme a. */
(function () {
  var H = document.documentElement, v = 'c';
  try { v = (new URLSearchParams(location.search).get('lg') || 'c').toLowerCase(); } catch (e) {}
  if (v === '0') return;
  if (!/^[abc]$/.test(v)) v = 'c';
  H.classList.add('lg-on');
  if (v !== 'c') { H.classList.add('lg-' + v); return; }
  function regle() {
    var large = innerWidth >= 1200, l = document.querySelector('nav.tb .tb-l');
    H.classList.toggle('lg-c', large); H.classList.toggle('lg-a', !large);
    if (l && l.offsetWidth) H.style.setProperty('--lgl', l.offsetWidth + 'px');
  }
  regle(); addEventListener('load', regle); addEventListener('resize', regle); setTimeout(regle, 1500);
})();

/* Le pli de l'en-tête, en douceur (demande du 22 décembre 2026 : « le menu ne doit pas sauter et disparaître d'un coup »).
   Sur ordinateur, le grand en-tête de la une ne disparaît plus au premier tour de molette : il monte avec la page, comme imprimé sur le tableau,
   jusqu'à ce que sa ligne des rubriques touche le haut de l'écran (window.TAOA_PLI, lu par essai.js) ; là, la barre repliée prend sa place
   en fondu. En remontant, le grand en-tête redescend de même. Au téléphone : entete-mobile.js. */
(function () {
  var H = document.documentElement, mq = window.matchMedia('(min-width:901px)'), nav = null, pli = 0, f = 0;
  function trouve() { return nav || (nav = document.querySelector('nav.glass-nav.tb')); }
  function mesure() {
    var n = trouve(); if (!n || !n.classList.contains('ov')) return;
    var r = n.querySelector('.hd-2'); if (!r) return;
    var t = n.style.transform; n.style.transform = 'none';
    var v = Math.round(r.getBoundingClientRect().top - n.getBoundingClientRect().top);
    n.style.transform = t;
    if (v > 60) pli = v;
  }
  function regle() {
    if (!mq.matches && H.classList.contains('em')) return;   /* au téléphone, la une a son propre pli : entete-mobile.js */
    window.TAOA_PLI = mq.matches && pli ? pli : 0;
    var n = trouve(); if (!n) return;
    var ov = n.classList.contains('ov') && mq.matches && H.classList.contains('nv-une');
    /* 22 décembre : le grand en-tête est vraiment posé sur la page (position absolue). Déplacé par un script, il prenait une image de retard :
       le titre semblait descendre, puis sursautait. */
    n.style.transform = ''; n.style.position = ov ? 'absolute' : '';
  }
  function tour() { f = 0; regle(); }
  function demande() { if (!f) f = requestAnimationFrame(tour); }
  var avant = null;
  function surveille() {
    var n = trouve(); if (!n || !window.MutationObserver) return;
    avant = n.classList.contains('ov');
    new MutationObserver(function () {
      var ov = n.classList.contains('ov');
      if (ov === avant) return;
      if (avant && !ov && mq.matches && H.classList.contains('nv-une') && scrollY > 0) {   /* la barre repliée arrive : en fondu */
        H.classList.remove('lg-entre'); void n.offsetWidth; H.classList.add('lg-entre');
        clearTimeout(surveille.t); surveille.t = setTimeout(function () { H.classList.remove('lg-entre'); }, 700);
      }
      avant = ov; if (ov) mesure(); regle();
    }).observe(n, { attributes: true, attributeFilter: ['class'] });
  }
  function depart() { mesure(); regle(); surveille(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', depart); else depart();
  addEventListener('load', function () { mesure(); regle(); });
  addEventListener('resize', function () { setTimeout(function () { mesure(); regle(); }, 120); });
  addEventListener('scroll', demande, { passive: true });
  regle();
})();
