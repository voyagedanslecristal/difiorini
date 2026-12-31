/* The Art of Adornment · Le Fil des âges : LES CRÉATIONS EN PETIT DANS LE VERRE (?vt=0 rend le bandeau d'avant).
   28 décembre 2026, 14 h 09, Laura-Rachel : « En fait, il faut garder les créations à cet endroit. Mais en plus petit, il faut que cette partie soit assez élégante.
   Et tu gardes le fil du temps et tu gardes Antiquité. Mais il faut que ce soit petit et élégant surtout. » 13 h 52 : « je ne veux pas le pseudo rayon de lumière ».
   10 h 27 : « Pour la partie en haut à droite, les deux boutons, propose une amélioration de la V1. Il faut l'aspect vitré. »
   Le verre du bas est celui du 23 décembre, sans reflet en biais. Au-dessus de lui, sur une seule ligne : le titre à gauche, le nom de l'époque à droite, en capitales romaines aux traits
   affinés, à la même hauteur ; à l'ordinateur, leurs pieds passent derrière le verre et s'y brisent, comme derrière une vraie vitre (verre.js). Quand on change d'époque, le nom descend
   tout entier derrière le verre et le suivant en monte. Dans le verre, le fil du temps, d'un bord à l'autre, à pas égal : chaque création en tout petit (creations.js), et son année dessous ;
   une date sans œuvre met son année à la place de la création. Celle où l'on est grandit un peu, son année passe à l'encre ; sa place avance de gauche à droite avec le voyage.
   La main tire le fil, une flèche en montre la suite, un clic mène à l'œuvre ; le nom de l'époque, quand on le touche, ouvre à la place des créations la liste des dix.
   30 décembre, 10 h 05, Laura-Rachel, de son iPhone : « En bas la barre et les titres c'est pas joli, améliore ». Au téléphone, un seul mot en grand, au milieu, à demi derrière le verre :
   « Le Fil des âges » à l'ouverture, puis le nom de l'époque ; une seule écriture pour les titres et les années ; une lame de verre clair, sans rebord ni liseré vert ; les créations y sont
   dès l'ouverture, cinq à la fois, un peu plus grandes ; dessous, en petit, l'invitation, puis « Le Fil des âges ». Tout ce qui est propre au téléphone porte la classe « tl ».
   Les deux actions tiennent sur une seule lame de verre clair, en haut à droite : le paysage se voit et se courbe au travers ; une lentille de cristal glisse sous celle que l'on désigne.
   habillage.js garde la main sur la scène, le titre et le verre ; il appelle gauche() (la place et le corps du titre, ce qu'il faut au-dessus du verre), plaque() (la hauteur de la
   vitre), pose() (mise en place), suit() (à chaque image) et titre() (autre langue). decors.js appelle ZAPRES à chaque image, juste après avoir peint le paysage. */
