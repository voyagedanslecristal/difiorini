/* The Art of Adornment · l'Atlas de la parure : LES DONNÉES SOUS LE GLOBE, 1er janvier 2027.
   Laura-Rachel : « les données géolocalisation peux-tu les faire apparaître de façon plus belle, plus design, plus scientifique ? », puis, devant des cadrans et des règles graduées : « non comme avant mais plus élégant ».
   Mêmes données, même bande, même hauteur qu'au 24 décembre ; seule l'écriture change : chiffres en Caslon, traits d'un demi-pixel, petite lune photographiée (NASA, GSFC, Arizona State University, domaine public).
   ?ge=1 d'un bord à l'autre de la bande · ?ge=2 centrées sous la terre · ?ge=0 l'écriture du 24 décembre. Chargé après v21.js, dont il reprend la bande (window.V21AL). */
(function () {
  'use strict';
  var DEF = '0', m = location.search.match(/[?&]ge=([0-2])\b/), G = m ? m[1] : DEF, avant = window.V21AL;
  if (G === '0' || !avant || window.V21BG !== '1') return;
  var H = document.documentElement, INK = window.TAOA_ENCRE || '38,34,30', BASE = new URL('.', document.currentScript.src).href;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dms(v, p, n) { var a = Math.round(Math.abs(v) * 3600), z = function (x) { return (x < 10 ? '0' : '') + x; }; return Math.floor(a / 3600) + '<i class="g">°</i>\u2009' + z(Math.floor(a / 60) % 60) + '′\u2009' + z(a % 60) + '″' + (v >= 0 ? p : n).replace(/^(.)/, '\u00a0$1'); }
  var SOL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.6" fill="none" stroke="#A8843F" stroke-width=".6"/><circle cx="12" cy="12" r="4.2" fill="#C9A045"/></svg>';
  function lune(ph) {
    var a = ph * Math.PI / 180, k = Math.cos(a), cr = ph < 180, r = 10.6, d = 'M12 1.4A' + r + ' ' + r + ' 0 0 ' + (cr ? 1 : 0) + ' 12 22.6A' + (Math.abs(k) * r).toFixed(2) + ' ' + r + ' 0 0 ' + ((k > 0) === cr ? 0 : 1) + ' 12 1.4Z', im = '<image href="' + BASE + 'lune.webp" x="1.4" y="1.4" width="21.2" height="21.2"';
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="ecl"><path d="' + d + '"/></clipPath></defs><circle cx="12" cy="12" r="10.6" fill="#57514B"/><g clip-path="url(#ecl)"><circle cx="12" cy="12" r="10.6" fill="#F3ECDD"/>' + im + ' opacity=".8"/></g><circle cx="12" cy="12" r="10.6" fill="none" stroke="#A8843F" stroke-width=".6"/></svg>';
  }
  /* 17 h 39 : « fais encore plus beau élégant » : les coordonnées en grand, un long filet entre elles ; l'heure, le soleil et la lune en une seule ligne dessous ; les signes − et + au-dessus du filet */
  var F = '"EB Garamond","Noto Serif SC",serif', A = '#atlas#atlas ', I = ':host(.imm) #atlas#atlas#atlas ', CSS =
    '.v21e{width:100%;color:rgb(' + INK + ');font:400 16px/1 ' + F + ';font-variant-numeric:lining-nums}.v21e>div{display:flex;align-items:center;justify-content:space-between;white-space:nowrap}.v21e span{display:block}.v21e .n{font:400 30px/1 "Libre Caslon Display",' + F + ';letter-spacing:.03em}.v21e .g{font:400 .95em/1 "EB Garamond",serif;margin-right:0}.v21e .f{flex:1;height:0;border-top:.5px solid #94692A;margin:0 22px}' +
    '.v21e .l{margin-top:17px}.v21e .l>span{display:flex;align-items:center}.v21e .l svg{width:16px!important;height:16px!important;margin-right:9px;flex:none}.v21e .i{font-style:italic}.zh .v21e .i{font-style:normal}' +
    '@keyframes v21o{from{opacity:0}to{opacity:1}}.v21e.nv{animation:v21o .9s ease both}@media (prefers-reduced-motion:reduce){.v21e.nv{animation:none}}' +
    /* ?ge=2 : centrées sous la terre, comme la légende d'une planche */
    (G === '2' ? '.v21e{padding-left:8%;box-sizing:border-box}.v21e>div{justify-content:center}.v21e .n{font-size:27px}.v21e .f{flex:none;width:44px;margin:0 20px}.v21e .l>span+span{margin-left:30px}' : '') +
    '@media (min-width:760px){' + A + '.hl.alm{height:96px}' + A + '#stage .hlw{bottom:-16px!important}' + A + '#stage{margin-bottom:16px}' + A + '#stage .tools{bottom:84px!important}' +
      I + '.hl.alm{height:auto!important}' + I + '#stage{margin-bottom:0!important}' + I + '#stage .hlw{bottom:120px!important}' + I + '#stage .tools{bottom:62px!important}:host(.imm) .v21e{padding:0;width:auto}:host(.imm) .v21e>div{flex-direction:column;align-items:flex-end;gap:13px}:host(.imm) .v21e .n{font-size:24px}:host(.imm) .v21e .f{display:none}:host(.imm) .v21e .l>span+span{margin:0}}' +
    /* téléphone : trois lignes centrées, la bande prend vingt-huit points de plus */
    '@media (max-width:759px){' + A + '.hl.alm{height:112px}' + A + '#stage .hlw{bottom:16px!important}' + A + '#stage{margin-bottom:32px}' + A + '#stage .tools,' + A + '#mp-czb{bottom:-32px!important}.v21e{padding:0}.v21e .n{font-size:23px;letter-spacing:.02em}.v21e .f{margin:0 12px}.v21e .l{flex-wrap:wrap;gap:12px 0;margin-top:14px;font-size:15.5px}.v21e .l>span+span{margin-left:0}.v21e .l>span:first-child{width:100%;justify-content:center}.v21e .l{justify-content:center}.v21e .l>span:last-child{margin-left:26px}.zh .v21e .n{font-size:18px;letter-spacing:0}}';
  window.V21AL = function (hl, d) {
    if (!d.p || d.fi == null) return avant(hl, d);
    var lg = (H.lang || 'fr').slice(0, 2), zh = lg === 'zh', sig = [d.p.k, d.h, d.ph, lg].join('|'); if (hl.dataset.v21 === sig && hl.firstChild) return; hl.dataset.v21 = sig;
    var r = hl.getRootNode(); if (r.getElementById && !r.getElementById('v21-eph')) { var s = document.createElement('style'); s.id = 'v21-eph'; s.textContent = CSS; r.appendChild(s); }
    var nv = hl.dataset.lieu !== d.n; hl.dataset.lieu = d.n;
    var la = zh ? (d.p.lat >= 0 ? '北纬 ' : '南纬 ') + dms(d.p.lat, '', '') : dms(d.p.lat, 'N', 'S'), lo = zh ? (d.p.lon >= 0 ? '东经 ' : '西经 ') + dms(d.p.lon, '', '') : dms(d.p.lon, 'E', lg === 'fr' || lg === 'it' ? 'O' : 'W');
    var ok = d.rs[0] && d.rs[1], rs = ok ? esc(d.rs[0]) + ' – ' + esc(d.rs[1]) : '', ph = d.ph.toLowerCase(); if (ph.length > 14) ph = ph.replace(/^lun[ae] /, '').replace(/ (de lune|di luna|moon)$/, '');
    hl.innerHTML = '<div class="v21e' + (nv ? ' nv' : '') + '"><div class="c"><span class="n">' + la + '</span><i class="f"></i><span class="n">' + lo + '</span></div><div class="l"><span class="i">' + esc(d.h) + (zh ? '，' : ', ') + esc(d.sl) + '</span>' + (ok ? '<span>' + SOL + rs + '</span>' : '') + '<span class="i">' + lune(d.fi) + esc(ph) + '</span></div></div>';
  };
})();
