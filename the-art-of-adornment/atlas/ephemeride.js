/* The Art of Adornment · l'Atlas de la parure : LES DONNÉES SOUS LE GLOBE, 1er janvier 2027.
   Laura-Rachel : « plus pro, plus proche de la première version », « arrête avec les fioritures inutiles », « pas de kitch ». Une seule ligne, un seul corps, une seule encre, dans les lettres de la première version (Outfit). Ni dessin ni effet.
   ?ge=1 les cinq données · ?ge=2 les coordonnées et l'heure · ?ge=0 l'écriture du 24 décembre. Chargé après v21.js, dont il reprend la bande (window.V21AL). */
(function () {
  'use strict';
  var DEF = '0', m = location.search.match(/[?&]ge=([0-2])\b/), G = m ? m[1] : DEF, avant = window.V21AL;
  if (G === '0' || !avant || window.V21BG !== '1') return;
  var H = document.documentElement, INK = window.TAOA_ENCRE || '38,34,30';
  var TX = { fr: ['Soleil', 'Lune', ' %'], en: ['Sun', 'Moon', '%'], it: ['Sole', 'Luna', '%'], zh: ['太阳', '月亮', '%'] };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function z(x) { return (x < 10 ? '0' : '') + x; }
  function dms(v, p, n) { var a = Math.round(Math.abs(v) * 3600); return Math.floor(a / 3600) + '° ' + z(Math.floor(a / 60) % 60) + '′ ' + z(a % 60) + '″ ' + (v >= 0 ? p : n); }
  var A = '#atlas#atlas ', I = ':host(.imm) #atlas#atlas#atlas ', CSS =
    '.v21e{display:flex;justify-content:space-between;width:100%;color:rgb(' + INK + ');font:400 13px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.03em;white-space:nowrap}.v21e.g2{justify-content:flex-start;gap:28px;font-size:14px}' +
    '@media (min-width:760px){' + A + '.hl.alm{align-items:flex-start;padding-top:20px;box-sizing:border-box}' + A + '#stage .tools{bottom:' + (G === '1' ? 82 : 36) + 'px!important}' + I + '.hl.alm{padding:0}' + I + '#stage .tools{bottom:62px!important}:host(.imm) .v21e.v21e{flex-direction:column;align-items:flex-end;gap:14px}}' +
    '@media (max-width:759px){' + A + '.hl.alm{align-items:center}.v21e{flex-wrap:wrap;font-size:13.5px}.v21e.g1::before{content:"";order:1;width:100%;height:18px}.v21e.g1>:nth-child(n+4){order:2}.v21e.g2{justify-content:space-between;gap:0}}';
  window.V21AL = function (hl, d) {
    var An = window.Astronomy; if (!d.p || !An) return avant(hl, d);
    var lg = (H.lang || 'fr').slice(0, 2), t = TX[lg] || TX.en, sig = [d.p.k, d.h, d.ph, lg].join('|'); if (hl.dataset.v21 === sig && hl.firstChild) return; hl.dataset.v21 = sig;
    var r = hl.getRootNode(); if (r.getElementById && !r.getElementById('v21-eph')) { var s = document.createElement('style'); s.id = 'v21-eph'; s.textContent = CSS; r.appendChild(s); }
    var il = Math.round(An.Illumination('Moon', new Date()).phase_fraction * 100), L = [dms(d.p.lat, 'N', 'S'), dms(d.p.lon, 'E', lg === 'fr' || lg === 'it' ? 'O' : 'W'), esc(d.h)];
    if (G === '1') { if (d.rs[0] && d.rs[1]) L.push(t[0] + ' ' + esc(d.rs[0]) + ' – ' + esc(d.rs[1])); L.push(t[1] + ' ' + il + t[2]); }
    hl.innerHTML = '<div class="v21e g' + G + '"><span>' + L.join('</span><span>') + '</span></div>';
  };
})();
