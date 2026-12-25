/* The Art of Adornment · CHAQUE RUBRIQUE S'OUVRE SUR SON TABLEAU, propositions du 25 décembre 2026 au soir, rien ne change sans ?im=.
   (Laura-Rachel, après trois guides dans la marge : « Propose d'autres alternatives bien plus belles et immersives ».)
   Le tableau de chaque rubrique est celui que la couverture lui donne déjà (une.js) ; la rubrique y porte son nom, derrière la figure.
   ?im=1 on habite le tableau : il reste derrière toute la rubrique, les encarts volent au-dessus, le tableau suivant recouvre le précédent
   ?im=2 la fenêtre : la page de papier s'ouvre sur le tableau, le grand titre est à cheval sur son bord, ivoire dans la peinture, sable sur le papier
   ?im=3 entrer par les lettres : le nom de la rubrique est découpé dans le papier, il grandit au défilement jusqu'à ce qu'on soit dans le tableau
   Aucune section n'est retenue : la page défile toujours librement. */
(function () {
  'use strict';
  var B = window.TAOA, M = (location.search.match(/[?&]im=([123])/) || [])[1]; if (!B || !B.host || !M) return;
  var H = document.documentElement, host = B.host, NS = 'http://www.w3.org/2000/svg', petit = matchMedia('(max-width:900px)'); H.classList.add('im', 'im' + M);
  /* k : le tableau ; r : hauteur / largeur ; y : le haut de la figure dans l'image. Au téléphone km, m, q : le milieu du nom dans l'image */
  var T = {
    heritage: { k: 'rubens', r: 1526 / 2800, y: .183, q: .235, m: 927 / 1700, px: .78, c: 'Pierre Paul Rubens, Le Couronnement de Marie de Médicis à Saint-Denis, 1622-1625' },
    diamonds: { k: 'lavoisier', r: 1880 / 2800, y: .155, q: .31, m: 2258 / 1700, px: .5, c: 'Jacques Louis David, Antoine Laurent Lavoisier et son épouse, 1788' },
    markets: { k: 'vermeer', r: 1880 / 2800, y: .152, q: .285, m: 1922 / 1700, px: .72, c: 'Johannes Vermeer, La Femme à la balance, vers 1664' },
    maisons: { k: 'pearce', r: 1880 / 2800, y: .153, q: .285, m: 2213 / 1700, px: .45, c: 'Charles Sprague Pearce, Le Joaillier arabe, vers 1882' },
    clients: { k: 'cosimo', r: 1873 / 2800, y: .12, q: .275, km: 'medee', m: 2283 / 1700, px: .5, c: 'Piero di Cosimo, Portrait de femme, dit de Simonetta Vespucci, vers 1490', cm: 'Frederick Sandys, Médée, 1866-1868' }
  }, R = Object.keys(T), S = [], sig = '', fond;
  var EN = [['heritage', '.tf'], ['diamonds', '.up-pi'], ['markets', '.tg-at'], ['maisons', '.iv'], ['clients', '.phr']], PR = { fr: 'Pour prolonger', en: 'More on', it: 'Per approfondire', zh: '延伸阅读' };
  function q(s, r) { return (r || document).querySelector(s); }
  function el(c, h, t) { var e = document.createElement(t || 'div'); e.className = c; if (h) e.innerHTML = h; return e; }
  function cl(t) { return Math.max(0, Math.min(1, t)); }
  function ease(t) { t = cl(t); return t * t * (3 - 2 * t); }
  function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function nom(r) { var a = q('.hd-2 a[data-sec="' + r + '"]'); return a ? a.textContent : ''; }

  function monter() {
    var ct = q('.pv-ct', host); if (!ct) return;
    var P = R.map(function (r) { return q('.pv-ct > .pv-rs[data-rb="' + r + '"]', host); }); if (P.some(function (p) { return !p || !q('.mj', p) || !q('.es', p); })) return;
    var s = B.lang() + petit.matches; if (s !== sig || !q('.im-s', P[0])) {
      sig = s; S.forEach(function (x) { x.s.remove(); }); if (fond) fond.remove(); fond = null; S = [];
      if (M === '1') { fond = el('im-fond'); document.body.insertBefore(fond, document.body.firstChild); }
      R.forEach(function (r, i) {
        var o = T[r], p = P[i], rk = q('.n-rk', p), sc = el('im-s'), pi = el('im-p'), k = petit.matches ? (o.km || o.k) : o.k, src = 'une-' + k + (petit.matches ? '-m' : '') + '.webp', ma = petit.matches ? 'une-' + k + '-devant-m.webp?v=2' : 'une/scene-' + k + '.webp';
        var lettres = nom(r).toUpperCase().split('').map(function (c) { return c === ' ' ? '<i class="sp"></i>' : '<i>' + esc(c) + '</i>'; }).join('');
        pi.innerHTML = '<div class="im-z"><img class="im-i" alt="" decoding="async" src="' + src + '">' + '<div class="im-t" aria-hidden="true">' + lettres + '</div>' + (M === '2' ? '' : '<img class="im-i im-f" alt="" decoding="async" src="' + src + '" style="-webkit-mask-image:url(' + ma + ');mask-image:url(' + ma + ')">') + '</div><div class="im-v"></div>';
        var es = [].map.call(rk.querySelectorAll('.es'), function (e, j) { var a = q('h4', e), d = q('p', e); return '<a href="#" data-j="' + j + '"><b>' + esc(a.textContent) + '</b>' + (d ? '<span>' + esc(d.textContent) + '</span>' : '') + '</a>'; }).join('');
        var bas = el('im-b', (M === '2' ? '' : '<div class="im-e">' + es + '</div>') + '<div class="im-l">' + R.map(function (x) { return '<button type="button" data-r="' + x + '"' + (x === r ? ' class="on"' : '') + '>' + esc(nom(x)) + '</button>'; }).join('') + '</div><p class="im-c">' + esc(petit.matches && o.cm || o.c) + '</p>');
        sc.addEventListener('click', function (ev) { var a = ev.target.closest('a,button'); if (!a) return; ev.preventDefault(); if (a.dataset.r) { var c = S[R.indexOf(a.dataset.r)].s; scrollTo({ top: c.getBoundingClientRect().top + scrollY, behavior: 'smooth' }); } else { var x = rk.querySelectorAll('.es')[+a.dataset.j], l = q('h4 a', x) || q('a', x) || x; l.click(); } });
        var x = { r: r, o: o, p: p, rk: rk, s: sc, pi: pi, z: q('.im-z', pi), t: q('.im-t', pi), im: pi.querySelectorAll('.im-i'), w: null };
        if (M === '1') { x.w = el('im-w'); x.w.appendChild(pi); fond.appendChild(x.w); sc.appendChild(bas); }
        else if (M === '3') { pi.appendChild(bas); sc.appendChild(pi); var v = document.createElementNS(NS, 'svg'); v.setAttribute('width', 0); v.setAttribute('height', 0); v.style.position = 'absolute'; v.innerHTML = '<clipPath id="im-c-' + r + '" clipPathUnits="userSpaceOnUse"></clipPath>'; sc.appendChild(v); x.g = v.querySelector('clipPath'); }
        else { sc.appendChild(pi); sc.appendChild(bas); }
        var ici = rk; while (ici.parentElement !== p) ici = ici.parentElement; p.insertBefore(sc, ici); S.push(x);
      });
      EN.forEach(function (e) { var k = q('.pv-ct ' + e[1], host), b = k; if (!k) return; while (b.parentElement && b.parentElement !== ct) b = b.parentElement; b.classList.add('im-en'); b.dataset.imr = e[0];
        var t = q(':scope > .im-pr', b) || b.appendChild(el('im-pr')); t.innerHTML = PR[B.lang()] + ' <b>' + esc(nom(e[0])) + '</b>'; });
    }
    regler();
  }
  /* les mesures : la une est agrandie par « zoom » ; les scènes se remettent à l'échelle de l'écran */
  function regler() {
    var W = H.clientWidth, h = innerHeight, tel = petit.matches;
    S.forEach(function (x, i) {
      var z = x.p.getBoundingClientRect().width / x.p.offsetWidth || 1, mj = q('.mj', x.rk), o = x.o, haut = M === '2' ? Math.round(h * (tel ? .5 : .66)) : tel ? Math.round(h * .96) : h, r = tel ? o.m : o.r;
      x.s.style.zoom = 1 / z; x.s.style.width = W + 'px'; x.s.style.height = haut + 'px';
      var d = x.s.getBoundingClientRect().left; x.s.style.marginLeft = (parseFloat(x.s.style.marginLeft) || 0) - d + 'px';
      if (!x.taille || x.W !== W) { var f, l0 = q('i', mj), l1 = q('i', x.t); x.t.style.fontSize = '100px'; f = 100 * l0.getBoundingClientRect().width / l1.getBoundingClientRect().width; if (M !== '2') { /* le nom tient dans la largeur de la colonne */
          x.t.style.fontSize = '100px'; x.t.style.width = 'max-content'; f = Math.min(tel ? 104 : h * .3, (tel ? W - 32 : Math.min(W - 2 * W * .1, 1500)) * .985 / x.t.getBoundingClientRect().width * 100); }
        x.taille = f; x.W = W; }
      var larg = tel ? W - 32 : Math.min(W * .8, 1500), iw = Math.max(W, h / r), ih = iw * r, ix = Math.max(W - iw, Math.min(0, W * .5 - o.px * iw)); if (!tel && iw <= W + 1) ix = 0;
      if (M === '2') { ih = Math.max(ih, h); }
      [].forEach.call(x.im, function (im) { im.style.cssText = im.style.cssText.replace(/(^|;)\s*(left|top|width|height):[^;]*/g, '') + ';left:' + ix + 'px;top:0;width:' + iw + 'px;height:' + iw * r + 'px'; });
      x.t.style.fontSize = x.taille + 'px';
      if (M === '2') {
        var b = mj.getBoundingClientRect(), a = x.rk.getBoundingClientRect(), cap = x.taille * .72;
        x.t.style.width = b.width + 'px'; x.t.style.left = b.left + 'px'; x.rk.style.marginTop = ''; var y = mj.getBoundingClientRect().top - x.rk.getBoundingClientRect().top, over = y + (mj.offsetHeight * z - cap) / 2 + cap * .56;
        x.rk.style.marginTop = -over / z + 'px'; x.ty = haut - (over - y); x.t.style.height = mj.offsetHeight * z + 'px'; x.t.style.lineHeight = mj.offsetHeight * z + 'px'; x.t.style.top = 0;
      } else {
        x.t.style.width = larg + 'px'; x.t.style.left = (W - larg) / 2 + 'px'; var c = x.taille * .72;
        x.ty = tel ? Math.max(66, o.q * iw * r - c / 2) : Math.max(72, o.y * iw * r - c * .5); x.t.style.top = x.ty - x.taille * .14 + 'px';
      }
      if (M === '1') { var y0 = x.s.getBoundingClientRect().top + scrollY, n = S[i + 1], y1 = n ? n.s.getBoundingClientRect().top + scrollY : q('.vtb', host).getBoundingClientRect().top + scrollY + 40;
        x.pi.style.height = h + 'px'; x.w.style.top = Math.round(y0) + 'px'; x.w.style.height = Math.round(y1 - y0) + 'px'; x.w.style.zIndex = i + 1; }
      if (M === '3') lettresDecoupees(x, W, haut);
    });
  }
  /* im=3 : les lettres du nom, au même endroit que le titre, servent de découpe ; on grandit autour d'un point pris au cœur d'un jambage */
  function lettresDecoupees(x, W, h) {
    var o = x.pi.getBoundingClientRect(), cle = W + '|' + h + '|' + Math.round(x.taille); if (x.cle === cle) return; x.z.style.transform = ''; x.t.style.transform = ''; o = x.z.getBoundingClientRect(); var fs = x.taille, ff = getComputedStyle(x.t).fontFamily, L = [];
    if (document.fonts && !document.fonts.check(fs + 'px "Libre Caslon Display"')) return; x.cle = cle; x.g.textContent = '';
    var cv = document.createElement('canvas'), cx = cv.getContext('2d'); cv.width = W; cv.height = h; cx.font = '400 ' + fs + 'px ' + ff;
    [].forEach.call(x.t.querySelectorAll('i:not(.sp)'), function (i) { var b = i.getBoundingClientRect(), X = b.left - o.left, Y = x.ty + fs * .72; var t = document.createElementNS(NS, 'text'); t.setAttribute('x', X); t.setAttribute('y', Y); t.setAttribute('style', 'font:400 ' + fs + 'px ' + ff); t.textContent = i.textContent; x.g.appendChild(t); cx.fillText(i.textContent, X, Y); });
    var y = Math.round(x.ty + fs * .36), L5 = [.12, .24, .36, .48, .6].map(function (f) { return cx.getImageData(0, Math.round(x.ty + fs * f), W, 1).data; }), best = [W / 2, 0], deb = -1; for (var k = 0; k <= W; k++) { var on = k < W && L5.every(function (D) { return D[k * 4 + 3] > 200; }); if (on && deb < 0) deb = k; if (!on && deb >= 0) { var l = k - deb, m = (k + deb) / 2, n = l - Math.abs(m - W / 2) / W * l * .8; if (n > best[1]) best = [m, n]; deb = -1; } }
    x.fx = best[0]; x.fy = y;
  }
  function pas() {
    if (!window.IM_STOP) requestAnimationFrame(pas); if (!S.length) return; var h = innerHeight;
    S.forEach(function (x, i) {
      var b = x.s.getBoundingClientRect(), n = S[i + 1]; if (b.top > h * 1.3 || (M === '1' ? n && n.s.getBoundingClientRect().top < -h * .2 : b.bottom < -h * .3)) return;
      var v = (h - b.top) / (h + b.height);
      if (M === '1') { x.t.style.transform = 'translate3d(0,' + b.top.toFixed(1) + 'px,0)'; x.z.style.transform = 'scale(' + (1 + .07 * ease(1 - b.top / h)).toFixed(4) + ')'; }
      if (M === '2') { var d = (b.top - (h - b.height) / 2) * -.34, mx = x.im[0].offsetHeight - b.height; d = Math.max(-mx, Math.min(0, d - mx * .28)); [].forEach.call(x.im, function (im) { im.style.transform = 'translate3d(0,' + d.toFixed(1) + 'px,0)'; }); x.t.style.transform = 'translateY(' + x.ty.toFixed(1) + 'px)'; }
      if (M === '3') { if (x.fx == null) return; var p = cl((h * .66 - b.top) / (h * .6)), g = Math.pow(90, Math.pow(p, 1.5));
        x.g.setAttribute('transform', 'translate(' + x.fx * (1 - g) + ' ' + x.fy * (1 - g) + ') scale(' + g + ')'); x.pi.style.clipPath = p >= 1 ? 'none' : 'url(#im-c-' + x.r + ')';
        x.z.style.transform = 'scale(' + (1.12 - .12 * ease(p)).toFixed(4) + ')'; x.pi.style.setProperty('--in', ease((p - .8) / .2).toFixed(3)); }
    });
  }
  setInterval(monter, 900); monter(); pas(); addEventListener('resize', function () { S.forEach(function (x) { x.taille = 0; x.cle = ''; }); regler(); });
  if (document.fonts) document.fonts.ready.then(function () { S.forEach(function (x) { x.taille = 0; x.cle = ''; }); regler(); });
})();
