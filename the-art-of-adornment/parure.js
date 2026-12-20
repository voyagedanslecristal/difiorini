/* The Art of Adornment · la une, 20 décembre 2026 : « À quoi sert un bijou ? », la parure qui ne flotte plus.
   Quatre mises en scène à essayer, sur la une seulement (?pa=1 à 4) ; sans ?pa, la une reste telle quelle.
   1 Kosmos : le collier au centre d'orbites d'or qui s'ouvrent au défilement, des perles y voyagent, la phrase court sur l'orbite.
   2 Les rangs : les rangs du collier se prolongent dans la page, en arcs d'or et en lignes de texte qui se tracent au défilement.
   3 Le fil : un fil d'or traverse toute la largeur et passe dans le collier ; les deux moitiés de la phrase y glissent vers lui.
   4 L'empreinte : la phrase gaufrée dans le lin, le collier posé dessus, une lumière rasante qui suit la main et déplace son ombre.
   20 décembre, après sa remarque (le collier de Venado Beach n'est pas Bizmoune) : la grotte de Bizmoune elle-même, dessinée en coupe.
   5 La coupe : la grotte en courbes gravées sur le lin ; au défilement, les trente-trois coquillages quittent le niveau le plus profond et s'enfilent en collier.
   6 À la torche : la même grotte dans le noir ; la lumière d'une flamme suit la souris, révèle la paroi et le collier suspendu.
   Puis, avec les vraies perles de Bizmoune (photographies A. Bouzouggar, INSAP, dans Sehasseh et al., Science Advances, 2021, CC BY-NC), détourées une à une dans une/bizmoune/ :
   7 De la planche au collier : les perles quittent la planche scientifique et s'enfilent en cercle.
   8 À la flamme : le collier tendu d'un bord à l'autre, dans le noir, éclairé par une flamme qui suit la souris.
   9 Devant la grotte : la photographie de la grotte, les perles en sortent et s'enfilent sur le lin.
   Styles : parure.css. Le clic garde l'entrée dans l'essai de la une. */
