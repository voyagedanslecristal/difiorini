/* Opinion : le fond qu'on voit derrière le calque d'Opinion, dans le jour qui le sépare de la couverture et à travers le vélin
   quand le calque descend sous la Sélection (essais du 21 décembre, ?of=1 à 3 ; sans ?of=, rien ne change).
   1 la toile : la peinture de la couverture se poursuit sous le calque ; 2 la nuit : la même, dans l'ombre ;
   3 l'or : un fond d'or à la feuille, lisse ;
   4 le portrait d'Ingres ; 5 le triptyque des trois essais ; 6 le détail d'Ingres ; 7 la couronne de près ; 8 l'aube ; 9 l'ombre. */
(function () {
  var m = /[?&]of=([1-9])/.exec(location.search); if (!m) return;
  var V = m[1], de = document.documentElement; de.classList.add('of', 'of-' + V);
  var fd, op, cq, raf = 0, img = '';
  function couv() {
    /* l'image de la couverture, telle que la page la charge */
    var l = document.querySelector('link[rel=preload][as=image][href*="une-"]'), s = l ? l.getAttribute('href') : 'une-alma.webp';
    if (innerWidth < 1020) s = s.replace(/\.webp$/, '-m.webp'); return s;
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
    var av = cq.previousElementSibling, y = scrollY;
    var top = av ? av.getBoundingClientRect().bottom + y : cq.getBoundingClientRect().top + y - 70;
    /* la hauteur du calque, sans le glissement en cours, plus le chemin qu'il descend sous la Sélection */
    var r = cq.getBoundingClientRect(), gl = parseFloat((cq.style.translate || '0 0').split(' ')[1]) || 0, bas = r.bottom + y - gl + Math.min(innerHeight * .42, r.height * .8);
    fd.style.top = Math.round(top) + 'px'; fd.style.height = Math.round(bas - top) + 'px';
  }
  function maj() {
    raf = 0; if (!cq || !cq.isConnected) { if (!monter()) return; }
    var r = cq.getBoundingClientRect(), h = innerHeight;
    /* le fond paraît quand le calque d'Opinion descend : la feuille suivante (la Sélection) entre par le bas et le pousse */
    var sv = cq.nextElementSibling, st = sv ? sv.getBoundingClientRect().top - 70 : r.bottom, d = Math.max(0, Math.min(1, (h - st) / h)), a = d * d * (3 - 2 * d);
    var b = Math.max(0, Math.min(1, r.bottom / (h * .45)));
    fd.style.setProperty('--ofa', (a * b).toFixed(3));
    fd.style.setProperty('--ofy', ((r.top + r.height / 2 - h / 2) * -.08).toFixed(1) + 'px');
  }
  function tic() { if (!raf) raf = requestAnimationFrame(maj); }
  addEventListener('scroll', tic, { passive: true }); addEventListener('resize', function () { if (cq) { monter(); } tic(); });
  var n = 0, t = setInterval(function () { if (monter()) { clearInterval(t); maj(); } else if (++n > 100) clearInterval(t); }, 150);
  setInterval(function () { if (cq && cq.isConnected) pose(); else monter(); }, 1200);
})();
