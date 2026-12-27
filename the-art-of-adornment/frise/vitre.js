/* The Art of Adornment · Le Fil des âges : LA VITRE, mise au net (?vt=1 à 3 ; sans ce paramètre, rien ne change).
   27 décembre 2026, Laura-Rachel : « le verre initial était très bien, il faut juste l'améliorer ».
   Le verre est celui du 23 décembre, au trait près (habillage.js) : sa matière, son arête, son épaisseur, et le grand titre dont les pieds se voient au travers.
   Ce qui change est dessus : plus rien ne passe sur le titre ; les dix époques tiennent toujours sur une seule ligne, d'un bout à l'autre, dans la lettre du titre ;
   les reflets avancent sur le verre avec le voyage ; « Voir en immersion » est sur le même verre, en haut à droite du paysage.
   1 : LES DATES. Chaque époque porte les siennes ; les œuvres d'une époque viennent à leur place quand la main s'y pose.
   2 : LES BIJOUX. L'époque où l'on est s'ouvre : ses dates à côté de son nom, ses œuvres dessous.
   3 : COMME AVANT, MIS AU NET. Une seule époque sur la vitre : son nom à gauche, ses œuvres et leurs années au milieu, l'année que l'on traverse à droite.
   Au téléphone et dans une fenêtre étroite, une époque à la fois, entre deux flèches ; la vitre suit le doigt.
   habillage.js garde la main sur la scène, le titre et le verre ; il appelle plaque() (la hauteur de la vitre), pose() (mise en place), suit() (à chaque image) et titre() (autre langue). */
