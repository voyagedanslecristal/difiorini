/* VALIDÉ par Laura-Rachel le 20 décembre 2026 : une ligne fine d'encre, d'un bord à l'autre de l'écran, au-dessus de chaque grande partie (?pt=h, par défaut).
   Les grandes parties de la une (Héritage, Gemmes, Marchés, « À quoi sert le bijou », Maisons, Homo adornatus) :
   propositions pour les distinguer, à essayer. Rien ne change sans ?pt=.
   ?pt=1 les fenêtres : chaque partie est une salle, éclairée par sa fenêtre (la lumière du jour tombe sur le Lin)
   ?pt=2 les métiers de l'or : chaque grand titre est ouvragé dans un métier (taille-douce, facettes, guilloché, serti, martelé)
   ?pt=3 le dessin d'atelier : derrière chaque grand titre, un tracé au compas se dessine pendant qu'on arrive
   Deuxième série, sobre, sans ornement :
   ?pt=4 l'horizon (le nom de la partie où l'on est affleure en bas de l'écran, en très grand, derrière la page)
   ?pt=5 le mot vient à vous (le grand titre arrive immense et se pose à sa taille)
   ?pt=6 les feuillets (chaque partie est une feuille posée sur la précédente, une ombre fine au bord)
   ?pt=7 l'éveil (les œuvres sont en gris, celles de la partie où l'on entre prennent leurs couleurs)
   ?pt=8 les deux lins (une partie sur deux sur un Lin un peu plus soutenu, d'un bord à l'autre)
   ?pt=9 la marge (le nom de la partie accompagne la lecture, vertical, dans la marge)
   Troisième série, à partir du croisement et des grands titres :
   ?pt=a le linteau (le grand titre reste en haut de l'écran pendant toute sa partie, tout passe devant lui, le titre suivant le pousse)
   ?pt=b le croisement des parties (le titre entre d'un côté, ses œuvres de l'autre, ils se rejoignent ; un côté sur deux)
   ?pt=c le seuil (un grand silence de Lin, puis la phrase de la partie, puis le titre)
   Quatrième série, par le fond (son choix du 20 décembre), sans perdre de place :
   ?pt=d les terres (chaque partie sur sa terre claire, d'un bord à l'autre, bord net)
   ?pt=e la journée (le fond change d'heure au fil de la page, du Lin du matin à l'ambre du soir)
   ?pt=f le jour et la nuit (Gemmes et Maisons sur un brun de nuit, les bijoux y brillent ; le reste sur le Lin)
   ?pt=g les terres fondues (les mêmes terres, fondues l'une dans l'autre, plus claires au centre)
   Cinquième série, une ligne fine qui délimite (sa demande du 20 décembre) :
   ?pt=h le filet d'encre (une ligne fine d'un bord à l'autre de l'écran)
   ?pt=i le filet d'or (la même, dorée, dans la largeur de la page)
   ?pt=j le double filet (deux lignes fines rapprochées, comme en typographie)
   ?pt=k le trait (la ligne se trace depuis le centre quand on arrive)
   ?pt=l les calques (les feuillets de ?pt=6, approfondis à sa demande du 21 décembre : chaque partie est une feuille opaque
         qui glisse par-dessus la précédente ; celle de dessous ralentit, s'enfonce et s'assombrit sous l'ombre de la nouvelle)
   Styles : parties.css. */
