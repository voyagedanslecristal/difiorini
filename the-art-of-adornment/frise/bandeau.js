/* The Art of Adornment · Le Fil des âges : LA FRISE SUR VERRE, sous le paysage (?so=1, 2 ou 3 ; sans ce paramètre, rien ne change).
   26 décembre 2026, Laura-Rachel : « il faut impérativement garder la frise élégante sur verre » (les six présentations du 25 décembre sont écartées).
   Une seule plaque de verre, et dedans la frise : les dix époques, leurs dates, un fil d'or qui porte une perle par œuvre. Rien ne se chevauche, plus de flèches, plus de pastilles.
   Sur le papier, au-dessus : le titre, l'œuvre où l'on est et son année. « Voir en immersion » est dans le paysage, en haut à droite, sur la même plaque de verre.
   1 : LA RÉGLETTE. Une lame de verre deux fois plus basse, qui laisse plus de place au paysage ; pendant le voyage, sa tranche se remplit d'une lumière d'or, avec un éclat par œuvre.
   2 : LA FRISE QUI S'OUVRE. L'époque où l'on est, ou celle que l'on montre, s'agrandit et donne ses dates, les autres se resserrent ; un fil d'or porte une perle par œuvre.
   3 : LE TITRE AU PIED DE LA VITRE. Le grand titre au milieu, le bas de ses lettres vu à travers le verre ; toutes les époques avec leurs dates, sur le fil d'or.
   habillage.js garde la main sur la hauteur du bandeau et sur la scène ; il appelle pose() (mise en place), suit() (à chaque image) et titre() (autre langue). */
