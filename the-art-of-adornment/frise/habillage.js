/* The Art of Adornment · la frise : son habillage (?hb=1, 2 ou 3 dans l'adresse du cadre ; sans ce paramètre, rien ne change).
   23 décembre : Laura-Rachel retient le 1, que la une demande désormais d'elle-même (frise.js) ; ?hb=0 sur la une revient à l'habillage d'avant.
   22 décembre, demande de Laura-Rachel : d'autres emplacements pour le titre LA FRISE ; les infos de gauche (époque) et de droite (date)
   plus visibles ; la plaque de verre du bas détachée, vraiment en verre, et facile à parcourir.
   1 : le titre dans le ciel, au milieu ; 2 : le titre gravé dans le sol, au départ du voyage ; 3 : le titre sur la plaque de verre.
   La plaque : les dix époques en onglets (survoler un onglet montre ses œuvres, un clic y mène), les œuvres de l'époque en grand avec leur année,
   une flèche à chaque bout pour passer d'une œuvre à la suivante. Tout est à part : temps.js garde ses propres éléments, simplement masqués.
   23 décembre, nouvelle demande : un autre titre que « La frise », la date présentée autrement, et plus rien SUR la scène : le titre, l'époque, la date
   et le verre passent à l'extérieur, sur le papier de la page ; la plaque de verre d'un seul tenant (elle paraissait doublée). Trois essais :
   4 : un en-tête au-dessus de la scène (l'époque, le titre, la date écrite « 372 av. J.-C. »), la plaque dessous ;
   5 : rien au-dessus, tout dessous, comme le cartel d'un tableau (le titre, puis l'époque et la date en une phrase), la plaque à sa droite ;
   6 : une marge à gauche, comme le sommaire d'un livre (le titre, les dix époques en liste, l'année en grand, qui change d'une œuvre à l'autre), les œuvres sous la scène.
   Au téléphone, les trois se rangent de la même façon : le titre, l'époque et la date au-dessus, la plaque dessous, ses œuvres en un rang qui glisse. */
