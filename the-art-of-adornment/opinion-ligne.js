/* Opinion : la ligne qui passe sous les trois œuvres, au-dessus des trois articles (essais du 22 décembre, ?ol=1 à 6 ; sans ?ol=, la ligne droite reste).
   1 la chaînette : un fil d'or qui pend en deux festons, tendu droit sous Rembrandt, une perle à chaque attache
   2 le filet anglais : le filet typographique qui s'enfle au milieu et s'effile aux deux bouts
   3 l'onde : une ondulation très douce, qui se calme sous Rembrandt
   4 les berceaux : la ligne se creuse sous la couronne et sous la montre, droite sous le tableau
   5 le trait d'or : un fil d'or effilé qui se trace depuis le centre quand on arrive
   6 l'horizon : plus de trait net ; une lueur fine, fondue aux bouts, et l'ombre des œuvres posées dessus
   Deuxième série (« bof », 22 décembre) :
   7 derrière les œuvres : la couronne et la montre descendent un peu sur la ligne, qui passe derrière elles
   8 la micro-écriture : de loin un filet, de près une ligne de capitales minuscules, comme sur un billet ou un poinçon
   9 le guilloché : une bande très fine de courbes entrelacées, le décor des cadrans de montre
   a le reflet : la ligne devient le bord d'une vitrine de verre, les œuvres s'y reflètent
   b les trois filets : un filet par article, chacun à la longueur de son titre
   c au survol : la ligne répond à l'article qu'on survole, son tronçon passe à l'or et s'épaissit */