(function () {
  'use strict';
  var SO = +((location.search.match(/[?&]so=([1-3])/) || [])[1] || 0); if (!SO || !/[?&]hb=8/.test(location.search)) return;
  var d = document, de = d.documentElement, GAR = '"EB Garamond","Noto Serif SC",Georgia,serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif', BOD = '"Bodoni Moda","EB Garamond",serif', SAN = 'Outfit,"Noto Sans SC",sans-serif',
    CJK = '"Noto Serif SC","Songti SC","STSong","Source Han Serif SC","SimSun",serif', MO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var EP = .85, TR = 6.5;      // l'épaisseur du verre à l'écran
  function el(t, c, h) { var e = d.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sm(a, b, v) { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  function mi(a, b, t) { return a + (b - a) * t; }
  var PIED = SO === 3, ACC = SO !== 3, REG = SO === 1;      // le bas du titre derrière la vitre ; une frise qui s'ouvre ; la réglette
  var cap = SO === 3 && /[?&]cap=1/.test(location.search);
  de.classList.add('so', 'so' + SO);
  /* le verre : une vraie plaque, mince et polie, calculée en 3D (d/vitre.webp) ; l'image porte ses arêtes, sa tranche, son ombre et sa lumière sur le papier ; neuf parts, pour une plaque de toute taille ; e = échelle */
  var VERRE = function (e) { var q = function (a) { return Math.round(a * e * 10) / 10 + 'px'; }, v = 'border-image:url(d/vitre.webp) 177 255 177 255 fill/' + [59, 85, 59, 85].map(q).join(' ') + '/' + [45, 40, 45, 40].map(q).join(' ') + ' stretch;'; return 'border-style:solid;border-width:1px;border-color:transparent;-webkit-' + v + v; };
  /* les boutons de verre : « Voir en immersion », « Reprendre la revue », « Sortir », et « Fermer » quand on regarde une œuvre de près (oeuvre.js) */
  function BV(q, nuit) { var h = nuit ? 'html.nui' : 'html'; return [h + ' .bd-im button.zim', h + ' .bd-im button.zvyb', h + '.so button.zso', h + '.so button.oex'].map(function (b) { return b + q; }).join(','); }
  var css = el('style'); css.textContent =
    'html.so.nx[data-dh="8"] .dhb{padding:0!important}html.so .dhb>.dhG,html.so .dhb>.hbk,html.so .dhb>.dhn,html.so .dhb>.dhpb,html.so .dhb>.dhl{display:none!important}' +
    '.bd{position:relative;width:100%;color:#2A241E;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    /* le titre, à la manière du logo */
    '.bd-t{position:absolute;left:0;top:0;margin:0;white-space:nowrap;font:400 60px/1 ' + CAS + ';letter-spacing:.03em;color:#2A241E;pointer-events:none}' +
    '.bd-t i{font-family:' + BOD + ';font-style:italic;font-size:.9em;letter-spacing:0;margin:0 .05em}.bd-t em{font-family:' + BOD + ';font-style:italic;font-size:.95em;letter-spacing:.02em}.bd-t.cj{font-family:' + CJK + '}' +
    '.bd-t s,.bd-s{display:inline-block;width:0;height:0;vertical-align:baseline;text-decoration:none}' +
    /* l'œuvre où l'on est, et son année */
    '.bd-o,.bd-a{position:absolute;margin:0;white-space:nowrap;pointer-events:none}.bd-o{font:italic 400 24px/1.2 ' + GAR + ';color:#4A3D2E;text-wrap:balance}.bd-a{font:400 36px/1 ' + CAS + ';letter-spacing:.01em}.bd-a small{font:italic 400 .58em/1 ' + GAR + ';color:#665744;letter-spacing:0;margin-left:.35em}.bd.tel .bd-a small{font-size:.62em;margin-left:.3em}' +
    '.bd sup{font-size:.58em;line-height:0;position:relative;top:-.5em;vertical-align:baseline;margin:0 .06em 0 .02em}' +
    /* la plaque ; dedans, la frise */
    '.bd-p{position:absolute;border-radius:9px;touch-action:pan-y;cursor:pointer;background:linear-gradient(180deg,rgba(255,254,248,.36) 0,rgba(255,254,248,.26) 55%,rgba(255,254,248,.36) 100%)}.bd-p::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;' + VERRE(EP) + '}' +
    '.bd-f{position:absolute;inset:0;border-radius:10px;overflow:hidden;z-index:3}.bd-f.gl{-webkit-mask-image:linear-gradient(90deg,transparent 10px,#000 46px,#000 calc(100% - 46px),transparent calc(100% - 10px));mask-image:linear-gradient(90deg,transparent 10px,#000 46px,#000 calc(100% - 46px),transparent calc(100% - 10px))}' +
    '.bd-c{position:absolute;left:0;top:0;pointer-events:none}' +
    '.bd-f button{position:absolute;left:0;top:0;margin:0;border:0;padding:0;background:none;cursor:pointer;white-space:nowrap;color:#2A241E;transform-origin:0 0;-webkit-tap-highlight-color:transparent;text-shadow:2.5px 5px 3.5px rgba(96,70,30,.2)}.bd-f button::after{content:"";position:absolute;inset:-12px -10px -14px}' +
    '.bd-f button:hover{opacity:1!important}.bd-f button:focus-visible{outline:1.5px solid #9A6D24;outline-offset:6px;border-radius:4px}' +
    '.bd-f .cap{font:500 11px/1 ' + SAN + ';letter-spacing:.17em;text-transform:uppercase}.bd-f .cas{font:400 30px/1 ' + CAS + ';letter-spacing:.012em}' +
    '.bd-d{position:absolute;left:0;top:0;margin:0;white-space:nowrap;pointer-events:none;font:italic 400 17px/1 ' + GAR + ';color:#8E6222;text-shadow:2.5px 5px 3.5px rgba(96,70,30,.18)}' +
    /* le fil continue sur le papier, de part et d'autre de la vitre ; dessous, il se décale : c'est l'épaisseur du verre */
    '.bd-z{position:absolute;height:1.8px;pointer-events:none;background:#B0802F;box-shadow:.5px 1.5px 1.5px rgba(96,70,30,.35)}.bd-z.r{background:rgba(142,110,60,.5);height:1.1px;box-shadow:none}' +
    /* 1 : la lumière dans la tranche */
    '.bd-u{position:absolute;left:0;pointer-events:none;z-index:4}.bd-p::after{content:"";position:absolute;left:0;right:0;top:100%;height:14px}' +
    /* le bas du titre, vu à travers le verre */
    '.bd-v{position:absolute;inset:0;border-radius:12px;overflow:hidden;z-index:1;pointer-events:none}.bd-t.tan{color:#BCA173}.bd-v .bd-t{opacity:.62;transform-origin:50% 0;text-shadow:0 0 2.4px rgba(188,161,115,.9),0 2px 3px rgba(188,161,115,.5)}' +
    /* le reflet d'une fenêtre : il passe sur la plaque quand on voyage */
    '.bd-r{position:absolute;inset:3px 3px 2px;border-radius:8px;overflow:hidden;pointer-events:none;z-index:2}.bd-r i{position:absolute;top:-60%;bottom:-60%;left:0;width:16%;transform:translateX(var(--rx,20%)) skewX(-24deg);background:linear-gradient(90deg,rgba(255,255,255,0) 0,rgba(255,255,255,.5) 3%,rgba(255,255,255,.18) 58%,rgba(255,255,255,.03) 60%,rgba(255,255,255,.03) 65%,rgba(255,255,255,.32) 67%,rgba(255,255,255,0) 100%)}' +
    /* la vue immersive : une plaque de verre dans le paysage, en haut à droite ; pendant le voyage à la molette, elle rend la page ; en immersion, la même plaque, à la même place, en fait sortir */
    '.bd-im{position:fixed;z-index:1100;right:34px;top:30px}html.imm .bd-im{display:none}.bd-im .zpil{position:static!important;transform:none!important;display:block!important}' +
    BV('') + '{position:relative;isolation:isolate;display:block;box-sizing:border-box;margin:0;opacity:1;transform:none;cursor:pointer;font:400 25px/1 ' + CAS + ';letter-spacing:.022em;text-transform:none;white-space:nowrap;color:#1E1711;-webkit-text-stroke:.3px;padding:20px 32px 22px;border:0;border-radius:11px;' +
    'background:linear-gradient(180deg,rgba(255,255,255,.4) 0,rgba(255,254,250,.2) 52%,rgba(255,255,255,.34) 100%);-webkit-backdrop-filter:blur(5px) saturate(1.25);backdrop-filter:blur(5px) saturate(1.25);' +
    'box-shadow:0 24px 32px -18px rgba(40,34,20,.6),0 7px 12px -5px rgba(40,34,20,.3);transition:background .35s,color .5s,opacity .6s;-webkit-tap-highlight-color:transparent}' +
    BV('::before') + '{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;' + VERRE(.8) + '}' +
    /* le reflet d'une fenêtre, derrière les mots ; il traverse la plaque quand on s'en approche */
    BV('::after') + '{content:"";position:absolute;inset:2px;z-index:-2;border-radius:9px;pointer-events:none;background:linear-gradient(112deg,rgba(255,255,255,0) 40%,rgba(255,255,255,.66) 41.5%,rgba(255,255,255,.26) 52%,rgba(255,255,255,0) 53%,rgba(255,255,255,0) 55.5%,rgba(255,255,255,.36) 56.5%,rgba(255,255,255,.06) 61%,rgba(255,255,255,0) 62%) 0 0/300% 100% no-repeat;background-position:62% 0;transition:background-position 1.2s cubic-bezier(.3,.1,.2,1),opacity .5s}' +
    BV(':hover') + '{background:linear-gradient(180deg,rgba(255,255,255,.7) 0,rgba(255,253,248,.5) 46%,rgba(255,255,255,.62) 100%)!important;color:#1E1711!important}' + BV(':hover::after') + '{background-position:30% 0}' +
    /* la nuit étoilée de la dernière époque : le verre s'assombrit avec le ciel, les mots s'éclairent */
    BV('', 1) + '{color:#FBF5E9;background:linear-gradient(180deg,rgba(255,255,255,.16) 0,rgba(255,255,255,.07) 50%,rgba(255,255,255,.13) 100%)}' + BV('::after', 1) + '{opacity:.42}' +
    BV(' kbd') + '{font:italic 400 17px/1 ' + GAR + ';letter-spacing:0;text-transform:none;color:inherit;background:none;border:0;box-shadow:none;padding:0;margin:0 0 0 .7em;opacity:.66;-webkit-text-stroke:0}' +
    'html .bd-im button.zvyb,.bd-im .zvyb svg{display:none}html.zvoy .bd-im button.zvyb{display:block}html.zvoy .bd-im button.zim{display:none}' +
    'html.so button.zso,html.so button.oex{position:fixed;right:34px;top:30px}html.so button.zso{display:none}html.so.imm button.zso{display:block}html.so.imm.calme button.zso{opacity:0}' +
    '@media (max-width:760px){.bd-im{right:12px;top:12px}' + BV('') + '{font-size:19px;padding:14px 21px 15px;border-radius:9px}html.so button.zso,html.so button.oex{right:12px;top:12px}' + BV('::before') + '{' + VERRE(.62) + '}html .bd-p::before{' + VERRE(.7) + '}.bd-r i{width:44%}.bd-f.gl{-webkit-mask-image:linear-gradient(90deg,transparent 6px,#000 26px,#000 calc(100% - 26px),transparent calc(100% - 6px));mask-image:linear-gradient(90deg,transparent 6px,#000 26px,#000 calc(100% - 26px),transparent calc(100% - 6px))}}';
  d.head.appendChild(css);

  window.__socle = function (A) {
    var R = el('div', 'bd zlnv'), T = el('h2', 'bd-t'), IM = el('div', 'bd-im'), OE = el('p', 'bd-o'), AN = el('p', 'bd-a'), PL = el('div', 'bd-p'), FR = el('div', 'bd-f'), CV = el('canvas', 'bd-c'), RE = el('div', 'bd-r', '<i></i>'), TE = null, VT = null, ZG = null, ZD = null, LU = null, ep = EP,
      st0 = window.__zst(), n = st0.k.length, PAR = [], NP = st0.it.length, noms = [], NB = [], DT = [], tel = false, bas = false, W = 0, F = 60, base = 0, em = 7, pk = '', dt = 16, t0 = 0, NUIT = 171.75, nu = false,
      xP = 34, wP = 0, hP = 0, D = 1, y1 = 0, y2 = 0, y3 = 0, WN = [], WD = [], HN = 11, HD = 13, S0 = 1, XC = [], CW = [], XB = [], off = 0, Li = 0, pad = 0, Wt = 0, gl = false, hv = -1, he = -1, hf = 0, sx = -1, sy = 0, OW = [], EX = [], dr = null, fl = -1, lu = -1, dk = '', oe = null, ae = null, of = 1, onx = '', PE = {}, k0, sui = REG, bt = 0, fo = 23, i;
    for (i = 0; i < n; i++) { k0 = A.nom(i); noms.push(k0.charAt(0).toUpperCase() + k0.slice(1)); PAR.push(0); } st0.it.forEach(function (o) { PAR[o.k]++; });
    if (PIED) { TE = el('div', 'bd-t tan'); TE.setAttribute('aria-hidden', 'true'); T.classList.add('tan'); VT = el('div', 'bd-v'); VT.appendChild(TE); PL.appendChild(VT); }
    if (REG) { LU = el('canvas', 'bd-u'); PL.appendChild(LU); } else { ZG = el('div', 'bd-z'); ZD = el('div', 'bd-z r'); R.appendChild(ZG); R.appendChild(ZD); }
    PL.appendChild(FR); PL.appendChild(RE); FR.appendChild(CV); R.appendChild(PL); R.appendChild(T); R.appendChild(OE); R.appendChild(AN); A.bb.appendChild(R); d.body.appendChild(IM); A.pp(IM);
    FR.setAttribute('role', 'group');
    noms.forEach(function (t, k) { var b = el('button', cap ? 'cap' : 'cas', A.ord(t)), p = el('p', 'bd-d'); b.type = 'button'; b.onclick = function (e) { e.stopPropagation(); vaEpoque(k); }; FR.appendChild(b); FR.appendChild(p); NB.push(b); DT.push(p); });

    /* ——— le titre, comme le logo : « THE ART of ADORNMENT » ——— */
    function morceaux(t) {
      if (/[\u2e80-\u9fff\uf900-\ufaff]/.test(t)) return [['c', t]];
      var P = []; t.split(' ').forEach(function (m, j) {
        if (j) P.push(['', ' ']); if (/^(des|du|de|of|dei|della|degli)$/i.test(m)) { P.push(['i', m.toLowerCase()]); return; }
        m = m.toUpperCase(); if (/^[AÂÀ]/.test(m)) { P.push(['em', m[0]]); m = m.slice(1); } P.push(['', m]);
      }); return P;
    }
    function ecritTitre(e) { var P = morceaux(A.titre()); e.innerHTML = P.map(function (p) { return p[0] && p[0] !== 'c' ? '<' + p[0] + '>' + p[1] + '</' + p[0] + '>' : p[1]; }).join('') + '<s></s>'; e.classList.toggle('cj', P[0][0] === 'c'); }
    /* le met à la taille f, la ligne de base en y, à partir de x (ou centré sur x) */
    function metTitre(e, f, x, y, c) {
      e.style.fontSize = f + 'px'; e.style.left = e.style.top = '0px'; var r = e.getBoundingClientRect(), b = e.lastChild.getBoundingClientRect().bottom - r.top;
      e.style.left = Math.round(c ? x - r.width / 2 : x) + 'px'; e.style.top = (y - b).toFixed(1) + 'px'; return r.width;
    }
    function ligne(e) { var q = el('s', 'bd-s'); e.appendChild(q); var y = q.offsetTop + q.offsetHeight; e.removeChild(q); return y; }      // la ligne de base d'un mot, depuis le haut de sa boîte
    function hauteurs(f) {   // capitales, et avec l'accent
      var c = hauteurs.c || (hauteurs.c = d.createElement('canvas').getContext('2d')), t = A.titre(), cj = T.classList.contains('cj'); c.font = '400 ' + f + 'px ' + (cj ? CJK : CAS); var m = c.measureText(t.toUpperCase()), e = c.measureText('E');
      return cj ? [m.actualBoundingBoxAscent || f * .85, m.actualBoundingBoxAscent || f * .85, m.actualBoundingBoxDescent || f * .08] : [e.actualBoundingBoxAscent || f * .68, Math.max(m.actualBoundingBoxAscent || f * .9, f * .7), 0];
    }

    /* ——— où l'on est ——— */
    function bornes(k) { var s = window.__zst(); return [k ? s.k[k].z - .3 : s.mn, k < n - 1 ? s.k[k + 1].z - .3 : 181.1]; }
    function epo(z) { var s = window.__zst(), k = 0; while (k < n - 1 && z >= s.k[k + 1].z - .3) k++; return k; }
    /* l'époque ouverte, en continu : la suivante s'ouvre pendant que la précédente se referme, dans l'intervalle vide entre les deux */
    function ouv(z) { var k = epo(z), b = bornes(k); return k < n - 1 ? k + sm(b[1] - 2.6, b[1], z) : k; }
    function rang(z) { var it = window.__zst().it, m = it.length, j; if (z <= it[0].z) return 0; for (j = 0; j < m - 1; j++) if (z < it[j + 1].z) return j + (z - it[j].z) / Math.max(.01, it[j + 1].z - it[j].z); return m - 1; }
    function vaEpoque(k) { var s = window.__zst(); if (s.k[k]) A.va(s.k[k].z + .02); }
    function vaOeuvre(j) { var o = window.__zst().it[j]; if (o) A.va(o.z); }
    function an(v) { v = Math.round(v || 0); return A.mil(Math.abs(v)) + (v < 0 ? '<small>' + A.mots().av + '</small>' : v < 1000 ? '<small>' + A.mots().ap + '</small>' : ''); }
    function anDe(j) { var s = window.__zst(), y = String((window.__D[s.it[j].i] || {}).y || '').replace(/[\u2212\u2013-]/, '-').replace(/[^\d-]/g, ''); return parseInt(y, 10) || 0; }
    function nomDe(j) { var s = window.__zst(), c = s.cap && s.cap[s.it[j].i]; return c ? c[1] : ''; }
    /* la première fois, une phrase dit comment voyager ; elle laisse la place à l'œuvre dès le premier pas */
    function invite(st) { var h = invite.h || (invite.h = d.querySelector('.zhi')); if (invite.f || (h && h.classList.contains('off')) || st.z > st.mn + 1.2) { invite.f = 1; return ''; } return A.mots()[tel ? 'tel' : 'fri']; }
    /* les dates de chaque époque, celles du voyage lui-même (temps.js) ; l'Atlas écrit les siennes de la même façon */
    var BO = [[0, -3000], [-3000, 476], [476, 1492], [1492, 1600], [1600, 1715], [1715, 1789], [1789, 1914], [1910, 1940], [1945, 1975], [1975, 0]];
    function dates(k) { var b = BO[k], m = A.mots(), g = function (v) { return (v < 0 ? '\u2212' : '') + Math.abs(v); }; return !b[0] ? m.avt.replace('#', g(b[1])) : !b[1] ? m.dep.replace('#', g(b[0])) : g(b[0]) + ' \u2013 ' + g(b[1]); }
    function vers(v, c, tau) { return MO ? c : v + (c - v) * (1 - Math.exp(-dt / tau)); }

    /* ——— la mise en place ——— */
    function pose() {
      var H = innerHeight, k = [A.titre(), innerWidth, H, d.fonts ? d.fonts.status : ''].join('|'), h, hc, x1; if (k === pk) return; pk = k; W = innerWidth; D = Math.min(3, devicePixelRatio || 1);
      tel = W <= 760; sui = REG || tel; bas = !tel && H <= 800; R.classList.toggle('tel', tel); xP = tel ? 12 : 34; wP = W - 2 * xP; pad = tel ? 26 : 46;
      ecritTitre(T); T.style.fontSize = '100px'; em = T.getBoundingClientRect().width / 100;
      fo = bas ? 20 : 23; var fa = tel ? 20 : bas ? 28 : 34, lA; AN.style.display = PIED && tel ? 'none' : ''; AN.style.fontSize = fa + 'px'; AN.innerHTML = an(-142000); lA = AN.offsetWidth;
      if (PIED) {
        /* le titre au milieu ; un quart de ses lettres est derrière la vitre */
        hc = tel ? 25 : bas ? 35 : 42; F = Math.round(Math.min(hc / .7, (tel ? wP - 40 : W - 2 * (xP + lA + 32)) / em) * 10) / 10; h = hauteurs(F); base = Math.round((tel ? 8 : bas ? 7 : 9) + h[1]); hP = tel ? 72 : bas ? 74 : 80;
        var yP = Math.round(base - h[0] * .24), q = base - yP; metTitre(T, F, W / 2, base, true); T.style.clipPath = 'inset(-60px -60px ' + (T.getBoundingClientRect().bottom - R.getBoundingClientRect().top - yP).toFixed(1) + 'px -60px)'; T.style.webkitClipPath = T.style.clipPath;
        ecritTitre(TE); metTitre(TE, F, W / 2 - xP, q + 2.4, true); TE.style.transform = 'scale(1.004,1.03)'; pl(yP); bt = yP - (tel ? 8 : 11); y3 = hP - (tel ? 18 : 14);
        if (ACC) { y1 = tel ? 40 : bas ? 34 : 37; y2 = y3 - (tel ? 0 : bas ? 14 : 15); } else { y1 = tel ? 40 : bas ? 31 : 34; y2 = y1 + (tel ? 0 : bas ? 15 : 17.5); }
      } else {
        /* le titre à gauche, l'œuvre et l'année à droite ; la plaque dessous (la réglette est deux fois plus basse) */
        hc = tel ? 24 : bas ? 30 : 34; F = Math.round(Math.min(hc / .7, L2() / em) * 10) / 10; h = hauteurs(F); base = Math.round((tel ? 9 : bas ? 7 : 8) + h[1]); hP = tel ? 70 : bas ? 75 : 84; metTitre(T, F, xP + (tel ? 4 : 6), base); bt = base; pl(base + (tel ? 12 : 12)); y3 = hP - (tel ? 18 : 14); y1 = tel ? 33 : bas ? 32 : 36; y2 = tel ? y1 : y3 - (bas ? 11 : 11.5);
        if (REG) { hP = tel ? 48 : bas ? 44 : 48; PL.style.height = hP + 'px'; R.style.height = (parseFloat(PL.style.top) + hP + (tel ? 19 : 23)) + 'px'; y1 = y2 = tel ? 31 : bas ? 28 : 31; y3 = hP; }
      }
      function L2() { return tel ? wP - lA - 24 : W * .4; }
      function pl(y) { PL.style.left = xP + 'px'; PL.style.width = wP + 'px'; PL.style.top = y + 'px'; PL.style.height = hP + 'px'; R.style.height = (y + hP + (tel ? 17 : bas ? 17 : 19)) + 'px'; }
      ep = tel ? .7 : EP; if (LU) { LU.width = Math.round(wP * D); LU.height = Math.round(44 * D); LU.style.width = wP + 'px'; LU.style.height = '44px'; LU.style.top = (hP - 10) + 'px'; }
      if (ZG) { ZG.style.left = '0px'; ZG.style.width = (xP + 1) + 'px'; ZD.style.left = (xP + wP - 1) + 'px'; ZD.style.width = (xP + 1) + 'px'; ZG.style.top = (parseFloat(PL.style.top) + y3 + 2.2) + 'px'; ZD.style.top = (parseFloat(PL.style.top) + y3 + 2.6) + 'px'; }
      CV.width = Math.round(wP * D); CV.height = Math.round(hP * D); CV.style.width = wP + 'px'; CV.style.height = hP + 'px'; 
      /* l'œuvre et l'année, sur le papier */
      var tw = T.getBoundingClientRect().width; AN.style.right = (xP + 6) + 'px'; AN.style.top = Math.round(bt - fa * .8) + 'px';
      OE.style.display = tel ? 'none' : '';
      if (PIED) { OE.style.left = (xP + 6) + 'px'; OE.style.right = ''; OE.style.maxWidth = Math.round((W - tw) / 2 - xP - 40) + 'px'; OE.style.textAlign = 'left'; }
      else { OE.style.textAlign = 'right'; OE.style.left = ''; }
      /* la place des époques */
      NB.forEach(function (b, j) { b.innerHTML = A.ord(noms[j]); b.style.fontSize = (cap ? (tel ? 10.5 : W < 1240 ? 10 : 11) : REG ? (tel ? 23 : bas ? 24 : cl(W / 1336 * 27, 22, 29)) : ACC ? (tel ? 25 : bas ? 28 : cl(W / 1336 * 33, 25, 36)) : tel ? 20 : cl(W / 1336 * 19, 14, 21)) + 'px'; DT[j].innerHTML = tel && !j && invite(window.__zst()) ? A.mots().tel.toLowerCase() : dates(j); DT[j].style.fontSize = (tel ? 15 : cl(W / 1336 * 16.5, 13.5, 17.5)) + 'px'; });
      S0 = REG ? (tel ? .74 : .65) : ACC ? (tel ? .68 : .53) : 1; HN = ligne(NB[0]); HD = ligne(DT[0]); OW = []; WN = NB.map(function (b) { return b.offsetWidth; }); WD = DT.map(function (b) { return b.offsetWidth; }); Li = wP - 2 * pad; fl = lu = -1; dk = ''; PE = {}; oe = ae = null;
    }

    /* la largeur de chaque époque : la place de son nom, ou celle de ses perles ; o, l'époque ouverte. Quand tout ne tient pas, la frise glisse sous le verre */
    function range(u) {
      var g = tel ? 34 : W < 1240 ? 14 : ACC ? 18 : 24, p = tel ? 13 : ACC ? 5 : 6.6, po = tel ? 17 : 13.5, s = 0, k, o, w, x; CW = []; XC = []; XB = [];
      for (k = 0; k < n; k++) {
        o = he >= 0 ? (k === he ? 1 : 0) : cl(1 - Math.abs(k - u), 0, 1); o = o * o * (3 - 2 * o); OW[k] = OW[k] == null ? o : vers(OW[k], o, he >= 0 || hf > 0 ? 120 : 30); o = ACC || tel ? OW[k] : 0;
        EX[k] = tel ? 50 * o : 0;
        w = ACC || tel ? EX[k] + mi(Math.max(WN[k] * S0 + g, PAR[k] * p + 14), Math.max(WN[k] + g + 16 + (sui ? WD[k] + 12 : 0), sui ? 0 : WD[k] + g + 16, PAR[k] * po + 26), o) : Math.max(WN[k] + g, WD[k] + g, PAR[k] * p + g); CW.push(w); s += w;
      }
      gl = s > Li + 1; Wt = Math.max(Li, s); var e = (Wt - s) / n; x = pad; for (k = 0; k < n; k++) { CW[k] += e; XC.push(x); for (var j = 0; j < PAR[k]; j++) XB.push(x + 10 + EX[k] + (CW[k] - 20 - EX[k]) * (j + .5) / PAR[k]); x += CW[k]; }
    }
    function xDe(f) { var j = cl(Math.floor(f), 0, NP - 1); return mi(XB[j], XB[Math.min(NP - 1, j + 1)], f - j); }
    function fDe(x) { if (x <= XB[0]) return 0; for (var j = 0; j < NP - 1; j++) if (x < XB[j + 1]) return j + (x - XB[j]) / Math.max(.01, XB[j + 1] - XB[j]); return NP - 1; }

    /* les perles : un peu de relief, et leur ombre sur le papier, sous l'épaisseur du verre */
    function perle(r, c, a) {
      var q = [r, c].join(), m = 14, g, s, w = Math.ceil(r * 2 + 2 * m); if (PE[q]) return PE[q]; s = d.createElement('canvas'); s.width = s.height = Math.ceil(w * D); g = s.getContext('2d'); g.scale(D, D);
      g.save(); g.shadowColor = 'rgba(74,50,18,' + (c ? .5 : .24) + ')'; g.shadowBlur = (r * .8 + 1.4) * D; g.shadowOffsetX = r * .35 * D; g.shadowOffsetY = (r * .8 + 2.2) * D; g.fillStyle = c ? '#A87A2C' : 'rgba(150,118,68,.55)'; g.beginPath(); g.arc(w / 2, w / 2, r, 0, 6.2832); g.fill(); g.restore();
      if (c) { var l = g.createRadialGradient(w / 2 - r * .34, w / 2 - r * .42, r * .05, w / 2, w / 2, r); l.addColorStop(0, '#F8E6B4'); l.addColorStop(.3, '#D2A552'); l.addColorStop(.72, '#A87628'); l.addColorStop(1, '#7E5517'); g.fillStyle = l; g.beginPath(); g.arc(w / 2, w / 2, r, 0, 6.2832); g.fill(); }
      s._w = w; return PE[q] = s;
    }
    function met(g, s, x, y) { g.drawImage(s, x - s._w / 2, y - s._w / 2, s._w, s._w); }
    function fil(g, a, b, c, w, o) { if (b <= a) return; g.save(); g.shadowColor = 'rgba(74,50,18,' + o + ')'; g.shadowBlur = 2.4 * D; g.shadowOffsetX = 1 * D; g.shadowOffsetY = 3.4 * D; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(a, y3); g.lineTo(b, y3); g.stroke(); g.restore(); }

    /* la réglette : la lumière d'or entre par la gauche dans la tranche du verre et avance avec le voyage ; elle se répand un peu sur le papier ; un éclat par œuvre */
    function lumiere(x, f) {
      var g = LU.getContext('2d'), h = TR * ep, y = 10 + .4, x0 = 9 * ep, x1 = wP - 9 * ep, l, j, q; x = cl(x, x0 + 1, x1); g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, wP, 44);
      /* sur le papier */
      g.save(); g.globalCompositeOperation = 'source-over'; l = g.createLinearGradient(0, y + h, 0, y + h + 20); l.addColorStop(0, 'rgba(226,166,58,.5)'); l.addColorStop(.35, 'rgba(226,166,58,.22)'); l.addColorStop(1, 'rgba(226,166,58,0)'); g.fillStyle = l; g.fillRect(x0, y + h, x - x0, 20);
      l = g.createLinearGradient(x - 46, 0, x + 6, 0); g.globalCompositeOperation = 'destination-out'; l.addColorStop(0, 'rgba(0,0,0,0)'); l.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = l; g.fillRect(x - 46, y, 60, 34); l = g.createLinearGradient(x0, 0, x0 + 30, 0); l.addColorStop(0, 'rgba(0,0,0,1)'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(x0 - 1, y, 31, 34); g.restore();
      /* dans la tranche */
      l = g.createLinearGradient(0, y, 0, y + h); l.addColorStop(0, '#FFE9B4'); l.addColorStop(.3, '#E9B550'); l.addColorStop(.75, '#C98F2C'); l.addColorStop(1, '#F3CD7C'); g.fillStyle = l; g.fillRect(x0, y, x - x0, h);
      for (j = 0; j < NP; j++) { q = XB[j] + off; if (q < x0 || q > x1) continue; g.fillStyle = q <= x + .5 ? 'rgba(255,250,232,.95)' : 'rgba(120,104,72,.55)'; g.beginPath(); g.arc(q, y + h / 2, j === hv ? 2.6 : q <= x + .5 ? 1.25 : 1.1, 0, 6.2832); g.fill(); }
      /* l'endroit où l'on est */
      l = g.createRadialGradient(x, y + h / 2, 0, x, y + h / 2, 15); l.addColorStop(0, 'rgba(255,250,228,1)'); l.addColorStop(.18, 'rgba(255,232,170,.95)'); l.addColorStop(.42, 'rgba(240,190,90,.42)'); l.addColorStop(1, 'rgba(232,170,60,0)'); g.fillStyle = l; g.fillRect(x - 16, y + h / 2 - 16, 32, 32);
    }

    /* un nom d'œuvre s'écrit toujours en entier : à côté du titre du milieu, sur deux lignes s'il le faut ; ailleurs, un peu plus petit */
    function ecritOeuvre(t) {
      if (tel) return; var s = OE.style, m = parseFloat(s.maxWidth) || 400, l; s.whiteSpace = 'nowrap'; s.lineHeight = 1.2; s.fontSize = fo + 'px'; s.top = 'auto'; OE.textContent = t; l = OE.scrollWidth;
      if (l > m) { if (PIED || fo * m / l < 17) { s.whiteSpace = 'normal'; s.lineHeight = 1.02; s.fontSize = cl(Math.min(fo * .86, fo * 1.72 * m / l), 13, fo) + 'px'; } else s.fontSize = fo * m / l + 'px'; }
      s.visibility = OE.scrollWidth > m + 2 || OE.offsetHeight > bt - 2 ? 'hidden' : '';
      s.top = (bt - OE.offsetHeight + parseFloat(s.fontSize) * (s.whiteSpace === 'normal' ? .22 : .3)).toFixed(1) + 'px';
    }

    function suit(st) {
      var u = ouv(st.z), f = dr && dr.on ? dr.f : rang(st.z), xm, k, o, q, c = -1;
      /* lâchée, la perle attend le paysage là où on l'a menée ; s'il s'arrête en route, elle le rejoint */
      if (tn) { if (Math.abs(st.z - tn.z) > .002) { tn.z = st.z; tn.t = t0; } if (dr || Math.abs(f - tn.f) < .04 || t0 - tn.t > 700) tn = null; else { f = tn.f; u = st.it[f].k; } }
      if (fl < 0) fl = f; fl = vers(fl, f, dr ? 40 : 90);
      /* la souris : au-dessus, elle ouvre l'époque ; près du fil, elle montre l'œuvre */
      hf = Math.max(0, hf - dt); o = dr && dr.on && !tel ? dr.xc : dr ? -1 : sx;
      if (dr && dr.on && tel) { k = st.it[Math.round(dr.f)].k; if (k !== he) { he = k; hf = 700; } } else if (o >= 0 && XC.length) { k = epoDe(o); if (k !== he) { he = k; hf = 700; } hv = !dr && sy > y3 - (REG ? 11 : 17) ? sous(o) : -1; } else if (he >= 0 && !dr) { he = -1; hf = 700; hv = -1; }
      range(u); if (dr && dr.on && !tel) dr.f = cl(fDe(dr.xc - off), 0, NP - 1); xm = xDe(fl);
      off = gl ? cl(wP / 2 - xm, wP - pad - (pad + Wt), 0) : 0; if (gl !== FR._g) { FR._g = gl; FR.classList.toggle('gl', gl); }
      k = epo(st.z); if (dr && dr.on || tn) k = st.it[Math.round(tn ? tn.f : dr.f)].k;
      q = [xm.toFixed(1), off.toFixed(1), u.toFixed(3), hv, k, onx, OW.map(function (v) { return v.toFixed(3); })].join(); if (q !== dk) {
        dk = q; var g = CV.getContext('2d'), a = -off - 2, b = -off + wP + 2; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, wP, hP); g.translate(off, 0);
        /* le fil : d'or jusqu'à l'endroit où l'on est, seulement gravé ensuite */
        if (REG) lumiere(xm + off, fl); else { fil(g, xm, b, 'rgba(142,110,60,.45)', 1.1, .12); fil(g, a, xm, '#B0802F', 1.8, .4);
        var rb = tel ? 2.6 : 2.4; for (var j = 0; j < NP; j++) { var x = XB[j]; if (x + off < -8 || x + off > wP + 8) continue; o = ACC ? .7 + .5 * OW[st.it[j].k] : 1; met(g, perle(Math.round((j === hv ? 4.6 : rb * o) * 5) / 5, j <= fl + .02 || j === hv ? 1 : 0), x, y3); }
        met(g, perle(tel ? 6 : 6.2, 1), xm, y3); }
        /* les époques et leurs dates */
        for (var e = 0; e < n; e++) {
          o = OW[e]; var s = ACC ? mi(S0, 1, o) : 1, w = WN[e] * s, cx = XC[e] + CW[e] / 2, wt = w + (sui ? o * (WD[e] + 12) : 0), xl = cx - wt / 2;
          /* sur la frise qui glisse, le nom de l'époque où l'on est reste en vue */
          if (gl && o > 0) { var ga = Math.max(XC[e] + 4, Math.min(26 - off, XC[e] + CW[e] - w - 14)), gb = Math.max(ga, Math.min(XC[e] + CW[e] - wt - 4, wP - 30 - wt - off)); xl = mi(xl, cl(xl, ga, gb), o); }
          var yb = y1 - HN * s; NB[e].style.transform = 'translate3d(' + (xl + off).toFixed(2) + 'px,' + yb.toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')'; NB[e].style.opacity = mi(ACC ? .7 : .66, 1, o).toFixed(3);
          var li = sui ? cl(1 + Math.min(XC[e] + CW[e] - xl - wt - (tel ? 0 : 8), gl ? wP - 16 - xl - wt - off : 9) / 9, 0, 1) : 1;
          DT[e].style.transform = 'translate3d(' + ((sui ? xl + w + 12 : cx - WD[e] / 2) + off).toFixed(2) + 'px,' + (y2 - HD).toFixed(1) + 'px,0)'; DT[e].style.opacity = ACC || tel ? (o < .5 ? 0 : (o - .5) * 2 * li).toFixed(3) : mi(.8, 1, o).toFixed(3);
        }
      }
      if (tel && !invite(st) && DT[0]._i !== 1 && OW[0] < .4) { DT[0]._i = 1; DT[0].innerHTML = dates(0); WD[0] = DT[0].offsetWidth; }
      /* sur le papier : l'œuvre où l'on est (ou celle que l'on montre du doigt), et l'année qui court */
      c = hv >= 0 ? hv : dr && dr.on ? Math.round(dr.f) : tn ? tn.f : -1; var j0 = Math.round(fl), nr = c >= 0 ? c : Math.abs(st.it[j0].z - st.z) < 1.15 ? j0 : -1, iv = invite(st), tx = iv && c < 0 ? iv : nr >= 0 ? nomDe(nr) : '', ta = an(c >= 0 ? anDe(c) : st.yr);
      if (ta !== ae) { ae = ta; AN.innerHTML = ta; if (!PIED) { OE.style.right = (xP + 6 + AN.offsetWidth + 22) + 'px'; OE.style.maxWidth = Math.max(0, W - T.getBoundingClientRect().right - xP - AN.offsetWidth - 70) + 'px'; } }
      if (tx !== oe) { if (oe === null || MO) { ecritOeuvre(tx); of = 1; } else if (of > 0) of = -.001; oe = tx; }
      if (of < 1) { if (of < 0) { of -= dt / 170; if (of <= -1) { ecritOeuvre(oe); of = .001; } } else of = Math.min(1, of + dt / 260); OE.style.opacity = (of < 0 ? 1 + of : of).toFixed(3); }
      if (lu < 0) lu = f / NP; lu = vers(lu, hv >= 0 ? hv / NP : fl / NP, 260); RE.firstChild.style.setProperty('--rx', (lu * (tel ? 210 : 560) - 20).toFixed(2) + '%');
    }
    /* ——— la main ——— */
    function bouton(e) { return e.target.closest && e.target.closest('button'); }
    function xZ(e) { return e.clientX - PL.getBoundingClientRect().left; }
    function sous(x) { x -= off; var b = 0, m = 1e9; XB.forEach(function (a, j) { var e = Math.abs(a - x); if (e < m) { m = e; b = j; } }); return b; }
    function prend(x, y) { dr = { x: x, y: y, xc: x, on: false, f: rang(window.__zst().z), f0: rang(window.__zst().z) }; }
    /* à l'ordinateur, la perle suit la souris ; au téléphone, le doigt tire la frise */
    function tire(x) { if (Math.abs(x - dr.x) > 5) dr.on = true; dr.xc = x; if (dr.on) { dr.f = cl(tel ? dr.f0 - (x - dr.x) / 17 : fDe(x - off), 0, NP - 1); hv = -1; } }
    function epoDe(x) { x -= off; for (var k = 0; k < n - 1; k++) if (x < XC[k] + CW[k]) return k; return n - 1; }
    /* lâcher : là où l'on a tiré ; un simple clic : près du fil, l'œuvre ; au-dessus, l'époque */
    function lache(non) { if (!dr) return; var o = dr; dr = null; if (non) { hv = -1; return; } tL = Date.now(); if (o.on) { var s = window.__zst(); tn = { f: Math.round(o.f), z: s.z, t: t0 }; vaOeuvre(tn.f); } else if (o.y > y3 - (REG ? 11 : 17)) vaOeuvre(sous(o.x)); else vaEpoque(epoDe(o.x)); if (tel) hv = -1; }
    var tL = 0, tn = null;
    function yZ(e) { return e.clientY - PL.getBoundingClientRect().top; }
    PL.addEventListener('pointerdown', function (e) { if (e.button || bouton(e)) return; prend(xZ(e), yZ(e)); try { PL.setPointerCapture(e.pointerId); } catch (_) { } });
    PL.addEventListener('pointermove', function (e) { var x = xZ(e); if (e.pointerType === 'mouse') { sx = x; sy = yZ(e); } if (dr) tire(x); });
    PL.addEventListener('pointerup', function () { lache(); }); PL.addEventListener('pointercancel', function () { lache(true); }); PL.addEventListener('pointerleave', function () { sx = -1; });
    PL.addEventListener('click', function (e) { e.stopPropagation(); if (bouton(e) || Date.now() - tL < 500) return; prend(xZ(e), yZ(e)); lache(); });
    /* au téléphone, la page garde le doigt, pour défiler librement : elle nous passe un simple toucher (un clic) et, par __verre, le glissé commencé sur la plaque */
    window.__verre = function (t, x, y) {
      if (R.offsetParent === null) return false; var r = PL.getBoundingClientRect();
      if (t === 'pris') { if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false; prend(x - r.left, y - r.top); return true; }
      if (dr) { if (t === 'tire') tire(x - r.left); else if (t === 'leve' && dr.on) lache(); else { dr = null; } } return true;
    };

    return { pose: pose, suit: function (st, t) { dt = MO ? 1e4 : cl(t - t0, 0, 70) || 0; t0 = t; var u = st.z > NUIT; if (u !== nu) { nu = u; de.classList.toggle('nui', u); } if (W && R.offsetParent !== null) suit(st); }, titre: function () { pk = ''; } };
  };
})();
