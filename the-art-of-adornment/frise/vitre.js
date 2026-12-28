/* The Art of Adornment · Le Fil des âges : L'ÉPOQUE DERRIÈRE LE VERRE (?vt=6 ; sans ce paramètre, rien ne change).
   28 décembre 2026, 9 h 20, Laura-Rachel : « j'aime bien la proposition des deux boutons en haut à droite, plus visibles. Rends-les plus beaux. En bas, ne pas montrer les bijoux,
   il faut que ce soit une surprise quand on se promène dans l'univers. En bas, tu peux écrire ANTIQUITÉ, avec une autre typo, à moitié derrière le verre, et mettre les dates. »
   10 h 27, devant trois écritures : « le deuxième [la même lettre romaine pour toutes les époques] est le mieux, mais propose encore plus beau. Pour la partie en haut à droite,
   les deux boutons, propose une amélioration de la V1. Il faut l'aspect vitré. »
   Le verre du bas est celui du 23 décembre, au trait près (habillage.js) ; le titre reste à gauche, ses pieds derrière lui. À droite, le nom de l'époque, en capitales romaines
   aux traits affinés, à moitié derrière le verre : ses lettres s'y brisent, comme derrière une vraie vitre (verre.js). Quand on change d'époque, une lumière passe dans le verre,
   le nom descend tout entier derrière lui et le suivant en monte. Dans le verre : le fil des années, à gauche, et les dates de l'époque, sous son nom. Aucun bijou, aucun nom d'œuvre.
   La main tire le fil des années, une flèche en montre la suite, un clic mène à l'année ; le nom de l'époque, quand on le touche, ouvre à la place des années la liste des dix.
   Les deux actions tiennent sur une seule lame de verre clair, en haut à droite : le paysage se voit et se courbe au travers ; une lentille de cristal glisse sous celle que l'on désigne.
   habillage.js garde la main sur la scène, le titre et le verre ; il appelle gauche() (la place et le corps du titre, ce qu'il faut au-dessus du verre), plaque() (la hauteur de la
   vitre), pose() (mise en place), suit() (à chaque image) et titre() (autre langue). decors.js appelle ZAPRES à chaque image, juste après avoir peint le paysage. */
