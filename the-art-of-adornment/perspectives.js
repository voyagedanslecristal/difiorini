/* Perspectives — page « quotidien de référence » du site Di Fiorini.
   Module autonome : window.DFPerspectives.mount(el, { lang, onNav }) / setLang(lang) / unmount().
   Les essais sont lus dans perspectives-<langue>.txt (repli sur le français). */
(function () {
  'use strict';

  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
  var RUB = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  var RIMG = { heritage: 'rub-heritage.jpg', diamonds: 'rub-gems.jpg', markets: 'rub-markets.jpg', maisons: 'rub-maisons.jpg', clients: 'rub-homo.jpg' };
  var LAYOUT = { lead: 'public-luxury', cards: ['lab-grown', 'trust'], opinion: ['gold', 'icon', 'self-purchase'], selection: ['inclusion', 'rarity', 'time'], band: 'purpose', bandAfter: 'markets' };
  var BASE = window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment';   /* '' quand la revue vit à la racine de son domaine, adornment.art */
  var DANS = BASE ? /^\/(?:the-art-of-adornment|kaleidoscope|perspectives)(\/|$)/ : /^\//, UN = BASE ? /^\/(?:the-art-of-adornment|kaleidoscope|perspectives)\/([a-z0-9-]+)\/?$/ : /^\/([a-z0-9-]+)\/?$/;

  var UI = {
    en: { name: 'The Art of Adornment', tag: '{ thoughts on the first of the arts and the luxury market }', front: 'Front page', rub: { heritage: 'Living Heritage', diamonds: 'Gems', markets: 'Markets', maisons: 'Maisons', clients: 'Homo adornatus' }, opinion: 'Opinion', sections: 'Sections', archive: 'Arch·ive', all: 'all essays', cont: 'Continue reading', same: 'In the same section', refs: 'References', min: 'min', paris: 'Written in Paris', essay: 'Essay', prev: 'Previous', next: 'Next', site: ['About', 'Creative Direction', 'Research', 'Writing'], contact: 'Contact', email: 'Email', months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
    fr: { name: 'The Art of Adornment', tag: '{ réflexions sur le premier des arts et le marché du luxe }', front: 'À la une', rub: { heritage: 'Héritage vivant', diamonds: 'Gemmes', markets: 'Marchés', maisons: 'Maisons', clients: 'Homo adornatus' }, opinion: 'Opinion', sections: 'Rubriques', archive: 'Arch·ives', all: 'tous les essais', cont: 'Lire la suite', same: 'Dans la même rubrique', refs: 'Références', min: 'min', paris: 'Écrit à Paris', essay: 'Essai', prev: 'Précédent', next: 'Suivant', site: ['À propos', 'Direction créative', 'Recherche', 'Écriture'], contact: 'Contact', email: 'Courriel', months: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juill.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'] },
    it: { name: 'The Art of Adornment', tag: '{ riflessioni sulla prima delle arti e sul mercato del lusso }', front: 'Prima pagina', rub: { heritage: 'Patrimonio vivente', diamonds: 'Gemme', markets: 'Mercati', maisons: 'Maison', clients: 'Homo adornatus' }, opinion: 'Opinione', sections: 'Sezioni', archive: 'Arch·ivio', all: 'tutti i saggi', cont: 'Continua a leggere', same: 'Nella stessa sezione', refs: 'Riferimenti', min: 'min', paris: 'Scritto a Parigi', essay: 'Saggio', prev: 'Precedente', next: 'Successivo', site: ['Profilo', 'Direzione creativa', 'Ricerca', 'Scrittura'], contact: 'Contatti', email: 'Email', months: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'] },
    zh: { name: 'The Art of Adornment', tag: '{ 关于最初的艺术与奢侈品市场的随想 }', front: '头版', rub: { heritage: '活态传承', diamonds: '宝石', markets: '市场', maisons: '世家', clients: '人与饰' }, opinion: '观点', sections: '栏目', archive: '存档', all: '全部文章', cont: '继续阅读', same: '同一栏目', refs: '参考文献', min: '分钟', paris: '写于巴黎', essay: '随笔', prev: '上一篇', next: '下一篇', site: ['关于', '创意指导', '研究', '写作'], contact: '联系', email: '邮箱', months: null }
  };
  var SITE = [['Profile', '/'], ['Direction', '/creative-direction'], ['Research', '/research'], ['Writing', '/writing']];
  /* planche de l'article de une et recherche : libellés */
  var UI2 = {
    en: { cnt: ['% essay', '% essays'], read: '% min read', sel: 'Selection', arch: 'Archive', bw: 'Black and white', search: 'Search', find: 'Search the essays', none: 'No essay matches.' },
    fr: { cnt: ['% essai', '% essais'], read: '% min de lecture', sel: 'Sélection', arch: 'Archives', bw: 'Noir et blanc', search: 'Rechercher', find: 'Rechercher un essai', none: 'Aucun essai ne correspond.' },
    it: { cnt: ['% saggio', '% saggi'], read: '% min di lettura', sel: 'Selezione', arch: 'Archivio', bw: 'Bianco e nero', search: 'Cerca', find: 'Cerca un saggio', none: 'Nessun saggio corrisponde.' },
    zh: { cnt: ['% 篇', '% 篇'], read: '阅读 % 分钟', sel: '精选', arch: '存档', bw: '黑白', search: '搜索', find: '搜索文章', none: '没有匹配的文章。' }
  };
  Object.keys(UI2).forEach(function (l) { for (var k in UI2[l]) UI[l][k] = UI2[l][k]; });
  var LOUPE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M21 21l-6-6"/></svg>';

  var CSS = [
    '.pv{padding:calc(var(--pv-top,96px) + 26px) 0 70px;font-family:Outfit,sans-serif}',
    '.pv *,.pv *::before,.pv *::after{box-sizing:border-box}',
    '.pv a{color:inherit;text-decoration:none}',
    'html body.pv-on:not(.mm-open) nav.glass-nav,html body.pv-on:not(.mm-open) nav.glass-nav.nav-scrolled{background:rgba(5,9,19,.93)!important}',
    '@media (min-width:721px){body.pv-on .float-ui .float-box{border-color:#1a1714!important}body.pv-on .float-ui .float-btn{color:#1a1714!important}}',
    ".pv-sh{--bg:#F6F3EC;--mat:#E7E2D7;--ink:#26221E;--dim:#62584E;--ac:#A12C1C;--hr:rgba(38,34,30,.34);--band:#8E2B1F;--bi:#F3ECDD;--df:'Libre Caslon Display';--k:.98;--b:1px solid var(--ink);--h:.5px solid var(--hr);position:relative;width:680px;margin:0 auto;padding:5px;background:var(--bg);color:var(--ink);font-family:'EB Garamond','Noto Serif SC','Songti SC',serif;font-size:16px;line-height:1.5;font-feature-settings:'onum' 1;text-align:left}",
    ".pv-gn{position:absolute;inset:0;pointer-events:none;opacity:.26;mix-blend-mode:multiply;z-index:3;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .28 0 0 0 0 .2 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E\")}",
    ".pv::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;opacity:.26;mix-blend-mode:multiply;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .28 0 0 0 0 .2 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E\")}",
    '.pv-sh{z-index:1}',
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
    '.pv-tg{font-style:italic;font-size:15.5px;line-height:1.25;margin-top:12px;color:var(--dim);text-wrap:balance}',
    '.pv-orn{display:flex;align-items:center;gap:12px;max-width:220px;margin:14px auto 0}.pv-orn i{flex:1;border-top:var(--h)}.pv-orn b{width:5px;height:5px;background:var(--ac);transform:rotate(45deg)}',
    '.pv-mr{border-top:2px solid var(--ink);padding-top:2px}',
    '.pv-nr{display:flex;align-items:center;border-top:var(--h);border-bottom:var(--b)}',
    '.pv-nv{display:flex;align-items:center;gap:18px;white-space:nowrap;padding:13px 0;flex:1;min-width:0}',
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
    '.pv-it{display:flex;gap:2px;padding:13px 0;border-bottom:var(--h)}',
    '.pv-ab{display:flex;justify-content:space-between;align-items:baseline;background:var(--ink);color:var(--bg)!important;padding:13px 14px;outline:1px solid color-mix(in srgb,var(--bg) 55%,transparent);outline-offset:-5px}',
    /* rubriques */
    '.pv-c3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:20px 0 28px}',
    '.pv-c3>a{padding:0 18px;border-left:var(--h)}.pv-c3>a:first-child{padding-left:0;border-left:0}.pv-c3>a:last-child{padding-right:0}',
    '.pv-lr{display:block;margin:0 0 28px;padding:24px;background:var(--band);color:var(--bi)!important;border:1px solid var(--band);outline:1px solid color-mix(in srgb,var(--bi) 62%,transparent);outline-offset:-7px}',
    '.pv-pq{font-size:calc(25px*var(--k));line-height:1.22;margin-top:14px}',
    /* bandeau : image teintée dans le ton du panneau */
    '.pv-lr.pv-im{display:grid;grid-template-columns:minmax(0,1fr) 160px;gap:24px}',
    '.pv-lc{display:flex;flex-direction:column}.pv-lc>.pv-cap:last-child{margin-top:auto}',
    '.pv-md{display:flex}.pv-md img{width:100%;min-height:124px;object-fit:cover;mix-blend-mode:multiply;filter:grayscale(1) contrast(1.15)}',
    /* planche de l'article de une */
    '.pv-fg{margin:0}.pv-pl{position:relative;background:var(--mat);padding:27px 16px}.pv-an{position:absolute}',
    '.pv-iw{overflow:hidden}.pv-iw img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;filter:grayscale(1) contrast(1.12)}',
    '.pv-fc{font-style:italic;font-size:14px;line-height:1.4;margin:8px 0 22px}',
    '.pv-ar .pv-fg{margin-top:24px}.pv-ar .pv-fc{margin-bottom:4px}',
    /* recherche */
    '.pv-sb{flex:none;display:flex;align-items:center;background:none;border:0;margin:0;padding:6px 0 6px 12px;color:var(--ink);cursor:pointer;-webkit-appearance:none;appearance:none}',
    '.pv-sr{padding:16px 0 4px}.pv-sr[hidden]{display:none}',
    ".pv-si{display:block;width:100%;background:none;border:0;border-bottom:var(--b);border-radius:0;padding:2px 0 8px;font-family:'EB Garamond','Noto Serif SC',serif;font-style:italic;font-size:19px;line-height:1.3;color:var(--ink);outline:0;-webkit-appearance:none;appearance:none}",
    '.pv-si::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none}',
    '.pv-so a{display:flex;align-items:baseline;gap:14px;padding:11px 0;border-bottom:var(--h)}',
    '.pv-so .pv-cap{flex:none;min-width:96px}.pv-so .pv-hl{font-size:calc(17.5px*var(--k));line-height:1.22}',
    '.pv-so p{font-style:italic;color:var(--dim);font-size:15.5px;padding:11px 0 6px}',
    /* pied */
    '.pv-ft{display:grid;grid-template-columns:1.2fr 1.3fr 1.2fr .75fr;margin-top:6px;border-top:var(--b);border-bottom:var(--h)}',
    '.pv-ft>div{padding:18px 14px;border-left:var(--h)}.pv-ft>div:first-child{padding-left:0;border-left:0}.pv-ft>div:last-child{padding-right:0}',
    ".pv-fn{font-family:var(--df),'EB Garamond','Noto Serif SC',serif;font-size:17px;line-height:1.2;letter-spacing:4px;text-transform:uppercase;text-wrap:balance}",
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
    '.pv-sh[lang^=zh] .pv-hl{letter-spacing:0;line-height:1.3}',
    '.pv-sh[lang^=zh] .pv-tx p{line-height:1.9;text-align:justify}.pv-sh[lang^=zh] .pv-bd{line-height:1.85;text-align:justify}',
    '.pv-sh[lang^=zh] .pv-sd,.pv-sh[lang^=zh] .pv-asd{line-height:1.65}.pv-sh[lang^=zh] .pv-sf{line-height:1.6}',
    /* échelle du bureau */
    '@media (min-width:900px){.pv-sh{zoom:1.18}}',
    '@media (min-width:1150px){.pv-sh{zoom:1.32}}',
    '@media (min-width:1500px){.pv-sh{zoom:1.46}}',
    /* mobile */
    '@media (max-width:560px){',
    '.pv{padding:var(--pv-top,176px) 0 0}',
    'body.pv-on .float-ui .float-box{background:rgba(246,243,236,.94)!important}',
    '.pv-sh{width:auto;margin:0;padding:0}',
    '.pv-gn{opacity:.2}.pv::before{opacity:.2}',
    '.pv-fr{border:0;box-shadow:none}',
    '.pv-ct{padding:0 22px 34px}',
    '.pv-mh{padding:34px 0 22px}',
    '.pv-np{font-size:min(22px,5.6vw);letter-spacing:min(4px,1vw);padding-left:min(4px,1vw);white-space:nowrap}',
    '.pv-tg{font-size:14.5px;margin-top:11px}',
    '.pv-orn{display:none}',
    '.pv-mr{border-top:1px solid var(--ink);border-bottom:var(--h);padding-top:0}',
    '.pv-nr{border-top:0;border-bottom:0}',
    '.pv-nv{margin:0 0 0 -22px;padding:14px 22px;gap:24px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent)}',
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
    '.pv-c3>a{display:block;padding:13px 0!important;border-left:0!important}',
    '.pv-c3 .pv-hl{font-size:20px!important;line-height:1.16}',
    '.pv-c3 .pv-sf{font-size:15px;line-height:1.4;margin-top:5px}',
    '.pv-c3 .pv-cap{display:none}',
    '.pv-lr{margin:2px -22px 32px;padding:32px 22px 30px;border:0;outline:0}',
    '.pv-lr.pv-im{grid-template-columns:minmax(0,1fr) 104px;gap:18px}.pv-md img{min-height:118px}',
    '.pv-pl{padding:25px 12px}.pv-an{font-size:9.5px}.pv-fc{margin-bottom:18px}',
    '.pv-sb{padding:12px 0 12px 12px}.pv-sr{padding-top:4px}.pv-so .pv-cap{min-width:84px}.pv-so a:last-child{border-bottom:0}',
    '.pv-pq{font-size:27px;line-height:1.15;margin-top:16px}',
    '.pv-ft{grid-template-columns:1fr 1fr;margin-top:0;border-bottom:0}',
    '.pv-ft>div{padding:18px 0!important;border-left:0!important}.pv-ft>div:nth-child(n+3){border-top:var(--h)}',
    '.pv-ft>div:nth-child(even){padding-left:16px!important}',
    '.pv-fn{font-size:13.5px;letter-spacing:3px}',
    '.pv-bl{border-top:var(--h)}',
    '.pv-art .pv-mh{padding:22px 0 16px}.pv-art .pv-np{font-size:min(17px,4.4vw);letter-spacing:min(4px,1vw);padding-left:min(4px,1vw)}',
    '.pv-ar{padding:24px 0 10px}',
    '.pv-bk{margin-bottom:24px}',
    '.pv-at{font-size:34px;line-height:1.04;letter-spacing:-.6px}',
    '.pv-asd{font-size:18px;line-height:1.44;margin-top:15px}',
    '.pv-am{margin-top:20px}',
    '.pv-tx p{font-size:17px;line-height:1.62}',
    '.pv-rf{border-top:1px solid var(--ink)}',
    '.pv-pn{gap:16px;margin-bottom:26px}',
    '}',
    /* grand format : trois colonnes, Opinion en tribune */
    ".pv-rc{display:contents}.pv-ow{display:block}",
    ".pv-a1{left:16px;top:8px}.pv-a2{right:16px;top:8px}.pv-a3{left:16px;bottom:8px}.pv-a4{right:16px;bottom:8px}",
    ".pv-od,.pv-oo{display:none}",
    "a.pv-cd:nth-of-type(n+3),a.pv-it:nth-of-type(n+4){display:none}",
    ":is(.v1,.v2,.v3) :is(.pv-sd,.pv-sf,.pv-bd p,.pv-tx p,.pv-fc,.pv-od,.pv-asd){text-wrap:pretty}",
    ":is(.v1,.v2,.v3) .pv-r{font-weight:500}",
    ".v2 .pv-ob{border:0;box-shadow:none;border-top:2px solid var(--ac);background:color-mix(in srgb,var(--ac) 7%,var(--bg));padding:13px 14px 3px}",
    ":is(.v2,.v3) .pv-oh{font-family:Outfit,sans-serif;font-style:normal;font-size:9.6px;line-height:1.3;letter-spacing:2px;text-transform:uppercase;font-weight:500;border-bottom:0;padding-bottom:0}",
    ".v2 .pv-os{padding:12px 0 13px;border-bottom:.5px solid color-mix(in srgb,var(--ac) 36%,transparent)}",
    ".v2 .pv-os:last-child{border-bottom:0}",
    ".v2 .pv-oi{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-size:18.5px;line-height:1.16;letter-spacing:-.2px}",
    ".v2 .pv-od{display:block;font-style:italic;color:var(--dim);font-size:14px;line-height:1.42;margin-top:5px}",
    "@media (min-width:561px){",
    ":is(.v1,.v2,.v3) .pv-cap{font-size:9.6px;letter-spacing:1.75px}",
    ":is(.v1,.v2,.v3) .pv-sh{--hr:rgba(38,34,30,.3);width:720px;padding:0}",
    ":is(.v1,.v2) .pv-gn{background-size:calc(240px/var(--z,1));opacity:.2}",
    ".pv:is(.v1,.v2)::before{opacity:.2}",
    ":is(.v1,.v2) .pv-fr{box-shadow:none}",
    ":is(.v1,.v2) .pv-fr::after{content:\"\";position:absolute;inset:3px;border:.5px solid var(--ink);pointer-events:none;z-index:4}",
    ":is(.v1,.v2) .pv-ct{padding:0 34px 26px}",
    ":is(.v1,.v2) .pv-mh{padding:42px 0 30px}",
    ":is(.v1,.v2,.v3) .pv-np{font-size:31px;letter-spacing:8px;padding-left:8px;white-space:nowrap}",
    ":is(.v1,.v2,.v3) .pv-art .pv-np{font-size:24px;letter-spacing:6px;padding-left:6px}",
    ":is(.v1,.v2,.v3) .pv-tg{font-size:15px;margin-top:13px}",
    ":is(.v1,.v2) .pv-mr{border-top:1px solid var(--ink);padding-top:2px}",
    ":is(.v1,.v2) .pv-nr{border-top:.5px solid var(--ink);border-bottom:.5px solid var(--ink)}",
    ":is(.v1,.v2,.v3) .pv-nv{gap:20px;padding:12px 0}",
    ":is(.v1,.v2,.v3) .pv-lw{padding:26px 22px 0 0}",
    ":is(.v1,.v2,.v3) .pv-lb{padding:0 22px 24px 0}",
    ":is(.v1,.v2,.v3) .pv-rl{padding:26px 0 24px 22px}",
    ":is(.v1,.v2,.v3) .pv-lh{font-size:34px;margin-top:11px}",
    ":is(.v1,.v2,.v3) .pv-sd{font-size:17px;line-height:1.5;margin-top:13px}",
    ":is(.v1,.v2,.v3) .pv-by{margin:15px 0 20px}",
    ":is(.v1,.v2,.v3) .pv-bd{font-size:15.5px;line-height:1.62}",
    ":is(.v1,.v2,.v3) .pv-dc{font-size:76px;padding:5px 8px 0 0}",
    ":is(.v1,.v2) .pv-pl{padding:24px 13px}",
    ":is(.v1,.v2) :is(.pv-a1,.pv-a3){left:13px}:is(.v1,.v2) :is(.pv-a2,.pv-a4){right:13px}",
    ":is(.v1,.v2,.v3) .pv-an{font-size:8.8px;letter-spacing:1.6px}",
    ":is(.v1,.v2,.v3) .pv-fc{font-size:13.5px}",
    ":is(.v1,.v2,.v3) .pv-cd .pv-hl{font-size:19px!important}",
    ":is(.v1,.v2,.v3) .pv-sf{font-size:14.5px}",
    ":is(.v1,.v2,.v3) .pv-c3 .pv-hl{font-size:19.5px!important}",
    ":is(.v1,.v2) .pv-ab{outline:.5px solid color-mix(in srgb,var(--bg) 60%,transparent);outline-offset:-4px;padding:12px 14px}",
    ":is(.v1,.v2) .pv-lr{outline:.5px solid color-mix(in srgb,var(--bi) 70%,transparent);outline-offset:-6px}",
    "}",
    "@media (min-width:900px){:is(.v1,.v2,.v3) .pv-sh{zoom:1.1;--z:1.1}}",
    "@media (min-width:1000px){",
    ".v2 .pv-sh{width:900px;zoom:1;--z:1}",
    ".v2 .pv-gr{grid-template-columns:minmax(0,1fr) minmax(0,2.2fr) minmax(0,1fr)}",
    ".v2 .pv-lw{grid-column:2;padding:26px 24px 0;border-left:var(--h)}",
    ".v2 .pv-lb{grid-column:2;padding:0 24px 24px;border-left:var(--h)}",
    ".v2 .pv-rl{display:contents}",
    ".v2 .pv-cds{display:flex;flex-direction:column;grid-column:1;grid-row:1/span 2;padding:26px 24px 24px 0}",
    ".v2 a.pv-cd:nth-of-type(n+3){display:flex}.v2 a.pv-it:nth-of-type(n+4){display:flex}.v2 .pv-rel{display:none}",
    ".v2 .pv-cd,.v2 .pv-cd+.pv-cd{display:flex;flex-direction:column;flex:1 1 auto;padding:0;border-bottom:0}",
    ".v2 .pv-cd:first-child{flex:none}.v2 .pv-cd+.pv-cd::before{content:\"\";flex:1 0 35px;background:linear-gradient(var(--hr),var(--hr)) center/100% 1px no-repeat}",
    ".v2 .pv-rc{display:flex;flex-direction:column;grid-column:3;grid-row:1/span 2;padding:26px 0 24px 24px}",
    ".v2 .pv-lh{font-size:38px}",
    ".v2 .pv-np{font-size:40px;letter-spacing:11px;padding-left:11px}",
    ".v2 .pv-art .pv-np{font-size:26px;letter-spacing:7px;padding-left:7px}",
    ".v2 .pv-sd{font-size:17.5px}",
    ".v2 .pv-lr.pv-im{grid-template-columns:minmax(0,1fr) 210px}",
    ".v2 .pv-pq{font-size:27px}",
    "}",
    "@media (min-width:1150px){.v2 .pv-sh{zoom:1.1;--z:1.1}}",
    "@media (min-width:1320px){.v2 .pv-sh{zoom:1.2;--z:1.2}}",
    "@media (min-width:1560px){.v2 .pv-sh{zoom:1.32;--z:1.32}}",
    "@media (max-width:560px){",
    ":is(.v1,.v2,.v3) .pv-cap{font-size:10.5px;letter-spacing:1.7px}",
    ".pv:is(.v1,.v2)::before,:is(.v1,.v2) .pv-gn{opacity:.15}",
    ".v2 .pv-ob{margin:0 -22px;padding:16px 22px 6px}",
    ":is(.v2,.v3) .pv-oh{font-size:10.5px}",
    ".v2 .pv-os:last-child{padding-bottom:16px}",
    ".v2 .pv-oi{font-size:20px}.v2 .pv-od{font-size:15px}",
    "}",
    "@media (min-resolution:2dppx){.v2 .pv-cd+.pv-cd::before{background-size:100% .5px}}",
    "@media (min-width:561px) and (max-width:899px){.pv .pv-sh{zoom:var(--zs,1);--z:var(--zs,1)}}",
    "@media (max-width:560px){.pv-fs{display:block;height:0;overflow:hidden}}",
    /* titres : propositions (aperçu) */
    ".ta .pv-c3 .pv-hl{font-size:23px!important;line-height:1.13}",
    ".ta .pv-cd .pv-hl{font-size:21px!important;line-height:1.14}",
    ".ta .pv-oi{font-size:20.5px}",
    ".ta .pv-it .pv-hl{font-size:18.5px!important}",
    ".tb :is(.pv-c3 .pv-hl,.pv-cd .pv-hl,.pv-it .pv-hl,.pv-oi){font-family:\"Libre Caslon Text\",\"Libre Caslon Display\",\"EB Garamond\",\"Noto Serif SC\",serif;letter-spacing:-.15px}",
    ".tb .pv-c3 .pv-hl{font-size:18.5px!important;line-height:1.24}",
    ".tb .pv-cd .pv-hl{font-size:17.5px!important;line-height:1.24}",
    ".tb .pv-oi{font-size:17px;line-height:1.24}",
    ".tb .pv-it .pv-hl{font-size:16px!important;line-height:1.28!important}",
    ".tc .pv-c3 .pv-hl{font-size:21.5px!important;line-height:1.14}",
    ".tc .pv-c3>a::before{content:\"\";display:block;width:20px;border-top:2px solid var(--ac);margin:2px 0 10px}",
    ".tc .pv-cd .pv-hl{font-size:20.5px!important;line-height:1.14}",
    ".tc .pv-oi{font-size:19.5px}",
    "@media (max-width:560px){",
    ":is(.ta,.tb) .pv-c3>a{padding:17px 0 16px!important;border-top:var(--h)}",
    ":is(.ta,.tb) .pv-c3>a:first-child{border-top:0;padding-top:11px!important}",
    ".ta .pv-c3 .pv-hl{font-size:26px!important;line-height:1.12}",
    ".ta .pv-c3 .pv-sf{font-size:14.5px;margin-top:6px}",
    ".ta .pv-cd .pv-hl{font-size:22px!important}",
    ".ta .pv-oi{font-size:23px}",
    ".tb .pv-c3 .pv-hl{font-size:21px!important;line-height:1.2}",
    ".tb .pv-cd .pv-hl{font-size:18px!important}",
    ".tb .pv-oi{font-size:19.5px}",
    ".tc .pv-c3>a{padding:15px 0 17px!important}",
    ".tc .pv-c3 .pv-hl{font-size:24px!important;line-height:1.13}",
    ".tc .pv-c3>a::before{width:24px;margin:0 0 11px}",
    ".tc .pv-cd .pv-hl{font-size:21px!important}",
    ".tc .pv-oi{font-size:22px}",
    "}",
    /* ordre sur téléphone : propositions (aperçu) */
    "@media (max-width:560px){",
    ".o1 .pv-nr{align-items:flex-start}",
    ".o1 .pv-nv{flex-wrap:wrap;justify-content:flex-start;overflow:visible;-webkit-mask-image:none;mask-image:none;margin:0;padding:14px 0 13px;gap:11px 22px}",
    ".o1 .pv-nv a:last-child{padding-right:0}",
    ".o1 .pv-sb{padding:13px 0 0 12px}",
    ".o1:not(.r1,.r2,.r3,.r4,.r5,.r6,.r7,.r8,.r9,.ra,.rb,.rc,.rd,.re,.rf,.rg,.rh,.ri,.rj,.rk,.rl,.rm,.rn,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif) .pv-sec{border-top:3px double var(--ink);padding-top:15px;justify-content:flex-start;align-items:center;gap:10px}",
    ".o1:not(.r1,.r2,.r3,.r4,.r5,.r6,.r7,.r8,.r9,.ra,.rb,.rc,.rd,.re,.rf,.rg,.rh,.ri,.rj,.rk,.rl,.rm,.rn,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif) .pv-sec::before{content:\"\";flex:none;width:6px;height:6px;background:var(--ac);transform:rotate(45deg)}",
    ".o1:not(.r1,.r2,.r3,.r4,.r5,.r6,.r7,.r8,.r9,.ra,.rb,.rc,.rd,.re,.rf,.rg,.rh,.ri,.rj,.rk,.rl,.rm,.rn,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif) .pv-sec .pv-sl{font-size:24px}",
    ".o1 .pv-c3{padding-bottom:34px}",
    ":is(.o2,.o3) .pv-ct{display:flex;flex-direction:column}",
    ":is(.o2,.o3) .pv-lr{order:5}:is(.o2,.o3) .pv-ft{order:6}:is(.o2,.o3) .pv-bl{order:7}",
    ".o2 .pv-sec{cursor:pointer;align-items:center;padding:16px 0 15px;position:relative;-webkit-tap-highlight-color:transparent}",
    ".o2 .pv-pm{display:block;position:absolute;right:0;top:50%;transform:translateY(-50%);font:300 25px/1 Outfit,sans-serif;color:var(--ac);letter-spacing:0}.o2 .pv-pm::before{content:\"+\"}.o2.r3 .pv-pm{right:22px}",
    ".o2 .pv-open .pv-pm::before{content:\"\\2013\"}",
    ".o2 .pv-sec+.pv-c3{display:none}",
    ".o2 .pv-sec.pv-open+.pv-c3{display:block;padding-top:0}",
    ".o2:not(.r1,.r2,.r3,.r4,.r5,.r6,.r7,.r8,.r9,.ra,.rb,.rc,.rd,.re,.rf,.rg,.rh,.ri,.rj,.rk,.rl,.rm,.rn,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif) .pv-sec .pv-sl{font-size:23px}",
    ".o2 .pv-lr{margin-top:0}",
    ".o3 .pv-c3>a{border-top:var(--h);padding:13px 0 12px!important}",
    ".o3 .pv-c3>a:first-child{border-top:0;padding:10px 0 17px!important}",
    ".o3 .pv-c3>a:first-child .pv-hl{font-size:25px!important;line-height:1.16}",
    ".o3 .pv-c3>a:first-child .pv-sf{font-size:15.5px}",
    ".o3 .pv-c3>a:not(:first-child) .pv-sf{display:none}",
    ".o3 .pv-c3>a:not(:first-child) .pv-hl{font-size:18px!important}",
    ".o3:not(.r1,.r2,.r3,.r4,.r5,.r6,.r7,.r8,.r9,.ra,.rb,.rc,.rd,.re,.rf,.rg,.rh,.ri,.rj,.rk,.rl,.rm,.rn,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif) .pv-sec .pv-sl{font-size:23px}",
    "}",
    /* intitulés de rubrique : propositions (aperçu) */
    ".pv-pm{display:none}",
    ".r1 .pv-sec{display:block;text-align:center;padding-top:19px}",
    ".r1 .pv-sec .pv-sl{display:block;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-size:19px;line-height:1.15;letter-spacing:6px;padding-left:6px;text-transform:uppercase}",
    ".r1 .pv-sec::after{content:\"\";display:block;height:8px;margin:10px auto 0;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='92' height='8'%3E%3Cpath d='M0 4h37M55 4h37' stroke='%2326221E' stroke-opacity='.45' stroke-width='.7'/%3E%3Cpath d='M46 1l3 3-3 3-3-3z' fill='%23A12C1C'/%3E%3C/svg%3E\") center/92px 8px no-repeat}",
    ".r1 .pv-ix .pv-sec .pv-sl{font-size:14.5px;letter-spacing:4px;padding-left:4px}",
    ".r1 .pv-c3{padding-top:16px}",
    ".r2 .pv-sec{display:flex;justify-content:center;align-items:center;position:relative;border-top:0;padding:6px 0 2px}",
    ".r2 .pv-sec::before{content:\"\";position:absolute;left:0;right:0;top:50%;border-top:1px solid var(--ink)}",
    ".r2 .pv-sec .pv-sl{position:relative;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-size:14.5px;line-height:1;letter-spacing:4.5px;text-transform:uppercase;background:var(--bg);border:1px solid var(--ink);outline:.5px solid var(--ink);outline-offset:2px;padding:10px 14px 9px 18.5px;margin:3px 0}",
    ".r2 .pv-ix .pv-sec .pv-sl{font-size:12.5px;letter-spacing:3.5px;padding:8px 10px 7px 13.5px}",
    ".r2 .pv-c3{padding-top:14px}",
    ".r3 .pv-sec{display:flex;justify-content:flex-start;align-items:center;gap:10px;border-top:2px solid var(--ac);background:color-mix(in srgb,var(--ac) 7%,var(--bg));padding:10px 14px 9px}",
    ".r3 .pv-sec::before{content:\"\";flex:none;width:6px;height:6px;background:var(--ac);transform:rotate(45deg)}",
    ".r3 .pv-sec .pv-sl{font-size:20px;line-height:1.15}",
    ".r3 .pv-c3{padding-top:16px}",
    "@media (max-width:560px){",
    ".r1 .pv-sec{border-top:3px double var(--ink);padding-top:22px}.r1 .pv-sec .pv-sl{font-size:20px}.r1 .pv-c3{padding-top:6px}",
    ".r2 .pv-sec{padding:8px 0 4px}.r2 .pv-sec .pv-sl{font-size:15.5px;padding:11px 16px 10px 20.5px}.r2 .pv-c3{padding-top:8px}",
    ".r3 .pv-sec{margin:0 -22px;padding:14px 22px 13px}.r3 .pv-sec .pv-sl{font-size:23px}.r3 .pv-c3{padding-top:8px}",
    "}",
    /* Opinion sur téléphone : propositions (aperçu) */
    ".r1 .pv-ob .pv-oh{display:block;text-align:center;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:19px;line-height:1.15;letter-spacing:6px;padding:4px 0 0 6px;text-transform:uppercase;color:var(--ink)}",
    ".r1 .pv-ob .pv-oh::after{content:\"\";display:block;height:8px;margin:10px auto 4px;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='92' height='8'%3E%3Cpath d='M0 4h37M55 4h37' stroke='%2326221E' stroke-opacity='.45' stroke-width='.7'/%3E%3Cpath d='M46 1l3 3-3 3-3-3z' fill='%23A12C1C'/%3E%3C/svg%3E\") center/92px 8px no-repeat}",
    ".r2 .pv-ob .pv-oh{display:table;margin:2px auto 8px;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:14.5px;line-height:1;letter-spacing:4.5px;text-transform:uppercase;color:var(--ink);border:1px solid var(--ink);outline:.5px solid var(--ink);outline-offset:2px;padding:10px 14px 9px 18.5px}",
    ".r3 .pv-ob .pv-oh{display:flex;align-items:center;gap:10px;font-family:\"EB Garamond\",\"Noto Serif SC\",serif;font-style:italic;font-weight:400;font-size:20px;line-height:1.15;letter-spacing:0;text-transform:none;color:var(--ink)}",
    ".r3 .pv-ob .pv-oh::before{content:\"\";flex:none;width:6px;height:6px;background:var(--ac);transform:rotate(45deg)}",
    "@media (max-width:560px){",
    ".r1 .pv-ob .pv-oh{font-size:20px}.r2 .pv-ob .pv-oh{font-size:15.5px;padding:11px 16px 10px 20.5px}.r3 .pv-ob .pv-oh{font-size:23px}",
    ":is(.p1,.p2,.p3):not(.r1,.r2,.r3,.r4,.r5,.r6,.r7,.r8,.r9,.ra,.rb,.rc,.rd,.re,.rf,.rg,.rh,.ri,.rj,.rk,.rl,.rm,.rn,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif) .pv-ob .pv-oh{font-family:\"EB Garamond\",\"Noto Serif SC\",serif;font-style:italic;font-weight:400;font-size:21px;line-height:1.2;letter-spacing:0;text-transform:none;color:var(--ink)}",
    ".p1 .pv-ob{display:grid;grid-template-rows:auto 1fr;grid-auto-flow:column;grid-auto-columns:74%;column-gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-left:22px;margin:0 -22px;padding:16px 22px 26px;background:none;border-top:1px solid var(--ink);scrollbar-width:none}",
    ".p1 .pv-ob::-webkit-scrollbar{display:none}",
    ".p1 .pv-ob .pv-oh{grid-row:1;grid-column:1/span 3;position:sticky;left:0;width:calc(100vw - 44px);margin:0 0 14px}",
    ".p1 .pv-oo{display:none}",
    ".p1 .pv-os{grid-row:2;scroll-snap-align:start;background:color-mix(in srgb,var(--ac) 7%,var(--bg));border-top:2px solid var(--ac);border-bottom:0;padding:15px 16px 18px}",
    ".p1 .pv-os:last-child{padding-bottom:18px}",
    ".p2 .pv-ob{background:none;border-top:1px solid var(--ink);margin:0 0 6px;padding:16px 0 4px;text-align:center}",
    ".p2 .pv-os{border-bottom:0;padding:20px 6px 22px}",
    ".p2 .pv-os+.pv-os{border-top:var(--h)}",
    ".p2 .pv-os::before{content:\"\\201C\";display:block;height:24px;font-family:var(--df),serif;font-size:58px;line-height:.86;color:var(--ac)}",
    ".p2 .pv-ow{display:flex;flex-direction:column;align-items:center}",
    ".p2 .pv-ow .pv-cap{order:3;margin-top:11px}",
    ".p2 .pv-oi{font-size:24px;line-height:1.16}",
    ".p2 .pv-od{font-size:15.5px;max-width:30ch}",
    ".p2 .pv-os:last-child{padding-bottom:24px}",
    ".p3 .pv-ob{background:var(--ink);border-top:0;margin:0 -22px;padding:22px 22px 6px}",
    ".p3 .pv-ob .pv-oh{color:var(--bg)!important}",
    ".p3.r2 .pv-ob .pv-oh{border-color:var(--bg);outline-color:var(--bg)}",
    ".p3 .pv-os{border-bottom:.5px solid rgba(246,243,236,.22)}",
    ".p3 .pv-os:last-child{border-bottom:0}",
    ".p3 .pv-os .pv-cap{color:#D98A77!important}",
    ".p3 .pv-oi{color:var(--bg)}",
    ".p3 .pv-od{color:rgba(246,243,236,.74)}",
    "}",
    /* intitulés de rubrique : seconde série de propositions (aperçu) */
    ".r4 .pv-sec{display:block;padding-top:15px}",
    ".r4 .pv-sec .pv-sl,.r4 .pv-ob .pv-oh{display:block;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:29px;line-height:1.05;letter-spacing:-.2px;text-transform:none;color:var(--ink);border:0;padding:0}",
    ".r4 .pv-sec::after,.r4 .pv-ob .pv-oh::after{content:\"\";display:block;width:34px;border-top:2px solid var(--ac);margin-top:11px}",
    ".r4 .pv-ix .pv-sec .pv-sl{font-size:22px}",
    ".r4 .pv-c3{padding-top:18px}",
    ".r5 .pv-sec{display:block;padding-top:11px}",
    ".r5 .pv-sec .pv-sl,.r5 .pv-ob .pv-oh{display:block;font-family:\"EB Garamond\",\"Noto Serif SC\",serif;font-style:italic;font-weight:400;font-size:27px;line-height:1.1;letter-spacing:0;text-transform:none;color:var(--ink);border:0;padding:0}",
    ".r5 .pv-sec .pv-sl::first-letter,.r5 .pv-ob .pv-oh::first-letter{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-size:1.5em;color:var(--ac);padding-right:1px}",
    ".r5 .pv-ix .pv-sec .pv-sl{font-size:21px}",
    ".r5 .pv-c3{padding-top:14px}",
    ".r6 .pv-sec{display:block;border-top:1px solid var(--ink);padding-top:0;line-height:0}",
    ".r6 .pv-sec .pv-sl,.r6 .pv-ob .pv-oh{display:inline-block;background:var(--ac);color:var(--bi)!important;font-family:Outfit,sans-serif;font-style:normal;font-weight:500;font-size:10px;line-height:1;letter-spacing:2.6px;text-transform:uppercase;border:0;padding:8px 12px 7px 14.6px}",
    ".r6 .pv-c3{padding-top:18px}",
    ".r7 .pv-sec{display:block;border-top:0;padding-top:0}",
    ".r7 .pv-sec .pv-sl,.r7 .pv-ob .pv-oh{display:block;background:var(--band);color:var(--bi)!important;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:15px;line-height:1.1;letter-spacing:5px;text-transform:uppercase;border:0;padding:12px 14px 11px 19px;outline:.5px solid color-mix(in srgb,var(--bi) 70%,transparent);outline-offset:-4px}",
    ".r7 .pv-ix .pv-sec .pv-sl{font-size:12.5px;letter-spacing:3.5px}",
    ".r7 .pv-c3{padding-top:18px}",
    "@media (max-width:560px){",
    ".r4 .pv-sec{border-top:3px double var(--ink);padding-top:18px}.r4 .pv-sec .pv-sl,.r4 .pv-ob .pv-oh{font-size:34px}.r4 .pv-c3{padding-top:10px}",
    ".r5 .pv-sec .pv-sl,.r5 .pv-ob .pv-oh{font-size:30px}.r5 .pv-c3{padding-top:6px}",
    ".r6 .pv-sec .pv-sl,.r6 .pv-ob .pv-oh{font-size:11px;padding:9px 13px 8px 15.6px}.r6 .pv-c3{padding-top:10px}",
    ".r7 .pv-sec .pv-sl,.r7 .pv-ob .pv-oh{font-size:16.5px;padding:14px 16px 13px 21px}.r7 .pv-c3{padding-top:10px}",
    ".r6.p1 .pv-ob{padding-top:0}.r6.p1 .pv-ob .pv-oh{width:auto;justify-self:start}",
    ".r7.p1 .pv-ob{border-top:0;padding-top:0}",
    "}",
    /* intitulés de rubrique : troisième série (aperçu) */
    "#pv-s-heritage{--em:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' fill='none' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M16 4 H32 Q44 4 44 16 V32 Q44 44 32 44 H16 Q4 44 4 32 V16 Q4 4 16 4 Z M27.4 15.7 L31.8 5.1 M24.0 9.0 L20.6 15.7 M24.0 9.0 L27.4 15.7 M32.3 20.6 L42.9 16.2 M34.6 13.4 L27.4 15.7 M34.6 13.4 L32.3 20.6 M32.3 27.4 L42.9 31.8 M39.0 24.0 L32.3 20.6 M39.0 24.0 L32.3 27.4 M27.4 32.3 L31.8 42.9 M34.6 34.6 L32.3 27.4 M34.6 34.6 L27.4 32.3 M20.6 32.3 L16.2 42.9 M24.0 39.0 L27.4 32.3 M24.0 39.0 L20.6 32.3 M15.7 27.4 L5.1 31.8 M13.4 34.6 L20.6 32.3 M13.4 34.6 L15.7 27.4 M15.7 20.6 L5.1 16.2 M9.0 24.0 L15.7 27.4 M9.0 24.0 L15.7 20.6 M20.6 15.7 L16.2 5.1 M13.4 13.4 L15.7 20.6 M13.4 13.4 L20.6 15.7' stroke='%2326221E' stroke-width='.75'/%3E%3Cpath d='M27.4 15.7 L32.3 20.6 L32.3 27.4 L27.4 32.3 L20.6 32.3 L15.7 27.4 L15.7 20.6 L20.6 15.7 Z' stroke='%23A12C1C' stroke-width='.9'/%3E%3C/svg%3E\")}#pv-s-diamonds{--em:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' fill='none' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M24 3 A21 21 0 1 1 23.99 3 Z M27.6 15.2 L32.0 4.6 M24.0 8.8 L20.4 15.2 M24.0 8.8 L27.6 15.2 M24.0 8.8 L19.9 3.4 M24.0 8.8 L28.1 3.4 M32.8 20.4 L43.4 16.0 M34.7 13.3 L27.6 15.2 M34.7 13.3 L32.8 20.4 M34.7 13.3 L35.7 6.5 M34.7 13.3 L41.5 12.3 M32.8 27.6 L43.4 32.0 M39.2 24.0 L32.8 20.4 M39.2 24.0 L32.8 27.6 M39.2 24.0 L44.6 19.9 M39.2 24.0 L44.6 28.1 M27.6 32.8 L32.0 43.4 M34.7 34.7 L32.8 27.6 M34.7 34.7 L27.6 32.8 M34.7 34.7 L41.5 35.7 M34.7 34.7 L35.7 41.5 M20.4 32.8 L16.0 43.4 M24.0 39.2 L27.6 32.8 M24.0 39.2 L20.4 32.8 M24.0 39.2 L28.1 44.6 M24.0 39.2 L19.9 44.6 M15.2 27.6 L4.6 32.0 M13.3 34.7 L20.4 32.8 M13.3 34.7 L15.2 27.6 M13.3 34.7 L12.3 41.5 M13.3 34.7 L6.5 35.7 M15.2 20.4 L4.6 16.0 M8.8 24.0 L15.2 27.6 M8.8 24.0 L15.2 20.4 M8.8 24.0 L3.4 28.1 M8.8 24.0 L3.4 19.9 M20.4 15.2 L16.0 4.6 M13.3 13.3 L15.2 20.4 M13.3 13.3 L20.4 15.2 M13.3 13.3 L6.5 12.3 M13.3 13.3 L12.3 6.5' stroke='%2326221E' stroke-width='.75'/%3E%3Cpath d='M27.6 15.2 L32.8 20.4 L32.8 27.6 L27.6 32.8 L20.4 32.8 L15.2 27.6 L15.2 20.4 L20.4 15.2 Z' stroke='%23A12C1C' stroke-width='.9'/%3E%3C/svg%3E\")}#pv-s-markets{--em:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' fill='none' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M15.0 3.0 L33.0 3.0 L39.0 9.0 L39.0 39.0 L33.0 45.0 L15.0 45.0 L9.0 39.0 L9.0 9.0 Z M18.0 7.5 L30.0 7.5 L34.5 12.0 L34.5 36.0 L30.0 40.5 L18.0 40.5 L13.5 36.0 L13.5 12.0 Z M15.0 3.0 L21.0 12.0 M33.0 3.0 L27.0 12.0 M39.0 9.0 L30.0 15.0 M39.0 39.0 L30.0 33.0 M33.0 45.0 L27.0 36.0 M15.0 45.0 L21.0 36.0 M9.0 39.0 L18.0 33.0 M9.0 9.0 L18.0 15.0' stroke='%2326221E' stroke-width='.75'/%3E%3Cpath d='M21.0 12.0 L27.0 12.0 L30.0 15.0 L30.0 33.0 L27.0 36.0 L21.0 36.0 L18.0 33.0 L18.0 15.0 Z' stroke='%23A12C1C' stroke-width='.9'/%3E%3C/svg%3E\")}#pv-s-maisons{--em:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' fill='none' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M13.0 4.0 L35.0 4.0 L44.0 13.0 L44.0 35.0 L35.0 44.0 L13.0 44.0 L4.0 35.0 L4.0 13.0 Z M16.0 9.5 L32.0 9.5 L38.5 16.0 L38.5 32.0 L32.0 38.5 L16.0 38.5 L9.5 32.0 L9.5 16.0 Z M13.0 4.0 L19.0 15.0 M35.0 4.0 L29.0 15.0 M44.0 13.0 L33.0 19.0 M44.0 35.0 L33.0 29.0 M35.0 44.0 L29.0 33.0 M13.0 44.0 L19.0 33.0 M4.0 35.0 L15.0 29.0 M4.0 13.0 L15.0 19.0 M19.0 15.0 L24.0 24.0 M29.0 15.0 L24.0 24.0 M33.0 19.0 L24.0 24.0 M33.0 29.0 L24.0 24.0 M29.0 33.0 L24.0 24.0 M19.0 33.0 L24.0 24.0 M15.0 29.0 L24.0 24.0 M15.0 19.0 L24.0 24.0' stroke='%2326221E' stroke-width='.75'/%3E%3Cpath d='M19.0 15.0 L29.0 15.0 L33.0 19.0 L33.0 29.0 L29.0 33.0 L19.0 33.0 L15.0 29.0 L15.0 19.0 Z' stroke='%23A12C1C' stroke-width='.9'/%3E%3C/svg%3E\")}#pv-s-clients{--em:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' fill='none' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M24 3 C29.5 12.5 40 21.5 40 31 A16 16 0 1 1 8 31 C8 21.5 18.5 12.5 24 3 Z M24.0 16.5 L24.0 3.0 M30.5 25.0 L38.6 23.4 M30.0 34.0 L37.3 40.0 M24.0 38.5 L24.0 47.0 M18.0 34.0 L10.7 40.0 M17.5 25.0 L9.4 23.4 M24.0 16.5 L33.0 15.5 M24.0 16.5 L15.0 15.5 M24.0 38.5 L31.5 45.2 M24.0 38.5 L16.5 45.2' stroke='%2326221E' stroke-width='.75'/%3E%3Cpath d='M24.0 16.5 L30.5 25.0 L30.0 34.0 L24.0 38.5 L18.0 34.0 L17.5 25.0 Z' stroke='%23A12C1C' stroke-width='.9'/%3E%3C/svg%3E\")}",
    ".pv-ob{--em:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' fill='none' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M24 2.5 C37 12 37 36 24 45.5 C11 36 11 12 24 2.5 Z M24.0 12.5 L24.0 2.5 M29.2 19.5 L33.4 17.0 M29.2 28.5 L33.4 31.0 M24.0 35.5 L24.0 45.5 M18.8 28.5 L14.6 31.0 M18.8 19.5 L14.6 17.0 M29.2 19.5 L30.2 9.5 M18.8 19.5 L17.8 9.5 M29.2 28.5 L30.2 38.5 M18.8 28.5 L17.8 38.5' stroke='%2326221E' stroke-width='.75'/%3E%3Cpath d='M24.0 12.5 L29.2 19.5 L29.2 28.5 L24.0 35.5 L18.8 28.5 L18.8 19.5 Z' stroke='%23A12C1C' stroke-width='.9'/%3E%3C/svg%3E\")}.pv-ix{--em:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' fill='none' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M24.0 5.0 L41.0 24.0 L24.0 43.0 L7.0 24.0 Z M24.0 5.0 L24.0 15.0 M41.0 24.0 L33.0 24.0 M24.0 43.0 L24.0 33.0 M7.0 24.0 L15.0 24.0' stroke='%2326221E' stroke-width='.75'/%3E%3Cpath d='M24.0 15.0 L33.0 24.0 L24.0 33.0 L15.0 24.0 Z' stroke='%23A12C1C' stroke-width='.9'/%3E%3C/svg%3E\")}",
    ".r8 .pv-sec{display:block;text-align:center;border-top:0;padding-top:0}",
    ".r8 .pv-sec::before,.r8 .pv-ob .pv-oh::before{content:\"\";display:block;height:46px;margin-bottom:11px;background:var(--em) center/44px 44px no-repeat,linear-gradient(var(--ink),var(--ink)) left center/calc(50% - 38px) 1px no-repeat,linear-gradient(var(--ink),var(--ink)) right center/calc(50% - 38px) 1px no-repeat}",
    ".r8 .pv-sec .pv-sl,.r8 .pv-ob .pv-oh{display:block;text-align:center;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:18px;line-height:1.15;letter-spacing:6px;padding:0 0 0 6px;text-transform:uppercase;color:var(--ink);border:0}",
    ".r8 .pv-ix .pv-sec::before{height:34px;background-size:30px 30px,calc(50% - 26px) 1px,calc(50% - 26px) 1px}.r8 .pv-ix .pv-sec .pv-sl{font-size:13.5px;letter-spacing:4px;padding-left:4px}",
    ".r8 .pv-c3{padding-top:18px}",
    ".pv-ls{display:flex;justify-content:space-between;align-items:baseline}.pv-ls b{font-weight:400}.pv-ls i{flex:0 0 .5em}",
    ".r9 .pv-sec{display:block;border-top:3px double var(--ink);border-bottom:3px double var(--ink);padding:13px 1px 11px}",
    ".r9 .pv-sec .pv-sl,.r9 .pv-ob .pv-oh{display:block;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:25px;line-height:1;letter-spacing:0;text-transform:uppercase;color:var(--ink);padding:0}",
    ".r9 .pv-ob .pv-oh{border:0;border-top:3px double var(--ink);border-bottom:3px double var(--ink);padding:13px 1px 11px}",
    ".r9 .pv-ix .pv-sec .pv-sl{font-size:17px}",
    ".r9 .pv-c3{padding-top:20px}",
    ".ra .pv-sec{display:block;position:relative;text-align:center;border:1px solid var(--ink);padding:17px 12px 16px}",
    ".ra .pv-sec::after,.ra .pv-ob .pv-oh::after{content:\"\";position:absolute;inset:3px;border:.5px solid var(--ink);pointer-events:none}",
    ".ra .pv-sec .pv-sl,.ra .pv-ob .pv-oh{display:block;text-align:center;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:27px;line-height:1.08;letter-spacing:-.1px;text-transform:none;color:var(--ink)}",
    ".ra .pv-ob .pv-oh{position:relative;border:1px solid var(--ink);padding:17px 12px 16px}",
    ".ra .pv-sec .pv-sl::after,.ra .pv-ob .pv-oh::before{content:\"\";display:block;width:5px;height:5px;margin:9px auto 0;background:var(--ac);transform:rotate(45deg)}",
    ".ra .pv-ob .pv-oh::before{position:absolute;left:50%;bottom:9px;margin:0 0 0 -2.5px}.ra .pv-ob .pv-oh{padding-bottom:27px}",
    ".ra .pv-ix .pv-sec{padding:11px 8px 10px}.ra .pv-ix .pv-sec .pv-sl{font-size:19px}",
    ".ra .pv-c3{padding-top:20px}",
    "@media (max-width:560px){",
    ".r8 .pv-sec .pv-sl,.r8 .pv-ob .pv-oh{font-size:19px}.r8 .pv-sec::before,.r8 .pv-ob .pv-oh::before{height:52px;background-size:50px 50px,calc(50% - 42px) 1px,calc(50% - 42px) 1px}.r8 .pv-c3{padding-top:10px}",
    ".r9 .pv-sec .pv-sl,.r9 .pv-ob .pv-oh{font-size:25px}.r9 .pv-c3{padding-top:12px}",
    ".ra .pv-sec .pv-sl,.ra .pv-ob .pv-oh{font-size:30px}.ra .pv-c3{padding-top:12px}",
    ":is(.r8,.r9,.ra).p1 .pv-ob{border-top:0;padding-top:0}",
    "}",
    /* intitulés de rubrique : quatrième série, sans ornement (aperçu) */
    ".rb .pv-sec{display:block;border-top:3px solid var(--ink);padding-top:9px}",
    ".rb .pv-sec .pv-sl,.rb .pv-ob .pv-oh{display:block;font-family:\"Libre Caslon Text\",\"Libre Caslon Display\",\"Noto Serif SC\",serif;font-style:normal;font-weight:700;font-size:19.5px;line-height:1.15;letter-spacing:-.1px;text-transform:none;color:var(--ink);border:0;padding:0}",
    ".rb .pv-ix .pv-sec .pv-sl{font-size:17px}",
    ".rc .pv-sec{display:block;border-top:2px solid var(--ink);padding-top:10px}",
    ".rc .pv-sec .pv-sl,.rc .pv-ob .pv-oh{display:block;font-family:Outfit,sans-serif;font-style:normal;font-weight:500;font-size:11px;line-height:1.2;letter-spacing:2.6px;text-transform:uppercase;color:var(--ink);border:0;padding:0}",
    ".rd .pv-sec{display:block;border-top:0;border-bottom:1px solid var(--ink);padding:0 0 10px}",
    ".rd .pv-sec .pv-sl,.rd .pv-ob .pv-oh{display:block;font-family:Outfit,sans-serif;font-style:normal;font-weight:300;font-size:26px;line-height:1.05;letter-spacing:-.4px;text-transform:none;color:var(--ink);border:0;padding:0}",
    ".rd .pv-ix .pv-sec .pv-sl{font-size:20px}",
    ":is(.rb,.rc,.rd) .pv-c3{padding-top:16px}",
    "@media (max-width:560px){",
    ".rb .pv-sec .pv-sl,.rb .pv-ob .pv-oh{font-size:22px}",
    ".rc .pv-sec .pv-sl,.rc .pv-ob .pv-oh{font-size:12.5px;letter-spacing:3px}",
    ".rd .pv-sec{margin-top:8px}.rd .pv-sec .pv-sl,.rd .pv-ob .pv-oh{font-size:31px}",
    ":is(.rb,.rc,.rd) .pv-c3{padding-top:6px}",
    ":is(.rb,.rc,.rd).p1 .pv-ob{border-top:0;padding-top:0}",
    ".rb.p1 .pv-ob .pv-oh{border-top:3px solid var(--ink);padding-top:9px}",
    ".rc.p1 .pv-ob .pv-oh{border-top:2px solid var(--ink);padding-top:10px}",
    ".rd.p1 .pv-ob .pv-oh{border-bottom:1px solid var(--ink);padding-bottom:10px;margin-top:8px}",
    "}",
    /* intitulés de rubrique : cinquième série (aperçu) — e Filet, f Ouverture, g Contraste */
    ".pv-sn{display:none}",
    ".re .pv-sec{display:flex;align-items:center;justify-content:flex-start;gap:16px;border:0;padding:0;margin-top:8px;font-size:31px;line-height:1}",
    ".re .pv-sec .pv-sl{flex:none;font-family:\"EB Garamond\",\"Noto Serif SC\",serif;font-style:italic;font-weight:400;font-size:1em;line-height:1.12;letter-spacing:-.012em;text-transform:none;color:var(--ink)}",
    ".re .pv-sec::after{content:\"\";order:2;flex:1 1 0;min-width:22px;border-top:1px solid var(--ink);transform:translateY(4px)}",
    ".re .pv-c3{padding-top:16px}",
    "@media (min-width:561px){.re .pv-gr{border-bottom:1px solid var(--ink)}.re .pv-gr+.pv-rs>.pv-sec{margin-top:26px}}",
    ".re .pv-ix .pv-sec{font-size:25px;gap:12px}",
    ".re .pv-sh[lang^=zh] :is(.pv-sec .pv-sl,.pv-ol){font-style:normal;font-size:.78em;letter-spacing:.06em}",
    ".rf .pv-sec{display:block;text-align:center;border:0;border-top:1px solid var(--ink);padding:34px 0 0;margin-top:6px}",
    ".rf .pv-sec .pv-sl{display:block;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:36px;line-height:1;letter-spacing:-.6px;text-transform:none;color:var(--ink)}",
    ".rf .pv-c3{padding-top:34px}",
    ".rf .pv-ix .pv-sec{padding-top:20px}.rf .pv-ix .pv-sec .pv-sl{font-size:25px}",
    ".rg .pv-sec{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;border:0;margin-top:4px;padding:30px 24px 15px;background:var(--ink)}",
    ".rg .pv-sec .pv-sl{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:31px;line-height:1;letter-spacing:-.5px;text-transform:none;color:var(--bg)}",
    ".rg .pv-c3{padding-top:22px}",
    ".rg .pv-ix .pv-sec{padding:24px 14px 12px}.rg .pv-ix .pv-sec .pv-sl{font-size:23px}",
    "@media (max-width:560px){",
    ".re .pv-sec,.re .pv-ob .pv-oh{display:flex;align-items:center;justify-content:flex-start;gap:14px;border:0;padding:0;font-size:calc(40px*var(--hs,1));line-height:1}",
    ".re .pv-sec{margin-top:40px}",
    ".re .pv-ob .pv-ol{flex:none;font-family:\"EB Garamond\",\"Noto Serif SC\",serif;font-style:italic;font-weight:400;font-size:1em;line-height:1.12;letter-spacing:-.012em;text-transform:none;color:var(--ink)}",
    ".re .pv-ob .pv-oh::after{content:\"\";order:2;flex:1 1 0;min-width:48px;border-top:1px solid var(--ink);transform:translateY(5px)}",
    ".re .pv-sec::after{transform:translateY(5px)}",
    ".re .pv-c3{padding-top:12px}",
    ".re.p1 .pv-ob{border-top:0;padding-top:30px}.re.p1 .pv-ob .pv-oh{margin:0 0 18px}",
    ".rf .pv-sec,.rf .pv-ob .pv-oh{display:block;text-align:center;border:0;border-top:1px solid var(--ink);padding:36px 0 0}",
    ".rf .pv-sec{margin-top:14px}",
    ".rf .pv-sec .pv-sl,.rf .pv-ob .pv-ol{display:block;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:min(42px,11vw);line-height:1;letter-spacing:-.8px;text-transform:none;color:var(--ink)}",
    ".rf .pv-c3{padding-top:28px}",
    ".rf.o3 .pv-c3>a{text-align:center}",
    ".rf.p1 .pv-ob{border-top:0;padding-top:0}.rf.p1 .pv-ob .pv-oh{margin:0 0 34px}",
    ".rg .pv-sec,.rg .pv-ob .pv-oh{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;border:0;padding:42px 22px 17px;background:var(--ink)}",
    ".rg .pv-sec{margin:14px -22px 0}",
    ".rg .pv-sec .pv-sl,.rg .pv-ob .pv-ol{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-style:normal;font-weight:400;font-size:min(38px,9.8vw);line-height:1;letter-spacing:-.6px;text-transform:none;color:var(--bg)}",
    ".rg .pv-c3{padding-top:16px}",
    ".rg.p1 .pv-ob{border-top:0;padding-top:0}.rg.p1 .pv-ob .pv-oh{left:-22px;width:100vw;margin:0 -22px 18px}",
    "}",
    /* S6-BEGIN */
    ".pv-rv{display:none}",
    "@media (max-width:560px){",
    ":is(.rh,.ri,.rj,.rk,.rl,.rm,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif) .pv-sec{display:block;border:0;padding:0}",
    ":is(.rh,.ri,.rj,.rk,.rl,.rm,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif) .pv-sec .pv-sl,:is(.rh,.ri,.rj,.rk,.rl,.rm,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif) .pv-ob .pv-ol{display:block;font-style:normal;font-weight:400;text-transform:none;letter-spacing:0;color:var(--ink)}",
    ":is(.rh,.ri,.rj,.rk,.rl,.rm,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif) .pv-ob .pv-oh{display:block;border:0;padding:0;line-height:1}",
    ":is(.rh,.ri,.rj,.rk,.rl,.rm,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif).p1 .pv-ob{border-top:0;padding-top:0}",
    ":is(.rh,.ri,.rj,.rk,.rl,.rm,.ro,.rp,.rq,.rr,.rs,.rt,.ru,.rv,.ria,.rib,.ric,.rid,.rie,.rif).p1 .pv-ob .pv-oh{margin:0 0 18px}",
    ".rh .pv-sec,.rh .pv-ob .pv-oh{border-top:1px solid var(--ink);padding-top:20px}",
    ".rh .pv-sec{margin-top:14px}",
    ".rh .pv-sec .pv-sl,.rh .pv-ob .pv-ol{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:min(40px,10.4vw);line-height:1;letter-spacing:-.7px;color:var(--ac)}",
    ".rh .pv-c3{padding-top:12px}",
    ".ri .pv-sec,.ri .pv-ob .pv-oh{border-top:2px solid var(--ac);padding-top:13px}",
    ".ri .pv-sec{margin-top:14px}",
    ".ri .pv-sec .pv-sl,.ri .pv-ob .pv-ol{font-family:Outfit,sans-serif;font-weight:500;font-size:13.5px;line-height:1.2;letter-spacing:3.4px;text-transform:uppercase;color:var(--ac)}",
    ".ri .pv-c3{padding-top:6px}",
    ".ri.p1 .pv-ob .pv-oh{margin-bottom:14px}.ri.p1 .pv-os{border-top:0}",
    ".rj .pv-rs{margin-top:16px;padding:22px 18px 2px;background:color-mix(in srgb,var(--mat) 66%,var(--bg));border-top:2px solid var(--ink)}",
    ".rj .pv-sec .pv-sl,.rj .pv-ob .pv-ol{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:31px;line-height:1;letter-spacing:-.45px}",
    ".rj .pv-rs .pv-c3{padding:8px 0 14px}",
    ".rj.o3 .pv-rs .pv-c3>a{border-top-color:color-mix(in srgb,var(--ink) 24%,transparent)}",
    ".rj .pv-ob .pv-oh{border-top:2px solid var(--ink);padding-top:22px}",
    ".rk .pv-rs{margin-top:20px;border:1px solid var(--ink)}",
    ".rk .pv-rs .pv-sec{padding:14px 16px 13px;border-bottom:1px solid var(--ink);background:color-mix(in srgb,var(--mat) 66%,var(--bg))}",
    ".rk .pv-sec .pv-sl,.rk .pv-ob .pv-ol{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:27px;line-height:1.05;letter-spacing:-.3px}",
    ".rk .pv-rs .pv-c3{padding:0}",
    ".rk.o3 .pv-rs .pv-c3>a{padding:14px 16px 13px!important;border-top:1px solid color-mix(in srgb,var(--ink) 30%,transparent)}",
    ".rk.o3 .pv-rs .pv-c3>a:first-child{border-top:0;padding:16px 16px 17px!important}",
    ".rk .pv-ob .pv-oh{padding:14px 16px 13px;border:1px solid var(--ink);background:color-mix(in srgb,var(--mat) 66%,var(--bg))}",
    ".rk.p1 .pv-ob .pv-oh{margin-bottom:12px}",
    ".rl .pv-sec,.rl .pv-ob .pv-oh{border-left:3px solid var(--ac);padding:2px 0 4px 15px}",
    ".rl .pv-sec{margin-top:42px}",
    ".rl .pv-sec .pv-sl,.rl .pv-ob .pv-ol{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:min(34px,9vw);line-height:1;letter-spacing:-.5px}",
    ".rl .pv-c3{padding-top:12px}",
    ".rl.p1 .pv-ob{padding-top:30px}",
    ".rm .pv-sec,.rm .pv-ob .pv-oh{border-top:4px solid var(--ink);padding-top:13px}",
    ".rm .pv-sec{margin-top:14px}",
    ".rm .pv-sec .pv-sl,.rm .pv-ob .pv-ol{font-family:Outfit,sans-serif;font-weight:600;font-size:min(24px,6.3vw);line-height:1.05;letter-spacing:.9px;text-transform:uppercase}",
    ".rm .pv-c3{padding-top:8px}",
    ".ro .pv-sec{margin-top:18px}",
    ".ro .pv-sec .pv-rv{display:block;margin:0 -22px 20px;height:150px;overflow:hidden;background:var(--mat)}",
    ".ro .pv-sec .pv-rv img{display:block;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.06)}",
    ".ro .pv-sec .pv-sl,.ro .pv-ob .pv-ol{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:min(38px,10vw);line-height:1;letter-spacing:-.6px}",
    ".ro .pv-c3{padding-top:10px}",
    ".ro .pv-ob .pv-oh{border-top:1px solid var(--ink);padding-top:22px}",
    ".rp .pv-rs{display:grid;grid-template-columns:30px minmax(0,1fr);column-gap:16px;margin-top:42px}",
    ".rp .pv-rs .pv-sec{grid-column:1;grid-row:1;align-self:start;position:sticky;top:calc(var(--pv-top,96px) + 26px);writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap}",
    ".rp .pv-sec .pv-sl,.rp .pv-ob .pv-ol{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:25px;line-height:30px;letter-spacing:-.2px}",
    ".rp .pv-rs .pv-c3{grid-column:2;grid-row:1;padding:0 0 4px 18px;border-left:1px solid var(--ink)}",
    ".rp.o3 .pv-rs .pv-c3>a:first-child{padding-top:0!important}",
    ".rp.o3 .pv-rs .pv-c3>a:last-child{padding-bottom:2px!important}",
    ".rp .pv-sh[lang^=zh] .pv-rs .pv-sec,.rp.p1 .pv-sh[lang^=zh] .pv-ob .pv-oh{transform:none}",
    ".rp.p1 .pv-ob{grid-template-columns:30px;grid-template-rows:1fr;padding-top:30px}",
    ".rp.p1 .pv-ob .pv-oh{grid-row:1;grid-column:1;position:static;width:auto;margin:0 4px 0 0;align-self:start;writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;scroll-snap-align:start}",
    ".rp.p1 .pv-os{grid-row:1}",
    ".rq #pv-s-heritage{--rc:#7A5B1E}.rq #pv-s-diamonds{--rc:#1E5548}.rq #pv-s-markets{--rc:#27406B}.rq #pv-s-maisons{--rc:#7B1F33}.rq #pv-s-clients{--rc:#A4521F}",
    ".rq .pv-sec,.rq .pv-ob .pv-oh{border-top:4px solid var(--rc,var(--ac));padding-top:15px}",
    ".rq .pv-sec{margin-top:14px}",
    ".rq .pv-sec .pv-sl,.rq .pv-ob .pv-ol{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:min(38px,10vw);line-height:1;letter-spacing:-.6px;color:var(--rc,var(--ac))}",
    ".rq .pv-c3{padding-top:10px}",
    ".rr .pv-sec,.rr .pv-ob .pv-oh{text-align:center;border-top:1px solid var(--ink);padding-top:28px}",
    ".rr .pv-sec{margin-top:14px}",
    ".rr .pv-sec .pv-sl,.rr .pv-ob .pv-ol{font-family:\"EB Garamond\",\"Noto Serif SC\",serif;font-style:italic;font-size:min(32px,8.4vw);line-height:1.1}",
    ".rr .pv-sec .pv-sl::before,.rr .pv-ob .pv-ol::before{content:\"{\\00a0\";color:var(--dim)}",
    ".rr .pv-sec .pv-sl::after,.rr .pv-ob .pv-ol::after{content:\"\\00a0}\";color:var(--dim)}",
    ".rr .pv-c3{padding-top:16px}",
    ".rr .pv-sh[lang^=zh] :is(.pv-sec .pv-sl,.pv-ol){font-style:normal;font-size:26px}",
    ".rs .pv-sec{margin-top:44px}",
    ".rs .pv-sec .pv-sl,.rs .pv-ob .pv-ol{display:inline;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:min(36px,9.5vw);line-height:1.15;letter-spacing:-.5px;padding:0 9px 0 5px;margin-left:-5px;background:linear-gradient(transparent 54%,color-mix(in srgb,var(--ac) 18%,var(--bg)) 54%,color-mix(in srgb,var(--ac) 18%,var(--bg)) 92%,transparent 92%)}",
    ".rs .pv-c3{padding-top:14px}",
    ".rs.p1 .pv-ob{padding-top:30px}",
    ".rt .pv-rs{display:grid;grid-template-columns:92px minmax(0,1fr);column-gap:14px;margin-top:14px;padding-top:18px;border-top:1px solid var(--ink)}",
    ".rt .pv-rs .pv-sec{grid-column:1;grid-row:1;padding-top:6px}",
    ".rt .pv-sec .pv-sl,.rt .pv-ob .pv-ol{font-family:Outfit,sans-serif;font-weight:500;font-size:10.5px;line-height:1.5;letter-spacing:2.2px;text-transform:uppercase;color:var(--ac)}",
    ".rt .pv-rs .pv-c3{grid-column:2;grid-row:1;padding:0 0 22px}",
    ".rt.o3 .pv-rs .pv-c3>a:first-child{padding-top:0!important}",
    ".rt.o3 .pv-rs .pv-c3>a:first-child .pv-hl{font-size:22px!important}",
    ".rt.o3 .pv-rs .pv-c3>a:first-child .pv-sf{font-size:14.5px}",
    ".rt.p1 .pv-ob{grid-template-columns:92px;grid-template-rows:1fr;padding-top:18px;background:linear-gradient(var(--ink),var(--ink)) 22px 0/calc(100% - 44px) 1px no-repeat}",
    ".rt.p1 .pv-ob .pv-oh{grid-row:1;grid-column:1;position:static;width:auto;margin:0 4px 0 0;padding-top:6px;scroll-snap-align:start}",
    ".rt.p1 .pv-os{grid-row:1}",
    ".ru .pv-sec{position:relative;margin:18px -22px 0;height:196px;overflow:hidden;background:var(--ink)}",
    ".ru .pv-sec .pv-rv{display:block;position:absolute;inset:0}",
    ".ru .pv-sec .pv-rv img{display:block;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.06) brightness(.86)}",
    ".ru .pv-sec .pv-rv::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,19,16,0) 30%,rgba(22,19,16,.8) 100%)}",
    ".ru .pv-sec .pv-sl{position:absolute;left:22px;right:22px;bottom:18px;font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:min(38px,10vw);line-height:1;letter-spacing:-.6px;color:var(--bg)}",
    ".ru .pv-ob .pv-ol{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:min(38px,10vw);line-height:1;letter-spacing:-.6px}",
    ".ru .pv-c3{padding-top:14px}",
    ".ru .pv-ob .pv-oh{border-top:1px solid var(--ink);padding-top:22px}",
    ".rv .pv-sec{display:grid;grid-template-columns:minmax(0,1fr) 96px;column-gap:16px;align-items:end;margin-top:14px;padding:18px 0 0;border-top:1px solid var(--ink)}",
    ".rv .pv-sec .pv-rv{display:block;grid-column:2;grid-row:1;height:96px;overflow:hidden;background:var(--mat)}",
    ".rv .pv-sec .pv-rv img{display:block;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.06)}",
    ".rv #pv-s-heritage .pv-rv img{object-position:56% 50%}.rv #pv-s-clients .pv-rv img{object-position:58% 50%}",
    ".rv .pv-sec .pv-sl{grid-column:1;grid-row:1;padding-bottom:2px}",
    ".rv .pv-sec .pv-sl,.rv .pv-ob .pv-ol{font-family:var(--df),\"EB Garamond\",\"Noto Serif SC\",serif;font-size:min(34px,9vw);line-height:1.02;letter-spacing:-.5px}",
    ".rv .pv-c3{padding-top:14px}",
    ".rv .pv-ob .pv-oh{border-top:1px solid var(--ink);padding-top:22px}",
    "}"
    /* S6-END */,
    /* S7-BEGIN */
    ":is(.ria,.rib,.ric,.rid,.rie,.rif) .pv-sec{display:block;border:0;padding:0;margin-top:6px}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif) .pv-sec .pv-sl{display:block;font-family:Outfit,sans-serif;font-style:normal;font-weight:500;font-size:var(--ls,12px);line-height:1.25;letter-spacing:var(--lt,2.6px);text-transform:uppercase;color:var(--ac)}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif) .pv-c3{padding-top:20px}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif) .pv-ix .pv-sec .pv-sl{font-size:10.5px;letter-spacing:2.2px}",
    ":is(.ria,.rib) .pv-sec{border-top:2px solid var(--ac);padding-top:14px}",
    ".rib{--ls:14.5px;--lt:2.8px}",
    ".ric .pv-sec{border-top:2px solid var(--ac);border-bottom:1px solid color-mix(in srgb,var(--ink) 24%,transparent);padding:13px 0 12px}",
    ".rid .pv-sec{display:flex;align-items:center;justify-content:flex-start;gap:16px;margin-top:12px}",
    ".rid .pv-sec .pv-sl{flex:none}",
    ".rid .pv-sec::after{content:\"\";flex:1 1 0;min-width:24px;border-top:1px solid var(--ac)}",
    ".rie .pv-sec{margin-top:14px}",
    ".rie .pv-sec::before{content:\"\";display:block;width:34px;height:3px;background:var(--ac);margin-bottom:14px}",
    ".rif .pv-sec{border-top:1px solid var(--ink);padding-top:14px}",
    "@media (min-width:561px){:is(.rid,.rie) .pv-gr{border-bottom:1px solid var(--ink)}:is(.rid,.rie) .pv-gr+.pv-rs>.pv-sec{margin-top:28px}}",
    "@media (max-width:560px){",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif){--ls:15px;--lt:3.2px}",
    ".rib{--ls:min(19px,5vw);--lt:2.6px}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif) .pv-ob .pv-oh{display:block;border:0;padding:0;line-height:1}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif) .pv-ob .pv-ol{display:block;font-family:Outfit,sans-serif;font-style:normal;font-weight:500;font-size:var(--ls);line-height:1.25;letter-spacing:var(--lt);text-transform:uppercase;color:var(--ac)}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif).p1 .pv-ob{border-top:0;padding-top:0;padding-bottom:36px}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif).p1 .pv-ob .pv-oh{margin:0 0 20px}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif) .pv-c3{padding:12px 0 36px}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif).o3 .pv-c3>a{padding:17px 0 16px!important}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif).o3 .pv-c3>a:first-child{padding:6px 0 22px!important}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif).o3 .pv-c3>a:first-child .pv-hl{font-size:26px!important;line-height:1.18}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif).o3 .pv-c3>a:first-child .pv-sf{font-size:16px;line-height:1.5;margin-top:8px}",
    ":is(.ria,.rib,.ric,.rid,.rie,.rif).o3 .pv-c3>a:not(:first-child) .pv-hl{font-size:19px!important;line-height:1.3}",
    ":is(.ria,.rib) .pv-sec,:is(.ria,.rib) .pv-ob .pv-oh{border-top:2px solid var(--ac);padding-top:18px}",
    ":is(.ria,.rib,.ric,.rif) .pv-sec{margin-top:20px}",
    ":is(.ria,.rib,.ric,.rid,.rif).p1 .pv-os{border-top:0}",
    ".rib .pv-c3{padding-top:14px}",
    ".ric .pv-sec,.ric .pv-ob .pv-oh{border-top:2px solid var(--ac);border-bottom:1px solid color-mix(in srgb,var(--ink) 24%,transparent);padding:16px 0 15px}",
    ".ric .pv-c3{padding-top:16px}",
    ".rid .pv-sec,.rid .pv-ob .pv-oh{display:flex;align-items:center;justify-content:flex-start;gap:14px}",
    ".rid .pv-sec{margin-top:52px}",
    ".rid .pv-ob .pv-ol{flex:none}",
    ".rid .pv-ob .pv-oh::after{content:\"\";flex:1 1 0;min-width:24px;border-top:1px solid var(--ac)}",
    ".rid .pv-c3{padding-top:18px}",
    ".rid.p1 .pv-ob{padding-top:34px}",
    ".rie .pv-sec{margin-top:54px}",
    ".rie .pv-sec::before,.rie .pv-ob .pv-oh::before{content:\"\";display:block;width:34px;height:3px;background:var(--ac);margin-bottom:16px}",
    ".rie.p1 .pv-ob{padding-top:34px}",
    ".rif .pv-sec,.rif .pv-ob .pv-oh{border-top:1px solid var(--ink);padding-top:18px}",
    "}"
    /* S7-END */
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
      /* « fig: fichier | légende » : une image entre deux paragraphes ; e.figs[n] précède le paragraphe n */
      e.figs = {};
      main.split(/\n\s*\n/).forEach(function (s) {
        s = s.trim(); if (!s) return;
        var f = s.match(/^fig:\s*(\S+)\s*\|\s*([\s\S]+)$/);
        if (f) (e.figs[e.paras.length] = e.figs[e.paras.length] || []).push([f[1], f[2]]); else e.paras.push(s);
      });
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
  function meta(e, u, lang) { return u.read.replace('%', minutes(e, lang)); }
  function dropcap(p, lang) {
    if (lang === 'zh' || !/^[A-Za-zÀ-ÖØ-öø-ÿ]/.test(p)) return fmt(p, lang);
    var m = p.slice(1).match(/^(\S*(?:\s+\S+){0,2})([\s\S]*)$/);
    if (!m || /[*\[«]/.test(m[1])) return '<span class="pv-dc">' + esc(p.charAt(0)) + '</span>' + fmt(p.slice(1), lang);
    return '<span class="pv-dc">' + esc(p.charAt(0)) + '</span><span class="pv-ic">' + fmt(m[1], lang) + '</span>' + fmt(m[2], lang);
  }
  /* les k premières phrases d'un paragraphe (accroche de une, coupée en fin de phrase) */
  function sentences(t, k, lang) {
    k = parseInt(k, 10); if (!k) return t;
    var re = lang === 'zh' ? /[\u3002\uff01\uff1f]/g : /[.!?\u2026]["\u00bb\u201d\u2019)]*\s+(?=[A-Z\u00c0-\u00d6\u00d8-\u00de\u0152\u00ab\u201c"])/g, m, n = 0;
    while ((m = re.exec(t))) { if (++n >= k) return t.slice(0, m.index + m[0].length).replace(/\s+$/, ''); }
    return t;
  }
  function excerpt(e, lang) {
    if (e.fig && e.lede) return '<p>' + dropcap(sentences(e.paras[0] || '', e.lede, lang), lang) + '</p>';
    var out = '<p>' + dropcap(e.paras[0] || '', lang) + '</p>', n = (e.paras[0] || '').split(/\s+/).length, i = 1, max = e.fig ? 90 : 190;
    while (e.paras[i] && (lang === 'zh' ? i < (e.fig ? 1 : 2) : n < max)) { out += '<p>' + fmt(e.paras[i], lang) + '</p>'; n += e.paras[i].split(/\s+/).length; i++; }
    return out;
  }
  function roman(n) { var r = '', k = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; k.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } }); return r; }
  function link(slug, cls, inner) { return '<a class="' + cls + '" href="' + BASE + '/' + slug + '" data-slug="' + slug + '">' + inner + '</a>'; }
  /* frontispice : chaque lettre devient un élément, pour s'étendre d'un bord à l'autre */
  function spread(t) { return st.heads !== '9' ? t : '<span class="pv-ls" aria-label="' + esc(t) + '">' + String(t).split('').map(function (c) { return c === ' ' ? '<i></i>' : '<b aria-hidden="true">' + c + '</b>'; }).join('') + '</span>'; }
  function count(n, u) { var c = u.cnt || ['%', '%']; return '<span class="pv-sn">' + c[n === 1 ? 0 : 1].replace('%', n) + '</span>'; }
  function kicker(e, u) { return '<div class="pv-cap pv-r">' + u.rub[e.rubric] + '</div>'; }

  function front(d, u, dl) {
    var by = {}; d.forEach(function (e) { by[e.slug] = e; });
    var T = function (s) { return fmt(s || '', dl); };
    var lead = by[LAYOUT.lead] || d[0];
    var rel = d.filter(function (e) { return e.rubric === lead.rubric && e !== lead; }).slice(0, 2);
    var h = '<div class="pv-gr"><div class="pv-lw">' +
      link(lead.slug, 'pv-hv', kicker(lead, u) + '<h1 class="pv-hl pv-lh">' + T(lead.title) + '</h1><div class="pv-sd"><span class="pv-w">' + T(lead.standfirst) + '</span><span class="pv-n">' + T(lead.dek || lead.standfirst) + '</span></div>') +
      '<div class="pv-cap pv-lt pv-dim pv-by">' + meta(lead, u, dl) + '</div></div>' +
      '<div class="pv-lb">' + figure(lead, u, dl) + '<div class="pv-bd">' + excerpt(lead, dl) + '</div><div>' + link(lead.slug, 'pv-cr', u.cont + ' <span>→</span>') + '</div>' +
      '<div style="margin-top:auto"><div class="pv-rel"><div class="pv-cap pv-lt pv-dim">' + u.same + '</div><div class="pv-rg">' +
      rel.map(function (e) { return link(e.slug, 'pv-hv', '<span class="pv-sq" style="margin-top:8px"></span><span class="pv-hl" style="font-size:calc(16.5px*var(--k));line-height:1.25">' + T(e.title) + '</span>'); }).join('') +
      '</div></div></div></div>';
    h += '<div class="pv-rl"><div class="pv-cds">' + LAYOUT.cards.concat(st.variant === '2' ? ['hand', 'virtues', 'forever'] : []).map(function (s) {
      var e = by[s]; if (!e) return '';
      return link(e.slug, 'pv-hv pv-cd', '<div class="pv-cap pv-r">' + u.rub[e.rubric] + '</div><div class="pv-hl" style="font-size:calc(21px*var(--k));margin-top:8px">' + T(e.title) + '</div><div class="pv-sf">' + T(e.dek || e.standfirst) + '</div><div class="pv-cap pv-lt pv-dim" style="margin-top:12px">' + meta(e, u, dl) + '</div>');
    }).join('') + '</div>';
    h += '<div class="pv-rc"><div class="pv-ob"><div class="pv-cap pv-r pv-sl pv-oh"><span class="pv-ol">' + spread(u.opinion) + '</span>' + count(LAYOUT.opinion.filter(function (x) { return by[x]; }).length, u) + '</div><div class="pv-oo"><i></i><b></b><i></i></div>' + LAYOUT.opinion.map(function (s, i) {
      var e = by[s]; if (!e) return '';
      return link(e.slug, 'pv-hv pv-os', '<span class="pv-ow"><div class="pv-cap pv-lt pv-dim">' + u.rub[e.rubric] + '</div><div class="pv-hl pv-oi">' + T(e.title) + '</div><div class="pv-od">' + T(e.dek || e.standfirst) + '</div></span>');
    }).join('') + '</div>';
    var selN = LAYOUT.selection.concat(st.variant === '2' ? ['art-deco-india', 'archive'] : []).filter(function (x) { return by[x]; }).length;
    h += '<div class="pv-ix"><div class="pv-sec pv-cap" style="margin-top:28px"><span class="pv-sl">' + spread(u.sel) + '</span>' + count(selN, u) + '</div>' + LAYOUT.selection.concat(st.variant === '2' ? ['art-deco-india', 'archive'] : []).map(function (s, i) {
      var e = by[s]; if (!e) return '';
      return link(e.slug, 'pv-hv pv-it', '<span class="pv-sq" style="margin-top:8px"></span><span class="pv-hl" style="font-size:calc(17.5px*var(--k));line-height:1.22">' + T(e.title) + '</span>');
    }).join('');
    h += '<div style="margin-top:auto;padding-top:24px"><a class="pv-ab" href="' + BASE + '#' + RUB[0] + '" data-sec="' + RUB[0] + '"><span class="pv-cap">' + u.archive + '</span><span style="font-style:italic;font-size:15px;line-height:1.2;opacity:.85">' + u.all + '</span></a></div></div></div></div></div>';
    RUB.forEach(function (r) {
      var list = d.filter(function (e) { return e.rubric === r; }); if (!list.length) return;
      h += '<div class="pv-rs"><div class="pv-sec pv-cap' + (st.order === '2' && r === RUB[0] ? ' pv-open' : '') + '" id="pv-s-' + r + '">' + ((st.heads === 'o' || st.heads === 'u' || st.heads === 'v') && RIMG[r] ? '<span class="pv-rv"><img src="' + asset(RIMG[r]) + '" alt=""></span>' : '') + '<span class="pv-sl">' + spread(u.rub[r]) + '</span>' + count(list.length, u) + '<b class="pv-pm"></b></div><div class="pv-c3">' +
        list.map(function (e) { return link(e.slug, 'pv-hv', '<div class="pv-hl" style="font-size:calc(20px*var(--k))">' + T(e.title) + '</div><div class="pv-sf">' + T(e.dek || e.standfirst) + '</div><div class="pv-cap pv-lt pv-dim" style="margin-top:12px">' + meta(e, u, dl) + '</div>'); }).join('') + '</div></div>';
      var b = by[LAYOUT.band];
      if (r === LAYOUT.bandAfter && b) h += link(b.slug, 'pv-hv pv-lr' + (b.img ? ' pv-im' : ''), '<div class="pv-lc"><div class="pv-cap" style="display:flex;justify-content:space-between"><span>' + u.essay + '<span class="pv-lt" style="margin:0 8px">·</span><span class="pv-lt">' + minutes(b, dl) + ' ' + u.min + '</span></span></div><div class="pv-hl pv-pq">' + T(b.quote || b.standfirst) + '</div><div class="pv-cap" style="padding-top:18px;letter-spacing:1.2px">' + T(b.title) + '</div></div>' + (b.img ? '<div class="pv-md"><img src="' + asset(b.img) + '" alt="' + esc(plain(b.imgalt || '')) + '"></div>' : ''));
    });
    return h;
  }

  function asset(f) { return (st.base == null ? '/' : st.base) + f; }
  /* planche légendée aux quatre coins, comme dans la maquette validée */
  function figure(e, u, dl) {
    if (!e.fig) return '';
    var c = function (k, t) { return '<span class="pv-cap pv-lt pv-an pv-a' + k + '">' + t + '</span>'; };
    return '<figure class="pv-fg"><div class="pv-pl">' + c(1, 'Fig. I') + c(2, u.bw) + c(3, fmt(e.figlabel || '', dl)) + c(4, 'Di Fiorini') +
      '<div class="pv-iw"><img src="' + asset(e.fig) + '" alt="' + esc(plain(e.figcap || '')) + '"></div></div>' +
      (e.figcap ? '<figcaption class="pv-dim pv-fc">' + fmt(e.figcap, dl) + '</figcaption>' : '') + '</figure>';
  }
  /* images au fil de l'essai, sur toute la largeur de la page */
  function plates(l, dl) {
    return (l || []).map(function (f) {
      var alt = plain(f[1]).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
      return '<figure class="tfig"><img src="' + asset(f[0]) + '" alt="' + esc(alt) + '" width="1280" height="800" loading="lazy" decoding="async"><figcaption>' + fmt(f[1], dl) + '</figcaption></figure>';
    }).join('');
  }
  function article(d, slug, u, dl) {
    var e = null, i; for (i = 0; i < d.length; i++) if (d[i].slug === slug) { e = d[i]; break; }
    if (!e) return null;
    var T = function (s) { return fmt(s || '', dl); }, prev = d[i - 1], next = d[i + 1];
    var pn = function (x, lab, cls) { return x ? link(x.slug, 'pv-hv ' + cls, '<div class="pv-cap pv-lt pv-dim">' + lab + '</div><div class="pv-hl" style="font-size:calc(17.5px*var(--k));line-height:1.22;margin-top:6px">' + T(x.title) + '</div>') : '<span></span>'; };
    return '<article class="pv-ar"><a class="pv-cap pv-lt pv-bk" href="' + BASE + '" data-front="1">← ' + u.front + '</a>' + kicker(e, u) +
      '<h1 class="pv-hl pv-at">' + T(e.title) + '</h1><div class="pv-asd">' + T(e.standfirst) + '</div>' +
      '<div class="pv-cap pv-lt pv-am"><span class="pv-dim">' + meta(e, u, dl) + '</span></div>' + figure(e, u, dl) +
      '<div class="pv-tx">' + e.paras.map(function (p, j) { return plates(e.figs && e.figs[j], dl) + '<p>' + (j ? T(p) : dropcap(p, dl)) + '</p>'; }).join('') + '</div>' +
      (e.refs.length ? '<div class="pv-rf"><div class="pv-cap">' + u.refs + '</div><ul>' + e.refs.map(function (r) { return '<li>' + T(r) + '</li>'; }).join('') + '</ul></div>' : '') +
      '<div class="pv-pn">' + pn(prev, '← ' + u.prev, '') + pn(next, u.next + ' →', 'pv-nx') + '</div></article>';
  }

  function shell(inner, u, dl, isArt) {
    var lang = dl === 'zh' ? 'zh-Hans' : dl;
    return '<div class="pv' + (st.variant ? ' v' + st.variant : '') + (st.titles ? ' t' + st.titles : '') + (st.order ? ' o' + st.order : '') + (st.heads ? ' r' + st.heads : '') + (st.opin ? ' p' + st.opin : '') + '"><div class="pv-sh' + (isArt ? ' pv-art' : '') + '" lang="' + lang + '">' +
      '<div class="pv-gn" aria-hidden="true"></div>' +
      '<div class="pv-fr"><div class="pv-ct">' +
      '<div class="pv-mh"><a class="pv-np" href="' + BASE + '" data-front="1">' + u.name + '</a><div class="pv-tg">' + u.tag + '</div><div class="pv-orn"><i></i><b></b><i></i></div></div>' +
      '<div class="pv-mr"><div class="pv-nr"><div class="pv-cap pv-nv" role="navigation"><a href="' + BASE + '" data-front="1"' + (isArt ? '' : ' class="on"') + '><span class="pv-sq"></span>' + u.front + '</a>' +
      RUB.map(function (r) { return '<a href="' + BASE + '#' + r + '" data-sec="' + r + '">' + u.rub[r] + '</a>'; }).join('') +
      '</div><button class="pv-sb" type="button" data-search="1" aria-label="' + u.search + '" aria-expanded="false">' + LOUPE + '</button></div>' +
      '<div class="pv-sr" hidden><input class="pv-si" type="search" autocomplete="off" placeholder="' + u.find + '" aria-label="' + u.find + '"><div class="pv-so"></div></div></div>' +
      inner +
      '<div class="pv-ft"><div><div class="pv-fn">' + u.name + '</div><div class="pv-dim" style="font-style:italic;font-size:14.5px;line-height:1.3;margin-top:6px">' + u.tag + '</div></div>' +
      '<div><div class="pv-cap">' + u.sections + '</div><div class="pv-fl">' + RUB.map(function (r, i) { return '<a href="' + BASE + '#' + r + '" data-sec="' + r + '">' + u.rub[r] + '</a>' + (i === RUB.length - 1 ? '' : i % 2 ? '<br>' : ' · '); }).join('') + '<span class="pv-fs"> · </span><a href="' + BASE + '#' + RUB[0] + '" data-sec="' + RUB[0] + '">' + u.arch + '</a></div></div>' +
      '<div><div class="pv-cap">Di Fiorini</div><div class="pv-fl">' + SITE.map(function (p, i) { return '<a href="' + (st.site || '') + p[1] + '" data-go="' + p[0] + '"' + (st.site ? ' target="_blank" rel="noopener"' : '') + '>' + u.site[i] + '</a>' + (i === 2 ? ' · ' : i < 3 ? '<br>' : ''); }).join('') + '</div></div>' +
      '<div><div class="pv-cap">' + u.contact + '</div><div class="pv-fl"><a href="mailto:laurarachel.dubos@gmail.com">' + u.email + '</a><br><a href="https://www.linkedin.com/in/difiorini" target="_blank" rel="noopener">LinkedIn</a></div></div></div>' +
      '<div class="pv-cap pv-lt pv-dim pv-bl"><span>© ' + roman(new Date().getFullYear()) + ' Di Fiorini</span><span>' + u.paris + '</span></div>' +
      '</div></div></div></div>';
  }

  function render() {
    if (!st.el) return;
    var want = st.lang, u = UI[want] || UI.en;
    load(want, function (d, dl) {
      if (!st.el || want !== st.lang) return;
      st.cur = d; st.dl = dl;
      var inner = '', isArt = false;
      if (d) { if (st.slug) { inner = article(d, st.slug, u, dl); isArt = !!inner; } if (!inner) inner = front(d, u, dl); }
      st.el.innerHTML = shell(inner, u, dl, isArt); fitNav(); fitHeads(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitNav(); fitHeads(); });
      var e = isArt && d.filter(function (x) { return x.slug === st.slug; })[0];
      document.title = (e ? plain(e.title) + ' · ' : '') + u.name + (st.site ? '' : ' · Di Fiorini');
      if (st.pendingSec) { var s = st.pendingSec; st.pendingSec = null; setTimeout(function () { toSection(s); }, 60); }
    });
  }

  /* hauteur de l'en-tête déployé : valeur stable, pour que la page ne saute pas quand l'en-tête mobile se replie */
  function measure() {
    var nav = document.querySelector('nav.glass-nav'); if (!nav || !st.el) return;
    var h = Math.round(nav.getBoundingClientRect().height); if (!h) return;
    if (nav.classList.contains('nav-scrolled')) { st.navMin = h; if (st.top) return; }
    if (nav.dataset.pli && h < st.top) return;   /* l'en-tête se redéploie en douceur au téléphone (entete-mobile.js) : la page ne suit pas ses hauteurs de passage */
    if (h !== st.top) { st.top = h; st.el.style.setProperty('--pv-top', h + 'px'); }
  }
  /* le menu resserre son espacement quand les intitulés sont longs (hors téléphone, où il défile) */
  function fitNav() {
    var nv = st.el && st.el.querySelector('.pv-nv'); if (!nv) return;
    nv.style.gap = nv.style.letterSpacing = nv.style.fontSize = '';
    if (window.innerWidth <= 560) return;
    var fs = parseFloat(getComputedStyle(nv).fontSize) || 11, steps = [[16, 1.5, 1], [13, 1.3, 1], [11, 1.1, .95], [9, .9, .9], [8, .6, .86], [7, .4, .8]];
    for (var i = 0; i < steps.length && nv.scrollWidth > nv.clientWidth + 1; i++) { nv.style.gap = steps[i][0] + 'px'; nv.style.letterSpacing = steps[i][1] + 'px'; nv.style.fontSize = (fs * steps[i][2]).toFixed(2) + 'px'; }
  }
  /* intitulé au filet, sur téléphone : le corps se réduit, le même pour toutes les rubriques, quand le nom le plus long ne tient pas sur sa ligne */
  function fitHeads() {
    var root = st.el && st.el.querySelector('.pv'); if (!root) return;
    root.style.removeProperty('--hs');
    if (st.heads !== 'e' || window.innerWidth > 560) return;
    var k = 1;
    [].forEach.call(root.querySelectorAll('.pv-sec,.pv-ob .pv-oh'), function (s) {
      var n = s.querySelector('.pv-sl,.pv-ol'); if (!n || !s.clientWidth || !n.offsetWidth) return;
      k = Math.min(k, (s.clientWidth - 62) / n.offsetWidth);
    });
    if (k < 1) root.style.setProperty('--hs', Math.max(.6, k).toFixed(3));
  }
  /* entre le téléphone et le bureau, la feuille est réduite à la largeur disponible */
  function fit() {
    if (!st.el) return;
    var W = st.variant ? 720 : 680, z = Math.max(.72, Math.min(st.variant ? 1.06 : 1, (window.innerWidth - (st.variant === '3' ? 56 : 20)) / W));
    st.el.style.setProperty('--zs', z.toFixed(3)); fitNav(); fitHeads();
  }
  /* hors du site (aperçu), l'adresse reste en mémoire : st.mem */
  function curPath() { return st.mem != null ? st.mem : location.pathname; }
  function slugFromPath() { var m = curPath().match(UN); return m ? m[1] : null; }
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
    var want = slug ? BASE + '/' + slug : BASE || '/';
    if (st.mem != null) st.mem = want; else if (location.pathname !== want) history.pushState({ page: 'Perspectives' }, '', want);
    if (sec && !st.slug && !slug) return toSection(sec);
    st.slug = slug; st.pendingSec = sec || null; render();
    if (!sec) window.scrollTo(0, 0);
  }
  /* recherche dans les essais de la langue affichée : titre, chapô et texte */
  function fold(t) { t = String(t || '').toLowerCase(); return t.normalize ? t.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : t; }
  function toggleSearch(b) {
    var r = st.el.querySelector('.pv-sr'), i = st.el.querySelector('.pv-si'); if (!r || !i) return;
    r.hidden = !r.hidden; b.setAttribute('aria-expanded', r.hidden ? 'false' : 'true');
    if (r.hidden) { i.value = ''; st.el.querySelector('.pv-so').innerHTML = ''; } else i.focus();
  }
  function onInput(ev) {
    var i = ev.target; if (!i.classList || !i.classList.contains('pv-si')) return;
    var q = fold(i.value.replace(/^\s+|\s+$/g, '')), out = st.el.querySelector('.pv-so'), d = st.cur || [], dl = st.dl || st.lang, u = UI[st.lang] || UI.en;
    if (q.length < 2) { out.innerHTML = ''; return; }
    var hits = d.filter(function (e) { return fold([e.title, e.dek, e.standfirst].concat(e.paras).join(' ')).indexOf(q) >= 0; }).slice(0, 8);
    out.innerHTML = hits.length ? hits.map(function (e) { return link(e.slug, 'pv-hv', '<span class="pv-cap pv-r">' + u.rub[e.rubric] + '</span><span class="pv-hl">' + fmt(e.title, dl) + '</span>'); }).join('') : '<p>' + u.none + '</p>';
  }
  function onClick(ev) {
    if (ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var sb = ev.target.closest && ev.target.closest('[data-search]'); if (sb && st.el && st.el.contains(sb)) { toggleSearch(sb); return; }
    var hd = st.order === '2' && window.innerWidth <= 560 && ev.target.closest && ev.target.closest('.pv-sec[id]'); if (hd && st.el && st.el.contains(hd)) { hd.classList.toggle('pv-open'); return; }
    var a = ev.target.closest && ev.target.closest('a'); if (!a || !st.el || !st.el.contains(a)) return;
    var d = a.dataset;
    if (d.slug) { ev.preventDefault(); go(d.slug); }
    else if (d.sec) { ev.preventDefault(); go(null, d.sec); if (st.order === '2') setTimeout(function () { var t = document.getElementById('pv-s-' + d.sec); if (t) t.classList.add('pv-open'); }, 80); }
    else if (d.front) { ev.preventDefault(); go(null); }
    else if (d.go && st.onNav) { ev.preventDefault(); st.onNav(d.go); window.scrollTo(0, 0); }
  }
  function sync() { if (!st.el) return; var s = slugFromPath(); if (s !== st.slug && DANS.test(curPath())) { st.slug = s; render(); } }
  function lateSync() { setTimeout(sync, 0); }

  function ensureHead() {
    if (!document.getElementById('pv-css')) { var s = document.createElement('style'); s.id = 'pv-css'; s.textContent = CSS; document.head.appendChild(s); }
    if (!document.getElementById('pv-font')) { var l = document.createElement('link'); l.id = 'pv-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&display=swap'; document.head.appendChild(l); }
  }
  function zhFont() {
    if (st.lang !== 'zh' || document.getElementById('pv-font-zh')) return;
    var l = document.createElement('link'); l.id = 'pv-font-zh'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500&display=swap'; document.head.appendChild(l);
  }

  /* fond uni : toute la page prend la couleur du papier, sans image (comme la page Écriture) ; le thème jour/nuit du site s'efface tant que le marqueur #paper-bg existe */
  function night() {
    if (!document.getElementById('paper-bg')) {
      var f = document.createElement('style'); f.id = 'paper-bg'; f.setAttribute('data-pv', '1');
      f.textContent = 'body::before{opacity:0!important}#root,#root>div{background:transparent!important}';
      document.head.appendChild(f);
    }
    var R = document.documentElement.style, B = document.body;
    R.setProperty('--tx1', 'rgb(244,238,227)'); R.setProperty('--tx2', 'rgb(221,211,194)'); R.setProperty('--lnc', '238,232,220');
    R.setProperty('--cdbg', '8,10,20'); R.setProperty('--cdtx', 'rgb(238,232,220)');
    B.style.background = '#F6F3EC'; B.classList.add('pv-on'); B.classList.add('paper');
    [].forEach.call(document.querySelectorAll('nav button, nav span, nav a'), function (n) { n.style.color = 'rgb(210,200,180)'; });
  }

  window.DFPerspectives = {
    mount: function (el, o) {
      o = o || {}; ensureHead();
      st.el = el; st.variant = o.variant == null ? '2' : o.variant; st.titles = o.titles == null ? 'b' : o.titles; st.order = o.order || ''; st.heads = o.heads || ''; st.opin = o.opinion || ''; st.lang = UI[o.lang] ? o.lang : 'en'; st.onNav = o.onNav || null; st.base = o.base; st.site = o.site || ''; st.mem = o.memory ? BASE : null;
      /* l'ancienne adresse /perspectives prend la nouvelle */
      if (BASE && st.mem == null && /^\/(?:perspectives|kaleidoscope)(\/|$)/.test(location.pathname)) { try { history.replaceState(history.state, '', location.pathname.replace(/^\/(?:perspectives|kaleidoscope)/, BASE) + location.search); } catch (e) {} }
      st.slug = slugFromPath(); st.mounted = true;
      zhFont();
      night(); st.top = 0; measure(); fit();
      [120, 900, 1700].forEach(function (ms) { setTimeout(function () { if (st.el === el) { night(); measure(); } }, ms); });
      window.addEventListener('resize', measure); window.addEventListener('resize', fit);
      var nv = document.querySelector('nav.glass-nav');
      if (nv && window.ResizeObserver) { st.ro = new ResizeObserver(measure); st.ro.observe(nv); } else window.addEventListener('scroll', measure, { passive: true });
      window.addEventListener('popstate', sync);
      document.addEventListener('click', lateSync, true);
      el.addEventListener('click', onClick); el.addEventListener('input', onInput);
      render();
    },
    setLang: function (l) { if (!UI[l] || l === st.lang) return; st.lang = l; zhFont(); render(); },
    setVariant: function (v) { st.variant = v || ''; fit(); render(); },
    setTitles: function (t) { st.titles = t || ''; render(); },
    setOrder: function (v) { st.order = v || ''; render(); },
    setHeads: function (v) { st.heads = v || ''; render(); },
    setOpinion: function (v) { st.opin = v || ''; render(); },
    unmount: function () {
      if (!st.el) return;
      window.removeEventListener('popstate', sync);
      window.removeEventListener('resize', measure); window.removeEventListener('resize', fit); window.removeEventListener('scroll', measure);
      if (st.ro) { st.ro.disconnect(); st.ro = null; } stopFix();
      document.removeEventListener('click', lateSync, true);
      st.el.removeEventListener('click', onClick); st.el.removeEventListener('input', onInput);
      var f = document.getElementById('paper-bg'); if (f && f.getAttribute('data-pv')) f.parentNode.removeChild(f);
      document.body.style.background = ''; document.body.classList.remove('pv-on'); document.body.classList.remove('paper');
      st.el.innerHTML = ''; st.el = null; st.mounted = false;
    }
  };
})();
