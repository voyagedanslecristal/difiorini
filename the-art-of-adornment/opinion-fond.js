/* Opinion : le fond qu'on voit derrière la partie vide du calque d'Opinion, entre la couverture et le grand mot, dès qu'Opinion
   monte dans l'écran (sa précision du 21 décembre, 19 h 01) (essais du 21 décembre, ?of=1 à 3 ; sans ?of=, rien ne change).
   1 la toile : la peinture de la couverture se poursuit sous le calque ; 2 la nuit : la même, dans l'ombre ;
   3 l'or : un fond d'or à la feuille, lisse ;
   4 le portrait d'Ingres ; 5 le triptyque des trois essais ; 6 le détail d'Ingres ; 7 la couronne de près ; 8 l'aube ; 9 l'ombre. */
(function () {
  var m = /[?&]of=([1-9])/.exec(location.search); if (!m) return;
  var V = m[1], de = document.documentElement; de.classList.add('of', 'of-' + V);
  var fd, op, cq, raf = 0, img = '';
  function couv() {
    /* l'image que la couverture montre en ce moment (elle tourne : Alma-Tadema, Rubens, Piero di Cosimo…) */
    var im = document.querySelector('.hr-f .hr-sl img:last-child'); if (im && (im.currentSrc || im.src)) return im.currentSrc || im.src;
    var l = document.querySelector('link[rel=preload][as=image][href*="une-"]'); return l ? l.getAttribute('href') : 'une-alma.webp';
  }
  function monter() {
    op = document.querySelector('.op0'); cq = op && op.closest('.gp-cq'); if (!op || !cq) return false;
    if (!fd) { fd = document.createElement('div'); fd.className = 'of-fd'; fd.setAttribute('aria-hidden', 'true'); fd.innerHTML = '<div class="of-im"></div><div class="of-vo"></div>'; document.body.insertBefore(fd, document.body.firstChild); }
    var IM = { 1: 1, 2: 1, 4: 'grand-self-purchase.jpg', 6: 'grand-self-purchase.jpg', 7: 'grand-gold.jpg', 5: 'grand-gold.jpg|grand-self-purchase.jpg|grand-icon.jpg' }[V];
    if (IM) { var s = IM === 1 ? couv() : IM; if (s !== img) { img = s; var im = fd.firstChild;
      if (V === '5') im.innerHTML = s.split('|').map(function (u) { return '<b style="background-image:url(' + u + ')"></b>'; }).join(''); else im.style.backgroundImage = 'url(' + s + ')'; } }
    pose(); return true;
  }
  function pose() {
    /* la bande : du bas de la couverture au haut de la scène d'Opinion (le grand mot et les œuvres), sous la partie vide du calque */
    var av = cq.previousElementSibling, y = scrollY, sc = op.querySelector('.sc') || op;
    var top = av ? av.getBoundingClientRect().bottom + y - 2 : cq.getBoundingClientRect().top + y - 70;
    var bas = sc.getBoundingClientRect().top + y - (parseFloat((cq.style.translate || '0 0').split(' ')[1]) || 0) + 70;
    fd.style.top = Math.round(top) + 'px'; fd.style.height = Math.round(bas - top) + 'px';
  }
  function maj() {
    raf = 0; if (!cq || !cq.isConnected) { if (!monter()) return; }
    var r = fd.getBoundingClientRect(), h = innerHeight;
    /* le fond paraît quand OPINION monte dans l'écran, s'éteint quand la bande sort par le haut */
    var d = Math.max(0, Math.min(1, (h - r.top) / (h * .55))), a = d * d * (3 - 2 * d);
    var b = Math.max(0, Math.min(1, (r.bottom + 40) / (r.height + 40)));
    fd.style.setProperty('--ofa', (a * b).toFixed(3));
    fd.style.setProperty('--ofy', ((r.top + r.height / 2 - h / 2) * -.06).toFixed(1) + 'px');
  }
  function tic() { if (!raf) raf = requestAnimationFrame(maj); }
  addEventListener('scroll', tic, { passive: true }); addEventListener('resize', function () { if (cq) { monter(); } tic(); });
  var n = 0, t = setInterval(function () { if (monter()) { clearInterval(t); maj(); } else if (++n > 100) clearInterval(t); }, 150);
  setInterval(function () { if (cq && cq.isConnected) monter(); else monter(); }, 1000);
})();
