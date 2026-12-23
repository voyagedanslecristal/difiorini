/* The Art of Adornment · entretiens filmés : deux présences derrière le calque.
   Deux personnes se parlent derrière la feuille, éclairées de dos : on ne voit que leurs ombres, de profil, jamais un visage.
   Celle qui parle penche la tête et lève la main ; l'autre écoute, puis répond. Tout est dessiné ici, en direct, sur une toile 2D
   (aucune image, aucun portrait) : des contours tracés à la main, flous comme une ombre portée sur du papier.
   window.TAOAOmbres.dessiner(toile, T, o) : T en secondes ; o = { a: arrivée (0 à 1), e: écart entre les deux têtes, t: taille de la tête (part de la hauteur),
   y: haut du crâne (part de la hauteur), mx: lampe (-1 à 1), tel: 1 sur téléphone, nuit: 1 pour le contre-jour (silhouettes noires, liseré de lumière), c: couleur de l'ombre ou du liseré } */
(function () {
  'use strict';
  /* Les profils regardent vers la droite. Unité : la hauteur de la tête (0 au sommet du crâne, 1 sous le menton) ; x vers l'avant, 0 à l'oreille.
     cr : le crâne, un arc d'ellipse [centre x, centre y, rayon x, rayon y] du bas de la nuque (206°) au front (22°) ; v : le visage, du front au bas du cou ;
     n : la nuque, en remontant ; m : dans v, les points qui descendent quand on parle (premier, dernier) */
  var TETE = [
    /* celle de gauche : cheveux relevés en chignon bas */
    { c: [[-.388, .78], [-.428, .64], [-.452, .5], [-.455, .36], [-.432, .23], [-.378, .12], [-.292, .045], [-.18, .004], [-.06, -.014], [.07, -.006], [.19, .028], [.29, .088], [.358, .168], [.392, .25]],
      v: [[.408, .33], [.424, .4], [.43, .45], [.41, .497], [.432, .56], [.476, .628], [.512, .672], [.531, .692], [.53, .708], [.514, .722], [.452, .738], [.438, .765], [.462, .797], [.441, .818], [.453, .845], [.418, .878], [.424, .93], [.398, .974], [.345, .998],
        [.24, .994], [.168, 1.008], [.128, 1.045], [.108, 1.1], [.104, 1.2], [.125, 1.32], [.15, 1.62]],
      n: [[-.36, 1.62], [-.36, 1.3], [-.345, 1.15], [-.335, 1.02], [-.348, .9]], m: [15, 21] },
    /* celui de droite : cheveux courts, l'arcade et le nez plus forts */
    { c: [[-.4, .8], [-.446, .66], [-.47, .52], [-.474, .38], [-.452, .25], [-.402, .135], [-.318, .045], [-.2, -.015], [-.07, -.04], [.07, -.035], [.19, -.005], [.29, .055], [.362, .145], [.398, .245]],
      v: [[.414, .33], [.434, .4], [.449, .452], [.422, .498], [.45, .56], [.5, .626], [.54, .672], [.558, .694], [.555, .712], [.538, .726], [.464, .742], [.448, .77], [.468, .8], [.447, .822], [.458, .85], [.424, .884], [.44, .935], [.414, .984], [.355, 1.008],
        [.25, 1.002], [.185, 1.016], [.15, 1.05], [.136, 1.1], [.152, 1.16], [.14, 1.215], [.148, 1.32], [.17, 1.62]],
      n: [[-.39, 1.62], [-.39, 1.3], [-.375, 1.15], [-.37, 1.03], [-.385, .92]], m: [15, 21] }
  ];
  /* les épaules, de profil, un peu tournées vers nous : le col, la poitrine, le bas hors du cadre, puis le dos jusqu'au col */
  var BUSTE = [
    [[.13, 1.36], [.21, 1.45], [.33, 1.58], [.45, 1.82], [.49, 2.2], [.46, 3.4], [-.88, 3.4], [-.92, 2.3], [-.89, 1.95], [-.8, 1.7], [-.64, 1.5], [-.5, 1.38], [-.41, 1.31], [-.33, 1.26], [-.1, 1.3]],
    [[.17, 1.36], [.26, 1.45], [.39, 1.58], [.52, 1.82], [.57, 2.2], [.55, 3.4], [-1, 3.4], [-1.04, 2.3], [-1.01, 1.95], [-.92, 1.68], [-.74, 1.48], [-.56, 1.36], [-.45, 1.29], [-.36, 1.24], [-.12, 1.29]]
  ];
  var CHIGNON = [-.5, .7, .165, .15], PIVOT = [-.04, .8];
  TETE.forEach(function (t) { t.d = t.c.length; t.p = t.c.concat(t.v, t.n); });
  function bruit(t, g) { return (Math.sin(t + g * 1.7) + Math.sin(t * 2.31 + g * 4.1) * .6 + Math.sin(t * 4.07 + g * 2.3) * .3) / 1.9; }
  function lisse(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  /* tous les contours tournent dans le même sens : ils s'ajoutent, sans jamais se trouer */
  function sens1(P) { var s = 0, i, n = P.length; for (i = 0; i < n; i++) s += P[i][0] * P[(i + 1) % n][1] - P[(i + 1) % n][0] * P[i][1]; return s < 0 ? P.reverse() : P; }
  /* une courbe fermée qui passe par tous les points */
  function courbe(p, P) {
    sens1(P); var n = P.length, i, a, b, c, d; p.moveTo(P[0][0], P[0][1]);
    for (i = 0; i < n; i++) { a = P[(i + n - 1) % n]; b = P[i]; c = P[(i + 1) % n]; d = P[(i + 2) % n];
      p.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); }
    p.closePath();
  }
  function polygone(p, P) { sens1(P); p.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) p.lineTo(P[i][0], P[i][1]); p.closePath(); }
  /* une phalange, un avant-bras : deux ronds reliés */
  function gelule(x1, y1, r1, x2, y2, r2) {
    var f = Math.atan2(y2 - y1, x2 - x1), P = [], k, a, N = 7;
    for (k = 0; k <= N; k++) { a = f + Math.PI / 2 + k * Math.PI / N; P.push([x1 + r1 * Math.cos(a), y1 + r1 * Math.sin(a)]); }
    for (k = 0; k <= N; k++) { a = f - Math.PI / 2 + k * Math.PI / N; P.push([x2 + r2 * Math.cos(a), y2 + r2 * Math.sin(a)]); }
    return P;
  }
  /* la main de celui qui parle. Repère : a vers le pouce, b vers le bout des doigts.
     tour : 0 la paume de face, 1 la main vue par la tranche ; ouv : doigts écartés ; pli : doigts repliés (chaque doigt un peu plus que le précédent) */
  var DOIGTS = [[.135, 6, .37, .1], [.045, 1, .41, .3], [-.045, -4, .38, .5], [-.135, -10, .3, .72]], PHAL = [.46, .3, .24], RAY = [.046, .041, .035, .028], PLIE = [.4, .75, .6];
  function main(tour, ouv, pli) {
    var c = Math.cos(tour * Math.PI / 2), sn = Math.sin(tour * Math.PI / 2), la = c + .36 * sn, S = [], i, k, d, an, l, x, y, x2, y2, pl;
    S.push([[-.11 * la, -.1], [.11 * la, -.1], [.17 * la, .04], [.2 * la, .2], [.195 * la, .44], [-.185 * la, .44], [-.19 * la, .16], [-.16 * la, .02]]);
    for (i = 3; i >= 0; i--) { d = DOIGTS[i]; pl = pli * (.3 + d[3]); an = d[1] * (1 + .8 * ouv) * c * Math.PI / 180 + pl * sn * .25; l = d[2] * (1 - .3 * pl * c); x = d[0] * la; y = .42;
      for (k = 0; k < 3; k++) { an += pl * sn * PLIE[k]; x2 = x + Math.sin(an) * l * PHAL[k]; y2 = y + Math.cos(an) * l * PHAL[k]; S.push(gelule(x, y, RAY[k], x2, y2, RAY[k + 1])); x = x2; y = y2; } }
    an = ((44 + 14 * ouv) * c + 24 * sn) * Math.PI / 180; x = .16 * la + .05 * sn; y = .1; x2 = x + Math.sin(an) * .24; y2 = y + Math.cos(an) * .24; S.push(gelule(x, y, .068, x2, y2, .054));
    an -= .25 * c - .2 * sn; S.push(gelule(x2, y2, .054, x2 + Math.sin(an) * .17, y2 + Math.cos(an) * .17, .043));
    return S;
  }
  /* la pose d'une des deux personnes à l'instant T ; parle : 0 (elle écoute) à 1 (elle parle) */
  function pose(i, T, parle, geste) {
    var g = i * 7.3, env = .5 + .5 * Math.sin(T * .9 + g), syl = Math.pow(.5 + .5 * Math.sin(T * 27 + g + 3 * Math.sin(T * 3.1)), 1.5) * (.35 + .65 * env);
    var hoche = Math.pow(Math.max(0, Math.sin(T * 1.21 + g * 2)), 10) * (1 - parle);
    return { rot: .04 * bruit(T * .33, g) + parle * .028 * Math.sin(T * 5.2 + g) * env - parle * .035 + hoche * .07,
      dx: .035 * bruit(T * .21, g + 2) + .07 * parle, dy: .012 * bruit(T * .27, g + 5) + hoche * .012, m: .03 * parle * syl,
      pres: 1 + .05 * bruit(T * .17, g + 9) - .05 * parle,
      /* la main : levée quand on parle */
      lev: parle, mx: .92 + .2 * bruit(T * .57, g + 11) + .2 * geste, my: 2.98 - 1.24 * lisse(geste * 1.12) + .1 * bruit(T * .83, g + 13), mr: -.78 + .4 * geste + .26 * bruit(T * .61, g + 17),
      tour: .34 + .3 * bruit(T * .53, g + 29), ouv: .25 + .5 * geste + .25 * bruit(T * .7, g + 19), pli: .62 - .34 * geste + .2 * bruit(T * .6, g + 23) };
  }
  /* les contours d'une personne, en pixels de la toile : [le corps, la main] */
  function chemins(i, q, s, ox, oy, sens, dec) {
    var c = Math.cos(q.rot), sn = Math.sin(q.rot), t = TETE[i], H = t.p, P = [], k, x, y, w, corps = new Path2D(), mn = null, m0 = t.d + t.m[0], m1 = t.d + t.m[1];
    function T(x, y) { return [dec + ox + sens * (x + q.dx) * s, oy + (y + q.dy) * s]; }
    function Tt(x, y) { var dx = x - PIVOT[0], dy = y - PIVOT[1]; return T(PIVOT[0] + dx * c - dy * sn, PIVOT[1] + dx * sn + dy * c); }
    for (k = 0; k < H.length; k++) { x = H[k][0]; y = H[k][1];
      if (k >= m0 && k <= m1) { w = Math.sin((k - m0 + .7) / (m1 - m0 + 1.4) * Math.PI); y += q.m * w; x -= q.m * w * .3; }
      /* le bas du cou reste dans le col */
      P.push(y > 1.5 ? T(x, y) : Tt(x, y)); }
    courbe(corps, P);
    if (!i) { P = []; for (k = 0; k < 14; k++) { w = k / 14 * 2 * Math.PI; P.push(Tt(CHIGNON[0] + CHIGNON[2] * Math.cos(w), CHIGNON[1] + CHIGNON[3] * Math.sin(w))); } courbe(corps, P); }
    courbe(corps, BUSTE[i].map(function (p) { return T(p[0], p[1]); }));
    if (q.lev > .02) { mn = new Path2D(); var cr = Math.cos(q.mr), sr = Math.sin(q.mr), E = .9;
      main(q.tour, q.ouv, q.pli).forEach(function (poly) { polygone(mn, poly.map(function (p) { var a = p[0] * E, b = p[1] * E; return T(q.mx + a * cr + b * sr, q.my + a * sr - b * cr); })); });
      /* l'avant-bras descend vers le coude, hors du cadre */
      polygone(mn, gelule(q.mx - .05 * sr, q.my + .05 * cr, .118 * (Math.cos(q.tour * 1.57) + .36 * Math.sin(q.tour * 1.57)), q.mx - .6 + .2 * sr, q.my + 1.3, .2).map(function (p) { return T(p[0], p[1]); })); }
    return [corps, mn];
  }
  var OFF = 6000, aux = null, petit = null, halo = null;
  function dessiner(cv, T, o) {
    o = o || {}; var x = cv.getContext('2d'), W = cv.width, Hh = cv.height, a = o.a == null ? 1 : o.a, tel = !!o.tel, nuit = !!o.nuit, i, F = [];
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.shadowColor = 'transparent'; x.clearRect(0, 0, W, Hh);
    if (a <= .001 && !nuit) return;
    /* le tour de parole : huit secondes et demie chacun, un silence entre les deux ; deux gestes de la main par tour */
    var P = 8.5, u = T / P, qui = ((Math.floor(u) % 2) + 2) % 2, ph = u - Math.floor(u), par = lisse(ph / .12) * (1 - lisse((ph - .84) / .12)), geste = par * (.4 + .6 * (.5 - .5 * Math.cos(2 * Math.PI * (ph - .04) * 2.25)));
    var s = Hh * (o.t || .5), e = o.e == null ? 1 : o.e, cx = [W * .5 - (tel ? s * .98 : W * .385 * e), W * .5 + (tel ? s * .98 : W * .385 * e)], oy = Hh * (o.y || .115);
    var lampe = (o.mx || 0) * s * .06, loin = 1 - a;
    for (i = 0; i < 2; i++) {
      var q = pose(i, T, i === qui ? par : 0, i === qui ? geste : 0), sens = i ? -1 : 1, k = s * q.pres * (1 + .16 * loin); if (tel) q.mx = .55 + (q.mx - 1) * .6;
      var ch = chemins(i, q, k, cx[i] - (nuit ? 0 : lampe * (1 + loin)) - sens * loin * .12 * s, oy - (k - s) * .5, sens, -OFF);
      F.push({ c: ch[0], m: ch[1], lev: ch[1] ? Math.min(1, q.lev * 1.6) : 0, sens: sens, k: k, fl: s * (.03 + .035 * (q.pres - .9)) * (1 + 3.2 * loin) * (o.net || 1), h: q.lev });
    }
    if (!nuit) {
      /* l'ombre sur le papier : un halo large, puis le corps de l'ombre ; la main, plus près de la feuille, est plus nette */
      x.shadowOffsetX = OFF; x.shadowOffsetY = 0;
      F.forEach(function (f) {
        x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = f.fl * 4.2; x.fill(f.c); x.shadowColor = 'rgba(0,0,0,.82)'; x.shadowBlur = f.fl * 1.25; x.fill(f.c);
        if (f.m) { x.shadowColor = 'rgba(0,0,0,' + (.8 * f.lev).toFixed(3) + ')'; x.shadowBlur = f.fl * .75 * (1.6 - .6 * f.h); x.fill(f.m); } });
      x.shadowColor = 'transparent'; x.shadowBlur = 0; x.shadowOffsetX = 0;
      /* la teinte de l'ombre : une encre grise, à peine bleutée */
      x.globalCompositeOperation = 'source-in'; x.fillStyle = o.c || 'rgb(44,44,54)'; x.fillRect(0, 0, W, Hh); x.globalCompositeOperation = 'source-over'; return;
    }
    /* le contre-jour : les silhouettes restent noires, un liseré de lumière court sur ce qui regarde la lampe (le front, le nez, les lèvres, la main).
       Le liseré est la silhouette moins elle-même, décalée vers la nuque. Aucun flou coûteux : la silhouette décalée est dessinée quatre fois plus petite,
       et c'est son agrandissement qui adoucit le bord intérieur du liseré ; le halo est le liseré lui-même, réduit puis agrandi.
       La lumière vient d'entre les deux personnes : elle s'éteint vers les nuques (le dégradé du remplissage) et vers le bas. */
    var r4 = .5, w4 = Math.ceil(W * r4), h4 = Math.ceil(Hh * r4);
    if (!aux || aux.width !== W || aux.height !== Hh) { aux = document.createElement('canvas'); aux.width = W; aux.height = Hh; petit = document.createElement('canvas'); petit.width = w4; petit.height = h4; halo = document.createElement('canvas'); halo.width = w4; halo.height = h4; }
    var y = aux.getContext('2d'), z = petit.getContext('2d'), v = halo.getContext('2d'), d = s * .024, x0 = (cx[0] - .5 * s) / W, x1 = (cx[0] + .2 * s) / W, ok = x0 > 0 && x1 < .5;
    function fondu(c, rgb) { var g = c.createLinearGradient(-OFF, 0, W - OFF, 0), A = function (p, al) { g.addColorStop(p, 'rgba(' + rgb + ',' + al + ')'); };
      if (ok) { A(0, .05); A(Math.max(.001, x0), .07); A(x1, 1); A(1 - x1, 1); A(Math.min(.999, 1 - x0), .07); A(1, .05); } else { A(0, .1); A(.3, 1); A(.7, 1); A(1, .1); } return g; }
    x.fillStyle = 'rgb(5,6,9)'; x.setTransform(1, 0, 0, 1, OFF, 0);
    F.forEach(function (f) { x.globalAlpha = .97; x.fill(f.c); if (f.m) { x.globalAlpha = .97 * f.lev; x.fill(f.m); } });
    z.setTransform(1, 0, 0, 1, 0, 0); z.globalCompositeOperation = 'source-over'; z.globalAlpha = 1; z.clearRect(0, 0, w4, h4); z.fillStyle = '#000';
    y.setTransform(1, 0, 0, 1, 0, 0); y.globalCompositeOperation = 'source-over'; y.globalAlpha = 1; y.clearRect(0, 0, W, Hh); y.fillStyle = fondu(y, o.c || '255,241,222'); y.setTransform(1, 0, 0, 1, OFF, 0);
    F.forEach(function (f) {
      var dx = -f.sens * d * (1 - .45 * f.sens * (o.mx || 0)), dy = d * .22;
      y.globalAlpha = 1; y.fill(f.c); if (f.m) { y.globalAlpha = f.lev; y.fill(f.m); }
      z.setTransform(r4, 0, 0, r4, (OFF + dx) * r4, dy * r4); z.fill(f.c); if (f.m) z.fill(f.m); });
    y.setTransform(1, 0, 0, 1, 0, 0); y.globalAlpha = 1; y.imageSmoothingEnabled = true; y.globalCompositeOperation = 'destination-out'; y.drawImage(petit, 0, 0, w4, h4, 0, 0, w4 / r4, h4 / r4);
    var yb = Math.round(oy + .9 * s), g2 = y.createLinearGradient(0, yb, 0, oy + 1.9 * s); g2.addColorStop(0, '#000'); g2.addColorStop(1, 'rgba(0,0,0,.3)');
    y.save(); y.beginPath(); y.rect(0, yb, W, Hh - yb); y.clip(); y.globalCompositeOperation = 'destination-in'; y.fillStyle = g2; y.fillRect(0, yb, W, Hh - yb); y.restore();
    v.setTransform(1, 0, 0, 1, 0, 0); v.globalAlpha = 1; v.globalCompositeOperation = 'copy'; v.imageSmoothingEnabled = true; v.imageSmoothingQuality = 'medium'; v.drawImage(aux, 0, 0, w4, h4);
    v.globalCompositeOperation = 'source-in'; v.fillStyle = 'rgb(255,170,96)'; v.fillRect(0, 0, w4, h4);
    x.setTransform(1, 0, 0, 1, 0, 0); x.imageSmoothingEnabled = true; x.globalAlpha = .8 * a; x.globalCompositeOperation = 'lighter'; x.drawImage(halo, 0, 0, w4, h4, 0, 0, w4 / r4, h4 / r4); x.globalAlpha = a;
    x.globalCompositeOperation = 'source-over'; x.drawImage(aux, 0, 0); x.globalAlpha = 1;
  }
  window.TAOAOmbres = { dessiner: dessiner };
})();