(function () {
  'use strict';
  var PA = (location.search.match(/[?&]pa=([1-9])/) || [])[1]; if (!PA) return;
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver) return;
  var host = B.host, NS = 'http://www.w3.org/2000/svg', calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TX = {
    fr: { ph: 'Les perles de Bizmoune · photographies A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', biz: 'Grotte de Bizmoune, Essaouira · il y a cent quarante-deux mille ans', dess: 'La grotte, dessin d’interprétation · coquillages Tritia gibbosula', dek: 'Trente-trois coquillages, cent quarante-deux mille ans', ks: 'Kosmos · l’ordre et la parure', fil: 'Le fil a disparu. Le corps qui le portait aussi.', so: 'Dans une grotte du Maroc, de petits coquillages conservent la trace d’un lien disparu depuis plus de cent quarante mille ans', cr: 'Collier de coquillages, Venado Beach, Panama · The Metropolitan Museum of Art', li: 'Lire l’essai' },
    en: { ph: 'The Bizmoune beads · photographs A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', biz: 'Bizmoune Cave, Essaouira · one hundred and forty-two thousand years ago', dess: 'The cave, interpretive drawing · Tritia gibbosula shells', dek: 'Thirty-three shells, one hundred and forty-two thousand years', ks: 'Kosmos · order and adornment', fil: 'The thread is gone. So is the body that wore it.', so: 'In a cave in Morocco, small shells keep the trace of a bond vanished more than a hundred and forty thousand years ago', cr: 'Shell necklace, Venado Beach, Panama · The Metropolitan Museum of Art', li: 'Read the essay' },
    it: { ph: 'Le perle di Bizmoune · fotografie A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', biz: 'Grotta di Bizmoune, Essaouira · centoquarantaduemila anni fa', dess: 'La grotta, disegno interpretativo · conchiglie Tritia gibbosula', dek: 'Trentatré conchiglie, centoquarantaduemila anni', ks: 'Kosmos · l’ordine e l’ornamento', fil: 'Il filo è scomparso. Anche il corpo che lo portava.', so: 'In una grotta del Marocco, piccole conchiglie conservano la traccia di un legame scomparso da oltre centoquarantamila anni', cr: 'Collana di conchiglie, Venado Beach, Panama · The Metropolitan Museum of Art', li: 'Leggi il saggio' },
    zh: { ph: '比兹穆恩贝珠 · 摄影 A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', biz: '埃萨维拉，比兹穆恩洞穴 · 十四万二千年前', dess: '洞穴示意图 · Tritia gibbosula 贝壳', dek: '三十三枚贝壳，十四万二千年', ks: 'Kosmos · 秩序与饰物', fil: '线已消失，佩戴它的身体也已消失。', so: '在摩洛哥的一个洞穴里，几枚小贝壳保存着一种消失了十四万年的联系的痕迹', cr: '贝壳项链，巴拿马维纳多海滩 · 大都会艺术博物馆', li: '阅读文章' }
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
    if (PA === '5' || PA === '6') w.innerHTML = '<div class="pa-st"><p class="pa-ks">' + esc(u.biz) + '</p><svg viewBox="0 0 1440 760" aria-hidden="true"></svg><p class="pa-qq">' + esc(d.q) + '</p><p class="pa-cr">' + esc(u.dess) + '</p></div>';
    if (+PA >= 7) w.innerHTML = '<div class="pa-st">' + (PA === '9' ? '<img class="pa-gr" src="' + esc(d.src.replace(/[^\/]*$/, '') + 'bizmoune/grotte.jpg') + '" alt="">' : '') + '<svg class="pa-fs" aria-hidden="true"><path class="pa-th"/></svg><div class="pa-pp"></div>' + (PA === '7' ? '<span class="pa-cm">1 cm</span>' : '') + '<div class="pa-h"><p class="pa-ks">' + esc(u.biz) + '</p>' + titre + '<p class="pa-qq">' + esc(d.q) + '</p></div><div class="pa-nuit"></div></div><p class="pa-cr">' + esc(u.ph) + '</p>';
    if (PA === '4') { var c = coupe(d.q); w.innerHTML = '<div class="pa-st"><div class="pa-lum"></div><p class="pa-g pa-g1">' + esc(c[0]) + '</p><p class="pa-g pa-g2">' + esc(c[1]) + '</p><div class="pa-o"><img src="' + esc(d.src) + '" alt="" draggable="false"></div><div class="pa-h">' + titre + lien + '</div></div>'; }
    phr.appendChild(w); phr.classList.add('pa-on');
    w.addEventListener('click', function () { if (d.b) d.b.click(); });
    w.setAttribute('role', 'link'); w.tabIndex = 0; w.setAttribute('aria-label', (d.t.join(' ') + ' ' + d.q).trim());
    w.addEventListener('keydown', function (e) { if (e.key === 'Enter') d.b && d.b.click(); });
    var svg = q1('svg', w);
    cur = { w: w, d: d, svg: svg, u: u };
    if (PA === '1') kosmos(cur); if (PA === '2') rangs(cur); if (PA === '3') fil(cur); if (PA === '4') empreinte(cur); if (PA === '5' || PA === '6') grotte(cur); if (+PA >= 7) perles(cur);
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


  /* ——— 5 La coupe, 6 À la torche : la grotte de Bizmoune ——— */
  var CB = '<path fill="url(#pa-cg)" stroke="#6B4A2C" stroke-width=".8" d="M0 -18C17 -18 25 -4 24 12C23 28 11 34 0 34C-11 34 -23 28 -24 12C-25 -4 -17 -18 0 -18Z"/>' +
    '<path fill="url(#pa-cg)" stroke="#6B4A2C" stroke-width=".8" d="M-9 -15C-6 -21 -3 -26 0 -28C3 -26 6 -21 9 -15C3 -12.5 -3 -12.5 -9 -15Z"/>' +
    '<path fill="none" stroke="#7A5A38" stroke-width=".5" opacity=".55" d="M-6 -20C-2 -19 2 -19 6 -20.5M17 0C20 8 20 18 16 26M-14 30C-8 33 -2 34 4 33"/>';
  var COQ = '<g id="pa-cv">' + CB + '<path fill="#F3EAD8" stroke="#8A6A44" stroke-width=".5" d="M-4 -11C-17 -5 -20 16 -11 27C-3 32 8 30 13 22C6 17 2 4 -4 -11Z"/><path fill="#5A3E26" opacity=".75" d="M-1 -6C-7 4 -7 17 -2 25C2 21 3 8 -1 -6Z"/></g>' +
    '<g id="pa-cd">' + CB + '<path fill="#4A3420" opacity=".85" d="M2 -9C7 -11 12 -7 11 -2C10 3 4 4 1 1C-1 -2 -1 -7 2 -9Z"/><path fill="none" stroke="#F8EFDF" stroke-width=".7" opacity=".7" d="M0 -10C5 -13 12 -9 12 -4"/></g>';
  function grotte(c) {
    var s = c.svg, base = c.d.src.replace(/[^\/]*$/, ''), dark = PA === '6';
    fetch(base + 'bizmoune-grotte.json').then(function (r) { return r.json(); }).then(function (G) {
      var h = '<defs><clipPath id="pa-v"><path d="' + G.wall[0] + '"/></clipPath>' +
        '<radialGradient id="pa-cg" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#F7EFDF"/><stop offset=".55" stop-color="#DCC8A4"/><stop offset="1" stop-color="#A88A60"/></radialGradient>' +
        '<radialGradient id="pa-tg"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
        '<mask id="pa-tm" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="760"><rect width="1440" height="760" fill="#fff" fill-opacity=".16"/><circle class="pa-tc" cx="500" cy="420" r="420" fill="url(#pa-tg)"/></mask>' + COQ + '</defs>';
      h += '<g' + (dark ? ' mask="url(#pa-tm)"' : '') + '><g class="pa-rk">' + G.rock.map(function (x) { return '<path d="' + x[1] + '" style="opacity:' + Math.max(.2, 1 - (x[0] - 1) * .55).toFixed(2) + '"/>'; }).join('') + '</g>' +
        '<path class="pa-wl" d="' + G.wall[0] + '"/>' +
        '<g clip-path="url(#pa-v)"><g class="pa-sd"></g><g class="pa-sl">' + G.strata.map(function (x) { return '<path d="' + x[1] + '"/>'; }).join('') + '</g></g></g>' +
        '<g class="pa-lb"><text x="236" y="420">' + esc({ fr: 'aujourd’hui', en: 'today', it: 'oggi', zh: '今天' }[L()]) + '</text><text x="262" y="534">−142 000</text></g>' +
        '<path class="pa-th" pathLength="1"/><g class="pa-cq"></g>' +
        '<text class="pa-gt" x="690" y="228" text-anchor="middle">' + esc(c.d.t[0] || '') + '</text><text class="pa-gt" x="690" y="272" text-anchor="middle">' + esc(c.d.t[1] || '') + '</text>';
      s.innerHTML = h;
      /* le sédiment, pointillé comme dans les relevés de fouille */
      var sd = q1('.pa-sd', s), rnd = (function () { var x = 7; return function () { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; }; })(), dots = '';
      for (var i = 0; i < 1500; i++) { var x = 200 + rnd() * 1240, y = 418 + Math.pow(rnd(), .8) * 150; dots += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (.6 + rnd() * 1.1).toFixed(2) + '"/>'; }
      sd.innerHTML = dots;
      /* trente-trois coquillages : du niveau profond au collier */
      var N = 33, C = [], g = q1('.pa-cq', s), th = q1('.pa-th', s), pts = [];
      for (i = 0; i < N; i++) {
        var a = -Math.PI / 2 * .96 + Math.PI * .96 * i / (N - 1), ex = 690 + 318 * Math.sin(a), ey = 150 + 225 * Math.cos(a), tan = Math.atan2(-225 * Math.sin(a), 318 * Math.cos(a)) * 180 / Math.PI;
        pts.push([ex, ey]);
        var e = S('use', { href: rnd() < .6 ? '#pa-cv' : '#pa-cd', class: rnd() < .3 ? 'oc' : '' }, g);
        C.push({ e: e, sx: 290 + rnd() * 760, sy: 520 + rnd() * 28, sr: rnd() * 360, ex: ex, ey: ey, er: tan + 90 + (rnd() - .5) * 18, fl: rnd() < .5 ? -1 : 1, d: rnd() });
      }
      th.setAttribute('d', 'M 372 60 L ' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L ') + ' L 1008 60');
      var tc = q1('.pa-tc', s), st = q1('.pa-st', c.w), tx = .35, ty = .55;
      if (dark) { st.addEventListener('mousemove', function (e) { var r = st.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; hasM = true; }); st.addEventListener('mouseleave', function () { hasM = false; }); }
      c.f = function (t) {
        var k = dark ? 1 : prog(c.w); c.w.style.setProperty('--k', k.toFixed(3));
        var sw = calme ? 0 : Math.sin(t / 1500) * 1.2;
        C.forEach(function (o, i) {
          var p = dark ? 1 : ease((k - .18 - o.d * .22) / .42), lift = Math.sin(Math.PI * p) * 70;
          var x = o.sx + (o.ex - o.sx) * p, y = o.sy + (o.ey - o.sy) * p - lift, r = o.sr + (o.er - o.sr) * p + sw * p * (o.ey - 160) / 200;
          o.e.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + r.toFixed(1) + ') scale(' + (.6 * o.fl).toFixed(2) + ' .6)');
        });
        th.style.strokeDashoffset = (1 - (dark ? 1 : ease((k - .55) / .3))).toFixed(3);
        g.setAttribute('transform', 'rotate(' + (sw * .5).toFixed(2) + ' 690 70)'); th.setAttribute('transform', g.getAttribute('transform'));
        if (dark) {
          var gx = hasM ? mx : .5 + .3 * Math.sin(t / 2600), gy = hasM ? my : .5 + .15 * Math.cos(t / 1900);
          tx += (gx - tx) * .07; ty += (gy - ty) * .07;
          var fl = calme ? 0 : Math.sin(t / 90) * 6 + Math.sin(t / 37) * 4 + Math.sin(t / 211) * 9;
          tc.setAttribute('cx', (tx * 1440).toFixed(0)); tc.setAttribute('cy', (ty * 760).toFixed(0)); tc.setAttribute('r', (400 + fl).toFixed(0));
          st.style.setProperty('--fx', (tx * 100).toFixed(1) + '%'); st.style.setProperty('--fy', (ty * 100).toFixed(1) + '%');
        }
      };
    });
  }


  /* ——— 7, 8, 9 : les vraies perles de Bizmoune ——— */
  var PP = [[854,422,403,545],[1324,430,400,520],[1776,447,372,497],[2197,469,358,478],[2664,451,349,450],[3186,476,404,500],[869,1163,372,488],[1298,1155,398,478],[1736,1160,373,461],[2216,1138,383,495],[2675,1169,403,482],[3167,1186,367,480],[391,1885,281,402],[894,1910,341,392],[1329,1861,410,498],[1744,1849,368,500],[2161,1859,440,507],[2603,1870,365,449],[3129,1873,391,495],[379,2556,311,475],[842,2555,361,422],[1296,2547,353,428],[1748,2573,359,432],[2179,2612,360,386],[2643,2588,390,448],[3146,2601,372,444],[877,3272,347,415],[1294,3264,310,366],[1740,3272,328,400],[2169,3264,369,459],[2624,3269,371,421],[3081,3275,338,376]];   /* centre x, centre y, largeur, hauteur de chaque perle sur la planche (3600 × 3647) */
  function perles(c) {
    var st = q1('.pa-st', c.w), box = q1('.pa-pp', c.w), th = q1('.pa-th', c.w), fs = q1('.pa-fs', c.w), base = c.d.src.replace(/[^\/]*$/, '') + 'bizmoune/', N = PP.length;
    var E = PP.map(function (p, i) { var im = document.createElement('img'); im.src = base + 'p' + (i < 10 ? '0' : '') + i + '.webp'; im.alt = ''; im.draggable = false; im.decoding = 'async'; box.appendChild(im); return im; });
    var rnd = (function () { var x = 11; return function () { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; }; })(), D = PP.map(function () { return rnd(); });
    if (PA === '8') { st.addEventListener('mousemove', function (e) { var r = st.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; hasM = true; }); st.addEventListener('mouseleave', function () { hasM = false; }); }
    var fx = .5, fy = .4;
    function pose(im, x, y, h, r, o) { im.style.height = h.toFixed(1) + 'px'; im.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-50%) rotate(' + r.toFixed(1) + 'deg)'; if (o != null) im.style.opacity = o; }
    c.f = function (t) {
      var W = st.clientWidth, H = st.clientHeight, k = prog(c.w), sw = calme ? 0 : Math.sin(t / 1600);
      c.w.style.setProperty('--k', k.toFixed(3)); fs.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      if (PA === '7') {
        var gh = H * .9, gs = gh / 3647, gx = W / 2 - 1800 * gs, gy = H * .05, R = Math.min(W, H) * .38, cx = W / 2, cy = H * .5, hn = 2 * Math.PI * R / N * 1.3, dd = '';
        var a0 = ease((k - .15) / .5), ring = (calme ? 0 : t / 60000);
        PP.forEach(function (p, i) {
          var q = ease((k - .2 - D[i] * .25) / .4), th_ = -Math.PI / 2 + 2 * Math.PI * i / N + ring, ex = cx + R * Math.cos(th_), ey = cy + R * Math.sin(th_);
          var sx = gx + p[0] * gs, sy = gy + p[1] * gs, lift = Math.sin(Math.PI * q) * 40;
          pose(E[i], sx + (ex - sx) * q, sy + (ey - sy) * q - lift, p[3] * gs + (hn - p[3] * gs) * q, (th_ * 180 / Math.PI + 180) * q + (D[i] - .5) * 10 * q);
          dd += (i ? 'L' : 'M') + ex.toFixed(1) + ' ' + ey.toFixed(1);
        });
        th.setAttribute('d', dd + 'Z'); th.style.opacity = ease((k - .62) / .2);
        q1('.pa-h', c.w).style.opacity = ease((k - .55) / .25); q1('.pa-cm', c.w).style.opacity = 1 - a0;
      } else if (PA === '8') {
        var hn8 = Math.min(W / N * 1.18, 62), dd8 = '', x0 = W * .04, x1 = W * .96, y0 = H * .14, dep = H * .52, rot8 = sw * .6;
        PP.forEach(function (p, i) {
          var u = (i + .5) / N, x = x0 + (x1 - x0) * u, y = y0 + dep * (1 - Math.pow(2 * u - 1, 2)), ph = Math.atan2(dep * -4 * (2 * u - 1) * 2 / (x1 - x0) * (x1 - x0) / 2 / (x1 - x0) * 2, 1) * 180 / Math.PI;
          var a = rot8 * Math.PI / 180, dx = x - W / 2, dy = y + H * .6, X = W / 2 + dx * Math.cos(a) - dy * Math.sin(a), Y = -H * .6 + dx * Math.sin(a) + dy * Math.cos(a);
          pose(E[i], X, Y, hn8, ph + 90 + (D[i] - .5) * 12 + rot8);
          dd8 += (i ? 'L' : 'M') + X.toFixed(1) + ' ' + Y.toFixed(1);
        });
        th.setAttribute('d', 'M ' + (W * .02) + ' ' + (H * .04) + ' L' + dd8.slice(1) + ' L ' + (W * .98) + ' ' + (H * .04));
        var gx8 = hasM ? mx : .5 + .36 * Math.sin(t / 2900), gy8 = hasM ? my : .42 + .12 * Math.cos(t / 2100), fl = calme ? 0 : Math.sin(t / 83) * 1.2 + Math.sin(t / 31) * .8 + Math.sin(t / 197) * 2;
        fx += (gx8 - fx) * .07; fy += (gy8 - fy) * .07;
        st.style.setProperty('--fx', (fx * 100).toFixed(1) + '%'); st.style.setProperty('--fy', (fy * 100).toFixed(1) + '%'); st.style.setProperty('--fr', (30 + fl).toFixed(1) + '%');
      } else {
        var gw = W * .5, gH = gw * 1674 / 1902, mxp = gw * .47, myp = gH * .83, hn9 = Math.min(W * .036, 48), dd9 = '';
        var P0 = [mxp, myp], P1 = [W * .62, H * 1.02], P2 = [W * .8, H * .5], P3 = [W * .99, H * .32];
        function bz(u) { var v = 1 - u; return [v * v * v * P0[0] + 3 * v * v * u * P1[0] + 3 * v * u * u * P2[0] + u * u * u * P3[0], v * v * v * P0[1] + 3 * v * v * u * P1[1] + 3 * v * u * u * P2[1] + u * u * u * P3[1]]; }
        var spread = ease((k - .1) / .6);
        PP.forEach(function (p, i) {
          var u = .07 + .93 * (i / (N - 1)) * spread, a = bz(u), b = bz(Math.min(1, u + .01)), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, sc = .25 + .75 * ease((u - .04) / .25);
          pose(E[i], a[0], a[1], hn9 * sc, ang + (D[i] - .5) * 14, spread > .02 || i < 3 ? 1 : 0);
        });
        for (var j = 0; j <= 40; j++) { var b2 = bz(.07 + .93 * spread * j / 40); dd9 += (j ? 'L' : 'M') + b2[0].toFixed(1) + ' ' + b2[1].toFixed(1); }
        th.setAttribute('d', dd9);
        q1('.pa-h', c.w).style.opacity = ease((k - .45) / .3);
      }
    };
  }

  function boucle() { raf = requestAnimationFrame(function (now) { raf = 0; if (cur && cur.f && document.contains(cur.w)) { var r = cur.w.getBoundingClientRect(); if (r.bottom > -200 && r.top < innerHeight + 200) cur.f(now - t0); } boucle(); }); }
  window.TAOAParure = { pas: function (ms) { if (cur && cur.f) cur.f(ms); } };   /* pour les captures : avancer l'horloge à la main */

  function voir() { var p = q1('.nv .phr', host); if (p && !q1('.pa', p) && q1('svg', p)) monte(p); }
  new MutationObserver(function () { clearTimeout(tick); tick = setTimeout(voir, 60); }).observe(host, { childList: true, subtree: true });
  voir();
})();
