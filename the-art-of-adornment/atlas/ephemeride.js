/* The Art of Adornment · l'Atlas de la parure : LES DONNÉES DANS LA COURBE DU GLOBE, 1er janvier 2027.
   Laura-Rachel, après cinq bandeaux redessinés sous le globe : « non tout est laid ». Plus de bandeau ni de filets : les coordonnées, l'heure, le soleil et la lune sont écrits en arc autour du bas de la terre, comme les lettres d'une mappemonde.
   Les étoiles et les astres s'en écartent (globe-ciel.js lit window.V21ARC). En vue de près, en immersion et quand la terre est agrandie, la bande du 24 décembre revient.
   ?ge=1 le montre. Chargé après v21.js, dont il reprend la bande (window.V21AL). */
(function () {
  'use strict';
  var DEF = '0', m = location.search.match(/[?&]ge=([01])\b/), G = m ? m[1] : DEF, avant = window.V21AL;
  if (G === '0' || !avant || window.V21BG !== '1') return;
  var H = document.documentElement, INK = window.TAOA_ENCRE || '38,34,30', NS = 'http://www.w3.org/2000/svg', D = null, HL = null, svg = null, vu = '';
  var SO = { fr: ['soleil de ', ' à '], en: ['sun from ', ' to '], it: ['sole dalle ', ' alle '], zh: ['日照 ', ' – '] };
  var F = '"EB Garamond","Noto Serif SC",serif', CSS = '#v21arc{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:4;opacity:0;transition:opacity .5s}.arc #v21arc{opacity:1}#v21arc text{fill:rgb(' + INK + ');text-anchor:middle;font-variant-numeric:lining-nums}#v21arc .a1{font-family:"Libre Caslon Display",' + F + '}#v21arc .a2{font-family:' + F + '}' +
    '#atlas#atlas .arc .hlw .hl.alm{border-color:transparent!important;opacity:0}@media (prefers-reduced-motion:reduce){#v21arc{transition:none}}';
  function z(x) { return (x < 10 ? '0' : '') + x; }
  function dms(v, p, n) { var a = Math.round(Math.abs(v) * 3600); return Math.floor(a / 3600) + '° ' + z(Math.floor(a / 60) % 60) + '′ ' + z(a % 60) + '″ ' + (v >= 0 ? p : n); }
  function lignes(tel) {
    var d = D, lg = (H.lang || 'fr').slice(0, 2), zh = lg === 'zh', so = SO[lg] || SO.en, E = '\u2003';
    var co = dms(d.p.lat, 'N', 'S') + E + dms(d.p.lon, 'E', lg === 'fr' || lg === 'it' ? 'O' : 'W'), he = d.h + (zh ? '，' : ', ') + d.sl, sl = d.rs[0] && d.rs[1] ? so[0] + d.rs[0] + so[1] + d.rs[1] : '', lu = d.ph.toLowerCase();
    return tel ? [co, he, sl + E + lu] : [co, he + E + sl + E + lu];
  }
  function trace() {
    if (!D || !HL || !HL.isConnected) return; var st = HL.closest('#stage'), at = HL.closest('#atlas'), s = window.__state ? window.__state() : { zoom: 1 }, W = st.clientWidth, h = st.clientHeight; if (!W) return;
    var tel = innerWidth < 760, ok = !window.__IMM && !(at && at.dataset.cz) && s.zoom < 1.1; st.classList.toggle('arc', ok);
    var R = window.V21R(W, h), cx = W * (W < 600 ? .5 : .54), cy = h * .48, c = tel ? [19, 15, 15] : [27, 16], r = tel ? [R + 67, R + 93, R + 117] : [R + 93, R + 121];
    window.V21ARC = ok ? { a: r[0] - c[0], b: r[r.length - 1] + 8, s: tel ? .95 : .9 } : null;
    var L = lignes(tel), k = [W, h, R, L.join()].join('|'); if (k === vu && svg && svg.isConnected) return; vu = k;
    if (!svg || !svg.isConnected) { svg = document.createElementNS(NS, 'svg'); svg.id = 'v21arc'; svg.setAttribute('aria-hidden', 'true'); st.appendChild(svg); }
    svg.textContent = ''; L.forEach(function (t, i) {
      var p = document.createElementNS(NS, 'path'), x = document.createElementNS(NS, 'text'), q = document.createElementNS(NS, 'textPath'), q0 = r[i];
      p.id = 'v21a' + i; p.setAttribute('fill', 'none'); p.setAttribute('d', 'M' + (cx - q0) + ' ' + cy + 'A' + q0 + ' ' + q0 + ' 0 0 0 ' + (cx + q0) + ' ' + cy);
      x.setAttribute('class', i ? 'a2' : 'a1'); x.setAttribute('font-size', c[i]); x.setAttribute('letter-spacing', i ? '.03em' : '.07em'); q.setAttribute('href', '#v21a' + i); q.setAttribute('startOffset', '50%'); t.split('°').forEach(function (b, j) { if (j) { var o = document.createElementNS(NS, 'tspan'); o.setAttribute('font-family', 'EB Garamond'); o.textContent = '°'; q.appendChild(o); } q.appendChild(document.createTextNode(b)); }); x.appendChild(q); svg.appendChild(p); svg.appendChild(x);
    });
  }
  setInterval(trace, 200);
  window.V21AL = function (hl, d) {
    avant(hl, d); if (!d.p) return; D = d; HL = hl;
    var r = hl.getRootNode(); if (r.getElementById && !r.getElementById('v21-eph')) { var s = document.createElement('style'); s.id = 'v21-eph'; s.textContent = CSS; r.appendChild(s); } trace();
  };
})();
