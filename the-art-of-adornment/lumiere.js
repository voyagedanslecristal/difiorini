/* LA LUMIÈRE SUR LES TABLEAUX DE LA UNE, 30 décembre 2026.
   (Laura-Rachel : « à chaque image, un tracé de lumière vient mettre en avant ce qui est important dans l'image », puis « propose plus élégant », puis « améliore encore », puis « je vois toujours pas le tracé lumineux ».)
   Un trait ivoire très fin fait le tour de l'objet, puis l'objet s'éclaire : le tableau baisse à peine, un jour venu d'en haut à gauche le traverse et se pose sur l'objet qui compte ; les parties claires (métal, verre, perles, peau) prennent la lumière, les ombres restent des ombres. Au téléphone, le tableau se rapproche en même temps, très lentement.
   Quand un tableau est posé, une.js envoie « une-posee » ; quand il part ou que le doigt le prend, « une-part ».
   Pour ajouter un tableau : son contour dans O (dix-millièmes de la largeur de l'image, premier point puis écarts), sa ligne dans T, son réglage dans R. Un contour revient à son départ, sauf ceux de OUVERTS. */
(function () {
  'use strict';
  var O = {
  rubens: [[61647,18794,-57,-72,-19,-93,-4,-95,-1,-95,-9,-95,-17,-93,-16,-94,-14,-94,-5,-95,8,-95,17,-93,27,-91,37,-88,49,-81,64,-70,75,-59,81,-48,88,-36,90,-31,92,-24,94,-17,91,-24,77,-54,52,-79,24,-92,-26,-90,-22,-91,23,-92,39,-87,40,-86,32,-90,30,-90,37,-87,60,29,32,89,30,91,38,86,48,83,46,83,29,90,-17,92,-30,90,19,92,62,69,91,-5,85,-43,87,-37,95,-6,94,14,91,25,90,31,87,38,83,47,76,56,70,65,62,72,50,80,41,86,30,90,17,94,6,95,2,95,-2,95,-10,94,-24,92,-55,76,-86,38,-94,13,-95,7,-94,10,-95,10,-95,6,-95,4,-95,5,-94,7,-95,12,-91,23,-76,55,-54,78,-76,55,-93,17,-95,3,-95,-1,-95,-1,-95,3,-94,12,-93,19,-93,20,-93,20,-93,19,-93,20],[61706,18388,91,-25,92,-25,93,-22,93,-20,93,-18,94,-14,94,-11,95,-10,95,-8,94,-7,95,-6,95,-4,95,0,95,2,95,6,95,8,95,8,94,10,95,9,94,10]],
  lavoisier: [[8108,4769,-6,40,6,40,-32,29,-45,-5,-43,10,-7,44,31,26,47,0,39,20,39,21,45,-6,40,-17,47,0,45,5,42,13,35,29,30,35,15,41,6,45,6,44,-13,42,-41,16,-44,6,-48,0,-45,6,-47,0,-45,6,-41,13,-16,40,0,48,6,45,5,44,0,48,-5,45,0,47,0,47,0,47,0,47,0,48,-2,47,-4,45,0,47,0,47,0,48,0,47,0,47,0,47,0,48,0,47,0,47,0,47,0,47,0,48,6,45,0,47,0,47,0,47,8,44,13,42,13,42,21,38,29,35,26,37,33,34,37,23,38,23,21,38,3,47,0,47,0,47,5,45,6,45,28,36,12,42,-21,38,-7,44,11,43,12,42,-18,40,-22,39,-4,45,-2,46,0,47,0,48,-10,43,-29,35,-37,25,-35,30,-22,38,-20,39,-9,43,6,40,32,29,41,15,44,8,45,6,45,5,47,0,45,-5,45,-6,45,-6,42,-11,45,-6,45,-6,47,0,47,0,25,-33,-6,-45,-16,-41,-21,-38,-30,-33,-38,-24,-36,-25,-26,-36,-12,-43,-6,-45,0,-47,0,-47,-6,-45,-25,-37,-20,-38,22,-39,40,4,40,-3,7,-45,0,-47,-21,-36,-41,15,-38,-6,-21,-38,21,-39,8,-44,6,-45,0,-47,0,-47,0,-48,16,-40,37,-25,38,-22,29,-35,18,-40,29,-35,21,-38,13,-42,9,-44,3,-46,0,-47,0,-47,0,-48,-1,-46,-5,-46,0,-47,0,-47,0,-47,0,-48,-6,-44,0,-48,0,-47,-6,-45,0,-47,0,-47,-5,-45,0,-47,-6,-45,0,-47,0,-48,-6,-45,0,-47,-6,-45,0,-47,0,-47,0,-47,6,-45,-6,-45,-5,-45,-33,-28,-33,-26,-9,-43,0,-47,-6,-45,-12,-43,3,-46,25,-37,37,-25,4,-40,-40,-17,-48,0,-47,0,-45,6,-10,36,29,32,29,35,6,45,-8,44,-4,46,0,47,-7,45,-38,21,-47,0,-42,-13,-17,-40,-4,-45,-6,-45,-12,-43,-14,-41,-25,-37,-37,-24,-40,-17,-40,-17,-43,-12,-39,-19,-21,-39,18,-40,-12,-34,-47,-1]],
  pearce: [[3709,4258,-42,13,-44,8,-44,9,-40,16,-35,30,-25,37,-15,41,-4,46,-31,32,-36,28,-30,35,-35,30,-27,36,-18,40,-4,46,-24,37,-31,35,-33,33,-28,36,-21,39,-21,39,-10,43,-4,46,9,44,30,26,36,-27,25,-38,24,-37,32,-32,42,-12,42,13,44,9,42,12,31,27,-16,41,-30,35,-31,34,-22,39,-26,36,-25,37,-21,39,-18,40,32,25,43,-10,40,-19,38,-21,41,-15,41,-15,44,7,38,21,39,21,35,31,30,35,28,36,32,33,33,32,36,27,36,28,35,30,36,28,40,18,38,21,40,19,40,18,41,15,44,9,40,16,38,22,37,26,35,31,37,24,36,28,35,30,35,29,36,29,37,24,36,28,36,27,35,30,42,3,21,-38,16,-41,12,-43,15,-41,17,-40,17,-40,18,-40,21,-39,22,-38,21,-39,18,-40,22,-38,20,-39,22,-39,22,-38,25,-37,0,-40,-36,-21,-41,-17,-39,-18,-39,-21,-38,-22,-42,-13,-43,-13,-43,-8,-42,-13,-40,-20,-39,-19,-36,-27,-36,-27,-36,-28,-34,-33,-24,-38,-20,-39,-17,-40,-21,-39,-22,-38,-24,-37,-27,-37,-28,-36,-24,-37,-28,-36,-27,-36,-31,-35,-30,-34,-35,-31,-33,-33,-34,-34,-27,-36,-31,-35,-30,-34,-34,-34,-36,-27,-37,-25,-40,-17]],
  main: [[5106,4803,-41,14,-35,30,-32,32,-30,33,-14,41,-27,31,-42,12,-29,33,-4,45,20,38,41,15,44,9,40,17,39,19,39,21,-26,25,-46,3,-47,-1,-46,-2,-48,0,-47,0,-39,14,-8,43,29,32,42,13,44,9,43,-4,45,-5,47,0,46,3,47,0,45,6,44,9,39,17,43,12,41,14,41,15,40,17,40,18,42,12,42,13,39,21,34,31,37,23,38,23,36,26,36,28,36,28,35,29,35,29,35,30,30,32,25,37,35,29,35,30,38,24,40,15,44,-4,9,-42,-4,-46,-6,-45,-12,-42,-11,-42,-9,-44,-9,-43,-6,-45,-14,-41,-12,-43,-17,-40,-19,-39,-27,-36,-33,-31,-41,-14,-43,-9,-38,-22,-36,-28,-36,-27,-38,-22,-30,-34,-27,-36,-27,-36,-32,-32,-34,-33,-34,-32,-34,-31,-34,-31,-37,-25,-36,-27,-39,-20,-41,-14,-43,-12,-43,-9,-45,-6,-46,-3]],
  medee: [[4318,4847,15,44,7,47,4,47,2,47,2,48,2,47,1,47,3,47,3,47,4,47,4,47,4,47,5,47,4,47,4,47,5,47,4,47,4,47,4,47,4,47,5,48,4,47,2,47,1,47,-1,47,-2,47,-2,47,-2,48,-1,47,1,47,3,47,8,47,18,43,36,29,47,7,47,-8,45,-12,44,-17,44,-18,43,-19,43,-19,43,-19,44,-18,45,-16,44,-16,44,-16,44,-17,44,-18,44,-18,43,-18,44,-19,43,-18,44,-18,44,-18,44,-17,44,-15,45,-15,45,-13,46,-14,45,-14,44,-16,44,-18,42,-20,41,-25,37,-29,34,-33,30,-36,29,-38,26,-39,24,-40,23,-41,23,-42,23,-41,23,-42,22,-41,21,-42,20,-43,19,-43,18,-44,16,-45,13,-45,10,-46,2,-47,-6,-47,-11,-46,-17,-44,-24,-40,-26,-39,6,-33,47,7,45,14,42,20,38,29,27,38,21,43,17,44,15,44,16,45,17,44,19,43,21,42,21,43,20,42,19,43,18,44,16,45,12,45,11,46,10,46,9,47,7,46,7,47,5,47,3,47,3,47,1,48,-1,47,-2,47,-4,47,-5,47,-6,47,-7,46,-9,47,-10,46,-11,46,-13,45,-14,45,-15,45,-17,44,-19,44,-19,42,-21,43,-22,41,-23,42,-24,40,-25,41,-25,40,-25,40,-27,39,-27,38,-29,38,-30,36,-30,36,-33,34,-34,33,-35,32,-36,30,-38,29,-38,27,-39,27,-40,25,-40,24,-42,23,-41,22,-43,20,-44,18,-44,16,-45,15,-45,14,-46,13,-45,13,-46,12,-45,12,-46,13,-46,11,-45,12,-46,10,-46,10,-47,10,-46,10,-46,9,-47,8,-46,9,-46,10,-46,10,-47,9,-46,9,-47,8,-47,5,-47,0,-45,-12,-36,-30,-18,-43,-4,-47,5,-47,15,-44,22,-42,24,-41,24,-40,25,-41,23,-41,20,-43,16,-44,14,-45,11,-46,7,-46,4,-48,2,-47,1,-47,0,-47,-3,-47,-7,-47,-16,-44,-31,-36,-39,-25,-45,-15,-47,-8,-47,-1,-47,4,-46,9,-45,15,-43,19,-43,20,-42,21,-42,22,-42,22,-42,21,-42,21,-44,17,-44,3,8,-45,24,-40,26,-40,27,-38,28,-38,28,-39,27,-38,26,-40,23,-41,20,-43,20,-42,17,-44,4,-47,-39,-13,-44,17,-42,21,-42,23,-41,22,-42,22,-43,19,-45,15,-45,-8,-21,-41,-3,-47,2,-48,5,-47,6,-47,4,-46,5,-47,5,-47,7,-47,7,-47,8,-46,8,-47,8,-46,9,-47,9,-46,9,-46,9,-47,8,-46,9,-47,9,-46,9,-46,9,-47,11,-46,10,-46,13,-45,13,-46,16,-44,18,-44,21,-42,22,-42,25,-40,27,-38,29,-38,35,-31,39,-26,39,-27,39,-26]],
  cosimo: [[6550,2500,-3,28,-3,29,-1,29,2,28,5,28,11,27,15,24,17,23,19,21,23,17,24,15,22,19,16,24,13,25,15,25,16,24,17,23,19,21,21,19,22,18,23,18,21,19,21,19,24,16,25,14,25,15,23,17,21,18,22,19,23,17,24,15,25,14,23,17,20,21,17,23,14,24,13,26,10,27,7,28,3,28,-3,29,-6,28,-9,27,-11,26,-12,26,-14,25,-16,24,-21,20,-22,17,-25,15,-25,14,-26,10,-27,11,-27,10,-26,11,-27,10,-26,12,-26,12,-26,13,-25,12,-26,13,-25,13,-26,12,-27,11,-27,10,-27,10,-25,12,-25,14,-24,16,-24,16,-23,17,-23,17,-22,18,-23,18],[7364,2743,-3,28,-8,28,-19,21,-24,16,-25,14,-27,11,-27,8,-27,10,-26,12,-27,13,-26,11,-27,11,-26,11,-25,14,-19,22,-20,20,-27,10,-28,7,-27,9,-27,10,-27,11,-27,11,-26,12,-26,12,-26,12,-27,9,-28,8,-28,8,-26,11,-26,14,-26,11,-28,8,-28,5,-28,1,-25,-14,-19,-22,-9,-27,6,-28],[6429,3357,10,27,11,28,11,26,12,27,12,27,14,25,16,24,17,24,18,24,18,22,19,22,21,21,20,21,20,21,22,20,25,14,27,12,27,10,28,7,29,2,30,2,28,7,25,14,24,17,25,16,26,13,27,10,27,11,25,16,21,19,21,21,21,20,21,20,20,22,16,24,16,25]],
  balance: [[4694,6024,-6,-230,-6,-235,200,6,212,11,218,12,200,18,6,276,0,306],[4694,6024,-47,182,-47,170,-41,30,76,23,130,-5,82,-30,-41,-35,-53,-183,-59,-152],[5518,6188,-36,106,-35,82,-41,30,76,23,94,-5,77,-30,-53,-41,-35,-82,-47,-83]]
  };
  var OUVERTS = { cosimo: [1, 1, 1], balance: [1, 1, 1], rubens: [0, 1] }, FINS = { rubens: 10 };   /* la couronne est toute petite : ses points sont en cent-millièmes */
  /* fichier de l'image : [contour, puis pour les cadrages d'ordinateur : échelle, décalage x, décalage y, en part de la largeur] */
  var T = {
    'une-rubens-m': ['rubens'], 'une-rubens': ['rubens'],                                  /* la couronne */
    'une-lavoisier-m': ['lavoisier'], 'une-lavoisier': ['lavoisier', 1, 0, -.252],         /* l'appareil de verre du laboratoire */
    'une-vermeer-m': ['balance'], 'une-vermeer': ['main', .9957, .0029, -.0814],           /* la balance ; sur grand écran elle sort du cadre : la main qui la tient */
    'une-pearce-m': ['pearce'], 'une-pearce': ['pearce', 1.0006, -.0004, -.0586],          /* la main qui sait */
    'une-medee-m': ['medee'], 'une-cosimo': ['cosimo']                                     /* les rangs de corail ; les perles dans la tresse */
  };
  /* fondu des bords en points, force, option : r = seul le rouge s'allume (les coraux, pas la robe) ; p = un second contour à éclairer, sans trait ; t = pas de trait sur grand écran, où le titre passe dessus */
  var R = { balance: { f: 13, a: .95, p: 'main' }, main: { f: 22, a: .6, t: 1 }, medee: { f: 7, a: .9, r: 1 }, cosimo: { f: 9, a: .85 }, rubens: { f: 10, a: 1 }, pearce: { f: 18, a: .9, t: 1 }, lavoisier: { f: 9, a: .95 } };
  var tc = document.createElement('canvas'), x = tc.getContext('2d'), nuit = document.createElement('i'), tr = null, cadre = 0, avant = 0, M = 50, large = matchMedia('(min-width:1100px),(min-width:1020px) and (orientation:landscape)');
  [nuit, tc].forEach(function (e) { e.className = 'hr-lu'; e.setAttribute('aria-hidden', 'true'); });
  /* essai ?am=1 : plus de temps, contour plus souple ; ?am=2 : et le nom de l'objet, en légende (30 décembre 2026, « propose des améliorations ») */
  var AM = +((/[?&]am=([12])/.exec(location.search) || [])[1] || 1), nm = null,
    N = { rubens: ['La couronne', 'The crown', 'La corona', '王冠', .5, 1.12, 0], lavoisier: ['L’appareil de verre', 'The glass apparatus', 'L’apparecchio di vetro', '玻璃仪器', -.12, .8, 1], balance: ['La balance', 'The balance', 'La bilancia', '天平', 1.12, .42, 2], pearce: ['La main du joaillier', 'The jeweller’s hand', 'La mano del gioielliere', '匠人之手', .5, 1.08, 0], medee: ['Les rangs de corail', 'The strands of coral', 'I fili di corallo', '珊瑚串', .5, 1.04, 0], cosimo: ['Les perles tressées', 'The braided pearls', 'Le perle intrecciate', '发间珍珠', 1.1, .5, 2], main: 0 };
  function doux(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
  function chemin(q, ouvert, c, u) {
    var P = [q[0], q[1]], k, d = [0], n = 0, C = [], N;
    for (k = 2; k < q.length; k += 2) P.push(P[k - 2] + q[k], P[k - 1] + q[k + 1]);
    for (k = 0; k < P.length; k += 2) { P[k] = P[k] / u * (c[1] || 1) + (c[2] || 0); P[k + 1] = P[k + 1] / u * (c[1] || 1) + (c[3] || 0); }
    N = P.length; if (ouvert) C.push(P[0], P[1]);
    for (k = 0; k < (ouvert ? N - 2 : N); k += 2) { var w = (k + 2) % N, zx = P[w] - P[k], zy = P[w + 1] - P[k + 1]; C.push(P[k] + zx / 4, P[k + 1] + zy / 4, P[k] + zx * .75, P[k + 1] + zy * .75); }
    if (ouvert) C.push(P[N - 2], P[N - 1]); else C.push(C[0], C[1]);
    if (AM) for (var t = 0; t < 2; t++) { var c2 = [C[0], C[1]]; for (k = 0; k < C.length - 2; k += 2) c2.push(C[k] * .75 + C[k + 2] * .25, C[k + 1] * .75 + C[k + 3] * .25, C[k] * .25 + C[k + 2] * .75, C[k + 1] * .25 + C[k + 3] * .75); c2.push(C[C.length - 2], C[C.length - 1]); C = c2; }
    for (k = 2; k < C.length; k += 2) { n += Math.hypot(C[k] - C[k - 2], C[k + 1] - C[k - 1]); d.push(n); }
    return { P: C, d: d, n: n };
  }
  function traits(k, c) { return O[k].map(function (q, i) { var o = (OUVERTS[k] || [])[i], l = chemin(q, o, c, 1e4 * (FINS[k] || 1)); l.o = o; return l; }); }
  function allume(e) {
    var h = e.detail.une, im = e.detail.image, d = im.parentNode, c = T[(im.src.split('/').pop() || '').split('.')[0]]; finir(); if (!c) return;
    var g = R[c[0]], L = traits(c[0], c), nt = L.length; L = L.concat(g.p ? traits(g.p, c) : []); var b = [9, 9, -9, -9];
    L.forEach(function (l) { for (var k = 0; k < l.P.length; k += 2) { b[0] = Math.min(b[0], l.P[k]); b[1] = Math.min(b[1], l.P[k + 1]); b[2] = Math.max(b[2], l.P[k]); b[3] = Math.max(b[3], l.P[k + 1]); } });
    tr = { c: c[0], nt: nt, g: g, t: -.1, f: 1, off: 0, L: L, b: b, h: h, d: d, im: im, obj: null }; tc.style.visibility = 'hidden'; nuit.style.cssText = 'opacity:0';
    d.insertBefore(nuit, im); if (tc.parentNode !== h) h.appendChild(tc);   /* l'ombre dans le cadre du tableau ; la lumière au-dessus des voiles de la une, sinon ils l'éteignent */
    approche(); avant = 0; if (!cadre) cadre = requestAnimationFrame(pas);
  }
  /* au téléphone, le regard s'avance vers l'objet ; sur grand écran non, la figure du titre est posée ailleurs et ne suivrait pas */
  function approche() {
    var s = tr.im.style, k = parseFloat(s.width), d = tr.d; if (large.matches || !d.animate || d._va) return; d._va = 1;
    d.style.transformOrigin = parseFloat(s.left) + (tr.b[0] + tr.b[2]) / 2 * k + 'px ' + (parseFloat(s.top) + (tr.b[1] + tr.b[3]) / 2 * k) + 'px'; d.animate([{ scale: 1 }, { scale: 1.035 }], { duration: 7000, easing: 'cubic-bezier(.35,0,.4,1)', fill: 'forwards' });
  }
  function eteint() { if (tr) tr.off = 1; }
  function finir() { tr = null; tc.style.visibility = 'hidden'; nuit.style.opacity = 0; if (nm) nm.style.opacity = 0; }
  function pas(t) {
    cadre = 0; if (!tr) return; var dt = avant ? Math.min(.1, (t - avant) / 1000) : 0; avant = t;
    if (!tr.im.isConnected || !tr.h.isConnected) return finir();
    tr.t += dt; if (tr.off || tr.t > (AM ? 4.7 : 3.3)) tr.f -= dt / (tr.off ? .6 : 1.3); if (tr.f <= 0) return finir();
    if (tr.t > 0) eclaire(); cadre = requestAnimationFrame(pas);
  }
  /* l'objet, repris dans la peinture : les clairs montent, les ombres restent */
  function objet(n, w, h, ox, oy, k) {
    var W = Math.round(w * n), H = Math.round(h * n), m = document.createElement('canvas'), g = m.getContext('2d', { willReadFrequently: true }), f = tr.g.f; m.width = W; m.height = H;
    g.setTransform(n, 0, 0, n, -4 * W, 0); g.shadowColor = '#000'; g.shadowBlur = f * n; g.shadowOffsetX = 4 * W; g.lineJoin = g.lineCap = 'round';
    tr.L.forEach(function (l) { g.beginPath(); for (var i = 0; i < l.P.length; i += 2) g.lineTo(ox + k * l.P[i], oy + k * l.P[i + 1]); g.lineWidth = l.o ? f * .9 : f * .5; if (!l.o) g.fill(); g.stroke(); });
    g.shadowColor = 'transparent'; g.setTransform(n, 0, 0, n, 0, 0); g.globalCompositeOperation = 'source-in'; g.drawImage(tr.im, ox, oy, k, k * tr.im.naturalHeight / tr.im.naturalWidth);
    var D = g.getImageData(0, 0, W, H), d = D.data, rouge = tr.g.r;
    for (var j = 0; j < d.length; j += 4) if (d[j + 3]) {
      var r = d[j], v = d[j + 1], b = d[j + 2], l = (.3 * r + .59 * v + .11 * b) / 255, s = doux((l - .3) / .5), q = 1.06 + .3 * s * (1 - .55 * l);
      d[j + 3] *= (rouge ? doux((r - Math.max(v, b) - 55) / 45) : .25 + .75 * doux((l - .05) / .25)); d[j] = r * q * 1.02; d[j + 1] = v * q; d[j + 2] = b * q * .96;
    }
    g.putImageData(D, 0, 0); return m;
  }
  /* le tracé : un cœur ivoire net, une lueur courte autour, et une pointe plus vive qui le dessine puis s'éteint */
  function fil(l, ox, oy, k, a) {
    var q = Math.min(1, tr.t / (AM ? 2.6 : 2.2)), av = q < .5 ? 2 * q * q : 1 - 2 * (1 - q) * (1 - q), vif = 1 - doux((tr.t - (AM ? 2.3 : 1.9)) / .7), y;
    function bout(u, v) {
      var m = 1, N = l.d.length; u *= l.n; v *= l.n;
      function pt(i, o) { var g = (o - l.d[i - 1]) / (l.d[i] - l.d[i - 1] || 1); return [ox + k * (l.P[2 * i - 2] + (l.P[2 * i] - l.P[2 * i - 2]) * g), oy + k * (l.P[2 * i - 1] + (l.P[2 * i + 1] - l.P[2 * i - 1]) * g)]; }
      while (m < N - 1 && l.d[m] < u) m++; var g = pt(m, u); x.beginPath(); x.moveTo(g[0], g[1]); while (m < N - 1 && l.d[m] < v) { x.lineTo(ox + k * l.P[2 * m], oy + k * l.P[2 * m + 1]); m++; } g = pt(m, v); x.lineTo(g[0], g[1]);
    }
    function encre(e, o) { x.lineWidth = e; x.strokeStyle = 'rgba(255,' + (e > 2 ? '238,208,' : '250,238,') + o * a + ')'; x.stroke(); }
    bout(0, av); encre(9, .05); encre(5.5, .08); encre(3, .14); encre(1.1, .92);
    if (vif > 0) for (y = 0; y < 6; y++) { bout(Math.max(0, av - .2 * Math.pow(1 - y / 6, 1.6)), av); encre(11, .025 * vif); encre(6, .045 * vif); encre(1.9, .3 * vif); }
  }
  /* la légende : le nom de l'objet, posé près de lui quand le trait s'achève */
  function nomme(e, z, r, hr, k) {
    var q = N[tr.c]; if (AM < 2 || !q || large.matches && tr.g.t) return; if (!nm) { nm = document.createElement('span'); nm.className = 'hr-lu'; nm.setAttribute('aria-hidden', 'true'); }
    if (nm.parentNode !== tr.h) tr.h.appendChild(nm); var i = Math.max(0, ['fr', 'en', 'it', 'zh'].indexOf(window.TAOA ? TAOA.lang() : 'fr')), b = tr.b, u = doux((tr.t - 2.1) / 1.1) * doux(tr.f); if (nm.textContent !== q[i]) nm.textContent = q[i];
    var X = (r.left - hr.left) / z + (b[0] + (b[2] - b[0]) * q[4]) * k * e, Y = (r.top - hr.top) / z + (b[1] + (b[3] - b[1]) * q[5]) * k * e;
    nm.style.cssText = 'z-index:1;left:0;top:0;white-space:nowrap;font:italic 400 ' + (large.matches ? 19 : 16) + 'px/1.2 "EB Garamond","Noto Serif SC",serif;letter-spacing:.01em;color:#FFFAEE;text-shadow:0 0 10px rgba(10,7,5,.85),0 0 3px rgba(10,7,5,.6);opacity:' + u.toFixed(3) + ';transform:translate(' + X.toFixed(1) + 'px,' + (Y + 6 * (1 - u)).toFixed(1) + 'px) translateX(' + [-50, -100, 0][q[6]] + '%)';
  }
  function eclaire() {
    var s = tr.im.style, W = tr.d.offsetWidth, H = tr.d.offsetHeight, z = tr.h.offsetWidth ? tr.h.getBoundingClientRect().width / tr.h.offsetWidth : 1, n = Math.min(2.5, (devicePixelRatio || 1) * z), k = parseFloat(s.width), gx = parseFloat(s.left), gy = parseFloat(s.top), b = tr.b;
    var x0 = Math.max(gx + b[0] * k - M, -M), y0 = gy + b[1] * k - M, w = Math.ceil(Math.min((b[2] - b[0]) * k + 2 * M, W + 2 * M)), h = Math.ceil((b[3] - b[1]) * k + 2 * M), ox = gx - x0, oy = gy - y0, a = doux(tr.f);
    if (tc.width !== Math.round(w * n) || tc.height !== Math.round(h * n)) { tc.width = Math.round(w * n); tc.height = Math.round(h * n); tr.obj = null; }
    /* elle suit le tableau, qui se rapproche ou glisse sous le doigt */
    var r = tr.im.getBoundingClientRect(), hr = tr.h.getBoundingClientRect(), e = r.width / z / k;
    tc.style.cssText = 'z-index:1;left:0;top:0;width:' + w + 'px;height:' + h + 'px;transform-origin:0 0;transform:translate(' + ((r.left - hr.left) / z - ox * e) + 'px,' + ((r.top - hr.top) / z - oy * e) + 'px) scale(' + e + ')';
    var cx = gx + (b[0] + b[2]) / 2 * k, cy = gy + (b[1] + b[3]) / 2 * k;
    /* le jour vient d'en haut à gauche et se pose ; autour, le tableau baisse à peine */
    if (!large.matches) {
      var v = 1 - Math.pow(1 - Math.min(1, tr.t / 2.4), 3), T2 = 1.6;
      nuit.style.cssText = 'z-index:4;left:' + (cx - W * T2) + 'px;top:' + (cy - H * T2) + 'px;width:' + 2 * W * T2 + 'px;height:' + 2 * H * T2 + 'px;will-change:transform,opacity;opacity:' + (doux(tr.t / 1.6) * a).toFixed(3) + ';transform:translate(' + (-(1 - v) * W * .6).toFixed(2) + 'px,' + (-(1 - v) * H * .32).toFixed(2) + 'px);background:radial-gradient(ellipse ' + (W * .95).toFixed(0) + 'px ' + (H * .62).toFixed(0) + 'px at 50% 50%,rgba(10,7,5,0) 12%,rgba(10,7,5,.07) 34%,rgba(10,7,5,.2) 62%,rgba(10,7,5,.32) 100%)';
    }
    nomme(e, z, r, hr, k);
    var o = tr.obj || (tr.obj = objet(n, w, h, ox, oy, k)), p = doux((tr.t - .9) / 1.9);
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, tc.width, tc.height); x.globalAlpha = tr.g.a * a; x.drawImage(o, 0, 0); x.globalAlpha = 1; x.setTransform(n, 0, 0, n, 0, 0); x.globalCompositeOperation = 'destination-in';
    /* la lumière gagne l'objet de biais, d'un bord à l'autre */
    if (p < 1) { var ux = .8, uy = .6, D = w * ux + h * uy, F = D * .7, q = p * (D + F) - F, g = x.createLinearGradient(q * ux, q * uy, (q + F) * ux, (q + F) * uy); for (var i = 0; i <= 6; i++) g.addColorStop(i / 6, 'rgba(0,0,0,' + (1 - doux(i / 6)).toFixed(3) + ')'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    x.globalCompositeOperation = 'source-over'; x.lineJoin = x.lineCap = 'round'; for (i = 0; i < (large.matches && tr.g.t ? 0 : tr.nt); i++) fil(tr.L[i], ox, oy, k, a * (1 - doux((tr.t - (AM ? 4.2 : 2.9)) / 1.1))); x.globalCompositeOperation = 'destination-in';
    /* sur grand écran, elle s'éteint avant la bande des titres */
    var bd = large.matches && tr.h.querySelector('.hr-l'), yb = bd ? (bd.getBoundingClientRect().top - tr.h.getBoundingClientRect().top) / z - y0 : 0;
    if (bd && yb < h) { g = x.createLinearGradient(0, yb - 80, 0, yb - 8); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    x.globalCompositeOperation = 'source-over';
  }
  addEventListener('une-posee', allume); addEventListener('une-part', eteint);
})();