(function () {
  'use strict';
  if (/[?&]vt=0/.test(location.search) || !/[?&]hb=8/.test(location.search)) return;
  var d = document, de = d.documentElement, GAR = '"EB Garamond","Noto Serif SC",Georgia,serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif', CIN = 'Cinzel,"Noto Serif SC",Georgia,serif', MO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function el(t, c, h) { var e = d.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sm(a, b, v) { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  de.classList.add('so', 'vt');
  /* 31 décembre 2026, Laura-Rachel : « pour la barre en verre, propose des alternatives plus élégantes ». Trois essais, à l'ordinateur seulement :
     ?ba=1 la lame, le nom de l'époque en grand au milieu ; ?ba=2 le cristal posé au bord du paysage, qui passe au travers ; ?ba=3 tout sur une seule ligne, dans le verre */
  var ESS = +((location.search.match(/[?&]ba=([1-3])/) || [])[1] || 0), BA = 0;

  /* le nom des époques : une seule lettre, la capitale romaine (Cinzel aux traits affinés, réduite aux signes des dix noms). CAP : la hauteur de ses capitales pour un corps de 1  */
  var AP = .085, AT = .16, CR = window.ZCREA || { o: {} };
  var CAP = .701, ROM = '"Fil romain","Noto Serif SC",Georgia,serif', ZV = window.ZVERRE;
  /* l'encre du nom de l'époque, à l'air libre et derrière le verre. Le verre des actions est le cristal, choisi le 28 décembre, à 12 h 46, devant trois verres : fumé, bleu nuit, cristal */
  var BLEU = /[?&]encre=bleu/.test(location.search), EN = BLEU ? ['#23385C', [.137, .22, .361]] : ['#241C15', [.15, .11, .075]]; de.style.setProperty('--vn', EN[0]);
  /* les dates de chaque époque, celles du voyage lui-même (temps.js), et les noms dans les autres langues de la revue */
  var BD = [[0, -3000], [-3000, 476], [476, 1492], [1492, 1600], [1600, 1715], [1715, 1789], [1789, 1914], [1910, 1940], [1945, 1975], [1975, 0]],
    DA = { fr: ['avant #', '# à %', 'depuis #'], en: ['before #', '# to %', 'since #'], it: ['prima del #', 'dal # al %', 'dal #'], zh: ['# 以前', '# 至 %', '# 至今'] },
    NO = {
      en: ['Prehistory', 'Antiquity', 'Middle Ages', 'Renaissance', 'Grand Siècle', 'Enlightenment', '19<sup>th</sup> century', 'Art Deco', 'Postwar years', 'Present day'],
      it: ['Preistoria', 'Antichità', 'Medioevo', 'Rinascimento', 'Seicento', 'Illuminismo', 'Ottocento', 'Art déco', 'Trent’anni gloriosi', 'Tempo presente'],
      zh: ['史前', '古代', '中世纪', '文艺复兴', '伟大世纪', '启蒙时代', '十九世纪', '装饰艺术', '辉煌三十年', '当代']
    };

  /* le verre des actions : clair, le paysage passe au travers ; un trait de lumière en fait le tour, et tourne quand la main s'y pose. Et ce verre sur la nuit étoilée de la dernière époque */
  var VC = 'background:linear-gradient(180deg,rgba(255,255,255,.46),rgba(255,254,250,.2) 46%,rgba(255,255,255,.3));-webkit-backdrop-filter:blur(6px) saturate(1.5) brightness(1.05);backdrop-filter:blur(6px) saturate(1.5) brightness(1.05);box-shadow:0 1px 0 rgba(96,72,38,.2),0 20px 30px -20px rgba(70,50,24,.6),0 8px 16px -10px rgba(70,50,24,.34)',
    VN = 'background:linear-gradient(180deg,rgba(226,234,255,.3),rgba(206,218,250,.12) 46%,rgba(226,234,255,.2));box-shadow:0 20px 30px -20px rgba(4,8,22,.9),0 8px 16px -10px rgba(4,8,22,.6)',
    AR = 'content:"";position:absolute;inset:0;border-radius:inherit;padding:1.4px;pointer-events:none;background:conic-gradient(from var(--vta),#fff,rgba(214,228,240,.95) 12%,#fff 22%,rgba(246,220,190,.95) 34%,#fff 48%,rgba(206,226,214,.95) 60%,#fff 72%,rgba(240,214,218,.9) 84%,#fff);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);transition:--vta 1.5s cubic-bezier(.25,.6,.2,1)';
  var BO = ['html.vt .bd-im button.zvyb', 'html.vt .bd-im button.zim', 'html.vt button.zso', 'html.vt button.oex'], SEUL = BO.slice(2);
  function B(q, i) { return (i || BO).map(function (b) { return b + q; }).join(','); }
  var css = el('style'); css.textContent = '@font-face{font-family:"Fil romain";font-display:block;src:url(f/fil-romain.woff2?v=2) format("woff2")}' +
    '@font-face{font-family:Cinzel;font-weight:500;font-display:swap;src:url(f/cinzel-latin-500-normal.woff2) format("woff2")}@property --vta{syntax:"<angle>";inherits:false;initial-value:210deg}' +
    'html.vt .hbk>.hbm,html.vt .hbk>.hba,html.vt .hbk>.dhy,html.vt .hbk>.hbinv,html.vt .dhb>.dhn,html.vt .dhb>.dhpb,html.vt .dhb>.dhl{display:none!important}' +
    /* sous les étoiles, le verre du cartel est plus laiteux : ses mots se lisent sur la mer sombre comme sur le sable */
    '@media(min-width:761px){html .zst .zca{transition:opacity .45s ease,background-color .6s ease}html.nui .zst .zca{background:rgba(247,242,232,.58)!important}html.nui .zst .zca .zc2{color:#3A3229!important}}' +
    'html.vt .hbk{padding:0!important;cursor:grab;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    /* le nom de l'époque : net au-dessus du verre (.vt-h, coupé à son arête) ; au travers, la toile de verre.js (.vt-c), dans la matière du verre, sous ses reflets ; sans WebGL, une copie adoucie (.vt-v) */
    '.vt-h{position:absolute;overflow:hidden;pointer-events:none}.vt-v{position:absolute;inset:0;pointer-events:none}.vt-w{position:absolute;left:0;top:0;margin:0;white-space:nowrap;line-height:1;text-transform:uppercase;visibility:hidden;color:var(--vn);-webkit-user-select:none;user-select:none}.vt-w.la{visibility:visible;will-change:transform}' +
    '.vt-w sup{font-size:.56em;line-height:0;position:relative;top:-.56em;vertical-align:baseline;margin:0 .1em 0 .03em;text-transform:none}.vt-w{font-family:' + ROM + ';letter-spacing:' + AP + 'em}.vt-v .vt-w{color:rgba(50,38,24,.6);filter:blur(var(--vf,1.7px));transform-origin:50% 70%}' +
    '.vt-c{display:none;position:absolute;left:0;top:0;pointer-events:none}.dhv.ve>.vt-c{display:block}html.vt[data-dh="8"] .dhv.ve>.vt-v,html.vt[data-dh="8"] .dhv.ve>.dhGv{display:none}' +
    /* 28 décembre, 13 h 52 : « je ne veux pas le pseudo rayon de lumière » : la vitre n'a plus de reflet en biais (habillage.js les pose) ; sa lumière vient d'en haut */
    'html.vt[data-dh="8"] .dhv{background:linear-gradient(180deg,rgba(255,255,255,.66) 0,rgba(255,253,248,.4) 14px,rgba(253,251,244,.34) 62%,rgba(255,255,255,.52) 100%)}html.vt[data-dh="8"] .dhv::after{background:linear-gradient(180deg,rgba(255,255,255,.42) 0,rgba(255,255,255,0) 9px)}' +
    'html.vt .vt-q{position:absolute;z-index:3;margin:0;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.vt-e{position:absolute;inset:0}.vt-e button{margin:0;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.vt-e button:focus,.vt-q:focus{outline:none}.vt-e button:focus-visible,html.vt .vt-q:focus-visible{outline:1px solid #8A6224;outline-offset:2px;border-radius:4px}' +
    '.vt-s{display:inline-block;width:0;height:0;vertical-align:baseline}' +
    /* le fil du temps : chaque année sous sa création, toute petite ; l'année où l'on est, à l'encre et droite */
    '.vt-y{position:absolute;left:0;top:0;width:0;height:0;will-change:transform}.vt-r{position:absolute;inset:0;pointer-events:none;transition:opacity .26s ease .13s}.vt-r button{pointer-events:auto}' +
    'html.vt .vt-j{position:absolute;display:block;touch-action:pan-y;visibility:hidden}.vt-j>*{position:absolute;margin:0;white-space:nowrap;pointer-events:none}.vt-j small{font:italic 400 14px/1 ' + GAR + ';color:#86591A;transition:color .25s}.vt-j:hover small{color:#1E1711}.vt-j b{font:400 20.4px/1 ' + CAS + ';font-variant-numeric:lining-nums;color:var(--vn);opacity:0}.vt-j b s{text-decoration:none;font:400 .86em/1 ' + GAR + ';letter-spacing:0}' +
    'html.vt .vt-j>i{transform-origin:50% 100%;background:url(a/creations.webp?v=4) no-repeat;opacity:0;scale:1;transition:opacity .6s ease,scale .35s cubic-bezier(.2,.7,.2,1)}.vt-e.cr .vt-j>i{opacity:1}@media (hover:hover){html.vt .vt-j:hover>i{scale:1.14}}' +
    'html.vt .vt-f{position:absolute;width:34px;transition:opacity .3s}html.vt .vt-f::before{content:"";position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-5px 0 0 -7px;border:solid #5B4B36;border-width:1.3px 1.3px 0 0;transform:rotate(45deg);transition:border-color .3s}html.vt .vt-f.p::before{margin-left:-3px;transform:rotate(-135deg)}html.vt .vt-f:hover::before{border-color:#1E1711}html.vt .vt-f.bout{opacity:0;pointer-events:none}' +
    /* la liste des dix époques, à la place des années quand on touche le nom ; un rang s'en va avant que l'autre n'arrive */
    '.vt-l{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;visibility:hidden;opacity:0;transition:opacity .12s ease,visibility 0s .12s}.vt-l.gl{-webkit-mask:linear-gradient(90deg,transparent 10px,#000 26px,#000 calc(100% - 42px),transparent calc(100% - 12px));mask:linear-gradient(90deg,transparent 10px,#000 26px,#000 calc(100% - 42px),transparent calc(100% - 12px))}.vt-i{position:absolute;left:0;top:0;width:0;height:0}html.vt .vt-n{position:absolute;white-space:nowrap;touch-action:pan-y;font:italic 400 17px/1 ' + GAR + ';color:#86591A;transition:color .25s}html.vt .vt-n::after{content:"";position:absolute;inset:-14px -11px}.vt-e.ls .vt-n{pointer-events:auto}html.vt .vt-n:hover{color:#1E1711}html.vt .vt-n.la{font:400 17px/1 ' + CAS + ';color:#1E1711}.vt-n sup{font-size:.62em;line-height:0;position:relative;top:-.5em;vertical-align:baseline;margin:0 .06em 0 .02em}' +
    '.vt-e.ls>.vt-r{opacity:0;visibility:hidden;transition:opacity .12s ease,visibility 0s .12s}.vt-e.ls>.vt-l{opacity:1;visibility:visible;transition:opacity .26s ease .13s,visibility 0s .13s}' +
    /* au téléphone, avant le premier geste, une phrase tient la place des années */
    '.vt-y{transition:opacity .26s ease .13s}' +
    /* les deux actions, sur un seul verre */
    '.bd-im{position:fixed;z-index:1100;right:28px;top:26px;border-radius:28px;padding:6px;' + VC + '}.bd-im::before{' + AR + '}.bd-im:hover::before,' + B(':hover::before', SEUL) + '{--vta:570deg}html.imm .bd-im{display:none}.bd-im .zpil{position:relative!important;top:auto!important;left:auto!important;transform:none!important;display:flex!important;align-items:center;gap:0}' +
    '.bd-p{position:absolute;z-index:2;left:0;top:6px;height:44px;width:0;border-radius:22px;overflow:hidden;isolation:isolate;background:#F6EEDD;color:#1E1711;pointer-events:none;font-style:normal}.bd-t{position:absolute;left:0;top:0;height:100%}.bd-p{transition:color .4s}' +
    /* le verre de verre.js, sous les mots : la lame, la lentille et leur ombre ; il prend la place du verre des feuilles de style dès sa première image */
    '.bd-v{position:absolute;z-index:-1;pointer-events:none;visibility:hidden}.ve>.bd-v{visibility:visible}html.vt .bd-im.ve,' + B('.ve', SEUL) + ',' + B('.ve:hover', SEUL) + '{background:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}html.vt .bd-im.ve::before,' + B('.ve::before', SEUL) + '{display:none}.bd-im.ve .bd-p,.bd-im.se .bd-p{background:none!important}html.vt .bd-im.se:not(.ve){background:rgba(250,246,238,.66)}' +
    '.bd-c{position:absolute;top:0;height:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;white-space:nowrap}.bd-c svg{display:none}' +
    B('') + ',.bd-c{font:500 14.5px/1 ' + CIN + ';letter-spacing:.1em;text-transform:none}' + B('') + '{position:relative;isolation:auto;box-sizing:border-box;display:flex;align-items:center;justify-content:center;margin:0;border:0;opacity:1;transform:none;cursor:pointer;overflow:visible;white-space:nowrap;height:44px;padding:0 28px;border-radius:22px;color:#1E1711;background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;-webkit-tap-highlight-color:transparent;transition:color .35s,background-color .35s,opacity .6s}' +
    B(':hover') + '{color:#1E1711;background:none}html.vt .bd-im button.zap{color:#1E1711;background:none;box-shadow:none;transform:none}' + B(':focus') + '{outline:none}' + B(':focus-visible') + '{outline:1px solid #8A6224;outline-offset:5px}.bd-im .zvyb svg{display:none}' +
    B(' kbd') + ',.bd-c kbd{font:italic 400 16px/1 ' + GAR + ';letter-spacing:0;text-transform:none;color:inherit;background:none;border:0;box-shadow:none;padding:0;margin:-2px 0 0 .8em;opacity:.72}html.vt.zvoy .bd-im button.zim{display:none}' +
    /* « Sortir », et « Fermer » quand on regarde une œuvre de près (oeuvre.js) : le même verre, à la même place ; les mots y viennent d'un souffle, le temps que le verre prenne leur mesure */
    'html.vt button.oex{z-index:2}html.vt .oe:not(.on) button.oex,html.vt.vtgl button.oex:not(.ve){visibility:hidden}@keyframes vtm{from{opacity:0}}@keyframes vtn{from{color:rgba(30,23,17,0)}}.bd-im .zpil,.bd-p{animation:vtm .4s ease .12s backwards}html.vt button.oex{animation:vtn .4s ease .12s backwards}@media (prefers-reduced-motion:reduce){.bd-im .zpil,.bd-p,html.vt button.oex{animation:none}}' +
    B('', SEUL) + '{position:fixed;right:28px;top:26px;height:56px;padding:0 32px;border-radius:28px;' + VC + '}' + B('::before', SEUL) + '{' + AR + '}' + B(':hover', SEUL) + '{' + VC + '}html.vt button.zso{display:none}html.vt.imm button.zso{display:flex}html.vt.imm.calme button.zso{opacity:0}' +
    'html.vt.nui .bd-im,html.vt.nui button.zso,html.vt.nui button.oex{' + VN + '}html.vt.nui .bd-im button.zvyb,html.vt.nui .bd-im button.zim,html.vt.nui button.zso,html.vt.nui button.oex{color:#FBF5E9}' +
    '@media (max-width:760px){.bd-im{right:12px;top:12px;padding:4px;border-radius:22px}.bd-p{top:4px;height:36px;border-radius:18px}' + B('') + '{height:36px;padding:0 19px}' + B('') + ',.bd-c{font-size:12px;letter-spacing:.08em}' + B('', SEUL) + '{right:12px;top:12px;height:44px;padding:0 24px;border-radius:22px}}' +
    '@media (min-width:761px) and (max-width:1100px){.bd-im{padding:5px}.bd-p{top:5px;height:40px}' + B('', BO.slice(0, 2)) + '{height:40px;padding:0 22px}' + B('') + ',.bd-c{font-size:13px;letter-spacing:.08em}' + B('', SEUL) + '{height:50px;padding:0 28px;border-radius:25px}}';
  /* ——— au téléphone ——— */
  css.textContent += 'html.vt.tl .dhG{visibility:hidden}html.vt.tl[data-dh="8"] .dhb{padding-top:0;padding-bottom:0}' +
    /* le verre : une lame plate et claire. L'arête du haut accroche la lumière, celle du bas la laisse passer ; dessous, l'ombre légère d'un verre, avec la clarté qu'il y concentre */
    'html.vt.lam.dh.nx.vr1[data-dh="8"] .hbk{border-radius:11px;box-shadow:0 1px 1.5px rgba(74,52,26,.3),0 2.5px 2px -1px rgba(255,255,255,.55),0 5px 11px -4px rgba(74,52,26,.2),0 13px 20px -11px rgba(74,52,26,.42)}' +
    'html.vt.lam[data-dh="8"] .dhv{background:linear-gradient(180deg,rgba(255,254,250,.34) 0,rgba(255,254,250,.24) 40%,rgba(255,254,250,.15) 100%)}' +
    'html.vt.lam[data-dh="8"] .dhv::after{background:linear-gradient(180deg,rgba(255,255,255,.26) 0,rgba(255,255,255,0) 9px);box-shadow:inset 0 0 0 .7px rgba(255,255,255,.72),inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.72),inset 0 -2.4px 1.4px -1.2px rgba(255,255,255,.5),inset 0 -9px 9px -9px rgba(92,70,38,.24)}' +
    /* une seule écriture : la capitale romaine, pour les noms, les années et la ligne du dessous */
    'html.vt.lam .vt-w{letter-spacing:' + AT + 'em}html.vt.lam .vt-j small,html.vt.lam .vt-j b{font-family:' + CIN + ';font-style:normal;font-weight:500;letter-spacing:.045em}html.vt.lam .vt-j small{color:#7D5C2A}html.vt.lam .vt-j b s{font:inherit}html.vt.lam .vt-j>i{transform-origin:50% 100%}' +
    'html.vt.lam .vt-n,html.vt.lam .vt-n.la{font:500 12px/1 ' + CIN + ';letter-spacing:.13em;text-transform:uppercase;color:#7D5C2A}html.vt.lam .vt-n.la{color:#1E1711}html.vt.lam .vt-n sup{text-transform:none;letter-spacing:.02em}' +
    'html.vt.tl .vt-l.gl{-webkit-mask:linear-gradient(90deg,transparent 2px,#000 14px,#000 calc(100% - 40px),transparent calc(100% - 8px));mask:linear-gradient(90deg,transparent 2px,#000 14px,#000 calc(100% - 40px),transparent calc(100% - 8px))}' +
    '.vt-b{display:none}html.vt.tl .vt-b{display:block;position:absolute;left:0;right:0;height:0;pointer-events:none}.vt-b p{position:absolute;left:0;right:0;top:0;margin:0;text-align:center;white-space:nowrap;line-height:1;opacity:0;transition:opacity .16s ease}.vt-b.o0 .vt-b0,.vt-b.o1 .vt-b1{opacity:1;transition:opacity .5s ease .2s}' +
    '.vt-b0{font:italic 400 15.5px/1 ' + GAR + ';color:#5E4A2C}.vt-b0:lang(zh){font-style:normal}.vt-b1{font:500 9.5px/1 ' + CIN + ';letter-spacing:.34em;text-indent:.34em;text-transform:uppercase;color:#8A6224}';
  if (BLEU) css.textContent += 'html.nx[data-dh="8"] .dhG:not(.dhGv){color:#23385C}html.nx[data-dh="8"] .dhG.dhGv{color:rgba(35,56,92,.4);text-shadow:0 0 var(--fl,1.5px) rgba(35,56,92,.8)}'; d.head.appendChild(css);

  function ESSAI() {
    return 'html.vt.ba1 .hbk{cursor:grab}html.vt.ba2 .dhG:not(.dhGv),html.vt.ba3 .dhG:not(.dhGv){position:absolute;visibility:hidden}html.vt.ba2 .vt-h,html.vt.ba3 .vt-h,html.vt.ba2 .dhv .vt-c,html.vt.ba3 .dhv .vt-c,html.vt.ba2 .dhv .vt-v,html.vt.ba3 .dhv .vt-v,html.vt.ba2 .dhv .dhG,html.vt.ba3 .dhv .dhG{display:none!important}' +
      'html.vt.ba1.dh.nx.vr1[data-dh="8"] .hbk{border-radius:14px}html.vt.ba3.dh.nx.vr1[data-dh="8"] .hbk{border-radius:12px}html.vt.ba2.dh.nx.vr1[data-dh="8"] .hbk{border-radius:60px;box-shadow:none}html.vt.ba2[data-dh="8"] .dhv{display:none}html.vt.ba2 .dhb{z-index:30}html.vt.ba3 .vt-a{z-index:911}html.vt.ba3 .vt-q{z-index:912}html.vt.ba3 .lsv .vt-a{visibility:hidden}html.vt.ba3 .lsv .vt-q{pointer-events:none}html.vt.ba1[data-dh="8"] .dhb,html.vt.ba2[data-dh="8"] .dhb,html.vt.ba3[data-dh="8"] .dhb{padding-left:78px;padding-right:78px}' +
      '.vt-a{display:none;position:absolute;margin:0;white-space:nowrap;line-height:1;text-transform:uppercase;font-family:' + ROM + ';letter-spacing:' + AT + 'em;color:var(--vn);-webkit-text-stroke:.3px currentColor;pointer-events:none}html.vt.ba2 .vt-a,html.vt.ba3 .vt-a{display:block}.vt-a sup{font-size:.56em;line-height:0;position:relative;top:-.56em;vertical-align:baseline;margin:0 .1em 0 .03em;text-transform:none}' +
      'html.vt.ba2 .vt-j small,html.vt.ba2 .vt-n{color:#5F431B}html.vt .vt-k{z-index:-1}';
  }
  if (ESS) css.textContent += ESSAI();
  window.__socle = function (A) {
    var K = A.K, BB = A.bb, GL = K.querySelector('.dhv'), H = el('div', 'vt-h'), V = el('div', 'vt-v'), Q = el('button', 'vt-q'), E = el('div', 'vt-e'), R = el('div', 'vt-r'), Y = el('div', 'vt-y'), LI = el('div', 'vt-l'), LG = el('div', 'vt-i'), LB = el('div', 'vt-b', '<p class="vt-b0"></p><p class="vt-b1"></p>'),
      IM = el('div', 'bd-im'), PI = el('i', 'bd-p'), PT = el('i', 'bd-t'), CV = el('canvas', 'bd-v'), CL = el('canvas', 'vt-c'), st0 = window.__zst(), D = window.__D || [], n = st0.k.length, NP = st0.it.length, MH = [], MV = [], NX = [], OB = [], PRE = [], PAR = [], X = [], OF = [], OC = [], HA = [], BX = [], VH = ZV && ZV.capsule(CV), VB = ZV && GL && ZV.lettres(CL), TI = BB.querySelector('.dhG').firstChild, IT = el('canvas'), IN = el('canvas'),
      W = 0, yL = 0, HK = 75, bq = 0, s = 1, MH0 = 64, DB = 1, pret = false, tel = false, doigt = false, WR = 0, GA = 36, L0 = 0, P = 72, N = 9, yB = 67, ck = '', cu = -1, pN = 1, vu = false, off = null, va = 0, dr = null, tn = null, tL = 0, tP = -1e4, t0 = 0, dt = 16, nu = false, NUIT = window.__zst().k[window.__zst().k.length - 1].z - 1.08, inv = false, mt = '', ouv = false, tO = 0, lo = 0, lm = 0, zO = null, zp = 0;
    BB.insertBefore(H, K); if (GL) { GL.appendChild(V); GL.appendChild(CL); } K.appendChild(E); E.appendChild(R); R.appendChild(Y); E.appendChild(LI); LI.appendChild(LG); BB.appendChild(LB); BB.appendChild(Q); Q.type = 'button'; Q.setAttribute('aria-expanded', 'false'); PI.setAttribute('aria-hidden', 'true'); PI.appendChild(PT); CV.setAttribute('aria-hidden', 'true'); IM.appendChild(PI); d.body.appendChild(IM); A.pp(IM); E.setAttribute('role', 'group');
    H.setAttribute('aria-hidden', 'true');
    st0.it.forEach(function (o, j) { if (PRE[o.k] == null) { PRE[o.k] = j; PAR[o.k] = 0; } PAR[o.k]++; });
    function langue() { return DA[window.ZLG] ? window.ZLG : 'fr'; }
    function nomEp(k) { var t = NO[langue()]; if (t) return t[k]; t = A.nom(k); return A.ord(t.charAt(0).toUpperCase() + t.slice(1)); }
    function an(j) { return String((D[st0.it[j].i] || {}).y || '').replace(/^-/, '\u2212'); }
    function nomDe(j) { var q = window.__zst(), c = q.cap && q.cap[q.it[j].i]; return c ? c[1] : ''; }
    function dates(k) { var b = BD[k], m = DA[langue()], g = function (v) { return (v < 0 ? '\u2212' : '') + Math.abs(v); }; return !b[0] ? m[0].replace('#', g(b[1])) : !b[1] ? m[2].replace('#', g(b[0])) : m[1].replace('#', g(b[0])).replace('%', g(b[1])); }
    st0.k.forEach(function (_, k) {
      var a = el('p', 'vt-w'), b = el('p', 'vt-w'), q = el('button', 'vt-n');
      H.appendChild(a); V.appendChild(b); LG.appendChild(q); MH.push(a); MV.push(b); NX.push(q); q.type = 'button'; q.onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 400) { vaEpoque(k); ouvre(false); } };
    });
    /* n : le titre, dans la même lettre que les noms ; au téléphone, il tient leur place à l'ouverture */
    MH.push(H.appendChild(el('p', 'vt-w'))); MV.push(V.appendChild(el('p', 'vt-w')));
    /* la création, sur l'image qui les réunit toutes (creations.js) : son rang, sa largeur, sa hauteur ; une date sans œuvre garde son année seule */
    var RC = Object.keys(CR.o); function image(o) { var f = (o.e || '').replace(/\.\w+$/, ''), q = f && CR.o[f]; return q ? [RC.indexOf(f), q[0] / CR.e, q[1] / CR.e] : null; }
    st0.it.forEach(function (o, j) {
      var b = el('button', 'vt-j'), y = an(j), i = image(o); b.type = 'button'; b.setAttribute('aria-label', y + (nomDe(j) ? ', ' + nomDe(j) : '')); b._g = el('small'); b._n = el('b'); b._g.textContent = y; b._n.innerHTML = y.replace('\u2212', '<s>\u2212</s>'); if (i) { b._i = el('i'); b._t = i; b.appendChild(b._i); } b.appendChild(b._g); b.appendChild(b._n); Y.appendChild(b); OB.push(b); b._e = b._o = 0;
      b.onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 400) vaOeuvre(j); };
    });
    var FP = el('button', 'vt-f p'), FN = el('button', 'vt-f n'); [[FP, -1, 'Années précédentes'], [FN, 1, 'Années suivantes']].forEach(function (a) { a[0].type = 'button'; a[0].setAttribute('aria-label', a[2]); a[0].onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 400) page(a[1]); }; R.appendChild(a[0]); });
    if (RC.length) { var IC = new Image(); IC.onload = function () { E.classList.add('cr'); }; IC.src = 'a/creations.webp?v=4'; }
    /* le nom n'apparaît que lorsque sa lettre est là */
    (function () { var ok = function () { if (!pret) { pret = true; ck = ''; } }; if (d.fonts && d.fonts.load) d.fonts.load('50px "Fil romain"', 'AE').then(ok, ok); else ok(); setTimeout(ok, 5000); })();
    /* le nom monte la première fois que le bandeau est sous les yeux */
    if (window.IntersectionObserver) { var io = new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { vu = true; io.disconnect(); } }, { threshold: .5 }); io.observe(K); setTimeout(function () { vu = true; }, 9000); } else vu = true;

    /* ——— où l'on est ——— */
    function epo(z) { var q = window.__zst(), k = 0; while (k < n - 1 && z >= q.k[k + 1].z - .3) k++; return k; }
    /* le rang de l'œuvre où l'on est ; devant le titre d'une époque, le fil est déjà rangé sur sa première année */
    function rang(z) {
      var q = window.__zst(), it = q.it, j, e; if (z <= it[0].z) return 0;
      for (j = 0; j < NP - 1; j++) if (z < it[j + 1].z) { e = it[j + 1].k !== it[j].k ? Math.min(it[j + 1].z, q.k[it[j + 1].k].z) : it[j + 1].z; return j + cl((z - it[j].z) / Math.max(.01, e - it[j].z), 0, 1); }
      return NP - 1;
    }
    /* l'œuvre la plus proche ; d'une époque à l'autre, elle change en même temps que le nom */
    function ici(z) { var it = window.__zst().it, r = rang(z), j = Math.floor(r); return j < NP - 1 && it[j + 1].k !== it[j].k ? epo(z) > it[j].k ? j + 1 : j : Math.round(r); }
    function vaEpoque(k) { var q = window.__zst(); if (!q.k[k]) return; tn = { j: PRE[k], k: k, z: q.k[k].z + .02, y: q.z, t: t0 }; A.va(tn.z); }
    function vaOeuvre(j) { var q = window.__zst(), o = q.it[j]; if (!o) return; tn = { j: j, k: o.k, z: o.z, y: q.z, t: t0 }; A.va(o.z); }
    /* une flèche tourne la page : la suite des années de l'époque, puis l'époque d'après */
    function page(v) {
      var j = Math.round(tn ? tn.j : va), k = st0.it[j].k, a = PRE[k], z = a + PAR[k] - 1, p = Math.max(1, N - 2), t;
      if (v > 0) { t = j + p; if (t > z) { if (k < n - 1) vaEpoque(k + 1); else vaOeuvre(NP - 1); } else vaOeuvre(t); }
      else if (j > a) vaOeuvre(Math.max(a, j - p)); else if (k) vaOeuvre(Math.max(PRE[k - 1], a - p)); else vaOeuvre(0);
    }
    function vers(v, c, tau) { return MO ? c : v + (c - v) * (1 - Math.exp(-dt / tau)); }
    function ligne(e) { var q = el('s', 'vt-s'); e.appendChild(q); var y = q.getBoundingClientRect().bottom - e.getBoundingClientRect().top; e.removeChild(q); return y; }      // la ligne de base d'un mot, depuis le haut de sa boîte
    function larg(e) { return e.getBoundingClientRect().width; }
    function pose1(e, x, y) { e.style.left = x.toFixed(2) + 'px'; e.style.top = y.toFixed(2) + 'px'; }

    /* ——— la liste des dix époques : la main posée sur le nom, un toucher, ou la touche Entrée ——— */
    function ouvre(v) { clearTimeout(tO); if (v === ouv) return; ouv = v; zO = null; lo = v && doigt ? cl((NX[cu] ? NX[cu]._x : 0) - W * .3, 0, lm) : 0; glisse(); E.classList.toggle('ls', v); BB.classList.toggle('lsv', v); Q.setAttribute('aria-expanded', v); }
    function bientot(v, ms) { clearTimeout(tO); tO = setTimeout(function () { ouvre(v); }, ms); }
    function glisse() { LG.style.transform = 'translate3d(' + (-lo).toFixed(1) + 'px,0,0)'; }
    Q.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') bientot(true, 90); }); Q.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') bientot(false, 420); });
    Q.addEventListener('click', function (e) { e.stopPropagation(); if (e.detail && matchMedia('(hover:hover)').matches && !doigt) ouvre(true); else ouvre(!ouv); });
    K.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && ouv) clearTimeout(tO); }); K.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && ouv) bientot(false, 420); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ouv) ouvre(false); });

    /* ——— la mise en place ——— */
    function cle() { return [innerWidth, innerHeight, K.clientWidth, langue(), pret, devicePixelRatio, d.fonts ? d.fonts.status : ''].join('|'); }
    /* la place du titre, et la hauteur que le nom de l'époque demande au-dessus du verre ; w1 : la largeur du titre à 100 pixels. Au téléphone, le titre se tient au-dessus du verre dès que la période est là */
    function gauche(t, b, w1) {
      var L = K.clientWidth; doigt = t; BA = t ? 0 : ESS; tel = t || BA === 1; W = L; [1, 2, 3].forEach(function (i) { de.classList.toggle('ba' + i, BA === i); }); de.classList.toggle('lam', t || BA > 0); de.classList.toggle('tl', tel); K.style.marginTop = '';
      if (BA) return essai(L);
      s = t ? cl(Math.min(innerHeight / 763, L / 416), .8, 1.1) : cl(Math.min(innerHeight / 1262, L / 1100), .62, 1.12); GA = t ? 16 : Math.round(36 * Math.max(.7, Math.min(1, L / 1100)));
      de.classList.toggle('tl', t); BB.style.paddingBottom = t ? Math.round(31 * s) + 'px' : '';
      return t ? { x: GA, corps: 10, haut: Math.round(31 * s) } : { x: GA, corps: Math.min(38 * s, 32 * L / w1), haut: 0 };
    }
    /* les trois essais : la mesure, la hauteur du verre, la place gardée sous lui */
    function essai(L) {
      s = cl(Math.min(innerHeight / 1000, L / 1060), .8, 1.12); GA = Math.round((BA === 1 ? 54 : BA === 2 ? 58 : 34) * cl(L / 1060, .7, 1.1));
      HK = Math.round((BA === 1 ? 68 : BA === 2 ? 74 : 60) * s); if (BA === 2) K.style.marginTop = -Math.round(HK / 2) + 'px';
      BB.style.paddingTop = BA === 3 ? Math.round(20 * s) + 'px' : '0px'; BB.style.paddingBottom = Math.round((BA === 1 ? 32 : BA === 2 ? 48 : 26) * s) + 'px';
      return { x: GA, corps: 10, haut: BA === 1 ? Math.round(36 * s) : 0 };
    }
    var TA = null, NA = null;
    function mots2() {
      var i, f = (BA === 2 ? 23 : 18.6) * s, w = 0, y, kr = K.getBoundingClientRect(), br = BB.getBoundingClientRect(), sc = 1;
      if (!TA) { TA = el('p', 'vt-a'); NA = el('p', 'vt-a'); BB.insertBefore(TA, Q); BB.insertBefore(NA, Q); }
      a2(TA, A.titre()); [TA, NA].forEach(function (e) { e.style.fontSize = f.toFixed(2) + 'px'; });
      for (i = 0; i < n; i++) { a2(NA, nomEp(i)); HA[i] = 0; w = Math.max(w, Math.min(BA === 3 ? larg(TA) * 1.1 : 1e4, larg(NA) - AT * f)); } NA._m = w;
      y = BA === 2 ? kr.bottom - br.top + 14 * s + f * CAP : kr.top - br.top + HK / 2 + f * CAP / 2; [TA, NA].forEach(function (e) { e.style.top = (y - ligne(e)).toFixed(2) + 'px'; }); TA.style.left = (kr.left - br.left + GA).toFixed(2) + 'px';
      if (BA === 3) { L0 = GA + larg(TA) + 44 * s; WR = W - GA - w - 44 * s; } NA._y = y - (kr.top - br.top); NA._f = f; nom2();
    }
    function nom2() {
      if (!NA || cu < 0) return; var i = Math.min(cu, n - 1), w, x; a2(NA, nomEp(i)); NA.style.fontSize = NA._f.toFixed(2) + 'px'; w = larg(NA) - AT * NA._f; if (w > NA._m + .5) { NA.style.fontSize = (NA._f * NA._m / w).toFixed(2) + 'px'; w = NA._m; } NA.style.top = '0'; NA.style.top = (NA._y + K.getBoundingClientRect().top - BB.getBoundingClientRect().top - ligne(NA) - (NA._f - parseFloat(NA.style.fontSize)) * CAP / 2 * (BA === 3)).toFixed(2) + 'px'; x = W - GA - w; NA.style.left = (x + K.getBoundingClientRect().left - BB.getBoundingClientRect().left).toFixed(2) + 'px';
      BX[cu] = [x, w, 9 * s + NA._f * CAP - NA._y, NA._y];
    }
    function plaque() { ck = ''; if (BA) return HK; HK = Math.round(tel ? 60 * s : 22 + 50 * s); return HK; }
    function pose() {
      var c = cle(), kr, br, tb, k, j, q, e, w, f, x, y, z, m, b, h; if (c === ck || K.offsetParent === null) return; ck = c; off = null; W = K.clientWidth; kr = K.getBoundingClientRect(); br = BB.getBoundingClientRect();
      tb = A.titreBoite().right - kr.left; L0 = GA; WR = W - GA; if (BA > 1) mots2(); yB = HK - (BA === 1 ? 10.5 * s : BA === 2 ? 14 * s : BA === 3 ? 10 * s : tel ? 8.4 * s : 5 + 6 * s); yL = HK * .5 + 9 * s;
      /* le nom de l'époque, à droite, sur la ligne du titre et à la hauteur de ses capitales ; au téléphone, au milieu et seul, le tiers du bas de ses lettres derrière le verre ; l'arête passe sous la barre du E, du F et du H, qu'elle effacerait */
      h = kr.top - br.top + .7 + 60; H.style.left = (kr.left - br.left).toFixed(2) + 'px'; H.style.width = kr.width.toFixed(2) + 'px'; H.style.top = '-60px'; H.style.height = h.toFixed(2) + 'px'; V.style.setProperty('--vf', (tel ? 1.15 : cl(1.7 * s, 1.2, 1.9)).toFixed(2) + 'px');
      var sin = langue() === 'zh', ti = TI.parentNode, F = parseFloat(getComputedStyle(ti).fontSize), cx = bords.x || (bords.x = el('canvas').getContext('2d'));      // un caractère chinois emplit presque son corps et descend sous la ligne : son pied se pose là où se posent les capitales
      cx.font = '400 100px ' + CAS; m = F * (sin ? .9 : cx.measureText('E').actualBoundingBoxAscent / 100);
      bq = tel ? 6 * s : ti.lastChild.getBoundingClientRect().top - kr.top; z = tel ? W - 2 * GA - 14 : W - GA - tb - 56 * s; if (tel) m = (BA ? 34 : 25.5) * s * CAP; if (BA === 1) bq = 8 * s;      // bq : la ligne du titre, sous l'arête du verre
      for (k = 0; k <= n; k++) {
        x = k < n ? nomEp(k) : A.titre(); a2(MH[k], x); a2(MV[k], x); y = m; f = y / (sin ? .9 : CAP); MH[k].style.fontSize = f.toFixed(2) + 'px'; q = bords(MH[k].textContent, f); w = larg(MH[k]) - (tel ? AT : AP) * f - q[1]; if (w > z) { f *= z / w; y *= z / w; q[0] *= z / w; w = z; } MH[k].style.fontSize = MV[k].style.fontSize = f.toFixed(2) + 'px';
        x = tel ? (W - w - q[0]) / 2 : W - GA - w; b = ligne(MH[k]); pose1(MH[k], x, h + bq - b); pose1(MV[k], x, bq - b); HA[k] = y * 1.36 - bq + 3; if (BA < 2) BX[k] = [x, w, y * 1.3 - bq, bq];
      }
      /* le fil du temps, d'un bord à l'autre : un même pas ; chaque création, et son année dessous, sur le même axe ; une date sans œuvre met son année à la place de la création. La première est à l'aplomb du titre, la dernière à celui du nom de l'époque */
      f = BA ? Math.max(9.6, 10.8 * s) : tel ? Math.max(9.2, 9.9 * s) : 9 + 5 * s; var ta = BA ? cl((BA === 3 ? .98 : 1.1) * s, .8, 1.2) : tel ? cl(1.06 * s, .84, 1.16) : cl(.35 + .65 * s, .7, 1.06), cw = 0, L1, yJ = BA ? yB - f * .7 - 5.5 * s - 12 * ta : tel ? 27.4 * s : yB - f * .65 - 6 * s - 12 * ta;
      for (j = 0; j < NP; j++) { q = OB[j]; z = q._i ? 1 : 1.22; q._g.style.fontSize = (f * z).toFixed(2) + 'px'; q._n.style.fontSize = (f * 1.16 * z).toFixed(2) + 'px'; q._l = larg(q._n); if (j) cw = Math.max(cw, q._l); }
      L1 = WR - L0 - cw; N = BA === 1 ? 1 + 2 * Math.round(L1 / (184 * s)) : BA ? Math.max(3, 1 + Math.round(L1 / (90 * s))) : tel ? Math.max(5, 1 + 2 * Math.round(L1 / (164 * s))) : Math.max(4, 1 + Math.round(L1 / Math.max(86, 6 + 88 * s))); P = L1 / (N - 1); y = Math.round(Math.max(bq, 0) + 2);
      for (j = 0; j < NP; j++) {
        q = OB[j]; X[j] = j * P; q.style.left = (L0 + X[j] + cw / 2 - P / 2).toFixed(2) + 'px'; q.style.width = P.toFixed(2) + 'px'; q.style.top = y + 'px'; q.style.height = (HK - y) + 'px';
        w = q._l; if (w > P * .84) { q._n.style.fontSize = (f * 1.16 * P * .84 / w).toFixed(2) + 'px'; q._g.style.fontSize = (f * P * .78 / larg(q._g)).toFixed(2) + 'px'; w = larg(q._n); } b = q._i ? yB : yJ + f * .4; x = j && j < NP - 1 ? 0 : Math.max(0, (w - cw) / 2) * (j ? -1 : 1); [q._g, q._n].forEach(function (e) { pose1(e, (P - larg(e)) / 2 + x, b - y - ligne(e)); });
        if (q._i) { w = x; x = q._t; z = CR.c; q._i.style.cssText = 'width:' + (x[1] * ta).toFixed(2) + 'px;height:' + (x[2] * ta).toFixed(2) + 'px;background-size:' + (CR.t[0] / CR.e * ta).toFixed(2) + 'px ' + (CR.t[1] / CR.e * ta).toFixed(2) + 'px;background-position:' + (-(x[0] % CR.n * z[0] + Math.floor((z[0] - x[1] * CR.e) / 2)) / CR.e * ta).toFixed(2) + 'px ' + (-(Math.floor(x[0] / CR.n) * z[1] + Math.floor((z[1] - x[2] * CR.e) / 2)) / CR.e * ta).toFixed(2) + 'px'; pose1(q._i, (P - x[1] * ta) / 2 + w, yJ - y - x[2] * ta / 2); q._x = null; }
      }
      /* la place de l'année où l'on est avance dans le verre avec le voyage : au bord gauche au départ, au bord droit à l'arrivée. OC : le fil sous la main ; OF : au repos, toujours rangé sur une année.
         Au téléphone, elle se tient au milieu, sous le nom de l'époque ; aux deux bouts du voyage le fil s'arrête, et le verre reste plein */
      z = (N - 1) / 2; for (j = 0; j < NP; j++) { OC[j] = tel ? P * (j < 2 * z ? j / 2 : j > NP - N ? NP - N - (NP - 1 - j) / 2 : j - z) : X[j] * (1 - L1 / X[NP - 1]); OF[j] = X[tel ? cl(j - z, 0, NP - N) : Math.round(OC[j] / P)]; }
      [FP, FN].forEach(function (e) { e.style.display = doigt ? 'none' : ''; e.style.top = (yJ - 17).toFixed(1) + 'px'; e.style.height = '34px'; }); q = BA === 3 ? 19 * s : BA ? GA - 26 * s : GA - Math.max(GA * .45, 13); FP.style.left = (L0 - q - 17).toFixed(1) + 'px'; FN.style.left = (WR + q - 17).toFixed(1) + 'px';
      /* la liste des dix : d'un bord à l'autre ; au téléphone elle glisse sous le doigt */
      var A0 = BA === 3 ? GA : L0, A1 = BA === 3 ? W - GA : WR;      // ?ba=3 : la liste prend toute la ligne, le titre et le nom s'effacent devant elle
      x = 0; y = BA ? 12.4 * s : tel ? 11.6 * s : 10.6 + 6.4 * s; NX.forEach(function (e, i) { a2(e, nomEp(i)); }); for (b = 0; b < 2; b++) { w = 0; NX.forEach(function (e) { e.style.fontSize = y.toFixed(2) + 'px'; w += larg(e); }); if (doigt || w + 9 * 15 <= A1 - A0) break; y *= (A1 - A0 - 9 * 15) / w; }
      z = doigt ? 22 : (A1 - A0 - w) / 9; NX.forEach(function (e) { w = larg(e); e._x = x; e._l = w; e.style.left = (A0 + x).toFixed(2) + 'px'; aplomb(e); x += w + z; }); lm = doigt ? Math.max(0, x - z - (WR - L0)) : 0; lo = cl(lo, 0, lm); glisse(); LI.classList.toggle('gl', lm > 0);
      if (tel) { x = LB.firstChild; b = LB.lastChild; LB.lang = langue(); x.textContent = doigt ? A.mots().tel : ''; if (BA) LB.className = 'vt-b o1'; b.textContent = A.titre(); x.style.fontSize = (15.6 * s).toFixed(2) + 'px'; b.style.fontSize = Math.max(8.6, (BA ? 10.5 : 9.5) * s).toFixed(2) + 'px'; LB.style.top = (kr.bottom - br.top + 22.5 * s).toFixed(1) + 'px'; [x, b].forEach(function (e) { e.style.top = '0'; e.style.top = (-ligne(e)).toFixed(2) + 'px'; }); }
      cible(); pilule(); encreTitre(); encreNom();
    }
    /* le blanc que la première et la dernière lettre d'un nom gardent à leurs côtés */
    function bords(t, f) { var x = bords.x || (bords.x = el('canvas').getContext('2d')), a, b; x.font = '400 ' + f.toFixed(2) + 'px ' + ROM; a = x.measureText(t.charAt(0).toUpperCase()); b = x.measureText(t.slice(-1).toUpperCase()); return [-a.actualBoundingBoxLeft, b.width - b.actualBoundingBoxRight]; }
    function a2(e, t) { if (e._t !== t) { e._t = t; e.innerHTML = t; } }
    /* la zone que l'on touche : le nom tout entier, au-dessus du verre et au travers */
    function cible() {
      if (cu < 0 || !BX[cu]) return; var b = BX[cu], kr = K.getBoundingClientRect(), br = BB.getBoundingClientRect(), p = tel ? 4 : 10 * s;
      Q.style.left = (kr.left - br.left + b[0] - p).toFixed(1) + 'px'; Q.style.width = (b[1] + 2 * p).toFixed(1) + 'px';
      Q.style.top = (kr.top - br.top - b[2]).toFixed(1) + 'px'; Q.style.height = (b[2] + Math.min(b[3] + 3, HK * .4)).toFixed(1) + 'px'; if (BA > 1) Q.style.height = (NA._f * CAP + 18 * s).toFixed(1) + 'px'; Q.setAttribute('aria-label', MH[cu].textContent + (cu < n ? ', ' + dates(cu) : ''));
    }
    function pres(o) { var b = 0, e = 1e9, j, r; for (j = 0; j < NP; j++) { r = Math.abs(OC[j] - o); if (r < e - .5) { e = r; b = j; } } return b; }
    function montre(k) {
      var o = cu; if (o >= 0) { MH[o].classList.remove('la'); MV[o].classList.remove('la'); if (o < n) NX[o].classList.remove('la'); } cu = k; MH[k].classList.add('la'); MV[k].classList.add('la'); if (k < n) NX[k].classList.add('la'); mt = ''; LB.className = 'vt-b o' + (k < n || BA ? 1 : 0); if (BA > 1) nom2(); cible(); if (ck) encreNom();
      /* dans la liste, l'époque où l'on est change de lettre : on la repose sur la même ligne que les autres */
      [o, k].forEach(function (i) { if (i >= 0 && i < n) aplomb(NX[i]); });
    }
    function aplomb(e) { e.style.top = (yL - ligne(e)).toFixed(2) + 'px'; }

    /* ——— derrière le verre : le titre et le nom, recopiés lettre à lettre là où la page les a posés, que verre.js brise et adoucit ——— */
    function encre(cv, e, dx, dy) {
      var x = cv.getContext('2d'), kr = K.getBoundingClientRect(), g = d.createRange(), w = Math.round(W * DB), h = Math.round((HK + MH0) * DB); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } else x.clearRect(0, 0, w, h);
      x.fillStyle = '#000'; x.textBaseline = 'alphabetic';
      (function va(n) {
        [].slice.call(n.childNodes).forEach(function (c) {
          if (c.nodeType === 1) return va(c); if (c.nodeType !== 3 || !c.data) return; var cs = getComputedStyle(n), q = el('s', 'vt-s'), t = cs.textTransform === 'uppercase' ? c.data.toLocaleUpperCase(langue()) : c.data, y, j, r; n.insertBefore(q, c); y = q.getBoundingClientRect().bottom - kr.top + dy; n.removeChild(q);
          x.font = cs.fontWeight + ' ' + (parseFloat(cs.fontSize) * DB).toFixed(2) + 'px ' + cs.fontFamily; if (t.length !== c.data.length) t = c.data;
          for (j = 0; j < t.length; j++) { if (t[j] === ' ') continue; g.setStart(c, j); g.setEnd(c, j + 1); r = g.getBoundingClientRect(); x.fillText(t[j], (r.left - kr.left + dx) * DB, (y + MH0) * DB); }
        });
      })(e);
    }
    function encreTitre() { if (!VB || VB.mort()) return; DB = Math.min(3, Math.max(1, devicePixelRatio || 1)); CL.width = Math.round(W * DB); CL.height = Math.round(HK * DB); CL.style.width = (CL.width / DB) + 'px'; CL.style.height = (CL.height / DB) + 'px'; if (tel) IT.width = IT.height = 4; else encre(IT, TI.parentNode, 0, 0); VB.titre(IT); }
    function encreNom() { if (!VB || VB.mort() || cu < 0 || !pret) return; var e = MH[cu], t = e.style.transform; e.style.transform = 'none'; encre(IN, e, 0, 0); e.style.transform = t; VB.nom(IN); mt = ''; }
    /* où il y a de l'encre à peindre : le titre et le nom */
    function zones(q) { var t = TI.getBoundingClientRect(), k = K.getBoundingClientRect(), b = BX[cu], r = [Math.max(b[0] - 8, 0), 0, b[0] + b[1] + 12, cl(b[3] + q + Math.abs(b[3]) * .5 + 10, 1, HK)]; return tel ? [r] : [[t.left - k.left - 6, 0, t.right - k.left + 6, Math.min(HK, t.bottom - k.top + 4)], r]; }
    /* le nom à sa hauteur ; ce qui est passé derrière le verre s'efface en descendant */
    function descend() {
      if (BA > 1) { if (NA) NA.style.opacity = (1 - sm(0, .75, pN)).toFixed(3); return; }
      var q = (pN * pN * pN * HA[cu]).toFixed(2), f = 1 - sm(.25, .8, pN); if (mt === q) return; mt = q; MH[cu].style.transform = 'translate3d(0,' + q + 'px,0)';
      if (VB && !VB.mort()) { VB.tire({ D: DB, K: parseFloat(getComputedStyle(K).borderTopLeftRadius) || 0, M: MH0, O: +q, F: f * .92, G: tel ? .34 : .65 + .35 * s, Y: Math.max(bq, 4), H: (tel ? .8 : 1.5) * s, Z: tel ? bq + 4 * s : 1e3, R: zones(+q), U: BLEU ? EN[1] : [.53, .40, .20], W: EN[1] }); if (!GL._ve) { GL._ve = 1; GL.classList.add('ve'); } return; }
      if (GL && GL._ve) { GL._ve = 0; GL.classList.remove('ve'); } MV[cu].style.transform = 'translate3d(0,' + q + 'px,0) scale(1.004,1.03)'; MV[cu].style.opacity = f.toFixed(3);
    }

    /* ——— la lentille des deux actions : sous celle que la main désigne ; au repos, sous « Voir en immersion ». Son bord de tête part le premier, l'autre le rejoint ——— */
    var su = null, pe = '', PX = null, PV = null, pk = '', ap = 0, apv = 0, HR = null, hK = 0, hote = null, vk = 0, LZ = 0, LV = 0, glis = false, iv = false, VO = 0, SE = false;
    function pilule() {
      var L = [].filter.call(IM.querySelectorAll('button'), function (b) { return b.offsetWidth; }), z = L.filter(function (b) { return b.classList.contains('zap'); })[0], b = L.indexOf(su) >= 0 ? su : z || L.filter(function (b) { return b.classList.contains('zim'); })[0] || L[0]; if (!b) return;
      SE = L.length < 2; IM.classList.toggle('se', SE); /* 30 décembre, Laura-Rachel : « Pas la peine de mettre une double vitre » : une action seule n'a qu'un verre ; il garde de la lentille ce qui rend le mot lisible sur un fond sombre (P = C) */
      var r = b.getBoundingClientRect(), o = IM.getBoundingClientRect(), x = r.left - o.left, k = ''; L.forEach(function (e) { var q = e.getBoundingClientRect(); k += '<span class="bd-c" style="left:' + (q.left - o.left).toFixed(2) + 'px;width:' + q.width.toFixed(2) + 'px">' + e.innerHTML + '</span>'; }); if (PT._t !== k) { PT._t = k; PT.innerHTML = k; }
      PV = [x, x + r.width]; if (!PX) PX = PV.slice(); HR = null;
    }
    function lentille() {
      if (!PV) return; var v = PV[0] + PV[1] > PX[0] + PX[1] ? 1 : 0, q; PX[v] = vers(PX[v], PV[v], 95); PX[1 - v] = vers(PX[1 - v], PV[1 - v], 165); [0, 1].forEach(function (i) { if (Math.abs(PX[i] - PV[i]) < .06) PX[i] = PV[i]; });
      ap = vers(ap, apv, 70); if (Math.abs(ap - apv) < .01) ap = apv; q = PX[0].toFixed(2) + ',' + PX[1].toFixed(2); if (q === pk) return; pk = q;
      PI.style.width = (PX[1] - PX[0]).toFixed(2) + 'px'; PI.style.transform = 'translateX(' + PX[0].toFixed(2) + 'px)'; PT.style.transform = 'translateX(' + (-PX[0]).toFixed(2) + 'px)';
    }
    IM.addEventListener('pointerdown', function () { apv = 1; }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (e) { IM.addEventListener(e, function () { apv = 0; }); });
    /* le verre des actions, celui de « Sortir » en immersion et celui de « Fermer » devant une œuvre : la même toile passe de l'un à l'autre. Appelé par decors.js à chaque image, le paysage à peine peint */
    /* ?ba=2 : le verre du bas dans le même cristal que « Voir en immersion ». Il se tient à cheval sur le bord du paysage : le sable, l'eau, les pierres s'y courbent, et le papier dessous */
    var CS = null, VS = null, sk = 0, SR = null;
    function socleCristal(cv, L, st, LS, HS) {
      if (!VS) { CS = el('canvas', 'bd-v vt-k'); VS = ZV.capsule(CS); if (!VS) return; K.insertBefore(CS, K.firstChild); }
      if (!SR || k0() !== SR.k) { var r = K.getBoundingClientRect(); if (!r.width) return; SR = { k: k0(), x: r.left, y: r.top, w: r.width, h: r.height }; }
      var D = Math.min(2, Math.max(1, devicePixelRatio || 1)), m = { x: Math.floor(SR.x - 24), y: Math.floor(SR.y - 14) }; m.w = Math.ceil(SR.x + SR.w + 24) - m.x; m.h = Math.ceil(SR.y + SR.h + 36) - m.y;
      CS.style.left = (m.x - SR.x) + 'px'; CS.style.top = (m.y - SR.y) + 'px'; CS.style.width = m.w + 'px'; CS.style.height = m.h + 'px';
      var N = sm(NUIT - .45, NUIT + .45, st.z) * 0, cx = SR.x - m.x + SR.w / 2, cy = SR.y - m.y + SR.h / 2;
      VS.tire(cv, L, st.it, m, LS, HS, D, { k: ck + m.y, C: [cx, cy, SR.w / 2, SR.h / 2], P: [-900, cy, 10, 10], L: [-.45, -.9], N: N, V: [.985, .97, .935, .25], papier: '#ECE5D6' });
      if (VS.la()) K.classList.add('ve');
    }
    function k0() { return ck + '|' + HK + '|' + BB.offsetHeight; }
    if (VH) de.classList.add('vtgl'); if (VH) window.ZAPRES = function (cv, L, st, LS, HS) {
      var i = de.classList.contains('imm'), f = de.classList.contains('oeo'), h = f ? d.querySelector('button.oex') : i ? d.querySelector('button.zso') : IM, r, k = ++vk, D, m, N, b, l, w; if (!h) return;
      if (VH.mort()) { if (hote) hote.classList.remove('ve'); hote = null; window.ZAPRES = null; de.classList.remove('vtgl'); return; }
      if (h !== hote) { if (hote) hote.classList.remove('ve'); glis = !!hote && i === iv && !MO; iv = i; h.insertBefore(CV, h.firstChild); hote = h; HR = null; }
      if (!HR || k - hK > 20) { r = h.getBoundingClientRect(); hK = k; if (!r.width) { HR = null; return; } HR = r; }
      /* devant une œuvre, la toile garde la place des deux actions : le verre se resserre autour de « Fermer » et se rouvre ensuite, sans attendre que le paysage soit repeint */
      r = HR; w = r.width; if (!f && !i) LZ = w; l = Math.max(w, i ? 200 : f ? LZ : 0); LV = glis ? vers(LV, w, 105) : w; if (Math.abs(LV - w) < .4) { LV = w; glis = false; }
      VO = MO ? +f : vers(VO, +f, 150); if (Math.abs(VO - f) < .01) VO = +f;
      if (BA === 2) socleCristal(cv, L, st, LS, HS);
      var tel = innerWidth <= 760; D = Math.min(3, Math.max(1, devicePixelRatio || 1)); m = { x: Math.floor(r.right - l - 24), y: Math.max(0, Math.floor(r.top - 14)) }; m.w = Math.min(LS, Math.ceil(r.right + 24)) - m.x; m.h = Math.ceil(r.bottom + 36) - m.y;
      b = m.x + ',' + (r.left - m.x).toFixed(2) + ',' + m.w; if (CV._p !== b + i) { CV._p = b + i; CV.style.left = (m.x - r.left).toFixed(3) + 'px'; CV.style.top = (m.y - r.top).toFixed(3) + 'px'; CV.style.width = m.w + 'px'; CV.style.height = m.h + 'px'; }
      N = sm(NUIT - .45, NUIT + .45, st.z);/* 29 déc. : la nuit suit sa place dans le voyage, comme le reste */
      b = r.height / 2 - (tel ? 4 : r.height > 53 ? 6 : 5) - .9 * ap; var c0 = r.left - m.x, cy = r.top - m.y + r.height / 2, P = i || f || !PX ? [-500, cy, 10, 10] : SE ? [c0 + w - LV / 2, cy, LV / 2, r.height / 2] : [c0 + (PX[0] + PX[1]) / 2, cy, (PX[1] - PX[0]) / 2 - 1.3 * ap, b], V = VO ? ((window.ZPAY && window.ZPAY.br) || '236,229,214').split(',').map(function (v) { return v / 255; }).concat(.85 * VO) : [0, 0, 0, 0];
      var re = VH.tire(cv, L, st.it, m, LS, HS, D, { k: [P.map(function (v) { return v.toFixed(2); }), N.toFixed(3), LV.toFixed(2), +SE, V.map(function (v) { return v.toFixed(3); }), i, f].join(), C: [c0 + w - LV / 2, cy, LV / 2, r.height / 2], P: P, L: [-.45, -.9], N: N, V: V });
      if (VH.la() && !h.classList.contains('ve')) h.classList.add('ve'); return re;
    };
    IM.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse') return; var b = e.target.closest && e.target.closest('button'); if (b && b !== su) { su = b; pilule(); } }); IM.addEventListener('pointerleave', function () { if (su) { su = null; pilule(); } });
    IM.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { su = e.target; pilule(); } }); IM.addEventListener('focusout', function () { su = null; pilule(); });
    if (window.ResizeObserver) new ResizeObserver(function () { pilule(); }).observe(IM); addEventListener('resize', function () { HR = null; });

    /* ——— à chaque image ——— */
    function la(q, x) { var u = tel ? .2 : .36, a = cl((x - L0 + P * (u + .04)) / (P * u), 0, 1), b = cl((L0 + (N - .96 + u) * P - x) / (P * u), 0, 1), m = Math.min(a, b), o = Math.min(m, vers(q._o, m < 1 ? 0 : 1, m < 1 ? 60 : 90)); return q._o = o < .01 ? 0 : o > .99 ? 1 : o; }
    function mot(e, o) { o = o.toFixed(2); if (e._v !== o) { e._v = o; e.style.opacity = o; e.style.visibility = o > 0 ? 'visible' : 'hidden'; } }
    function suit(st) {
      var j, q, x, o, e, c, v;
      /* la place du verre d'en haut, relue de temps en temps : aucune œuvre ne s'arrête derrière lui (temps.js) */
      if (t0 - tP > 400) { tP = t0; q = IM.getBoundingClientRect(); if (q.width) window.ZPLA = [q.left - 12, q.bottom + (tel ? 8 : 14)]; }
      q = de.className + (IM.querySelector('.zap') ? '!' : ''); if (q !== pe) { pe = q; pilule(); }
      /* lâché ou touché, le fil attend le paysage là où on l'a mené ; s'il s'arrête en route, il le rejoint */
      if (tn) { if (Math.abs(st.z - tn.y) > .002) { tn.y = st.z; tn.t = t0; } if (Math.abs(st.z - tn.z) < .1 || t0 - tn.t > 700) tn = null; }
      v = dr && dr.on && !ouv ? pres(dr.o) : tn ? tn.j : ici(st.z); va = v; x = dr && dr.on && !ouv ? dr.o : OF[v]; if (off === null || dr && dr.on) off = x; else { off = vers(off, x, 130); if (Math.abs(off - x) < .05) off = x; }
      c = dr && dr.on && !ouv ? st0.it[v].k : tn ? tn.k : doigt && st.z < st.k[0].z - .3 ? n : epo(st.z);
      /* le nom de l'époque : l'ancien descend derrière le verre, d'un bloc ; alors seulement le nouveau en monte */
      if (cu < 0) montre(c); else if (c !== cu) { pN = MO ? 1 : Math.min(1, pN + dt / 380); if (pN === 1) montre(c); } else if (pN && vu && pret) { pN = MO ? 0 : Math.max(0, pN - dt / 1050); }
      if (ck === '') return pose();
      descend();
      q = 'translate3d(' + (-off).toFixed(2) + 'px,0,0)'; if (Y._t !== q) { Y._t = q; Y.style.transform = q; }
      /* au téléphone, la liste se referme quand on repart dans le paysage */
      if (ouv && doigt) { if (zO === null) { if (Math.abs(st.z - zp) < .002) zO = st.z; } else if (Math.abs(st.z - zO) > 1.5) ouvre(false); } zp = st.z;
      /* une année entière est là, ou n'y est pas : elle arrive et s'en va d'un souffle, jamais coupée ; celle où l'on est passe à l'encre, l'or parti avant que l'encre n'arrive */
      for (j = 0; j < NP; j++) { q = OB[j]; o = la(q, X[j] + L0 - off); mot(q, o); if (o || q._e) { e = q._e = o ? vers(q._e, j === v ? 1 : 0, 80) : 0; mot(q._g, 1 - sm(.5, .7, e)); mot(q._n, sm(.72, .92, e)); if (q._i) { x = sm(0, 1, e); if (q._x !== x) { q._x = x; q._i.style.transform = !x ? '' : tel ? 'scale(' + (1 + .08 * x).toFixed(3) + ')' : 'translateY(' + (-2.6 * s * x).toFixed(2) + 'px) scale(' + (1 + .18 * x).toFixed(3) + ')'; } } } }
      FP.classList.toggle('bout', v < .5); FN.classList.toggle('bout', X[NP - 1] - off < (N - .6) * P);
    }

    /* ——— la main : elle tire le fil, qui continue un peu sur sa lancée ——— */
    function prend(x) { dr = { x: x, o0: ouv ? lo : off, o: ouv ? lo : off, on: false, v: 0, xa: x, ta: performance.now() }; }
    function tire(x) { var t = performance.now(), e = t - dr.ta; if (Math.abs(x - dr.x) > 5) dr.on = true; if (e > 0) { dr.v += ((x - dr.xa) / e - dr.v) * Math.min(1, e / 50); dr.xa = x; dr.ta = t; } dr.o = dr.o0 - (x - dr.x); if (ouv) { if (doigt) { lo = cl(dr.o, 0, lm); glisse(); } } else dr.o = cl(dr.o, OC[0] - 40, OC[NP - 1] + 40); }
    function lache(non) { if (!dr) return; var o = dr; dr = null; if (!non && o.on) { tL = Date.now(); if (ouv) return; if (performance.now() - o.ta > 90) o.v = 0; vaOeuvre(pres(o.o - o.v * 260)); } }
    function px(e) { return e.clientX - K.getBoundingClientRect().left; }
    K.addEventListener('pointerdown', function (e) { if (e.button || off === null) return; prend(px(e)); dr.id = e.pointerId; });
    K.addEventListener('pointermove', function (e) { if (!dr) return; tire(px(e)); if (dr.on && !dr.cap) { dr.cap = 1; try { K.setPointerCapture(dr.id); } catch (_) { } } });
    K.addEventListener('pointerup', function () { lache(); }); K.addEventListener('pointercancel', function () { lache(true); }); K.addEventListener('pointerleave', function () { if (dr && !dr.on) dr = null; });
    K.addEventListener('click', function (e) { e.stopPropagation(); }); Q.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    /* au téléphone, la page garde le doigt, pour défiler librement : elle nous passe un simple toucher (un clic) et, par __verre, le glissé commencé sur la vitre ou sur le nom */
    window.__verre = function (t, x, y) {
      if (K.offsetParent === null || off === null) return false; var r = K.getBoundingClientRect();
      if (t === 'pris') { if (x < r.left || x > r.right || y < r.top - 30 || y > r.bottom) return false; prend(x - r.left); return true; }
      if (dr) { if (t === 'tire') tire(x - r.left); else if (t === 'leve' && dr.on) lache(); else dr = null; } return true;
    };
    return { monte: function () { return BA === 2 ? Math.round(HK / 2) + 4 : 0; }, plaque: plaque, gauche: gauche, mots: function () { return langue(); }, pose: pose, titre: function () { ck = ''; },
      suit: function (st, t) { dt = MO ? 1e4 : cl(t - t0, 0, 70) || 0; t0 = t; var u = st.z > NUIT; if (u !== nu) { nu = u; de.classList.toggle('nui', u); }
        lentille();
        /* en immersion, aucune œuvre ne s'arrête derrière « Sortir » */
        if (t - tP > 400 && de.classList.contains('imm')) { tP = t; var so = d.querySelector('button.zso'), r = so && so.getBoundingClientRect(); if (r && r.width) window.ZPLA = [r.left - 12, r.bottom + (innerWidth <= 760 ? 8 : 14)]; }
        if (K.offsetParent !== null) { if (ck && cle() === ck) suit(st); else pose(); } } };
  };
})();