(function () {
  /* le filet d'encre (?pt=h) est le réglage de la une, choisi par Laura-Rachel le 20 décembre 2026 ; ?pt=0 l'enlève, les autres lettres restent à essayer */
  var M = (location.search.match(/[?&]pt=([0-9a-l])/) || [])[1] || 'l'; if (M === '0') return;
  var H = document.documentElement; H.classList.add('gp', 'gp' + M);
  var NS = 'http://www.w3.org/2000/svg', PI = Math.PI;
  function $(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function cl(t) { return Math.max(0, Math.min(1, t)); }
  function ease(t) { t = cl(t); return t * t * (3 - 2 * t); }
  function f(n) { return (Math.round(n * 1000) / 1000).toString(); }
  function temps() { return window.GP_T != null ? window.GP_T : performance.now() / 1000; }

  /* les parties : d'un grand titre au suivant ; « À quoi sert le bijou » est une partie à lui seul */
  var Z = [];
  function mesure() {
    var ct = document.querySelector('.pv-ct'); if (!ct) return; var y = scrollY, z = [];
    Array.prototype.forEach.call(ct.children, function (k) {
      var key = null;
      if (k.classList.contains('pv-rs')) key = k.getAttribute('data-rb');
      else if (k.querySelector('.phr')) key = 'phrase';
      else if (M === '1' && k.classList.contains('tf')) key = 'frise'; /* la frise a son propre ciel : pas de fenêtre sur elle */
      else if (k.querySelector('.vit') || k.classList.contains('pv-ft')) key = 'fin';
      if (!key) return; var b = k.getBoundingClientRect(); if (!b.height) return;
      z.push({ k: key, el: k, y0: b.top + y });
    });
    z.forEach(function (p, i) { p.y1 = z[i + 1] ? z[i + 1].y0 : p.y0 + 800; });
    Z = z.filter(function (p) { return p.k !== 'fin'; });
  }
  /* poids de chaque partie au milieu de l'écran, fondu sur une demi-hauteur */
  function poids(p) { var c = scrollY + innerHeight * 0.5, d = innerHeight * 0.5; return Math.min(ease((c - p.y0 + d * 0.6) / d), 1 - ease((c - p.y1 + d * 0.6) / d)); }

  /* ───────── 1. les fenêtres ───────── */
  var fond, fen = {};
  function rect(x, y, w, h) { return 'M' + f(x) + ' ' + f(y) + 'h' + f(w) + 'v' + f(h) + 'h' + f(-w) + 'z'; }
  function poly(pts) { return 'M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join('L') + 'z'; }
  function cercle(cx, cy, r) { return 'M' + f(cx - r) + ' ' + f(cy) + 'a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(2 * r) + ' 0a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(-2 * r) + ' 0z'; }
  /* un secteur d'anneau, rétréci d'une demi-épaisseur de plomb */
  function secteur(cx, cy, r0, r1, a0, a1, g) {
    var d0 = g / Math.max(r0, g), d1 = g / r1, p = function (r, a) { return f(cx + r * Math.cos(a)) + ' ' + f(cy + r * Math.sin(a)); };
    return 'M' + p(r0, a0 + d0) + 'L' + p(r1, a0 + d1) + 'A' + f(r1) + ' ' + f(r1) + ' 0 0 1 ' + p(r1, a1 - d1) + 'L' + p(r0, a1 - d0) + 'A' + f(r0) + ' ' + f(r0) + ' 0 0 0 ' + p(r0, a0 + d0) + 'z';
  }
  /* chaque fenêtre : les jours (ce qui laisse passer la lumière), dans un repère 1000 × 1400 */
  var FEN = {
    /* Héritage : trois lancettes et une rose */
    heritage: function () {
      var d = '', i, a;
      for (i = 0; i < 3; i++) { var x = 150 + i * 250, w = 200; d += 'M' + x + ' 1340V760Q' + x + ' 560 ' + (x + w / 2) + ' 470Q' + (x + w) + ' 560 ' + (x + w) + ' 760V1340z'; }
      for (i = 0; i < 8; i++) { a = i * PI / 4; d += secteur(500, 230, 62, 190, a, a + PI / 4, 9); }
      d += cercle(500, 230, 44);
      return d;
    },
    /* Gemmes : un oculus taillé comme un brillant, vu par la table */
    diamonds: function () {
      var c = [500, 620], R = 440, d = '', k, P = function (r, a) { return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; };
      function ret(pts, g) { var m = [0, 0]; pts.forEach(function (p) { m[0] += p[0] / pts.length; m[1] += p[1] / pts.length; }); return pts.map(function (p) { var dx = m[0] - p[0], dy = m[1] - p[1], l = Math.sqrt(dx * dx + dy * dy) || 1; return [p[0] + dx / l * g, p[1] + dy / l * g]; }); }
      var T = [], S = [], G = [], G2 = [];
      for (k = 0; k < 8; k++) { var a = k * PI / 4 + PI / 8; T.push(P(R * 0.5, a)); S.push(P(R * 0.72, a + PI / 8)); G.push(P(R, a)); G2.push(P(R, a + PI / 8)); }
      d += poly(ret(T, 12));
      for (k = 0; k < 8; k++) { var n = (k + 1) % 8, p = (k + 7) % 8;
        d += poly(ret([T[k], S[k], T[n]], 11));                 /* étoile */
        d += poly(ret([T[k], S[p], G[k], S[k]], 11));           /* bezel */
        d += poly(ret([S[k], G[k], G2[k]], 10)); d += poly(ret([S[k], G2[k], G[n]], 10)); /* haléfis */
      }
      return d;
    },
    /* Marchés : deux hautes croisées à petits carreaux, comme au comptoir */
    markets: function () {
      var d = '', w, i, j;
      for (w = 0; w < 2; w++) for (i = 0; i < 2; i++) for (j = 0; j < 6; j++) d += rect(90 + w * 450 + i * 190, 120 + j * 200, 172, 182);
      return d;
    },
    /* Maisons : deux arcades de la place, imposte en éventail */
    maisons: function () {
      var d = '', w, i, j;
      for (w = 0; w < 2; w++) { var x = 80 + w * 450, cx = x + 190, cy = 520;
        for (i = 0; i < 5; i++) d += secteur(cx, cy, 70, 190, PI + i * PI / 5, PI + (i + 1) * PI / 5, 8);
        d += secteur(cx, cy, 0.01, 54, PI, 2 * PI, 0.001);
        for (i = 0; i < 2; i++) for (j = 0; j < 4; j++) d += rect(x + i * 195, 545 + j * 200, 185, 184);
      }
      return d;
    },
    /* Homo adornatus : un claustra, la lumière passe par cent petits jours */
    clients: function () {
      var d = '', i, j, pas = 74;
      for (j = 0; j < 17; j++) for (i = 0; i < 12; i++) {
        var x = 110 + i * pas + (j % 2 ? pas / 2 : 0), y = 130 + j * pas * 0.866, dx = (x - 500) / 400, top = 330 - 210 * Math.sqrt(Math.max(0, 1 - dx * dx));
        if (x < 100 || x > 900 || y < top) continue;
        d += cercle(x, y, 25);
      }
      return d;
    }
  };
  function fenetres() {
    fond = document.createElement('div'); fond.className = 'gp-fond'; fond.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(fond, document.body.firstChild);
    Object.keys(FEN).forEach(function (k) {
      var w = document.createElement('div'); w.className = 'gp-fe gp-fe-' + k;
      /* le mur dans l'ombre, percé des jours (evenodd) ; un second calque, plus doux, donne la pénombre */
      var d = 'M-6000 -6000h13000v13400h-13000z' + FEN[k]();
      w.innerHTML = '<div class="gp-pj"><svg viewBox="0 0 1000 1400" class="gp-o1"><path fill-rule="evenodd" d="' + d + '"/></svg><svg viewBox="0 0 1000 1400" class="gp-o2"><path fill-rule="evenodd" d="' + d + '"/></svg></div>';
      fond.appendChild(w); fen[k] = w;
    });
  }
  function pasFenetres() {
    var t = temps();
    Z.forEach(function (p) {
      var w = fen[p.k]; if (!w) return; var o = poids(p);
      w.style.opacity = o.toFixed(3); w.style.visibility = o > 0.004 ? 'visible' : 'hidden'; if (o <= 0.004) return;
      /* la tache de lumière glisse sur le sol à mesure qu'on traverse la salle, et le soleil tourne très lentement */
      var a = (scrollY + innerHeight * 0.5 - p.y0) / Math.max(1, p.y1 - p.y0);
      w.style.setProperty('--gp-x', ((a - 0.5) * -9 + Math.sin(t * 0.21) * 0.7).toFixed(2) + 'vw');
      w.style.setProperty('--gp-y', ((a - 0.5) * -26 + Math.cos(t * 0.17) * 0.5).toFixed(2) + 'vh');
    });
  }

  /* ───────── 2. les métiers de l'or ───────── */
  function uri(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }
  function alea(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  var OR = ['#D2BC92', '#C6AE82', '#B99F70', '#AC9060', '#DCCBA5', '#E8DABA'];
  var MET = {
    /* Héritage : la taille-douce, les tailles du burin */
    heritage: function () {
      var s = '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><rect width="48" height="48" fill="#CFBA91"/>', i;
      for (i = -8; i < 16; i++) { var x = i * 6; s += '<path d="M' + x + ' 48Q' + (x + 14) + ' 30 ' + (x + 24) + ' 24T' + (x + 48) + ' 0" fill="none" stroke="#9A7C48" stroke-width="' + (i % 2 ? 1.7 : 0.9) + '"/>'; }
      for (i = 0; i < 8; i++) { s += '<path d="M0 ' + (i * 6 + 3) + 'h48" stroke="#A88C5C" stroke-width=".6" stroke-dasharray="9 5 3 7" stroke-dashoffset="' + (i * 5) + '"/>'; }
      return [s + '</svg>', '.2em'];
    },
    /* Gemmes : les facettes */
    diamonds: function () {
      var r = alea(7), n = 5, c = 40, P = [], i, j, s = '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">';
      for (j = 0; j < n; j++) { P[j] = []; for (i = 0; i < n; i++) P[j][i] = [i * c + (r() - 0.5) * 24, j * c + (r() - 0.5) * 24]; }
      function pt(i, j) { var p = P[(j + n) % n][(i + n) % n]; return [p[0] + Math.floor(i / n) * 200, p[1] + Math.floor(j / n) * 200]; }
      function tri(a, b, cc) { var k = Math.floor(r() * OR.length); return '<path d="M' + [a, b, cc].map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join('L') + 'z" fill="' + OR[k] + '" stroke="' + OR[k] + '" stroke-width=".6"/>'; }
      for (j = -1; j < n; j++) for (i = -1; i < n; i++) { var a = pt(i, j), b = pt(i + 1, j), d = pt(i + 1, j + 1), e = pt(i, j + 1);
        if (r() < 0.5) { s += tri(a, b, d) + tri(a, d, e); } else { s += tri(a, b, e) + tri(b, d, e); } }
      return [s + '</svg>', '.62em'];
    },
    /* Marchés : le guilloché, celui des billets et des cadrans */
    markets: function () {
      var W = 96, Hh = 48, s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + Hh + '" viewBox="0 0 ' + W + ' ' + Hh + '"><rect width="' + W + '" height="' + Hh + '" fill="#D2BE96"/>', k, x, row;
      for (row = -1; row < 3; row++) for (k = 0; k < 6; k++) { var d = '';
        for (x = 0; x <= W; x += 3) { var y = row * 24 + 12 + 13 * Math.sin(2 * PI * x / W * 2 + k * PI / 3) + 4 * Math.sin(2 * PI * x / W * 6 + k); d += (x ? 'L' : 'M') + x + ' ' + f(y); }
        s += '<path d="' + d + '" fill="none" stroke="' + (k % 2 ? '#98794A' : '#AE9264') + '" stroke-width=".8"/>'; }
      return [s + '</svg>', '.4em'];
    },
    /* Maisons : le serti, pierre contre pierre */
    maisons: function () {
      var p = 14, h = p * 0.866 * 2, s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + p + '" height="' + f(h) + '" viewBox="0 0 ' + p + ' ' + f(h) + '"><defs><radialGradient id="g" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#F1E6CB"/><stop offset=".45" stop-color="#D9C7A2"/><stop offset="1" stop-color="#A48655"/></radialGradient></defs><rect width="' + p + '" height="' + f(h) + '" fill="#BDA273"/>';
      [[0, 0], [p, 0], [p / 2, h / 2], [0, h], [p, h]].forEach(function (c) { s += '<circle cx="' + c[0] + '" cy="' + f(c[1]) + '" r="5.7" fill="url(#g)"/>'; });
      [[p / 2, h / 6], [0, h / 3], [p, h / 3], [p / 2, h * 5 / 6], [0, h * 2 / 3], [p, h * 2 / 3]].forEach(function (c) { s += '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="1.25" fill="#EADBBB"/>'; });
      return [s + '</svg>', '.085em'];
    },
    /* Homo adornatus : l'or martelé, le premier geste */
    clients: function () {
      var s = '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><filter id="m" x="0" y="0" width="100%" height="100%"><feTurbulence type="turbulence" baseFrequency=".034" numOctaves="2" seed="11" stitchTiles="stitch" result="n"/><feGaussianBlur in="n" stdDeviation="1.1" result="b"/><feDiffuseLighting in="b" surfaceScale="7" diffuseConstant="1.08" lighting-color="#DCC79E"><feDistantLight azimuth="225" elevation="48"/></feDiffuseLighting></filter><rect width="240" height="240" filter="url(#m)"/></svg>';
      return [s, '.9em'];
    }
  };
  function metiers() {
    Object.keys(MET).forEach(function (k) { var m = MET[k](); H.style.setProperty('--gp-m-' + k, uri(m[0])); H.style.setProperty('--gp-s-' + k, m[1]); });
  }
  var titres = [];
  function pasMetiers() {
    titres.forEach(function (rk) {
      var b = rk.getBoundingClientRect(); if (b.bottom < -200 || b.top > innerHeight + 200) return;
      var mj = rk.querySelector('.mj'); if (!mj) return; var m = mj.getBoundingClientRect();
      /* le reflet traverse le titre pendant qu'il traverse l'écran */
      var a = 1 - (m.top + m.height / 2) / innerHeight;
      rk.style.setProperty('--gp-l', (a * 1.5 - 0.25).toFixed(4));
    });
  }

  /* ───────── 3. le dessin d'atelier ───────── */
  function arc(cx, cy, r, a0, a1) { var p = function (a) { return f(cx + r * Math.cos(a)) + ' ' + f(cy + r * Math.sin(a)); }; return 'M' + p(a0) + 'A' + f(r) + ' ' + f(r) + ' 0 ' + (Math.abs(a1 - a0) > PI ? 1 : 0) + ' 1 ' + p(a1); }
  function rond(cx, cy, r) { return arc(cx, cy, r, -PI / 2, PI / 2) + arc(cx, cy, r, PI / 2, PI * 1.5); }
  function seg(a, b) { return 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]); }
  function pol(r, a) { return [r * Math.cos(a), r * Math.sin(a)]; }
  /* chaque tracé : liste de [chemin, retard 0..1, gras] dans un cercle de rayon 1 */
  var DES = {
    /* Héritage : la rosace au compas */
    heritage: function () {
      var L = [], i;
      L.push([rond(0, 0, 1), 0, 1], [rond(0, 0, 0.5), 0.1], [rond(0, 0, 0.134), 0.5]);
      for (i = 0; i < 12; i++) { var a = i * PI / 6 - PI / 2, c = pol(0.5, a); L.push([rond(c[0], c[1], 0.5), 0.15 + i * 0.045]); }
      for (i = 0; i < 12; i++) { var b = i * PI / 6 + PI / 12; L.push([seg(pol(1, b), pol(1.07, b)), 0.75]); }
      L.push([rond(0, 0, 1.07), 0.7]);
      return L;
    },
    /* Gemmes : la taille brillant, couronne vue par la table */
    diamonds: function () {
      var L = [], k, T = [], S = [], G = [], G2 = [];
      for (k = 0; k < 8; k++) { var a = k * PI / 4 + PI / 8 - PI / 2; T.push(pol(0.53, a)); S.push(pol(0.74, a + PI / 8)); G.push(pol(1, a)); G2.push(pol(1, a + PI / 8)); }
      L.push([rond(0, 0, 1), 0, 1]);
      for (k = 0; k < 8; k++) { var n = (k + 1) % 8, p = (k + 7) % 8, o = k * 0.04;
        L.push([seg(T[k], T[n]), 0.12 + o, 1]);
        L.push([seg(T[k], S[k]), 0.3 + o], [seg(S[k], T[n]), 0.32 + o]);
        L.push([seg(T[k], G[k]), 0.2 + o]);
        L.push([seg(S[k], G[k]), 0.45 + o], [seg(S[k], G[n]), 0.47 + o], [seg(S[k], G2[k]), 0.55 + o]);
      }
      L.push([rond(0, 0, 1.07), 0.7]);
      for (k = 0; k < 32; k++) { var b = k * PI / 16; L.push([seg(pol(1.07, b), pol(k % 4 ? 1.09 : 1.12, b)), 0.8]); }
      return L;
    },
    /* Marchés : le globe des routes, méridiens, parallèles et trois voyages de pierres */
    markets: function () {
      var L = [], i; L.push([rond(0, 0, 1), 0, 1]);
      for (i = 1; i < 9; i++) { var l = i * PI / 9 - PI / 2, rx = Math.abs(Math.sin(l)); if (rx < 0.02) { L.push([seg([0, -1], [0, 1]), 0.3]); continue; }
        L.push(['M0 -1A' + f(rx) + ' 1 0 0 ' + (l > 0 ? 1 : 0) + ' 0 1', 0.12 + i * 0.04]); }
      for (i = -3; i <= 3; i++) { var y = Math.sin(i * PI / 9 * 1.1), w = Math.sqrt(1 - y * y); L.push([seg([-w, y], [w, y]), 0.35 + (i + 3) * 0.04]); }
      L.push(['M.62 .1Q.2 -.62 -.3 -.38', 0.7, 1], ['M.62 .1Q.1 -.2 -.36 -.3', 0.76, 1], ['M-.3 -.38Q-.62 -.3 -.78 -.02', 0.84, 1]);
      [[0.62, 0.1], [-0.3, -0.38], [-0.36, -0.3], [-0.78, -0.02]].forEach(function (c) { L.push([rond(c[0], c[1], 0.022), 0.9, 1]); });
      return L;
    },
    /* Maisons : le plan de la place, pans coupés, colonne au centre */
    maisons: function () {
      var L = [], a = 1.02, b = 0.86, c = 0.24, i;
      function oct(k) { var x = a * k, y = b * k, cc = c * k; return 'M' + f(-x + cc) + ' ' + f(-y) + 'L' + f(x - cc) + ' ' + f(-y) + 'L' + f(x) + ' ' + f(-y + cc) + 'L' + f(x) + ' ' + f(y - cc) + 'L' + f(x - cc) + ' ' + f(y) + 'L' + f(-x + cc) + ' ' + f(y) + 'L' + f(-x) + ' ' + f(y - cc) + 'L' + f(-x) + ' ' + f(-y + cc) + 'z'; }
      L.push([oct(1), 0, 1], [oct(1.09), 0.15]);
      L.push([seg([0, -1.3], [0, 1.3]), 0.3], [seg([-1.45, 0], [1.45, 0]), 0.35]);
      L.push([rond(0, 0, 0.07), 0.55, 1], [rond(0, 0, 0.13), 0.6], [rond(0, 0, 0.42), 0.65]);
      for (i = -6; i <= 6; i++) { if (Math.abs(i) < 1) continue; var x = i * 0.118; L.push([seg([x, -b], [x, -b * 1.09]), 0.7], [seg([x, b], [x, b * 1.09]), 0.72]); }
      for (i = -4; i <= 4; i++) { var y = i * 0.13; L.push([seg([-a, y], [-a * 1.09, y]), 0.78], [seg([a, y], [a * 1.09, y]), 0.8]); }
      return L;
    },
    /* Homo adornatus : le collier à rangs, mesuré sur le corps (cercle et carré) */
    clients: function () {
      var L = [], i, a0 = PI * 0.08, a1 = PI * 0.92;
      L.push([rond(0, 0, 1), 0], ['M-1 -1H1V1H-1z', 0.1]);
      [0.42, 0.56, 0.7, 0.84, 0.98].forEach(function (r, k) { L.push([arc(0, -0.28, r, a1, a0).replace(' 1 ', ' 0 '), 0.25 + k * 0.07, k === 4 || k === 0 ? 1 : 0]); });
      for (i = 0; i <= 28; i++) { var a = a0 + (a1 - a0) * i / 28, p = pol(0.56, a), q = pol(0.98, a); L.push([seg([p[0], p[1] - 0.28], [q[0], q[1] - 0.28]), 0.55 + i * 0.012]); }
      L.push([seg([0, -1.12], [0, 1.12]), 0.2]);
      return L;
    }
  };
  var dessins = [];
  function dessin() {
    $('.pv-ct > .pv-rs').forEach(function (r) {
      var k = r.getAttribute('data-rb'), rk = r.querySelector('.n-rk'); if (!DES[k] || !rk || rk.querySelector('.gp-de')) return;
      var s = document.createElementNS(NS, 'svg'); s.setAttribute('class', 'gp-de gp-de-' + k); s.setAttribute('viewBox', '-1.5 -1.2 3 2.4'); s.setAttribute('aria-hidden', 'true');
      var g = document.createElementNS(NS, 'g'); s.appendChild(g);
      DES[k]().forEach(function (l) { var p = document.createElementNS(NS, 'path'); p.setAttribute('d', l[0]); p.setAttribute('pathLength', '1'); p.style.setProperty('--o', l[1]); if (l[2]) p.setAttribute('class', 'gp-g'); g.appendChild(p); });
      /* les deux lignes de construction du titre, d'un bord à l'autre de l'écran */
      var li = document.createElement('div'); li.className = 'gp-li'; li.setAttribute('aria-hidden', 'true');
      rk.insertBefore(li, rk.firstChild); rk.insertBefore(s, rk.firstChild); dessins.push({ rk: rk, s: s, g: g, k: k });
    });
  }
  function pasDessin() {
    dessins.forEach(function (d) {
      var b = d.rk.getBoundingClientRect(); if (b.bottom < -300 || b.top > innerHeight + 300) return;
      var a = cl((innerHeight * 0.96 - b.top) / (innerHeight * 0.62));
      d.rk.style.setProperty('--gp-d', a.toFixed(4));
      var t = (innerHeight * 0.5 - b.top) / innerHeight;
      d.g.style.transform = d.k === 'maisons' || d.k === 'clients' ? 'none' : 'rotate(' + (t * 14).toFixed(2) + 'deg)';
    });
  }

  /* ───────── deuxième série ───────── */
  function nom(p) { var mj = p.el.querySelector('.mj'); if (mj) return mj.getAttribute('aria-label') || mj.textContent; var t = (p.el.textContent || '').match(/^[^?？]{3,40}[?？]/); return t ? t[0].replace(/([a-zà-ÿ])([A-Z])/g, '$1 $2') : ''; }
  var lay, bandes = [];
  function couche() { lay = document.createElement('div'); lay.className = 'gp-lay'; lay.setAttribute('aria-hidden', 'true'); document.body.insertBefore(lay, document.body.firstChild); }
  function poseBandes() {
    if (!lay) return;
    Z.forEach(function (p, i) { var b = bandes[i];
      if (!b) { b = document.createElement('div'); b.className = 'gp-b gp-b-' + p.k + (i % 2 ? ' gp-pair' : ''); if (M === '9') b.innerHTML = '<span><i>' + nom(p) + '</i></span>'; lay.appendChild(b); bandes[i] = b; }
      b.style.top = Math.round(p.y0 - 30) + 'px'; b.style.height = Math.round(p.y1 - p.y0) + 'px'; });
  }
  var hz = [];
  function horizon() {
    lay = document.createElement('div'); lay.className = 'gp-hz'; lay.setAttribute('aria-hidden', 'true'); document.body.insertBefore(lay, document.body.firstChild);
    Z.forEach(function (p) { if (p.k === 'phrase') { hz.push(null); return; } var d = document.createElement('div'); d.textContent = nom(p); lay.appendChild(d);
      d.style.fontSize = '100px'; var w = d.scrollWidth || 1; d.style.fontSize = Math.min(innerWidth * 0.3, 100 * innerWidth * 0.92 / w).toFixed(1) + 'px'; hz.push(d); });
  }
  function pasHorizon() {
    Z.forEach(function (p, i) { var d = hz[i]; if (!d) return; var mj = p.el.querySelector('.mj'), b = mj ? mj.getBoundingClientRect() : { bottom: -999 };
      var o = poids(p) * cl(-b.bottom / 220); d.style.opacity = o.toFixed(3); d.style.transform = 'translateY(' + (9 + (1 - o) * 30).toFixed(1) + '%)'; });
  }
  function pasRubriques() {
    $('.pv-ct > .pv-rs .n-rk').forEach(function (rk) {
      var b = rk.getBoundingClientRect(); if (b.bottom < -400 || b.top > innerHeight + 400) return;
      if (M === '5') { var a = ease((innerHeight - b.top) / (innerHeight * 0.72)); rk.style.setProperty('--gp-z', (1 + (1 - a) * (1 - a) * 2.4).toFixed(4)); rk.style.setProperty('--gp-o', (0.12 + 0.88 * a).toFixed(3)); }
      else { var c = (b.top + Math.min(b.height, 620) / 2 - innerHeight / 2) / innerHeight; rk.style.setProperty('--gp-e', ease(1 - (Math.abs(c) - 0.2) / 0.3).toFixed(3)); }
    });
  }

  /* ───────── quatrième série : par le fond ───────── */
  var HEURES = { heritage: '#EFE5D3', diamonds: '#EBD9B6', markets: '#E5C89F', phrase: '#DFBC96', maisons: '#D6AC8C', clients: '#C99C80' }, jour;
  function journee() {
    if (!lay || !Z.length) return; if (!jour) { jour = document.createElement('div'); jour.className = 'gp-jr'; lay.appendChild(jour); }
    var y0 = Z[0].y0, fin = Math.max(document.documentElement.scrollHeight, Z[Z.length - 1].y1) - y0, g = [];
    Z.forEach(function (p, i) { var c = HEURES[p.k] || '#EFE5D3'; g.push(c + ' ' + Math.round(p.y0 - y0 + (i ? 60 : 0)) + 'px', c + ' ' + Math.round(p.y1 - y0 - 240) + 'px'); });
    g.push('#C99C80 ' + Math.round(fin) + 'px');
    jour.style.top = Math.round(y0) + 'px'; jour.style.height = Math.round(fin) + 'px'; jour.style.background = 'linear-gradient(to bottom,' + g.join(',') + ')';
  }
  function nuit() { Z.forEach(function (p) { if (p.k !== 'diamonds' && p.k !== 'maisons') return; var e = p.el; while (e && e.getBoundingClientRect().top + scrollY < p.y1 - 2) { e.classList.add('gp-nuit'); e = e.nextElementSibling; } }); }

  /* ───────── troisième série ───────── */
  var lt = [], PIN = 58;
  function linteau() {
    lay = document.createElement('div'); lay.className = 'gp-lt'; lay.setAttribute('aria-hidden', 'true'); document.body.insertBefore(lay, document.body.firstChild);
    Z.forEach(function (p) { var mj = p.el.querySelector('.mj'); if (!mj) { lt.push(null); return; } var c = document.createElement('div'); c.innerHTML = mj.innerHTML; lay.appendChild(c); lt.push({ c: c, mj: mj }); });
  }
  function pasLinteau() {
    Z.forEach(function (p, i) { var l = lt[i]; if (!l) return; var b = l.mj.getBoundingClientRect(), fin = p.y1 - scrollY - b.height - 50;
      var pris = b.top <= PIN && fin > -b.height - 40;
      l.mj.style.visibility = pris ? 'hidden' : ''; l.c.style.display = pris ? 'flex' : 'none'; if (!pris) return;
      var y = Math.min(PIN, fin), q = cl((PIN - b.top) / 260);
      l.c.style.left = b.left + 'px'; l.c.style.width = b.width + 'px'; l.c.style.fontSize = b.height + 'px'; l.c.style.top = y + 'px'; l.c.style.opacity = (1 - 0.5 * q).toFixed(3); });
  }
  function pasCroisement() {
    $('.pv-ct > .pv-rs .n-rk').forEach(function (rk, i) {
      var b = rk.getBoundingClientRect(); if (b.bottom < -400 || b.top > innerHeight + 500) return;
      var a = ease((innerHeight * 1.02 - b.top) / (innerHeight * 0.78)), d = i % 2 ? -1 : 1;
      rk.style.setProperty('--gp-x', ((1 - a) * 78 * d).toFixed(3));
    });
  }

  function pasTrait() { bandes.forEach(function (b) { var t = b.getBoundingClientRect().top; b.style.setProperty('--gp-t', ease((innerHeight * 0.95 - t) / (innerHeight * 0.45)).toFixed(3)); }); }

  /* ───────── les calques ───────── */
  /* chaque bloc est une feuille de Lin translucide : les grandes parties, et aussi la frise, le lexique, le mot du jour, l'atlas
     et le collier de Bizmoune. La nouvelle feuille glisse par-dessus ; celle de dessous ralentit et se lit à travers, en semi-opacité. */
  /* ?cq=7, 8, 9 (ou plusieurs chiffres ensemble, ?cq=789) : des raffinements posés sur le vélin (5) */
  var CQ_S = (location.search.match(/[?&]cq=([1-9]+)/) || [])[1] || '7', CQ_X = /[789]/.test(CQ_S); /* par défaut : le vélin et le calque dépoli, choisis par Laura-Rachel le 21 décembre 2026 */
  var CQ_N = 0, CQ = [], CQ_V = CQ_X ? '5' : CQ_S.charAt(0), CQM = { '1': 48, '2': 0, '3': 48, '4': 48, '5': 48, '6': 48 }, CQ_P = CQ_V === '5' || CQ_V === '6';
  if (M === 'l') { H.classList.add('gp-cq' + CQ_V); if (CQ_X) CQ_S.split('').forEach(function (k) { if (k > '6') H.classList.add('gp-cq' + k); }); }
  /* 8 · le bord frangé : le filtre qui déchire doucement le bord de la feuille, comme un papier à la cuve */
  if (M === 'l' && CQ_S.indexOf('8') >= 0) document.addEventListener('DOMContentLoaded', function () { var d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = '<svg width="0" height="0"><filter id="gp-frange" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".022 .03" numOctaves="4" seed="11" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter></svg>'; document.body.appendChild(d); });
  if (M === 'l' && CQ_V === '6') { (function () { var r = alea(23), w = 520, h = 520, o = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">', i;
    for (i = 0; i < 90; i++) { var x = r() * w, y = r() * h, l = 30 + r() * 110, an = r() * PI * 2, dx = Math.cos(an) * l, dy = Math.sin(an) * l, k = (r() - 0.5) * 40, cl2 = r() < 0.55 ? '255,250,236' : '120,88,44';
      [[0, 0], [-w, 0], [w, 0], [0, -h], [0, h]].forEach(function (q) { o += '<path d="M' + f(x + q[0]) + ' ' + f(y + q[1]) + 'q' + f(dx / 2 + k) + ' ' + f(dy / 2 - k) + ' ' + f(dx) + ' ' + f(dy) + '" fill="none" stroke="rgba(' + cl2 + ',' + (0.1 + r() * 0.16).toFixed(2) + ')" stroke-width="' + (0.5 + r() * 0.7).toFixed(2) + '"/>'; }); }
    H.style.setProperty('--gp-fib', uri(o + '</svg>')); })(); }
  /* les grands calques, d'un bord à l'autre : les rubriques, et aussi Opinion et Sélection (demande du 21 décembre) */
  /* 22 décembre : Opinion n'a plus de calque et ne bouge plus (« il faut qu'Opinion ne se détache pas ») ; ?op=1 le lui rend */
  var OP_CQ = /[?&]op=1/.test(location.search);
  function grande(e) { return e.classList.contains('pv-rs') || !!e.querySelector(OP_CQ ? ':scope > .op0, :scope > .n-sel' : ':scope > .n-sel'); }
  function estFeuille(e) {
    /* règle de Laura-Rachel (22 décembre) : les rubriques sont les sections majeures ; tout ajout (frise, atlas, lexique des pierres, « À quoi sert », entretiens filmés) est posé sur un calque volant */
    return grande(e) || e.classList.contains('tf') || e.classList.contains('up-pi') || e.classList.contains('gp-mot') || e.classList.contains('iv') ||
      e.classList.contains('tg-at') || !!e.querySelector(':scope .phr');
  }
  function calques() {
    var ct = document.querySelector('.pv-ct'); if (!ct || !Z.length) return;
    /* le mot du jour devient une feuille à lui : il sort du bandeau du lexique, avec la même mise en page */
    var mj = ct.querySelector('.up-pi .up-mj');
    if (mj && !ct.querySelector('.gp-mot')) { var w = document.createElement('div'); w.className = 'gp-mot'; w.innerHTML = '<div class="up-st"></div>'; w.firstChild.appendChild(mj); var pi = ct.querySelector('.up-pi'); pi.parentNode.insertBefore(w, pi.nextSibling); }
    CQ_N = ct.children.length; CQ.forEach(function (c) { c.els.forEach(function (e) { e.style.transform = e.style.translate = e.style.opacity = ''; if (GL) { GL.non(e, 'entre'); GL.non(e, 'sous'); } }); });
    var cur = null; CQ = [];
    Array.prototype.forEach.call(ct.children, function (e) {
      if (e.querySelector('.vit') || e.classList.contains('pv-ft')) cur = false;
      if (cur === false) return;
      if (estFeuille(e)) { cur = { els: [], f: null, sec: !grande(e) }; CQ.push(cur); }
      if (!cur) return; cur.els.push(e); e.classList.add('gp-cq'); e.style.zIndex = String(CQ.length + 1);
    });
    CQ.forEach(function (c, i) { var e = c.els[0];
      c.sel = !!e.querySelector(':scope > .n-sel');
      var f = e.querySelector(':scope > .gp-fe'); if (!f) { f = document.createElement('div'); f.className = 'gp-fe'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = '<i class="gp-om"></i>'; e.insertBefore(f, e.firstChild); }
      /* l'ombre douce au-dessus de la feuille vit à côté d'elle : dedans, le fondu du bas de la feuille l'effaçait et il ne restait qu'un trait sombre */
      c.om = e.querySelector(':scope > .gp-om') || f.querySelector('.gp-om'); if (c.om && c.om.parentNode === f) e.insertBefore(c.om, f); if (c.om) c.om.style.display = c.sec ? 'none' : '';
      c.f = f; f.classList.toggle('gp-sec', !!c.sec); f.classList.toggle('gp-fond', !c.sec && !!CQ[i + 1] && CQ[i + 1].sec); f.classList.toggle('gp-apres', !c.sec && !!CQ[i - 1] && !!CQ[i - 1].sel); if (c.om) c.om.classList.toggle('gp-apres', f.classList.contains('gp-apres')); /* sous une feuille posée, le bas du grand calque se fond dans la page : pas de changement de couleur */ f.classList.toggle('gp-cl', !!c.sec && (e.matches('.tf,.tg-at,.up-pi,.iv') || !!e.querySelector(':scope > .phr'))); if (c.sec) f.dataset.s = String(CQ.filter(function (x, j) { return x.sec && j <= i; }).length % 2); });
    poseCalques();
  }
  /* téléphone, 23 décembre (Laura-Rachel : « il y a souvent beaucoup d'espace perdu au dessus des titres, il faut harmoniser ») :
     le bord de chaque feuille est à la même distance de son titre ; combien la feuille dépasse au-dessus de son bloc, selon le bloc */
  function petitE() { return innerWidth <= 760; }
  function EV() { return H.classList.contains('ev'); }
  /* 30 décembre : les mouvements des feuilles sont tenus par le défilement lui-même (glisse.js), quand le navigateur sait le faire et que les encarts sont sous verre */
  var GL = window.TAOA_GLISSE; function lie() { return !!(GL && GL.ok && EV()); }
  /* le haut et le bas d'un bloc au repos, sans les décalages en cours */
  function repos(e) { if (lie()) { var g = e.getBoundingClientRect(), w = g.width / (e.offsetWidth || g.width) || 1, o = GL.dec(e) * w; return { h: g.height, haut: g.top - o, bas: g.bottom - o, z: w }; }
     var q = e.getBoundingClientRect(), k = q.width / (e.offsetWidth || q.width) || 1, t = e.style.transform.match(/translateY\(([-\d.]+)/), l = e.style.translate.split(' ')[1], d = ((t ? +t[1] : 0) + (parseFloat(l) || 0)) * k; return { h: q.height, haut: q.top - d, bas: q.bottom - d, z: k }; }
  /* sous la lame d'un encart, ce qu'elle dépasse de son bloc (encart-verre.js) */
  function sousLame(e) { return e._evb != null ? e._evb : petitE() ? 14 : 20; }
  /* la partie d'avant qui se voit : le mot du jour, caché sur la une, ne compte pas */
  function avant(i) { for (i--; i >= 0 && !CQ[i].els[0].offsetHeight; i--); return CQ[i]; }
  /* ── 1er janvier 2027, la respiration (respiration.css). Laura-Rachel : « l'espace en haut et en bas n'est pas identique, il faut que partout il soit identique ».
     À l'ordinateur et sur tablette, tout se mesure sur les lettres, au repos (sans les mouvements en cours) : le bord de chaque feuille est à --re au-dessus de son titre, et à --re sous le dernier mot de la partie d'avant. */
  var TC = document.createElement('canvas').getContext('2d');
  var HAUT = '.n-rk .mj i, .up-nm, .at-lt, .iv-m, .bz-l1 i, .tf-ti', BAS = '.tqr-m, .n-tx .t, .n-tx .d, .sx-n span, .ra-tx, .es h4, .up-rg b, .iv-c, .bz-ca p, .bz-ca small';
  function re() { return petitE() || window.TAOA_EV !== '4' ? 0 : parseFloat(getComputedStyle(H).getPropertyValue('--re')) || 0; }
  function posee(x, e) { var r = x.getBoundingClientRect(), d = 0; for (var k = x; k && k !== e; k = k.parentElement) { var t = GL ? GL.dec(k) : 0; if (t) d += t * (k.offsetHeight ? k.getBoundingClientRect().height / k.offsetHeight : 1); } return { haut: r.top - d, bas: r.bottom - d, h: r.height }; }
  function metrique(x) { var s = getComputedStyle(x), t = x.textContent.trim().charAt(0); TC.font = '400 200px ' + s.fontFamily; var q = TC.measureText(/[\u2E80-\u9FFF]/.test(t) ? t : 'E'), a = q.fontBoundingBoxAscent, b = q.fontBoundingBoxDescent, f = parseFloat(s.fontSize) / 200, pt = parseFloat(s.paddingTop) || 0, lh = x.offsetHeight && s.display !== 'inline' ? parseFloat(s.lineHeight) || (a + b) * f : (a + b) * f, v = (lh - (a + b) * f) / 2, z = x.offsetHeight ? x.getBoundingClientRect().height / x.offsetHeight : 1;
    return { cap: (pt + v + (a - q.actualBoundingBoxAscent) * f) * z  }; }
  /* du haut du bloc au haut des capitales de son titre ; du haut du bloc au pied de son dernier mot (px de l'écran) */
  function titreY(e) { var x = e.querySelector(HAUT); if (!x || !x.offsetHeight) return null; return posee(x, e).haut + metrique(x).cap - e.getBoundingClientRect().top; }
  function pied(x) { var s = getComputedStyle(x); TC.font = '400 200px ' + s.fontFamily; return TC.measureText('E').fontBoundingBoxDescent * parseFloat(s.fontSize) / 200 * (x.offsetHeight ? x.getBoundingClientRect().height / x.offsetHeight : 1); }
  function finY(e) {
    var t = e.getBoundingClientRect().top, b = null; if (e.matches('.tf,.tg-at')) { var f = e.querySelector('iframe'); return f ? posee(f, e).bas - t - (e.matches('.tg-at') ? parseFloat(getComputedStyle(H).getPropertyValue('--re-atlas')) || 0 : 0) : null; }
    $(BAS, e).forEach(function (x) { if (!x.offsetHeight) return; var g = document.createRange(); g.selectNodeContents(x); var y = posee(x, e).bas - x.getBoundingClientRect().bottom + g.getBoundingClientRect().bottom - pied(x) - t; if (b == null || y > b) b = y; }); return b;
  }
  /* l'écart entre deux parties : il ne change que pour une partie encore sous l'écran, pour que rien ne bouge sous les yeux */
  function respire() {
    var R = re(); if (!R) { CQ.forEach(function (c) { c.els[0].style.removeProperty('--ra'); }); return; }
    CQ.forEach(function (c, i) { var e = c.els[0]; if (!c.f || !e.offsetHeight || e.matches('.up-pi')) return; var n = repos(e); if (n.haut < innerHeight) return;
      var p = i ? avant(i) && avant(i).els[0] : document.querySelector('.pv-ct>.nv>.op0'); if (p && !i) p = p.parentNode; if (!p) return;
      var t = titreY(e), b = finY(p); if (t == null || b == null) return;
      var nu = e.matches('.tf,.tg-at') || p.matches('.tf'), v = (n.haut + t) - (repos(p).haut + b), d = (nu ? R : 2 * R) - v, a = parseFloat(e.style.getPropertyValue('--ra')) || 0; if (Math.abs(d) < 1) return;
      e.style.setProperty('--ra', (a + d / n.z).toFixed(1) + 'px'); });
    /* le tableau du Voyage après la dernière rubrique, puis le mot Cabinet sous le tableau */
    if (H.classList.contains('vl')) return;   /* dessous.css : ils ont leurs propres places */
    var vt = document.querySelector('.pv-ct>.nv>.vtb'), vi = document.querySelector('.pv-ct>.nv>.vit'), bz = CQ.length && CQ[CQ.length - 1].els[0];
    if (vt && vt.offsetHeight && bz && vt.getBoundingClientRect().top > innerHeight) { var fb = finY(bz); if (fb != null) cran(vt.parentNode, R - (vt.getBoundingClientRect().top - repos(bz).haut - fb)); }
    if (vi && vt && vi.offsetHeight && vi.getBoundingClientRect().top > innerHeight) { var tv = vi.querySelector('.mj'), lt = tv && (tv.querySelector('i,span') || tv); if (lt && lt.offsetHeight) cran(vi, R - (posee(lt, vi).haut + metrique(lt).cap - vt.getBoundingClientRect().bottom)); }
  }
  function cran(e, d) { if (Math.abs(d) < 1) return; e.style.setProperty('--ra', ((parseFloat(e.style.getPropertyValue('--ra')) || 0) + d / (e.getBoundingClientRect().width / e.offsetWidth || 1)).toFixed(1) + 'px'); }
  function depasse(c, av) { var e = c.els[0], Re = re(), ti = Re && !e.matches('.up-pi,.tg-at,.tf') && !(av && av.els[0].matches('.tf')) ? titreY(e) : null;
    if (ti != null) { var dr = Re - ti; if (c.sec) e.style.setProperty('--gr-h', (-dr / repos(e).z).toFixed(1) + 'px'); return Math.round(c.sec ? dr : dr / repos(e).z); }
    e.style.removeProperty('--gr-h'); if (c.sec && window.TAOA_EV === '4') return e.matches('.up-pi,.tg-at') && e._ev != null ? -e._ev : 36; if (c.sec && e._ev != null) return -e._ev;   /* les encarts sous verre (encart-verre.js) : la feuille est une lame, son bord passe au bas des lettres du titre */
    /* la rubrique qui suit une lame commence 26 px sous elle, pour que le verre et son ombre restent entiers */
    if (!petitE() && !c.sec && av && av.sec && av.els[0]._ev != null) { var n = repos(e), b = -1e9; av.els.forEach(function (x) { var q = repos(x); if (q.h > 0) b = Math.max(b, q.bas); }); return Math.max(8, Math.min(70, Math.round((n.haut - b - (window.TAOA_EV === '4' ? 0 : sousLame(av.els[0])) - 26) / n.z))); }
    /* 2 janvier 2027, Laura-Rachel : « problème d'apparition ». Depuis que les écarts sont égaux (respire), la feuille de la rubrique qui suit la frise se posait sur les années de sa barre, coupées avant même qu'on descende. Au repos, elle commence au pied du cadre ; elle ne monte sur la barre qu'en défilant */
    if (!c.sec && av && av.els[0].matches('.tf')) { var pf = finY(av.els[0]), ne = repos(e); if (pf != null) return Math.max(0, Math.min(petitE() ? 2 : 70, Math.floor((ne.haut - repos(av.els[0]).haut - pf) / ne.z))); }
    if (!petitE()) return c.sec ? 36 : 70; return c.sec ? (e.classList.contains('tf') ? 0 : 36) : c.sel ? 29 : e.querySelector('.mj.n2') ? 6 : 2; }
  function poseCalques() {
    respire();
    CQ.forEach(function (c, i) { if (!c.f) return; var e = c.els[0], av = avant(i), D = c.d = depasse(c, av), pt = petitE();
      if (!c.sec) { var ici = -D + 'px'; c.f.style.top = ici; if (c.om) c.om.style.top = ici; }
      var r = e.getBoundingClientRect(), z = r.width / (e.offsetWidth || r.width) || 1, b = { bottom: r.bottom }, o = lie() ? GL.dec(e) * z : 0;   /* o : le décalage en cours, retiré des places retenues : la hauteur des feuilles ne varie plus pendant qu'on défile */
      c.els.forEach(function (x) { var q = x.getBoundingClientRect(); if (q.height > 0 && q.bottom > b.bottom) b = q; });
      /* la mesure se fait sans les décalages en cours */
      c.z = z; c.h = b.bottom - r.top; c.t0 = r.top - o; c.b0 = b.bottom - o; c.T = c.t0 + scrollY; c.B = c.b0 + scrollY;
      if (!c.sec) { c.f.style.height = (c.h / z + D) + 'px'; return; }
      /* les ajouts : une feuille plus petite, dans les marges de la page */
      var col = document.querySelector('.pv-ct').getBoundingClientRect(), m = CQM[CQ_V] || 48, L = col.left - m, W = col.width + 2 * m;
      if (CQ_V === '3') { if (c.f.dataset.s === '1') { W = innerWidth - L; } else { W = col.right + m; L = 0; } }
      /* sur téléphone, la feuille des ajouts se voit aussi : elle s'arrête un peu avant les bords de l'écran */
      if (innerWidth <= 760 && !e.classList.contains('tf')) { L = 8; W = innerWidth - 16; }
      if (e._em != null) { L = e._em; W = H.clientWidth - L - (e._emr != null ? e._emr : L); }
      c.f.style.left = ((L - r.left) / z) + 'px'; c.f.style.width = (W / z) + 'px'; c.f.style.marginLeft = '0';
      c.f.style.top = (-D / z) + 'px'; c.f.style.height = ((c.h + (e._ev != null ? sousLame(e) : 36) + D) / z) + 'px'; });
    /* 22 décembre (Laura-Rachel) : « derrière atlas il ne faut pas ce changement de couleur ». Le grand calque d'une rubrique se prolonge
       derrière les encarts qui la suivent (atlas, frise, lexique…), jusqu'au grand calque suivant : plus de marche de couleur derrière un encart. */
    CQ.forEach(function (c, i) { if (!c.f || c.sec || c.t0 == null) return; var bas = null;
      for (var j = i + 1; j < CQ.length && CQ[j].sec; j++) if (CQ[j].f && CQ[j].b0 != null) bas = CQ[j].b0;
      /* devant un autre grand calque, il se prolonge dessous et s'y fond : rien ne change de couleur sous la feuille encore transparente */
      var sv = CQ[i + 1], gr = !!sv && !!sv.f && !sv.sec && sv.b0 != null; c.f.classList.toggle('gp-avant', gr);
      if (gr) { c.f.style.height = ((c.h + Math.max(200, sv.h - 330)) / c.z + c.d) + 'px'; return; }
      /* 23 décembre (Laura-Rachel) : « il y a une tranche plus claire bizarre ici » : après ses encarts, le grand calque s'arrêtait en fondu juste au-dessus du calque suivant, la page nue entre les deux faisait une marche. Il se prolonge maintenant sous le calque suivant et s'y fond. */
      var gs = CQ[j]; if (bas != null && gs && gs.f && !gs.sec && gs.t0 != null && gs.t0 > c.t0) { c.f.style.height = ((gs.t0 - c.t0 + 330) / c.z + c.d) + 'px'; return; }
      if (bas != null && bas > c.b0) c.f.style.height = ((bas - c.t0 + 80) / c.z + c.d) + 'px'; });
    if (lie()) reperes(); derY = null;
  }
  /* 30 décembre 2026 : à quels défilements chaque feuille arrive, et à quels défilements celle de dessous ralentit. Mêmes distances et même courbe que pasCalques, sans retard d'image */
  function reperes() {
    var H = GL.H(), y = derR = scrollY;
    /* seules les parties voisines de l'écran ont un mouvement en cours : loin de lui, il est retiré, et la mémoire du téléphone reste libre */
    var pres = function (c) { return c.T - y < 3.5 * H && c.B - y > -2.5 * H; };
    CQ.forEach(function (c, i) { if (!c.f || c.T == null) return; if (!c.els[0].offsetHeight) { c.y0 = null; return; }   /* une feuille cachée (le mot du jour) n'a pas de place : elle poussait le Lexique de 108 px vers le bas, vide au-dessus de son titre, noms des pierres sous Marchés (1er janvier, 18 h 10) */ c.y0 = c.T - (c.d || 0); c.S = 0;
      if (!pres(c)) c.els.forEach(function (e) { GL.non(e, 'entre'); GL.non(e, 'sous'); });
      /* 1er janvier 2027, sur le fond grège (« il n'y a plus le calque ») : la feuille d'une partie en plus passe de nouveau par-dessus la fin de sa rubrique, qui ralentit dessous */
      if (c.sec) { var p0 = window.TAOA_EV === '4' && avant(i); if (!p0) return; c.S = H * .55; var k0 = Math.min(petitE() ? 60 : 90, (p0.h || H) * .2);
        if (!c.els[0].matches('.tf') && pres(p0)) p0.els.forEach(function (e) { GL.va(e, 'sous', 'translate', 0, Math.round(k0), c.y0 - c.S, c.y0, ease); }); return; }
      /* à l'ordinateur la feuille n'arrive plus de 34 px plus bas : tant qu'elle montait, le blanc du bas de la partie d'avant paraissait plus grand que celui du haut */
      if (re()) c.els.forEach(function (e) { GL.non(e, 'entre'); }); else if (pres(c)) c.els.forEach(function (e) { GL.va(e, 'entre', 'transform', 34, 0, c.y0 - H, c.y0, ease); });
      var sous = avant(i); if (!sous) return;
      var S = c.S = Math.max(H * 0.3, Math.min(H * 0.62, (sous.sec ? H * 0.5 : (sous.h || H) - H * 0.06))), K = Math.min(S * 0.55, (c.h || H) * 0.8, sous.sec ? (sous.h || H) * 0.25 : H);
      if (pres(sous)) sous.els.forEach(function (e) { GL.va(e, 'sous', 'translate', 0, Math.round(K), c.y0 - S, c.y0, ease); });
    });
  }
  /* il ne reste au script que la clarté des feuilles, par centièmes, et seulement quand la page a bougé */
  var derY = null, derR = 0;
  function pasClarte() {
    if (scrollY === derY) return; derY = scrollY; var H = GL.H(); if (Math.abs(derY - derR) > H * .5) reperes();
    CQ.forEach(function (c) { if (!c.f || c.y0 == null) return; var top = c.y0 - derY, a = (c.S ? ease((c.S - top) / c.S) : ease((H - top) / H)).toFixed(2); if (a === c.a) return; c.a = a; c.f.style.setProperty('--gp-a', a); if (c.om) c.om.style.setProperty('--gp-a', a); var g = c.sec && c.els[0].querySelector(':scope>.gr-f'); if (g) g.style.setProperty('--gp-a', a); });
  }
  function pasCalques() {
    if (lie()) return pasClarte();
    var H = innerHeight;
    CQ.forEach(function (c, i) { if (!c.f) return;
      var top = c.els[0].getBoundingClientRect().top - (c.d == null ? depasse(c, avant(i)) : c.d);
      var t = cl((H - top) / H), a = ease(t), sous = CQ[i - 1];
      { /* le mot du jour, caché sur la une, ne compte pas : la partie de dessous est la dernière qui se voit */
        if (!c.els[0].offsetHeight) return;
        for (var v = i - 1; v >= 0 && !CQ[v].els[0].offsetHeight; v--); sous = CQ[v];
      }
      c.f.style.setProperty('--gp-a', a.toFixed(4)); if (c.om) c.om.style.setProperty('--gp-a', a.toFixed(4));
      var sx = c.sec && CQ_V === '4' ? (c.f.dataset.s === '1' ? 1 : -1) : 0;
      if (c.sec && window.TAOA_EV === '4') { if (!sous) return; if (c.els[0].matches('.tf')) return; /* la frise est l'encart : pas de feuille, donc rien ne ralentit dessous */ var s4 = H * .55, d4 = ease(cl((s4 - top) / s4)), g4 = c.els[0].querySelector(':scope>.gr-f'); if (g4) g4.style.setProperty('--gp-a', d4.toFixed(4)); if (c.om) c.om.style.setProperty('--gp-a', d4.toFixed(4));
        sous.els.forEach(function (e) { e.style.translate = d4 > 0 ? '0 ' + (d4 * Math.min(petitE() ? 60 : 90, (sous.h || H) * .2)).toFixed(1) + 'px' : ''; }); return; }   /* sur le fond grège : comme dans reperes() */
      if (EV() && c.sec) return;   /* encart-verre.js : l'encart est sur le papier de sa rubrique, rien ne glisse par-dessus rien ; seule sa lame monte */
      /* 5, 6 · la feuille se dépose : elle arrive un peu plus près de l'œil, puis descend sur la page */
      if (c.sec && CQ_P) { c.els.forEach(function (e) { e.style.transformOrigin = '50% 0'; e.style.transform = a < 1 ? 'translateY(' + ((1 - a) * 30).toFixed(2) + 'px) scale(' + (1 + (1 - a) * 0.04).toFixed(4) + ')' : ''; }); }
      else c.els.forEach(function (e) { e.style.transform = a < 1 ? (sx ? 'translateX(' + ((1 - a) * 90 * sx).toFixed(2) + 'px)' : 'translateY(' + ((1 - a) * (re() ? 0 : c.sec ? 20 : 34)).toFixed(2) + 'px)') : ''; });
      /* téléphone, 23 décembre (« on ne sent pas trop l'effet calque, il faut le ressentir davantage ») : les encarts aussi glissent par-dessus
         la fin de la partie d'avant, qui ralentit dessous sans jamais s'arrêter ni s'effacer */
      if (sous && c.sec && petitE()) {
        var s2 = H * 0.55, d2 = ease(cl((s2 - top) / s2)), k2 = Math.min(120, (sous.h || H) * 0.2);
        c.f.style.setProperty('--gp-a', d2.toFixed(4));
        sous.els.forEach(function (e) { e.style.translate = d2 > 0 ? '0 ' + (d2 * k2).toFixed(1) + 'px' : ''; });
      }
      if (sous && !c.sec) {
        /* 22 décembre (Laura-Rachel) : « les parties doivent exister sur l'écran avant d'être dévorées par le calque suivant ». La partie de dessous défile
           d'abord avec la page, entière ; elle ne ralentit qu'une fois son titre arrivé en haut de l'écran, et la feuille suivante ne monte sur elle qu'à ce moment. */
        var S = Math.max(H * 0.3, Math.min(H * 0.62, (sous.sec ? H * 0.5 : (sous.h || H) - H * 0.06))), d = ease(cl((S - top) / S)),
          K = Math.min(S * 0.55, (c.h || H) * 0.8, sous.sec ? (sous.h || H) * 0.25 : H);
        c.f.style.setProperty('--gp-a', d.toFixed(4)); if (c.om) c.om.style.setProperty('--gp-a', d.toFixed(4)); /* la feuille reste translucide tant qu'elle monte : on voit la partie d'avant au travers */
        /* celle de dessous ralentit et garde ses couleurs : seule la nouvelle feuille l'éclaircit, là où elle la recouvre */
        sous.els.forEach(function (e) {
          e.style.translate = d > 0 ? '0 ' + (d * K).toFixed(1) + 'px' : '';
          e.style.opacity = ''; /* 22 décembre : « la partie derrière ne doit pas s'estomper, elle devient plus claire seulement lorsque le calque passe par dessus » */
        });
      }
    });
  }

  /* ───────── le titre de l'Atlas (?ta=1 à 3), à combiner avec ?pt= ───────── */
  var TA = (location.search.match(/[?&]ta=([1-3])/) || [])[1] || '';
  var ATT = { fr: ['Atlas', 'Les lieux où la parure a fait l’histoire'], en: ['Atlas', 'The places where adornment made history'], it: ['Atlante', 'I luoghi in cui l’ornamento ha fatto la storia'], zh: ['地图集', '饰物书写历史的地方'] };
  function titreAtlas() {
    if (!TA) return; H.classList.add('gp-ta' + TA);
    var box = document.querySelector('.pv-ct > .tg-at'), fr = box && box.querySelector('iframe'); if (!box || !fr) return;
    var lg = (window.TAOA && TAOA.lang ? TAOA.lang() : 'en'), t = ATT[lg] || ATT.en;
    var hd = box.querySelector(':scope > .gp-at');
    if (!hd) { hd = document.createElement('div'); hd.className = 'gp-at'; box.insertBefore(hd, fr); }
    var key = lg + TA; if (hd.dataset.k !== key) { hd.dataset.k = key;
      if (TA === '1') hd.innerHTML = '<h2 aria-label="' + t[0] + '">' + t[0].toUpperCase().split('').map(function (c) { return '<i>' + c + '</i>'; }).join('') + '</h2>';
      if (TA === '2') hd.innerHTML = '<h2>' + t[0] + '</h2><p>' + t[1] + '</p>';
      if (TA === '3') hd.innerHTML = '<p class="gp-at-l">' + t[1] + '</p><h2>' + t[0] + '</h2><p class="gp-at-n">148 · ' + (lg === 'fr' ? 'de la Préhistoire à nos jours' : 'from prehistory to the present day') + '</p>'; }
    var m = document.querySelector('.n-rk .mj.n1') || document.querySelector('.n-rk .mj'); if (m) hd.style.setProperty('--gp-fs', getComputedStyle(m).fontSize);
    try { var d = fr.contentDocument; if (d && d.head && !d.getElementById('gp-ta')) { var st = d.createElement('style'); st.id = 'gp-ta';
      st.textContent = '#host .tg > .pv-cap .pv-sl' + (TA !== '1' ? ',#host .tg > .pv-cap .mp-ats,#host .tg > .pv-cap .mp-atn' : '') + '{visibility:hidden!important}'; d.head.appendChild(st); } } catch (e) {}
  }
  if (TA) setInterval(titreAtlas, 700);

  /* ───────── boucle ───────── */
  var pret = false;
  function pas() {
    if (pret) { if (M === '1') pasFenetres(); else if (M === '2') pasMetiers(); else if (M === '3') pasDessin(); else if (M === '4') pasHorizon(); else if (M === '5' || M === '7') pasRubriques(); else if (M === 'a') pasLinteau(); else if (M === 'b') pasCroisement(); else if (M === 'k') pasTrait(); else if (M === 'l') pasCalques(); }
    if (!window.GP_STOP) requestAnimationFrame(pas);
  }
  function depart() {
    if (!document.querySelector('.pv-ct > .pv-rs .n-rk .mj')) { setTimeout(depart, 200); return; }
    mesure();
    if (M === '1') fenetres();
    if (M === '2') { metiers(); titres = $('.pv-ct > .pv-rs .n-rk'); }
    if (M === '3') dessin();
    if (M === '4') horizon();
    if (M === 'a') linteau();
    if (M === '6' || M === '8' || M === '9' || M === 'd' || M === 'f' || M === 'g') { couche(); poseBandes(); setInterval(poseBandes, 1600); }
    if ('hijk'.indexOf(M) >= 0) { couche(); poseBandes(); setInterval(poseBandes, 1600); }
    if (M === 'l') { calques(); setInterval(function () { var ct = document.querySelector('.pv-ct'); if (ct && ct.children.length !== CQ_N) calques(); else poseCalques(); }, 1000); }
    if (M === 'e') { couche(); journee(); setInterval(journee, 1600); }
    if (M === 'f') { nuit(); setInterval(nuit, 1600); }
    pret = true; window.GP_PAS = pas; if (M === 'l') window.GP_POSE = poseCalques; pas();
    setInterval(mesure, 1500); addEventListener('resize', mesure);
    /* une partie change de hauteur (caractères, atlas) : les repères suivent dans la même image */
    if (M === 'l' && lie() && window.ResizeObserver) { var ro = new ResizeObserver(function () { poseCalques(); }), vus = []; var suivre = function () { CQ.forEach(function (c) { c.els.forEach(function (e) { if (vus.indexOf(e) < 0) { vus.push(e); ro.observe(e); } }); }); }; suivre(); setInterval(suivre, 1000); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', depart); else depart();
})();
