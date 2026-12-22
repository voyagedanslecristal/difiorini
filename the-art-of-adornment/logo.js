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
