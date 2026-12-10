/* Perspectives — page « quotidien de référence » du site Di Fiorini.
   Module autonome : window.DFPerspectives.mount(el, { lang, onNav }) / setLang(lang) / unmount().
   Les essais sont lus dans perspectives-<langue>.txt (repli sur le français). */
(function () {
  'use strict';

  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
  var RUB = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  var LAYOUT = { lead: 'public-luxury', cards: ['lab-grown', 'trust'], opinion: ['gold', 'icon', 'self-purchase'], band: 'purpose', bandAfter: 'markets' };
  var BASE = '/perspectives';

  var UI = {
    en: { name: 'Perspectives', tag: '{ thoughts on luxury markets }', front: 'Front page', rub: { heritage: 'Heritage', diamonds: 'Diamonds', markets: 'Markets', maisons: 'Maisons', clients: 'Clients' }, opinion: 'Opinion', sections: 'Sections', archive: 'Arch·ive', all: 'all essays', cont: 'Continue reading', same: 'In the same section', refs: 'References', min: 'min', paris: 'Written in Paris', essay: 'Essay', prev: 'Previous', next: 'Next', site: ['About', 'Creative Direction', 'Research', 'Writing'], contact: 'Contact', email: 'Email', months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
    fr: { name: 'Perspectives', tag: '{ réflexions sur les marchés du luxe }', front: 'À la une', rub: { heritage: 'Patrimoine', diamonds: 'Diamants', markets: 'Marchés', maisons: 'Maisons', clients: 'Clients' }, opinion: 'Opinion', sections: 'Rubriques', archive: 'Arch·ives', all: 'tous les essais', cont: 'Lire la suite', same: 'Dans la même rubrique', refs: 'Références', min: 'min', paris: 'Écrit à Paris', essay: 'Essai', prev: 'Précédent', next: 'Suivant', site: ['À propos', 'Direction créative', 'Recherche', 'Écriture'], contact: 'Contact', email: 'Courriel', months: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juill.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'] },
    it: { name: 'Prospettive', tag: '{ riflessioni sui mercati del lusso }', front: 'Prima pagina', rub: { heritage: 'Patrimonio', diamonds: 'Diamanti', markets: 'Mercati', maisons: 'Maison', clients: 'Clienti' }, opinion: 'Opinione', sections: 'Sezioni', archive: 'Arch·ivio', all: 'tutti i saggi', cont: 'Continua a leggere', same: 'Nella stessa sezione', refs: 'Riferimenti', min: 'min', paris: 'Scritto a Parigi', essay: 'Saggio', prev: 'Precedente', next: 'Successivo', site: ['Profilo', 'Direzione creativa', 'Ricerca', 'Scrittura'], contact: 'Contatti', email: 'Email', months: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'] },
    zh: { name: '视角', tag: '{ 奢侈品市场随想 }', front: '头版', rub: { heritage: '传承', diamonds: '钻石', markets: '市场', maisons: '世家', clients: '客户' }, opinion: '观点', sections: '栏目', archive: '存档', all: '全部文章', cont: '继续阅读', same: '同一栏目', refs: '参考文献', min: '分钟', paris: '写于巴黎', essay: '随笔', prev: '上一篇', next: '下一篇', site: ['关于', '创意指导', '研究', '写作'], contact: '联系', email: '邮箱', months: null }
  };
  var SITE = [['Profile', '/'], ['Direction', '/creative-direction'], ['Research', '/research'], ['Writing', '/writing']];

  var CSS = [
    '.pv{padding:calc(var(--pv-top,96px) + 26px) 0 70px;font-family:Outfit,sans-serif}',
    '.pv *,.pv *::before,.pv *::after{box-sizing:border-box}',
    '.pv a{color:inherit;text-decoration:none}',
    'html body.pv-on:not(.mm-open) nav.glass-nav,html body.pv-on:not(.mm-open) nav.glass-nav.nav-scrolled{background:rgba(5,9,19,.93)!important}',
    '@media (min-width:721px){body.pv-on .float-ui .float-box{border-color:#c9a45e!important}body.pv-on .float-ui .float-btn{color:#c9a45e!important}}',
    ".pv-sh{--bg:#F6F3EC;--mat:#E7E2D7;--ink:#26221E;--dim:#62584E;--ac:#A12C1C;--hr:rgba(38,34,30,.34);--band:#8E2B1F;--bi:#F3ECDD;--df:'Libre Caslon Display';--k:.98;--b:1px solid var(--ink);--h:.5px solid var(--hr);position:relative;width:680px;margin:0 auto;padding:5px;background:var(--bg);color:var(--ink);font-family:'EB Garamond','Noto Serif SC','Songti SC',serif;font-size:16px;line-height:1.5;font-feature-settings:'onum' 1;text-align:left}",
    ".pv-gn{position:absolute;inset:0;pointer-events:none;opacity:.26;mix-blend-mode:multiply;z-index:3;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .28 0 0 0 0 .2 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E\")}",
    '.pv-fr{position:relative;border:var(--b);box-shadow:0 0 0 3px var(--bg),0 0 0 4px var(--ink);min-height:420px}',
    '.pv-ct{padding:0 30px 24px}',
    '.pv-cap{font-family:Outfit,sans-serif;font-size:11px;line-height:1.3;letter-spacing:1.6px;font-weight:400;text-transform:uppercase;font-feature-settings:normal}',
    '.pv-lt{font-weight:300}.pv-dim{color:var(--dim)}.pv-r{color:var(--ac)}',
    ".pv-hl{font-family:var(--df),'EB Garamond','Noto Serif SC',serif;font-weight:400;line-height:1.14;letter-spacing:-.2px;text-wrap:balance}",
    '.pv-hv{display:block}.pv-hv:hover .pv-hl{text-decoration:underline;text-decoration-thickness:.5px;text-underline-offset:3px}',
    '.pv-sf{color:var(--dim);font-size:15.5px;line-height:1.5;margin-top:8px}',
    ".pv-sl{font-family:'EB Garamond','Noto Serif SC',serif;font-style:italic;font-size:18px;line-height:1.1;letter-spacing:0;text-transform:none;font-feature-settings:'onum' 1}",
    '.pv-sec{display:flex;justify-content:space-between;align-items:baseline;padding-top:10px;border-top:3px double var(--ink);scroll-margin-top:calc(var(--navh,96px) + 16px)}',
    '.pv-sq{display:inline-block;flex:none;width:5px;height:5px;background:var(--ac);margin-right:8px;vertical-align:1px;transform:rotate(45deg)}',
    ".pv-nm{font-family:'EB Garamond',serif;font-size:12px;line-height:1.5;letter-spacing:1.5px;min-width:22px;padding-top:4px;color:var(--dim);font-feature-settings:normal}",
    /* manchette */
    '.pv-mh{text-align:center;padding:38px 0 30px}',
    ".pv-np{display:block;font-family:var(--df),'EB Garamond','Noto Serif SC',serif;font-size:43px;line-height:1;letter-spacing:8px;padding-left:8px;text-transform:uppercase}",
    '.pv-tg{font-style:italic;font-size:15.5px;line-height:1.2;margin-top:12px;color:var(--dim)}',
    '.pv-orn{display:flex;align-items:center;gap:12px;max-width:220px;margin:14px auto 0}.pv-orn i{flex:1;border-top:var(--h)}.pv-orn b{width:5px;height:5px;background:var(--ac);transform:rotate(45deg)}',
    '.pv-mr{border-top:2px solid var(--ink);padding-top:2px}',
    '.pv-nv{display:flex;align-items:center;gap:18px;white-space:nowrap;padding:13px 0;border-top:var(--h);border-bottom:var(--b)}',
    '.pv-nv a{color:var(--dim)}.pv-nv a.on,.pv-nv a:hover{color:var(--ink)}',
    /* une */
    '.pv-gr{display:grid;grid-template-columns:minmax(0,2.05fr) minmax(0,1fr);grid-template-rows:auto 1fr}',
    '.pv-lw{grid-column:1;grid-row:1;padding:28px 20px 0 0;border-right:var(--h)}',
    '.pv-lb{grid-column:1;grid-row:2;padding:0 20px 26px 0;border-right:var(--h);display:flex;flex-direction:column}',
    '.pv-rl{grid-column:2;grid-row:1/span 2;padding:28px 0 26px 20px;display:flex;flex-direction:column}',
    '.pv-lh{font-size:calc(33px*var(--k));line-height:1.08;letter-spacing:-.3px;margin:12px 0 0}',
    '.pv-sd{color:var(--dim);font-size:18px;line-height:1.45;margin-top:14px;font-style:italic}',
    '.pv-by{margin:16px 0 22px;letter-spacing:1.2px}',
    '.pv-bd{font-size:16px;line-height:1.6;-webkit-hyphens:auto;hyphens:auto}.pv-bd p{margin:0}.pv-bd p+p{margin-top:.8em}',
    ".pv-dc{float:left;font-family:var(--df),'EB Garamond',serif;font-size:84px;line-height:.8;padding:6px 9px 0 0}",
    '.pv-ic{font-variant-caps:all-small-caps;letter-spacing:.7px}',
    '.pv-cr{display:inline-block;color:var(--ac)!important;font-style:italic;margin-top:10px}.pv-cr span{display:inline-block;transition:transform .3s}.pv-cr:hover span{transform:translateX(5px)}',
    '.pv-rel{margin-top:26px;padding-top:14px;border-top:var(--h)}',
    '.pv-rg{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:10px}.pv-rg a{display:flex}',
    '.pv-cds,.pv-ix{display:contents}.pv-n{display:none}',
    '.pv-cd{padding:0 0 20px;border-bottom:var(--h)}.pv-cd+.pv-cd{padding:20px 0 26px;border-bottom:0}',
    '.pv-ob{border:1px solid var(--ac);padding:14px 14px 3px;box-shadow:0 0 0 2px var(--bg),0 0 0 3px var(--ac)}',
    '.pv-oh{padding-bottom:10px;border-bottom:.5px solid var(--ac)}',
    '.pv-os{padding:13px 0;border-bottom:.5px solid var(--ac)}.pv-os:last-child{border-bottom:0}',
    ".pv-oi{font-family:'EB Garamond','Noto Serif SC',serif;font-style:italic;font-size:calc(19px*var(--k));margin-top:5px;letter-spacing:0}",
    '.pv-it{display:flex;gap:10px;padding:13px 0;border-bottom:var(--h)}',
    '.pv-ab{display:flex;justify-content:space-between;align-items:baseline;background:var(--ink);color:var(--bg)!important;padding:13px 14px;outline:1px solid color-mix(in srgb,var(--bg) 55%,transparent);outline-offset:-5px}',
    /* rubriques */
    '.pv-c3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:20px 0 28px}',
    '.pv-c3>a{padding:0 18px;border-left:var(--h)}.pv-c3>a:first-child{padding-left:0;border-left:0}.pv-c3>a:last-child{padding-right:0}',
    '.pv-lr{display:block;margin:0 0 28px;padding:24px;background:var(--band);color:var(--bi)!important;border:1px solid var(--band);outline:1px solid color-mix(in srgb,var(--bi) 62%,transparent);outline-offset:-7px}',
    '.pv-pq{font-size:calc(25px*var(--k));line-height:1.22;margin-top:14px}',
    /* pied */
    '.pv-ft{display:grid;grid-template-columns:1.2fr 1.3fr 1.2fr .75fr;margin-top:6px;border-top:var(--b);border-bottom:var(--h)}',
    '.pv-ft>div{padding:18px 14px;border-left:var(--h)}.pv-ft>div:first-child{padding-left:0;border-left:0}.pv-ft>div:last-child{padding-right:0}',
    ".pv-fn{font-family:var(--df),'EB Garamond','Noto Serif SC',serif;font-size:17px;line-height:1.2;letter-spacing:4px;text-transform:uppercase}",
    '.pv-fl{color:var(--dim);font-size:15px;line-height:1.6;margin-top:7px}.pv-fl a:hover{color:var(--ink);text-decoration:underline;text-decoration-thickness:.5px;text-underline-offset:3px}',
    '.pv-bl{display:flex;justify-content:space-between;padding-top:12px}',
    /* lecture */
    '.pv-art .pv-mh{padding:24px 0 18px}.pv-art .pv-np{font-size:25px;letter-spacing:6px;padding-left:6px}.pv-art .pv-tg,.pv-art .pv-orn{display:none}',
    '.pv-ar{max-width:520px;margin:0 auto;padding:30px 0 12px}',
    '.pv-bk{display:inline-block;color:var(--dim)!important;margin-bottom:26px}.pv-bk:hover{color:var(--ink)!important}',
    '.pv-at{font-size:calc(38px*var(--k));line-height:1.06;letter-spacing:-.4px;margin:14px 0 0}',
    '.pv-asd{font-style:italic;color:var(--dim);font-size:19px;line-height:1.45;margin-top:16px}',
    '.pv-am{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 14px;margin-top:20px;padding:10px 0;border-top:var(--h);border-bottom:var(--h);letter-spacing:1.2px}',
    '.pv-tx p{font-size:17px;line-height:1.62;margin:1em 0 0;-webkit-hyphens:auto;hyphens:auto}.pv-tx p:first-child{margin-top:26px}',
    '.pv-tx em,.pv-bd em,.pv-rf em{font-style:italic}',
    '.pv-sh sup{font-size:.62em;line-height:0;vertical-align:.62em;letter-spacing:0}',
    '.pv-rf{margin-top:34px;padding-top:12px;border-top:3px double var(--ink)}',
    '.pv-rf ul{list-style:none;margin:10px 0 0;padding:0}',
    '.pv-rf li{position:relative;font-size:14.5px;line-height:1.45;color:var(--dim);padding:5px 0 5px 16px;overflow-wrap:anywhere}',
    '.pv-rf li::before{content:"";position:absolute;left:1px;top:13px;width:4px;height:4px;background:var(--ac);transform:rotate(45deg)}',
    '.pv-rf a{text-decoration:underline!important;text-decoration-thickness:.5px!important;text-underline-offset:3px}',
    '.pv-pn{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:30px;padding-top:14px;border-top:var(--h)}.pv-nx{text-align:right}',
    /* chinois : pas d’italique de synthèse */
    '.pv-sh[lang^=zh] .pv-sd,.pv-sh[lang^=zh] .pv-sl,.pv-sh[lang^=zh] .pv-tg,.pv-sh[lang^=zh] .pv-asd,.pv-sh[lang^=zh] .pv-oi,.pv-sh[lang^=zh] .pv-cr,.pv-sh[lang^=zh] em{font-style:normal}',
    '.pv-sh[lang^=zh] .pv-np{letter-spacing:14px;padding-left:14px}.pv-sh[lang^=zh] .pv-hl{letter-spacing:0;line-height:1.3}',
    '.pv-sh[lang^=zh] .pv-tx p{line-height:1.9;text-align:justify}.pv-sh[lang^=zh] .pv-bd{line-height:1.85;text-align:justify}',
    '.pv-sh[lang^=zh] .pv-sd,.pv-sh[lang^=zh] .pv-asd{line-height:1.65}.pv-sh[lang^=zh] .pv-sf{line-height:1.6}',
    /* échelle du bureau */
    '@media (min-width:900px){.pv-sh{zoom:1.18}}',
    '@media (min-width:1150px){.pv-sh{zoom:1.32}}',
    '@media (min-width:1500px){.pv-sh{zoom:1.46}}',
    /* mobile */
    '@media (max-width:720px){',
    '.pv{padding:var(--pv-top,176px) 0 0}',
    'body.pv-on .float-ui .float-box{background:rgba(246,243,236,.94)!important}',
    '.pv-sh{width:auto;margin:0;padding:0}',
    '.pv-gn{opacity:.2}',
    '.pv-fr{border:0;box-shadow:none}',
    '.pv-ct{padding:0 22px 34px}',
    '.pv-mh{padding:34px 0 22px}',
    '.pv-np{font-size:min(30px,7.6vw);letter-spacing:min(6px,1.5vw);padding-left:min(6px,1.5vw)}',
    '.pv-tg{font-size:14.5px;margin-top:11px}',
    '.pv-orn{display:none}',
    '.pv-mr{border-top:1px solid var(--ink);border-bottom:var(--h);padding-top:0}',
    '.pv-nv{margin:0 -22px;padding:14px 22px;gap:24px;overflow-x:auto;border-top:0;border-bottom:0;scrollbar-width:none;-webkit-overflow-scrolling:touch;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent)}',
    '.pv-nv::-webkit-scrollbar{display:none}.pv-nv a:last-child{padding-right:30px}',
    '.pv-gr{display:block}',
    '.pv-lw{padding:30px 0 0;border-right:0}',
    '.pv-lh{font-size:35px;line-height:1.03;letter-spacing:-.6px;margin-top:13px}',
    '.pv-sd{font-size:17.5px;line-height:1.42;margin-top:13px}',
    '.pv-w{display:none}.pv-n{display:inline}',
    '.pv-by{margin:15px 0 0}',
    '.pv-lb{padding:20px 0 30px;border-right:0}',
    '.pv-bd{position:relative;font-size:16.5px;line-height:1.56;max-height:10.9em;overflow:hidden}.pv-bd p+p{display:none}',
    '.pv-bd::after{content:"";position:absolute;left:0;right:0;bottom:0;height:4.6em;background:linear-gradient(rgba(246,243,236,0),var(--bg) 92%)}',
    '.pv-sh[lang^=zh] .pv-bd{max-height:11.1em}.pv-sh[lang^=zh] .pv-lh,.pv-sh[lang^=zh] .pv-at{font-size:31px;line-height:1.25}',
    '.pv-dc{font-size:68px;padding:5px 9px 0 0}',
    '.pv-cr{margin-top:6px}',
    '.pv-rel,.pv-ix{display:none}',
    '.pv-rl{padding:0;border-top:1px solid var(--ink)}',
    '.pv-cds{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}',
    '.pv-cd,.pv-cd+.pv-cd{padding:22px 16px 24px 0;border-bottom:0}.pv-cd+.pv-cd{padding:22px 0 24px 16px;border-left:var(--h)}',
    '.pv-cd .pv-hl{font-size:19px!important;line-height:1.17;margin-top:9px!important}.pv-cd .pv-sf{display:none}',
    '.pv-ob{border:0;box-shadow:none;border-top:2px solid var(--ac);padding:15px 0 0}',
    '.pv-oh{border-bottom:0;padding-bottom:2px}.pv-oh.pv-sl{font-size:21px}',
    '.pv-os{padding:13px 0;border-bottom:var(--h)}.pv-os:last-child{border-bottom:0;padding-bottom:26px}',
    '.pv-oi{font-size:19px}',
    '.pv-sec{border-top:1px solid var(--ink);padding-top:13px}.pv-sec .pv-sl{font-size:21px}',
    '.pv-c3{display:block;padding:8px 0 28px}',
    '.pv-c3>a{display:grid;grid-template-columns:36px minmax(0,1fr);padding:13px 0!important;border-left:0!important}',
    '.pv-c3>a>*{grid-column:2}.pv-c3>a>.pv-nm{grid-column:1;grid-row:1/span 4;padding:5px 0 0!important}',
    '.pv-c3 .pv-hl{font-size:20px!important;line-height:1.16}',
    '.pv-c3 .pv-sf{font-size:15px;line-height:1.4;margin-top:5px}',
    '.pv-c3 .pv-cap{display:none}',
    '.pv-lr{margin:2px -22px 32px;padding:32px 22px 30px;border:0;outline:0}',
    '.pv-pq{font-size:27px;line-height:1.15;margin-top:16px}',
    '.pv-ft{grid-template-columns:1fr 1fr;margin-top:0;border-bottom:0}',
    '.pv-ft>div{padding:18px 0!important;border-left:0!important}.pv-ft>div:nth-child(n+3){border-top:var(--h)}',
    '.pv-ft>div:nth-child(even){padding-left:16px!important}',
    '.pv-fn{font-size:13.5px;letter-spacing:3px}',
    '.pv-bl{border-top:var(--h)}',
    '.pv-art .pv-mh{padding:22px 0 16px}.pv-art .pv-np{font-size:19px;letter-spacing:5px;padding-left:5px}',
    '.pv-ar{padding:24px 0 10px}',
    '.pv-bk{margin-bottom:24px}',
    '.pv-at{font-size:34px;line-height:1.04;letter-spacing:-.6px}',
    '.pv-asd{font-size:18px;line-height:1.44;margin-top:15px}',
    '.pv-am{margin-top:20px}',
    '.pv-tx p{font-size:17px;line-height:1.62}',
    '.pv-rf{border-top:1px solid var(--ink)}',
    '.pv-pn{gap:16px;margin-bottom:26px}',
    '}'
  ].join('\n');

  var st = { el: null, lang: 'en', onNav: null, slug: null, data: {}, wait: {}, mounted: false };

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* typographie française : espaces insécables, exposants */
  function typoFr(s) {
    return s.replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ')
      .replace(/(\d) (\d{3})(?!\d)/g, '$1 $2')
      .replace(/(^|[\s(’'])((?:[IVX]+|\d+))(er|e)(?=[\s,.;:)]|$)/g, '$1$2<sup>$3</sup>')
      .replace(/n° /g, 'n° ').replace(/t\. (?=[IVX\d])/g, 't. ').replace(/vol\. /g, 'vol. ');
  }
  /* apostrophes et guillemets typographiques, puis règles françaises ; les balises et leurs adresses restent intactes */
  function fmt(s, lang) {
    s = esc(s).replace(/(^|[\s(\[*])&quot;/g, '$1\u201C').replace(/&quot;/g, '\u201D')
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return s.split(/(<[^>]+>)/).map(function (p) { if (p.charAt(0) === '<') return p; p = p.replace(/'/g, '\u2019'); return lang === 'fr' ? typoFr(p) : p; }).join('');
  }
  function plain(s) { return String(s || '').replace(/\*/g, '').replace(/'/g, '\u2019'); }

  function parse(t) {
    var out = [];
    t.replace(/\r/g, '').split(/^=== */m).forEach(function (b) {
      b = b.replace(/^\s+|\s+$/g, ''); if (!b) return;
      var lines = b.split('\n'), e = { slug: lines.shift().trim(), paras: [], refs: [] }, i = 0, m;
      for (; i < lines.length && lines[i].trim(); i++) { m = lines[i].match(/^(\w+):\s*(.*)$/); if (m) e[m[1]] = m[2]; }
      var body = lines.slice(i).join('\n'), k = body.search(/^refs:\s*$/m);
      var main = k < 0 ? body : body.slice(0, k), rf = k < 0 ? '' : body.slice(k).replace(/^refs:\s*/, '');
      e.paras = main.split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      e.refs = rf.split('\n').map(function (s) { return s.replace(/^-\s*/, '').trim(); }).filter(Boolean);
      if (e.title) out.push(e);
    });
    out.forEach(function (e, i) { e.n = i; });
    return out;
  }

  function load(lang, cb) {
    if (st.data[lang]) return cb(st.data[lang], lang);
    fetch((st.base == null ? '/' : st.base) + 'perspectives-' + lang + '.txt').then(function (r) { if (!r.ok) throw 0; return r.text(); })
      .then(function (t) { var d = parse(t); if (!d.length) throw 0; st.data[lang] = d; cb(d, lang); })
      .catch(function () { if (lang !== 'fr') load('fr', cb); else cb(null, 'fr'); });
  }

  function minutes(e, lang) {
    var t = e.paras.join(' ');
    return Math.max(2, Math.round(lang === 'zh' ? t.length / 420 : t.split(/\s+/).length / 230));
  }
  function meta(e, u, lang) {
    var d = (e.date || '2026-12').split('-'), y = d[0], m = +d[1] || 12;
    var when = u.months ? u.months[m - 1] + ' ' + y : y + '年' + m + '月';
    return when + ' <span>·</span> ' + minutes(e, lang) + ' ' + u.min;
  }
  function dropcap(p, lang) {
    if (lang === 'zh' || !/^[A-Za-zÀ-ÖØ-öø-ÿ]/.test(p)) return fmt(p, lang);
    var m = p.slice(1).match(/^(\S*(?:\s+\S+){0,2})([\s\S]*)$/);
    if (!m || /[*\[«]/.test(m[1])) return '<span class="pv-dc">' + esc(p.charAt(0)) + '</span>' + fmt(p.slice(1), lang);
    return '<span class="pv-dc">' + esc(p.charAt(0)) + '</span><span class="pv-ic">' + fmt(m[1], lang) + '</span>' + fmt(m[2], lang);
  }
  function excerpt(e, lang) {
    var out = '<p>' + dropcap(e.paras[0] || '', lang) + '</p>', n = (e.paras[0] || '').split(/\s+/).length, i = 1;
    while (e.paras[i] && (lang === 'zh' ? i < 2 : n < 190)) { out += '<p>' + fmt(e.paras[i], lang) + '</p>'; n += e.paras[i].split(/\s+/).length; i++; }
    return out;
  }
  function roman(n) { var r = '', k = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; k.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } }); return r; }
  function link(slug, cls, inner) { return '<a class="' + cls + '" href="' + BASE + '/' + slug + '" data-slug="' + slug + '">' + inner + '</a>'; }
  function kicker(e, u) { return '<div class="pv-cap pv-r">' + u.rub[e.rubric] + '<span class="pv-lt pv-dim" style="margin:0 8px">/</span>' + ROMAN[e.n] + '</div>'; }

  function front(d, u, dl) {
    var by = {}; d.forEach(function (e) { by[e.slug] = e; });
    var T = function (s) { return fmt(s || '', dl); };
    var lead = by[LAYOUT.lead] || d[0];
    var rel = d.filter(function (e) { return e.rubric === lead.rubric && e !== lead; }).slice(0, 2);
    var h = '<div class="pv-gr"><div class="pv-lw">' +
      link(lead.slug, 'pv-hv', kicker(lead, u) + '<h1 class="pv-hl pv-lh">' + T(lead.title) + '</h1><div class="pv-sd"><span class="pv-w">' + T(lead.standfirst) + '</span><span class="pv-n">' + T(lead.dek || lead.standfirst) + '</span></div>') +
      '<div class="pv-cap pv-lt pv-dim pv-by">' + meta(lead, u, dl) + '</div></div>' +
      '<div class="pv-lb"><div class="pv-bd">' + excerpt(lead, dl) + '</div><div>' + link(lead.slug, 'pv-cr', u.cont + ' <span>→</span>') + '</div>' +
      '<div style="margin-top:auto"><div class="pv-rel"><div class="pv-cap pv-lt pv-dim">' + u.same + '</div><div class="pv-rg">' +
      rel.map(function (e) { return link(e.slug, 'pv-hv', '<span class="pv-sq" style="margin-top:8px"></span><span class="pv-hl" style="font-size:calc(16.5px*var(--k));line-height:1.25">' + T(e.title) + '</span>'); }).join('') +
      '</div></div></div></div>';
    h += '<div class="pv-rl"><div class="pv-cds">' + LAYOUT.cards.map(function (s) {
      var e = by[s]; if (!e) return '';
      return link(e.slug, 'pv-hv pv-cd', '<div class="pv-cap pv-r">' + u.rub[e.rubric] + '</div><div class="pv-hl" style="font-size:calc(21px*var(--k));margin-top:8px">' + T(e.title) + '</div><div class="pv-sf">' + T(e.dek || e.standfirst) + '</div><div class="pv-cap pv-lt pv-dim" style="margin-top:12px">' + meta(e, u, dl) + '</div>');
    }).join('') + '</div>';
    h += '<div class="pv-ob"><div class="pv-cap pv-r pv-sl pv-oh">' + u.opinion + '</div>' + LAYOUT.opinion.map(function (s) {
      var e = by[s]; if (!e) return '';
      return link(e.slug, 'pv-hv pv-os', '<div class="pv-cap pv-lt pv-dim">' + u.rub[e.rubric] + '</div><div class="pv-hl pv-oi">' + T(e.title) + '</div>');
    }).join('') + '</div>';
    h += '<div class="pv-ix"><div class="pv-sec pv-cap" style="margin-top:28px"><span class="pv-sl">' + u.sections + '</span></div>' + RUB.map(function (r, i) {
      return '<a class="pv-hv pv-it" href="' + BASE + '#' + r + '" data-sec="' + r + '"><span class="pv-nm">' + ROMAN[i] + '</span><span class="pv-hl" style="font-size:calc(17.5px*var(--k));line-height:1.22">' + u.rub[r] + '</span></a>';
    }).join('');
    h += '<div style="margin-top:auto;padding-top:24px"><a class="pv-ab" href="' + BASE + '#' + RUB[0] + '" data-sec="' + RUB[0] + '"><span class="pv-cap">' + u.archive + '</span><span style="font-style:italic;font-size:15px;line-height:1.2;opacity:.85">' + u.all + '</span></a></div></div></div></div>';
    RUB.forEach(function (r) {
      var list = d.filter(function (e) { return e.rubric === r; }); if (!list.length) return;
      h += '<div class="pv-sec pv-cap" id="pv-s-' + r + '"><span class="pv-sl">' + u.rub[r] + '</span><span class="pv-lt pv-dim">' + ROMAN[list[0].n] + ' – ' + ROMAN[list[list.length - 1].n] + '</span></div><div class="pv-c3">' +
        list.map(function (e) { return link(e.slug, 'pv-hv', '<div class="pv-nm" style="padding:0 0 6px">' + ROMAN[e.n] + '</div><div class="pv-hl" style="font-size:calc(20px*var(--k))">' + T(e.title) + '</div><div class="pv-sf">' + T(e.dek || e.standfirst) + '</div><div class="pv-cap pv-lt pv-dim" style="margin-top:12px">' + meta(e, u, dl) + '</div>'); }).join('') + '</div>';
      var b = by[LAYOUT.band];
      if (r === LAYOUT.bandAfter && b) h += link(b.slug, 'pv-hv pv-lr', '<div class="pv-cap" style="display:flex;justify-content:space-between"><span>' + u.essay + '<span class="pv-lt" style="margin:0 8px">·</span><span class="pv-lt">' + minutes(b, dl) + ' ' + u.min + '</span></span><span class="pv-lt">' + ROMAN[b.n] + '</span></div><div class="pv-hl pv-pq">' + T(b.quote || b.standfirst) + '</div><div class="pv-cap" style="padding-top:18px;letter-spacing:1.2px">' + T(b.title) + '</div>');
    });
    return h;
  }

  function article(d, slug, u, dl) {
    var e = null, i; for (i = 0; i < d.length; i++) if (d[i].slug === slug) { e = d[i]; break; }
    if (!e) return null;
    var T = function (s) { return fmt(s || '', dl); }, prev = d[i - 1], next = d[i + 1];
    var pn = function (x, lab, cls) { return x ? link(x.slug, 'pv-hv ' + cls, '<div class="pv-cap pv-lt pv-dim">' + lab + '</div><div class="pv-hl" style="font-size:calc(17.5px*var(--k));line-height:1.22;margin-top:6px">' + T(x.title) + '</div>') : '<span></span>'; };
    return '<article class="pv-ar"><a class="pv-cap pv-lt pv-bk" href="' + BASE + '" data-front="1">← ' + u.front + '</a>' + kicker(e, u) +
      '<h1 class="pv-hl pv-at">' + T(e.title) + '</h1><div class="pv-asd">' + T(e.standfirst) + '</div>' +
      '<div class="pv-cap pv-lt pv-am"><span>Laura-Rachel Dubos di Fiorini</span><span class="pv-dim">' + meta(e, u, dl) + '</span></div>' +
      '<div class="pv-tx">' + e.paras.map(function (p, j) { return '<p>' + (j ? T(p) : dropcap(p, dl)) + '</p>'; }).join('') + '</div>' +
      (e.refs.length ? '<div class="pv-rf"><div class="pv-cap">' + u.refs + '</div><ul>' + e.refs.map(function (r) { return '<li>' + T(r) + '</li>'; }).join('') + '</ul></div>' : '') +
      '<div class="pv-pn">' + pn(prev, '← ' + u.prev, '') + pn(next, u.next + ' →', 'pv-nx') + '</div></article>';
  }

  function shell(inner, u, dl, isArt) {
    var lang = dl === 'zh' ? 'zh-Hans' : dl;
    return '<div class="pv"><div class="pv-sh' + (isArt ? ' pv-art' : '') + '" lang="' + lang + '">' +
      '<div class="pv-gn" aria-hidden="true"></div>' +
      '<div class="pv-fr"><div class="pv-ct">' +
      '<div class="pv-mh"><a class="pv-np" href="' + BASE + '" data-front="1">' + u.name + '</a><div class="pv-tg">' + u.tag + '</div><div class="pv-orn"><i></i><b></b><i></i></div></div>' +
      '<div class="pv-mr"><div class="pv-cap pv-nv" role="navigation"><a href="' + BASE + '" data-front="1"' + (isArt ? '' : ' class="on"') + '><span class="pv-sq"></span>' + u.front + '</a>' +
      RUB.map(function (r) { return '<a href="' + BASE + '#' + r + '" data-sec="' + r + '">' + u.rub[r] + '</a>'; }).join('') + '</div></div>' +
      inner +
      '<div class="pv-ft"><div><div class="pv-fn">' + u.name + '</div><div class="pv-dim" style="font-style:italic;font-size:14.5px;line-height:1.3;margin-top:6px">' + u.tag + '</div></div>' +
      '<div><div class="pv-cap">' + u.sections + '</div><div class="pv-fl">' + RUB.map(function (r, i) { return '<a href="' + BASE + '#' + r + '" data-sec="' + r + '">' + u.rub[r] + '</a>' + (i === RUB.length - 1 ? '' : i % 2 ? '<br>' : ' · '); }).join('') + '</div></div>' +
      '<div><div class="pv-cap">Di Fiorini</div><div class="pv-fl">' + SITE.map(function (p, i) { return '<a href="' + p[1] + '" data-go="' + p[0] + '">' + u.site[i] + '</a>' + (i === 2 ? ' · ' : i < 3 ? '<br>' : ''); }).join('') + '</div></div>' +
      '<div><div class="pv-cap">' + u.contact + '</div><div class="pv-fl"><a href="mailto:laurarachel.dubos@gmail.com">' + u.email + '</a><br><a href="https://www.linkedin.com/in/difiorini" target="_blank" rel="noopener">LinkedIn</a></div></div></div>' +
      '<div class="pv-cap pv-lt pv-dim pv-bl"><span>Di Fiorini · ' + roman(new Date().getFullYear()) + '</span><span>' + u.paris + '</span></div>' +
      '</div></div></div></div>';
  }

  function render() {
    if (!st.el) return;
    var want = st.lang, u = UI[want] || UI.en;
    load(want, function (d, dl) {
      if (!st.el || want !== st.lang) return;
      var inner = '', isArt = false;
      if (d) { if (st.slug) { inner = article(d, st.slug, u, dl); isArt = !!inner; } if (!inner) inner = front(d, u, dl); }
      st.el.innerHTML = shell(inner, u, dl, isArt);
      var e = isArt && d.filter(function (x) { return x.slug === st.slug; })[0];
      document.title = (e ? plain(e.title) + ' · ' : '') + u.name + ' · Di Fiorini';
      if (st.pendingSec) { var s = st.pendingSec; st.pendingSec = null; setTimeout(function () { toSection(s); }, 60); }
    });
  }

  /* hauteur de l'en-tête déployé : valeur stable, pour que la page ne saute pas quand l'en-tête mobile se replie */
  function measure() {
    var nav = document.querySelector('nav.glass-nav'); if (!nav || !st.el) return;
    var h = Math.round(nav.getBoundingClientRect().height); if (!h) return;
    if (nav.classList.contains('nav-scrolled')) { st.navMin = h; if (st.top) return; }
    if (h !== st.top) { st.top = h; st.el.style.setProperty('--pv-top', h + 'px'); }
  }
  /* hors du site (aperçu), l'adresse reste en mémoire : st.mem */
  function curPath() { return st.mem != null ? st.mem : location.pathname; }
  function slugFromPath() { var m = curPath().match(/^\/perspectives\/([a-z0-9-]+)\/?$/); return m ? m[1] : null; }
  function stopFix() { clearTimeout(st.secT); ['touchstart', 'wheel', 'keydown'].forEach(function (k) { window.removeEventListener(k, stopFix); }); }
  function toSection(r, pass) {
    var t = document.getElementById('pv-s-' + r); if (!t) return;
    var nav = document.querySelector('nav.glass-nav'), cur = nav ? nav.getBoundingClientRect().height : 90, top = t.getBoundingClientRect().top;
    /* cible lointaine : l'en-tête mobile sera replié à l'arrivée */
    var h = st.navMin && top > cur + 60 ? Math.min(cur, st.navMin) : cur, d = top - h - 14;
    if (Math.abs(d) > 5) window.scrollTo({ top: window.scrollY + d, behavior: 'smooth' });
    if (pass) return stopFix();
    stopFix(); st.secT = setTimeout(function () { toSection(r, 1); }, 950);
    ['touchstart', 'wheel', 'keydown'].forEach(function (k) { window.addEventListener(k, stopFix, { passive: true }); });
  }
  function go(slug, sec) {
    var want = slug ? BASE + '/' + slug : BASE;
    if (st.mem != null) st.mem = want; else if (location.pathname !== want) history.pushState({ page: 'Perspectives' }, '', want);
    if (sec && !st.slug && !slug) return toSection(sec);
    st.slug = slug; st.pendingSec = sec || null; render();
    if (!sec) window.scrollTo(0, 0);
  }
  function onClick(ev) {
    if (ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var a = ev.target.closest && ev.target.closest('a'); if (!a || !st.el || !st.el.contains(a)) return;
    var d = a.dataset;
    if (d.slug) { ev.preventDefault(); go(d.slug); }
    else if (d.sec) { ev.preventDefault(); go(null, d.sec); }
    else if (d.front) { ev.preventDefault(); go(null); }
    else if (d.go && st.onNav) { ev.preventDefault(); st.onNav(d.go); window.scrollTo(0, 0); }
  }
  function sync() { if (!st.el) return; var s = slugFromPath(); if (s !== st.slug && /^\/perspectives(\/|$)/.test(curPath())) { st.slug = s; render(); } }
  function lateSync() { setTimeout(sync, 0); }

  function ensureHead() {
    if (!document.getElementById('pv-css')) { var s = document.createElement('style'); s.id = 'pv-css'; s.textContent = CSS; document.head.appendChild(s); }
    if (!document.getElementById('pv-font')) { var l = document.createElement('link'); l.id = 'pv-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&display=swap'; document.head.appendChild(l); }
  }
  function zhFont() {
    if (st.lang !== 'zh' || document.getElementById('pv-font-zh')) return;
    var l = document.createElement('link'); l.id = 'pv-font-zh'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500&display=swap'; document.head.appendChild(l);
  }

  /* la page garde la nuit : le thème jour/nuit du site s'efface tant que le marqueur #paper-bg existe */
  function night() {
    if (!document.getElementById('paper-bg')) {
      var f = document.createElement('style'); f.id = 'paper-bg'; f.setAttribute('data-pv', '1');
      f.textContent = '/* perspectives */';
      document.head.appendChild(f);
    }
    var R = document.documentElement.style, B = document.body;
    R.setProperty('--tx1', 'rgb(244,238,227)'); R.setProperty('--tx2', 'rgb(221,211,194)'); R.setProperty('--lnc', '238,232,220');
    R.setProperty('--cdbg', '8,10,20'); R.setProperty('--cdtx', 'rgb(238,232,220)'); B.style.setProperty('--bgop', '0.180');
    B.style.background = '#040C1A'; B.classList.add('pv-on');
    [].forEach.call(document.querySelectorAll('nav button, nav span, nav a'), function (n) { n.style.color = 'rgb(210,200,180)'; });
  }

  window.DFPerspectives = {
    mount: function (el, o) {
      o = o || {}; ensureHead();
      st.el = el; st.lang = UI[o.lang] ? o.lang : 'en'; st.onNav = o.onNav || null; st.base = o.base; st.mem = o.memory ? BASE : null; st.slug = slugFromPath(); st.mounted = true;
      zhFont();
      night(); st.top = 0; measure();
      [120, 900, 1700].forEach(function (ms) { setTimeout(function () { if (st.el === el) { night(); measure(); } }, ms); });
      window.addEventListener('resize', measure);
      var nv = document.querySelector('nav.glass-nav');
      if (nv && window.ResizeObserver) { st.ro = new ResizeObserver(measure); st.ro.observe(nv); } else window.addEventListener('scroll', measure, { passive: true });
      window.addEventListener('popstate', sync);
      document.addEventListener('click', lateSync, true);
      el.addEventListener('click', onClick);
      render();
    },
    setLang: function (l) { if (!UI[l] || l === st.lang) return; st.lang = l; zhFont(); render(); },
    unmount: function () {
      if (!st.el) return;
      window.removeEventListener('popstate', sync);
      window.removeEventListener('resize', measure); window.removeEventListener('scroll', measure);
      if (st.ro) { st.ro.disconnect(); st.ro = null; } stopFix();
      document.removeEventListener('click', lateSync, true);
      st.el.removeEventListener('click', onClick);
      var f = document.getElementById('paper-bg'); if (f && f.getAttribute('data-pv')) f.parentNode.removeChild(f);
      document.body.style.background = ''; document.body.classList.remove('pv-on');
      st.el.innerHTML = ''; st.el = null; st.mounted = false;
    }
  };
})();
