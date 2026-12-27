/* The Art of Adornment · LE REPÈRE, à gauche (27 décembre 2026).
   ?rp=1 la phrase : une seule phrase raconte la visite, chaque rubrique et son encart ; elle coule le long d'une courbe avec la page, ce que l'on lit passe à l'encre.
   ?rp=2 le gaufrage : le nom de la rubrique est pressé dans le papier, sans encre ; la lumière rasante tourne quand on descend. */
(function () {
  'use strict';
  var B = window.TAOA, RP = (location.search.match(/[?&]rp=([12])/) || [])[1]; if (!B || !B.host || !RP) return;
  var H = document.documentElement, host = B.host, large = matchMedia('(min-width:901px)'); H.classList.add('repe', 'repe' + RP);
  /* la barre du haut et le repère changent de rubrique au même moment */
  window.TAOA_SEUIL = function () { return large.matches ? innerHeight * .45 : B.nav.getBoundingClientRect().height + 110; };
  var R = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], EN = [
    ['heritage', '.tf', { fr: 'Le Fil des âges', en: 'The Thread of Ages', it: 'Il filo delle età', zh: '时光之线' }],
    ['diamonds', '.up-pi', { fr: 'Lexique des pierres', en: 'Lexicon of Stones', it: 'Lessico delle pietre', zh: '宝石词汇' }],
    ['markets', '.tg-at', { fr: 'Atlas de la parure', en: 'Atlas of Adornment', it: 'Atlante dell’ornamento', zh: '装饰地图集' }],
    ['maisons', '.iv', { fr: 'Entretiens', en: 'Interviews', it: 'Interviste', zh: '影像访谈' }],
    ['clients', '.phr', { fr: 'À quoi sert un bijou ?', en: 'What Is a Jewel For?', it: 'A che serve un gioiello?', zh: '珠宝何用？' }],
    ['clients', '.vtb', { fr: 'Voyage dans un tableau', en: 'Into a Painting', it: 'Viaggio in un quadro', zh: '走进一幅画' }],
    ['clients', '.vit', { fr: 'Cabinet de curiosités', en: 'Cabinet of Curiosities', it: 'Gabinetto delle curiosità', zh: '珍奇柜' }]];
  function q(s, r) { return (r || document).querySelector(s); }
  function cl(t) { return Math.max(0, Math.min(1, t)); }
  function nom(r) { var a = q('.hd-2 a[data-sec="' + r + '"]'); return a ? a.textContent.trim() : ''; }
  function ecrire(e, t) { if (e.textContent !== t) e.textContent = t; }
  var P = [], box, sig = '', der = '';

  /* relu quand la une se recompose ou change de langue */
  function lire() {
    if (!large.matches || !q('.pv-ct', host)) return; var lg = B.lang(), L = [];
    R.forEach(function (r) { var e = q('.pv-ct > .pv-rs[data-rb="' + r + '"]', host); if (e) L.push({ el: e, n: nom(r), e: EN.filter(function (x) { return x[0] === r; }).map(function (x) { return { el: q('.pv-ct ' + x[1], host), n: x[2][lg] || x[2].en }; }).filter(function (x) { return x.el; }) }); });
    var mj = L[0] && q('.mj', L[0].el); if (L.length < 5 || !mj) return; P = L;
    H.style.setProperty('--mg', Math.round(q('.mj', L[0].el).getBoundingClientRect().left) + 'px');
    /* l'axe du repère : au milieu de la marge libre, ou, si les feuilles touchent presque le bord, entre leur bord et le texte */
    var mg = mj.getBoundingClientRect().left, fe = q('.up-pi .gp-fe, .tg-at .gp-fe', host), fl = fe ? fe.getBoundingClientRect().left : 0;
    var s = [lg, Math.round(mg), Math.round(fl), innerHeight].join() + L.map(function (p) { return p.n; }).join(); if (s === sig) return; sig = s; der = ''; M = { mg: mg, fl: fl, x: fl > 40 ? fl / 2 : fl + (mg - fl) * .47, w: fl > 40 ? fl - 12 : (mg - fl) - 28 };
    if (box) box.remove(); box = document.createElement('div'); box.className = 'repe-b'; box.setAttribute('aria-hidden', 'true'); document.body.appendChild(box);
    if (RP === '1') phrase(lg); else presse();
  }
  var M, ph, G = [];
  /* 1 · la phrase */
  var LI = { fr: ['et son ', 'et son ', 'et son ', 'et ses ', 'puis '], en: ['and its ', 'and its ', 'and its ', 'and its ', 'then '], it: ['e ', 'e ', 'e ', 'e ', 'poi '], zh: ['与', '与', '与', '与', '而后 '] };
  function phrase(lg) {
    var h = innerHeight, gr = M.fl > 40, x = gr ? (M.fl + M.mg) / 2 : M.mg * .47, A = gr ? (M.mg - M.fl) * .2 : M.mg * .2, w = LI[lg] || LI.en, t = '', d = 'M' + x + ' ' + (-h * .6), y, st = 24;
    for (y = -h * .6 + st; y <= h * 1.6; y += st) d += 'L' + (x + A * Math.sin(y / h * 5.2 - 1.1)).toFixed(2) + ' ' + y.toFixed(1);
    P.forEach(function (p, i) { t += (i ? '<tspan class="l">' + w[4] + '</tspan>' : '') + '<tspan class="r" data-i="' + i + '" data-j="-1">' + p.n + '</tspan> ' + p.e.map(function (e, j) { return '<tspan class="l">' + (i < 4 ? w[i] : j ? ', ' : ': ') + '</tspan><tspan class="e" data-i="' + i + '" data-j="' + j + '">' + (i < 4 ? e.n.replace(/^(Le|The) /, '').replace(/^(Il|L’)/, function (x) { return x.toLowerCase(); }) : e.n) + '</tspan>'; }).join('') + (i < 4 ? '<tspan class="l">, </tspan>' : ''); });
    box.innerHTML = '<svg width="' + Math.ceil(M.mg * 1.1) + '" height="' + h + '"><defs><path id="repe-c" d="' + d + '"/></defs><text style="font-size:' + (M.mg * (gr ? .215 : .27)).toFixed(1) + 'px"><textPath href="#repe-c" startOffset="0">' + t + '</textPath></text></svg>';
    var tx = q('text', box), n = 0; ph = { tp: q('textPath', box), l: q('path', box).getTotalLength(), s: [], o: null };
    [].forEach.call(ph.tp.childNodes, function (c) { var k = c.textContent.length; if (c.dataset && c.dataset.i) ph.s.push({ c: c, i: +c.dataset.i, j: +c.dataset.j, a: n, b: k }); n += k; });
    ph.s.forEach(function (o) { var u = o.a ? tx.getSubStringLength(0, o.a) : 0, v = tx.getSubStringLength(o.a, o.b); o.m = u + v / 2; });
    [].forEach.call(box.querySelectorAll('[data-i]'), function (c) { c.addEventListener('click', function () { var p = P[+c.dataset.i], e = +c.dataset.j < 0 ? p.el : p.e[+c.dataset.j].el; scrollTo({ top: e.getBoundingClientRect().top + scrollY - 20, behavior: 'smooth' }); }); });
  }
  /* 2 · le nom, à la verticale, sur presque toute la hauteur */
  function presse() {
    var D = Math.min(2, devicePixelRatio || 1) , nh = B.nav.getBoundingClientRect().bottom, h = innerHeight - nh, W = Math.ceil(M.w + 12), sc = Math.max(1.5, D);
    G = P.map(function (p, i) {
      var c = document.createElement('canvas'), x, T = p.n.toUpperCase(), zh = /[\u4e00-\u9fff]/.test(T), cs = T.split(''); c.width = Math.round(W * sc); c.height = Math.round(h * sc); c.style.cssText = 'left:' + (M.x - W / 2) + 'px;top:' + nh + 'px;width:' + W + 'px;height:' + h + 'px'; box.appendChild(c); x = c.getContext('2d', { willReadFrequently: true });
      var fs = Math.min(M.w / .72, 86), F = function () { x.font = '400 ' + fs + 'px "Libre Caslon Display","Noto Serif SC",serif'; }; x.scale(sc, sc); F();
      var lw = function () { return cs.map(function (k) { return x.measureText(k).width; }); }, ws = lw(), su = ws.reduce(function (a, b) { return a + b; }, 0), len = h * .86; if (su > len * .86) { fs *= len * .86 / su; F(); ws = lw(); su = ws.reduce(function (a, b) { return a + b; }, 0); }
      var g = (len - su) / Math.max(1, cs.length - 1), y = h * .07; x.fillStyle = '#000'; x.textBaseline = 'alphabetic'; x.save(); x.translate(W / 2, 0); if (!zh) x.rotate(Math.PI / 2); cs.forEach(function (k, n) { if (zh) x.fillText(k, -ws[n] / 2, y + fs * .86); else x.fillText(k, y, fs * .345); y += ws[n] + g; }); x.restore();
      var o = { c: c, x: x };
      /* le relief : pente des lettres adoucies, éclairée de biais */
      var w = c.width, hh = c.height, a = x.getImageData(0, 0, w, hh).data, n = w * hh, f = new Float32Array(n), t2 = new Float32Array(n), k, r, R = Math.round(1.25 * sc); for (k = 0; k < n; k++) f[k] = a[k * 4 + 3] / 255; o.f0 = f.slice();
      for (var pass = 0; pass < 2; pass++) { flou(f, t2, w, hh, R, 1); flou(t2, f, w, hh, R, w); }
      o.dx = new Float32Array(n); o.dy = new Float32Array(n); for (k = w + 1; k < n - w - 1; k++) { o.dx[k] = f[k + 1] - f[k - 1]; o.dy[k] = f[k + w] - f[k - w]; } o.im = x.createImageData(w, hh); o.sc = sc; return o; });
  }
  function flou(a, b, w, h, R, st) { var n = w * h, k, r, s; for (k = 0; k < n; k++) { s = 0; for (r = -R; r <= R; r++) s += a[Math.max(0, Math.min(n - 1, k + r * st))]; b[k] = s / (2 * R + 1); } }
  function eclaire(o, an) {
    if (o.an !== undefined && Math.abs(o.an - an) < .03) return; o.an = an; var lx = Math.cos(an) * 2.1 * o.sc, ly = Math.sin(an) * 2.1 * o.sc, d = o.im.data, n = o.dx.length, k, v, j;
    for (k = 0, j = 0; k < n; k++, j += 4) { v = o.dx[k] * lx + o.dy[k] * ly; if (v > 0) { d[j] = 255; d[j + 1] = 253; d[j + 2] = 246; d[j + 3] = v > .98 ? 250 : v * 255; } else { v = -v * .62; d[j] = 92; d[j + 1] = 68; d[j + 2] = 38; v += o.f0[k] * .035; d[j + 3] = v > .72 ? 184 : v * 255; } }
    o.x.putImageData(o.im, 0, 0);
  }
  function bord(e) { return (q(':scope > .gp-fe', e) || e).getBoundingClientRect().top; }
  function pas() {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, T = P.map(function (p) { return p.el.getBoundingClientRect().top; }), v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6;
    var vis = H.classList.contains('nv-une') && T[0] < h * .6 && fin > h * .55; H.classList.toggle('repe-vu', vis); if (!vis) { if (ph) ph.o = null; return; }
    var i = 0, j = -1, d = ''; T.forEach(function (t, k) { if (t < m) i = k; });
    P[i].e.forEach(function (e, k) { if (e.el.getBoundingClientRect().top < h * .5) j = k; });
    if (RP === '1' && ph) {
      /* la phrase avance avec la page : chaque nom arrive à mi-hauteur quand sa partie y arrive */
      var Y = ph.s.map(function (o) { return (o.j < 0 ? T[o.i] : P[o.i].e[o.j].el.getBoundingClientRect().top) - m; }), k = 0, x; Y.forEach(function (y, n) { if (y <= 0) k = n; });
      if (Y[0] > 0) x = ph.s[0].m; else if (k === ph.s.length - 1) x = ph.s[k].m; else { var g = cl(-Y[k] / Math.max(1, Y[k + 1] - Y[k])); g = g * g * (3 - 2 * g); x = ph.s[k].m + (ph.s[k + 1].m - ph.s[k].m) * g; }
      ph.o = ph.o === null ? x : ph.o + (x - ph.o) * .18; ph.tp.setAttribute('startOffset', (ph.l * .5 - ph.o).toFixed(1));
      if (der !== i + '|' + j) { der = i + '|' + j; ph.s.forEach(function (o) { o.c.classList.toggle('on', o.i === i && (o.j < 0 || o.j === j)); }); }
    } else G.forEach(function (o, k) { var r = o.c.getBoundingClientRect(), y = k ? bord(P[k].el) - r.top : 0, z = k < 4 ? bord(P[k + 1].el) - r.top : r.height; y = Math.max(0, Math.min(r.height, y)); z = Math.max(y, Math.min(r.height, z));
      o.c.style.visibility = z > y ? '' : 'hidden'; if (z > y) { o.c.style.clipPath = 'inset(' + y.toFixed(1) + 'px 0 ' + (r.height - z).toFixed(1) + 'px 0)'; eclaire(o, .75 + .5 * Math.sin(scrollY / 420)); } });
    /* la frise et la grande peinture, à fond perdu, passent devant le repère : jamais de lettres sur une image */
    ['.tf iframe', '.vtb'].forEach(function (x) { var e = q(x, host), r = e && e.getBoundingClientRect(); if (!r || r.left > 4) return; var a = Math.max(0, r.top), b = Math.min(h, r.bottom); if (b > a) d += 'M0 ' + a.toFixed(1) + 'H400V' + b.toFixed(1) + 'H0z'; });
    box.style.clipPath = d ? 'path(evenodd,"M0 0H400V' + h + 'H0z' + d + '")' : 'none';
  }
  setInterval(lire, 700); lire(); pas();
})();
