/* Opinion : un fond paraît derrière le grand mot quand on descend (essais du 21 décembre, ?of=1 à 4).
   1 le velours çintamani (Bursa, XVe s.), 2 la chape de velours nuit et or (XVe s.),
   3 le damas ton sur ton (XVIIe s., remis dans le Lin), 4 le damas cramoisi (vers 1600).
   Toutes les étoffes : The Metropolitan Museum of Art, domaine public. Sans ?of=, rien ne change. */
(function () {
  var m = /[?&]of=([1-4])/.exec(location.search); if (!m) return;
  var V = { 1: ['cintamani', 1], 2: ['chape', 1], 3: ['damas', 0], 4: ['cramoisi', 1] }[m[1]];
  var de = document.documentElement; de.classList.add('of-' + m[1]); if (V[1]) de.classList.add('of-d');
  var op, fd, sc, raf = 0;
  function monter() {
    op = document.querySelector('.op0'); if (!op || op.querySelector('.of-fd')) return !!op;
    fd = document.createElement('div'); fd.className = 'of-fd'; fd.setAttribute('aria-hidden', 'true');
    fd.innerHTML = '<div class="of-im" style="background-image:url(une/of-' + V[0] + '.webp)"></div>';
    op.insertBefore(fd, op.firstChild); sc = op.querySelector('.sc'); maj(); return true;
  }
  function maj() {
    raf = 0; if (!op || !op.isConnected) { op = null; monter(); if (!op) return; }
    var r = op.getBoundingClientRect(), h = innerHeight;
    /* 0 quand le haut d'Opinion entre par le bas de l'écran, 1 quand le grand mot est au tiers haut */
    var p = Math.max(0, Math.min(1, (h - r.top) / (h * .78)));
    p = p * p * (3 - 2 * p);
    op.style.setProperty('--ofp', p.toFixed(3));
    op.style.setProperty('--ofy', ((r.top + r.height / 2 - h / 2) * -.12).toFixed(1) + 'px');
    if (sc) { var s = sc.getBoundingClientRect(); fd.style.height = Math.round(s.bottom - r.top + (innerWidth < 761 ? 4 : 40)) + 'px'; }
  }
  function tic() { if (!raf) raf = requestAnimationFrame(maj); }
  addEventListener('scroll', tic, { passive: true }); addEventListener('resize', tic);
  if (!monter()) { var n = 0, t = setInterval(function () { if (monter() || ++n > 80) clearInterval(t); }, 150); }
  new MutationObserver(function () { if (!op || !op.isConnected) { op = null; monter(); } }).observe(document.body, { childList: true, subtree: true });
  window.OF_P = function (v) { op && op.style.setProperty('--ofp', v); };
})();
