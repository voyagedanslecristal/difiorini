/* The Art of Adornment · la frise : son habillage (?hb=1, 2 ou 3 dans l'adresse du cadre ; sans ce paramètre, rien ne change).
   23 décembre : Laura-Rachel retient le 1, que la une demande désormais d'elle-même (frise.js) ; ?hb=0 sur la une revient à l'habillage d'avant.
   22 décembre, demande de Laura-Rachel : d'autres emplacements pour le titre LA FRISE ; les infos de gauche (époque) et de droite (date)
   plus visibles ; la plaque de verre du bas détachée, vraiment en verre, et facile à parcourir.
   1 : le titre dans le ciel, au milieu ; 2 : le titre gravé dans le sol, au départ du voyage ; 3 : le titre sur la plaque de verre.
   La plaque : les dix époques en onglets (survoler un onglet montre ses œuvres, un clic y mène), les œuvres de l'époque en grand avec leur année,
   une flèche à chaque bout pour passer d'une œuvre à la suivante. Tout est à part : temps.js garde ses propres éléments, simplement masqués. */
(function () {
  'use strict';
  var HB = (location.search.match(/[?&]hb=([1-3])/) || [])[1]; if (!HB || !window.__zst) return;
  var de = document.documentElement, TIT = { fr: 'La frise', en: 'Timeline', it: 'La linea del tempo', zh: '年表' };
  var LG = (location.search.match(/[?&]l=([a-z]{2})/) || [])[1] || (de.lang || 'fr').slice(0, 2); if (!TIT[LG]) LG = 'fr';
  de.classList.add('hb', 'hb' + HB);
  var OR = '#9C7C46', ORV = '#7C5E2C', ENC = '#2A241E', GAR = '"EB Garamond",serif', COR = '"Cormorant Garamond",serif', OUT = 'Outfit,sans-serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif';
  var css = document.createElement('style');
  css.textContent =
    /* les infos des coins : plus grandes, plus encrées (le halo de lin de decors.js reste) */
    'html.hb .zst .zht{left:56px!important;top:30px!important}' +
    'html.hb .zst .zht b{font:500 clamp(22px,2.15vw,35px)/1.12 ' + COR + '!important;font-style:normal!important;letter-spacing:.2em!important;text-transform:uppercase!important;padding:0!important;white-space:nowrap!important;font-size:calc(clamp(22px,2.15vw,35px)*var(--hbs,1))!important;line-height:calc(clamp(22px,2.15vw,35px)*1.12)!important}' +
    'html.hb .zst .zht small{margin-top:13px!important;font:500 clamp(10.5px,.82vw,13px)/1 ' + OUT + '!important;font-variant:normal!important;letter-spacing:.2em!important;text-transform:uppercase!important}' +
    'html.hb .zst .zhy{right:56px!important;top:18px!important}' +
    'html.hb .zst .zhy .odo{font-size:clamp(46px,5.1vw,84px)!important;font-weight:500!important;letter-spacing:.005em!important}' +
    'html.hb .zst .zhy small{margin-top:9px!important;font:500 clamp(10.5px,.82vw,13px)/1 ' + OUT + '!important;font-variant:normal!important;letter-spacing:.2em!important;text-transform:uppercase!important}' +
    'html.hb .zst .zhy small b{font:inherit!important;letter-spacing:.08em!important}' +
    'html.hb .zst .zht sup,.hbk sup{font-size:.62em;line-height:0;position:relative;top:-.5em;vertical-align:baseline;text-transform:lowercase;letter-spacing:0;margin:0 .22em 0 .03em}' +
    'html.hb .zst .zair{height:17%!important;min-height:150px!important}' +
    /* la ligne d'origine, masquée : la plaque la remplace */
    'html.hb .zst .zsl,html.hb .zst .znv,html.hb .zst .zdb,html.hb .zst .zdock,html.hb .zst .zcn,html.hb .zst .zslt,html.hb .zst .zdband,html.hb .zst canvas.zbar{display:none!important}' +
    'html.hb .zst .zhi{bottom:calc(var(--hbb,166px) + 18px)!important}' +
    /* la plaque de verre : détachée du bord, le paysage se voit au travers. Un seul verre filtre le paysage (.hbv, toute la plaque) : deux filtres posés
       l'un sur l'autre ne donnent pas le même verre d'un navigateur à l'autre. Dessus, sans filtre : la face (.hbv::before, en retrait de quelques points)
       et le chant poli (.hbr), un anneau de lumière qui suit l'arrondi, plus clair en haut et en bas */
    '.hbk{position:absolute;z-index:910;left:50%;bottom:28px;transform:translateX(-50%);box-sizing:border-box;width:min(calc(100% - 128px),1240px);height:138px;border-radius:36px;display:flex;align-items:stretch}' +
    '.hbk>*{opacity:0;transition:opacity .9s}.hbk.pret>*{opacity:1}' +
    '.hbk .hbv{position:absolute;inset:0;border-radius:inherit;pointer-events:none;-webkit-backdrop-filter:blur(9px) saturate(1.25) brightness(1.12);backdrop-filter:blur(9px) saturate(1.25) brightness(1.12)}' +
    /* la face, et son reflet : une lumière en biais */
    '.hbk .hbv::before{content:"";position:absolute;inset:7px;border-radius:29px;' +
    'background:linear-gradient(108deg,rgba(255,255,255,.3) 0,rgba(255,255,255,.04) 16%,rgba(255,255,255,0) 30%,rgba(255,255,255,0) 70%,rgba(255,255,255,.08) 86%,rgba(255,255,255,.22) 100%),' +
    'linear-gradient(180deg,rgba(255,255,255,.6) 0,rgba(240,247,245,.27) 32%,rgba(238,246,244,.18) 64%,rgba(255,255,255,.44) 100%);' +
    'box-shadow:inset 0 0 0 1px rgba(255,255,255,.62),inset 0 -20px 24px -20px rgba(112,84,44,.24),inset 0 18px 24px -20px rgba(255,255,255,.55),0 0 0 1px rgba(112,84,44,.07)}' +
    '.hbk .hbr{position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-sizing:border-box;border:1px solid rgba(255,255,255,.82);' +
    'box-shadow:inset 0 1.5px 0 rgba(255,255,255,.98),inset 0 -1.5px 0 rgba(255,255,255,.6),inset 0 var(--hbc,6px) 0 rgba(255,255,255,.4),inset 0 calc(0px - var(--hbc,6px)) 0 rgba(255,252,244,.36),inset 0 0 0 var(--hbc,6px) rgba(226,240,236,.16),' +
    '0 46px 62px -30px rgba(58,42,20,.7),0 18px 30px -16px rgba(58,42,20,.42),0 2px 5px rgba(58,42,20,.16)}' +
    '.hbk button{font:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;color:inherit;-webkit-tap-highlight-color:transparent}' +
    /* les flèches */
    '.hbk .hba{position:relative;z-index:1;flex:0 0 46px;width:46px;height:46px;align-self:center;margin:0 16px;border-radius:50%;font:300 32px/40px ' + COR + ';color:' + ENC + ';text-align:center;' +
    'background:rgba(255,255,255,.36);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 8px 16px -10px rgba(58,42,20,.55);transition:background .3s,transform .3s}' +
    '.hbk .hba:hover{background:rgba(255,255,255,.78);transform:scale(1.06)}' +
    '.hbk .hbm{position:relative;z-index:1;flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:center;padding:2px 0 0}' +
    /* les époques, en onglets */
    '.hbk .hbe{display:flex;justify-content:space-between;align-items:center;height:30px}' +
    '.hbk .hbe button{flex:0 0 auto;padding:7px 10px 6px;border-radius:999px;font:500 var(--hbf,11px)/1 ' + OUT + ';letter-spacing:.15em;text-transform:uppercase;white-space:nowrap;color:rgba(42,36,30,.8);transition:color .3s,background .3s,box-shadow .3s}' +
    '.hbk .hbe button:hover,.hbk .hbe button.pv{color:' + ENC + ';background:rgba(255,255,255,.38)}' +
    '.hbk .hbe button.on{color:' + ENC + ';font-weight:600;background:rgba(255,255,255,.74);box-shadow:inset 0 0 0 1px rgba(255,255,255,.95),0 6px 14px -8px rgba(58,42,20,.5)}' +
    '.hbk .hbe.sr button{padding:7px 6px 6px;letter-spacing:.1em}.hbk .hbe.sr2 button{padding:7px 3px 6px;letter-spacing:.07em}' +
    '.hbk .hbe .hbq{display:none}' +
    /* quand les dix onglets ne tiennent pas en un corps lisible (tablette debout, demi-écran) : l'époque seule, entre deux flèches, comme au téléphone */
    /* ses deux flèches restent à leur place d'une époque à l'autre (le rang a la largeur du nom le plus long) : on avance sans chercher la flèche */
    '.hbk .hbe.pas{justify-content:space-between;gap:4px;align-self:center;width:calc(var(--hbn,200px) + 88px);max-width:100%}.hbk .hbe.pas button{display:none;font-size:var(--hbf,11.5px);padding:8px 14px 7px;letter-spacing:.15em}.hbk .hbe.pas button.on,.hbk .hbe.pas.tous button{display:block}' +
    '.hbk .hbe.pas .hbq{display:block;font:300 28px/26px ' + COR + ';width:40px;height:32px;padding:0 0 7px;color:' + ENC + ';background:none;box-shadow:none}' +
    /* les œuvres de l'époque, en grand, chacune avec son année */
    '.hbk .hbw{position:relative;display:flex;justify-content:center;align-items:flex-end;gap:var(--hbg,14px);height:84px;margin-top:5px;transition:opacity .26s}' +
    '.hbk .hbw.chg{opacity:0}' +
    '.hbk .hbi{position:relative;display:none;flex:0 0 var(--hbw,58px);width:var(--hbw,58px);height:80px;text-align:center}' +
    '.hbk .hbi.vu{display:block}' +
    '.hbk .hbi img{position:absolute;left:50%;bottom:22px;max-width:calc(100% - 4px);height:46px;width:auto;max-height:46px;object-fit:contain;transform:translateX(-50%);transform-origin:50% 100%;transition:transform .4s cubic-bezier(.2,.7,.2,1);filter:drop-shadow(0 5px 5px rgba(58,42,20,.24))}' +
    '.hbk .hbi .hby{position:absolute;left:50%;bottom:33px;transform:translateX(-50%);font:500 23px/1 ' + COR + ';font-style:normal;font-variant-numeric:lining-nums;letter-spacing:.02em;white-space:nowrap;color:' + ENC + ';transition:transform .4s cubic-bezier(.2,.7,.2,1)}' +
    '.hbk .hbi .hbx{position:absolute;left:50%;bottom:1px;transform:translateX(-50%);white-space:nowrap;display:block}' +
    '.hbk .hbi small{font:500 13.5px/1 ' + GAR + ';font-size:var(--hbl,13.5px);font-variant-numeric:lining-nums;letter-spacing:.03em;color:rgba(42,36,30,.78);transition:color .3s}' +
    '.hbk .hbi.pl small,.hbk .hbi em{display:none}' +
    '.hbk .hbi:hover img{transform:translateX(-50%) translateY(-3px) scale(1.14)}' +
    '.hbk .hbi:hover .hby{transform:translateX(-50%) scale(1.1)}' +
    '.hbk .hbi:hover small{color:' + ENC + '}' +
    '.hbk .hbi.cur::before{content:"";position:absolute;left:-3px;right:-3px;top:2px;bottom:-5px;border-radius:15px;background:rgba(255,255,255,.66);box-shadow:inset 0 0 0 1px rgba(255,255,255,.95),0 8px 16px -10px rgba(58,42,20,.55)}' +
    '.hbk .hbi.cur img{transform:translateX(-50%) scale(1.1)}' +
    '.hbk .hbi.cur small{color:' + ENC + '}' +
    /* une époque de une à trois dates : chacune s'écrit en toutes lettres, l'année puis son titre */
    '.hbk .hbw.lg{align-items:center;gap:var(--hbg,44px)}' +
    '.hbk .hbw.lg .hbi{flex:0 1 auto;width:auto;height:68px;align-items:center;gap:18px;padding:0 22px 0 18px;text-align:left}' +
    '.hbk .hbw.lg .hbi.vu{display:flex}' +
    '.hbk .hbw.lg .hbi img{position:relative;left:auto;bottom:auto;transform:none;height:54px;max-height:54px;max-width:96px}' +
    '.hbk .hbw.lg .hbi:hover img{transform:scale(1.08)}.hbk .hbw.lg .hbi.cur img{transform:none}' +
    '.hbk .hbw.lg .hbi .hby{display:none}' +
    '.hbk .hbw.lg .hbi .hbx{position:relative;left:auto;bottom:auto;transform:none}' +
    '.hbk .hbw.lg .hbi small{display:block;font:500 26px/1 ' + COR + ';font-variant-numeric:lining-nums;letter-spacing:.03em;color:' + ENC + '}' +
    '.hbk .hbw.lg .hbi em{display:block;margin-top:6px;font:italic 400 15.5px/1.15 ' + GAR + ';color:rgba(42,36,30,.84)}' +
    '.hbk .hbw.lg .hbi.cur::before{left:0;right:0;top:0;bottom:0;border-radius:18px}' +
    /* le nom de l'œuvre survolée, au-dessus de la plaque */
    '.hbtip{position:absolute;z-index:912;left:0;bottom:calc(var(--hbb,166px) + 10px);transform:translateX(-50%);padding:9px 17px 10px;border-radius:14px;white-space:nowrap;pointer-events:none;font:italic 400 16px/1.2 ' + GAR + ';color:' + ENC + ';' +
    'background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.5));-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 14px 26px -16px rgba(58,42,20,.6);opacity:0;transition:opacity .25s}' +
    '.hbtip.on{opacity:1}.hbtip b{font:500 11px/1 ' + OUT + ';font-style:normal;letter-spacing:.16em;margin-right:12px;color:#5A4A38}' +
    /* le titre : 1 dans le ciel, 3 sur la plaque (2 : gravé dans le sol par temps.js) */
    '.hbt1{position:absolute;z-index:900;left:50%;top:22px;transform:translateX(-50%);margin:0;font:400 clamp(34px,3.8vw,62px)/1 ' + CAS + ';letter-spacing:.016em;text-transform:uppercase;white-space:nowrap;color:' + OR + ';pointer-events:none;' +
    'text-shadow:0 0 14px rgba(247,243,235,.95),0 0 40px rgba(247,243,235,.8)}' +
    'html.hb .zpil{top:var(--hbpt,18px)!important}html.hb1 .zpil{top:var(--hbpt,clamp(66px,calc(3.8vw + 44px),106px))!important}' +
    /* 1, sur une scène trop étroite pour le nom, le titre et la date côte à côte (tablette debout, demi-écran) : le titre en tête, les deux coins dessous */
    'html.hb1.hbet .hbt1{top:14px}html.hb1.hbet .zst .zht{top:calc(clamp(34px,3.8vw,62px) + 32px)!important}html.hb1.hbet .zst .zhy{top:calc(clamp(34px,3.8vw,62px) + 20px)!important}' +
    'html.hb3 .hbk{width:min(calc(100% - 128px),1500px)}' +
    '.hbk .hbt3{position:relative;z-index:1;flex:0 0 auto;align-self:center;margin:3px 2px 0 42px;font:400 clamp(28px,2.7vw,44px)/1 ' + CAS + ';letter-spacing:.016em;text-transform:uppercase;white-space:nowrap;color:' + ORV + ';text-shadow:0 1px 0 rgba(255,255,255,.55),0 0 14px rgba(255,255,255,.5)}' +
    '@media (max-width:1460px){html.hb3 .hbk .hbt3{margin-left:30px}html.hb3 .hbk .hba{margin:0 9px}}' +
    /* 3, quand la plaque n'a plus la place des dix onglets : le titre monte au rang de l'époque, à gauche, et les deux flèches encadrent le rang des œuvres */
    'html.hb3 .hbk.etr .hbt3{position:absolute;left:36px;top:17px;margin:0;font-size:24px}html.hb3 .hbk.etr .hba{align-self:flex-end;margin-bottom:24px}' +
    /* 3, plus étroit encore, ou un titre long : le titre prend sa propre ligne, au milieu, au-dessus de l'époque */
    'html.hb3 .hbk.tit{height:174px;padding-top:36px}html.hb3 .hbk.tit .hbt3{position:absolute;left:50%;top:16px;transform:translateX(-50%);margin:0;font-size:22px;line-height:24px}' +
    /* au téléphone : l'époque entre deux flèches, ses œuvres dessous, sur deux rangs quand elles sont nombreuses */
    '@media (max-width:760px){' +
    'html.hb .zst .zht{left:18px!important;top:20px!important}html.hb .zst .zht b{font-size:calc(17px*var(--hbs,1))!important;line-height:19px!important;letter-spacing:.16em!important}html.hb .zst .zht small{font-size:9.5px!important;margin-top:7px!important;letter-spacing:.14em!important}' +
    'html.hb .zst .zhy{right:18px!important;top:12px!important}html.hb .zst .zhy .odo{font-size:42px!important}html.hb .zst .zhy small{font-size:9.5px!important;margin-top:11px!important;letter-spacing:.12em!important}' +
    'html.hb1 .zst .zht{top:64px!important}html.hb1 .zst .zhy{top:56px!important}.hbt1{top:14px;font-size:30px}html.hb1 .zpil{top:var(--hbpt,52px)!important}' +
    'html.hb .zst .zhi{bottom:calc(var(--hbb,150px) + 12px)!important}html.hb3 .hbk{width:calc(100% - 20px)}' +
    '.hbk{width:calc(100% - 20px);bottom:12px;height:auto;min-height:118px;border-radius:28px;padding:8px 0 10px}.hbk{--hbc:4px}.hbk .hbv::before{inset:5px;border-radius:23px}.hbk .hba{display:none}.hbk .hbm{padding:0 14px}' +
    '.hbk .hbe{justify-content:center;gap:4px;height:34px}.hbk .hbe button{display:none;font-size:11.5px;padding:8px 14px 7px}.hbk .hbe button.on{display:block}' +
    '.hbk .hbe .hbq{display:block;font:300 28px/26px ' + COR + ';width:40px;height:32px;padding:0 0 7px;color:' + ENC + ';background:none;box-shadow:none}' +
    '.hbk .hbw{height:auto;min-height:62px;margin-top:2px;flex-wrap:wrap;align-items:center;row-gap:4px}.hbk .hbi{height:50px}.hbk .hbi img{height:40px;max-height:40px;bottom:5px}.hbk .hbi .hby{bottom:16px;font-size:17px}.hbk .hbi .hbx{display:none}' +
    '.hbk .hbi.cur::before{top:0;bottom:0;left:-1px;right:-1px;border-radius:12px}' +
    '.hbk .hbw.lg{gap:8px;flex-wrap:nowrap}.hbk .hbw.lg .hbi{flex:1 1 0;min-width:0;height:auto;min-height:58px;flex-direction:column;justify-content:center;gap:3px;padding:6px 4px;text-align:center}' +
    '.hbk .hbw.lg .hbi img{height:34px;max-height:34px}.hbk .hbw.lg .hbi .hbx{display:block;white-space:normal}.hbk .hbw.lg .hbi small{font-size:19px}.hbk .hbw.lg .hbi em{font-size:12.5px;margin-top:3px}' +
    'html.hb3 .hbk.tit{height:auto;padding-top:38px}html.hb3 .hbk.tit .hbt3{top:14px;font-size:21px;text-shadow:none}' +
    '.hbtip{display:none}}';
  document.head.appendChild(css);

  var S = null, K = null, EB = [], IB = [], TIP = null, W3 = null, T1 = null, ek = -1, pk = -1, cur = -2, lastW = 0, sh = -1, tq = 0, ti = 0;
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* les siècles en chiffres romains gardent leur « e » en exposant, même en capitales */
  function ord(t) { return esc(t).replace(/(^|[^A-Za-zÀ-ÿ])([IVX]{2,}|[VX])e(?![A-Za-zÀ-ÿ])/g, '$1$2<sup>e</sup>').replace(/(^|[^A-Za-zÀ-ÿ])Ier(?![A-Za-zÀ-ÿ])/g, '$1I<sup>er</sup>'); }
  function nom(k) { var b = window.__zst().k[k].n.querySelector('b'); return (b ? b.textContent : '').replace(/^(la |le |les |l[’'])\s*/i, ''); }
  function titre() { var t = TIT[LG]; if (T1) T1.textContent = t; if (W3) W3.textContent = t; if (HB === '2') grave(t); }
  /* 2 : le titre, préparé une fois comme les dates gravées (creux sombre, lèvre claire dessous) ; temps.js le couche sur le sol au départ */
  function grave(t) {
    var f = '400 440px ' + CAS, go = function () {
      var q = document.createElement('canvas'), g = q.getContext('2d'), tx = t.toUpperCase(), LS = 'letterSpacing' in g; g.font = f; if (LS) g.letterSpacing = '10px';
      var w = g.measureText(tx).width - (LS ? 10 : 0); q.width = Math.ceil(w + 60); q.height = 452; q._wy = w; g = q.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = f; if (LS) g.letterSpacing = '10px';
      [[7, 'rgba(255,250,236,.85)'], [0, 'rgb(108,80,40)']].forEach(function (p) { g.fillStyle = p[1]; g.fillText(tx, q.width / 2 + (LS ? 5 : 0), 372 + p[0]); });
      window.ZTSOL = { c: q, z: 0, a: .94 }; place();
    };
    if (document.fonts && document.fonts.load) document.fonts.load(f, t.toUpperCase()).then(go, go); else go();
  }
  /* 2 : où le titre se couche. Son bord proche se pose au-dessus de l'invitation et de la plaque, quelle que soit la hauteur de l'écran ; sa largeur et
     sa profondeur sont choisies à l'écran (un peu moins de la moitié de la scène, des lettres qui gardent leur dessin), puis traduites en profondeur */
  function place() {
    var T = window.ZTSOL; if (!T || !S) return;
    var st = window.__zst(), W = S.clientWidth, H = S.clientHeight, tel = !!window.FRISE_SITE && W <= 760, cam = tel ? [.3, .33] : window.__zcam || (window.ZPAY && window.ZPAY.cam) || [.5, .37],
      k = st.o.zfoc === 'grand' ? 1.05 : st.o.zfoc === 'longue' ? 2.8 : 1.7, VY = H * cam[0], CH = H * cam[1], hi = S.querySelector('.zhi'), top = H - (window.ZBAS || 178) - 66;
    if (hi) { var r = hi.getBoundingClientRect(), rs = S.getBoundingClientRect(); if (r.height > 4 && r.top - rs.top > VY) top = r.top - rs.top - 26; }
    var yN = Math.min(VY + CH * .795, top), sN = Math.max(.2, (yN - VY) / CH), wN = Math.min(800, Math.max(W * .477, Math.min(240, W * .7))), sF = Math.max(sN * .56, sN - wN / 7.3 / CH), dN = k / sN - k, dF = k / sF - k;
    T.z = (st.mn != null ? st.mn : -.3) + dN; T.wa = wN / sN; T.dl = dF - dN; dispatchEvent(new Event('scroll'));
  }
  /* l'époque et sa période, en haut à gauche : temps.js les écrit en texte brut à chaque changement d'époque, on y remet les exposants,
     et le nom prend le corps prévu pour lui (echelle) */
  function coin() {
    var h = S.querySelector('.zht'); if (!h) return;
    var fix = function () { [h.firstChild, h.lastChild].forEach(function (n) { if (!n || n.nodeType !== 1) return; var t = n.textContent, m = ord(t); if (n._t !== t && m !== esc(t)) { n.innerHTML = m; } n._t = n.textContent; }); echelle(); };
    fix(); if (window.MutationObserver) new MutationObserver(fix).observe(h, { childList: true, subtree: true, characterData: true });
  }
  /* le haut de la scène, à toute largeur : le nom de l'époque, le titre, la date et les deux boutons gardent leurs distances. Tout se mesure une fois par
     largeur, pour les dix époques d'un coup : rien ne bouge pendant le voyage, sauf le corps d'un nom trop long pour sa place (« Les Trente Glorieuses »),
     un peu réduit. Quand la place manque vraiment, les boutons passent sous les deux coins ; et pour 1, le titre passe en tête, les coins dessous */
  var SC = [], NK = {};
  /* un titre long (« La linea del tempo ») prend un corps plus petit, pour tenir dans la largeur prévue pour lui */
  function corpsTitre(e, max) { if (!e) return; e.style.fontSize = ''; var w = e.getBoundingClientRect().width; if (w > max && max > 0) e.style.fontSize = (parseFloat(getComputedStyle(e).fontSize) * Math.max(.45, max / w)).toFixed(1) + 'px'; }
  function echelle() {
    var h = S && S.querySelector('.zht'); if (!h || !h.firstChild) return;
    var k = NK[h.firstChild.textContent], e = k != null && SC[k] ? Math.max(.6, Math.min(1, SC[k])) : 1; e = String(Math.round(e * 1000) / 1000);
    if (h._e !== e) { h._e = e; h.style.setProperty('--hbs', e); }
  }
  function haut() {
    var h = S.querySelector('.zht'), y = S.querySelector('.zhy'); if (!h || !y || !h.firstChild || !y.querySelector('.odo')) return;
    var st = window.__zst(), D = window.__D || [], tel = innerWidth <= 760, PL = .78, g = 26;
    de.classList.remove('hbet'); de.style.removeProperty('--hbpt'); h._e = '1'; h.style.setProperty('--hbs', '1');
    /* les largeurs des dix noms et de leurs périodes, prises sur une copie cachée du coin gauche */
    var c = h.cloneNode(true), wN = [], wS = [], mN = 0, mS = 0; c.style.cssText = 'visibility:hidden;pointer-events:none'; S.appendChild(c);
    c.firstChild.style.display = c.lastChild.style.display = 'inline-block';
    st.k.forEach(function (o) {
      var b = o.n.querySelector('b'), p = o.n.querySelector('small'), tn = b ? b.textContent : '';
      c.firstChild.innerHTML = ord(tn); c.lastChild.innerHTML = ord(p ? p.textContent : ''); NK[tn] = o.k;
      wN[o.k] = c.firstChild.getBoundingClientRect().width || 1; wS[o.k] = c.lastChild.getBoundingClientRect().width;
      mN = Math.max(mN, wN[o.k]); mS = Math.max(mS, wS[o.k]);
    });
    S.removeChild(c);
    /* celles du coin droit, époque par époque : l'année la plus large qu'on y lit (un chiffre a la largeur d'une colonne du compteur) et sa ligne du dessous */
    var od = y.querySelector('.odo'), F = parseFloat(getComputedStyle(od).fontSize) || 46, dg = od.querySelector('.od.on') || od.querySelector('.od'), wd = dg ? dg.getBoundingClientRect().width : 0;
    if (!(wd > 2)) wd = F * .5;
    var c2 = y.cloneNode(false), s2 = document.createElement('small'); c2.style.cssText = 'visibility:hidden;pointer-events:none'; s2.style.display = 'inline-block'; s2.style.whiteSpace = 'nowrap'; c2.appendChild(s2); S.appendChild(c2);
    var NOW = new Date().getFullYear(),
      wy = function (v) { var n = String(Math.abs(v)).length; return (n * wd + (v < 0 ? wd * 1.05 : 0) + (n > 4 ? F * .3 : 0)) * 1.05; },
      wr = function (v) { s2.textContent = (v < 0 ? 'avant notre ère' : 'de notre ère') + ' · il y a ' + String(NOW - v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ans'; return s2.getBoundingClientRect().width; },
      ys = st.it.map(function (o) { return { k: o.k, v: parseInt(String((D[o.i] || {}).y || '').replace(/[\u2212\u2013-]/, '-').replace(/[^\d-]/g, ''), 10) || 0 }; }),
      wY = [], wR = [], mY = 0, mR = 0;
    st.k.forEach(function (o) {
      var a = 0, b = 0;                                                   // les années de l'époque, et la dernière de l'époque d'avant : on en vient
      ys.forEach(function (q, n) { if (q.k === o.k || (ys[n + 1] && ys[n + 1].k === o.k)) { a = Math.max(a, wy(q.v)); b = Math.max(b, wr(q.v)); } });
      wY[o.k] = a; wR[o.k] = b; mY = Math.max(mY, a); mR = Math.max(mR, b);
    });
    S.removeChild(c2);
    var rs = S.getBoundingClientRect(), W = rs.width; corpsTitre(T1, tel ? W - 36 : W * .25);
    var wT = T1 ? T1.getBoundingClientRect().width : 0, pz = window.__zpil || document.querySelector('.zpil'), P = pz ? pz.getBoundingClientRect() : null, wP = P && P.width > 4 ? P.width : 0,
      geo = function () { var a = h.getBoundingClientRect(), n = h.firstChild.getBoundingClientRect(), b = y.getBoundingClientRect(), q = od.getBoundingClientRect(); return { x0: a.left - rs.left, xr: b.right - rs.left, nB: n.bottom - rs.top, lB: a.bottom - rs.top, yB: q.bottom - rs.top, rB: b.bottom - rs.top }; }, G = geo(), pT = null, av,
      cote = function (v) { st.k.forEach(function (o) { SC[o.k] = Math.min(1, v / wN[o.k]); }); },                                     // le nom tient dans la place v
      annee = function () { st.k.forEach(function (o) { SC[o.k] = Math.min(1, (G.xr - wY[o.k] - g - G.x0) / wN[o.k]); }); };           // le nom et l'année sur une même ligne
    if (HB === '1' && !tel) {
      av = W / 2 - wT / 2 - g - G.x0;                                     // la place du nom, à gauche du titre
      if (av >= PL * mN && G.xr - mY >= W / 2 + wT / 2 + g) {
        cote(av);
        if (wP) {                                                        // les boutons, sous le titre : plus bas si un coin vient jusque sous eux
          var gL = W / 2 - wP / 2 - 14, gR = W / 2 + wP / 2 + 14, mE = 0; st.k.forEach(function (o) { mE = Math.max(mE, wN[o.k] * SC[o.k]); });
          pT = T1.getBoundingClientRect().bottom - rs.top + 22;
          if (G.x0 + mE > gL) pT = Math.max(pT, G.nB + 10); if (G.x0 + mS > gL) pT = Math.max(pT, G.lB + 12);
          if (G.xr - mY < gR) pT = Math.max(pT, G.yB + 8); if (G.xr - mR < gR) pT = Math.max(pT, G.rB + 12);
        }
      } else { de.classList.add('hbet'); corpsTitre(T1, W - 120); G = geo(); annee(); if (wP) pT = Math.max(G.lB, G.rB) + 14; }
    } else if (!tel && wP) {
      av = W / 2 - wP / 2 - g - G.x0;                                     // 2 et 3 : les boutons en haut, entre les deux coins, quand ils y tiennent
      if (av >= PL * mN && G.xr - mY >= W / 2 + wP / 2 + g) cote(av); else { annee(); pT = Math.max(G.lB, G.rB) + 14; }
    } else { annee(); if (wP) pT = Math.max(G.lB, G.rB) + 14; }
    if (pT != null) de.style.setProperty('--hbpt', Math.round(pT) + 'px');
    h._e = ''; echelle();
  }
  function build() {
    var st = window.__zst(), o = st.o, D = window.__D || []; S = st.s;
    /* la ligne dessinée par temps.js (trait, bornes, année courante, infobulle) laisse la place */
    o.zbar = 'sans'; o.zlbd = 'sans'; o.zlcur = 'sans'; o.zltt = 'sans'; o.zlqdock = 'sans'; o.zlcn = 'sans';
    K = el('div', 'hbk zlnv');
    K.appendChild(el('i', 'hbv')); K.appendChild(el('i', 'hbr'));
    if (HB === '3') { W3 = el('b', 'hbt3'); K.appendChild(W3); }
    var bp = el('button', 'hba hbp', '&#8249;'), bn = el('button', 'hba hbn', '&#8250;'), M = el('div', 'hbm'), E = el('div', 'hbe'), Wk = el('div', 'hbw');
    bp.type = bn.type = 'button'; bp.setAttribute('aria-label', 'Œuvre précédente'); bn.setAttribute('aria-label', 'Œuvre suivante');
    bp.onclick = function (e) { e.stopPropagation(); if (window.__fstep) window.__fstep(-1); }; bn.onclick = function (e) { e.stopPropagation(); if (window.__fstep) window.__fstep(1); };
    /* le voyage jusqu'à une époque ou une œuvre : la fonction de temps.js elle-même (ses boutons d'origine, eux, lisent la place de la souris sur l'ancienne ligne) */
    var va = function (z) { var t = window.__zst(); if (t.go) t.go(z); };
    var qp = el('button', 'hbq', '&#8249;'), qn = el('button', 'hbq', '&#8250;'); qp.type = qn.type = 'button'; qp.setAttribute('aria-label', 'Époque précédente'); qn.setAttribute('aria-label', 'Époque suivante');
    qp.onclick = function (e) { e.stopPropagation(); if (ek > 0) va(st.k[ek - 1].z + .02); }; qn.onclick = function (e) { e.stopPropagation(); if (st.k[ek + 1]) va(st.k[ek + 1].z + .02); };
    E.appendChild(qp);
    st.k.forEach(function (q, k) {
      var b = el('button', '', ord(nom(k))); b.type = 'button';
      b.onclick = function (e) { e.stopPropagation(); va(q.z + .02); };
      /* un court délai : traverser la rangée des onglets pour aller vers une œuvre ne change pas la rangée du dessous */
      b.onmouseenter = function () { clearTimeout(tq); clearTimeout(ti); ti = setTimeout(function () { pk = k; montre(); }, 130); };
      b.onmouseleave = function () { clearTimeout(ti); };
      E.appendChild(b); EB.push(b);
    });
    E.appendChild(qn);
    st.it.forEach(function (it, q) {
      var d = D[it.i] || {}, im = it.n.querySelector('img'), cp = st.cap && st.cap[it.i], tl = cp ? cp[1] : '', b = el('button', 'hbi' + (it.pl ? ' pl' : '')); b.type = 'button'; b._k = it.k;
      b.setAttribute('aria-label', (d.y || '') + (tl ? ' · ' + tl : ''));
      if (it.pl || !im) { var yy = el('i', 'hby'); yy.textContent = d.y || ''; b.appendChild(yy); }
      else { var i2 = el('img', ''); i2.alt = ''; i2.draggable = false; i2.decoding = 'async'; i2.src = im.getAttribute('src'); b.appendChild(i2); }
      var x = el('span', 'hbx'), y = el('small', ''), t = el('em', ''); y.textContent = d.y || ''; t.textContent = tl; x.appendChild(y); x.appendChild(t); b.appendChild(x);
      b.onclick = function (e) { e.stopPropagation(); va(it.z); };
      b.onmouseenter = function () { if (!Wk.classList.contains('lg')) tip(b, d.y || '', tl); };
      b.onmouseleave = function () { if (TIP) TIP.classList.remove('on'); };
      Wk.appendChild(b); IB.push(b);
    });
    M.appendChild(E); M.appendChild(Wk); K.appendChild(bp); K.appendChild(M); K.appendChild(bn); K._w = Wk; K._e = E;
    K.addEventListener('mouseleave', function () { clearTimeout(ti); clearTimeout(tq); tq = setTimeout(function () { pk = -1; montre(); }, 280); if (TIP) TIP.classList.remove('on'); });
    K.addEventListener('mouseenter', function () { clearTimeout(tq); });
    S.appendChild(K);
    if (HB === '1') { T1 = el('p', 'hbt1'); S.appendChild(T1); }
    titre(); coin(); haut();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { haut(); });
    requestAnimationFrame(function () { K.classList.add('pret'); });
    addEventListener('resize', function () { lastW = 0; if (HB === '2') setTimeout(place, 120); });
    addEventListener('message', function (e) { var d = e.data; if (d && d.frise === 'lang' && TIT[d.l]) { LG = d.l; titre(); lastW = 0; } });
    (function tick() { suit(); requestAnimationFrame(tick); })();
  }
  function tip(b, y, t) {
    if (!TIP) { TIP = el('div', 'hbtip'); S.appendChild(TIP); }
    TIP.innerHTML = ''; var a = el('b', ''); a.textContent = y; TIP.appendChild(a); TIP.appendChild(document.createTextNode(t || ''));
    var r = b.getBoundingClientRect(), rs = S.getBoundingClientRect(), hw = TIP.offsetWidth / 2 + 12, x = r.left + r.width / 2 - rs.left; TIP.style.left = Math.round(Math.max(hw, Math.min(rs.width - hw, x))) + 'px'; TIP.classList.add('on');
  }
  /* l'époque montrée dans la plaque : celle dont on survole l'onglet, sinon celle qu'on traverse */
  function montre() {
    var k = pk >= 0 ? pk : ek; EB.forEach(function (b, q) { b.classList.toggle('pv', q === pk && pk !== ek); });
    if (k === sh || k < 0) return; var prem = sh < 0; sh = k;
    var go = function () { var n = 0; IB.forEach(function (b) { var v = b._k === sh; b.classList.toggle('vu', v); if (v) n++; }); mesure(n); K._w.classList.remove('chg'); };
    if (prem) go(); else { K._w.classList.add('chg'); setTimeout(go, 230); }
  }
  /* la largeur des vignettes et leur écart, selon le nombre d'œuvres de l'époque et la place ; le corps des onglets, s'ils ne tiennent pas */
  function mesure(n) {
    var w = K._w, E = K._e, tel = innerWidth <= 760, lg = n <= 3, trop = function () { return E.scrollWidth > E.clientWidth + 1; }, corps = function (v) { E.style.setProperty('--hbf', v + 'px'); };
    /* d'abord les époques : dix onglets s'ils tiennent en un corps lisible ; sinon l'époque seule, entre deux flèches (et pour 3, le titre monte à leur rang :
       les œuvres gardent toute la largeur). L'essai se fait toujours dans la même mise en place, le titre à sa place large : le choix ne dépend que de la largeur */
    E.classList.remove('sr', 'sr2', 'pas'); K.classList.remove('etr', 'tit'); E.style.removeProperty('--hbn'); corpsTitre(W3, K.clientWidth * .17);
    if (tel) { E.style.removeProperty('--hbf'); E.classList.add('pas'); if (W3) K.classList.add('tit'); }
    else {
      corps(11); if (trop()) corps(10.5); if (trop()) E.classList.add('sr'); if (trop()) corps(10); if (trop()) E.classList.add('sr2'); if (trop()) corps(9.5);
      if (trop()) { E.classList.remove('sr', 'sr2'); E.style.removeProperty('--hbf'); E.classList.add('pas'); K.classList.add('etr'); }
    }
    if (E.classList.contains('pas')) {
      /* le rang de l'époque prend la largeur du nom le plus long : ses deux flèches ne bougent plus (sur un écran très étroit, le corps des noms se serre) */
      var noms = function () { var m = 0; E.classList.add('tous'); for (var i = 0; i < EB.length; i++) m = Math.max(m, EB[i].getBoundingClientRect().width); E.classList.remove('tous'); return m; };
      var wn = noms(), dispo = E.parentNode.clientWidth - (tel ? 28 : 0) - 88;
      if (wn > dispo && dispo > 0) { corps(Math.max(9, 11.5 * dispo / wn).toFixed(1)); wn = noms(); }
      E.style.setProperty('--hbn', Math.ceil(wn) + 'px');
      if (W3) {
        /* 3 : le titre tient-il à gauche de l'époque, en un corps de titre ? sinon il prend sa ligne */
        if (!tel) { var mxt = K.clientWidth / 2 - (wn + 88) / 2 - 52; W3.style.fontSize = ''; if (W3.getBoundingClientRect().width * 17 / 24 > mxt) K.classList.add('tit'); else corpsTitre(W3, mxt); }
        if (K.classList.contains('tit')) corpsTitre(W3, K.clientWidth - 64);
      }
    }
    /* puis les œuvres : la largeur des vignettes, leur écart, et le corps de l'année sous chacune (il suit le pas des vignettes : deux années ne se touchent pas) */
    w.classList.toggle('lg', lg);
    if (lg) { w.style.removeProperty('--hbw'); w.style.removeProperty('--hbg'); w.style.removeProperty('--hbl'); }
    else {
      var av = w.clientWidth, rg = tel && n > 10 ? 2 : 1, pr = Math.ceil(n / rg), mx = tel ? 46 : 62, gm = tel ? 3 : 4;
      var bw = Math.max(18, Math.min(mx, Math.floor((av - (pr - 1) * gm) / Math.max(1, pr)))), g = pr > 1 ? Math.max(gm, Math.min(tel ? 12 : (n <= 8 ? 64 : 30), (av - pr * bw) / (pr - 1) - (rg > 1 ? .6 : 0))) : 0;
      w.style.setProperty('--hbw', bw + 'px'); w.style.setProperty('--hbg', (Math.floor(g * 10) / 10) + 'px');
      w.style.setProperty('--hbl', Math.max(10, Math.min(13.5, (bw + g - 7) / 2.6)).toFixed(1) + 'px');
    }
    bas();
  }
  /* la place que la plaque prend au bas de la scène : temps.js y range le cartel, l'invitation se pose juste au-dessus */
  function bas() {
    var r = K.getBoundingClientRect(), rs = S.getBoundingClientRect(), h = Math.round(rs.bottom - r.top); if (!(h > 0)) return;
    if (window.ZBAS !== h + 12) { window.ZBAS = h + 12; S.style.setProperty('--hbb', h + 'px'); dispatchEvent(new Event('scroll')); if (HB === '2') setTimeout(place, 60); }
    /* le bas du titre du ciel et de ses deux boutons : sur un écran très bas, temps.js y arrête le haut de l'œuvre */
    var hb = 0; [T1, S.querySelector('.zpil')].forEach(function (e) { if (e && e.offsetParent) hb = Math.max(hb, e.getBoundingClientRect().bottom - rs.top); });
    hb = Math.round(hb); if (hb > 0 && window.ZHAUT !== hb) { window.ZHAUT = hb; dispatchEvent(new Event('scroll')); }
  }
  function suit() {
    var st = window.__zst(); if (!st.on) return; var z = st.z, ke = 0, c = -1;
    st.k.forEach(function (o) { if (z >= o.z - .3) ke = o.k; });
    st.it.forEach(function (o, q) { if (o.z <= z + .05) c = q; });
    if (st.nr != null && st.nr >= 0) c = st.nr;
    if (ke !== ek) { ek = ke; EB.forEach(function (b, q) { b.classList.toggle('on', q === ke); }); montre(); }
    if (c !== cur) { cur = c; IB.forEach(function (b, q) { b.classList.toggle('cur', q === c); }); }
    if (innerWidth !== lastW) { lastW = innerWidth; haut(); var n = 0; IB.forEach(function (b) { if (b._k === sh) n++; }); if (sh >= 0) mesure(n); }
  }
  var n0 = 0; (function att() { var st = window.__zst(); if (st && st.on && st.s && st.it && st.it.length && st.s.querySelector('button.zsl')) build(); else if (n0++ < 200) setTimeout(att, 100); })();
})();