(function () {
  'use strict';
  if (!/[?&]vt=6/.test(location.search) || !/[?&]hb=8/.test(location.search)) return;
  var d = document, de = d.documentElement, GAR = '"EB Garamond","Noto Serif SC",Georgia,serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif', CIN = 'Cinzel,"Noto Serif SC",Georgia,serif', MO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function el(t, c, h) { var e = d.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sm(a, b, v) { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  de.classList.add('so', 'vt');

  /* le nom des époques : une seule lettre, la capitale romaine (Cinzel aux traits affinés, réduite aux signes des dix noms). CAP : la hauteur de ses capitales pour un corps de 1 ;
     HC : leur hauteur dans une fenêtre de 1262 pixels de haut */
  /* la période : trois dessins (28 décembre, 13 h 52, Laura-Rachel : « il faut enlever ou mettre plus élégante la période »). 1 : sans elle ; 2 : fine, à la hauteur et sur la ligne du titre ; 3 : grande, nette, un tiers derrière le verre */
  var PR = +((location.search.match(/[?&]pr=([123])/) || [])[1] || 2), AP = [0, .035, .085, .035]; de.setAttribute('data-pr', PR);
  var CAP = .701, HC = 58, ROM = '"Fil romain","Noto Serif SC",Georgia,serif', ZV = window.ZVERRE;
  /* l'encre du nom de l'époque, à l'air libre et derrière le verre. Le verre des actions est le cristal, choisi le 28 décembre, à 12 h 46, devant trois verres : fumé, bleu nuit, cristal */
  var EN = ['#241C15', [.15, .11, .075]]; de.style.setProperty('--vn', EN[0]);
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
  var css = el('style'); css.textContent = '@font-face{font-family:"Fil romain";font-display:block;src:url(f/fil-romain.woff2) format("woff2")}' +
    '@font-face{font-family:Cinzel;font-weight:500;font-display:swap;src:url(f/cinzel-latin-500-normal.woff2) format("woff2")}@property --vta{syntax:"<angle>";inherits:false;initial-value:210deg}' +
    'html.vt .hbk>.hbm,html.vt .hbk>.hba,html.vt .hbk>.dhy,html.vt .hbk>.hbinv,html.vt .dhb>.dhn,html.vt .dhb>.dhpb,html.vt .dhb>.dhl{display:none!important}' +
    'html.vt .hbk{padding:0!important;cursor:grab;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    /* le nom de l'époque : net au-dessus du verre (.vt-h, coupé à son arête) ; au travers, la toile de verre.js (.vt-c), dans la matière du verre, sous ses reflets ; sans WebGL, une copie adoucie (.vt-v) */
    '.vt-h{position:absolute;overflow:hidden;pointer-events:none}.vt-v{position:absolute;inset:0;pointer-events:none}.vt-w{position:absolute;left:0;top:0;margin:0;white-space:nowrap;line-height:1;text-transform:uppercase;visibility:hidden;color:var(--vn);-webkit-user-select:none;user-select:none}.vt-w.la{visibility:visible;will-change:transform}' +
    '.vt-w sup{font-size:.56em;line-height:0;position:relative;top:-.56em;vertical-align:baseline;margin:0 .1em 0 .03em;text-transform:none}.vt-w{font-family:' + ROM + ';letter-spacing:' + AP[1] + 'em}html.vt[data-pr="2"] .vt-w{letter-spacing:' + AP[2] + 'em}.vt-v .vt-w{color:rgba(50,38,24,.6);filter:blur(var(--vf,1.7px));transform-origin:50% 70%}' +
    '.vt-c{display:none;position:absolute;left:0;top:0;pointer-events:none}.dhv.ve>.vt-c{display:block}html.vt[data-dh="8"] .dhv.ve>.vt-v,html.vt[data-dh="8"] .dhv.ve>.dhGv{display:none}' +
    /* 28 décembre, 13 h 52 : « je ne veux pas le pseudo rayon de lumière » : la vitre n'a plus de reflet en biais (habillage.js les pose) ; sa lumière vient d'en haut */
    'html.vt[data-dh="8"] .dhv{background:linear-gradient(180deg,rgba(255,255,255,.66) 0,rgba(255,253,248,.4) 14px,rgba(253,251,244,.34) 62%,rgba(255,255,255,.52) 100%)}html.vt[data-dh="8"] .dhv::after{background:linear-gradient(180deg,rgba(255,255,255,.42) 0,rgba(255,255,255,0) 9px)}' +
    'html.vt[data-pr="1"] .vt-h,html.vt[data-pr="1"] .vt-v,html.vt[data-pr="1"] .vt-d,html.vt[data-pr="3"] .vt-d,html.vt.vttel .vt-d{display:none}' +
    'html.vt .vt-q{position:absolute;z-index:3;margin:0;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.vt-e{position:absolute;inset:0}.vt-e button{margin:0;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.vt-e button:focus,.vt-q:focus{outline:none}.vt-e button:focus-visible,html.vt .vt-q:focus-visible{outline:1px solid #8A6224;outline-offset:2px;border-radius:4px}' +
    '.vt-s{display:inline-block;width:0;height:0;vertical-align:baseline}' +
    /* le fil des années ; l'année où l'on est, à l'encre et droite ; les dates de l'époque, sous son nom */
    '.vt-y{position:absolute;left:0;top:0;width:0;height:0;will-change:transform}.vt-r{position:absolute;inset:0;pointer-events:none;transition:opacity .26s ease .13s}.vt-r button{pointer-events:auto}' +
    'html.vt .vt-j{position:absolute;display:block;touch-action:pan-y;visibility:hidden}.vt-j>*{position:absolute;margin:0;white-space:nowrap;pointer-events:none}.vt-j small{font:italic 400 17px/1 ' + GAR + ';color:#86591A;transition:color .25s}.vt-j:hover small{color:#1E1711}.vt-j b{font:400 20.4px/1 ' + CAS + ';font-variant-numeric:lining-nums;color:var(--vn);opacity:0}.vt-j b s{text-decoration:none;font:400 .86em/1 ' + GAR + ';letter-spacing:0}' +
    '.vt-d{position:absolute;left:0;top:0;margin:0;white-space:nowrap;pointer-events:none;font:italic 400 18px/1 ' + GAR + ';color:#86591A;opacity:0;transition:opacity .16s ease}.vt-d.la{opacity:1;transition:opacity .5s ease .1s}' +
    'html.vt .vt-f{position:absolute;width:34px;transition:opacity .3s}html.vt .vt-f::before{content:"";position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-5px 0 0 -7px;border:solid #5B4B36;border-width:1.3px 1.3px 0 0;transform:rotate(45deg);transition:border-color .3s}html.vt .vt-f.p::before{margin-left:-3px;transform:rotate(-135deg)}html.vt .vt-f:hover::before{border-color:#1E1711}html.vt .vt-f.bout{opacity:0;pointer-events:none}' +
    /* la liste des dix époques, à la place des années quand on touche le nom ; un rang s'en va avant que l'autre n'arrive */
    '.vt-l{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;visibility:hidden;opacity:0;transition:opacity .12s ease,visibility 0s .12s}.vt-l.gl{-webkit-mask:linear-gradient(90deg,transparent 10px,#000 26px,#000 calc(100% - 42px),transparent calc(100% - 12px));mask:linear-gradient(90deg,transparent 10px,#000 26px,#000 calc(100% - 42px),transparent calc(100% - 12px))}.vt-i{position:absolute;left:0;top:0;width:0;height:0}html.vt .vt-n{position:absolute;white-space:nowrap;touch-action:pan-y;font:italic 400 17px/1 ' + GAR + ';color:#86591A;transition:color .25s}html.vt .vt-n::after{content:"";position:absolute;inset:-14px -11px}.vt-e.ls .vt-n{pointer-events:auto}html.vt .vt-n:hover{color:#1E1711}html.vt .vt-n.la{font:400 17px/1 ' + CAS + ';color:#1E1711}.vt-n sup{font-size:.62em;line-height:0;position:relative;top:-.5em;vertical-align:baseline;margin:0 .06em 0 .02em}' +
    '.vt-e.ls>.vt-r{opacity:0;visibility:hidden;transition:opacity .12s ease,visibility 0s .12s}.vt-e.ls>.vt-l{opacity:1;visibility:visible;transition:opacity .26s ease .13s,visibility 0s .13s}' +
    /* au téléphone, avant le premier geste, une phrase tient la place des années */
    '.vt-o{position:absolute;left:0;top:0;margin:0;pointer-events:none;white-space:nowrap;font:italic 400 15px/1 ' + GAR + ';color:#2A2119;opacity:0;transition:opacity .12s ease}.vt-e.nm>.vt-o{opacity:1;transition:opacity .26s ease .13s}.vt-e.nm .vt-y{opacity:0;visibility:hidden}.vt-y{transition:opacity .26s ease .13s}' +
    /* les deux actions, sur un seul verre */
    '.bd-im{position:fixed;z-index:1100;right:28px;top:26px;border-radius:28px;padding:6px;' + VC + '}.bd-im::before{' + AR + '}.bd-im:hover::before,' + B(':hover::before', SEUL) + '{--vta:570deg}html.imm .bd-im{display:none}.bd-im .zpil{position:relative!important;top:auto!important;left:auto!important;transform:none!important;display:flex!important;align-items:center;gap:0}' +
    '.bd-p{position:absolute;z-index:2;left:0;top:6px;height:44px;width:0;border-radius:22px;overflow:hidden;isolation:isolate;background:#F6EEDD;color:#1E1711;pointer-events:none;font-style:normal}.bd-t{position:absolute;left:0;top:0;height:100%}.bd-p{transition:color .4s}' +
    /* le verre de verre.js, sous les mots : la lame, la lentille et leur ombre ; il prend la place du verre des feuilles de style dès sa première image */
    '.bd-v{position:absolute;z-index:-1;pointer-events:none;visibility:hidden}.ve>.bd-v{visibility:visible}html.vt .bd-im.ve,' + B('.ve', SEUL) + ',' + B('.ve:hover', SEUL) + '{background:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}html.vt .bd-im.ve::before,' + B('.ve::before', SEUL) + '{display:none}.bd-im.ve .bd-p{background:none!important}' +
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
  d.head.appendChild(css);

  window.__socle = function (A) {
    var K = A.K, BB = A.bb, GL = K.querySelector('.dhv'), H = el('div', 'vt-h'), V = el('div', 'vt-v'), Q = el('button', 'vt-q'), E = el('div', 'vt-e'), R = el('div', 'vt-r'), Y = el('div', 'vt-y'), LI = el('div', 'vt-l'), LG = el('div', 'vt-i'), OE = el('p', 'vt-o'),
      IM = el('div', 'bd-im'), PI = el('i', 'bd-p'), PT = el('i', 'bd-t'), CV = el('canvas', 'bd-v'), CL = el('canvas', 'vt-c'), st0 = window.__zst(), D = window.__D || [], n = st0.k.length, NP = st0.it.length, MH = [], MV = [], DT = [], NX = [], OB = [], PRE = [], PAR = [], X = [], OF = [], HA = [], BX = [], VH = ZV && ZV.capsule(CV), VB = ZV && GL && ZV.lettres(CL), TI = BB.querySelector('.dhG').firstChild, IT = el('canvas'), IN = el('canvas'),
      W = 0, HK = 75, bq = 0, SU = 27, s = 1, MH0 = 64, DB = 1, pret = false, tel = false, GA = 36, L0 = 0, P = 72, N = 9, yB = 67, ck = '', cu = -1, da = -1, pN = 1, vu = false, off = null, va = 0, dr = null, tn = null, tL = 0, tP = -1e4, t0 = 0, dt = 16, nu = false, NUIT = 171.75, inv = false, mt = '', ouv = false, tO = 0, lo = 0, lm = 0, zO = null, zp = 0;
    BB.insertBefore(H, K); if (GL) { GL.appendChild(V); GL.appendChild(CL); } K.appendChild(E); E.appendChild(R); R.appendChild(Y); E.appendChild(LI); LI.appendChild(LG); E.appendChild(OE); BB.appendChild(Q); Q.type = 'button'; Q.setAttribute('aria-expanded', 'false'); PI.setAttribute('aria-hidden', 'true'); PI.appendChild(PT); CV.setAttribute('aria-hidden', 'true'); IM.appendChild(PI); d.body.appendChild(IM); A.pp(IM); E.setAttribute('role', 'group');
    H.setAttribute('aria-hidden', 'true');
    st0.it.forEach(function (o, j) { if (PRE[o.k] == null) { PRE[o.k] = j; PAR[o.k] = 0; } PAR[o.k]++; });
    window.__pr = function (v) { PR = v; de.setAttribute('data-pr', v); ck = ''; dispatchEvent(new Event('resize')); };
    function langue() { return DA[window.ZLG] ? window.ZLG : 'fr'; }
    function nomEp(k) { var t = NO[langue()]; if (t) return t[k]; t = A.nom(k); return A.ord(t.charAt(0).toUpperCase() + t.slice(1)); }
    function an(j) { return String((D[st0.it[j].i] || {}).y || '').replace(/^-/, '\u2212'); }
    function nomDe(j) { var q = window.__zst(), c = q.cap && q.cap[q.it[j].i]; return c ? c[1] : ''; }
    function dates(k) { var b = BD[k], m = DA[langue()], g = function (v) { return (v < 0 ? '\u2212' : '') + Math.abs(v); }; return !b[0] ? m[0].replace('#', g(b[1])) : !b[1] ? m[2].replace('#', g(b[0])) : m[1].replace('#', g(b[0])).replace('%', g(b[1])); }
    st0.k.forEach(function (_, k) {
      var a = el('p', 'vt-w'), b = el('p', 'vt-w'), p = el('p', 'vt-d'), q = el('button', 'vt-n');
      H.appendChild(a); V.appendChild(b); R.appendChild(p); LG.appendChild(q); MH.push(a); MV.push(b); DT.push(p); NX.push(q); q.type = 'button'; q.onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 400) { vaEpoque(k); ouvre(false); } };
    });
    st0.it.forEach(function (o, j) {
      var b = el('button', 'vt-j'), y = an(j); b.type = 'button'; b.setAttribute('aria-label', y + (nomDe(j) ? ', ' + nomDe(j) : '')); b._g = el('small'); b._n = el('b'); b._g.textContent = y; b._n.innerHTML = y.replace('\u2212', '<s>\u2212</s>'); b.appendChild(b._g); b.appendChild(b._n); Y.appendChild(b); OB.push(b); b._e = b._o = 0;
      b.onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 400) vaOeuvre(j); };
    });
    var FP = el('button', 'vt-f p'), FN = el('button', 'vt-f n'); [[FP, -1, 'Années précédentes'], [FN, 1, 'Années suivantes']].forEach(function (a) { a[0].type = 'button'; a[0].setAttribute('aria-label', a[2]); a[0].onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 400) page(a[1]); }; R.appendChild(a[0]); });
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
    function ouvre(v) { clearTimeout(tO); if (v === ouv) return; ouv = v; zO = null; lo = v && tel ? cl((NX[cu] ? NX[cu]._x : 0) - W * .3, 0, lm) : 0; glisse(); E.classList.toggle('ls', v); Q.setAttribute('aria-expanded', v); }
    function bientot(v, ms) { clearTimeout(tO); tO = setTimeout(function () { ouvre(v); }, ms); }
    function glisse() { LG.style.transform = 'translate3d(' + (-lo).toFixed(1) + 'px,0,0)'; }
    Q.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') bientot(true, 90); }); Q.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') bientot(false, 420); });
    Q.addEventListener('click', function (e) { e.stopPropagation(); if (e.detail && matchMedia('(hover:hover)').matches && !tel) ouvre(true); else ouvre(!ouv); });
    K.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && ouv) clearTimeout(tO); }); K.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && ouv) bientot(false, 420); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ouv) ouvre(false); });

    /* ——— la mise en place ——— */
    function cle() { return [innerWidth, innerHeight, K.clientWidth, langue(), PR, pret, devicePixelRatio, d.fonts ? d.fonts.status : ''].join('|'); }
    /* la place du titre, et la hauteur que le nom de l'époque demande au-dessus du verre ; w1 : la largeur du titre à 100 pixels. Au téléphone, le titre se tient au-dessus du verre dès que la période est là */
    function gauche(t, b, w1) {
      var L = K.clientWidth; tel = t; W = L; s = t ? cl(Math.min(innerHeight / 763, L / 416), .8, 1.1) : cl(Math.min(innerHeight / 1262, L / 1100), .62, 1.12); GA = t ? 16 : Math.round(36 * Math.max(.7, Math.min(1, L / 1100)));
      if (t) return PR === 1 ? { x: GA, corps: 27 * s, haut: 0 } : PR === 2 ? { x: GA, corps: 17.5 * s, haut: 0, sur: SU = 9.5 * s } : { x: GA, corps: 15 * s, haut: 0, sur: SU = 31 * s };
      return { x: GA, corps: Math.min(47.5 * s, 38 * L / w1), haut: PR === 3 ? 52 * s : 0 };
    }
    function plaque() { ck = ''; HK = Math.round(tel ? [0, 43, 37, 48][PR] * s : 9 + (PR === 3 ? 66 : 58) * s); return HK; }
    function pose() {
      var c = cle(), kr, br, tb, k, j, q, e, w, f, x, y, z, m, b, h; if (c === ck || K.offsetParent === null) return; ck = c; off = null; W = K.clientWidth; kr = K.getBoundingClientRect(); br = BB.getBoundingClientRect();
      tb = A.titreBoite().right - kr.left; L0 = GA; yB = tel && PR === 2 ? HK * .5 + 4.8 * s : HK - (tel ? 11.5 * s : 8 + 7 * s); de.classList.toggle('vttel', tel);
      /* le nom de l'époque, à droite, sa dernière lettre à l'aplomb des dates ; au téléphone, à gauche, sous le titre */
      h = kr.top - br.top + .7 + 60; H.style.left = (kr.left - br.left).toFixed(2) + 'px'; H.style.width = kr.width.toFixed(2) + 'px'; H.style.top = '-60px'; H.style.height = h.toFixed(2) + 'px'; V.style.setProperty('--vf', (tel ? 1.15 : cl(1.7 * s, 1.2, 1.9)).toFixed(2) + 'px');
      var sin = langue() === 'zh', ti = TI.parentNode, F = parseFloat(getComputedStyle(ti).fontSize), cx = bords.x || (bords.x = el('canvas').getContext('2d'));      // un caractère chinois emplit presque son corps et descend sous la ligne : son pied se pose là où se posent les capitales
      cx.font = '400 100px ' + CAS; m = PR === 2 ? F * (sin ? .9 : cx.measureText('E').actualBoundingBoxAscent / 100) : (tel ? 27 : HC) * s;
      /* bq : la ligne du nom, sous l'arête du verre ; 2 : celle du titre, et la même hauteur de capitales ; 3 : un tiers du nom passe derrière le verre */
      bq = PR === 2 ? ti.lastChild.getBoundingClientRect().top - kr.top : m * .35; z = PR === 2 ? W - GA - tb - (tel ? 18 : 56) * s : tel ? W - 2 * GA : W - GA - Math.max(tb + 56 * s, W * .4);
      for (k = 0; k < n; k++) {
        a2(MH[k], nomEp(k)); a2(MV[k], nomEp(k)); y = m; f = y / (sin ? .9 : CAP); MH[k].style.fontSize = f.toFixed(2) + 'px'; q = bords(MH[k].textContent, f); w = larg(MH[k]) - AP[PR] * f - q[1]; if (w > z) { f *= z / w; y *= z / w; q[0] *= z / w; w = z; } MH[k].style.fontSize = MV[k].style.fontSize = f.toFixed(2) + 'px';
        x = tel && PR === 3 ? GA - q[0] : W - GA - w; b = ligne(MH[k]) + (sin && PR === 3 ? f * .08 : 0); pose1(MH[k], x, h + bq - b); pose1(MV[k], x, bq - b); HA[k] = y * 1.36 - bq + 3; BX[k] = [x, w, y * 1.3 - bq, bq];
      }
      /* le fil des années, à gauche, sous le titre : un même pas, un peu plus d'air entre deux époques ; à droite, les dates de l'époque */
      f = tel ? 14.5 * s : 10.6 + 6.4 * s; P = tel ? Math.max(50, 56 * s) : 14 + 58 * s; if (PR === 1 && !tel) P = (W - 2 * GA) / Math.floor((W - 2 * GA) / P);      // sans la période, les années vont d'un bord à l'autre
      DT.forEach(function (e, i) { e.textContent = dates(i); e.style.fontSize = (f + (tel ? 0 : 1)).toFixed(2) + 'px'; w = larg(e); pose1(e, W - GA - w, yB - ligne(e)); if (!i || w > mx) mx = w; }); if (tel || PR !== 2) mx = 0;
      N = PR === 1 && !tel ? Math.round((W - 2 * GA) / P) : Math.max(2, Math.min(9 + (tel ? 0 : Math.floor(Math.max(0, W - 1300) / 170)), Math.floor((W - 2 * GA - mx - (tel ? 8 : 86 * s)) / P))); x = 0; z = tel ? 6 : 10 * s; y = Math.round(HK * (tel ? .3 : .4));
      for (j = 0; j < NP; j++) {
        q = OB[j]; k = st0.it[j].k; if (j && k !== st0.it[j - 1].k) x += P * .5; X[j] = x; q._g.style.fontSize = f + 'px'; q._n.style.fontSize = (f * 1.2).toFixed(2) + 'px'; q._l = Math.max(larg(q._g), larg(q._n)); w = Math.max(P, q._l + (tel ? 14 : 20 * s));
        q.style.left = (x + L0 - z).toFixed(2) + 'px'; q.style.width = (w - 2).toFixed(2) + 'px'; q.style.top = y + 'px'; q.style.height = (HK - y) + 'px'; [q._g, q._n].forEach(function (e) { pose1(e, z, yB - y - ligne(e)); }); x += w;
      }
      /* une époque commence au bord, à l'aplomb du titre ; ensuite l'année où l'on est passe au deuxième rang, et la précédente reste sous la main */
      for (j = 0; j < NP; j++) OF[j] = X[N > 2 ? Math.max(PRE[st0.it[j].k], j - 1) : j];
      [FP, FN].forEach(function (e) { e.style.display = tel ? 'none' : ''; e.style.top = (yB - 5 * s - 17).toFixed(1) + 'px'; e.style.height = '34px'; }); FP.style.left = (L0 * .45 - 17).toFixed(1) + 'px'; FN.style.left = (PR === 1 ? W - L0 * .45 - 17 : L0 + N * P - 10).toFixed(1) + 'px';
      /* la liste des dix : d'un bord à l'autre ; au téléphone elle glisse sous le doigt */
      x = 0; y = f; NX.forEach(function (e, i) { a2(e, nomEp(i)); }); for (b = 0; b < 2; b++) { w = 0; NX.forEach(function (e) { e.style.fontSize = y.toFixed(2) + 'px'; w += larg(e); }); if (tel || w + 9 * 15 <= W - 2 * GA) break; y *= (W - 2 * GA - 9 * 15) / w; }
      z = tel ? 22 : (W - 2 * GA - w) / 9; NX.forEach(function (e) { w = larg(e); e._x = x; e._l = w; e.style.left = (L0 + x).toFixed(2) + 'px'; aplomb(e); x += w + z; }); lm = Math.max(0, x - z - (W - 2 * GA)); lo = cl(lo, 0, lm); glisse(); LI.classList.toggle('gl', lm > 0);
      OE.textContent = A.mots().tel; OE.style.fontSize = (15 * s).toFixed(1) + 'px'; pose1(OE, GA, yB - ligne(OE)); cible(); pilule(); encreTitre(); encreNom();
    }
    /* le blanc que la première et la dernière lettre d'un nom gardent à leurs côtés */
    function bords(t, f) { var x = bords.x || (bords.x = el('canvas').getContext('2d')), a, b; x.font = '400 ' + f.toFixed(2) + 'px ' + ROM; a = x.measureText(t.charAt(0).toUpperCase()); b = x.measureText(t.slice(-1).toUpperCase()); return [-a.actualBoundingBoxLeft, b.width - b.actualBoundingBoxRight]; }
    var mx = 0; function a2(e, t) { if (e._t !== t) { e._t = t; e.innerHTML = t; } }
    /* la zone que l'on touche : le nom tout entier, au-dessus du verre et au travers */
    function cible() {
      if (cu < 0 || !BX[cu]) return; var b = BX[cu], kr = K.getBoundingClientRect(), br = BB.getBoundingClientRect(), p = tel ? 4 : 10 * s, t; if (PR === 1) { t = TI.getBoundingClientRect(); b = [t.left - kr.left, t.width, kr.top - t.top, t.bottom - kr.top]; }      // sans la période, c'est le titre qui ouvre la liste des époques
      Q.style.left = (kr.left - br.left + b[0] - p).toFixed(1) + 'px'; Q.style.width = (b[1] + 2 * p).toFixed(1) + 'px';
      Q.style.top = (kr.top - br.top - b[2]).toFixed(1) + 'px'; Q.style.height = (b[2] + Math.min(b[3] + 3, HK * .4)).toFixed(1) + 'px'; Q.setAttribute('aria-label', MH[cu].textContent + ', ' + DT[cu].textContent);
    }
    function ofs(v) { var a = Math.floor(cl(v, 0, NP - 1)), b = Math.min(NP - 1, a + 1); return OF[a] + (OF[b] - OF[a]) * (v - a); }
    function pres(o) { var b = 0, e = 1e9, j, r; for (j = 0; j < NP; j++) { r = Math.abs(OF[j] - o); if (r < e - .5) { e = r; b = j; } } return b; }
    function montre(k) {
      var o = cu; if (o >= 0) { MH[o].classList.remove('la'); MV[o].classList.remove('la'); NX[o].classList.remove('la'); } cu = k; MH[k].classList.add('la'); MV[k].classList.add('la'); NX[k].classList.add('la'); mt = ''; cible(); if (ck) encreNom();
      /* dans la liste, l'époque où l'on est change de lettre : on la repose sur la même ligne que les autres */
      [o, k].forEach(function (i) { if (i >= 0) aplomb(NX[i]); });
    }
    function aplomb(e) { e.style.top = (yB - ligne(e)).toFixed(2) + 'px'; }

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
    function encreTitre() { if (!VB || VB.mort()) return; DB = Math.min(3, Math.max(1, devicePixelRatio || 1)); CL.width = Math.round(W * DB); CL.height = Math.round(HK * DB); CL.style.width = (CL.width / DB) + 'px'; CL.style.height = (CL.height / DB) + 'px'; encre(IT, TI.parentNode, 0, 0); VB.titre(IT); }
    function encreNom() { if (!VB || VB.mort() || cu < 0 || !pret) return; var e = MH[cu], t = e.style.transform; e.style.transform = 'none'; encre(IN, e, 0, 0); e.style.transform = t; VB.nom(IN); mt = ''; }
    /* où il y a de l'encre à peindre : le titre et le nom */
    function zones(q) { var t = TI.getBoundingClientRect(), k = K.getBoundingClientRect(), b = BX[cu]; return [[t.left - k.left - 6, 0, t.right - k.left + 6, Math.min(HK, t.bottom - k.top + 4)], [Math.max(b[0] - 8, 0), 0, b[0] + b[1] + 12, cl(b[3] + q + Math.abs(b[3]) * .5 + 10, 1, HK)]]; }
    /* le nom à sa hauteur ; ce qui est passé derrière le verre s'efface en descendant */
    function descend() {
      var q = (pN * pN * pN * HA[cu]).toFixed(2), f = 1 - sm(.25, .8, pN); if (mt === q) return; mt = q; MH[cu].style.transform = 'translate3d(0,' + q + 'px,0)';
      if (VB && !VB.mort()) { VB.tire({ D: DB, K: parseFloat(getComputedStyle(K).borderTopLeftRadius) || 0, M: MH0, O: +q, F: PR === 1 ? 0 : f * (PR === 3 ? .82 : .92), G: tel ? .8 : .65 + .35 * s, Y: Math.max(bq, 4), H: (tel ? .9 : 1.5) * s, Z: tel ? Math.max(bq, 0) + 3 : 1e3, R: zones(+q), U: [.53, .40, .20], W: EN[1] }); if (!GL._ve) { GL._ve = 1; GL.classList.add('ve'); } return; }
      if (GL && GL._ve) { GL._ve = 0; GL.classList.remove('ve'); } MV[cu].style.transform = 'translate3d(0,' + q + 'px,0) scale(1.004,1.03)'; MV[cu].style.opacity = f.toFixed(3);
    }

    /* ——— la lentille des deux actions : sous celle que la main désigne ; au repos, sous « Voir en immersion ». Son bord de tête part le premier, l'autre le rejoint ——— */
    var su = null, pe = '', PX = null, PV = null, pk = '', ap = 0, apv = 0, HR = null, hK = 0, hote = null, vk = 0, LZ = 0, LV = 0, glis = false, iv = false, VO = 0;
    function pilule() {
      var L = [].filter.call(IM.querySelectorAll('button'), function (b) { return b.offsetWidth; }), z = L.filter(function (b) { return b.classList.contains('zap'); })[0], b = L.indexOf(su) >= 0 ? su : z || L.filter(function (b) { return b.classList.contains('zim'); })[0] || L[0]; if (!b) return;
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
    if (VH) de.classList.add('vtgl'); if (VH) window.ZAPRES = function (cv, L, st, LS, HS) {
      var i = de.classList.contains('imm'), f = de.classList.contains('oeo'), h = f ? d.querySelector('button.oex') : i ? d.querySelector('button.zso') : IM, r, k = ++vk, D, m, N, b, l, w; if (!h) return;
      if (VH.mort()) { if (hote) hote.classList.remove('ve'); hote = null; window.ZAPRES = null; de.classList.remove('vtgl'); return; }
      if (h !== hote) { if (hote) hote.classList.remove('ve'); glis = !!hote && i === iv && !MO; iv = i; h.insertBefore(CV, h.firstChild); hote = h; HR = null; }
      if (!HR || k - hK > 20) { r = h.getBoundingClientRect(); hK = k; if (!r.width) { HR = null; return; } HR = r; }
      /* devant une œuvre, la toile garde la place des deux actions : le verre se resserre autour de « Fermer » et se rouvre ensuite, sans attendre que le paysage soit repeint */
      r = HR; w = r.width; if (!f && !i) LZ = w; l = Math.max(w, i ? 200 : f ? LZ : 0); LV = glis ? vers(LV, w, 105) : w; if (Math.abs(LV - w) < .4) { LV = w; glis = false; }
      VO = MO ? +f : vers(VO, +f, 150); if (Math.abs(VO - f) < .01) VO = +f;
      tel = innerWidth <= 760; D = Math.min(3, Math.max(1, devicePixelRatio || 1)); m = { x: Math.floor(r.right - l - 24), y: Math.max(0, Math.floor(r.top - 14)) }; m.w = Math.min(LS, Math.ceil(r.right + 24)) - m.x; m.h = Math.ceil(r.bottom + 36) - m.y;
      b = m.x + ',' + (r.left - m.x).toFixed(2) + ',' + m.w; if (CV._p !== b + i) { CV._p = b + i; CV.style.left = (m.x - r.left).toFixed(3) + 'px'; CV.style.top = (m.y - r.top).toFixed(3) + 'px'; CV.style.width = m.w + 'px'; CV.style.height = m.h + 'px'; }
      N = sm(171.2, 172.1, st.z);
      b = r.height / 2 - (tel ? 4 : r.height > 53 ? 6 : 5) - .9 * ap; var c0 = r.left - m.x, cy = r.top - m.y + r.height / 2, P = i || f || !PX ? [-500, cy, 10, 10] : [c0 + (PX[0] + PX[1]) / 2, cy, (PX[1] - PX[0]) / 2 - 1.3 * ap, b], V = VO ? ((window.ZPAY && window.ZPAY.br) || '236,229,214').split(',').map(function (v) { return v / 255; }).concat(.85 * VO) : [0, 0, 0, 0];
      var re = VH.tire(cv, L, st.it, m, LS, HS, D, { k: [P.map(function (v) { return v.toFixed(2); }), N.toFixed(3), LV.toFixed(2), V.map(function (v) { return v.toFixed(3); }), i, f].join(), C: [c0 + w - LV / 2, cy, LV / 2, r.height / 2], P: P, L: [-.45, -.9], N: N, V: V });
      if (VH.la() && !h.classList.contains('ve')) h.classList.add('ve'); return re;
    };
    IM.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse') return; var b = e.target.closest && e.target.closest('button'); if (b && b !== su) { su = b; pilule(); } }); IM.addEventListener('pointerleave', function () { if (su) { su = null; pilule(); } });
    IM.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { su = e.target; pilule(); } }); IM.addEventListener('focusout', function () { su = null; pilule(); });
    if (window.ResizeObserver) new ResizeObserver(function () { pilule(); }).observe(IM); addEventListener('resize', function () { HR = null; });

    /* ——— à chaque image ——— */
    function la(q, x) { var a = cl((x - L0 + P * .4) / (P * .36), 0, 1), b = cl((L0 + (N - .6) * P - x) / (P * .36), 0, 1), m = Math.min(a, b), o = Math.min(m, vers(q._o, m < 1 ? 0 : 1, m < 1 ? 60 : 90)); return q._o = o < .01 ? 0 : o > .99 ? 1 : o; }
    function mot(e, o) { o = o.toFixed(2); if (e._v !== o) { e._v = o; e.style.opacity = o; e.style.visibility = o > 0 ? 'visible' : 'hidden'; } }
    function suit(st) {
      var j, q, x, o, e, c, v;
      /* la place du verre d'en haut, relue de temps en temps : aucune œuvre ne s'arrête derrière lui (temps.js) */
      if (t0 - tP > 400) { tP = t0; q = IM.getBoundingClientRect(); if (q.width) window.ZPLA = [q.left - 12, q.bottom + (tel ? 8 : 14)]; }
      q = de.className + (IM.querySelector('.zap') ? '!' : ''); if (q !== pe) { pe = q; pilule(); }
      /* lâché ou touché, le fil attend le paysage là où on l'a mené ; s'il s'arrête en route, il le rejoint */
      if (tn) { if (Math.abs(st.z - tn.y) > .002) { tn.y = st.z; tn.t = t0; } if (Math.abs(st.z - tn.z) < .1 || t0 - tn.t > 700) tn = null; }
      v = dr && dr.on && !ouv ? pres(dr.o) : tn ? tn.j : rang(st.z); va = v; x = dr && dr.on && !ouv ? dr.o : ofs(v); if (off === null || dr && dr.on) off = x; else { off = vers(off, x, 130); if (Math.abs(off - x) < .05) off = x; }
      c = dr && dr.on && !ouv ? st0.it[v].k : tn ? tn.k : epo(st.z);
      /* le nom de l'époque : l'ancien descend derrière le verre, d'un bloc ; alors seulement le nouveau en monte */
      if (cu < 0) montre(c); else if (c !== cu) { pN = MO ? 1 : Math.min(1, pN + dt / 380); if (pN === 1) montre(c); } else if (pN && vu && pret) { pN = MO ? 0 : Math.max(0, pN - dt / 1050); }
      if (ck === '') return pose();
      e = c === cu && pN < .5 ? cu : -1; if (e !== da) { if (da >= 0) DT[da].classList.remove('la'); da = e; if (e >= 0) DT[e].classList.add('la'); }
      descend();
      q = 'translate3d(' + (-off).toFixed(2) + 'px,0,0)'; if (Y._t !== q) { Y._t = q; Y.style.transform = q; }
      /* au téléphone, la liste se referme quand on repart dans le paysage */
      if (ouv && tel) { if (zO === null) { if (Math.abs(st.z - zp) < .002) zO = st.z; } else if (Math.abs(st.z - zO) > 1.5) ouvre(false); } zp = st.z;
      /* une année entière est là, ou n'y est pas : elle arrive et s'en va d'un souffle, jamais coupée ; celle où l'on est passe à l'encre, l'or parti avant que l'encre n'arrive */
      for (j = 0; j < NP; j++) { q = OB[j]; o = la(q, X[j] + L0 - off); mot(q, o); if (o || q._e) { e = q._e = o ? vers(q._e, cl(1 - Math.abs(j - v), 0, 1), 80) : 0; mot(q._g, 1 - sm(.5, .7, e)); mot(q._n, sm(.72, .92, e)); } }
      FP.classList.toggle('bout', v < .5); FN.classList.toggle('bout', X[NP - 1] - off < (N - .6) * P);
      /* au téléphone, la première fois, une phrase dit comment voyager ; elle s'en va au premier pas */
      if (!suit.f) { q = d.querySelector('.zhi'); if (!tel || q && q.classList.contains('off') || st.z > st.mn + 1.2 || dr) suit.f = 1; q = !suit.f; if (q !== inv) { inv = q; E.classList.toggle('nm', q); } }
    }

    /* ——— la main : elle tire le fil, qui continue un peu sur sa lancée ——— */
    function prend(x) { dr = { x: x, o0: ouv ? lo : off, o: ouv ? lo : off, on: false, v: 0, xa: x, ta: performance.now() }; }
    function tire(x) { var t = performance.now(), e = t - dr.ta; if (Math.abs(x - dr.x) > 5) dr.on = true; if (e > 0) { dr.v += ((x - dr.xa) / e - dr.v) * Math.min(1, e / 50); dr.xa = x; dr.ta = t; } dr.o = dr.o0 - (x - dr.x); if (ouv) { if (tel) { lo = cl(dr.o, 0, lm); glisse(); } } else dr.o = cl(dr.o, OF[0] - 40, OF[NP - 1] + 40); }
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
    return { plaque: plaque, gauche: gauche, mots: function () { return langue() + PR; }, pose: pose, titre: function () { ck = ''; },
      suit: function (st, t) { dt = MO ? 1e4 : cl(t - t0, 0, 70) || 0; t0 = t; var u = st.z > NUIT; if (u !== nu) { nu = u; de.classList.toggle('nui', u); }
        lentille();
        /* en immersion, aucune œuvre ne s'arrête derrière « Sortir » */
        if (t - tP > 400 && de.classList.contains('imm')) { tP = t; var so = d.querySelector('button.zso'), r = so && so.getBoundingClientRect(); if (r && r.width) window.ZPLA = [r.left - 12, r.bottom + (innerWidth <= 760 ? 8 : 14)]; }
        if (K.offsetParent !== null) { if (ck && cle() === ck) suit(st); else pose(); } } };
  };
})();