(function () {
  var m = /[?&]ol=([1-9a-c])/.exec(location.search); if (!m) return;
  var V = m[1], NS = 'http://www.w3.org/2000/svg', de = document.documentElement; de.classList.add('ol', 'ol-' + V);
  var sc, svg, H = 80, Y = 40, raf = 0, p5 = 0;
  function f(n) { return Math.round(n * 10) / 10; }
  function bornes(e) { var r = sc.getBoundingClientRect(), q = e.getBoundingClientRect(); return [q.left - r.left, q.right - r.left, (q.left + q.right) / 2 - r.left, q.width]; }
  function dessin() {
    sc = document.querySelector('.op0 .sc'); if (!sc) return false;
    if (!svg || !svg.isConnected) { svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'ol-svg'); svg.setAttribute('aria-hidden', 'true'); sc.appendChild(svg); }
    var W = sc.clientWidth; if (!W) return false;
    var co = sc.querySelector('.o-couronne'), re = sc.querySelector('.o-rembrandt'), mo = sc.querySelector('.o-montre'); if (!co || !re || !mo) return false;
    var C = bornes(co), R = bornes(re), M = bornes(mo), d = '', o = '';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H);
    if (V === '1') {
      /* deux festons de chaînette (cosinus hyperbolique), droits sous le tableau */
      var sw = function (a, b, k) { var s = '', n = 40, L = b - a; for (var i = 0; i <= n; i++) { var t = i / n, x = a + L * t, u = (t - .5) * 2, y = Y + k * (1 - (Math.cosh(u * 1.4) - 1) / (Math.cosh(1.4) - 1)); s += (i ? 'L' : 'M') + f(x) + ' ' + f(y); } return s; };
      d = sw(0, R[0], 16) + 'M' + f(R[0]) + ' ' + Y + 'L' + f(R[1]) + ' ' + Y + sw(R[1], W, 16);
      o = '<path d="' + d + '" fill="none" stroke="#A9864C" stroke-width="1.1"/>' + [0, R[0], R[1], W].map(function (x) { return '<circle cx="' + f(Math.min(W - 3, Math.max(3, x))) + '" cy="' + Y + '" r="2.6" fill="#F4EAD8" stroke="#A9864C" stroke-width=".9"/>'; }).join('');
    }
    if (V === '2') {
      /* le filet anglais : une lentille d'encre, 3 px au milieu, un fil aux bouts */
      var n = 60, up = '', dn = '';
      for (var i = 0; i <= n; i++) { var t = i / n, x = W * t, e = Math.pow(Math.sin(Math.PI * t), 1.6) * 1.5 + .25; up += (i ? 'L' : 'M') + f(x) + ' ' + f(Y - e); dn = 'L' + f(x) + ' ' + f(Y + e) + dn; }
      o = '<path d="' + up + dn + 'Z" fill="#26221E"/>';
    }
    if (V === '3') {
      var n3 = 240, lam = W / 7.5;
      for (var j = 0; j <= n3; j++) { var x3 = W * j / n3, calme = Math.min(1, Math.abs(x3 - R[2]) / (R[3] * .9)); calme = calme * calme * (3 - 2 * calme); d += (j ? 'L' : 'M') + f(x3) + ' ' + f(Y + Math.sin(x3 / lam * Math.PI * 2) * 4.5 * calme); }
      o = '<path d="' + d + '" fill="none" stroke="#26221E" stroke-width="1"/>';
    }
    if (V === '4') {
      /* les berceaux : un creux doux sous chaque objet rond, droit sous le tableau */
      var cr = function (c, w, k) { var a = c - w / 2, b = c + w / 2; return 'L' + f(a) + ' ' + Y + 'C' + f(a + w * .28) + ' ' + Y + ' ' + f(a + w * .2) + ' ' + f(Y + k) + ' ' + f(c) + ' ' + f(Y + k) + 'C' + f(b - w * .2) + ' ' + f(Y + k) + ' ' + f(b - w * .28) + ' ' + Y + ' ' + f(b) + ' ' + Y; };
      d = 'M0 ' + Y + cr(C[2], C[3] * 1.25, 14) + 'L' + f(R[0]) + ' ' + Y + 'L' + f(R[1]) + ' ' + Y + cr(M[2], M[3] * 1.7, 11) + 'L' + W + ' ' + Y;
      o = '<path d="' + d + '" fill="none" stroke="#26221E" stroke-width="1"/>';
    }
    if (V === '5') {
      o = '<defs><linearGradient id="ol-g" gradientUnits="userSpaceOnUse" x1="0" x2="' + W + '" y1="0" y2="0"><stop offset="0" stop-color="#B8924F" stop-opacity="0"/><stop offset=".22" stop-color="#B8924F"/><stop offset=".5" stop-color="#8E6B33"/><stop offset=".78" stop-color="#B8924F"/><stop offset="1" stop-color="#B8924F" stop-opacity="0"/></linearGradient></defs>' +
        '<path class="ol-t" d="M' + f(W / 2) + ' ' + Y + 'L0 ' + Y + 'M' + f(W / 2) + ' ' + Y + 'L' + W + ' ' + Y + '" fill="none" stroke="url(#ol-g)" stroke-width="1.4" pathLength="1"/>';
    }
    if (V === '6') {
      o = '<defs><linearGradient id="ol-h" gradientUnits="userSpaceOnUse" x1="0" x2="' + W + '" y1="0" y2="0"><stop offset="0" stop-color="#26221E" stop-opacity="0"/><stop offset=".3" stop-color="#26221E" stop-opacity=".55"/><stop offset=".7" stop-color="#26221E" stop-opacity=".55"/><stop offset="1" stop-color="#26221E" stop-opacity="0"/></linearGradient>' +
        '<radialGradient id="ol-o"><stop offset="0" stop-color="#46301A" stop-opacity=".28"/><stop offset="1" stop-color="#46301A" stop-opacity="0"/></radialGradient></defs>' +
        [C, R, M].map(function (b) { return '<ellipse cx="' + f(b[2]) + '" cy="' + (Y + 1) + '" rx="' + f(b[3] * .62) + '" ry="7" fill="url(#ol-o)"/>'; }).join('') +
        '<rect x="0" y="' + (Y - .5) + '" width="' + W + '" height="1" fill="url(#ol-h)"/>';
    }

    if (V === '7') { o = '<path d="M0 ' + Y + 'L' + W + ' ' + Y + '" stroke="#26221E" stroke-width="1"/>'; }
    if (V === '8') {
      var lg = (document.documentElement.lang || 'en').slice(0, 2), mot = { fr: 'OPINION · L’OR NE MEURT JAMAIS · S’OFFRIR UN BIJOU · LA NAISSANCE D’UNE ICÔNE · ', it: 'OPINIONE · ', zh: 'OPINION · ' }[lg] || 'OPINION · GOLD NEVER DIES · BUYING A JEWEL FOR ONESELF · THE BIRTH OF AN ICON · ', t8 = '';
      for (var r8 = 0; r8 < 14; r8++) t8 += mot;
      o = '<defs><clipPath id="ol-c"><rect x="0" y="0" width="' + W + '" height="' + H + '"/></clipPath></defs><text clip-path="url(#ol-c)" x="0" y="' + (Y + 2.2) + '" font-family="Outfit,sans-serif" font-size="6.2" letter-spacing="1.6" fill="#26221E" textLength="' + (W * 3) + '">' + t8 + '</text>';
    }
    if (V === '9') {
      var g9 = '', n9 = 400;
      for (var k9 = 0; k9 < 5; k9++) { var d9 = ''; for (var i9 = 0; i9 <= n9; i9++) { var x9 = W * i9 / n9; d9 += (i9 ? 'L' : 'M') + f(x9) + ' ' + f(Y + Math.sin(x9 / 9 + k9 * 1.26) * 3.2); } g9 += '<path d="' + d9 + '" fill="none" stroke="#A9864C" stroke-width=".55" opacity=".9"/>'; }
      o = '<path d="M0 ' + (Y - 4.5) + 'L' + W + ' ' + (Y - 4.5) + 'M0 ' + (Y + 4.5) + 'L' + W + ' ' + (Y + 4.5) + '" stroke="#26221E" stroke-width=".6"/>' + g9;
    }
    if (V === 'a') { o = '<defs><linearGradient id="ol-v" gradientUnits="userSpaceOnUse" x1="0" x2="' + W + '" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M0 ' + Y + 'L' + W + ' ' + Y + '" stroke="#26221E" stroke-width=".8" opacity=".7"/><path d="M0 ' + (Y + 1.2) + 'L' + W + ' ' + (Y + 1.2) + '" stroke="url(#ol-v)" stroke-width="1"/>'; reflets(); }
    if (V === 'b' || V === 'c') {
      var tx = [].slice.call(document.querySelectorAll('.op0 .n-tx')), r0 = sc.getBoundingClientRect(), sg = '';
      tx.forEach(function (b, i) { var t = b.querySelector('.t') || b, q = t.getBoundingClientRect(), c = (q.left + q.right) / 2 - r0.left, w = V === 'b' ? q.width + 40 : b.getBoundingClientRect().width - 30;
        sg += '<path class="ol-s" data-k="' + b.dataset.k + '" d="M' + f(c - w / 2) + ' ' + Y + 'L' + f(c + w / 2) + ' ' + Y + '"/>'; });
      o = '<g class="ol-g">' + sg + '</g>';
      if (V === 'c' && !svg.dataset.ev) { svg.dataset.ev = 1; tx.forEach(function (b) { var on = function (v) { return function () { svg.querySelectorAll('.ol-s').forEach(function (p) { p.classList.toggle('on', v && p.dataset.k === b.dataset.k); }); svg.classList.toggle('sv', v); }; }; b.addEventListener('mouseenter', on(true)); b.addEventListener('mouseleave', on(false)); b.addEventListener('focus', on(true)); b.addEventListener('blur', on(false)); }); }
    }
    if (svg.dataset.k !== o) { svg.dataset.k = o; svg.innerHTML = o; }
    return true;
  }
  /* a · les reflets : une copie retournée de chaque œuvre ronde sous le bord de la vitrine, qui s'efface vite */
  function reflets() {
    ['.o-couronne', '.o-montre'].forEach(function (q) { var im = sc.querySelector(q); if (!im) return; var rf = sc.querySelector('.ol-rf' + q.slice(2)); if (!rf) { rf = im.cloneNode(); rf.className = 'ol-rf ol-rf' + q.slice(2); rf.removeAttribute('alt'); rf.setAttribute('aria-hidden', 'true'); sc.appendChild(rf); }
      var a = im.getBoundingClientRect(), r = sc.getBoundingClientRect(); rf.style.left = (a.left - r.left) + 'px'; rf.style.width = a.width + 'px'; rf.style.top = (r.height + (r.bottom - a.bottom) + 1) + 'px'; rf.style.height = a.height + 'px'; });
  }
  function trait() { raf = 0; if (V !== '5' || !sc) return; var t = svg && svg.querySelector('.ol-t'); if (!t) return;
    var r = sc.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .95 - r.bottom) / (innerHeight * .4))); p = p * p * (3 - 2 * p);
    if (window.OL_P != null) p = window.OL_P; if (Math.abs(p - p5) < .001 && t.style.strokeDasharray) return; p5 = p;
    t.style.strokeDasharray = '.5 .5'; t.style.strokeDashoffset = String(.5 - p * .5); }
  addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(trait); }, { passive: true });
  addEventListener('resize', function () { dessin(); trait(); });
  var n = 0, t = setInterval(function () { if (dessin() || ++n > 100) { clearInterval(t); trait(); } }, 150);
  setInterval(function () { dessin(); trait(); }, 1500);
})();
