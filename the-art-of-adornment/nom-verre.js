/* The Art of Adornment · la une, Lexique : LE NOM DE LA PIERRE EST DÉCOUPÉ DANS LA VITRE (31 décembre 2026).
   9 h 40, Laura-Rachel : « donner l'impression que le texte a été coupé à travers le verre, de façon élégante (le texte = nom de la pierre) » ; 9 h 49 : « plus réaliste et élégant ».
   La découpe est calculée comme une vraie : la lame a une épaisseur, l'œil est au milieu de l'encart, un peu au-dessus. Le contour du bas de la lame est donc celui du haut, resserré vers ce point :
   à gauche du nom on voit les tranches de gauche, à droite celles de droite, et le pied des lettres prend la lumière. Au fond, le papier nu, avec l'ombre du bord et la couleur de la pierre.
   Le calcul se fait à part (Worker), une fois par nom : la pierre qui tourne n'attend pas. Sans Worker, le filtre #ev-coupe (encart-verre.js) reste. Au téléphone, le nom est à l'encre, rien ne change. */
(function () {
  'use strict';
  var B = window.TAOA, H = document.documentElement; if (!B || !B.host || !window.Worker || !window.MutationObserver || !H.classList.contains('ev-v')) return;
  /* 9 h 57, « propose plus beau » : ?nv=2 taillé à facettes, ?nv=3 traversé par la lumière de la pierre, ?nv=4 coupé par le bord d'une vitre ; 1, la découpe droite */
  /* 10 h 08, « fais plus élégant » : ?nv=5 plein au-dessus du verre, au trait dessous ; ?nv=6 tout au trait. Ni flou ni relief ; le nom est remonté, il ne touche plus le texte de droite */
  /* 10 h 16, « j'aime le trait, propose mieux » : ?nv=7 le trait continue à travers la pierre, ?nv=8 le double filet, ?nv=9 la taille-douce ; le trait se dessine en partant de la pierre */
  /* 10 h 31, « non, propose mieux : la couleur initiale avec un effet impression gravé dans le verre » : ?nv=10 gravé mat, ?nv=11 taillé en creux, ?nv=12 gravé, cerné d'un trait incisé */
  var MODE = +((location.search.match(/[?&]nv=(\d+)/) || [])[1] || 10);
  var host = B.host, large = matchMedia('(min-width:761px)');
  function calcul() {
    onmessage = function (m) {
      var o = m.data, W = o.w, Ht = o.h, S = o.src, u = o.u, N = W * Ht, A = new Float32Array(N), i, x, y;
      for (i = 0; i < N; i++) A[i] = S[i * 4 + 3] / 255;
      function flou(src, r) { /* trois passes de moyenne : presque une gaussienne */
        var a = src, b = new Float32Array(N), t, n = 2 * r + 1, p, s, q, k; for (p = 0; p < 2; p++) {
          t = new Float32Array(N); for (y = 0; y < Ht; y++) { s = 0; q = y * W; for (x = -r; x < W; x++) { if (x + r < W) s += a[q + x + r]; if (x - r - 1 >= 0) s -= a[q + x - r - 1]; if (x >= 0) t[q + x] = s / n; } }
          b = new Float32Array(N); for (x = 0; x < W; x++) { s = 0; for (y = -r; y < Ht; y++) { if (y + r < Ht) s += t[(y + r) * W + x]; k = y - r - 1; if (k >= 0) s -= t[k * W + x]; if (y >= 0) b[y * W + x] = s / n; } } a = b; }
        return a;
      }
      function lit(T, fx, fy) { if (fx < 0 || fy < 0 || fx >= W - 1 || fy >= Ht - 1) return 0; var a = fx | 0, b = fy | 0, p = fx - a, q = fy - b, k = b * W + a; return (T[k] * (1 - p) + T[k + 1] * p) * (1 - q) + (T[k + W] * (1 - p) + T[k + W + 1] * p) * q; }
      var G = flou(A, Math.max(1, Math.round(1.1 * u))), O = flou(A, Math.max(1, Math.round(2.4 * u))), O2 = flou(A, Math.max(2, Math.round(6 * u)));
      var out = new Uint8ClampedArray(N * 4);
      if (o.m === 2) { facettes(); return fin(); }
      if (o.m > 9) { grave(); return fin(); }
      if (o.m > 4) { trait(); return fin(); }
      if (o.m === 4) { vitre(); return fin(); }
      var c = o.c, vx = o.vx, vy = o.vy, K = o.k, P = 8, LX = -.42, LY = -.91;
      for (y = 1; y < Ht - 1; y++) for (x = 1; x < W - 1; x++) {
        i = y * W + x; var g = G[i]; if (g < .004) continue;
        var a = A[i], nx = G[i + 1] - G[i - 1], ny = G[i + W] - G[i - W], l = Math.sqrt(nx * nx + ny * ny) + 1e-5; nx /= l; ny /= l;   /* vers l'intérieur de la lettre */
        var f = nx * LX + ny * LY, r = 0, v = 0, b = 0, z = 0;   /* f > 0 : la tranche regarde la lumière */
        if (a > 0) {
          /* jusqu'où descend le regard avant de toucher la tranche : 1, il atteint le papier */
          var t = 0, dernier = 1; for (var j = 1; j <= P; j++) { var s = 1 - K * j / P, q = lit(A, vx + (x - vx) / s, vy + (y - vy) / s) / (a || 1); q = q > 1 ? 1 : q; dernier *= q; t += dernier; } t /= P;
          var fond = dernier;
          /* le papier : la teinte de la pierre, l'ombre du bord, nette près de lui puis très douce */
          var o1 = 1 - lit(O, x + LX * 3.2 * u, y + LY * 3.2 * u), o2 = 1 - lit(O2, x + LX * 9 * u, y + LY * 9 * u), om = Math.min(1, .2 * o1 * o1 + .3 * o2);
          if (o.m === 3) { var dx = (x - W / 2) / u, dy = (y - Ht * .56) / u, lu = Math.exp(-(dx * dx + dy * dy * 1.6) / 130000) * .66 + .06; c = [o.p[0] * (1 - lu) + o.v[0] * lu, o.p[1] * (1 - lu) + o.v[1] * lu, o.p[2] * (1 - lu) + o.v[2] * lu]; om *= .75; }
          var pr = c[0] * (1 - om), pv = c[1] * (1 - om * .98), pb = c[2] * (1 - om * .93);
          /* la tranche polie : claire vers la lumière, plus dense à l'opposé, un reflet au milieu de l'épaisseur, une ligne sombre là où elle touche le papier */
          var L = .9 + .17 * f + .16 * Math.exp(-Math.pow((t - .42) / .16, 2)) * (.5 + .5 * f) - .16 * t * t, bl = Math.max(0, f) * .5 * (1 - t * .7);
          var tr = o.t[0] * L, tv = o.t[1] * L, tb = o.t[2] * L; tr += (255 - tr) * bl; tv += (255 - tv) * bl; tb += (255 - tb) * bl;
          r = pr * fond + tr * (1 - fond); v = pv * fond + tv * (1 - fond); b = pb * fond + tb * (1 - fond); z = a * (.86 * fond + .96 * (1 - fond));
        }
        /* l'arête du dessus, rodée : un fil de lumière là où elle se tourne vers le jour, presque rien ailleurs */
        if (a < 1) { var e = Math.min(1, g * 2.6) * (1 - a), h = f > 0 ? .7 * f : .1 * -f, bl2 = f > 0 ? 255 : 96, z2 = e * h, zz = z + z2 * (1 - z); if (zz > 0) { r = (r * z + bl2 * z2 * (1 - z)) / zz; v = (v * z + bl2 * z2 * (1 - z)) / zz; b = (b * z + (bl2 - 4) * z2 * (1 - z)) / zz; } z = zz; }
        i *= 4; out[i] = r; out[i + 1] = v; out[i + 2] = b; out[i + 3] = z * 255;
      }
      fin();
      function fin() { postMessage({ n: o.n, w: W, h: Ht, d: out }, [out.buffer]); }
      /* la distance au bord, exacte (Felzenszwalb) */
      function distance() {
        var I = 1e9, F = new Float32Array(N), M = Math.max(W, Ht), f = new Float64Array(M), v = new Int32Array(M), zz = new Float64Array(M + 1), k, q, s, n, x, y;
        for (k = 0; k < N; k++) F[k] = A[k] <= .02 ? 0 : A[k] < .98 ? A[k] * A[k] : I;
        function passe(n) { k = 0; v[0] = 0; zz[0] = -I; zz[1] = I; for (q = 1; q < n; q++) { do { s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); } while (s <= zz[k] && --k > -1); k++; v[k] = q; zz[k] = s; zz[k + 1] = I; } k = 0; }
        for (x = 0; x < W; x++) { for (y = 0; y < Ht; y++) f[y] = F[y * W + x]; passe(Ht); for (q = 0; q < Ht; q++) { while (zz[k + 1] < q) k++; F[q * W + x] = (q - v[k]) * (q - v[k]) + f[v[k]]; } }
        for (y = 0; y < Ht; y++) { for (x = 0; x < W; x++) f[x] = F[y * W + x]; passe(W); for (q = 0; q < W; q++) { while (zz[k + 1] < q) k++; F[y * W + q] = Math.sqrt((q - v[k]) * (q - v[k]) + f[v[k]]); } }
        return F;
      }
      function trait() {
        var D = distance(), Y = o.y, C = o.v, tout = o.m >= 6, Q = o.m === 9 ? flou(D, Math.max(1, Math.round(1.4 * u))) : null; for (var y = 0; y < Ht; y++) for (var x = 0; x < W; x++) {
          var i = y * W + x, a = A[i], d = (y - Y) / u, z = 0, r = C[0], v = C[1], b = C[2];
          if (a > 0) {
            var c = a * Math.max(0, Math.min(1, (1.15 - D[i] / u) * u + .5)), sous = tout ? 1 : Math.max(0, Math.min(1, d * u + .5));
            var plein = .3 + .16 * Math.max(0, Math.min(1, 1 + d / (o.cap / u * .64)));   /* la teinte se dépose vers le bord du verre */
            z = a * plein * (1 - sous) + (c * .62 + (a - c) * (tout ? .05 : .035)) * sous;
            if (o.m >= 7) {
              var pres = Math.exp(-Math.pow((x - W / 2) / u / 430, 2)), e = D[i] / u, enc = c;
              if (o.m === 8) enc = Math.max(c, .8 * a * Math.max(0, Math.min(1, (.5 - Math.abs(e - 4.1)) * u + .5)));
              if (o.m === 9) { var gx = Q[i + 1] - Q[i - 1] || 0, gy = Q[i + W] - Q[i - W] || 0, l = Math.sqrt(gx * gx + gy * gy) + 1e-4, f = (gx * -.7 + gy * -.7) / l * Math.min(1, l / 1.2), om9 = Math.max(.1, Math.min(.62, .33 - .34 * f)), ph = Math.abs(((y / u) % 3.2) - 1.6); enc = Math.max(c, .86 * a * Math.max(0, Math.min(1, (om9 * 1.6 - ph) * u + .5))); }
              z = enc * (.52 + .3 * pres);
            }
          }
          if (!tout) { var bd = Math.min(1, Math.min(x, W - 1 - x) / (200 * u)); bd = bd * bd * (3 - 2 * bd); var w = d >= 0 && d < 1 ? .9 * bd : 0, om = d < 0 && d > -7 ? .1 * Math.exp(d / 2) * bd : 0, k = w || om, q = w ? [255, 254, 250] : [74, 60, 40];
            if (k) { var zz = z * (1 - k) + k; r = (r * z * (1 - k) + q[0] * k) / zz; v = (v * z * (1 - k) + q[1] * k) / zz; b = (b * z * (1 - k) + q[2] * k) / zz; z = zz; } }
          i *= 4; out[i] = r; out[i + 1] = v; out[i + 2] = b; out[i + 3] = z * 255;
        }
      }
      /* gravé dans le verre : la couleur d'origine, posée au fond d'un creux peu profond. Le bord tourné vers le jour fait une ombre fine à l'intérieur ; le bord d'en face prend un fil de lumière, juste au dehors */
      function grave() {
        var D = distance(), S1 = flou(D, Math.max(1, Math.round(1.2 * u))), c = o.c, C = o.v, V = o.m === 11, T = o.m === 12, LX = -.5, LY = -.866, k = Math.max(1, Math.round(u));
        for (var y = 2; y < Ht - 2; y++) for (var x = 2; x < W - 2; x++) {
          var i = y * W + x, a = A[i], g = G[i]; if (g < .004) continue; var d = D[i] / u, r = 0, v = 0, b = 0, z = 0, nx, ny, l, f;
          if (a > 0) {
            var o1 = 1 - lit(G, x + LX * 1.5 * u, y + LY * 1.5 * u), o2 = 1 - lit(O2, x + LX * 5 * u, y + LY * 5 * u), om = .3 * o1 + .2 * o2 * o2, cl = 0;
            if (V) { var gx = (S1[i + k] || 0) - (S1[i - k] || 0), gy = (S1[i + W * k] || 0) - (S1[i - W * k] || 0); l = Math.sqrt(gx * gx + gy * gy) / k; f = (gx * LX + gy * LY) / (l * k + 1e-4) * Math.min(1, l / 1.5); om = .1 * o1 + (f < 0 ? -f * .27 : 0); cl = f > 0 ? f * .42 : 0; }
            if (T) { om = .12 * o1 + .12 * o2 * o2; var li = Math.max(0, Math.min(1, (.6 - Math.abs(d - 3.6)) * u + .5)), lb = Math.max(0, Math.min(1, (.6 - Math.abs(d - 4.7)) * u + .5)); om += .34 * li; cl = .6 * lb * (1 - li); }
            var gr = (((x * 73856093) ^ (y * 19349663)) >>> 0) % 997 / 997 - .5; cl += .05 * gr; om -= .03 * gr;   /* le grain du verre dépoli */
            r = c[0] * (1 - om) + C[0] * om; v = c[1] * (1 - om) + C[1] * om; b = c[2] * (1 - om) + C[2] * om; if (cl > 0) { r += (255 - r) * cl; v += (254 - v) * cl; b += (250 - b) * cl; } z = a;
          }
          if (a < 1) { nx = G[i + 1] - G[i - 1]; ny = G[i + W] - G[i - W]; l = Math.sqrt(nx * nx + ny * ny) + 1e-5; f = (nx * LX + ny * LY) / l; if (f > 0) { var h = Math.min(1, g * 3) * (1 - a) * f, zz = z + h * (1 - z); if (zz > 0) { r = (r * z + 255 * h * (1 - z)) / zz; v = (v * z + 254 * h * (1 - z)) / zz; b = (b * z + 251 * h * (1 - z)) / zz; } z = zz; } }
          i *= 4; out[i] = r; out[i + 1] = v; out[i + 2] = b; out[i + 3] = z * 255;
        }
      }
      /* taillé à facettes : deux biseaux par trait, qui se rejoignent en arête au milieu, comme une gravure sur cristal */
      function facettes() {
        var D = flou(distance(), Math.max(1, Math.round(1.1 * u))), p = o.p, C = o.v; for (var y = 1; y < Ht - 1; y++) for (var x = 1; x < W - 1; x++) {
          var i = y * W + x, a = A[i], g = G[i]; if (g < .004) continue;
          var k2 = Math.max(1, Math.round(u)), gx = ((D[i + k2] || 0) - (D[i - k2] || 0)) / k2, gy = ((D[i + W * k2] || 0) - (D[i - W * k2] || 0)) / k2, l = Math.sqrt(gx * gx + gy * gy), pl = Math.min(1, l / 1.6), nx = gx / (l + 1e-5), ny = gy / (l + 1e-5), d = D[i] / u;
          var f = (nx * -.5 + ny * -.866) * pl, r = 0, v = 0, b = 0, z = 0;
          if (a > 0) {
            /* face au jour : presque blanche ; à l'opposé : la couleur de la pierre, de plus en plus dense vers l'arête */
            var e = Math.min(1, d / 11), m = .3 - .2 * f + (f < 0 ? .34 * -f : 0) + .1 * e, w = f > 0 ? .5 * f * (1 - .3 * e) : 0;
            r = p[0] * (1 - m) + C[0] * m; v = p[1] * (1 - m) + C[1] * m; b = p[2] * (1 - m) + C[2] * m; r += (255 - r) * w; v += (254 - v) * w; b += (250 - b) * w;
            var ar = (1 - pl) * Math.min(1, d / 1.5) * .55; r += (255 - r) * ar; v += (255 - v) * ar; b += (255 - b) * ar; z = a;
          }
          i *= 4; out[i] = r; out[i + 1] = v; out[i + 2] = b; out[i + 3] = z * 255;
        }
      }
      /* le nom passe derrière le bord d'une vitre : net au-dessus, adouci et à peine décalé dessous */
      function vitre() {
        var B1 = flou(A, Math.max(1, Math.round(1.7 * u))), Y = Math.round(o.y), C = o.v; for (var y = 0; y < Ht; y++) for (var x = 0; x < W; x++) {
          var i = y * W + x, z = 0, r = C[0], v = C[1], b = C[2], d = (y - Y) / u;
          if (d < 0) z = A[i] * .9; else { z = lit(B1, W / 2 + (x - W / 2) / 1.012, Y + (y - Y) / 1.05 + 1.5 * u) * .4; }
          var bd = Math.min(1, Math.min(x, W - 1 - x) / (60 * u)), w = 0;
          if (d >= 0 && d < 1.3) w = .95 * bd; else if (d >= 0) w = .34 * Math.exp(-d / 26) * bd;
          if (w) { var zz = z * (1 - w) + w; r = (r * z * (1 - w) + 255 * w) / zz; v = (v * z * (1 - w) + 254 * w) / zz; b = (b * z * (1 - w) + 250 * w) / zz; z = zz; }
          else if (d < 0 && d > -9) { var o2 = .16 * Math.exp(d / 2.6) * bd, z3 = z + o2 * (1 - z); r = (r * z + 74 * o2 * (1 - z)) / (z3 || 1); v = (v * z + 60 * o2 * (1 - z)) / (z3 || 1); b = (b * z + 40 * o2 * (1 - z)) / (z3 || 1); z = z3; }
          i *= 4; out[i] = r; out[i + 1] = v; out[i + 2] = b; out[i + 3] = z * 255;
        }
      }
    };
  }
  var tr; try { tr = new Worker(URL.createObjectURL(new Blob(['(' + calcul + ')()'], { type: 'text/javascript' }))); } catch (e) { return; }
  var cle = '', num = 0, cv, att = 0, brouillon = document.createElement('canvas');
  tr.onmessage = function (m) {
    var o = m.data; if (o.n !== num || !cv || !cv._p) return; var p = cv._p; cv.width = o.w; cv.height = o.h; cv.getContext('2d').putImageData(new ImageData(o.d, o.w, o.h), 0, 0);
    ['left', 'top', 'width', 'height'].forEach(function (k, i) { cv.style[k] = p[i] + 'px'; }); cv.classList.add('la'); cv.parentNode.classList.add('nv-ok'); if (MODE === 7) travers();
  };
  /* le trait qui continue sur la pierre : à chaque image, le même contour, clair sur une pierre sombre et foncé sur une pierre claire, découpé par la silhouette de la pierre */
  var tv, clair = document.createElement('canvas'), tourne = 0, teint = [255, 250, 238];
  function travers() {
    var x = clair.getContext('2d'); clair.width = cv.width; clair.height = cv.height; x.drawImage(cv, 0, 0); x.drawImage(cv, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = 'rgb(' + teint.map(Math.round) + ')'; x.fillRect(0, 0, clair.width, clair.height);
    if (!tourne) { tourne = 1; image(); }
  }
  function image() {
    var sn = cv && cv.parentNode, p = sn && sn.querySelector('.lp-p'); if (!p || !document.contains(p) || !large.matches) { tourne = 0; if (tv) tv.remove(); return; }
    requestAnimationFrame(image); var g = p.querySelector('canvas'), a = p.getBoundingClientRect(); if (a.bottom < 0 || a.top > innerHeight || !a.width) return;
    if (!tv || tv.parentNode !== p) { tv = document.createElement('canvas'); tv.className = 'lp-tv'; tv.setAttribute('aria-hidden', 'true'); p.appendChild(tv); }
    if (tv.width !== g.width) { tv.width = g.width; tv.height = g.height; }
    var b = sn.getBoundingClientRect(), q = cv._p, z = b.width / sn.offsetWidth || 1, e = tv.width / a.width, x = tv.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, tv.width, tv.height);
    if (!cv.classList.contains('la')) return; x.drawImage(clair, (b.left + q[0] * z - a.left) * e, (b.top + q[1] * z - a.top) * e, q[2] * z * e, q[3] * z * e); x.globalCompositeOperation = 'destination-in'; x.drawImage(g, 0, 0);
  }
  tr.onerror = function () { num = -1; if (cv && cv.parentNode) cv.parentNode.classList.remove('nv-ok'); };
  function teinte(s) { var m = (s || '').match(/[\d.]+/g); return m && m.length > 2 ? m.slice(0, 3).map(Number) : [185, 169, 143]; }
  /* la couleur du cœur de la pierre : sombre, un peu éteinte, jamais criarde */
  function profonde(c) { var g = c[0] * .3 + c[1] * .59 + c[2] * .11, k = Math.min(.62, 78 / Math.max(40, g)); return c.map(function (v, i) { return (v * .74 + g * .26) * k + [6, 8, 14][i]; }); }
  function faire() {
    att = 0; if (num < 0) return; var gn = host.querySelector('.pv-ct>.up-pi .lp-gn'); if (!gn) return; var sn = gn.parentNode;
    if (!large.matches) { sn.classList.remove('nv-ok'); cle = ''; return; }
    var pi = gn.closest('.up-pi'), r = gn.getBoundingClientRect(); if (!r.width || !gn.textContent) return;
    var z = r.width / gn.offsetWidth || 1, D = 2, st = getComputedStyle(gn), fs = parseFloat(st.fontSize), col = pi.style.getPropertyValue('--lp-c'), k = [gn.textContent, Math.round(r.width), Math.round(r.height), D, col, document.fonts && document.fonts.status].join('|');
    if (cv && cv.parentNode === sn && k === cle) return; cle = k;
    if (!cv || cv.parentNode !== sn) { cv = document.createElement('canvas'); cv.className = 'lp-nv'; cv.setAttribute('aria-hidden', 'true'); sn.insertBefore(cv, gn.nextSibling); }
    cv.classList.remove('la');
    var plafond = MODE > 4 ? Math.min(1, 205 / fs) : 1, lift = MODE > 4 ? 30 : 0; fs *= plafond;
    var u = z * D, M = 14, hc = gn.offsetHeight, Mx = M, haut = fs * .12, w, h = Math.ceil((hc + haut + 2 * M) * u), x = brouillon.getContext('2d', { willReadFrequently: true });
    var s = sn.getBoundingClientRect(); if (MODE === 4 || MODE === 5) { var fe = pi.querySelector(':scope>.gp-fe'), fr = fe && fe.getBoundingClientRect(); if (fr) Mx = Math.max(M, (r.left - fr.left) / z); }
    w = Math.ceil((gn.offsetWidth + 2 * Mx) * u);
    brouillon.width = w; brouillon.height = h; x.font = '400 ' + fs * u + 'px ' + st.fontFamily; x.textBaseline = 'alphabetic'; var mt = x.measureText('E'), as = mt.fontBoundingBoxAscent, de = mt.fontBoundingBoxDescent, cap = mt.actualBoundingBoxAscent, pied = (M + haut) * u + (gn.offsetHeight * u - as - de) / 2 + as;
    x.fillText(gn.textContent.toLocaleUpperCase(B.lang ? B.lang() : 'fr'), (Mx + gn.offsetWidth * (1 - plafond) / 2) * u, pied);
    var c = teinte(col); if (c[0] * .3 + c[1] * .59 + c[2] * .11 > 165) teint = profonde(c); else teint = [255, 250, 238];
    var src = x.getImageData(0, 0, w, h).data;
    cv._p = [(r.left - s.left) / z - Mx, (r.top - s.top) / z - M - haut - lift, w / u, h / u];
    /* le papier au fond, à peine teinté de la pierre ; la tranche, le vert gris du verre mêlé à la même teinte */
    tr.postMessage({ m: MODE, p: [236, 227, 209], v: profonde(c), y: pied - cap * (MODE > 4 ? .42 : .36), cap: cap, n: ++num, w: w, h: h, src: src, u: u, k: .0078, vx: w / 2, vy: h * .5 - fs * u * 1.35, c: [224, 213, 192].map(function (v, i) { return v * .86 + c[i] * .14; }), t: [192, 199, 187].map(function (v, i) { return v * .82 + c[i] * .18; }) }, [src.buffer]);
  }
  function bientot() { if (!att) att = requestAnimationFrame(faire); }
  new MutationObserver(bientot).observe(host, { childList: true, subtree: true });
  addEventListener('resize', bientot); if (document.fonts && document.fonts.ready) document.fonts.ready.then(bientot); bientot();
})();
