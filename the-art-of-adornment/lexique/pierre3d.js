/* The Art of Adornment · les pierres en 3D du lexique (21 décembre 2026).
   Chaque pierre est un cristal brut (octaèdre, prisme, galet…) que l'on taille facette après facette, puis que l'on polit ;
   elle tourne sur elle-même. Rendu en direct (WebGL2), sans image : la pierre est l'intersection de plans (et d'un ellipsoïde
   pour les cabochons), la lumière y est suivie rayon par rayon (réfraction, réflexions internes, feux).
   window.TAOAPierre3D.creer() rend un moteur ; moteur.dessiner(canvas2d, nom, t, angle) avec t de 0 (brut) à 1 (poli). */
(function () {
  'use strict';
  var MAXP = 96;
  /* ——— hasard reproductible ——— */
  function alea(s) { return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function nrm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function P(r, th, z) { return [r * Math.cos(th), r * Math.sin(th), z]; }

  /* ——— les tailles : sommets et faces, d'où l'on tire les plans ——— */
  function plans(V, F) {
    var c = [0, 0, 0]; V.forEach(function (v) { c[0] += v[0] / V.length; c[1] += v[1] / V.length; c[2] += v[2] / V.length; });
    var out = [];
    F.forEach(function (f) {
      var n = nrm(cross(sub(V[f[1]], V[f[0]]), sub(V[f[2]], V[f[0]]))); var d = dot(n, V[f[0]]);
      if (d - dot(n, c) < 0) { n = [-n[0], -n[1], -n[2]]; d = -d; }
      for (var i = 0; i < out.length; i++) if (dot(out[i].n, n) > 0.9995 && Math.abs(out[i].d - d) < 0.004) return;
      out.push({ n: n, d: d });
    });
    return out;
  }
  function brillant(sx, sy, o) {
    o = o || {}; var table = o.table || .56, tc = Math.tan((o.couronne || 34.5) * Math.PI / 180), tp = Math.tan((o.culasse || 40.8) * Math.PI / 180), g = .022, d = Math.PI / 8;
    var V = [], F = [], zc = function (r) { return g + (1 - r) * tc; }, zp = function (r) { return -g - (1 - r) * tp; };
    var v = function (p) { V.push([p[0] * sx, p[1] * sy, p[2]]); return V.length - 1; };
    var T = [], S = [], G = [], Gb = [], Q = [], k, rs = table + (1 - table) * .5, rq = .23;
    for (k = 0; k < 8; k++) T.push(v(P(table, k * 2 * d, zc(table))));
    for (k = 0; k < 8; k++) S.push(v(P(rs, k * 2 * d + d, zc(rs))));
    for (k = 0; k < 16; k++) G.push(v(P(1, k * d, g)));
    for (k = 0; k < 16; k++) Gb.push(v(P(1, k * d, -g)));
    for (k = 0; k < 8; k++) Q.push(v(P(rq, k * 2 * d + d, zp(rq))));
    var C = v([0, 0, zp(0)]);
    F.push([T[0], T[2], T[4]]);
    for (k = 0; k < 8; k++) {
      var k1 = (k + 1) % 8, km = (k + 7) % 8;
      F.push([T[k], T[k1], S[k]]); F.push([T[k], S[km], G[2 * k]]); F.push([T[k], G[2 * k], S[k]]);
      F.push([S[k], G[2 * k], G[2 * k + 1]]); F.push([S[k], G[2 * k + 1], G[(2 * k + 2) % 16]]);
      F.push([C, Q[km], Gb[2 * k]]); F.push([C, Gb[2 * k], Q[k]]);
      F.push([Q[k], Gb[2 * k], Gb[2 * k + 1]]); F.push([Q[k], Gb[2 * k + 1], Gb[(2 * k + 2) % 16]]);
    }
    for (k = 0; k < 16; k++) F.push([G[k], Gb[k], Gb[(k + 1) % 16]]);
    return { V: V, pl: plans(V, F) };
  }
  function degres(w, h, ch) {
    var co = [[.72, .2], [.82, .16], [.92, .1], [1, .025]], cu = [[1, -.025], [.8, -.24], [.58, -.44], [.34, -.58]];
    var oct = function (s, z) { var W = w * s, H = h * s, c = ch * s; return [[W, -H + c, z], [W, H - c, z], [W - c, H, z], [-W + c, H, z], [-W, H - c, z], [-W, -H + c, z], [-W + c, -H, z], [W - c, -H, z]]; };
    var V = [], F = [], R = [];
    co.concat(cu).forEach(function (r) { var b = V.length; oct(r[0], r[1]).forEach(function (p) { V.push(p); }); R.push(b); });
    F.push([R[0], R[0] + 2, R[0] + 4]);
    for (var i = 0; i < R.length - 1; i++) for (var j = 0; j < 8; j++) F.push([R[i] + j, R[i + 1] + j, R[i + 1] + (j + 1) % 8]);
    var q = V.length; V.push([0, 0, -.68]); var l = R[R.length - 1]; for (var j2 = 0; j2 < 8; j2++) F.push([l + j2, q, l + (j2 + 1) % 8]);
    return { V: V, pl: plans(V, F) };
  }
  function ellipsoide(a, b, c, sphere) {
    var V = [], i, j; for (i = 0; i <= 8; i++) for (j = 0; j < 16; j++) { var ph = (sphere ? i / 8 - .5 : i / 16) * Math.PI, th = j / 16 * 2 * Math.PI; V.push([a * Math.cos(ph) * Math.cos(th), b * Math.cos(ph) * Math.sin(th), c * Math.sin(ph)]); }
    return { V: V, pl: sphere ? [] : [{ n: [0, 0, -1], d: .04 }], ell: [a, b, c] };
  }
  /* ——— les cristaux bruts (22 décembre 2026) : chaque espèce a son habitus. Les prismes sont couchés (axe x), comme on les pose
     sur une table ; les nodules et les galets ont beaucoup de faces, que le rendu arrondit.
     Rend les faces { n, x : ce dont la face est repoussée au-delà de la pierre taillée }, les stries de croissance st
     (le long de l'axe, en travers, relief, axe : 0 = x, 1 = z) et l'arrondi rd. ——— */
  function brut(genre, rnd, ext, ng) {
    var N = [], i, s = Math.SQRT1_2, t = 1 / Math.sqrt(3), j = .06, st = [0, 0, 0, 0], rd = 0, e = ext == null ? .34 : ext, T3 = Math.PI / 3, T2 = Math.PI / 2;
    var ax = function (a, th, x) { N.push({ n: [a, Math.cos(th), Math.sin(th)], x: x || 0 }); }, bout = function (sg, x) { N.push({ n: [sg, 0, 0], x: x || 0 }); };
    var pz = function (v) { N.push({ n: v, x: 0 }); };
    if (genre === 'octa') { [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]].forEach(function (n) { pz([n[0] * t, n[1] * t, n[2] * t * 1.05]); }); j = .045; }
    else if (genre === 'dodeca') { [[1, 1, 0], [1, -1, 0], [-1, 1, 0], [-1, -1, 0], [1, 0, 1], [1, 0, -1], [-1, 0, 1], [-1, 0, -1], [0, 1, 1], [0, 1, -1], [0, -1, 1], [0, -1, -1]].forEach(function (n) { pz([n[0] * s, n[1] * s, n[2] * s]); }); j = .045; }
    else if (genre === 'hex') { for (i = 0; i < 6; i++) { pz(P(1, i * T3 + .2, 0)); pz(P(1, i * T3 + .2, 1.5)); } pz([0, 0, 1]); pz([0, 0, -1]); st = [0, 30, .04, 1]; }                       /* tablette hexagonale */
    else if (genre === 'bipy') { for (i = 0; i < 6; i++) { pz(P(1, i * T3, .55)); pz(P(1, i * T3, -.55)); } pz([0, 0, 1]); pz([0, 0, -1]); st = [0, 38, .05, 1]; }                                  /* tonnelet debout */
    else if (genre === 'baril') { for (i = 0; i < 6; i++) { ax(0, i * T3 + .25); ax(.5, i * T3 + .25, e * .35); ax(-.5, i * T3 + .25, e * .35); } bout(1, e); bout(-1, e); st = [0, 36, .05, 0]; }   /* tonnelet couché */
    else if (genre === 'prisme') { for (i = 0; i < 6; i++) ax(0, i * T3 + .3); bout(1, e); bout(-1, e * .7); for (i = 0; i < 6; i++) ax(1.5, i * T3 + .3, e * 1.05); st = [26, 0, .06, 0]; }          /* prisme hexagonal */
    else if (genre === 'tri') { for (i = 0; i < 3; i++) { var a3 = i * 2 * T3 + T2; ax(0, a3); ax(0, a3 + .72); ax(0, a3 - .72); ax(.6, a3 + T3, e); } bout(-1, e * .7); st = [46, 0, .13, 0]; }       /* prisme à trois pans bombés */
    else if (genre === 'pointe') { for (i = 0; i < 6; i++) { ax(0, i * T3 + .1); ax(.78, i * T3 + .1, e * (i % 2 ? 1 : .8)); } N.push({ n: [-1, .12, .2], x: e * .35 }); st = [0, 30, .05, 0]; }      /* pointe de quartz */
    else if (genre === 'ortho') { [.96, -.96, Math.PI - .96, Math.PI + .96].forEach(function (a) { ax(0, a); ax(.75, a, e); }); ax(0, T2); ax(0, -T2); ax(.95, T2, e * .9); ax(.95, -T2, e * .9); bout(-1, e * .6); st = [30, 0, .07, 0]; }
    else if (genre === 'tetra') { for (i = 0; i < 4; i++) { ax(0, i * T2 + .5); ax(.85, i * T2 + .5, e); ax(-.85, i * T2 + .5, e); } }
    else if (genre === 'cube') { [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(pz); j = .02; st = [0, 40, .05, 0]; }                                       /* cube strié de la pyrite */
    else { ng = ng || 30; for (i = 0; i < ng; i++) { var zz = 1 - (i + .5) / (ng / 2), rr = Math.sqrt(1 - zz * zz), th = i * 2.39996; pz([rr * Math.cos(th) + (rnd() - .5) * .4, rr * Math.sin(th) + (rnd() - .5) * .4, zz + (rnd() - .5) * .4]); } j = .1; rd = 11; }
    if (!rd) { j *= 3; N.forEach(function (o) { o.x += rnd() * rnd() * .16; }); var nc = 9 + Math.floor(rnd() * 5); for (i = 0; i < nc; i++) { var u = rnd() * 2 - 1, w = rnd() * 6.283, q = Math.sqrt(1 - u * u); N.push({ n: [u * .8, q * Math.cos(w), q * Math.sin(w)], x: -.03 + rnd() * .09 }); } rd = -(13 + rnd() * 6); }
    return { N: N.map(function (o) { return { n: nrm([o.n[0] + (rnd() - .5) * j * 2, o.n[1] + (rnd() - .5) * j * 2, o.n[2] + (rnd() - .5) * j * 2]), x: o.x }; }), st: st, rd: rd };
  }
  function sommets(pl) {
    var V = [], n = pl.length, a, b, c;
    for (a = 0; a < n; a++) for (b = a + 1; b < n; b++) for (c = b + 1; c < n; c++) {
      var n1 = pl[a].n, n2 = pl[b].n, n3 = pl[c].n, det = dot(n1, cross(n2, n3)); if (Math.abs(det) < 1e-5) continue;
      var c23 = cross(n2, n3), c31 = cross(n3, n1), c12 = cross(n1, n2), p = [0, 1, 2].map(function (k) { return (pl[a].d * c23[k] + pl[b].d * c31[k] + pl[c].d * c12[k]) / det; });
      var ok = true; for (var i = 0; i < n && ok; i++) if (dot(pl[i].n, p) > pl[i].d + 1e-4) ok = false; if (ok) V.push(p);
    }
    return V;
  }

  /* ——— les pierres ——— */
  var DEF = {
    'Diamant': { t: brillant(1, 1), b: 'octa', ior: 2.42, disp: .075, c: [1, 1, 1], ab: 0, m: 0, x: 0 },
    'Rubis': { t: brillant(1, .86, { table: .6 }), b: 'bipy', ior: 1.77, disp: .018, c: [.9, .02, .1], ab: 1.1, m: 0 },
    'Saphir': { t: brillant(1, .76, { table: .58 }), b: 'baril', ior: 1.77, disp: .018, c: [.03, .12, .8], ab: 1.25, m: 0 },
    'Émeraude': { t: degres(1, .76, .22), b: 'prisme', ior: 1.58, disp: .014, c: [.02, .62, .3], ab: 1.15, m: 0 },
    'Spinelle': { t: brillant(.95, .95, { table: .58, couronne: 36 }), b: 'octa', ior: 1.72, disp: .02, c: [.95, .08, .3], ab: .95, m: 0 },
    'Aigue-marine': { t: degres(1, .66, .17), b: 'prisme', ior: 1.58, disp: .014, c: [.38, .8, .92], ab: .6, m: 0, x: .46 },
    'Tourmaline': { t: degres(1, .48, .11), b: 'tri', x: .16, ior: 1.63, disp: .017, c: [.93, .2, .46], ab: .9, m: 0 },
    'Améthyste': { t: brillant(1, .8, { table: .56 }), b: 'pointe', ior: 1.55, disp: .013, c: [.48, .18, .86], ab: .95, m: 0 },
    'Grenat': { t: brillant(.94, .94, { table: .5, couronne: 38 }), b: 'dodeca', ior: 1.8, disp: .024, c: [.6, .02, .06], ab: 1.3, m: 0 },
    'Opale': { t: ellipsoide(1, .78, .46), b: 'galet', m: 2, cr: [.42, .3, .2, .75] },
    'Turquoise': { t: ellipsoide(1, .8, .4), b: 'galet', m: 1, cr: [.36, .25, .15, .7] },
    'Lapis-lazuli': { t: ellipsoide(1, .8, .38), b: 'galet', m: 3, cr: [.8, .78, .72, .4] },
    'Perle': { t: ellipsoide(.74, .74, .74, true), b: 'galet', m: 4, lu: .9, ng: 40 },
    /* les dix-huit autres pierres du lexique (22 décembre 2026) */
    'Alexandrite': { t: brillant(.96, .86, { table: .58 }), b: 'hex', ior: 1.75, disp: .015, c: [.14, .62, .46], ab: .7, m: 0 },
    'Topaze': { t: brillant(1, .72, { table: .56 }), b: 'ortho', ior: 1.62, disp: .014, c: [.96, .58, .16], ab: .8, m: 0 },
    'Zircon': { t: brillant(1, 1, { table: .55 }), b: 'tetra', ior: 1.95, disp: .039, c: [.3, .74, .92], ab: .7, m: 0 },
    'Citrine': { t: brillant(.96, .86, { table: .58 }), b: 'pointe', ior: 1.55, disp: .013, c: [.97, .66, .12], ab: .8, m: 0 },
    'Cristal de roche': { t: degres(1, .74, .2), b: 'pointe', ior: 1.55, disp: .013, c: [1, 1, 1], ab: 0, m: 0 },
    'Péridot': { t: brillant(1, .78, { table: .56, x: .2 }), b: 'ortho', ior: 1.67, disp: .02, c: [.6, .84, .14], ab: .7, m: 0 },
    'Démantoïde': { t: brillant(1, 1, { table: .56 }), b: 'dodeca', ior: 1.89, disp: .057, c: [.2, .74, .22], ab: .62, m: 0 },
    'Tanzanite': { t: brillant(.96, .86, { table: .6 }), b: 'ortho', ior: 1.69, disp: .021, c: [.36, .26, .92], ab: .72, m: 0 },
    'Ambre': { t: ellipsoide(1, .8, .5), b: 'galet', ior: 1.54, disp: 0, c: [.95, .5, .05], ab: 1.25, m: 0, cr: [.42, .25, .1, .6] },
    'Escarboucle': { t: ellipsoide(1, .82, .5), b: 'galet', ior: 1.79, disp: 0, c: [.78, .03, .1], ab: 1.15, m: 0, cr: [.2, .1, .08, .4] },
    /* matières opaques : deux tons (c, c2) et un dessin (ab : 0 nuages, 1 rubans, 2 anneaux, 3 lueur de surface) */
    'Agate': { t: ellipsoide(1, .82, .3), b: 'galet', c: [.46, .33, .25], c2: [.93, .88, .8], ab: 1, m: 5, cr: [.5, .45, .38, .8] },
    'Onyx': { t: ellipsoide(1, .8, .28), b: 'galet', c: [.025, .022, .02], c2: [.93, .9, .84], ab: 1, m: 5, cr: [.36, .33, .3, .7] },
    'Cornaline': { t: ellipsoide(1, .8, .42), b: 'galet', c: [.72, .19, .05], c2: [.93, .42, .12], ab: 0, m: 5, cr: [.55, .4, .25, .5] },
    'Jade': { t: ellipsoide(1, .78, .42), b: 'galet', c: [.12, .46, .27], c2: [.42, .72, .47], ab: 0, m: 5, cr: [.45, .3, .14, .55] },
    'Pierre de lune': { t: ellipsoide(1, .78, .5), b: 'galet', c: [.8, .84, .88], c2: [.5, .68, 1], ab: 3, m: 5 },
    'Malachite': { t: ellipsoide(1, .82, .3), b: 'galet', c: [.015, .27, .16], c2: [.2, .7, .46], ab: 2, m: 5, lu: .2 },
    'Corail': { t: ellipsoide(1, .78, .44), b: 'galet', c: [.84, .26, .19], c2: [.95, .47, .37], ab: 0, m: 5, cr: [.9, .86, .8, .25] },
    'Jais': { t: brillant(1, .86, { table: .34, couronne: 30, lu: .5, ng: 24 }), b: 'galet', c: [.018, .018, .022], c2: [.07, .07, .08], ab: 0, m: 5 },
    /* les vingt-six pierres ajoutées le 23 décembre 2026 (toujours à la suite : le hasard de chaque brut dépend de son rang) */
    'Saphir padparadscha': { t: brillant(.98, .84, { table: .58 }), b: 'baril', ior: 1.77, disp: .018, c: [1, .52, .32], ab: .72, m: 0 },
    'Morganite': { t: degres(1, .76, .24), b: 'hex', ior: 1.58, disp: .014, c: [1, .7, .62], ab: .55, m: 0 },
    'Héliodore': { t: degres(1, .78, .24), b: 'prisme', ior: 1.58, disp: .014, c: [.97, .82, .16], ab: .62, m: 0 },
    'Tsavorite': { t: brillant(1, .78, { table: .56 }), b: 'dodeca', ior: 1.74, disp: .028, c: [.06, .68, .22], ab: .9, m: 0 },
    'Spessartite': { t: brillant(.96, .86, { table: .56 }), b: 'dodeca', ior: 1.8, disp: .027, c: [.98, .38, .03], ab: .9, m: 0 },
    'Rhodolite': { t: brillant(1, .8, { table: .55 }), b: 'dodeca', ior: 1.76, disp: .024, c: [.82, .1, .42], ab: .9, m: 0 },
    'Tourmaline Paraíba': { t: brillant(1, .76, { table: .56 }), b: 'tri', x: .16, ior: 1.63, disp: .017, c: [.04, .8, .86], ab: .72, m: 0 },
    'Rubellite': { t: degres(1, .7, .24), b: 'tri', x: .16, ior: 1.63, disp: .017, c: [.9, .05, .3], ab: .95, m: 0 },
    'Iolite': { t: degres(1, .8, .26), b: 'ortho', ior: 1.54, disp: .017, c: [.34, .34, .86], ab: .66, m: 0 },
    'Sphène': { t: brillant(1, 1, { table: .55 }), b: 'ortho', x: .12, ior: 1.95, disp: .052, c: [.74, .8, .12], ab: .62, m: 0 },
    'Kunzite': { t: degres(1, .7, .2), b: 'ortho', ior: 1.67, disp: .017, c: [.93, .64, .9], ab: .55, m: 0 },
    'Œil-de-chat': { t: ellipsoide(1, .8, .56), b: 'galet', c: [.5, .4, .1], c2: [1, .97, .72], ab: 4, m: 5, cr: [.45, .38, .26, .45] },
    'Œil-de-tigre': { t: ellipsoide(1, .8, .46), b: 'galet', c: [.16, .065, .02], c2: [.9, .58, .16], ab: 5, m: 5, cr: [.3, .2, .12, .5] },
    'Calcédoine': { t: ellipsoide(1, .8, .44), b: 'galet', c: [.52, .6, .72], c2: [.72, .78, .86], ab: 0, m: 5, cr: [.6, .55, .48, .6] },
    'Chrysoprase': { t: ellipsoide(1, .78, .44), b: 'galet', c: [.2, .62, .32], c2: [.45, .8, .46], ab: 0, m: 5, cr: [.5, .4, .26, .6] },
    'Sardoine': { t: ellipsoide(1, .82, .3), b: 'galet', c: [.25, .07, .025], c2: [.74, .46, .28], ab: 1, m: 5, cr: [.42, .32, .24, .6] },
    'Héliotrope': { t: ellipsoide(1, .82, .36), b: 'galet', c: [.03, .13, .08], c2: [.62, .05, .03], ab: 7, m: 5, cr: [.32, .3, .22, .5] },
    'Jaspe': { t: ellipsoide(1, .8, .32), b: 'galet', c: [.42, .07, .035], c2: [.72, .36, .15], ab: 1, m: 5, cr: [.45, .3, .2, .6] },
    'Labradorite': { t: ellipsoide(1, .78, .42), b: 'galet', c: [.13, .15, .17], c2: [.1, .4, .8], ab: 6, m: 5, cr: [.36, .36, .35, .4] },
    'Hématite': { t: ellipsoide(1, .8, .42), b: 'galet', c: [.2, .2, .22], c2: [.2, .2, .22], ab: 9, m: 5, cr: [.35, .1, .06, .5] },
    'Marcassite': { t: brillant(.94, .94, { table: .3, couronne: 34 }), b: 'cube', c: [.44, .37, .23], c2: [.44, .37, .23], ab: 9, m: 5, lu: .6 },
    'Obsidienne': { t: ellipsoide(1, .82, .36), b: 'galet', c: [.012, .012, .016], c2: [.035, .033, .04], ab: 0, m: 5, lu: .7, ng: 22 },
    'Rhodochrosite': { t: ellipsoide(1, .82, .3), b: 'galet', c: [.84, .3, .38], c2: [.95, .62, .62], ab: 2, m: 5, cr: [.35, .28, .25, .5] },
    'Nacre': { t: ellipsoide(1, .84, .24), b: 'galet', c: [.86, .82, .76], c2: [.86, .82, .76], ab: 10, m: 5, lu: .5, cr: [.5, .45, .36, .5] },
    'Ivoire': { t: ellipsoide(1, .7, .4), b: 'galet', c: [.86, .68, .4], c2: [.93, .8, .54], ab: 1, m: 5, cr: [.5, .38, .24, .4] },
    'Écaille': { t: ellipsoide(1, .8, .26), b: 'galet', c: [.09, .03, .01], c2: [.72, .36, .08], ab: 8, m: 5, cr: [.3, .22, .14, .4] }
  };
  var seed = 7;
  Object.keys(DEF).forEach(function (nom) {
    var D = DEF[nom], rnd = alea(seed += 31), T = D.t, i;
    /* le brut enveloppe la pierre taillée : chaque face du cristal est poussée juste au-delà */
    var B = brut(D.b, rnd, D.x, D.ng); D.st = B.st; D.rd = B.rd;
    var H = B.N.map(function (o) { var m = 0; T.V.forEach(function (v) { m = Math.max(m, dot(o.n, v)); }); return { n: o.n, d: m + .03 + rnd() * (B.rd > 0 ? .1 : .05) + o.x }; });
    D.bx = 99; if (/^(prisme|tri|pointe|ortho)$/.test(D.b)) H.forEach(function (h) { if (h.n[0] < -.8) D.bx = -h.d; });
    var HV = sommets(H);
    /* chaque facette taillée part de l'extérieur du brut (inactive) et descend à sa place, l'une après l'autre */
    var C = T.pl.map(function (p) { var m = 0; HV.forEach(function (v) { m = Math.max(m, dot(p.n, v)); }); return { n: p.n, d: p.d, d0: Math.max(m, p.d) + .02, o: 0 }; });
    var ordre = C.map(function (p, k) { return [k, -p.n[2] * .6 + rnd() * .5]; }).sort(function (a, b) { return a[1] - b[1]; });
    ordre.forEach(function (x, r) { C[x[0]].o = C.length > 1 ? r / (C.length - 1) : 0; });
    D.C = C; D.H = H; D.n = C.length + H.length; if (D.n > MAXP) throw new Error('trop de plans : ' + nom);
    var r = 0; if (T.ell) { HV.forEach(function (v) { r = Math.max(r, Math.hypot(v[0] / T.ell[0], v[1] / T.ell[1], v[2] / T.ell[2])); }); } D.e0 = B.rd > 0 ? Math.max(1.02, r * .87) : r * 1.02;   /* nodules : l'ellipsoïde rogne les angles, le galet est arrondi */
    var rm = 0; HV.forEach(function (v) { rm = Math.max(rm, Math.hypot(v[0], v[1], v[2])); }); D.z0 = Math.max(1.22, rm * 1.04);
    D.buf = new Float32Array(MAXP * 4); D.fr = new Float32Array(MAXP);
    for (i = 0; i < H.length; i++) { var j = (C.length + i) * 4; D.buf[j] = H[i].n[0]; D.buf[j + 1] = H[i].n[1]; D.buf[j + 2] = H[i].n[2]; D.buf[j + 3] = H[i].d; D.fr[C.length + i] = 1; }
  });
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  /* t : 0 brut · 0 à .62 la taille, facette après facette · .62 à 1 le polissage */
  function etat(D, t) {
    var C = D.C, i, tc = Math.min(1, t / .62), tp = Math.max(0, (t - .55) / .45);
    for (i = 0; i < C.length; i++) {
      var a = ease((tc * 1.35 - C[i].o) / .35), j = i * 4;
      D.buf[j] = C[i].n[0]; D.buf[j + 1] = C[i].n[1]; D.buf[j + 2] = C[i].n[2]; D.buf[j + 3] = C[i].d0 + (C[i].d - C[i].d0) * a;
      D.fr[i] = .62 * (1 - ease((tp * 1.4 - C[i].o * .4)));
    }
    var e = D.t.ell ? D.e0 + (1 - D.e0) * ease(t / .6) : 0;
    return { e: e, fe: (1 - .38 * ease(t / .14)) * (1 - ease((t - .5) / .5)) };   /* 1 : peau naturelle ; .62 : dégrossi ; 0 : poli */
  }

  var VS = '#version 300 es\nin vec2 p;out vec2 uv;void main(){uv=p;gl_Position=vec4(p,0.,1.);}';
  var FS = ['#version 300 es', 'precision highp float;', 'in vec2 uv;out vec4 o;',
    'uniform vec4 PL[' + MAXP + '];uniform float FR[' + MAXP + '];uniform int N;uniform mat3 M;uniform vec3 EL;uniform float ES,EF;',
    'uniform vec3 COL,COL2;uniform float IOR,DISP,AB,PX,ZO,RND,LU,BX;uniform vec4 ST,CR;uniform int MAT,AA;',
    'float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}',
    'float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}',
    'float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}',
    /* l'atelier : un ciel doux, de grandes fenêtres, des zones sombres pour le contraste, quelques points vifs pour les feux */
    'float bx(vec3 d,vec3 c,float r,float s){return smoothstep(r,r-s,acos(clamp(dot(d,normalize(c)),-1.,1.)));}',
    'vec3 env(vec3 d){float y=d.y;vec3 c=mix(vec3(.025,.022,.02),vec3(.42,.4,.37),smoothstep(-.5,.9,y));',
    ' c+=vec3(5.2,5.,4.7)*bx(d,vec3(.5,.9,.45),.42,.1);c+=vec3(3.4,3.5,3.7)*bx(d,vec3(-.85,.45,.35),.3,.08);',
    ' c+=vec3(2.6,2.4,2.1)*bx(d,vec3(.2,.25,-1.),.36,.12);c+=vec3(9.,8.6,8.)*bx(d,vec3(-.25,.95,-.3),.1,.03);',
    ' c+=vec3(7.,7.,7.4)*bx(d,vec3(.95,.2,-.25),.08,.03);c+=vec3(14.,13.,12.)*bx(d,vec3(.1,.6,.8),.045,.015);c+=vec3(12.,12.5,13.)*bx(d,vec3(-.7,.7,-.1),.04,.015);c+=vec3(10.,9.,8.)*bx(d,vec3(.6,.3,.75),.035,.012);c+=vec3(1.5,1.35,1.1)*bx(d,vec3(0.,-1.,.2),.7,.4);',
    ' c*=1.-.9*bx(d,vec3(-.3,.5,.9),.36,.1);c*=1.-.85*bx(d,vec3(.9,-.2,.5),.34,.12);c*=1.-.8*bx(d,vec3(-.6,-.5,-.6),.5,.2);return c;}',
    /* entrée et sortie d\'un rayon dans la pierre (plans + ellipsoïde) */
    'bool hit(vec3 ro,vec3 rd,out float tn,out float tf,out vec3 nn,out vec3 nf,out float fn,out float ff){tn=-1e9;tf=1e9;nn=vec3(0);nf=vec3(0);fn=0.;ff=0.;',
    ' for(int i=0;i<N;i++){vec4 q=PL[i];float dn=dot(q.xyz,rd),ds=q.w-dot(q.xyz,ro);if(dn>1e-6){float t=ds/dn;if(t<tf){tf=t;nf=q.xyz;ff=FR[i];}}else if(dn<-1e-6){float t=ds/dn;if(t>tn){tn=t;nn=q.xyz;fn=FR[i];}}else if(ds<0.)return false;}',
    ' if(ES>0.){vec3 s=1./(EL*ES);vec3 a=ro*s,b=rd*s;float A=dot(b,b),B=dot(a,b),C=dot(a,a)-1.,D=B*B-A*C;if(D<0.)return false;D=sqrt(D);float t0=(-B-D)/A,t1=(-B+D)/A;',
    '  if(t0>tn){tn=t0;nn=normalize((ro+rd*t0)*s*s);fn=EF;}if(t1<tf){tf=t1;nf=normalize((ro+rd*t1)*s*s);ff=EF;}}',
    ' return tn<tf;}',
    'float fres(float c,float n){float r=(n-1.)/(n+1.);r*=r;return r+(1.-r)*pow(1.-clamp(c,0.,1.),5.);}',
    'vec3 hue(float h){return clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);}',
    'vec4 px(vec2 q){vec3 ro=M*vec3(q*ZO,4.),rd=M*vec3(0.,0.,-1.);float tn,tf,fn,ff;vec3 nn,nf;if(!hit(ro,rd,tn,tf,nn,nf,fn,ff))return vec4(0);',
    ' vec3 p=ro+rd*tn,n=nn,V=-rd;vec3 nw=n*M,vw=vec3(0,0,1);',   /* n*M = transposée(M)·n : vers le repère de l\'atelier */
    /* nat : 1 sur une face naturelle du brut, 0 sur une facette taillée. Les nodules ont leurs arêtes fondues (RND). */
    ' float nat=smoothstep(.7,.95,fn);vec3 n0=n;float ar=1.;',
    ' if(nat>0.){vec3 s=n*.25;for(int i=0;i<N;i++){if(FR[i]>.9){vec4 q=PL[i];float e=max(q.w-dot(q.xyz,p),0.);s+=q.xyz*exp(-abs(RND)*e);if(dot(q.xyz,n)<.999)ar=min(ar,e);}}if(RND!=0.)n0=normalize(mix(n,normalize(s),nat*(RND>0.?1.:.8)));}',
    ' float gr=fbm(p*9.)-.5;float st=sin(dot(p,vec3(.3,.2,46.))+fbm(p*3.)*7.)*.09;',
    /* stries de croissance : le long de l\'axe du cristal (ST.x) ou en travers (ST.y) */
    ' vec3 pa=ST.w>.5?p.zxy:p.xyz;float sv=ST.z*(smoothstep(-.55,.55,sin(atan(pa.z,pa.y)*ST.x+pa.x*ST.y+fbm(p*1.3)*5.))-.5)*smoothstep(.3,.6,ns(p*2.2+4.));vec3 sb=ST.x>0.?normalize(vec3(0.,-pa.z,pa.y)+1e-4):vec3(1.,0.,0.);if(ST.w>.5)sb=sb.yzx;',
    ' float lo=mix(.62,RND>0.?.46:(RND<0.?.17:.13),nat),fi=mix(.2,RND>0.?.3:.06,nat);',
    ' vec3 nb=normalize(n0+fn*(1.-LU*nat)*(fi*vec3(ns(p*23.)-.5,ns(p*23.+9.)-.5,ns(p*23.+19.)-.5)+lo*vec3(ns(p*3.6)-.5,ns(p*3.6+5.)-.5,ns(p*3.6+11.)-.5)+(1.-nat)*vec3(st,st*.5,st)+nat*sv*sb));vec3 nbw=nb*M;',
    ' vec3 L1=normalize(vec3(.5,.9,.45)),L2=normalize(vec3(-.85,.45,.35));float dif=.62*max(dot(nbw,L1),0.)+.26*max(dot(nbw,L2),0.)+.2+.12*nbw.y;',
    ' vec3 rw=reflect(-vw,nbw);vec3 col;',
    ' if(MAT==0){',
    '  float F=fres(dot(V,n),IOR);vec3 refl=env(reflect(-vw,nw));',
    '  vec3 acc=vec3(0),thr=vec3(1);vec3 d=refract(rd,normalize(mix(n,n0,nat)),1./IOR);vec3 q0=p-n*1e-3;float glow=0.;',
    '  for(int b=0;b<7;b++){float a,c,x,y;vec3 m,k;hit(q0,d,a,c,m,k,x,y);vec3 e=q0+d*c;thr*=exp(-(1.-COL)*AB*c*2.1);',
    '   vec3 t=refract(d,-k,IOR);float Fi=dot(t,t)<.5?1.:fres(dot(t,k),IOR);',
    '   if(Fi<1.){vec3 tw=t*M;vec3 ex;if(DISP>0.){vec3 tr=refract(d,-k,IOR-DISP),tb=refract(d,-k,IOR+DISP);ex=vec3(env((dot(tr,tr)<.5?t:tr)*M).r,env(tw).g,env((dot(tb,tb)<.5?t:tb)*M).b);}else ex=env(tw);',
    '    ex=mix(ex,mix(vec3(.62),COL,.5)*.7,y>.9?.6:y);acc+=thr*(1.-Fi)*ex;}',
    '   thr*=Fi;d=reflect(d,-k);q0=e-k*1e-3;if(max(thr.r,max(thr.g,thr.b))<.02)break;}',
    '  acc+=thr*vec3(.42,.4,.37);',
    '  vec3 clair=refl*F+acc*(1.-F);',
    '  float ep=tf-tn;vec3 tr=exp(-(1.-COL)*(AB*1.6+.12)*ep*1.5)*(.3+.75*smoothstep(2.6,.1,ep));vec3 peau=mix(vec3(.8,.78,.75),COL,.7)*(dif*.75+.06);vec3 pm=p+refract(rd,n,.66)*ep*.4;float giv=smoothstep(.55,.72,fbm(pm*2.6+1.7));vec3 mat=mix(tr*(.5+.6*dif)*(1.+.9*giv),peau,.26+.6*smoothstep(.9,0.,ep))*(.8+.45*fbm(p*13.))+acc*.26;mat+=.22*pow(max(dot(rw,L1),0.),22.)+.1*pow(max(dot(rw,L2),0.),10.);',
    '  col=mix(clair,mat,fn*.74);',
    /* la face naturelle d\'un cristal : un éclat de verre, et dessous la couleur profonde, traversée de givres */
    '  if(nat>0.){float gal=RND>0.?1.:0.;float zo=mix(1.,mix(.5,1.6,smoothstep(-.9,.9,pa.x+(fbm(p*1.4+2.)-.5)*.8)),1.-gal);vec3 dens=((1.-COL)*(AB*1.25+.2)+.03)*zo;vec3 base=exp(-dens*(.75+ep*1.25));',
    '   float veil=smoothstep(.6,.82,fbm(pm*vec3(2.2,5.,3.)+1.7));float fe=smoothstep(.6,.85,fbm(pm*vec3(1.2,3.4,2.)+3.))*smoothstep(.4,.7,ns(pm*.9+6.));',
    '   vec3 sc=base*(.2+.75*dif)*(1.+.25*veil)+exp(-dens*(1.3+ep*1.9))*.46+vec3(.5,.48,.45)*veil*.04*dif+mix(vec3(1.),COL,.5)*fe*.09*(.4+dif);',
    '   float op=1.-exp(-(dens.r+dens.g+dens.b)*.9);sc+=(1.-op)*vec3(.2,.215,.23);vec3 inner=mix(acc*mix(vec3(1.),exp(-dens*.5),.6),sc,(.3+.4*op)*(1.-.5*gal)+.6*gal);',
    '   float Fn=min(fres(max(dot(V,nb),.22),IOR),.5)*(1.-.75*gal)*(RND<0.?.7:1.);vec3 rl=RND<0.?reflect(-vw,normalize(n0+.06*vec3(ns(p*1.7)-.5,ns(p*1.7+5.)-.5,ns(p*1.7+11.)-.5))*M):rw;vec3 lus=min(env(rl),vec3(RND<0.?1.25:1.9));',
    '   vec3 cr=lus*(Fn*1.6+.02*(1.-gal))+inner*(1.-Fn)+(1.-.8*gal)*(.5*pow(max(dot(rl,L1),0.),120.)+.16*pow(max(dot(rl,L2),0.),40.));',
    /* les arêtes accrochent la lumière ; juste derrière, un liseré plus sombre donne l\'épaisseur */
    '   float ed=(RND==0.?1.:0.)*smoothstep(.011,.002,ar);cr+=ed*mix(vec3(1.),COL,.4)*(.06+.3*dif*dif);',
    /* la roche mère, au pied du cristal */
    '   if(BX<50.){float g=smoothstep(BX+.3,BX+.12,p.x+(fbm(p*3.)-.5)*.4);float gn=fbm(p*6.+7.);vec3 rk=mix(vec3(.6,.6,.58),vec3(.3,.3,.3),smoothstep(.42,.66,gn))*(.35+.75*dif)*(.75+.5*fbm(p*17.));cr=mix(cr,rk,g);}',
    '   col=mix(col,cr,nat);}',
    ' }else{vec3 al;float spec=.05,gl=40.;vec3 po=p;float fm=fn*(1.-LU*nat);',
    '  if(MAT==1){float v=fbm(po*2.3+3.);float w=abs(fbm(po*3.1+11.)-.5);float ve=smoothstep(.035,.0,w)*.85+smoothstep(.02,0.,abs(fbm(po*5.+2.)-.5))*.5;al=mix(vec3(.05,.5,.52),vec3(.16,.66,.6),v);al=mix(al,vec3(.25,.17,.1),clamp(ve,0.,1.)*.9);}',
    '  else if(MAT==3){float v=fbm(po*2.6+5.);al=mix(vec3(.012,.03,.22),vec3(.04,.1,.46),v);al=mix(al,vec3(.6,.64,.72),smoothstep(.7,.84,fbm(po*1.9+20.))*.5);float py=step(.985,h3(floor(po*60.)))*smoothstep(.45,.6,ns(po*3.+4.));al=mix(al,vec3(1.,.78,.3)*1.6,py);}',
    '  else if(MAT==2){float c1=ns(po*5.5+2.),c2=ns(po*9.+7.);float ang=dot(nbw,vw)*2.2+c1*2.+po.x;vec3 feu=hue(ang+c2)*smoothstep(.4,.62,ns(po*4.+c2*2.));al=vec3(.7,.76,.8)*(.8+.2*fbm(po*3.))+feu*.9*(1.-fn*.35);spec=.07;}',
    '  else if(MAT==5){float v=fbm(po*2.4+3.),k;if(AB<.5)k=smoothstep(.3,.72,v);else if(AB<1.5){float b=dot(po,vec3(9.,13.,3.))+fbm(po*1.3)*5.;k=smoothstep(.15,.85,.5+.5*sin(b*2.6))*smoothstep(.2,.7,ns(vec3(b*.5,1.,2.)))*(.55+.45*ns(vec3(b*1.7,4.,1.)));}else if(AB<2.5){float r=length(po.xy-vec2(.42,-.25))*12.+fbm(po*1.7)*3.2;k=.5+.5*sin(r*2.4);k*=k;}else if(AB<3.5)k=.85*pow(max(dot(nbw,normalize(vec3(-.3,.75,.6))),0.),4.)*(1.-fn);',
    /* 4 œil-de-chat, 5 œil-de-tigre : la ligne de lumière, en travers des fibres (axe y), glisse quand la pierre tourne ; 6 labradorescence ; 7 points rouges ; 8 écaille ; 9 métal ; 10 nacre */
    '   else{vec3 hh=M*normalize(L1+vw);float e=dot(nb,vec3(0.,1.,0.))-hh.y;if(AB<4.5)k=(.9*exp(-e*e*160.)+.3*exp(-e*e*9.))*(1.-fn);else if(AB<5.5){float s=fbm(vec3(po.x*1.6,po.y*11.+fbm(po*1.6)*3.,po.z*11.));k=clamp(smoothstep(.3,.68,s)*(.25+1.1*exp(-e*e*5.)*(1.-.7*fn)),0.,1.);}else if(AB<6.5)k=pow(max(dot(nb,hh),0.),2.2)*smoothstep(.3,.6,fbm(po*1.7+4.))*(1.-.85*fn);else if(AB<7.5)k=smoothstep(.77,.84,ns(po*8.+3.));else if(AB<8.5)k=smoothstep(.4,.58,fbm(po*1.7+2.));else k=0.;}',
    '   vec3 cb=COL2;if(AB>5.5&&AB<6.5)cb=mix(mix(vec3(.04,.2,.85),vec3(.05,.62,.62),smoothstep(.35,.6,ns(po*2.1+8.))),vec3(.95,.66,.16),smoothstep(.62,.8,ns(po*1.9+15.)));al=mix(COL,cb,k)*(.9+.2*fbm(po*6.));if(AB>9.5)al+=(hue(1.4*dot(nbw,vw)+fbm(po*vec3(2.,5.,2.))*2.2)-.5)*.3*(1.-.5*fn);spec=.06;gl=AB>2.5&&AB<3.5?14.:40.;}',
    '  else{float v=fbm(po*2.);float fr=1.-max(dot(nbw,vw),0.);al=vec3(.9,.85,.8)+vec3(.05,-.02,-.01)*(v-.5)+(hue(fr*1.3+.9)-.5)*.22*fr;spec=.06;gl=18.;}',
    '  al=mix(al,mix(al,vec3(.6,.56,.5),.16)+gr*.1,fm*(1.-nat));al=mix(al,(mix(al,vec3(.5,.45,.38),.07)+gr*.07)*(.58+.66*smoothstep(.25,.75,fbm(po*5.+2.))),fm*nat);',
    '  float F=fres(dot(nbw,vw),1.5)*(1.-fm);',
    '  col=al*(dif*.95+.04)+env(rw)*F*.9+(1.-fm)*(.6*pow(max(dot(rw,L1),0.),gl*4.)+.3*pow(max(dot(rw,L2),0.),gl*2.))+fm*.05*pow(max(dot(rw,L1),0.),8.);',
    '  if(MAT==5&&AB>8.5&&AB<9.5)col=mix(col,COL*(dif*.35+env(rw)*1.5+.8*pow(max(dot(rw,L1),0.),60.)),1.-.75*fm);',
    '  if(MAT==4)col+=(1.-fm)*.16*smoothstep(.2,1.,dot(nbw,L1))*vec3(1.,.96,.92);',
    ' }',
    /* la gangue : une croûte mate, par plaques, sur la peau du nodule */
    ' if(CR.w>0.&&nat>0.){float ri=smoothstep(.44,.6,fbm(p*1.7+9.))*nat*CR.w;col=mix(col,CR.rgb*(.45+.8*fbm(p*8.+3.))*(dif*.9+.08),ri);}',
    ' col=1.-exp(-col*1.35);col=pow(col,vec3(1./2.2));col=mix(col,col*col*(3.-2.*col),.55);return vec4(col,1.);}',
    'void main(){vec4 s=vec4(0);if(AA>1){for(int i=0;i<AA;i++)for(int j=0;j<AA;j++)s+=px(uv+(vec2(float(i),float(j))+.5-float(AA)*.5)*PX/float(AA));s/=float(AA*AA);}else s=px(uv);o=vec4(s.rgb,s.a);}'
  ].join('\n');

  /* 2 janvier 2027, Laura-Rachel : « les pierres ont disparu ». Le navigateur peut reprendre sa mémoire graphique à tout moment (carte saturée, mise en veille, trop d'onglets) : tout ce que le moteur tenait est perdu, et il ne peint plus que du vide.
     On en refait alors un neuf, et la dernière image reste affichée en attendant. dessiner rend false quand la pierre n'a pas pu être peinte. */
  function creer() {
    var E = moteur(), nb = 0, t0 = 0; if (!E) return null;
    return {
      noms: E.noms, couleur: E.couleur,
      dessiner: function () {
        if (E && E.perdu()) { E = null; t0 = 0; }
        if (!E) { var n = performance.now(); if (nb > 11 || n - t0 < 500 * (1 + nb)) return false; t0 = n; nb++; E = moteur(); if (!E) return false; }
        var ok = E.dessiner.apply(E, arguments); return ok;
      }
    };
  }
  function moteur() {
    var cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true }); if (!gl || gl.isContextLost()) return null;
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(x)); return null; } return x; }
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS); if (!v || !f) return null;
    var pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return null; }
    gl.useProgram(pr); var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['PL', 'FR', 'N', 'M', 'EL', 'ES', 'EF', 'COL', 'COL2', 'IOR', 'DISP', 'AB', 'PX', 'MAT', 'AA', 'ZO', 'RND', 'LU', 'ST', 'CR', 'BX'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    return {
      perdu: function () { return gl.isContextLost(); },
      noms: Object.keys(DEF),
      /* cible : un canvas 2D ; t de 0 (brut) à 1 (poli) ; angle : rotation sur elle-même (radians) ; aa : 1 à 3 */
      couleur: function (nom) { var D = DEF[nom]; return D.c || ({ 1: [.1, .6, .56], 2: [.75, .8, .84], 3: [.05, .12, .5], 4: [.9, .85, .8] })[D.m]; },
      dessiner: function (cible, nom, t, angle, aa, incl) {
        var D = DEF[nom]; if (!D) return; var w = cible.width, h = cible.height; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        var e = etat(D, t), ca = Math.cos(angle), sa = Math.sin(angle), inc = incl == null ? .72 : incl, ci = Math.cos(inc), si = Math.sin(inc);
        /* M : de l'atelier vers la pierre. La pierre tourne autour de son axe (z), puis s'incline vers nous. */
        var Rz = [ca, sa, 0, -sa, ca, 0, 0, 0, 1], Rx = [1, 0, 0, 0, ci, si, 0, -si, ci], m = new Float32Array(9), i, j, k;
        /* objet = Rz^T · Rx^T · monde  → colonnes (ordre GL) */
        var A = [Rz[0], Rz[3], Rz[6], Rz[1], Rz[4], Rz[7], Rz[2], Rz[5], Rz[8]], B = [Rx[0], Rx[3], Rx[6], Rx[1], Rx[4], Rx[7], Rx[2], Rx[5], Rx[8]];
        for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) { var s = 0; for (k = 0; k < 3; k++) s += A[i * 3 + k] * B[k * 3 + j]; m[j * 3 + i] = s; }
        gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform4fv(U.PL, D.buf); gl.uniform1fv(U.FR, D.fr); gl.uniform1i(U.N, D.n); gl.uniformMatrix3fv(U.M, false, m);
        var el = D.t.ell || [1, 1, 1]; gl.uniform3f(U.EL, el[0], el[1], el[2]); gl.uniform1f(U.ES, e.e); gl.uniform1f(U.EF, e.fe);
        var c = D.c || [1, 1, 1]; gl.uniform3f(U.COL, c[0], c[1], c[2]); var c2 = D.c2 || c; gl.uniform3f(U.COL2, c2[0], c2[1], c2[2]); gl.uniform1f(U.IOR, D.ior || 1.5); gl.uniform1f(U.DISP, D.disp || 0); gl.uniform1f(U.AB, D.ab || 0);
        gl.uniform1f(U.BX, D.bx); gl.uniform1f(U.RND, D.rd || 0); gl.uniform1f(U.LU, D.lu || 0); gl.uniform4fv(U.ST, D.st || [0, 0, 0, 0]); gl.uniform4fv(U.CR, D.cr || [0, 0, 0, 0]);
        gl.uniform1f(U.PX, 2 / w); gl.uniform1f(U.ZO, D.z0 + (1.22 - D.z0) * ease(t / .7)); gl.uniform1i(U.MAT, D.m); gl.uniform1i(U.AA, aa || 2);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (gl.isContextLost()) return false;
        var x = cible.getContext('2d'); x.clearRect(0, 0, w, h); x.drawImage(cv, 0, 0); return true;
      }
    };
  }
  window.TAOAPierre3D = { creer: creer };
})();
