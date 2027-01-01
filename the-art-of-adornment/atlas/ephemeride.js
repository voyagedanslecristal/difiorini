/* The Art of Adornment · l'Atlas de la parure : LES DONNÉES SOUS LE GLOBE, 1er janvier 2027.
   Laura-Rachel : « les données géolocalisation peux-tu les faire apparaître de façon plus belle, plus design, plus scientifique ? », puis, devant des cadrans et des règles graduées : « non comme avant mais plus élégant ».
   Mêmes données, même bande, même hauteur qu'au 24 décembre ; seule l'écriture change : chiffres en Caslon, traits d'un demi-pixel, petite lune photographiée (NASA, GSFC, Arizona State University, domaine public).
   ?ge=1 la montre · ?ge=0 l'écriture du 24 décembre. Chargé après v21.js, dont il reprend la bande (window.V21AL). */
(function () {
  'use strict';
  var DEF = '0', m = location.search.match(/[?&]ge=([01])\b/), G = m ? m[1] : DEF, avant = window.V21AL;
  if (G === '0' || !avant || window.V21BG !== '1') return;
  var H = document.documentElement, INK = window.TAOA_ENCRE || '38,34,30', BASE = new URL('.', document.currentScript.src).href;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dms(v, p, n) { var a = Math.round(Math.abs(v) * 3600), z = function (x) { return (x < 10 ? '0' : '') + x; }; return Math.floor(a / 3600) + '<i class="g">°</i>\u2009' + z(Math.floor(a / 60) % 60) + '′\u2009' + z(a % 60) + '″' + (v >= 0 ? p : n).replace(/^(.)/, '\u00a0$1'); }
  var SOL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.6" fill="none" stroke="#A8843F" stroke-width=".6"/><circle cx="12" cy="12" r="4.2" fill="#C9A045"/></svg>';
  function lune(ph) {
    var a = ph * Math.PI / 180, k = Math.cos(a), cr = ph < 180, r = 10.6, d = 'M12 1.4A' + r + ' ' + r + ' 0 0 ' + (cr ? 1 : 0) + ' 12 22.6A' + (Math.abs(k) * r).toFixed(2) + ' ' + r + ' 0 0 ' + ((k > 0) === cr ? 0 : 1) + ' 12 1.4Z', im = '<image href="' + BASE + 'lune.webp" x="1.4" y="1.4" width="21.2" height="21.2"';
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="ecl"><path d="' + d + '"/></clipPath></defs><circle cx="12" cy="12" r="10.6" fill="#57514B"/><g clip-path="url(#ecl)"><circle cx="12" cy="12" r="10.6" fill="#F3ECDD"/>' + im + ' opacity=".8"/></g><circle cx="12" cy="12" r="10.6" fill="none" stroke="#A8843F" stroke-width=".6"/></svg>';
  }
  var F = '"EB Garamond","Noto Serif SC",serif', T = '@media (max-width:759px){', CSS =
    '.v21e{display:grid;align-items:center;color:rgb(' + INK + ');font:400 17px/1 ' + F + ';font-variant-numeric:lining-nums}.v21e>span{display:flex;align-items:center;white-space:nowrap}.v21e svg{width:20px!important;height:20px!important;margin-right:12px}.v21e .n{font:400 19px/1 "Libre Caslon Display",' + F + ';letter-spacing:.035em}.v21e .g{font:400 .95em/1 "EB Garamond",serif;margin-right:-.16em}.v21e .i{font-style:italic}.v21e .d{color:#5E554C}.zh .v21e .i{font-style:normal}' +
    '.v21e .f{width:20px;height:0;border-top:.5px solid #94692A;margin:0 11px}@keyframes v21o{from{opacity:0}to{opacity:1}}.v21e.nv{animation:v21o .9s ease both}@media (prefers-reduced-motion:reduce){.v21e.nv{animation:none}}' +
    '.v21e.g1{grid-template-columns:auto auto;gap:14px 21px}.v21e.g1>span:nth-child(even){padding-left:21px;height:22px;position:relative}.v21e.g1>span:nth-child(2)::before{content:"";position:absolute;left:0;top:-1px;height:60px;border-left:.5px solid rgba(148,105,42,.55)}' +
    T + '.v21e.g1{width:100%;font-size:15.5px;gap:13px 8px;justify-content:space-between}.v21e.g1>span:nth-child(even){padding:0}.v21e.g1>span:nth-child(2)::before{display:none}.zh .v21e.g1 .n{font-size:14px;letter-spacing:0}.zh .v21e .f{width:6px;margin:0 5px}.v21e.g1 svg{width:18px!important;height:18px!important;margin-right:8px}.v21e.g1 .n{font-size:15.5px;letter-spacing:.015em}.v21e .f{width:11px;margin:0 7px}}' +
    '@media (min-width:760px){:host(.imm) .v21e.v21e{display:flex;flex-direction:column;align-items:flex-end;gap:15px;height:auto}:host(.imm) .v21e.v21e>span{padding:0;height:auto}:host(.imm) .v21e.g1>span::before{display:none}:host(.imm) .v21e .n{font-size:17px}:host(.imm) .v21e .f{width:12px;margin:0 9px}}';
  window.V21AL = function (hl, d) {
    if (!d.p || d.fi == null) return avant(hl, d);
    var lg = (H.lang || 'fr').slice(0, 2), zh = lg === 'zh', sig = [d.p.k, d.h, d.ph, lg].join('|'); if (hl.dataset.v21 === sig && hl.firstChild) return; hl.dataset.v21 = sig;
    var r = hl.getRootNode(); if (r.getElementById && !r.getElementById('v21-eph')) { var s = document.createElement('style'); s.id = 'v21-eph'; s.textContent = CSS; r.appendChild(s); }
    var nv = hl.dataset.lieu !== d.n; hl.dataset.lieu = d.n;
    var la = zh ? (d.p.lat >= 0 ? '北纬 ' : '南纬 ') + dms(d.p.lat, '', '') : dms(d.p.lat, 'N', 'S'), lo = zh ? (d.p.lon >= 0 ? '东经 ' : '西经 ') + dms(d.p.lon, '', '') : dms(d.p.lon, 'E', lg === 'fr' || lg === 'it' ? 'O' : 'W');
    var ok = d.rs[0] && d.rs[1], rs = ok ? esc(d.rs[0]) + ' – ' + esc(d.rs[1]) : '', ph = d.ph.toLowerCase(); if (ph.length > 14) ph = ph.replace(/^lun[ae] /, '').replace(/ (de lune|di luna|moon)$/, '');
    hl.innerHTML = '<div class="v21e g1' + (nv ? ' nv' : '') + '">' + 
      '<span class="n"><span>' + la + '</span><i class="f"></i><span>' + lo + '</span></span><span>' + (ok ? SOL + '<span>' + rs + '</span>' : '') + '</span><span class="i">' + esc(d.h) + (zh ? '，' : ', ') + esc(d.sl) + '</span><span>' + lune(d.fi) + '<span class="i">' + esc(ph) + '</span></span>' + '</div>';
  };
})();