(function () {
  'use strict';
  var VT = +((location.search.match(/[?&]vt=([1-3])/) || [])[1] || 0); if (!VT || !/[?&]hb=8/.test(location.search)) return;
  var d = document, de = d.documentElement, GAR = '"EB Garamond","Noto Serif SC",Georgia,serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif', MO = matchMedia('(prefers-reduced-motion:reduce)').matches, BIJ = VT === 2, SEU = VT === 3;
  function el(t, c, h) { var e = d.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sm(a, b, v) { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  function mi(a, b, t) { return a + (b - a) * t; }
  de.classList.add('so', 'vt');
  /* les boutons de verre : « Voir en immersion », « Reprendre la revue », « Sortir », et « Fermer » quand on regarde une œuvre de près (oeuvre.js) */
  function BV(q, h) { return ['.bd-im button.zim', '.bd-im button.zvyb', 'button.zso', 'button.oex'].map(function (b) { return 'html.vt' + (h || '') + ' ' + b + q; }).join(','); }
  /* 27 décembre, 14 h 19, Laura-Rachel, devant deux gros boutons en relief : « ultra laid ». Plus de boutons : des mots, en grand.
     BT 1 : sur une seule feuille de verre, en haut à droite du paysage, le verre des cartels ; 2 : sur la ligne du titre, en toutes lettres ; 3 : comme 1, et le titre au bout de la vitre, sur le même rang qu'elle */
  var BT = +((location.search.match(/[?&]bt=([1-3])/) || [])[1] || 0); try { BT = BT || +((parent.location.search.match(/[?&]bt=([1-3])/) || [])[1] || 0); } catch (_) { } BT = BT || 1; var FEU = BT !== 2, RANG = BT === 3;
  function BA(q) { return ['fe', 'ba'].map(function (c) { return ['zvyb', 'zim'].map(function (b) { return 'html.vt .bd-im.' + c + ' button.' + b + q; }).join(','); }).join(','); }
  /* le verre des cartels du paysage (index.html, .zca) : une feuille mince, qui laisse passer ce qu'elle couvre */
  var VC = 'background:linear-gradient(145deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.34) 34%,rgba(255,255,255,.24) 60%,rgba(255,255,255,.36) 100%);-webkit-backdrop-filter:blur(9px) saturate(1.6) brightness(1.06);backdrop-filter:blur(9px) saturate(1.6) brightness(1.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.92),inset 0 0 18px rgba(255,255,255,.22),0 0 0 .5px rgba(120,108,92,.2),0 30px 54px -34px rgba(60,48,36,.5),0 12px 24px -18px rgba(60,48,36,.3)',
    VN = 'background:linear-gradient(145deg,rgba(214,226,255,.24) 0%,rgba(190,206,246,.12) 40%,rgba(214,226,255,.16) 100%);box-shadow:inset 0 0 0 1px rgba(236,242,255,.6),0 30px 54px -34px rgba(6,10,26,.8)';
  /* le même verre que la plaque : le reflet en biais, la face claire, l'arête blanche, l'épaisseur verte au bas */
  var REF = 'linear-gradient(112deg,rgba(255,255,255,0) 26%,rgba(255,255,255,.5) 29%,rgba(255,255,255,.12) 56%,rgba(255,255,255,0) 59%,rgba(255,255,255,0) 63%,rgba(255,255,255,.3) 66%,rgba(255,255,255,.08) 74%,rgba(255,255,255,0) 77%)',
    BORD = 'inset 0 1.5px 0 #fff,inset 1px 0 0 rgba(255,255,255,.65),inset -1px 0 0 rgba(255,255,255,.5),inset 0 -3px 0 rgba(192,212,200,.86),inset 0 -4.5px 0 rgba(255,255,255,.6)';
  /* posé tantôt sur un ciel pâle, tantôt sur un feuillage sombre, le petit verre rapproche les tons de ce qu'il couvre : ses lettres se lisent partout */
  var FIL = 'blur(4px) contrast(.7) brightness(1.17) saturate(1.3)';
  var css = el('style'); css.textContent =
    'html.vt .hbk>.hbm,html.vt .hbk>.hba,html.vt .hbk>.dhy,html.vt .hbk>.hbinv,html.vt .dhb>.dhn,html.vt .dhb>.dhpb,html.vt .dhb>.dhl{display:none!important}' +
    'html.vt .hbk{padding:0!important;cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    /* les reflets du verre se détachent de lui : ils avancent avec le voyage, dessous et par-dessus les lettres du titre */
    'html.nx.vt[data-dh="8"] .dhv{background:linear-gradient(180deg,rgba(255,255,255,.62) 0,rgba(255,252,246,.36) 14px,rgba(252,250,242,.3) 62%,rgba(255,255,255,.5) 100%)}html.vt .dhv::after{background:linear-gradient(180deg,rgba(255,255,255,.42) 0,rgba(255,255,255,0) 8px)}' +
    '.vt-r{position:absolute;left:0;top:0;bottom:0;width:calc(var(--rf)*26.5);pointer-events:none}.vt-r::before{content:"";position:absolute;inset:0;transform:skewX(-22deg);background:linear-gradient(90deg,rgba(255,255,255,0) 0,rgba(255,255,255,.34) 8%,rgba(255,255,255,.11) 61%,rgba(255,255,255,0) 67%,rgba(255,255,255,0) 73%,rgba(255,255,255,.2) 80%,rgba(255,255,255,.07) 94%,rgba(255,255,255,0) 100%)}' +
    '.vt-r.h::before{background:linear-gradient(90deg,rgba(255,255,255,0) 0,rgba(255,255,255,.22) 8%,rgba(255,255,255,.07) 61%,rgba(255,255,255,0) 67%)}' +
    /* les époques et leurs dates */
    '.vt-e{position:absolute;inset:0;border-radius:inherit}.vt-e.un{overflow:hidden}' +
    'html.vt .vt-e>button{position:absolute;left:0;top:0;margin:0;border:0;padding:0;background:none;cursor:pointer;white-space:nowrap;color:#1E1711;font:400 19.5px/1 ' + CAS + ';letter-spacing:.02em;-webkit-tap-highlight-color:transparent}' +
    'html.vt .vt-e>button::after{content:"";position:absolute;inset:-12px -10px}.vt-e button:focus{outline:none}.vt-e button:focus-visible{outline:1px solid #8A6224;outline-offset:5px;border-radius:3px}' +
    '.vt-e sup{font-size:.6em;line-height:0;position:relative;top:-.5em;vertical-align:baseline;margin:0 .06em 0 .02em}' +
    '.vt-d{position:absolute;left:0;top:0;margin:0;white-space:nowrap;pointer-events:none;font:italic 400 14.5px/1 ' + GAR + ';color:#86591A}.vt-d small{font-size:1em}' +
    /* 1 : les dates s'en vont avant les œuvres, et ne reviennent qu'une fois les œuvres parties : jamais l'un sur l'autre */
    '.vt-e.fd .vt-d{transition:opacity .3s ease .17s}.vt-e.fd.vt-oe .vt-d{transition:opacity .13s ease}' +
    '.vt-s{display:inline-block;width:0;height:0;vertical-align:baseline}' +
    /* les œuvres d'une époque, à la place des dates */
    '.vt-g{position:absolute;left:0;top:0;opacity:0;visibility:hidden;transition:opacity .16s ease,visibility 0s .16s}.vt-g.on{opacity:1;visibility:visible;transition:opacity .34s ease .15s}' +
    'html.vt .vt-g button{position:relative;display:inline-flex;align-items:center;justify-content:center;vertical-align:top;margin:0;border:0;padding:0;background:none;cursor:pointer;white-space:nowrap;color:#1E1711;-webkit-tap-highlight-color:transparent}' +
    '.vt-g span{position:relative;flex:0 0 auto;display:flex;align-items:center;justify-content:center}.vt-g img{display:block;transition:transform .35s cubic-bezier(.2,.7,.2,1);filter:drop-shadow(0 2px 2px rgba(58,42,20,.28))}' +
    '.vt-g i{font:400 19px/1 ' + CAS + ';font-style:normal;letter-spacing:.02em;transition:transform .35s cubic-bezier(.2,.7,.2,1)}.vt-g em{font:italic 400 17px/1 ' + GAR + ';color:#3A2F24;margin-left:12px}' +
    '.vt-g .cur img,.vt-g .cur i{transform:scale(1.14)}.vt-g .vu img,.vt-g .vu i{transform:scale(1.24)}.vt-g.lg .cur img,.vt-g.lg .cur i,.vt-g.lg .vu i{transform:none}.vt-g.lg .vu img{transform:scale(1.12)}' +
    /* 3 : ce qui s'en va est parti avant que la suite n'arrive */
    '.vt-g small,.vt-a{display:none}html.vt .vt-e.se>button,.vt-e.se .vt-d{opacity:0;visibility:hidden;transition:opacity .16s ease,visibility 0s .16s}html.vt .vt-e.se>button.la,.vt-e.se .vt-d.la{opacity:1;visibility:visible;transition:opacity .34s ease .15s}' +
    '.vt-e.se .vt-g small{display:block;position:absolute;left:50%;transform:translateX(-50%);font:italic 400 13.5px/1 ' + GAR + ';color:#86591A;transition:color .25s}.vt-e.se .vt-g .cur small,.vt-e.se .vt-g .vu small{color:#1E1711}.vt-e.se .vt-g em{display:none}' +
    '.vt-e.se .vt-a{display:block;position:absolute;margin:0;text-align:right;white-space:nowrap;pointer-events:none}.vt-a b{display:block;font:400 27px/1 ' + CAS + ';letter-spacing:.02em;color:#1E1711;font-variant-numeric:lining-nums}.vt-a i{display:block;font:italic 400 15px/1 ' + GAR + ';color:#86591A}' +
    /* 3 : le nom de l'œuvre que l'on touche s'écrit sous elle, à la place des années ; elles s'en vont avant qu'il n'arrive, il s'en va avant qu'elles ne reviennent */
    '.vt-e.se .vt-g small{transition:color .25s,opacity .3s ease .15s}.vt-e.se.nm .vt-g small{opacity:0;transition:opacity .12s ease}.vt-e>.vt-o{font-size:17px;line-height:1;transition:opacity .12s ease}.vt-e.nm>.vt-o{opacity:1;transition:opacity .26s ease .13s}.vt-e>.vt-o small{display:inline;font-size:1em;margin-left:.5em}' +
    /* quand la place manque, les années se taisent ; il reste le nom et l'année de l'œuvre que l'on a devant soi */
    '.vt-e.se .vt-g.po small{opacity:0!important}.vt-e.li .vt-a b,.vt-e.li .vt-a i{display:inline}.vt-e.li .vt-a i{margin-left:9px}' +
    /* les deux flèches, quand une seule époque tient sur la vitre */
    'html.vt .vt-e>.vt-f{display:none}html.vt .vt-e.fl>.vt-f{display:block;width:46px;height:100%;font:300 28px/1 "Cormorant Garamond",' + GAR + ';letter-spacing:0;color:#2A241E;opacity:.78;visibility:visible;transition:opacity .3s}html.vt .vt-e.fl>.vt-f.n{left:auto;right:0}html.vt .vt-e.fl>.vt-f.bout{opacity:.2}html.vt .vt-e>.vt-f::after{display:none}' +
    /* sur le papier, à côté du titre, du côté de la main : l'œuvre que l'on touche, les dates d'une époque, ou, au départ, comment voyager */
    '.vt-o{position:absolute;margin:0;pointer-events:none;white-space:nowrap;font:italic 400 17.5px/1.16 ' + GAR + ';color:#2F261D;opacity:0;transition:opacity .3s}.vt-o.on{opacity:1}.vt-o.dr{text-align:right}.vt-o small{display:block;font-size:.86em;color:#86591A}' +
    /* la vue immersive : le même verre, en petit, en haut à droite du paysage ; pendant le voyage à la molette, il rend la page ; en immersion, à la même place, il en fait sortir */
    '.bd-im{position:fixed;z-index:1100;right:30px;top:26px}html.imm .bd-im{display:none}.bd-im .zpil{position:static!important;transform:none!important;display:block!important}' +
    BV('') + '{position:relative;isolation:isolate;display:block;box-sizing:border-box;margin:0;opacity:1;transform:none;cursor:pointer;overflow:visible;font:400 24px/1 ' + CAS + ';letter-spacing:.012em;text-transform:none;white-space:nowrap;padding:18px 28px 20px;border:0;border-radius:18px;color:#1E1711;-webkit-tap-highlight-color:transparent;transition:color .35s,opacity .6s;' + VC + '}' +
    BV(':hover') + '{color:#8A6224!important;background-color:transparent!important}' +
    /* la nuit étoilée de la dernière époque : le petit verre prend la nuit, ses lettres s'éclairent */
    BV('', '.nui') + '{color:#FBF5E9;' + VN + '}' + BV(':hover', '.nui') + '{color:#fff!important}' +
    BV(' kbd') + '{font:italic 400 16px/1 ' + GAR + ';letter-spacing:0;text-transform:none;color:inherit;background:none;border:0;box-shadow:none;padding:0;margin:0 0 0 .7em;opacity:.7;-webkit-text-stroke:0}' +
    'html.vt .bd-im button.zvyb,.bd-im .zvyb svg{display:none}html.vt.zvoy .bd-im button.zvyb{display:block}html.vt.zvoy .bd-im button.zim{display:none}' +
    /* à l'ordinateur, les deux mots ensemble */
    '.bd-im.fe{border-radius:20px;padding:calc(var(--bz)*.72) calc(var(--bz)*1.2) calc(var(--bz)*.8);' + VC + '}html.vt.nui .bd-im.fe{' + VN + '}' +
    '.bd-im.ba{position:absolute;z-index:3;top:auto}.bd-im.fe .zpil,.bd-im.ba .zpil{display:flex!important;gap:calc(var(--bz)*1.75)}' +
    BA('') + '{display:block!important;height:auto;padding:0;border-radius:0;background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;font-size:var(--bz);letter-spacing:.012em;-webkit-text-stroke:0;text-align:center;transition:color .35s}' +
    BA(':hover') + '{color:#8A6224!important;background:none!important}' + BA(' kbd') + '{font-size:.7em}html.vt .bd-im.ct button.zvyb kbd{display:none}' + BA('.zap') + '{color:#8A6224;box-shadow:none;transform:none;background:none}' +
    'html.vt button.zso,html.vt button.oex{position:fixed;right:30px;top:26px}html.vt button.zso{display:none}html.vt.imm button.zso{display:block}html.vt.imm.calme button.zso{opacity:0}' +
    '@media (max-width:760px){.bd-im{right:12px;top:12px}' + BV('') + '{font-size:19px;padding:14px 19px 16px;border-radius:14px}html.vt button.zso,html.vt button.oex{right:12px;top:12px}}' +
    '@media (prefers-reduced-motion:reduce){.vt-g img,.vt-g i{transition:none}}';
  /* sur un seul rang, les dernières lettres du titre passent tout entières derrière la vitre : à peine plus douces que les autres */
  if (RANG) css.textContent += 'html.nx.vt[data-dh="8"] .dhG.dhGv{color:rgba(168,138,86,.62);text-shadow:0 0 var(--fl,1.5px) rgba(168,138,86,.55)}';
  d.head.appendChild(css);

  window.__socle = function (A) {
    var K = A.K, GL = K.querySelector('.dhv'), R1 = el('i', 'vt-r'), R2 = el('i', 'vt-r h'), E = el('div', 'vt-e'), OE = el('p', 'vt-o', '<span></span><small></small>'), IM = el('div', 'bd-im'),
      st0 = window.__zst(), D = window.__D || [], n = st0.k.length, NP = st0.it.length, noms = [], NB = [], DT = [], GR = [], OB = [], PRE = [], PAR = [], XN = [], XD = [], CE = [], OU = [],
      W = 0, hk = 0, pied = 0, tel = false, bas = false, un = false, s = 1, f = 19.5, fd = 14.5, xP = 40, yN = 0, yD = 0, wn = [], wd = [], HN = 1, HD = 1, pas = 0,
      gx = -1, uu = -1, sx = -1, sy = -1, he = -1, pk = -1, gs = -2, tq = 0, ov = -1, dr = null, tn = null, tL = 0, tP = -1e4, t0 = 0, dt = 16, ck = '', oe = '', ok = -2, oc = -2, nu = false, NUIT = 171.75, fo = -1, i, k0, AN = el('p', 'vt-a', '<b></b><i></i>'), GP = [], an0 = '', mt = '', gb = 9, GA = 46, LB = [];
    GL.insertBefore(R1, GL.firstChild); GL.appendChild(R2); K.appendChild(E); E.appendChild(AN); (SEU ? E : A.bb).appendChild(OE); d.body.appendChild(IM); A.pp(IM); E.setAttribute('role', 'group');
    for (i = 0; i < n; i++) { k0 = A.nom(i); noms.push(k0.charAt(0).toUpperCase() + k0.slice(1)); PAR.push(0); PRE.push(-1); OU.push(0); } st0.it.forEach(function (o, j) { if (PRE[o.k] < 0) PRE[o.k] = j; PAR[o.k]++; });
    noms.forEach(function (t, k) {
      var b = el('button', '', A.ord(t)), p = el('p', 'vt-d'), g = el('div', 'vt-g' + (PAR[k] < 4 ? ' lg' : '')); b.type = 'button'; b.onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 500) vaEpoque(k); };
      b.onfocus = function () { if (b.matches && b.matches(':focus-visible')) fo = k; }; b.onblur = function () { fo = -1; }; E.appendChild(b); E.appendChild(p); E.appendChild(g); NB.push(b); DT.push(p); GR.push(g);
    });
    /* les œuvres : les images de la scène, déjà là ; une date sans œuvre montre son année */
    st0.it.forEach(function (o, j) {
      var im = o.n.querySelector('img'), b = el('button'), sp = el('span'), q; b.type = 'button'; b.setAttribute('aria-label', nomDe(j) + ', ' + ((D[o.i] || {}).y || ''));
      if (o.pl || !im) { q = el('i'); q.textContent = (D[o.i] || {}).y || ''; } else { q = el('img'); q.alt = ''; q.draggable = false; q.decoding = 'async'; q.src = im.getAttribute('src'); } sp.appendChild(q); b.appendChild(sp); b._q = q;
      if (SEU && !o.pl) { q = el('small'); q.textContent = ((D[o.i] || {}).y || '').replace('-', '\u2212'); b.appendChild(q); }
      if (PAR[o.k] < 4) { q = el('em'); q.textContent = nomDe(j); b.appendChild(q); }
      b.onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 500) vaOeuvre(j); }; GR[o.k].appendChild(b); OB.push(b);
    });
    var FP = el('button', 'vt-f p', '&#8249;'), FN = el('button', 'vt-f n', '&#8250;');
    [[FP, -1, 'Époque précédente'], [FN, 1, 'Époque suivante']].forEach(function (a) { a[0].type = 'button'; a[0].setAttribute('aria-label', a[2]); a[0].onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 500) pasA(a[1]); }; E.appendChild(a[0]); });

    /* ——— où l'on est ——— */
    function bornes(k) { var q = window.__zst(); return [k ? q.k[k].z - .3 : q.mn, k < n - 1 ? q.k[k + 1].z - .3 : 181.1]; }
    function epo(z) { var q = window.__zst(), k = 0; while (k < n - 1 && z >= q.k[k + 1].z - .3) k++; return k; }
    /* en continu : une époque laisse la place à la suivante dans l'intervalle vide entre les deux */
    function ouv(z) { var k = epo(z), b = bornes(k); return k < n - 1 ? k + sm(b[1] - 2.6, b[1], z) : k; }
    function rang(z) { var it = window.__zst().it, m = it.length, j; if (z <= it[0].z) return 0; for (j = 0; j < m - 1; j++) if (z < it[j + 1].z) return j + (z - it[j].z) / Math.max(.01, it[j + 1].z - it[j].z); return m - 1; }
    function kLa() { return tn ? tn.k : epo(window.__zst().z); }
    function vaEpoque(k) { var q = window.__zst(); if (!q.k[k]) return; tn = { j: -1, k: k, z: q.k[k].z + .02, y: q.z, t: t0 }; A.va(tn.z); }
    function vaOeuvre(j) { var q = window.__zst(), o = q.it[j]; if (!o) return; tn = { j: j, k: o.k, z: o.z, y: q.z, t: t0 }; A.va(o.z); }
    function pasA(v) { vaEpoque(cl(kLa() + v, 0, n - 1)); }
    function an(v) { v = Math.round(v || 0); var m = v < 0 ? A.mots().av : v < 1000 ? A.mots().ap : ''; return A.mil(Math.abs(v)) + (m ? ' ' + m : ''); }
    function anDe(j) { var y = String((D[window.__zst().it[j].i] || {}).y || '').replace(/[\u2212\u2013-]/, '-').replace(/[^\d-]/g, ''); return parseInt(y, 10) || 0; }
    function nomDe(j) { var q = window.__zst(), c = q.cap && q.cap[q.it[j].i]; return c ? c[1] : ''; }
    /* la première fois, une phrase dit comment voyager ; elle s'en va au premier pas */
    function invite(st) { var h = invite.h || (invite.h = d.querySelector('.zhi')); if (invite.f || (h && h.classList.contains('off')) || st.z > st.mn + 1.2) { invite.f = 1; return ''; } return A.mots()[tel ? 'tel' : 'fri']; }
    /* les dates de chaque époque, celles du voyage lui-même (temps.js) ; l'Atlas écrit les siennes de la même façon */
    var BD = [[0, -3000], [-3000, 476], [476, 1492], [1492, 1600], [1600, 1715], [1715, 1789], [1789, 1914], [1910, 1940], [1945, 1975], [1975, 0]];
    function dates(k) { var b = BD[k], m = A.mots(), g = function (v) { return (v < 0 ? '\u2212' : '') + Math.abs(v); }; return !b[0] ? m.avt.replace('#', g(b[1])) : !b[1] ? m.dep.replace('#', g(b[0])) : g(b[0]) + ' \u2013 ' + g(b[1]); }
    function vers(v, c, tau) { return MO ? c : v + (c - v) * (1 - Math.exp(-dt / tau)); }
    function ligne(e) { var q = el('s', 'vt-s'); e.appendChild(q); var y = q.offsetTop + q.offsetHeight; e.removeChild(q); return y; }      // la ligne de base d'un mot, depuis le haut de sa boîte
    function larg(e) { return e.getBoundingClientRect().width; }

    /* ——— la mise en place ——— */
    function cle() { return [innerWidth, innerHeight, K.clientWidth, A.mots().fri, d.fonts ? d.fonts.status : ''].join('|'); }
    /* la hauteur de la vitre, p : ce que les pieds du titre y prennent (habillage.js). Les dix époques sur une ligne, si elles y tiennent lisiblement ; sinon une seule */
    /* 3 : la ligne du titre, au-dessus du verre. Le titre part du même aplomb que le nom de l'époque, les deux boutons finissent à celui de l'année ; w1 : la largeur du titre à 100 pixels */
    function gauche(t, b, w1) {
      if (!SEU) return null; var L, F, z, g = b ? 9 : 12, v = IM.querySelector('.zvyb'), w, q, x, y, e = !t && !FEU ? A.bb : d.body, wt;
      if (IM.parentNode !== e) e.appendChild(IM); IM.classList.toggle('fe', !t && FEU); IM.classList.toggle('ba', !t && !FEU); IM.style.right = IM.style.bottom = ''; mt = mots(); K.style.marginLeft = '0'; K.style.width = ''; L = K.clientWidth;
      if (t) return { x: 14, corps: Math.min(100 * (L - 28) / w1, innerHeight * .046, 36), haut: 0 };
      var mes = function () { IM.style.setProperty('--bz', z.toFixed(2) + 'px'); if (v && !de.classList.contains('zvoy')) { IM.classList.toggle('ct', z < 20 || v.textContent.length < 8); v.style.width = ''; v.style.width = Math.ceil(larg(v)) + 'px'; } return larg(IM); };
      F = Math.min(innerHeight * .054, 36 + innerHeight * .0195, 66); z = FEU ? cl(innerWidth * .0205, 17, b ? 23 : 28) : b ? 25 : 31; w = mes();
      if (RANG) {
        /* sur un seul rang : le titre à gauche, ses dernières lettres derrière la vitre */
        F = Math.min(innerHeight * .046, 30 + innerHeight * .018, L * .042); wt = F * w1 / 100; q = Math.round(wt * .81); K.style.marginLeft = q + 'px'; K.style.width = (L - q) + 'px'; GA = Math.round(wt - q) + 56; E.style.setProperty('--fl', (GA - 48) + 'px'); return { x: 0, corps: F, haut: 0, rang: b ? 60 : 68 };
      }
      if (FEU) return { x: 47, corps: F, haut: 0 };
      plaque(0, t, b); x = un ? 24 : 47; y = un ? 24 : 50; q = (L - x - y - 40) / (F * w1 / 100 + w); if (q < 1) { z = Math.max(16, z * q); w = mes(); F = Math.max(21, Math.min(F, 100 * (L - x - y - 30 - w) / w1)); }
      IM.style.right = (A.bb.clientWidth - K.offsetLeft - L + y) + 'px'; gb = g; return { x: x, corps: F, haut: IM.offsetHeight + g - z * .22 };
    }
    /* ce qui est écrit sur les boutons, hors du voyage : quand ils arrivent, ou dans une autre langue, la ligne se recompose */
    function mots() { return de.classList.contains('zvoy') ? mt : IM.textContent; }
    function plaque(p, t, b) {
      ck = ''; pied = p; tel = t; bas = b; W = K.clientWidth; xP = Math.round(cl(W * .033, 24, 48)); var S = cl(W / 1224, 1, 1.14) * (b ? .93 : 1), tot, j;
      NB.forEach(function (e, k) { e.innerHTML = A.ord(noms[k]); e.style.fontSize = '100px'; wn[k] = larg(e) / 100; DT[k].innerHTML = dates(k); DT[k].style.fontSize = '100px'; wd[k] = larg(DT[k]) / 100; });
      if (SEU && !t) {
        s = S; f = (RANG ? 27 : 25) * S; fd = 15 * Math.min(S, 1.08); un = false; for (j = 0; j < n; j++) { GP[j] = Math.min((PAR[j] < 4 ? 92 : 62) * S, (RANG ? W - (GA + 24 + Math.max(wn[j] * f, wd[j] * fd)) - 52 : W - 2 * (46 + 22 + Math.max(wn[j] * f + 11 + wd[j] * fd, 166 * S))) / PAR[j]); if (GP[j] < 36) un = true; }
        if (!un) return p + (b ? 58 : 67);
      }
      for (s = S; s > .7; s -= .01) { if (SEU) { s = .7; break; } f = 19.5 * s; fd = Math.max(12.5, 14.5 * Math.min(s, 1.08)); tot = 0; for (j = 0; j < n; j++) tot += BIJ ? wn[j] * f : Math.max(wn[j] * f, wd[j] * fd); if (BIJ) tot += Math.max.apply(0, wd) * fd + .5 * f; if (tot + (n - 1) * 1.2 * f <= W - 2 * xP) break; }
      un = t || s <= .7; if (un) { f = t ? 20 : 23; fd = t ? 15.5 : 17; for (tot = 0, j = 0; j < n; j++) tot = Math.max(tot, (wn[j] + .55) * f + wd[j] * fd); tot = Math.min(1, (W - 92) / tot); f *= tot; fd *= tot; return p + (t ? 34 : 46); }
      return p + (b ? 60 : 68);
    }
    function pose() {
      if (SEU && IM.parentNode === A.bb) IM.style.bottom = (A.bb.clientHeight - K.offsetTop + gb) + 'px';
      var k = cle(), j, g, x, l, m, q, o, r, w, h, z, a; if (k === ck || K.offsetParent === null) return; ck = k; hk = K.clientHeight; ok = oc = -2; gx = uu = -1; oe = '-';
      E.classList.toggle('un', un); E.classList.toggle('fl', un || SEU); E.classList.toggle('se', SEU && !un); E.classList.toggle('fd', !BIJ && !SEU && !un); yN = pied + (un ? (tel ? 21.5 : 29.5) : bas ? 24 : 27.5); yD = un || BIJ ? yN : yN + (bas ? 18 : 21); 
      NB.forEach(function (e, i) { e.style.fontSize = f + 'px'; DT[i].style.fontSize = fd + 'px'; DT[i]._t = null; wn[i] = larg(e); wd[i] = larg(DT[i]); }); HN = ligne(NB[0]); HD = ligne(DT[0]);
      if (SEU && !un) {
        h = Math.min(35.5, (bas ? 31 : 35) * s); q = E.querySelector('.vt-g small'); z = (13.5 * Math.min(s, 1.06)).toFixed(1); q.style.fontSize = z + 'px'; a = h + (bas ? 4 : 5.5); yD = pied + (bas ? 5 : 6) + a + ligne(q);      // les dates de l'époque, les années des œuvres et « avant notre ère » : une seule ligne de base
        yN = RANG ? yD - (bas ? 20 : 23) : yD; E.classList.toggle('li', !RANG); for (k = 0; k < n; k++) LB[k] = RANG ? Math.max(wn[k], wd[k]) : wn[k] + 11 + wd[k];
        NB.forEach(function (e, i) { e.style.top = (yN - HN).toFixed(1) + 'px'; e.style.transform = 'translate3d(' + GA + 'px,0,0)'; DT[i].style.top = (yD - HD).toFixed(1) + 'px'; DT[i].style.transform = 'translate3d(' + (RANG ? GA + 1 : GA + wn[i] + 11).toFixed(1) + 'px,0,0)'; e.style.opacity = DT[i].style.opacity = e.style.visibility = DT[i].style.visibility = ''; e.style.webkitTextStroke = '.3px'; });
        AN.style.display = RANG ? 'none' : ''; FP.style.left = RANG ? 'var(--fl)' : ''; AN.firstChild.style.fontSize = f + 'px'; AN.lastChild.style.fontSize = fd + 'px'; AN.style.right = '50px'; AN.style.top = '0'; [AN.firstChild, AN.lastChild].forEach(function (e, i) { e.style.marginTop = '0'; if (!e.firstChild) e.textContent = '0'; if (RANG) e.style.marginTop = ((i ? yD : yN) - ligne(e)).toFixed(1) + 'px'; }); if (!RANG) AN.style.top = (yD - ligne(AN.firstChild)).toFixed(1) + 'px';
        h = Math.min(35.5, (bas ? 31 : 35) * s); z = h * .97; for (k = 0; k < n; k++) {
          m = PAR[k]; pas = GP[k]; for (j = PRE[k]; j < PRE[k] + m; j++) {
            q = OB[j]; o = st0.it[j]; r = o.r ? 1 / o.r : .77; w = Math.sqrt(z * z * .92 * r); if (w / r > z) w = z * r; if (w > pas * .84) w = pas * .84;
            q.style.height = h.toFixed(1) + 'px'; q.style.width = pas.toFixed(2) + 'px'; q.style.marginRight = '0'; if (q._q.tagName === 'IMG') { q._q.style.width = w.toFixed(1) + 'px'; q._q.style.height = (w / r).toFixed(1) + 'px'; }
            r = q.querySelector('small'); if (r) { r.style.fontSize = (13.5 * Math.min(s, 1.06)).toFixed(1) + 'px'; r.style.top = (h + (bas ? 4 : 5.5)).toFixed(1) + 'px'; }
          }
          g = GR[k]; g.style.whiteSpace = 'nowrap'; g.style.top = (pied + (bas ? 5 : 6)).toFixed(1) + 'px'; g._l = pas * m; g._x = RANG ? GA + LB[k] + 24 + (W - 52 - GA - LB[k] - 24 - g._l) / 2 : (W - g._l) / 2; g.classList.toggle('po', pas < 43); g.style.left = g._x.toFixed(1) + 'px';
          for (j = PRE[k]; j < PRE[k] + m; j++) { q = OB[j]._q; if (q.tagName === 'I') { q.style.position = 'relative'; q.style.top = (yD - g.offsetTop - OB[j].offsetTop - q.parentNode.offsetTop - (q.offsetTop - (parseFloat(q.style.top) || 0)) - ligne(q)).toFixed(1) + 'px'; } }      // une année sans œuvre : sur la même ligne que tout le reste
        }
        return;
      }
      /* la place des dix époques ; 2 : pour chaque époque ouverte, une mise en place */
      XN = []; XD = []; CE = [];
      for (k = 0; k < (BIJ ? n : 1); k++) {
        for (j = 0, l = 0; j < n; j++) l += BIJ ? wn[j] + (j === k ? .5 * f + wd[j] : 0) : Math.max(wn[j], wd[j]); g = (W - 2 * xP - l) / (n - 1); x = xP; XN.push([]); XD.push([]); CE.push([]);
        for (j = 0; j < n; j++) { l = BIJ ? wn[j] + (j === k ? .5 * f + wd[j] : 0) : Math.max(wn[j], wd[j]); XN[k].push(BIJ ? x : x + (l - wn[j]) / 2); XD[k].push(BIJ ? x + wn[j] + .5 * f : x + (l - wd[j]) / 2); CE[k].push([x, x + l]); x += l + g; }
      }
      NB.forEach(function (e) { e.style.top = (yN - HN).toFixed(1) + 'px'; }); DT.forEach(function (e) { e.style.top = (yD - HD).toFixed(1) + 'px'; });
      if (un) { GR.forEach(function (e) { e.classList.remove('on'); }); gs = -2; return; }
      /* les œuvres de chaque époque : au pas régulier, à surface égale, sous leur époque */
      h = hk - 5 - yN - 5; z = h * .86;
      for (k = 0; k < n; k++) {
        m = PAR[k]; pas = Math.min(74 * s, (W - 2 * xP + 24) / m); for (j = PRE[k]; j < PRE[k] + m; j++) {
          q = OB[j]; o = st0.it[j]; r = o.r ? 1 / o.r : .77; w = Math.sqrt(z * z * .8 * r); if (w / r > z) w = z * r; if (w > pas * .8) w = pas * .8; a = m < 4 ? Math.max(w, 24) : pas;
          q.style.height = h.toFixed(1) + 'px'; q.style.width = m < 4 ? 'auto' : pas.toFixed(2) + 'px'; q.style.marginRight = m < 4 && j < PRE[k] + m - 1 ? '34px' : '0'; if (q._q.tagName === 'IMG') { q._q.style.width = w.toFixed(1) + 'px'; q._q.style.height = (w / r).toFixed(1) + 'px'; }
        }
        g = GR[k]; g.style.whiteSpace = 'nowrap'; g.style.top = (yN + 5).toFixed(1) + 'px'; l = larg(g); a = CE[BIJ ? k : 0][k]; x = m < 4 ? cl(a[0], xP, W - xP - l) : cl((a[0] + a[1]) / 2 - l / 2, xP - 12, W - xP + 12 - l); g.style.left = x.toFixed(1) + 'px'; g._x = x; g._l = l;
      }
    }
    /* 3 : la place de l'œuvre v (un nombre à virgule, entre deux œuvres) dans son époque, et l'œuvre la plus proche de la main */
    function xSeu(v) { var k = window.__zst().it[cl(Math.round(v), 0, NP - 1)].k; return GR[k]._x + (cl(v - PRE[k], -.4, PAR[k] - .6) + .5) * GP[k]; }
    function oSeu(k, x) { return PRE[k] + cl(Math.round((x - GR[k]._x) / GP[k] - .5), 0, PAR[k] - 1); }
    function bordsDe(k) { var C = CE[BIJ ? kLa() : 0]; return [k ? (C[k - 1][1] + C[k][0]) / 2 : C[0][0], k < n - 1 ? (C[k][1] + C[k + 1][0]) / 2 : C[n - 1][1]]; }
    function epoDe(x) { if (un) return kLa(); for (var k = 0; k < n - 1; k++) if (x < bordsDe(k)[1]) return k; return n - 1; }
    /* sous la main : l'œuvre qui est là, d'un bout à l'autre de son époque */
    function oeuvreDe(x) { var k = epoDe(x), b = bordsDe(k); return PRE[k] + cl(Math.floor((x - b[0]) / (b[1] - b[0]) * PAR[k]), 0, PAR[k] - 1); }
    /* dans le rang des œuvres : celle que l'on montre */
    function bijou(x) { if (gs < 0) return -1; var j, r, b = -1, e = 1e9, l = K.getBoundingClientRect().left; for (j = PRE[gs]; j < PRE[gs] + PAR[gs]; j++) { r = OB[j].getBoundingClientRect(); if (x + l >= r.left - 6 && x + l <= r.right + 6) { r = Math.abs(x + l - (r.left + r.right) / 2); if (r < e) { e = r; b = j; } } } return b; }
    function uDe(v) { var k = window.__zst().it[cl(Math.round(v), 0, NP - 1)].k; return cl(k + (PAR[k] > 1 ? cl((v - PRE[k]) / (PAR[k] - 1), 0, 1) - .5 : 0) * .98, 0, n - 1); }
    /* les reflets : ils traversent chaque époque à mesure qu'on la traverse */
    function xDe(z) { var k = epo(z), b = bornes(k), c = bordsDe(k); return mi(c[0], c[1], cl((z - b[0]) / (b[1] - b[0]), 0, 1)); }

    function suit(st) {
      var k, q, x, o, c, g, m, a, w;
      /* la place de la petite vitre d'en haut, relue de temps en temps : aucune œuvre ne s'arrête derrière elle (temps.js) */
      if (t0 - tP > 400) { tP = t0; if (SEU && !tel && !FEU) window.ZPLA = null; else { q = IM.getBoundingClientRect(); if (q.width) window.ZPLA = [q.left - 12, q.bottom + (tel ? 8 : 14)]; } if (SEU && mots() !== mt && window.__hbRe) { window.__hbRe(); return; } }
      /* lâchée ou touchée, la frise attend le paysage là où on l'a menée ; s'il s'arrête en route, elle le rejoint */
      if (tn) { if (Math.abs(st.z - tn.y) > .002) { tn.y = st.z; tn.t = t0; } if (dr && dr.on || Math.abs(st.z - tn.z) < .1 || t0 - tn.t > 700) tn = null; }
      if (dr && dr.on && !tel && !un) dr.f = SEU ? oSeu(dr.k, dr.x1) : oeuvreDe(dr.x1);
      c = dr && dr.on ? st.it[Math.round(dr.f)].k : tn ? tn.k : epo(st.z);
      /* la main sur la vitre : l'époque qu'elle montre, après un court instant ; plus bas, dans les œuvres, celle qu'elle touche */
      o = -1; if (SEU && !un) {
        if (c !== gs) { gs = c; for (k = 0; k < n; k++) { GR[k].classList.toggle('on', k === c); NB[k].classList.toggle('la', k === c); DT[k].classList.toggle('la', k === c); } FP.classList.toggle('bout', c === 0); FN.classList.toggle('bout', c === n - 1); }
        if (sx >= 0 && !(dr && dr.on) && sy > pied - 2) o = bijou(sx);
      } else if (!un) {
        k = sx < 0 || dr && dr.on ? -1 : gs >= 0 && sy > yN + 7 && bijou(sx) >= 0 ? gs : epoDe(sx); if (fo >= 0 && k < 0) k = fo;
        if (k !== he) { he = k; tq = t0; } if (he !== pk && t0 - tq > (he < 0 ? 320 : 110)) pk = he;
        if (sx >= 0 && !(dr && dr.on) && gs >= 0 && sy > yN + 7) o = bijou(sx);
        k = dr && dr.on ? (BIJ ? c : -1) : pk >= 0 ? pk : BIJ ? c : -1; if (k !== gs) { gs = k; E.classList.toggle('vt-oe', k >= 0); GR.forEach(function (e, i) { e.classList.toggle('on', i === gs); }); ok = -2; }
      }
      if (dr && dr.on) o = Math.round(dr.f);
      if (o !== ov) { if (OB[ov]) OB[ov].classList.remove('vu'); ov = o; if (OB[ov]) OB[ov].classList.add('vu'); }
      a = Math.round(rang(st.z)); a = Math.abs(st.it[a].z - st.z) < .6 ? a : -1; if (a !== oc) { if (OB[oc]) OB[oc].classList.remove('cur'); oc = a; if (OB[oc]) OB[oc].classList.add('cur'); }
      if (un) {
        /* une seule époque : elle suit le doigt, ou le voyage */
        x = dr && dr.on ? uDe(dr.f) : tn ? tn.k : ouv(st.z); uu = uu < 0 ? x : vers(uu, x, dr ? 45 : 95); if (Math.abs(uu - x) < .0008) uu = x;
        q = dr && dr.on ? st.it[Math.round(dr.f)].k : -1; m = invite(st); for (k = 0; k < n; k++) {
          g = q === k ? an(anDe(Math.round(dr.f))) : !k && m && tel ? m.toLowerCase() : dates(k); if (DT[k]._t !== g) {
            DT[k]._t = g; DT[k].style.fontSize = fd + 'px'; DT[k].innerHTML = g; wd[k] = larg(DT[k]); w = (W - 92 - wn[k] - .55 * f) / wd[k];
            /* sur un petit téléphone, la phrase du départ se resserre un peu entre les flèches, ou laisse la place aux dates */
            if (w < 1) { if (w > .78) DT[k].style.fontSize = (fd * w).toFixed(1) + 'px'; else DT[k].innerHTML = dates(k); wd[k] = larg(DT[k]); }
          }
          w = wn[k] + .55 * f + wd[k]; a = W / 2 + (k - uu) * W * .62 - w / 2; o = cl(1 - Math.abs(k - uu) * 1.9, 0, 1); NB[k].style.opacity = DT[k].style.opacity = o.toFixed(3); NB[k].style.visibility = DT[k].style.visibility = o > .004 ? 'visible' : 'hidden';
          NB[k].style.transform = 'translate3d(' + a.toFixed(2) + 'px,0,0)'; DT[k].style.transform = 'translate3d(' + (a + wn[k] + .55 * f).toFixed(2) + 'px,0,0)';
        }
        k = Math.round(x); FP.classList.toggle('bout', k === 0); FN.classList.toggle('bout', k === n - 1); x = mi(.24, .76, cl((st.z - st.mn) / (181 - st.mn), 0, 1)) * W;
      } else if (SEU) {
        /* 3 : l'année que l'on traverse ; devant une œuvre, la sienne */
        k = dr && dr.on ? anDe(Math.round(dr.f)) : oc >= 0 ? anDe(oc) : Math.round(st.yr || 0); q = k + '|' + A.mots().fri; if (q !== an0) { an0 = q; AN.firstChild.textContent = A.mil(Math.abs(k)); AN.lastChild.textContent = k < 0 ? A.mots().av : A.ilya(k); }
        x = xSeu(dr && dr.on ? dr.f : tn ? (tn.j >= 0 ? tn.j : PRE[tn.k]) : rang(st.z));
      } else {
        /* 2 : l'époque ouverte s'élargit pendant que la précédente se referme */
        if (BIJ) { m = 0; for (k = 0; k < n; k++) { OU[k] = uu < 0 ? (k === c ? 1 : 0) : vers(OU[k], k === c ? 1 : 0, 110); if (Math.abs(OU[k] - (k === c ? 1 : 0)) < .001) OU[k] = k === c ? 1 : 0; m += OU[k]; } }
        k = [c, pk, gs, BIJ ? OU.map(function (v) { return v.toFixed(3); }).join() : ''].join(); uu = 1;
        if (k !== ok) {
          ok = k; for (k = 0; k < n; k++) {
            if (BIJ) { for (x = a = q = 0; q < n; q++) { x += OU[q] * XN[q][k]; a += OU[q] * XD[q][k]; } x /= m; a /= m; } else { x = XN[0][k]; a = XD[0][k]; }
            NB[k].style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)'; DT[k].style.transform = 'translate3d(' + a.toFixed(2) + 'px,0,0)'; w = k === c || k === pk; NB[k].style.opacity = w ? 1 : .74; NB[k].style.webkitTextStroke = k === c ? '.4px' : '.1px';
            DT[k].style.opacity = BIJ ? sm(.55, 1, OU[k]).toFixed(3) : gs >= 0 ? 0 : k === c ? 1 : .86;
          }
        }
        x = dr && dr.on ? dr.x1 : tn ? (bordsDe(tn.k)[0] + bordsDe(tn.k)[1]) / 2 : xDe(st.z);
      }
      gx = gx < 0 ? x : vers(gx, x, 210); q = 'translate3d(' + (gx - (tel ? 34 : 74)).toFixed(1) + 'px,0,0)'; if (R1._q !== q) { R1._q = q; R1.style.transform = R2.style.transform = q; }
      /* sur le papier, du côté de la main */
      if (SEU) { sous(un ? -1 : dr && dr.on ? Math.round(dr.f) : ov >= 0 ? ov : gs >= 0 && GR[gs].classList.contains('po') && oc >= 0 && st.it[oc].k === gs ? oc : -1); return; }
      if (tel) { if (oe) { oe = ''; OE.classList.remove('on'); } return; } o = dr && dr.on ? Math.round(dr.f) : ov; k = dr && dr.on ? dr.x1 : sx; m = o >= 0 ? [nomDe(o), SEU ? '' : an(anDe(o))] : !SEU && gs >= 0 && pk >= 0 && !(BIJ && pk === c) ? [noms[pk], dates(pk)] : (g = invite(st)) ? [g, ''] : null;
      q = m ? m[0] + '|' + m[1] + '|' + (k > W / 2 ? 1 : 0) : ''; if (q !== oe) { oe = q; OE.classList.toggle('on', !!m); if (m) ecrit(m, k > W / 2); }
    }
    function sous(j) {
      if (j >= 0 && !nomDe(j)) j = -1; if (j === oe) return; oe = j; E.classList.toggle('nm', j >= 0); if (!(j >= 0)) return;
      var k = st0.it[j].k, l = GA + LB[k] + 20, r = RANG ? W - 52 : W - 50 - larg(AN) - 24, z = 17 * Math.min(s, 1.06), w; if (bas) z = 16;
      OE.firstChild.textContent = nomDe(j); OE.lastChild.textContent = ((D[st0.it[j].i] || {}).y || '').replace('-', '\u2212'); OE.style.fontSize = z.toFixed(1) + 'px'; w = larg(OE); if (w > r - l) { z = Math.max(12.5, z * (r - l) / w); OE.style.fontSize = z.toFixed(2) + 'px'; w = larg(OE); }
      OE.style.left = cl(GR[k]._x + (j - PRE[k] + .5) * GP[k] - w / 2, l, Math.max(l, r - w)).toFixed(1) + 'px'; OE.style.top = (yD - ligne(OE)).toFixed(1) + 'px';
    }
    function ecrit(m, droite) {
      var r = K.getBoundingClientRect(), b = A.bb.getBoundingClientRect(), t = A.titreBoite(), l = (droite ? r.right - t.right : t.left - r.left) - 26, z = bas ? 15.5 : 17.5, w;
      OE.firstChild.textContent = m[0]; OE.lastChild.textContent = m[1]; OE.lastChild.style.display = m[1] ? '' : 'none'; OE.classList.toggle('dr', !!droite); OE.style.fontSize = z + 'px'; OE.style.whiteSpace = 'nowrap'; OE.style.width = 'auto'; w = OE.scrollWidth;
      if (w > l) { z = Math.max(13.5, z * l / w); OE.style.fontSize = z.toFixed(2) + 'px'; } OE.style.visibility = OE.scrollWidth > l + 1 ? 'hidden' : '';
      OE.style.left = droite ? 'auto' : (r.left - b.left + 3) + 'px'; OE.style.right = droite ? (b.right - r.right + 3) + 'px' : 'auto'; OE.style.bottom = (b.bottom - r.top + (bas ? 5 : 8)) + 'px';
    }

    /* ——— la main ——— */
    function prend(x) { var v = rang(window.__zst().z); dr = { x: x, x1: x, on: false, f: v, f0: v, k: gs < 0 ? 0 : gs }; }
    /* à l'ordinateur, la main parcourt la frise ; au téléphone, le doigt la tire */
    function tire(x) { if (Math.abs(x - dr.x) > 5) dr.on = true; dr.x1 = x; if (dr.on && un) dr.f = cl(dr.f0 - (x - dr.x) / 17, 0, NP - 1); }
    function lache(non) { if (!dr) return; var o = dr; dr = null; if (!non && o.on) { tL = Date.now(); vaOeuvre(Math.round(o.f)); } }
    function xy(e) { var r = K.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    K.addEventListener('pointerdown', function (e) { if (e.button) return; prend(xy(e)[0]); dr.id = e.pointerId; });
    K.addEventListener('pointermove', function (e) { var p = xy(e); if (e.pointerType === 'mouse') { sx = p[0]; sy = p[1]; } if (dr) { tire(p[0]); if (dr.on && !dr.cap) { dr.cap = 1; try { K.setPointerCapture(dr.id); } catch (_) { } } } });
    K.addEventListener('pointerup', function () { lache(); }); K.addEventListener('pointercancel', function () { lache(true); }); K.addEventListener('pointerleave', function () { sx = sy = -1; if (dr && !dr.on) dr = null; });
    /* un clic à côté d'un mot : l'œuvre ou l'époque la plus proche ; quand il n'y en a qu'une, un pas du côté touché */
    K.addEventListener('click', function (e) { e.stopPropagation(); if (Date.now() - tL < 500 || (e.target.closest && e.target.closest('button'))) return; var p = xy(e), j; if (SEU && !un) { j = p[0] > GR[gs]._x - 8 && p[0] < GR[gs]._x + GR[gs]._l + 8 ? oSeu(gs, p[0]) : -1; if (j >= 0) vaOeuvre(j); else pasA(p[0] < W / 2 ? -1 : 1); return; } if (un) { pasA(p[0] < W / 2 ? -1 : 1); return; } j = p[1] > yN + 7 ? bijou(p[0]) : -1; if (j >= 0) vaOeuvre(j); else vaEpoque(epoDe(p[0])); });
    /* au téléphone, la page garde le doigt, pour défiler librement : elle nous passe un simple toucher (un clic) et, par __verre, le glissé commencé sur la vitre */
    window.__verre = function (t, x, y) {
      if (K.offsetParent === null) return false; var r = K.getBoundingClientRect();
      if (t === 'pris') { if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false; prend(x - r.left); return true; }
      if (dr) { if (t === 'tire') tire(x - r.left); else if (t === 'leve' && dr.on) lache(); else dr = null; } return true;
    };
    return { plaque: plaque, gauche: gauche, mots: mots, pose: pose, titre: function () { ck = ''; oe = '-'; },
      suit: function (st, t) { dt = MO ? 1e4 : cl(t - t0, 0, 70) || 0; t0 = t; var u = st.z > NUIT; if (u !== nu) { nu = u; de.classList.toggle('nui', u); }
        /* en immersion, aucune œuvre ne s'arrête derrière « Sortir » */
        if (SEU && t - tP > 400 && de.classList.contains('imm')) { tP = t; var so = d.querySelector('button.zso'), r = so && so.getBoundingClientRect(); if (r && r.width) window.ZPLA = [r.left - 12, r.bottom + (innerWidth <= 760 ? 8 : 14)]; }
        if (K.offsetParent !== null) { if (cle() !== ck && ck) return; if (W && (CE.length || SEU && ck) || un && ck) suit(st); } } };
  };
})();
