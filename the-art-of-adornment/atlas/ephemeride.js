/* The Art of Adornment · l'Atlas de la parure : LES DONNÉES SOUS LE GLOBE, 1er janvier 2027.
   Laura-Rachel : « plus belle, plus design, plus scientifique » ; devant des cadrans : « non comme avant mais plus élégant » ; devant un trait d'or et des astres dessinés : « arrête avec les fioritures inutiles ».
   Rien que de l'écriture : les coordonnées, puis l'heure, le soleil et la lune en toutes lettres. Ni trait, ni dessin, ni italique.
   ?ge=1 la montre · ?ge=0 l'écriture du 24 décembre. Chargé après v21.js, dont il reprend la bande (window.V21AL). */
(function () {
  'use strict';
  var DEF = '0', m = location.search.match(/[?&]ge=([01])\b/), G = m ? m[1] : DEF, avant = window.V21AL;
  if (G === '0' || !avant || window.V21BG !== '1') return;
  var H = document.documentElement, INK = window.TAOA_ENCRE || '38,34,30';
  var SO = { fr: ['soleil de ', ' à '], en: ['sun from ', ' to '], it: ['sole dalle ', ' alle '], zh: ['日照 ', ' – '] };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dms(v, p, n) { var a = Math.round(Math.abs(v) * 3600), z = function (x) { return (x < 10 ? '0' : '') + x; }, c = v >= 0 ? p : n; return Math.floor(a / 3600) + '<b>°</b>\u2009' + z(Math.floor(a / 60) % 60) + '′\u2009' + z(a % 60) + '″' + (c ? '\u00a0' + c : ''); }
  var F = '"EB Garamond","Noto Serif SC",serif', A = '#atlas#atlas ', I = ':host(.imm) #atlas#atlas#atlas ', CSS =
    '.v21e{width:100%;color:rgb(' + INK + ');font:400 16px/1 ' + F + ';font-variant-numeric:lining-nums;white-space:nowrap}.v21e>div{display:flex;align-items:baseline}.v21e .c{gap:34px;font:400 25px/1 "Libre Caslon Display",' + F + ';letter-spacing:.02em}.v21e b{font:400 .95em/1 "EB Garamond",serif}.v21e .l{justify-content:space-between;margin-top:14px}' +
    '@media (min-width:760px){' + A + '#stage .tools{bottom:33px!important}' +
      I + '#stage .tools{bottom:62px!important}:host(.imm) .v21e>div{flex-direction:column;align-items:flex-end;gap:13px}:host(.imm) .v21e .c{font-size:23px}}' +
    '@media (max-width:759px){' + A + '.hl.alm{height:104px}' + A + '#stage .hlw{bottom:24px!important}' + A + '#stage{margin-bottom:24px}' + A + '#stage .tools,' + A + '#mp-czb{bottom:-24px!important}.v21e .c{font-size:22px;justify-content:space-between;gap:0}.v21e .l{flex-wrap:wrap;gap:11px 0;font-size:15px;margin-top:13px}.v21e .l>:first-child{width:100%}.zh .v21e .c{font-size:18px;letter-spacing:0}}@media (max-width:335px){.v21e .l{font-size:13.5px}.v21e .c{font-size:20px}}';
  window.V21AL = function (hl, d) {
    if (!d.p) return avant(hl, d);
    var lg = (H.lang || 'fr').slice(0, 2), zh = lg === 'zh', so = SO[lg] || SO.en, sig = [d.p.k, d.h, d.ph, lg].join('|'); if (hl.dataset.v21 === sig && hl.firstChild) return; hl.dataset.v21 = sig;
    var r = hl.getRootNode(); if (r.getElementById && !r.getElementById('v21-eph')) { var s = document.createElement('style'); s.id = 'v21-eph'; s.textContent = CSS; r.appendChild(s); }
    var la = zh ? (d.p.lat >= 0 ? '北纬 ' : '南纬 ') + dms(d.p.lat, '', '') : dms(d.p.lat, 'N', 'S'), lo = zh ? (d.p.lon >= 0 ? '东经 ' : '西经 ') + dms(d.p.lon, '', '') : dms(d.p.lon, 'E', lg === 'fr' || lg === 'it' ? 'O' : 'W');
    hl.innerHTML = '<div class="v21e"><div class="c"><span>' + la + '</span><span>' + lo + '</span></div><div class="l"><span>' + esc(d.h) + (zh ? '，' : ', ') + esc(d.sl) + '</span>' +
      (d.rs[0] && d.rs[1] ? '<span>' + so[0] + esc(d.rs[0]) + so[1] + esc(d.rs[1]) + '</span>' : '') + '<span>' + esc(d.ph.toLowerCase()) + '</span></div></div>';
  };
})();
