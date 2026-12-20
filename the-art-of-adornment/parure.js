/* The Art of Adornment · la une, 20 décembre 2026 : « À quoi sert un bijou ? », la parure qui ne flotte plus.
   Quatre mises en scène à essayer, sur la une seulement (?pa=1 à 4) ; sans ?pa, la une reste telle quelle.
   1 Kosmos : le collier au centre d'orbites d'or qui s'ouvrent au défilement, des perles y voyagent, la phrase court sur l'orbite.
   2 Les rangs : les rangs du collier se prolongent dans la page, en arcs d'or et en lignes de texte qui se tracent au défilement.
   3 Le fil : un fil d'or traverse toute la largeur et passe dans le collier ; les deux moitiés de la phrase y glissent vers lui.
   4 L'empreinte : la phrase gaufrée dans le lin, le collier posé dessus, une lumière rasante qui suit la main et déplace son ombre.
   Styles : parure.css. Le clic garde l'entrée dans l'essai de la une. */
(function () {
  'use strict';
  var PA = (location.search.match(/[?&]pa=([1-4])/) || [])[1]; if (!PA) return;
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver) return;
  var host = B.host, NS = 'http://www.w3.org/2000/svg', calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TX = {
    fr: { dek: 'Trente-trois coquillages, cent quarante-deux mille ans', ks: 'Kosmos · l’ordre et la parure', fil: 'Le fil a disparu. Le corps qui le portait aussi.', so: 'Dans une grotte du Maroc, de petits coquillages conservent la trace d’un lien disparu depuis plus de cent quarante mille ans', cr: 'Collier de coquillages, Venado Beach, Panama · The Metropolitan Museum of Art', li: 'Lire l’essai' },
    en: { dek: 'Thirty-three shells, one hundred and forty-two thousand years', ks: 'Kosmos · order and adornment', fil: 'The thread is gone. So is the body that wore it.', so: 'In a cave in Morocco, small shells keep the trace of a bond vanished more than a hundred and forty thousand years ago', cr: 'Shell necklace, Venado Beach, Panama · The Metropolitan Museum of Art', li: 'Read the essay' },
    it: { dek: 'Trentatré conchiglie, centoquarantaduemila anni', ks: 'Kosmos · l’ordine e l’ornamento', fil: 'Il filo è scomparso. Anche il corpo che lo portava.', so: 'In una grotta del Marocco, piccole conchiglie conservano la traccia di un legame scomparso da oltre centoquarantamila anni', cr: 'Collana di conchiglie, Venado Beach, Panama · The Metropolitan Museum of Art', li: 'Leggi il saggio' },
    zh: { dek: '三十三枚贝壳，十四万二千年', ks: 'Kosmos · 秩序与饰物', fil: '线已消失，佩戴它的身体也已消失。', so: '在摩洛哥的一个洞穴里，几枚小贝壳保存着一种消失了十四万年的联系的痕迹', cr: '贝壳项链，巴拿马维纳多海滩 · 大都会艺术博物馆', li: '阅读文章' }
  };
  function L() { var l = B.lang ? B.lang() : 'en'; return TX[l] ? l : 'en'; }
  function q1(q, r) { return (r || document).querySelector(q); }
  function $(q, r) { return [].slice.call((r || document).querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = cl(x); return x * x * (3 - 2 * x); }
  function S(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }

  var cur = null, raf = 0, tick = null, t0 = performance.now(), mx = .5, my = .35, hasM = false;

  function lire(phr) {
    var s = q1('svg.s1', phr) || q1('svg', phr); if (!s) return null;
    var tt = $('text', s).filter(function (t) { return !t.classList.contains('q'); }).map(function (t) { return t.textContent; }).filter(Boolean);
    var q = q1('.q textPath', s), im = q1('image', s);
    return { t: tt.slice(0, 2), q: q ? q.textContent : '', src: im ? (im.getAttribute('href') || im.getAttribute('xlink:href')) : '', b: q1('button', phr) };
  }
  function moitie(s) { var w = s.split(' '), b = 1, best = 1e9; for (var i = 1; i < w.length; i++) { var d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < best) { best = d; b = i; } } return [w.slice(0, b).join(' '), w.slice(b).join(' ')]; }
  /* couper avant « et » s'il y en a un au milieu : « Un bijou peut tenir dans une main » / « et engager toute la distance… » */
  function coupe(s) { var m = s.search(/\s(et|and|e|而)\s/); return m > s.length * .25 && m < s.length * .7 ? [s.slice(0, m), s.slice(m + 1)] : moitie(s); }

  function monte(phr) {
    var d = lire(phr); if (!d || !d.src) return; var u = TX[L()], l = L();
    var old = q1('.pa', phr); if (old) old.remove();
    var w = document.createElement('div'); w.className = 'pa pa' + PA; w.setAttribute('lang', l);
    var titre = '<span class="pa-t">' + esc(d.t[0] || '') + '<br>' + esc(d.t[1] || '') + '</span>';
    var lien = '<span class="pa-li">' + esc(u.li) + '</span>';
    if (PA === '1') w.innerHTML = '<div class="pa-st"><p class="pa-ks">' + esc(u.ks) + '</p><svg viewBox="0 0 1200 600" aria-hidden="true"></svg><div class="pa-h">' + titre + '</div><p class="pa-cr">' + esc(u.cr) + '</p></div>';
    if (PA === '2') w.innerHTML = '<div class="pa-st"><svg viewBox="0 0 1200 720" aria-hidden="true"></svg><div class="pa-h">' + titre + '</div></div>';
    if (PA === '3') w.innerHTML = '<div class="pa-st"><p class="pa-ks">' + esc(u.fil) + '</p><svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true"></svg><div class="pa-h">' + titre + '</div><p class="pa-cr">' + esc(u.cr) + '</p></div>';
    if (PA === '4') { var c = coupe(d.q); w.innerHTML = '<div class="pa-st"><div class="pa-lum"></div><p class="pa-g pa-g1">' + esc(c[0]) + '</p><p class="pa-g pa-g2">' + esc(c[1]) + '</p><div class="pa-o"><img src="' + esc(d.src) + '" alt="" draggable="false"></div><div class="pa-h">' + titre + lien + '</div></div>'; }
    phr.appendChild(w); phr.classList.add('pa-on');
    w.addEventListener('click', function () { if (d.b) d.b.click(); });
    w.setAttribute('role', 'link'); w.tabIndex = 0; w.setAttribute('aria-label', (d.t.join(' ') + ' ' + d.q).trim());
    w.addEventListener('keydown', function (e) { if (e.key === 'Enter') d.b && d.b.click(); });
    var svg = q1('svg', w);
    cur = { w: w, d: d, svg: svg, u: u };
    if (PA === '1') kosmos(cur); if (PA === '2') rangs(cur); if (PA === '3') fil(cur); if (PA === '4') empreinte(cur);
    if (!raf) boucle();
  }

  function prog(el) { var r = el.getBoundingClientRect(), H = innerHeight; return cl((H - r.top) / (H * .85)); }

  /* ——— 1 Kosmos ——— */
  function kosmos(c) {
    var s = c.svg, cx = 600, cy = 360, W = 560, Hh = W * 829 / 1624;
    var dfs = S('defs', {}, s), back = S('g', { class: 'pa-bk' }, s);
    S('image', { href: c.d.src, x: cx - W / 2, y: cy - Hh / 2 - 20, width: W, height: Hh, class: 'pa-im' }, s);
    var front = S('g', { class: 'pa-fr' }, s);
    var O = [{ r: 318, a: -9, v: .21, n: 2 }, { r: 400, a: 6, v: -.15, n: 3 }, { r: 482, a: -4, v: .11, n: 2 }, { r: 566, a: 3, v: -.08, n: 0 }];
    O.forEach(function (o, i) {
      o.g1 = S('path', { class: 'pa-ob' }, back); o.g2 = S('path', { class: 'pa-ob' }, front);
      o.b = []; for (var k = 0; k < o.n; k++) o.b.push({ p: k / o.n + i * .13, e: S('circle', { r: 5.5 - i * .6, class: 'pa-pe' }) });
    });
    var tp = S('path', { id: 'pa-qp', fill: 'none' }, dfs), tx = S('text', { class: 'pa-q' }, front), tpa = S('textPath', { href: '#pa-qp', startOffset: '50%', 'text-anchor': 'middle' }, tx); tpa.textContent = c.d.q;
    function pt(o, ry, th) { var a = o.a * Math.PI / 180, x = o.r * Math.cos(th), y = ry * Math.sin(th); return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]; }
    function arc(o, ry, t1, t2) { var d = '', N = 48; for (var k = 0; k <= N; k++) { var p = pt(o, ry, t1 + (t2 - t1) * k / N); d += (k ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); } return d; }
    c.f = function (t) {
      var k = ease(prog(c.w)), tilt = .03 + .25 * k;
      c.w.style.setProperty('--k', k.toFixed(3));
      O.forEach(function (o, i) {
        var ry = o.r * tilt;
        o.g1.setAttribute('d', arc(o, ry, Math.PI, 2 * Math.PI)); o.g2.setAttribute('d', arc(o, ry, 0, Math.PI));
        o.b.forEach(function (b) { var th = 2 * Math.PI * (b.p + (calme ? 0 : t * o.v / 60)), p = pt(o, ry, th), fr = Math.sin(th) > 0; b.e.setAttribute('cx', p[0].toFixed(1)); b.e.setAttribute('cy', p[1].toFixed(1)); var g = fr ? front : back; if (b.e.parentNode !== g) g.appendChild(b.e); b.e.style.opacity = .35 + .65 * k; });
        if (i === 3) tp.setAttribute('d', arc(o, ry + 14, Math.PI * .98, Math.PI * .02));
      });
      tx.style.opacity = cl((k - .35) / .4);
    };
  }

  /* ——— 2 Les rangs ——— */
  function rangs(c) {
    var s = c.svg, cx = 600, top = 96, W = 600, Hh = W * 829 / 1624, sc = W / 1624, u = c.u;
    var dfs = S('defs', {}, s), g = S('g', {}, s);
    S('image', { href: c.d.src, x: cx - W / 2, y: top, width: W, height: Hh, class: 'pa-im' }, s);
    var r0 = 820 * sc + 58, R = [];
    var rows = [['l'], ['q', c.d.q], ['d'], ['k', u.dek], ['l'], ['s', u.so], ['d'], ['l']];
    rows.forEach(function (row, i) {
      var r = r0 + i * 34 + (i > 1 ? 10 : 0) + (i > 3 ? 8 : 0), ry = r * .96, id = 'pa-r' + i;
      var d = 'M ' + (cx - r) + ' ' + top + ' A ' + r + ' ' + ry + ' 0 0 0 ' + (cx + r) + ' ' + top;
      if (row[0] === 'l' || row[0] === 'd') { var p = S('path', { d: d, class: 'pa-rl' + (row[0] === 'd' ? ' pa-rd' : ''), pathLength: 1 }, g); R.push({ e: p, i: i, t: 'l' }); }
      else { S('path', { id: id, d: d, fill: 'none' }, dfs); var t = S('text', { class: 'pa-r' + row[0] }, g), tp = S('textPath', { href: '#' + id, startOffset: '50%', 'text-anchor': 'middle' }, t); tp.textContent = row[1]; R.push({ e: t, i: i, t: 'x', tp: tp, L: Math.PI * (r + ry) / 2 }); }
    });
    /* chaque ligne remplit son arc */
    setTimeout(function () { R.forEach(function (x) { if (x.t !== 'x') return; var w = x.tp.getComputedTextLength(), fs = parseFloat(getComputedStyle(x.e).fontSize); if (w && w > x.L * .9) x.e.style.fontSize = fs * x.L * .9 / w + 'px'; }); }, 400);
    c.f = function () {
      var k = prog(c.w); c.w.style.setProperty('--k', k.toFixed(3));
      R.forEach(function (x) { var a = ease((k - .12 - x.i * .07) / .38); if (x.t === 'l') x.e.style.strokeDashoffset = (1 - a).toFixed(3); else x.e.style.opacity = a.toFixed(3); });
    };
  }

  /* ——— 3 Le fil ——— */
  function fil(c) {
    var s = c.svg, cx = 720, W = 520, Hh = W * 829 / 1624, top = 120, sc = W / 1624, q = coupe(c.d.q);
    var dfs = S('defs', {}, s);
    /* le fil entre dans le collier par ses pointes et suit le creux du col */
    var lx = cx - W / 2 + 40 * sc, rx = cx + W / 2 - 40 * sc, ly = top + 70 * sc;
    var inner = 'M ' + lx + ' ' + ly + ' C ' + (cx - W * .3) + ' ' + (top + 260 * sc) + ' ' + (cx - W * .18) + ' ' + (top + 330 * sc) + ' ' + cx + ' ' + (top + 330 * sc) + ' S ' + (cx + W * .3) + ' ' + (top + 260 * sc) + ' ' + rx + ' ' + ly;
    var gl = 'M 30 40 Q ' + (lx - 260) + ' ' + (ly + 120) + ' ' + lx + ' ' + ly, dr = 'M ' + rx + ' ' + ly + ' Q ' + (rx + 260) + ' ' + (ly + 120) + ' 1410 40';
    S('path', { id: 'pa-fg', d: 'M 30 40 Q ' + (lx - 260) + ' ' + (ly + 120) + ' ' + lx + ' ' + ly, fill: 'none' }, dfs);
    S('path', { id: 'pa-fd', d: dr, fill: 'none' }, dfs);
    var sway = S('g', { class: 'pa-sw' }, s);
    var f1 = S('path', { d: gl, class: 'pa-fl', pathLength: 1 }, s), f2 = S('path', { d: dr, class: 'pa-fl', pathLength: 1 }, s);
    S('path', { d: inner, class: 'pa-fl pa-fi' }, sway);
    S('image', { href: c.d.src, x: cx - W / 2, y: top, width: W, height: Hh, class: 'pa-im' }, sway);
    var tg = S('text', { class: 'pa-q', dy: -12 }, s), pg = S('textPath', { href: '#pa-fg', startOffset: '100%', 'text-anchor': 'end' }, tg); pg.textContent = q[0];
    var td = S('text', { class: 'pa-q', dy: -12 }, s), pd = S('textPath', { href: '#pa-fd', startOffset: '0%', 'text-anchor': 'start' }, td); pd.textContent = q[1];
    /* les perles enfilées le long du fil */
    var P = [];
    [[f1, .18], [f1, .42], [f1, .63], [f2, .37], [f2, .58], [f2, .82]].forEach(function (b) { P.push({ f: b[0], p: b[1], e: S('ellipse', { rx: 4.2, ry: 5.4, class: 'pa-pe' }, s) }); });
    c.f = function (t) {
      var k = ease(prog(c.w)), sh = (1 - k);
      c.w.style.setProperty('--k', k.toFixed(3));
      f1.style.strokeDashoffset = (-(1 - k)).toFixed(3); f2.style.strokeDashoffset = (1 - k).toFixed(3);
      /* les deux moitiés de la phrase arrivent des bords vers le collier */
      pg.setAttribute('startOffset', (100 - 70 * sh) + '%'); pd.setAttribute('startOffset', (70 * sh) + '%');
      tg.style.opacity = td.style.opacity = cl(k * 1.6 - .2);
      var a = calme ? 0 : Math.sin(t / 1700) * .7 * (.3 + k * .7);
      sway.setAttribute('transform', 'rotate(' + a.toFixed(3) + ' ' + cx + ' ' + (top - 380) + ')');
      P.forEach(function (b) { var L = b.f.getTotalLength(), pp = b.f === f1 ? 1 - (1 - b.p) * k : b.p * k, xy = b.f.getPointAtLength(L * cl(pp)); b.e.setAttribute('cx', xy.x.toFixed(1)); b.e.setAttribute('cy', (xy.y + 2).toFixed(1)); b.e.style.opacity = k.toFixed(2); });
    };
  }

  /* ——— 4 L'empreinte ——— */
  function empreinte(c) {
    var st = q1('.pa-st', c.w), o = q1('.pa-o', c.w), lum = q1('.pa-lum', c.w);
    st.addEventListener('mousemove', function (e) { var r = st.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; hasM = true; });
    st.addEventListener('mouseleave', function () { hasM = false; });
    var lx = .3, ly = .2;
    c.f = function (t) {
      var k = ease(prog(c.w)), tx = hasM ? mx : .5 + .32 * Math.sin(t / 3100), ty = hasM ? my : .18 + .12 * Math.cos(t / 2300);
      if (calme && !hasM) { tx = .32; ty = .2; }
      lx += (tx - lx) * .06; ly += (ty - ly) * .06;
      st.style.setProperty('--lx', (lx * 100).toFixed(2) + '%'); st.style.setProperty('--ly', (ly * 100).toFixed(2) + '%');
      /* l'ombre part à l'opposé de la lumière, plus longue quand la lumière est basse sur l'horizon */
      var dx = (.5 - lx), dy = (.55 - ly), dd = Math.sqrt(dx * dx + dy * dy) + .001, len = 10 + 34 * Math.min(1, dd * 1.6);
      st.style.setProperty('--sx', (dx / dd * len).toFixed(1) + 'px'); st.style.setProperty('--sy', (dy / dd * len * .7 + 8).toFixed(1) + 'px');
      st.style.setProperty('--ex', (-dx / dd * 1.4).toFixed(2) + 'px'); st.style.setProperty('--ey', (-dy / dd * 1.4).toFixed(2) + 'px');
      c.w.style.setProperty('--k', k.toFixed(3));
    };
  }

  function boucle() { raf = requestAnimationFrame(function (now) { raf = 0; if (cur && cur.f && document.contains(cur.w)) { var r = cur.w.getBoundingClientRect(); if (r.bottom > -200 && r.top < innerHeight + 200) cur.f(now - t0); } boucle(); }); }
  window.TAOAParure = { pas: function (ms) { if (cur && cur.f) cur.f(ms); } };   /* pour les captures : avancer l'horloge à la main */

  function voir() { var p = q1('.nv .phr', host); if (p && !q1('.pa', p) && q1('svg', p)) monte(p); }
  new MutationObserver(function () { clearTimeout(tick); tick = setTimeout(voir, 60); }).observe(host, { childList: true, subtree: true });
  voir();
})();
