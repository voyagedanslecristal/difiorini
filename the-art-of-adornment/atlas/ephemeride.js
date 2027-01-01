/* The Art of Adornment · l'Atlas de la parure : LES DONNÉES SOUS LE GLOBE, 1er janvier 2027.
   Laura-Rachel : « plus belle, plus design, plus scientifique » ; cadrans refusés ; « arrête avec les fioritures inutiles » ; « il faut que cela ait l'air plus pro, plus proche de la première version mais en plus professionnel impressionnant ».
   Un relevé, dans les lettres de la première version (Outfit) : quatre mesures, chacune sous son intitulé, l'heure à la seconde, la hauteur du soleil, la part éclairée de la lune. Tout vient de globe-astro.js, pour le lieu et l'instant.
   ?ge=1 le montre · ?ge=0 l'écriture du 24 décembre. Chargé après v21.js, dont il reprend la bande (window.V21AL). */
(function () {
  'use strict';
  var DEF = '0', m = location.search.match(/[?&]ge=([01])\b/), G = m ? m[1] : DEF, avant = window.V21AL;
  if (G === '0' || !avant || window.V21BG !== '1') return;
  var H = document.documentElement, INK = window.TAOA_ENCRE || '38,34,30';
  var TX = {
    fr: { t: ['Position', 'Heure', 'Soleil', 'Lune'], sur: '° sur l’horizon', sous: '° sous l’horizon', lu: ' % éclairée' },
    en: { t: ['Position', 'Time', 'Sun', 'Moon'], sur: '° above horizon', sous: '° below horizon', lu: '% illuminated' },
    it: { t: ['Posizione', 'Ora', 'Sole', 'Luna'], sur: '° sull’orizzonte', sous: '° sotto l’orizzonte', lu: '% illuminata' },
    zh: { t: ['位置', '时间', '太阳', '月亮'], sur: '° 地平线上', sous: '° 地平线下', lu: '% 亮面' } };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function z(x) { return (x < 10 ? '0' : '') + x; }
  function dms(v, p, n) { var a = Math.round(Math.abs(v) * 3600); return Math.floor(a / 3600) + '° ' + z(Math.floor(a / 60) % 60) + '′ ' + z(a % 60) + '″ ' + (v >= 0 ? p : n); }
  /* l'écart du lieu au temps universel, en minutes */
  function ecart(tz) { var n = new Date(), o = {}; new Intl.DateTimeFormat('en-GB', { year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23', timeZone: tz }).formatToParts(n).forEach(function (x) { o[x.type] = +x.value; }); return Math.round((Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute, o.second) - n) / 6e4); }
  function utc(e) { var a = Math.abs(e); return 'UTC ' + (e < 0 ? '−' : '+') + Math.floor(a / 60) + (a % 60 ? ':' + z(a % 60) : ''); }
  function chiffres(s) { return s.replace(/\d/g, '<u>$&</u>'); }                       /* chaque chiffre dans la même largeur : les secondes ne font pas trembler la ligne */
  function montre(e) { var d = new Date(Date.now() + e * 6e4); return z(d.getUTCHours()) + ':' + z(d.getUTCMinutes()) + ':' + z(d.getUTCSeconds()); }
  var F = 'Outfit,"Noto Serif SC",sans-serif', A = '#atlas#atlas ', I = ':host(.imm) #atlas#atlas#atlas ', CSS =
    '.v21e{display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;width:100%;color:rgb(' + INK + ');font:400 14.5px/1 ' + F + ';letter-spacing:.02em;white-space:nowrap}.v21e>div{display:grid;gap:9px;align-content:start}.v21e u{display:inline-block;width:.6em;text-align:center;text-decoration:none}' +
    '.v21e .t{font-size:10px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:#7C5E2C;margin-bottom:4px}.v21e .t em{font-style:normal;letter-spacing:.08em;margin-left:.7em}.zh .v21e .t{font-size:12px}.v21e>div>:nth-child(2),.v21e>div:first-child>:nth-child(3){font-weight:500}.v21e>div+div>:nth-child(3){color:#5E554C}' +
    '@media (min-width:760px){' + A + '.hl.alm{height:98px}' + A + '#stage .hlw{bottom:-18px!important}' + A + '#stage{margin-bottom:18px}' + A + '#stage .tools{bottom:82px!important}' +
      I + '.hl.alm{height:auto!important}' + I + '#stage{margin-bottom:0!important}' + I + '#stage .hlw{bottom:120px!important}' + I + '#stage .tools{bottom:62px!important}:host(.imm) .v21e{display:flex;flex-direction:column;gap:20px;width:auto}:host(.imm) .v21e>div{justify-items:end}}@media (min-width:760px) and (max-height:640px){:host(.imm) .v21e{gap:13px;font-size:13px}:host(.imm) .v21e>div{gap:6px}:host(.imm) .v21e .t{margin:0}}' +
    '@media (max-width:759px){' + A + '.hl.alm{height:168px}' + A + '#stage .hlw{bottom:-40px!important}' + A + '#stage{margin-bottom:88px}' + A + '#stage .tools,' + A + '#mp-czb{bottom:-88px!important}.v21e{grid-template-columns:1fr auto;gap:24px 16px}}@media (max-width:335px){.v21e{font-size:13.5px}}';
  var E = 0, cadran = null;
  function bat() { if (cadran && cadran.isConnected) { var t = montre(E); if (cadran.__t !== t) { cadran.__t = t; cadran.innerHTML = chiffres(t); } } setTimeout(bat, 1005 - Date.now() % 1000); }
  bat();
  window.V21AL = function (hl, d) {
    var An = window.Astronomy; if (!d.p || !An) return avant(hl, d);
    var lg = (H.lang || 'fr').slice(0, 2), t = TX[lg] || TX.en, sig = [d.p.k, Math.floor(Date.now() / 6e4), d.ph, lg].join('|'); if (hl.dataset.v21 === sig && hl.firstChild) return;
    var e, alt, il; try { var n = new Date(), ob = new An.Observer(d.p.lat, d.p.lon, 0), q = An.Equator('Sun', n, ob, true, true); alt = An.Horizon(n, ob, q.ra, q.dec, 'normal').altitude; il = Math.round(An.Illumination('Moon', n).phase_fraction * 100); e = ecart(d.tz); } catch (x) { return avant(hl, d); }
    hl.dataset.v21 = sig; E = e;
    var r = hl.getRootNode(); if (r.getElementById && !r.getElementById('v21-eph')) { var s = document.createElement('style'); s.id = 'v21-eph'; s.textContent = CSS; r.appendChild(s); }
    var ph = d.ph.toLowerCase(); if (ph.length > 14) ph = ph.replace(/^lun[ae] /, '').replace(/ (de lune|di luna|moon)$/, '');
    var dec = Math.abs(alt).toFixed(1); if (lg === 'fr' || lg === 'it') dec = dec.replace('.', ',');
    function bloc(i, sup, a, b) { return '<div><span class="t">' + t.t[i] + (sup ? '<em>' + sup + '</em>' : '') + '</span><span>' + a + '</span><span>' + b + '</span></div>'; }
    hl.innerHTML = '<div class="v21e">' + bloc(0, '', dms(d.p.lat, 'N', 'S'), dms(d.p.lon, 'E', lg === 'fr' || lg === 'it' ? 'O' : 'W')) + bloc(1, utc(e), '<span class="m">' + chiffres(montre(e)) + '</span>', esc(d.sl)) +
      bloc(2, '', d.rs[0] && d.rs[1] ? esc(d.rs[0]) + ' – ' + esc(d.rs[1]) : '', dec + (alt >= 0 ? t.sur : t.sous)) + bloc(3, '', il + t.lu, esc(ph)) + '</div>';
    cadran = hl.querySelector('.m');
  };
})();