(function () {
  'use strict';
  var HB = (location.search.match(/[?&]hb=([1-9])/) || [])[1]; if (!HB || !window.__zst) return;
  /* 7 à 9 : les essais aux bords nets (plus aucun fondu) ; 7 garde le sol du paysage au travers du verre, 8 et 9 posent le verre sur le papier */
  var DH = +HB >= 4, NX = +HB >= 7, VR = NX ? (HB === '7' ? '2' : '1') : (location.search.match(/[?&]vr=([12])/) || [])[1] || '2';
  var de = document.documentElement, TIT = { fr: 'La frise', en: 'Timeline', it: 'La linea del tempo', zh: '年表' };
  /* les essais à l'extérieur portent un autre titre ; ?nt= en essaie un autre encore, le temps de choisir */
  if (DH) {
    TIT = { fr: 'Le Fil des âges', en: 'The Thread of Ages', it: 'Il filo dei secoli', zh: '岁月之线' };
    var NT = (location.search.match(/[?&]nt=([^&]*)/) || [])[1]; if (NT) { try { NT = decodeURIComponent(NT.replace(/\+/g, ' ')); TIT = { fr: NT, en: NT, it: NT, zh: NT }; } catch (e) { } }
    /* le bouton du voyage ne nomme plus « la frise » */
    window.ZVOYL = { fr: 'Voyager dans le temps', en: 'Travel through time', it: 'Viaggiare nel tempo', zh: '穿越时间' };
  }
  var LG = (location.search.match(/[?&]l=([a-z]{2})/) || [])[1] || (de.lang || 'fr').slice(0, 2); if (!TIT[LG]) LG = 'fr'; window.ZLG = LG;
  de.classList.add('hb', 'hb' + HB); if (DH) de.classList.add('dh', 'vr' + VR); if (NX) de.classList.add('nx');
  var OR = '#9C7C46', ORV = '#7C5E2C', ENC = '#2A241E', GAR = '"EB Garamond",serif', COR = '"Cormorant Garamond",serif', OUT = 'Outfit,sans-serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif';
  var CJK = '"Noto Serif SC","Songti SC","STSong","Source Han Serif SC","SimSun",serif';   // le titre en chinois : un caractère à empattements, comme ailleurs dans la revue
  /* la part de la hauteur des lettres du grand titre qui passe derrière la vitre (choisie par Laura-Rachel le 23 décembre) */
  var VQ = .33;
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
  if (DH) css.textContent +=
    /* la scène, sans rien dessus : ses propres textes sont masqués, elle prend la place laissée entre les bandeaux (ZDEH, lu par temps.js) et se fond dans le papier */
    'html.dh .zst .zht,html.dh .zst .zhy,html.dh .zst .zhi,html.dh .hbtip{display:none!important}' +
    /* son masque a trois couches : la fenêtre de la plaque (verre 2 : le sol du paysage continue sous le papier et ne se voit qu'au travers du verre),
       le fondu du haut et du bas, et pour la marge le fondu de gauche */
    'html.dh .zst{top:var(--dht,0px)!important;margin-left:var(--dhl,0px)!important}' +
    /* verre clair : un seul fondu, comme l'habillage en ligne */
    'html.dh.vr1 .zst{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 30px,#000 calc(100% - var(--dhf,0px) - 26px),transparent calc(100% - var(--dhf,0px)))!important;mask-image:linear-gradient(to bottom,transparent 0,#000 30px,#000 calc(100% - var(--dhf,0px) - 26px),transparent calc(100% - var(--dhf,0px)))!important}' +
    /* verre 2 : deux couches, la fenêtre de la plaque et le fondu */
    'html.dh.vr2 .zst{-webkit-mask-image:var(--dhv,linear-gradient(transparent,transparent)),linear-gradient(to bottom,transparent 0,#000 30px,#000 calc(100% - var(--dhf,0px) - 26px),transparent calc(100% - var(--dhf,0px)))!important;mask-image:var(--dhv,linear-gradient(transparent,transparent)),linear-gradient(to bottom,transparent 0,#000 30px,#000 calc(100% - var(--dhf,0px) - 26px),transparent calc(100% - var(--dhf,0px)))!important;' +
    '-webkit-mask-size:var(--dhvs,0 0),100% 100%!important;mask-size:var(--dhvs,0 0),100% 100%!important;-webkit-mask-position:var(--dhvp,0 0),0 0!important;mask-position:var(--dhvp,0 0),0 0!important;' +
    '-webkit-mask-repeat:no-repeat!important;mask-repeat:no-repeat!important;-webkit-mask-composite:source-over!important;mask-composite:add!important}' +
    'html.dh.hb body .pg>.zw{margin-top:var(--dht,0px)!important;margin-bottom:var(--dhb,0px)!important}' +
    'html.dh .zst .zair{height:7%!important;min-height:54px!important}' +
    /* les bandeaux, posés sur le papier de la page */
    '.dht,.dhb,.dhm{position:fixed;z-index:950;box-sizing:border-box;opacity:0;transition:opacity .9s}.dht.pret,.dhb.pret,.dhm.pret{opacity:1}' +
    '.dht{left:0;right:0;top:0;padding:17px 56px 13px;display:grid;grid-template-columns:1fr auto 1fr;align-items:end;column-gap:30px}' +
    '.dhe{min-width:0;white-space:nowrap}' +
    '.dhe b{display:block;font:500 clamp(20px,1.95vw,31px)/1.1 ' + COR + ';letter-spacing:.2em;text-transform:uppercase;color:' + ENC + '}' +
    '.dhe small,.dhd small,.dhl small{display:block;margin-top:10px;font:500 clamp(10px,.8vw,12.5px)/1 ' + OUT + ';letter-spacing:.2em;text-transform:uppercase;color:rgba(42,36,30,.74)}' +
    '.dhe sup,.dhl sup,.dhm sup{font-size:.62em;line-height:0;position:relative;top:-.5em;vertical-align:baseline;text-transform:lowercase;letter-spacing:0;margin:0 .22em 0 .03em}' +
    '.dhc{text-align:center;min-width:0}' +
    '.dhT{margin:0;font:400 clamp(28px,2.75vw,44px)/1 ' + CAS + ';letter-spacing:.02em;text-transform:uppercase;white-space:nowrap;color:' + OR + '}' +
    '.dhp{display:flex;justify-content:center;margin-top:10px;min-height:26px}.dhp:empty{display:none}' +
    'html.dh .zpil{position:static!important;transform:none!important;top:auto!important;left:auto!important}' +
    '.dhd{min-width:0;text-align:right;white-space:nowrap}' +
    /* la date, écrite : l'année en chiffres alignés, « av. J.-C. » en petites capitales ; elle court pendant le voyage sans que rien ne roule */
    '.dhd b{display:block;font:500 clamp(23px,2.25vw,37px)/1.05 ' + COR + ';font-variant-numeric:lining-nums tabular-nums;letter-spacing:.03em;color:' + ENC + '}' +
    '.dhd b i{font:inherit;font-style:normal;font-size:.6em;letter-spacing:.14em;text-transform:uppercase;margin-left:.42em}' +
    '.dhb{left:0;right:0;bottom:0;padding:14px 64px 32px;display:flex;align-items:center;justify-content:center;gap:46px}' +
    /* le mot sous la plaque : l'invitation au départ, puis le nom de l'œuvre qu'on survole */
    '.dhn{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);margin:0;white-space:nowrap;pointer-events:none;font:italic 400 15.5px/1.15 ' + GAR + ';color:#5E5347;opacity:0;transition:opacity .45s}.dhn.on{opacity:1}' +
    '.dhn b{font:500 10.5px/1 ' + OUT + ';font-style:normal;letter-spacing:.16em;margin-right:11px;color:#5A4A38}' +
    /* la plaque de verre, d'un seul tenant : une seule forme, un seul contour. Posée sur le papier, elle se voit à sa lumière (le bord du haut qui accroche,
       le reflet en biais, l'épaisseur au bas) et à son ombre portée ; plus de face en retrait ni de chant autour, qui la doublaient */
    'html.dh .hbk{position:relative;left:auto;bottom:auto;transform:none;flex:1 1 auto;width:auto;min-width:0;max-width:1240px;height:114px;border-radius:30px;' +
    'background:linear-gradient(106deg,rgba(255,255,255,.62) 0,rgba(255,255,255,.1) 17%,rgba(255,255,255,0) 30%,rgba(255,255,255,0) 72%,rgba(255,255,255,.14) 88%,rgba(255,255,255,.4) 100%),linear-gradient(180deg,rgba(255,255,255,.66) 0,rgba(255,255,255,.34) 34%,rgba(255,255,255,.24) 68%,rgba(255,255,255,.5) 100%);' +
    'box-shadow:inset 0 1.5px 0 rgba(255,255,255,1),inset 0 0 0 1px rgba(255,255,255,.7),inset 0 -16px 20px -16px rgba(122,94,52,.2),0 1px 1px rgba(92,68,34,.16),0 30px 44px -26px rgba(70,50,24,.5),0 10px 18px -12px rgba(70,50,24,.24)}' +
    'html.dh .hbk .hbv,html.dh .hbk .hbr{display:none}' +
    /* verre 2 : le paysage flou au travers, la face presque nue ; le bord du haut accroche la lumière, le bas garde son épaisseur */
    'html.dh.vr2 .hbk{-webkit-backdrop-filter:blur(11px) saturate(1.18) brightness(1.1);backdrop-filter:blur(11px) saturate(1.18) brightness(1.1);' +
    'background:linear-gradient(106deg,rgba(255,255,255,.46) 0,rgba(255,255,255,.07) 16%,rgba(255,255,255,0) 30%,rgba(255,255,255,0) 72%,rgba(255,255,255,.09) 88%,rgba(255,255,255,.3) 100%),linear-gradient(180deg,rgba(255,255,255,.5) 0,rgba(255,255,255,.2) 32%,rgba(255,255,255,.12) 66%,rgba(255,255,255,.34) 100%);' +
    'box-shadow:inset 0 1.5px 0 rgba(255,255,255,1),inset 0 0 0 1px rgba(255,255,255,.72),inset 0 -18px 22px -18px rgba(122,94,52,.26),inset 0 16px 20px -18px rgba(255,255,255,.75),0 1px 1px rgba(92,68,34,.18),0 30px 44px -26px rgba(70,50,24,.55),0 10px 18px -12px rgba(70,50,24,.26)}' +
    /* dedans, plus de pastilles blanches : l'époque traversée se lit à son encre, l'œuvre où l'on est à sa taille et à la lumière qui passe sous elle */
    'html.dh .hbk .hbe button{color:rgba(42,36,30,.56)}' +
    'html.dh .hbk .hbe button:hover,html.dh .hbk .hbe button.pv{color:' + ENC + ';background:none}' +
    'html.dh .hbk .hbe button.on{color:' + ENC + ';font-weight:600;background:none;box-shadow:none}' +
    'html.dh .hbk .hba{background:none;box-shadow:none;opacity:.62;transition:opacity .3s,transform .3s}html.dh .hbk .hba:hover{background:none;opacity:1;transform:scale(1.12)}' +
    'html.dh .hbk .hbi.cur::before{left:50%;right:auto;top:auto;bottom:6px;width:92px;height:92px;margin-left:-46px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.98) 0,rgba(255,255,255,.62) 46%,rgba(255,255,255,0) 100%);box-shadow:none}' +
    'html.dh .hbk .hbi.cur img{transform:translateX(-50%) scale(1.24)}html.dh .hbk .hbi.cur small{color:' + ORV + ';font-weight:600}' +
    'html.dh .hbk .hbw.lg .hbi.cur::before{left:0;right:0;top:0;bottom:0;width:auto;height:auto;margin:0;border-radius:18px;background:radial-gradient(closest-side,rgba(255,255,255,.9) 0,rgba(255,255,255,0) 100%)}html.dh .hbk .hbw.lg .hbi.cur img{transform:none}' +
    /* 5 : le cartel, à gauche de la plaque : le titre, puis l'époque et la date en une phrase */
    '.dhl{display:none;flex:0 0 clamp(290px,25vw,400px);min-width:0;white-space:nowrap}' +
    'html.dh[data-dh="5"] .dhl{display:block}html.dh[data-dh="5"] .dht{display:none}' +
    '.dhl .dhT{font-size:clamp(24px,2.3vw,38px);text-align:left}' +
    '.dhl .dhs{margin:11px 0 0;font:italic 400 clamp(17px,1.38vw,22.5px)/1.15 ' + GAR + ';color:' + ENC + '}.dhl .dhs b{font:inherit;font-variant-numeric:lining-nums tabular-nums}' +
    '.dhl small{margin-top:9px}.dhl .dhp{justify-content:flex-start;margin-top:12px}' +
    'html.dh[data-dh="5"] .dhb{padding:16px 56px 34px;justify-content:space-between}' +
    /* 6 : la marge, à gauche de la scène : le titre sur deux lignes, les dix époques en liste, l'année en grand */
    '.dhm{display:none;left:0;top:0;bottom:0;width:var(--dhl,280px);padding:clamp(18px,3.2vh,38px) 12px clamp(20px,3.4vh,40px) 56px;flex-direction:column;align-items:flex-start}' +
    'html.dh[data-dh="6"] .dhm{display:flex}html.dh[data-dh="6"] .dht{display:none}' +
    '.dhm .dhT{font-size:clamp(28px,2.55vw,41px);line-height:1.06;white-space:normal;text-align:left}' +
    '.dhm .hbe{display:flex;flex-direction:column;align-items:flex-start;margin-top:clamp(16px,4.2vh,50px)}' +
    '.dhm .hbe button{font:500 clamp(13px,1.02vw,16.5px)/1 ' + COR + ';letter-spacing:.2em;text-transform:uppercase;white-space:nowrap;text-align:left;border:0;background:none;margin:0;padding:clamp(5px,.95vh,10px) 0;cursor:pointer;color:rgba(42,36,30,.46);transition:color .35s,letter-spacing .35s}' +
    '.dhm .hbe button:hover{color:' + ENC + '}.dhm .hbe button.on{color:' + ENC + ';font-weight:600;letter-spacing:.24em}.dhm .hbe .hbq{display:none}' +
    '.dhm .dhd{margin-top:auto;text-align:left}' +
    '.dhm .dhd b{font-size:clamp(46px,4.5vw,74px);line-height:.95;letter-spacing:.01em;transition:opacity .28s}.dhm .dhd b.chg,.dhm .dhd em.chg{opacity:0}' +
    '.dhm .dhd em{display:block;margin-top:7px;font:italic 400 clamp(16px,1.25vw,20px)/1.1 ' + GAR + ';color:' + ENC + ';transition:opacity .28s}' +
    '.dhm .dhp{justify-content:flex-start;flex-wrap:wrap;gap:8px;margin-top:clamp(12px,2.2vh,22px)}.dhm .zpil{flex-wrap:wrap}' +
    'html.dh[data-dh="6"] .dhb{left:var(--dhl,280px);padding:12px 56px 32px 34px}html.dh[data-dh="6"] .hbk{max-width:none;height:96px}html.dh[data-dh="6"] .hbk .hbw{margin-top:0}' +
    /* entre la tablette et l'ordinateur : l'en-tête sur deux rangs, le titre au-dessus */
    '@media (max-width:1040px){.dht{grid-template-columns:1fr auto;grid-template-areas:"t t" "e d";row-gap:10px;padding:14px 40px 12px}.dhc{grid-area:t}.dhe{grid-area:e}.dhd{grid-area:d}.dhb{padding-left:36px;padding-right:36px}}' +
    /* au téléphone : le titre, l'époque et la date tiennent en deux lignes ; la plaque est basse, ses œuvres glissent en un seul rang */
    '@media (max-width:760px){' +
    '.dht{padding:10px 18px 7px;row-gap:8px;align-items:baseline}.dhT{font-size:19px;letter-spacing:.07em}.dhp{display:none}' +
    '.dhe b{font-size:15px;line-height:1;letter-spacing:.16em}.dhe small,.dhd small{display:none}.dhd b{font-size:17.5px;line-height:1}' +
    '.dhb{padding:6px 10px 12px}.dhn{display:none}' +
    'html.dh .hbk{width:100%;height:auto;min-height:0;border-radius:24px;padding:3px 0 7px}html.dh .hbk .hbm{padding:0}' +
    'html.dh .hbk .hbe{height:32px}' +
    'html.dh .hbk .hbw{flex-wrap:nowrap;justify-content:flex-start;align-items:center;gap:5px;height:54px;min-height:54px;margin-top:0;padding:0 14px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
    'html.dh .hbk .hbw::-webkit-scrollbar{display:none}html.dh .hbk .hbw.ctr{justify-content:center}' +
    'html.dh .hbk .hbi{flex:0 0 46px;width:46px;height:50px}html.dh .hbk .hbi.cur::before{width:60px;height:60px;margin-left:-30px;bottom:-5px;top:auto;left:50%;right:auto;border-radius:50%}html.dh .hbk .hbi.cur img{transform:translateX(-50%) scale(1.16)}' +
    'html.dh .hbk .hbw.lg{padding:0 10px;overflow:visible}html.dh .hbk .hbw.lg .hbi{flex:1 1 0;width:auto;height:auto;min-height:50px;padding:2px 4px}html.dh .hbk .hbw.lg .hbi img{height:28px;max-height:28px}html.dh .hbk .hbw.lg .hbi small{font-size:17px}html.dh .hbk .hbw.lg .hbi em{font-size:12px;margin-top:2px}' +
    '}' +
    /* le cartel de l'œuvre, dans la scène : son année et « il y a » se lisent déjà à l'extérieur */
    'html.dh:not(.cy) .zst .zca .zy,html.dh:not(.cy) .zst .zca .zag{display:none!important}' +
    /* dans la marge, l'époque traversée déplie sa période */
    '.hbk .hbe button small{display:none}' +
    '.dhm .hbe button small{display:block;max-height:0;opacity:0;overflow:hidden;text-align:left;white-space:normal;max-width:calc(var(--dhl,280px) - 76px);font:500 clamp(9px,.66vw,10px)/1.5 ' + OUT + ';letter-spacing:.17em;color:rgba(42,36,30,.74);transition:max-height .5s,opacity .5s,margin .5s}' +
    '.dhm .hbe button.on small{max-height:32px;opacity:1;margin-top:6px}';
  /* 7 à 9 : les bords nets. La scène s'arrête d'un trait, plus aucun fondu ; le papier de la page reprend aussitôt */
  if (NX) css.textContent +=
    'html.dh.nx .zst .zair{display:none!important}' +
    'html.dh.nx.vr1 .zst{-webkit-mask-image:none!important;mask-image:none!important}' +
    'html.dh.nx.vr2 .zst{-webkit-mask-image:var(--dhv,linear-gradient(transparent,transparent)),linear-gradient(to bottom,#000 0,#000 calc(100% - var(--dhf,0px)),transparent calc(100% - var(--dhf,0px)))!important;mask-image:var(--dhv,linear-gradient(transparent,transparent)),linear-gradient(to bottom,#000 0,#000 calc(100% - var(--dhf,0px)),transparent calc(100% - var(--dhf,0px)))!important}' +
    /* les deux boutons, aux deux bouts de la dernière ligne ; entre eux, l'invitation puis le nom de l'œuvre survolée */
    '.dhpb{position:absolute;left:56px;right:56px;bottom:11px;margin:0;display:block;min-height:0;pointer-events:none}' +
    'html.nx .dhpb .zpil{justify-content:space-between;width:100%}html.nx .dhpb .zpil>*{pointer-events:auto}' +
    /* quand il se rappelle au regard, le bouton du voyage garde son ombre dans le cadre, qui finit onze points sous lui */
    'html.nx .dhpb .zvyb.zap{transform:none;box-shadow:0 0 0 1px rgba(164,130,63,.9),0 2px 6px -2px rgba(60,48,36,.22)}' +
    'html.nx .dhn{bottom:12px;padding:4px 3px;overflow:hidden;text-overflow:ellipsis}' +
    'html.nx .dht{padding:19px 56px 17px;align-items:center}' +
    'html.nx .dhT{font-size:clamp(28px,3.05vw,50px);letter-spacing:.035em}' +
    /* la plaque : un verre clair et épais, aux angles à peine arrondis ; une seule arête de lumière en haut, son épaisseur au bas */
    'html.dh.nx .hbk{height:112px;max-width:1340px;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.5) 0,rgba(255,255,255,.16) 26%,rgba(255,255,255,.1) 72%,rgba(255,255,255,.26) 100%);' +
    'box-shadow:inset 0 1.5px 0 rgba(255,255,255,.98),inset 0 -3px 0 rgba(214,228,220,.5),inset 0 -22px 24px -22px rgba(122,94,52,.2),0 1px 0 rgba(96,72,38,.32),0 18px 30px -20px rgba(70,50,24,.55)}' +
    'html.dh.nx.vr2 .hbk{-webkit-backdrop-filter:blur(7px) saturate(1.14) brightness(1.07);backdrop-filter:blur(7px) saturate(1.14) brightness(1.07)}' +
    'html.dh.nx.vr1 .hbk{-webkit-backdrop-filter:blur(3.5px) brightness(1.04);backdrop-filter:blur(3.5px) brightness(1.03);background:linear-gradient(180deg,rgba(255,255,255,.3) 0,rgba(255,255,255,.12) 34%,rgba(255,255,255,.08) 100%)}' +
    'html.dh.nx[data-dh="7"] .dhb{padding:20px 64px 46px}' +
    /* 8, le socle : rien au-dessus ; sous le paysage, le titre en très grandes lettres, les pieds derrière la plaque ; la date au bout de la plaque */
    'html.nx[data-dh="8"] .dht{display:none}' +
    'html.nx[data-dh="8"] .dhb{display:block;padding:18px 56px 48px}' +
    '.dhG{display:none;margin:0;text-align:center;white-space:nowrap;font:400 100px/1 ' + CAS + ';letter-spacing:.018em;text-transform:uppercase;color:#BCA173;pointer-events:none;-webkit-user-select:none;user-select:none}' +
    'html.nx[data-dh="8"] .dhG{display:block}.dhG i{display:inline-block;width:0;height:0;vertical-align:baseline}' +
    '.dhG.cj{font-family:' + CJK + ';letter-spacing:.1em}' +
    'html.dh.nx[data-dh="8"] .hbk{max-width:none;width:100%}' +
    /* le verre du socle est peint, sans backdrop-filter : dans la une, le cadre est transparent et ce filtre laissait voir les lettres nettes sous leur flou.
       23 décembre, 13 h 47, Laura-Rachel : « juste légèrement plus visible, on doit sentir l'effet vitre ». De bas en haut : le verre et ses reflets ; les lettres vues
       au travers (.dhGv, copie du titre), adoucies et déviées, un peu plus denses qu'à l'air libre ; puis une lueur, l'arête et l'épaisseur du bord, au bas.
       Le titre net s'arrête au contour de la dalle (verre()), qui porte son ombre sur lui. Le même verre partout, quels que soient le navigateur et le papier dessous */
    'html.dh.nx.vr1[data-dh="8"] .hbk{isolation:isolate;-webkit-backdrop-filter:none;backdrop-filter:none;background:none;' +
    'box-shadow:0 -5px 10px -6px rgba(70,50,24,.42),0 1px 0 rgba(96,72,38,.32),0 18px 30px -20px rgba(70,50,24,.55),0 9px 16px -9px rgba(70,50,24,.4)}' +
    '.dhv{--rf:9px;display:none;position:absolute;inset:0;z-index:-1;overflow:hidden;border-radius:inherit;isolation:isolate;pointer-events:none;' +
    'background:linear-gradient(112deg,rgba(255,255,255,0) calc(var(--rf)*13),rgba(255,255,255,.3) calc(var(--rf)*15),rgba(255,255,255,.1) calc(var(--rf)*28),rgba(255,255,255,0) calc(var(--rf)*29.5),rgba(255,255,255,0) calc(var(--rf)*31),rgba(255,255,255,.18) calc(var(--rf)*32.5),rgba(255,255,255,.06) calc(var(--rf)*36),rgba(255,255,255,0) calc(var(--rf)*37.5)),' +
    'linear-gradient(180deg,rgba(255,255,255,.62) 0,rgba(255,252,246,.36) 14px,rgba(252,250,242,.3) 62%,rgba(255,255,255,.5) 100%)}html.nx[data-dh="8"] .dhv{display:block}' +
    '.dhv::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(112deg,rgba(255,255,255,0) calc(var(--rf)*13),rgba(255,255,255,.2) calc(var(--rf)*15),rgba(255,255,255,.06) calc(var(--rf)*28),rgba(255,255,255,0) calc(var(--rf)*29.5)),linear-gradient(180deg,rgba(255,255,255,.42) 0,rgba(255,255,255,0) 8px);' +
    'box-shadow:inset 0 1.5px 0 #fff,inset 1px 0 0 rgba(255,255,255,.65),inset -1px 0 0 rgba(255,255,255,.5),inset 0 -3px 0 rgba(192,212,200,.72),inset 0 -4.5px 0 rgba(255,255,255,.55),inset 0 -20px 22px -20px rgba(122,94,52,.26)}' +
    'html.nx[data-dh="8"] .dhG.dhGv{position:absolute;margin:0;color:rgba(150,118,66,.4);text-shadow:0 0 var(--fl,1.5px) rgba(150,118,66,.85),0 1px 4px rgba(120,90,44,.3);transform:scale(1.006,1.035);transform-origin:50% 72%}' +
    '.dhy{display:none;position:relative;z-index:1;flex:0 0 auto;align-self:center;min-width:138px;padding:0 34px 0 4px;text-align:right;white-space:nowrap}' +
    'html.nx[data-dh="8"] .dhy{display:block}' +
    /* une époque à une seule œuvre : son année est déjà au bout de la plaque, il reste son nom */
    'html.nx[data-dh="8"] .hbk .hbw.lg .hbi small{display:none}html.nx[data-dh="8"] .hbk .hbw.lg .hbi em{margin-top:0;font-size:19px}' +
    'html.nx .hbk .hbw.lg .hbi em.inv{font-size:15px;color:#5E5347}' +
    '.dhy b{display:block;font:400 clamp(30px,2.85vw,46px)/1 ' + CAS + ';font-variant-numeric:lining-nums;color:' + ENC + '}' +
    '.dhy small{display:block;margin-top:8px;font:500 clamp(9px,.66vw,10.5px)/1 ' + OUT + ';letter-spacing:.2em;text-transform:uppercase;color:rgba(42,36,30,.72)}' +
    /* 9, le fil : le titre et les dix époques au-dessus ; dessous, toutes les œuvres enfilées sur un fil d'or, qui glisse sous une loupe de verre */
    'html.nx[data-dh="9"] .dhe,html.nx[data-dh="9"] .dhd,html.nx[data-dh="9"] .hbk{display:none}' +
    'html.nx[data-dh="9"] .dht{display:block;text-align:center;padding:17px 40px 16px}' +
    '.dht .hbe{display:flex;justify-content:center;align-items:baseline;gap:clamp(12px,2.25vw,40px);margin-top:15px}' +
    '.dht .hbe button{font:500 clamp(11px,.98vw,15.5px)/1 ' + COR + ';letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;border:0;background:none;margin:0;padding:4px 0;cursor:pointer;color:rgba(42,36,30,.48);transition:color .35s}' +
    '.dht .hbe button:hover{color:' + ENC + '}.dht .hbe button.on{color:' + ENC + ';font-weight:600}.dht .hbe .hbq,.dht .hbe button small{display:none}' +
    'html.nx[data-dh="9"] .dhb{display:block;padding:0 0 46px}' +
    '.dhf{--ty:80px;--lz:156px;--fx:64px;display:none;position:relative;height:calc(var(--ty) + var(--lz)/2 + 38px);margin-top:8px}html.nx[data-dh="9"] .dhf{display:block}' +
    '.dhfc{position:absolute;left:var(--fx);right:var(--fx);top:0;bottom:0;overflow:hidden}' +
    '.dhft{position:absolute;left:0;top:var(--ty);height:1px;background:rgba(150,118,62,.7);pointer-events:none}' +
    '.dhfs{position:absolute;left:0;top:0;height:100%;will-change:transform}.dhf.va .dhfs{transition:transform .8s cubic-bezier(.3,.7,.2,1)}' +
    '.dhfi{position:absolute;top:0;height:100%;width:var(--fp,132px);margin:0 0 0 calc(var(--fp,132px)/-2);border:0;background:none;padding:0;cursor:pointer;color:inherit;-webkit-tap-highlight-color:transparent}' +
    '.dhfi img{position:absolute;left:50%;top:var(--ty);width:auto;height:auto;max-width:var(--fi,60px);max-height:calc(var(--fi,60px)*.9);transform:translate(-50%,-50%);transition:transform .35s cubic-bezier(.2,.7,.2,1);filter:drop-shadow(0 3px 3px rgba(58,42,20,.22))}' +
    '.dhfi:hover img{transform:translate(-50%,-50%) scale(1.14)}' +
    '.dhfi .dhfb{position:absolute;left:50%;top:var(--ty);width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:' + OR + '}' +
    '.dhfi small{position:absolute;left:0;right:0;top:calc(var(--ty) + var(--fi,60px)*.45 + 10px);text-align:center;white-space:nowrap;font:400 14px/1 ' + GAR + ';font-variant-numeric:lining-nums;color:rgba(42,36,30,.8)}' +
    '.dhfz{position:absolute;left:50%;top:calc(var(--ty) - var(--lz)/2);width:var(--lz);height:var(--lz);margin-left:calc(var(--lz)/-2);border-radius:50%;overflow:hidden;pointer-events:none;background:radial-gradient(circle at 50% 44%,#F2EADA 0,#EFE6D3 60%,#E8DCC5 100%);' +
    'box-shadow:0 0 0 1px rgba(124,94,44,.2),0 1px 2px rgba(92,68,34,.24),0 20px 26px -14px rgba(70,50,24,.55),0 8px 12px -8px rgba(70,50,24,.22)}' +
    '.dhfz::after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(60% 40% at 31% 13%,rgba(255,255,255,.8) 0,rgba(255,255,255,0) 100%),radial-gradient(48% 30% at 70% 94%,rgba(255,255,255,.42) 0,rgba(255,255,255,0) 100%);' +
    'box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.95),inset 0 0 16px rgba(122,94,52,.2),inset 0 -5px 8px -4px rgba(190,208,198,.6)}' +
    '.dhfz .dhfs{transform-origin:0 0}.dhfz .dhfi small{display:none}' +
    '.dhfy{position:absolute;left:50%;top:calc(var(--ty) + var(--lz)/2 + 9px);transform:translateX(-50%);white-space:nowrap;font:400 26px/1 ' + CAS + ';font-variant-numeric:lining-nums;color:' + ENC + '}' +
    '.dhfa{position:absolute;top:calc(var(--ty) - 17px);width:34px;height:34px;border:0;background:none;padding:0;cursor:pointer;font:300 30px/30px ' + COR + ';color:rgba(42,36,30,.62);transition:color .3s,transform .3s}.dhfa:hover{color:' + ENC + ';transform:scale(1.16)}' +
    '.dhfa.p{left:12px}.dhfa.n{right:12px}' +
    /* un écran bas (portable) : les bandeaux se serrent, la scène garde la place */
    '@media (max-height:800px) and (min-width:761px){' +
    'html.nx .dht{padding:13px 44px 11px}html.nx .dhT{font-size:clamp(26px,2.7vw,36px)}' +
    '.dhpb{bottom:7px}html.nx .dhn{bottom:7px}' +
    'html.dh.nx[data-dh="7"] .dhb{padding:14px 44px 38px}html.dh.nx .hbk{height:104px}' +
    'html.nx[data-dh="8"] .dhb{padding:12px 44px 38px}' +
    '.dhf{--ty:62px;--lz:118px;margin-top:5px}.dhfy{font-size:21px}html.nx[data-dh="9"] .dhb{padding:0 0 38px}' +
    'html.nx[data-dh="9"] .dht{padding:11px 30px 9px}.dht .hbe{margin-top:9px;gap:clamp(10px,1.9vw,30px)}.dht .hbe button{font-size:clamp(10.5px,.95vw,13px);letter-spacing:.2em}' +
    '}' +
    /* au téléphone */
    '@media (max-width:760px){' +
    'html.nx .dht{padding:10px 18px 8px}html.nx .dhT{font-size:19px;letter-spacing:.07em}' +
    '.dhpb{display:none}' +
    'html.dh.nx .hbk{height:auto;border-radius:16px}html.dh.nx[data-dh="7"] .dhb{padding:8px 10px 12px}' +
    /* la rangée glisse sous le doigt et se coupe à sa propre boîte : douze points de plus en bas, repris par la marge, pour que l'ombre des œuvres y tienne entière */
    'html.dh.nx .hbk .hbw:not(.lg){box-sizing:border-box;height:66px;min-height:66px;padding-bottom:12px;margin-bottom:-12px}' +
    /* le cadre finit douze points sous la dalle : une ombre plus courte, qui s'éteint avant ce bord au lieu d'y être coupée */
    'html.dh.nx.vr1[data-dh="8"] .hbk{box-shadow:0 -5px 10px -6px rgba(70,50,24,.42),0 1px 0 rgba(96,72,38,.32),0 7px 10px -7px rgba(70,50,24,.55)}.dhv{--rf:4.2px}' +
    'html.nx[data-dh="8"] .dhb{padding:10px 12px 12px}' +
    'html.nx[data-dh="8"] .dhy{display:none}' +
    'html.nx[data-dh="9"] .dht{padding:10px 14px 7px}' +
    '.dht .hbe{margin-top:8px;gap:6px;align-items:center}.dht .hbe button{display:none;font-size:14px;letter-spacing:.18em;padding:3px 10px}.dht .hbe button.on{display:block}' +
    '.dht .hbe .hbq{display:block;font:300 26px/22px ' + COR + ';color:rgba(42,36,30,.6);padding:0 8px}' +
    '.dhf{--ty:56px;--lz:104px;--fx:34px;--fi:46px;margin-top:4px}.dhfi small{font-size:12.5px}.dhfy{font-size:20px}.dhfa{font-size:26px}.dhfa.p{left:0}.dhfa.n{right:0}' +
    'html.nx[data-dh="9"] .dhb{padding:0 0 10px}' +
    '}';

  /* 24 décembre, Laura-Rachel : « il faut que la partie en verre soit moins grosse, qu'elle prenne moins de place en hauteur, pour que le reste soit plus immersif et
     prenne plus de place », puis « la glace du bas et le fil des âges prennent trop de place ». LE PETIT SOCLE : le même titre au même verre, moitié moins hauts, et rien
     dessous. Au-dessus de la dalle, au bout de la ligne du titre, le bouton de la vue immersive ; à l'autre bout, l'invitation puis le nom de l'œuvre survolée.
     --hk : la hauteur de la dalle, --tw : la place du titre entre les deux groupes d'époques (geant()) */
  if (HB === '8') css.textContent +=
    'html.nx[data-dh="8"] .hbe .hbg{display:contents}.hbinv{display:none}' +
    '@media (min-width:761px){' +
    'html.nx[data-dh="8"] .dhb{padding:9px 56px 16px}' +
    'html.nx[data-dh="8"] .dhpb{bottom:calc(16px + var(--hk,76px) + 10px)}html.nx[data-dh="8"] .dhpb .zpil{justify-content:flex-end}' +
    'html.nx[data-dh="8"] .dhn{left:58px;bottom:calc(16px + var(--hk,76px) + 9px);transform:none;max-width:calc(50% - var(--tl,290px) - 82px);white-space:normal;overflow:visible;font-size:14px;line-height:1.18;text-align:left}' +
    'html.dh.nx[data-dh="8"] .hbk .hbm{position:static;justify-content:flex-start;padding:0}' +
    'html.dh.nx[data-dh="8"] .hbk .hbe:not(.pas){position:absolute;z-index:1;left:18px;right:18px;top:4px;height:23px;display:grid;grid-template-columns:minmax(0,1fr) var(--tw,500px) minmax(0,1fr)}' +
    'html.dh.nx[data-dh="8"] .hbk .hbe:not(.pas) .hbg{display:flex;justify-content:space-between;align-items:center;min-width:0;grid-column:1}html.dh.nx[data-dh="8"] .hbk .hbe:not(.pas) .hbg1{grid-column:3}' +
    'html.dh.nx[data-dh="8"] .hbk .hbe button{padding:5px 9px 5px;letter-spacing:.14em}html.dh.nx[data-dh="8"] .hbk .hbe.sr button{padding:5px 6px;letter-spacing:.1em}html.dh.nx[data-dh="8"] .hbk .hbe.sr2 button{padding:5px 3px;letter-spacing:.07em}' +
    'html.dh.nx[data-dh="8"] .hbk .hbe.pas{height:24px;margin-top:-25px}html.dh.nx[data-dh="8"] .hbk .hbe.pas .hbq{height:24px;line-height:18px;padding-bottom:5px}' +
    'html.dh.nx[data-dh="8"] .hbk .hbw{height:42px;margin-top:0}html.dh.nx[data-dh="8"] .hbk .hbi{height:42px}' +
    'html.dh.nx[data-dh="8"] .hbk .hbi img{height:25px;max-height:25px;bottom:15px;filter:drop-shadow(0 2px 2px rgba(58,42,20,.24))}' +
    'html.dh.nx[data-dh="8"] .hbk .hbi .hbx{bottom:-2px}html.dh.nx[data-dh="8"] .hbk .hbi small{font-size:min(var(--hbl,11.5px),11.5px)}' +
    'html.dh.nx[data-dh="8"] .hbk .hbi .hby{bottom:12px;font-size:18px}' +
    'html.dh.nx[data-dh="8"] .hbk .hbi.cur::before{left:50%;right:auto;top:auto;width:54px;height:48px;margin-left:-27px;bottom:-4px;border-radius:12px}html.dh.nx[data-dh="8"] .hbk .hbi.cur img{transform:translateX(-50%) scale(1.1)}' +
    'html.dh.nx[data-dh="8"] .hbk .hbw.lg .hbi{height:42px;gap:14px}html.dh.nx[data-dh="8"] .hbk .hbw.lg .hbi img{height:34px;max-height:34px;bottom:auto;filter:drop-shadow(0 3px 3px rgba(58,42,20,.24))}html.dh.nx[data-dh="8"] .hbk .hbw.lg .hbi.cur img{transform:none}' +
    'html.dh.nx[data-dh="8"] .hbk .hbw.lg .hbi.cur::before{left:0;right:0;top:0;bottom:0;width:auto;height:auto;margin:0;border-radius:14px}' +
    'html.dh.nx[data-dh="8"] .hbk .hba{height:36px;line-height:30px}' +
    'html.dh.nx[data-dh="8"] .hbk{padding-left:clamp(120px,11.4vw,186px);padding-right:clamp(120px,11.4vw,186px)}html.nx[data-dh="8"] .dhy{position:absolute;right:28px;bottom:7px;min-width:0;padding:0}html.nx[data-dh="8"] .dhy b{font-size:clamp(23px,1.75vw,29px)}html.nx[data-dh="8"] .dhy small{margin-top:3px;font-size:8.5px;letter-spacing:.17em}' +
    '}' +
    '@media (max-height:800px) and (min-width:761px){html.nx[data-dh="8"] .dhb{padding:7px 44px 13px}html.nx[data-dh="8"] .dhpb{left:44px;right:44px;bottom:calc(13px + var(--hk,72px) + 7px)}html.nx[data-dh="8"] .dhn{left:46px;bottom:calc(13px + var(--hk,72px) + 6px)}html.dh.nx[data-dh="8"] .hbk .hbw,html.dh.nx[data-dh="8"] .hbk .hbi,html.dh.nx[data-dh="8"] .hbk .hbw.lg .hbi{height:38px}html.dh.nx[data-dh="8"] .hbk .hbw.lg .hbi img{height:31px;max-height:31px;bottom:auto}html.dh.nx[data-dh="8"] .hbk .hbw:not(.lg) .hbi img{height:23px;max-height:23px;bottom:14px}}' +
    '@media (max-width:760px){' +
    'html.nx[data-dh="8"] .dhb{padding:7px 12px 12px}html.dh.nx[data-dh="8"] .hbk{padding-bottom:0}' +
    'html.dh.nx[data-dh="8"] .hbk .hbe{height:27px}html.dh.nx[data-dh="8"] .hbk .hbe.pas{align-self:flex-start;margin-left:3px;width:calc(var(--hbn,150px) + 60px)}' +
    'html.dh.nx[data-dh="8"] .hbk .hbe.pas button{font-size:var(--hbf,10.5px);padding:6px 0 7px;letter-spacing:.14em}' +
    'html.dh.nx[data-dh="8"] .hbk .hbe.pas .hbq{width:30px;height:27px;font-size:25px;line-height:19px;padding:0 0 8px}' +
    'html.dh.nx[data-dh="8"] .hbk .hbw,html.dh.nx[data-dh="8"] .hbk .hbw.lg{display:none}' +
    /* jusqu'au premier geste, l'invitation tient la place de l'époque */
    'html.nx[data-dh="8"] .hbinv{position:absolute;left:14px;right:14px;bottom:0;height:29px;margin:0;display:none;align-items:center;justify-content:center;font:italic 400 15px/1 ' + GAR + ';color:#5E5347;white-space:nowrap;pointer-events:none}html.nx[data-dh="8"] .hbk.inv .hbinv{display:flex}html.nx[data-dh="8"] .hbk.inv .hbm{visibility:hidden}' +
    '}';

  document.head.appendChild(css);

  var S = null, K = null, EB = [], IB = [], TIP = null, W3 = null, T1 = null, ek = -1, pk = -1, cur = -2, lastW = 0, lastH = 0, sh = -1, tq = 0, ti = 0;
  var SOC = null, BG = null, GV = null, PB = null, DY = null, FY = null, fq = -1, FL = null, FS = null, FZ = null, FC = null, FI = [], FP = 118, FW = 0, gk = '';
  var BT = null, BB = null, BM = null, BL = null, NB = null, TT = [], PP = [], DHM = '', dk = '', yk = '', enr = 0, tdc = 0, ME = null, NOW = new Date().getFullYear();
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* les siècles en chiffres romains gardent leur « e » en exposant, même en capitales */
  function ord(t) { return esc(t).replace(/(^|[^A-Za-zÀ-ÿ])([IVX]{2,}|[VX])e(?![A-Za-zÀ-ÿ])/g, '$1$2<sup>e</sup>').replace(/(^|[^A-Za-zÀ-ÿ])Ier(?![A-Za-zÀ-ÿ])/g, '$1I<sup>er</sup>'); }
  function nom(k) { var b = window.__zst().k[k].n.querySelector('b'); return (b ? b.textContent : '').replace(/^(la |le |les |l[’'])\s*/i, ''); }
  function titre() { var t = TIT[LG]; if (T1) T1.textContent = t; if (W3) W3.textContent = t; TT.forEach(function (e) { e.textContent = t; }); if (SOC) SOC.titre(); if (HB === '2') grave(t); }
  /* ——— les essais à l'extérieur (4, 5, 6) ——— */
  function mil(n) { n = String(n); return n.length > 4 ? n.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') : n; }     // une année de quatre chiffres s'écrit d'un trait
  function ilya(v) { var n = NOW - v; if (n > 20000) n = Math.round(n / 1000) * 1000; return 'il y a ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (n > 1 ? ' ans' : ' an'); }   // au-delà de vingt mille ans, à mille ans près
  function an(it) { var d = (window.__D || [])[it.i] || {}; return parseInt(String(d.y || '').replace(/[\u2212\u2013-]/, '-').replace(/[^\d-]/g, ''), 10) || 0; }
  function dehorsBuild() {
    var st = window.__zst(), d = document;
    BT = el('div', 'dht', '<div class="dhe"><b></b><small></small></div><div class="dhc"><p class="dhT"></p><div class="dhp"></div></div><div class="dhd"><b></b><small></small></div>');
    BB = el('div', 'dhb'); BL = el('div', 'dhl', '<p class="dhT"></p><p class="dhs"></p><small></small><div class="dhp"></div>'); NB = el('p', 'dhn');
    BM = el('div', 'dhm', '<p class="dhT"></p><div class="dhd"><b></b><em></em><small></small></div><div class="dhp"></div>');
    BB.appendChild(BL); BB.appendChild(K); BB.appendChild(NB);
    d.body.appendChild(BT); d.body.appendChild(BB); d.body.appendChild(BM);
    TT = [].slice.call(d.querySelectorAll('.dhT')); PP = { 4: BT.querySelector('.dhp'), 5: BL.querySelector('.dhp'), 6: BM.querySelector('.dhp') };
    ME = BM.querySelector('.dhd');
    if (NX) nxBuild();
    /* 25 décembre : le bandeau redessiné (bandeau.js, ?so=1 à 3) ; il prend la place du titre, de la plaque et de la ligne du dessous.
       27 décembre : la même vitre, mise au net (vitre.js, ?vt=1 ou 2) : le titre et le verre restent, ce qui est écrit dessus change */
    if (HB === '8' && window.__socle) SOC = window.__socle({ bb: BB, K: K, titreBoite: function () { return BG.firstChild.getBoundingClientRect(); }, nom: nom, ord: ord, mil: mil, ilya: function (v) { var s = ilya(v), n = s.replace(/[^\d\u202f]/g, ''), u = n === '1'; return LG === 'en' ? n + (u ? ' year ago' : ' years ago') : LG === 'it' ? n + (u ? ' anno fa' : ' anni fa') : LG === 'zh' ? n + ' 年前' : s; }, titre: function () { return TIT[LG]; }, va: function (z) { var t = window.__zst(); if (t.go) t.go(z); }, pp: function (e) { PP[8] = e; },
      per: function (k) { var s = window.__zst().k[k].n.querySelector('small'); return s ? s.textContent : ''; }, mots: function () { return SOM[LG] || SOM.fr; } });
    /* l'invitation de départ, hors de la scène : sous la plaque, jusqu'au premier geste */
    var hi = S.querySelector('.zhi'); NB._h = (hi ? hi.textContent : '').replace(/Un clic sur la frise, et/, 'Un clic sur le paysage, et'); NB.textContent = NB._h; NB._i = hi;
    if (NB._h && !(hi && hi.classList.contains('off'))) NB.classList.add('on');
    /* un clic sur un bandeau n'ouvre ni ne ferme le voyage */
    [BT, BB, BM].forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); }); });
    requestAnimationFrame(function () { [BT, BB, BM].forEach(function (b) { b.classList.add('pret'); }); });
  }
  var SOM = {
    fr: { av: 'avant notre ère', ap: 'de notre ère', fri: 'Glissez sur le verre pour voyager', avt: 'avant #', dep: 'depuis #', tel: 'Glissez de côté pour voyager' },
    en: { av: 'BCE', ap: 'CE', fri: 'Slide along the glass to travel', avt: 'before #', dep: 'since #', tel: 'Swipe sideways to travel' },
    it: { av: 'avanti Cristo', ap: 'dopo Cristo', fri: 'Scorrete sul vetro per viaggiare', avt: 'prima del #', dep: 'dal #', tel: 'Scorrete di lato per viaggiare' },
    zh: { av: '公元前', ap: '公元', fri: '在玻璃上滑动，穿越时间', avt: '# 以前', dep: '# 至今', tel: '左右滑动，穿越时间' }
  };
  /* la mise en place : 4 au téléphone et sur une fenêtre étroite, quel que soit l'essai ; les bandeaux mesurés, la scène prend le reste */
  /* au téléphone, il n'y a pas de ligne sous la plaque : jusqu'au premier geste, l'invitation prend dans le verre la place du nom de la première œuvre
     (les coquillages de Bizmoune, que le texte d'ouverture nomme déjà dans le paysage) */
  var TOU = !!(window.matchMedia && matchMedia('(hover:none)').matches);
  function invTel() {
    var em = IB[0] && IB[0].querySelector('em'); if (!em) return; if (em._t == null) em._t = em.textContent;
    var on = TOU && innerWidth <= 760 && !!NB._h && NB.classList.contains('on'), t = on ? 'Glissez de côté pour voyager dans le temps' : em._t;
    if (HB === '8') {                                      // le petit socle n'a qu'un rang au téléphone : l'invitation y prend un instant la place de l'époque
      if (on !== !!K._inv) { K._inv = on; if (!K._i2) { K._i2 = el('p', 'hbinv'); K.appendChild(K._i2); } K._i2.textContent = 'Glissez de côté pour voyager dans le temps'; K.classList.toggle('inv', on); }
      return;
    }
    if (em.textContent !== t) { em.textContent = t; em.classList.toggle('inv', on); }
  }
  /* au téléphone : la hauteur du plus haut cartel, prise une fois par largeur sur une copie cachée où passent tous les textes */
  var CMk = '', CMv = 152;
  function carteMax() {
    var ca = S.querySelector('.zca'), fo = document.fonts, k = innerWidth + '|' + de.classList.contains('cy') + '|' + (fo ? fo.status : ''); if (!ca) return 152; if (k === CMk) return CMv;
    var st = window.__zst(), D = window.__D || [], c = ca.cloneNode(true), m = 0, nb = function (t) { return String(t || '').replace(/ ([:;!?»])/g, '\u202f$1').replace(/« /g, '«\u202f').replace(/(\d) (\d)/g, '$1\u202f$2'); };
    c.className = 'zca on'; c.setAttribute('aria-hidden', 'true'); c.style.cssText = 'visibility:hidden!important;transform:none!important;transition:none!important;pointer-events:none';
    S.appendChild(c);
    var y = c.querySelector('.zy'), g = c.querySelector('.zag'), p = c.querySelector('.zp'), c2 = c.querySelector('.zc2'), r = c.querySelector('.zr');
    st.it.forEach(function (o) {
      var d = D[o.i] || {}, cp = (st.cap && st.cap[o.i]) || ['', '', ''];
      if (y) y.textContent = d.y || ''; if (g) g.textContent = 'il y a\u00a0142\u202f000\u00a0ans'; if (p) p.textContent = nb(d.f);
      if (c2) c2.textContent = nb((cp[0] ? cp[0] + ', ' : '') + (cp[1] || '') + (cp[2] ? ' · ' + cp[2] : '')); if (r) r.textContent = d.r || '';
      m = Math.max(m, c.offsetHeight);
    });
    S.removeChild(c); CMk = k; CMv = m || 152;
    /* les polices du cartel arrivent parfois après : la mesure est reprise quand elles sont là */
    if (fo && fo.status === 'loading' && fo.ready) fo.ready.then(function () { dk = ''; lastW = 0; });
    return CMv;
  }
  function dehors() {
    var tel = innerWidth <= 760, m = NX ? HB : tel || (HB === '6' && innerWidth < 1040) || (HB === '5' && innerWidth < 980) ? '4' : HB, E = K._e, M = K.querySelector('.hbm'), pz = window.__zpil || document.querySelector('.zpil');
    /* 30 décembre : sur un réseau lent, la présentation peut être montée avant que la ligne des boutons n'existe : elle y prend sa place dès qu'elle est là */
    if (pz && PP[m] && pz.parentNode !== PP[m]) PP[m].appendChild(pz);
    if (m !== DHM) {
      DHM = m; de.setAttribute('data-dh', m);
      if (m === '6') BM.insertBefore(E, ME); else if (m === '9') BT.appendChild(E); else if (E.parentNode !== M) M.insertBefore(E, M.firstChild);
    }
    de.classList.toggle('cy', m === '8' && tel);
    var L = m === '6' ? Math.round(Math.max(236, Math.min(304, innerWidth * .18))) : 0; de.style.setProperty('--dhl', L + 'px');
    if (m === '8') { if (!SOC || SOC.plaque) geant(); if (SOC) SOC.pose(); } if (m === '9') filPose();
    var T = m === '4' || m === '7' || m === '9' ? BT.offsetHeight : m === '6' ? 12 : 0, B = BB.offsetHeight, r = K.getBoundingClientRect(), V2 = VR === '2', FO = m === '8' && !!(SOC && SOC.fond),      // FO : la frise est sur une vitre posée au pied du paysage, qui se prolonge derrière elle (bandeau.js)
      k = m + '|' + T + '|' + B + '|' + L + '|' + innerWidth + '|' + innerHeight + '|' + Math.round(r.left) + '|' + Math.round(r.top) + '|' + Math.round(r.width) + '|' + Math.round(r.height);
    if (k === dk) return; dk = k;
    de.style.setProperty('--dht', T + 'px'); de.style.setProperty('--dhb', (V2 || FO ? 0 : B) + 'px'); S.style.setProperty('--hbb', '0px');
    /* verre 2 : la scène descend jusqu'au bas du cadre ; hors de la plaque, le papier la masque. Ses œuvres s'arrêtent au-dessus du bandeau (ZBAS) */
    if (V2) {
      var w = Math.round(r.width), h = Math.round(r.height), rx = parseFloat(getComputedStyle(K).borderTopLeftRadius) || 30;
      S.style.setProperty('--dhf', B + 'px'); S.style.setProperty('--dhvs', w + 'px ' + h + 'px'); S.style.setProperty('--dhvp', Math.round(r.left - L) + 'px ' + Math.round(r.top - T) + 'px');
      S.style.setProperty('--dhv', 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><rect width="' + w + '" height="' + h + '" rx="' + rx + '"/></svg>') + '")');
    }
    window.ZDEH = [T, V2 || FO ? 0 : B]; window.ZBAS = V2 ? B + (tel ? 12 : 44) : (tel ? 12 : 18) + (SOC && SOC.monte ? SOC.monte() : 0);      // la barre et le nom de l'époque mordent sur le bas du paysage (vitre.js)
    window.ZHAUT = 12;
    /* au téléphone, l'œuvre s'arrête assez haut pour que son cartel tienne sous elle */
    var H = Math.max(220, innerHeight - T - B), e = V2 ? H / (H + B) : 1, pc = (window.ZPAY && window.ZPAY.cam) || [.5, .37];
    window.ZCAMT = tel ? [.3 * e, Math.max(.17, Math.min(.33, (H - 152) / H - .3)) * e] : null;
    /* 7 à 9 : la place gardée sous l'œuvre est celle du plus haut des cartels, mesurée ; sur un écran très bas (petit téléphone), l'horizon remonte avec la ligne d'arrêt */
    if (tel && NX) { var sl = Math.max(.36, (H - carteMax() - window.ZBAS - 8) / H), hz = Math.min(.3, sl - .17); window.ZCAMT = [hz, Math.min(.33, sl - hz)]; }
    /* verre 2, sur ordinateur : l'horizon et la ligne d'arrêt gardent leur place dans la partie visible de la scène */
    /* 8 et 9 : la scène s'arrête au bandeau ; l'horizon et la ligne d'arrêt remontent un peu, pour que le nom et la date gravés dans le sol tiennent sous l'œuvre */
    /* sur un écran bas (ordinateur portable), ils remontent d'autant qu'il faut pour garder sous la ligne d'arrêt la hauteur G de ce texte gravé */
    var rr = +((location.search.match(/[?&]rr=(\d+)/) || [])[1] || 0), G = 128, R = NX && !V2 && !tel ? (rr || Math.round(Math.max(Math.min(120, innerWidth * .066), Math.min(H * .34, (pc[0] + pc[1]) * H * H / Math.max(1, H - G) - H)))) : 0, e2 = H / (H + R);
    window.ZCAMD = V2 && !tel ? [pc[0] * e, pc[1] * e] : R ? [pc[0] * e2, pc[1] * e2] : null;
    enr = 1; dispatchEvent(new Event('resize')); enr = 0;
  }
  /* l'époque et la date, écrites dans les bandeaux */
  function dehorsEp() {
    var st = window.__zst(), o = st.k[ek]; if (!o) return; var b = o.n.querySelector('b'), p = o.n.querySelector('small'), n = b ? b.textContent : '', pe = p ? p.textContent : '';
    BT.querySelector('.dhe b').innerHTML = ord(n); BT.querySelector('.dhe small').innerHTML = ord(pe); BL._n = n; yk = '';
  }
  function dehorsDate() {
    var st = window.__zst(), v = st.yr; if (v == null) return;
    /* 6 : l'année de l'œuvre où l'on est (elle ne change qu'en arrivant à la suivante) ; 4 et 5 : l'année qui court */
    var vh = v; if (cur >= 0 && st.it[cur]) vh = an(st.it[cur]); else if (st.it[0]) vh = an(st.it[0]);
    var k = v + '|' + vh + '|' + ek + '|' + DHM; if (k === yk) return; yk = k;
    var a = Math.abs(v), anc = v < -20000;
    if (DHM === '9') return;
    if (DHM === '8') { DY.firstChild.textContent = mil(a); DY.lastChild.textContent = v < 0 ? 'avant notre ère' : ilya(v); return; }
    if (DHM === '4' || DHM === '7') {
      BT.querySelector('.dhd b').innerHTML = mil(a) + (v < 0 ? '<i>av. J.-C.</i>' : v < 1000 ? '<i>apr. J.-C.</i>' : '');
      BT.querySelector('.dhd small').textContent = ilya(v);
    } else if (DHM === '5') {
      BL.querySelector('.dhs').innerHTML = esc(BL._n || '') + ', ' + (anc ? '<b>' + mil(a) + '</b> ans avant notre ère' : v < 0 ? 'en <b>' + mil(a) + '</b> avant notre ère' : v < 1000 ? 'en l’an <b>' + a + '</b>' : 'en <b>' + a + '</b>');
      BL.querySelector('small').textContent = ilya(v);
    } else {
      var h = Math.abs(vh), tb = mil(h), te = vh < 0 ? 'avant notre ère' : vh < 1000 ? 'de notre ère' : '', B1 = ME.querySelector('b'), E1 = ME.querySelector('em'), S1 = ME.querySelector('small');
      if (B1._t !== tb + te) {
        B1._t = tb + te; clearTimeout(tdc);
        if (!B1.textContent) { B1.textContent = tb; E1.textContent = te; S1.textContent = ilya(vh); }
        else { B1.classList.add('chg'); E1.classList.add('chg'); tdc = setTimeout(function () { B1.textContent = tb; E1.textContent = te; S1.textContent = ilya(vh); B1.classList.remove('chg'); E1.classList.remove('chg'); }, 240); }
      }
    }
  }
  /* 7 à 9 : ce que les essais aux bords nets ajoutent aux bandeaux */
  function nxBuild() {
    var st = window.__zst(), D = window.__D || [], va = function (z) { var t = window.__zst(); if (t.go) t.go(z); };
    PB = el('div', 'dhp dhpb'); BB.appendChild(PB); PP[7] = PP[8] = PP[9] = PB;
    /* 8 : le titre en très grandes lettres, les pieds derrière la plaque ; la date au bout de la plaque */
    BG = el('p', 'dhG', '<span></span><i></i>'); BB.insertBefore(BG, BB.firstChild); TT.push(BG.firstChild);
    var dv = el('div', 'dhv'); GV = el('p', 'dhG dhGv', '<span></span><i></i>'); dv.setAttribute('aria-hidden', 'true'); dv.appendChild(GV); K.insertBefore(dv, K.firstChild); TT.push(GV.firstChild);
    DY = el('div', 'dhy', '<b></b><small></small>'); K.appendChild(DY);
    if (HB !== '9') return;
    /* 9 : le fil. Toutes les œuvres enfilées dans l'ordre, à pas égal ; il glisse avec le voyage sous une loupe de verre posée au milieu */
    FL = el('div', 'dhf'); var cl = el('div', 'dhfc'); FS = el('div', 'dhfs'); FS.appendChild(el('i', 'dhft')); cl.appendChild(FS); FL.appendChild(cl);
    st.it.forEach(function (it) {
      var d = D[it.i] || {}, im = it.n.querySelector('img'), cp = st.cap && st.cap[it.i], tl = cp ? cp[1] : '', b = el('button', 'dhfi'); b.type = 'button';
      b.setAttribute('aria-label', (d.y || '') + (tl ? ' · ' + tl : ''));
      if (it.pl || !im) b.appendChild(el('i', 'dhfb')); else { var i2 = el('img', ''); i2.alt = ''; i2.draggable = false; i2.decoding = 'async'; i2.loading = 'lazy'; i2.src = window.FRISE_IMG(it.e); b.appendChild(i2); }
      var y = el('small', ''); y.textContent = d.y || ''; b.appendChild(y);
      b.onclick = function (e) { e.stopPropagation(); va(it.z); };
      b.onmouseenter = function () { dehorsNom(b, d.y || '', tl); }; b.onmouseleave = function () { dehorsNom(null); };
      FS.appendChild(b); FI.push(b);
    });
    FZ = el('div', 'dhfz'); FC = FS.cloneNode(true); FZ.appendChild(FC); FL.appendChild(FZ); FY = el('b', 'dhfy'); FL.appendChild(FY);
    [['p', '&#8249;', -1, 'Œuvre précédente'], ['n', '&#8250;', 1, 'Œuvre suivante']].forEach(function (a) {
      var b = el('button', 'dhfa ' + a[0], a[1]); b.type = 'button'; b.setAttribute('aria-label', a[3]); b.onclick = function (e) { e.stopPropagation(); if (window.__fstep) window.__fstep(a[2]); }; FL.appendChild(b);
    });
    BB.insertBefore(FL, BB.firstChild);
  }
  /* 8 : la dalle sur le pied des lettres : la copie floutée se pose exactement sous le titre, et le titre net s'arrête au contour arrondi de la dalle */
  function verre(F) {
    var a = BG.getBoundingClientRect(), b = K.getBoundingClientRect(), r = parseFloat(getComputedStyle(K).borderTopLeftRadius) || 0, n = function (v) { return v.toFixed(2); },
      x = b.left - a.left + .5, y = b.top - a.top + .7, w = b.width - 1, bas = a.height + 900;
    GV.style.fontSize = F.toFixed(1) + 'px'; GV.style.left = n(a.left - b.left) + 'px'; GV.style.top = n(a.top - b.top) + 'px'; GV.style.width = n(a.width) + 'px';
    GV.style.setProperty('--fl', n(Math.max(1.4, Math.min(2.6, F * .0165))) + 'px');
    BG.style.clipPath = BG.style.webkitClipPath = 'path(evenodd,"M-900 -900H' + n(a.width + 900) + 'V' + n(bas) + 'H-900ZM' + n(x) + ' ' + n(bas) + 'V' + n(y + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + n(x + r) + ' ' + n(y) +
      'H' + n(x + w - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + n(x + w) + ' ' + n(y + r) + 'V' + n(bas) + 'Z")';
  }
  /* 8 : le corps du grand titre (il tient dans la largeur, sans dépasser une part de la hauteur) et sa pose : le haut des lettres au ras de la marge, leurs pieds derrière le verre */
  function geant() {
    var t = (TIT[LG] || '').toUpperCase(), cs = getComputedStyle(BB), av = BB.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight),
      k = t + '|' + innerWidth + '|' + innerHeight + '|' + (document.fonts ? document.fonts.status : '') + '|' + (SOC && SOC.mots ? SOC.mots() : '');
    if (k === gk || !(av > 0)) return; gk = k;
    var cj = /[\u2e80-\u9fff\uf900-\ufaff]/.test(t); BG.classList.toggle('cj', cj); GV.classList.toggle('cj', cj); BG.style.clipPath = BG.style.webkitClipPath = 'none';
    BG.style.fontSize = '100px'; BG.style.marginTop = BG.style.marginBottom = '0px';
    /* au téléphone, le titre s'arrête un peu avant les bords de la vitre */
    var tel = innerWidth <= 760, w = BG.firstChild.getBoundingClientRect().width || 1, bas2 = !tel && innerHeight <= 800,
      ga = SOC && SOC.gauche ? SOC.gauche(tel, bas2, w) : null,      // 27 décembre, 13 h 52, Laura-Rachel : « le fil des âges à gauche, un peu plus petit » : vitre.js dit où il commence, son corps, et la hauteur que ses voisins demandent au-dessus du verre
      F = ga ? ga.corps : Math.max(tel ? 24 : 30, Math.min(100 * (av - (tel ? 12 : 0)) / w, innerHeight * (tel ? .052 : SOC ? .056 : .062), tel ? 40 : 84));   // 24 décembre : « la glace du bas et le fil des âges prennent trop de place » : le titre deux fois plus petit
    BG.style.fontSize = F.toFixed(1) + 'px';
    var c = geant.c || (geant.c = document.createElement('canvas').getContext('2d')); c.font = '400 ' + F.toFixed(1) + 'px ' + (cj ? CJK : CAS);
    var mt = c.measureText(t), cap = c.measureText('E').actualBoundingBoxAscent || F * .68, haut = Math.max(cap, mt.actualBoundingBoxAscent || 0),
      rg = BG.getBoundingClientRect(), yb = BG.lastChild.getBoundingClientRect().top;
    var dip = Math.round(cap * VQ), pied = dip;
    /* les caractères chinois descendent sous la ligne de base : c'est la même part de leur hauteur vraie qui passe derrière le verre, comme pour les capitales */
    if (cj) { var A = mt.actualBoundingBoxAscent || F * .84, D = mt.actualBoundingBoxDescent || F * .08; haut = A; dip = Math.round(VQ * (A + D) - D); pied = Math.round(VQ * (A + D)); }
    if (ga && ga.rang) { dip = Math.round((ga.rang + cap) / 2); pied = 0; }      // sur un seul rang : le titre à mi-hauteur de la vitre, qui couvre ses dernières lettres
    if (ga && ga.sur) { dip = -Math.round(ga.sur); pied = 0; }      // 28 décembre, au téléphone : le titre, petit, se tient tout entier au-dessus du nom de l'époque, qui a pris sa place derrière le verre
    var x0 = ga ? ga.x + (mt.actualBoundingBoxLeft || 0) : 0; [BG, GV].forEach(function (e) { e.style.textAlign = ga ? 'left' : ''; e.style.paddingLeft = ga ? x0.toFixed(2) + 'px' : ''; e.style.boxSizing = 'border-box'; });
    GV.style.transformOrigin = ga ? (x0 + BG.firstChild.getBoundingClientRect().width / 2).toFixed(1) + 'px 72%' : '';
    BG.style.marginTop = ((ga ? Math.max(0, ga.haut - (haut - dip)) : 0) - ((yb - haut) - rg.top)).toFixed(1) + 'px'; BG.style.marginBottom = (-((rg.bottom - yb) + dip)).toFixed(1) + 'px';
    /* dans la plaque, les onglets commencent sous les pieds des lettres */
    /* le petit socle : à l'ordinateur, les époques se rangent à la hauteur des pieds des lettres, cinq de chaque côté du titre ; dessous, un seul rang d'œuvres.
       Au téléphone, un seul rang : l'époque entre ses deux flèches et le bouton de la vue immersive */
    var pas = K._e.classList.contains('pas'), hp = tel ? pied + 2 : pas ? pied + 27 : Math.max(pied + 3, 28), hk = tel ? hp + 31 : hp + (bas2 ? 41 : 46);
    K._e.style.setProperty('--tw', Math.round(BG.firstChild.getBoundingClientRect().width + (innerWidth < 1200 ? 36 : 56)) + 'px'); BB.style.setProperty('--tl', Math.round(BG.firstChild.getBoundingClientRect().width / 2) + 'px');
    if (SOC && SOC.plaque) hk = SOC.plaque(pied, tel, bas2);                    // 27 décembre : la vitre mise au net (vitre.js) dit sa hauteur
    K.style.paddingTop = hp + 'px'; K.style.height = hk + 'px'; BB.style.setProperty('--hk', hk + 'px');
    verre(F);
  }
  /* 9 : le pas du fil, puis sa place à chaque image : l'œuvre où l'on est vient sous la loupe, qui la grossit */
  function filPose() {
    var cs = getComputedStyle(FL), fx = parseFloat(cs.getPropertyValue('--fx')) || 64, W = FL.clientWidth - 2 * fx, pc = innerWidth <= 760 ? 88 : 132, p = W > 0 ? W / (2 * Math.max(1, Math.round((W / pc - 1) / 2)) + 1) : pc;
    TY = parseFloat(cs.getPropertyValue('--ty')) || 80; LZ = parseFloat(cs.getPropertyValue('--lz')) || 156;
    if (W === FW && p === FP && FI[0] && FI[0].style.left) { fk = ''; return; } FW = W; FP = p;
    FL.style.setProperty('--fp', p + 'px');
    for (var i = 0; i < FI.length; i++) FI[i].style.left = FC.children[i + 1].style.left = (i * p).toFixed(1) + 'px';
    FS.firstChild.style.width = FC.firstChild.style.width = ((FI.length - 1) * p).toFixed(1) + 'px';
    fk = '';
  }
  var fk = '', MG = 1.7, TY = 80, LZ = 156;
  function fil() {
    var st = window.__zst(), it = st.it, n = it.length, z = st.z, f = 0, i; if (!n || !(FW > 0)) return;
    if (z <= it[0].z) f = 0;
    else if (z >= it[n - 1].z) f = n - 1;
    else for (i = 0; i < n - 1; i++) if (z < it[i + 1].z) { f = i + (z - it[i].z) / Math.max(.01, it[i + 1].z - it[i].z); break; }
    var q = Math.max(0, Math.min(n - 1, Math.round(f))); if (st.nr != null && st.nr >= 0) q = st.nr; if (q !== fq) { fq = q; FY.textContent = ((window.__D || [])[it[q].i] || {}).y || ''; }
    var k = q + '|' + FW + '|' + FP + '|' + LZ; if (k === fk) return; f = q; if (fk) FL.classList.add('va'); fk = k;
    FS.style.transform = 'translate3d(' + (FW / 2 - f * FP).toFixed(1) + 'px,0,0)';
    FC.style.transform = 'translate3d(' + (LZ / 2 - f * FP * MG).toFixed(1) + 'px,' + (LZ / 2 - TY * MG).toFixed(1) + 'px,0) scale(' + MG + ')';
  }
  /* le nom de l'œuvre survolée, écrit sous la plaque, à l'aplomb de sa vignette */
  function dehorsNom(b, y, t) {
    if (!b) { NB.classList.remove('on'); return; }
    NB.innerHTML = ''; var a = el('b', ''); a.textContent = y; NB.appendChild(a); NB.appendChild(document.createTextNode(t || ''));
    var l = libre(); NB.style.maxWidth = Math.floor(l[1] - l[0]) + 'px';
    var r = b.getBoundingClientRect(), rb = BB.getBoundingClientRect(), hw = NB.offsetWidth / 2, x = r.left + r.width / 2 - rb.left; NB.style.left = Math.round(Math.max(l[0] + hw, Math.min(l[1] - hw, x))) + 'px'; NB.classList.add('on');
  }
  /* la ligne sous la plaque a ses deux boutons aux deux bouts : ce qui s'y écrit reste entre eux. La place libre, en pixels depuis le bord du bandeau */
  function libre() {
    var b = BB.getBoundingClientRect(), g = 14, d = b.width - 14;
    if (PB) [].forEach.call(PB.querySelectorAll('.zpil>*'), function (e) {
      var r = e.getBoundingClientRect(); if (!r.width) return;
      if (r.left + r.right < b.left + b.right) g = Math.max(g, r.right - b.left + 20); else d = Math.min(d, r.left - b.left - 20);
    });
    return [g, d];
  }
  /* l'invitation de départ : la phrase la plus complète qui tienne entre les deux boutons */
  var IVk = '';
  function invite() {
    if (innerWidth <= 760 || !NB._h || NB.textContent !== NB._h) return;
    var k = innerWidth + '|' + de.lang + '|' + (document.fonts ? document.fonts.status : ''); if (k === IVk) return; IVk = k;
    var l = libre(), m = BB.clientWidth / 2, w = 2 * Math.min(m - l[0], l[1] - m), c = [NB._f || (NB._f = NB._h)], i;
    if (/^Un clic sur le paysage/.test(c[0])) c.push('Un clic sur le paysage, et la molette vous fait voyager.', 'Un clic, et la molette fait voyager.');
    for (i = 0; i < c.length; i++) { NB._h = NB.textContent = c[i]; if (NB.offsetWidth <= w) break; }
  }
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
    var st = window.__zst(), W = S.clientWidth, H = S.clientHeight - (window.ZVITRE ? window.ZVITRE.h : 0), tel = !!window.FRISE_SITE && W <= 760, cam = tel ? [.3, .33] : window.__zcam || (window.ZPAY && window.ZPAY.cam) || [.5, .37],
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
      if (DH) { var ps = q.n.querySelector('small'), sm = el('small', '', ord(ps ? ps.textContent : '')); b.appendChild(sm); }
      b.onclick = function (e) { e.stopPropagation(); va(q.z + .02); };
      /* un court délai : traverser la rangée des onglets pour aller vers une œuvre ne change pas la rangée du dessous */
      b.onmouseenter = function () { clearTimeout(tq); clearTimeout(ti); ti = setTimeout(function () { pk = k; montre(); }, 130); };
      b.onmouseleave = function () { clearTimeout(ti); };
      E.appendChild(b); EB.push(b);
    });
    E.appendChild(qn);
    if (HB === '8') [0, 1].forEach(function (g) { var G2 = el('span', 'hbg hbg' + g), m = Math.ceil(EB.length / 2); EB.slice(g * m, (g + 1) * m).forEach(function (b) { G2.appendChild(b); }); E.insertBefore(G2, qn); });   // le petit socle : cinq époques à gauche du titre, cinq à droite
    st.it.forEach(function (it, q) {
      var d = D[it.i] || {}, im = it.n.querySelector('img'), cp = st.cap && st.cap[it.i], tl = cp ? cp[1] : '', b = el('button', 'hbi' + (it.pl ? ' pl' : '')); b.type = 'button'; b._k = it.k;
      b.setAttribute('aria-label', (d.y || '') + (tl ? ' · ' + tl : ''));
      if (it.pl || !im) { var yy = el('i', 'hby'); yy.textContent = d.y || ''; b.appendChild(yy); }
      else { var i2 = el('img', ''); i2.alt = ''; i2.draggable = false; i2.decoding = 'async'; i2.loading = 'lazy'; i2.src = window.FRISE_IMG(it.e); b.appendChild(i2); }
      var x = el('span', 'hbx'), y = el('small', ''), t = el('em', ''); y.textContent = d.y || ''; t.textContent = tl; x.appendChild(y); x.appendChild(t); b.appendChild(x);
      b.onclick = function (e) { e.stopPropagation(); va(it.z); };
      b.onmouseenter = function () { if (DH) { if (!Wk.classList.contains('lg')) dehorsNom(b, d.y || '', tl); } else if (!Wk.classList.contains('lg')) tip(b, d.y || '', tl); };
      b.onmouseleave = function () { if (DH) dehorsNom(null); else if (TIP) TIP.classList.remove('on'); };
      Wk.appendChild(b); IB.push(b);
    });
    M.appendChild(E); M.appendChild(Wk); K.appendChild(bp); K.appendChild(M); K.appendChild(bn); K._w = Wk; K._e = E;
    K.addEventListener('mouseleave', function () { clearTimeout(ti); clearTimeout(tq); tq = setTimeout(function () { pk = -1; montre(); }, 280); if (TIP) TIP.classList.remove('on'); if (DH) dehorsNom(null); });
    K.addEventListener('mouseenter', function () { clearTimeout(tq); });
    if (DH) { dehorsBuild(); titre(); dehors(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { dk = ''; lastW = 0; }); }
    else {
      S.appendChild(K);
      if (HB === '1') { T1 = el('p', 'hbt1'); S.appendChild(T1); }
      titre(); coin(); haut();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { haut(); });
    }
    requestAnimationFrame(function () { K.classList.add('pret'); });
    addEventListener('resize', function () { if (enr) return; lastW = 0; if (HB === '2') setTimeout(place, 120); });
    addEventListener('message', function (e) { var d = e.data; if (d && d.frise === 'lang' && TIT[d.l] && d.l !== LG) { window.ZLG = LG = d.l; if (window.__voyMaj) window.__voyMaj(); titre(); lastW = 0; dk = ''; } });
    window.__hbRe = function () { lastW = 0; dk = ''; };                    // immersion.js : le bandeau s'en va ou revient, tout se remesure
    (function tick(t) { suit(t); requestAnimationFrame(tick); })(performance.now());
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
    if (SOC) { dehors(); return; }
    var w = K._w, E = K._e, tel = innerWidth <= 760, lg = n <= 3, trop = function () { if (HB === '8' && !tel) { var gg = E.querySelectorAll('.hbg'); return gg[0].scrollWidth > gg[0].clientWidth + 1 || gg[1].scrollWidth > gg[1].clientWidth + 1; } return E.scrollWidth > E.clientWidth + 1; }, corps = function (v) { E.style.setProperty('--hbf', v + 'px'); }, marge = DH && DHM === '6';
    /* d'abord les époques : dix onglets s'ils tiennent en un corps lisible ; sinon l'époque seule, entre deux flèches (et pour 3, le titre monte à leur rang :
       les œuvres gardent toute la largeur). L'essai se fait toujours dans la même mise en place, le titre à sa place large : le choix ne dépend que de la largeur */
    E.classList.remove('sr', 'sr2', 'pas'); K.classList.remove('etr', 'tit'); E.style.removeProperty('--hbn'); corpsTitre(W3, K.clientWidth * .17);
    if (HB === '8' && !tel) { gk = ''; geant(); }          // la largeur du titre d'abord : elle dit la place des deux groupes
    if (marge) E.style.removeProperty('--hbf');
    else if (tel) { E.style.removeProperty('--hbf'); E.classList.add('pas'); if (W3) K.classList.add('tit'); }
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
    w.classList.toggle('lg', lg); w.classList.remove('ctr');
    if (DH && tel && !lg) { w.style.removeProperty('--hbw'); w.style.removeProperty('--hbg'); w.style.removeProperty('--hbl'); w.classList.toggle('ctr', n * 51 + 23 <= w.clientWidth); centre(); }
    else if (lg) { w.style.removeProperty('--hbw'); w.style.removeProperty('--hbg'); w.style.removeProperty('--hbl'); }
    else {
      var av = w.clientWidth, rg = tel && n > 10 ? 2 : 1, pr = Math.ceil(n / rg), mx = tel ? 46 : 62, gm = tel ? 3 : 4;
      var bw = Math.max(18, Math.min(mx, Math.floor((av - (pr - 1) * gm) / Math.max(1, pr)))), g = pr > 1 ? Math.max(gm, Math.min(tel ? 12 : (n <= 8 ? 64 : 30), (av - pr * bw) / (pr - 1) - (rg > 1 ? .6 : 0))) : 0;
      w.style.setProperty('--hbw', bw + 'px'); w.style.setProperty('--hbg', (Math.floor(g * 10) / 10) + 'px');
      w.style.setProperty('--hbl', Math.max(10, Math.min(13.5, (bw + g - 7) / 2.6)).toFixed(1) + 'px');
    }
    if (DH) dehors(); else bas();
  }
  /* au téléphone, le rang des œuvres glisse : celle où l'on est vient au milieu */
  function centre() { var w = K._w, b = IB[cur]; if (!b || !b.classList.contains('vu') || w.scrollWidth <= w.clientWidth + 1) return; var x = b.offsetLeft - (w.clientWidth - b.offsetWidth) / 2; try { w.scrollTo({ left: x, behavior: 'smooth' }); } catch (e) { w.scrollLeft = x; } }
  /* la place que la plaque prend au bas de la scène : temps.js y range le cartel, l'invitation se pose juste au-dessus */
  function bas() {
    var r = K.getBoundingClientRect(), rs = S.getBoundingClientRect(), h = Math.round(rs.bottom - r.top); if (!(h > 0)) return;
    if (window.ZBAS !== h + 12) { window.ZBAS = h + 12; S.style.setProperty('--hbb', h + 'px'); dispatchEvent(new Event('scroll')); if (HB === '2') setTimeout(place, 60); }
    /* le bas du titre du ciel et de ses deux boutons : sur un écran très bas, temps.js y arrête le haut de l'œuvre */
    var hb = 0; [T1, S.querySelector('.zpil')].forEach(function (e) { if (e && e.offsetParent) hb = Math.max(hb, e.getBoundingClientRect().bottom - rs.top); });
    hb = Math.round(hb); if (hb > 0 && window.ZHAUT !== hb) { window.ZHAUT = hb; dispatchEvent(new Event('scroll')); }
  }
  function suit(t) {
    var st = window.__zst(); if (!st.on) return; var z = st.z, ke = 0, c = -1;
    st.k.forEach(function (o) { if (z >= o.z - .3) ke = o.k; });
    st.it.forEach(function (o, q) { if (o.z <= z + .05) c = q; });
    if (st.nr != null && st.nr >= 0) c = st.nr;
    if (ke !== ek) { ek = ke; EB.forEach(function (b, q) { b.classList.toggle('on', q === ke); }); montre(); if (DH) dehorsEp(); }
    if (c !== cur) { cur = c; IB.forEach(function (b, q) { b.classList.toggle('cur', q === c); }); if (DH && innerWidth <= 760) centre(); }
    if (FS) fil(); if (SOC) SOC.suit(st, t);
    if (DH) { dehorsDate(); if (NB._i && NB._h && NB.textContent === NB._h && NB._i.classList.contains('off')) { NB._h = ''; NB.classList.remove('on'); } if (NX) { invTel(); invite(); } }
    if (innerWidth !== lastW || (DH && innerHeight !== lastH)) { lastW = innerWidth; lastH = innerHeight; if (DH) dk = ''; else haut(); var n = 0; IB.forEach(function (b) { if (b._k === sh) n++; }); if (sh >= 0) mesure(n); else if (DH) dehors(); }
  }
  var n0 = 0; (function att() { var st = window.__zst(); if (st && st.on && st.s && st.it && st.it.length && st.s.querySelector('button.zsl')) build(); else if (n0++ < 200) setTimeout(att, 100); })();
})();
