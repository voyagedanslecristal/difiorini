/* The Art of Adornment · Le Fil des âges : LE BANDEAU SOUS LA SCÈNE, trois présentations plus claires (?so=1, 2 ou 3 ; sans ce paramètre, rien ne change).
   25 décembre 2026, Laura-Rachel, sur le petit socle : « propose des améliorations du design de cette partie, c'est pas top et fouilli ».
   Ce qui le rendait brouillon : l'époque écrite sur les pieds du titre, quatre flèches, une rangée de vignettes et de dates, deux boutons, cinq écritures.
   Commun aux trois : le titre, l'époque où l'on est, l'année, la vue immersive, et rien d'autre. Deux écritures : les capitales du titre et l'italique du texte.
   Jamais un mot sur un autre. Les pieds des grandes lettres restent derrière la vitre, comme elle l'a choisi le 23 décembre. Le bandeau est plus bas qu'avant.
   1 : LE CABOCHON. Le titre seul au-dessus ; les dix époques glissent dans la vitre, sous un cabochon de verre qui grossit celle où l'on est.
   2 : LES DEUX MOTS. Le titre à gauche, l'époque à droite, aussi grands l'un que l'autre ; dans la vitre, une perle avance avec les siècles.
   3 : LE TITRE S'ÉCRIT. Le titre, sur toute la largeur, s'encre à mesure qu'on avance ; l'époque et l'année glissent dessous, dans la vitre.
   habillage.js garde la main sur la hauteur du bandeau et sur la scène ; il appelle pose() (mise en place), suit() (à chaque image) et titre() (autre langue). */
(function () {
  'use strict';
  var SO = +((location.search.match(/[?&]so=([1-3])/) || [])[1] || 0); if (!SO || !/[?&]hb=8/.test(location.search)) return;
  var d = document, de = d.documentElement, GAR = '"EB Garamond",Georgia,serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif', CJK = '"Noto Serif SC","Songti SC","STSong","Source Han Serif SC","SimSun",serif', VQ = .33;
  function el(t, c, h) { var e = d.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lisse(t) { t = cl(t, 0, 1); return t * t * t * (t * (6 * t - 15) + 10); }
  de.classList.add('so', 'so' + SO);
  var css = el('style'); css.textContent =
    'html.so.nx[data-dh="8"] .dhb{padding:0!important}html.so .dhb>.dhG,html.so .dhb>.hbk,html.so .dhb>.dhn,html.so .dhb>.dhpb,html.so .dhb>.dhl{display:none!important}' +
    '.soc{position:relative;width:100%;color:#2A241E;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    /* les grandes lettres : la part nette au-dessus de la vitre, et leurs pieds adoucis et déviés derrière elle (la recette du 23 décembre) */
    '.so-h{position:absolute;left:0;right:0;top:0;clip-path:inset(-80px 0 0 0);pointer-events:none}' +
    '.so-w{position:absolute;left:0;top:0;margin:0;white-space:nowrap;font:400 100px/1 ' + CAS + ';letter-spacing:.018em;text-transform:uppercase;color:#BCA173;pointer-events:none;will-change:transform}.so-w.cj{font-family:' + CJK + '}' +
    '.so-w i{display:inline-block;width:0;height:0;vertical-align:baseline}.so-w sup{font-size:.5em;line-height:0;position:relative;top:-.62em;vertical-align:baseline;text-transform:lowercase;letter-spacing:0;margin:0 .1em 0 .02em}' +
    '.so-w.enc{color:#33271A}.so-w.or{color:#7A5A29}' +
    '.so-g{position:absolute;left:0;top:0;transform:scale(1.006,1.035);transform-origin:50% 72%;pointer-events:none}' +
    '.so-g .so-w{color:rgba(150,118,66,.4);text-shadow:0 0 var(--fl,1.5px) rgba(150,118,66,.85),0 1px 4px rgba(120,90,44,.3)}' +
    '.so-g .so-w.enc{color:rgba(58,42,24,.36);text-shadow:0 0 var(--fl,1.5px) rgba(58,42,24,.74),0 1px 4px rgba(70,50,24,.26)}.so-g .so-w.or{color:rgba(116,84,36,.44);text-shadow:0 0 var(--fl,1.5px) rgba(116,84,36,.9),0 1px 4px rgba(96,70,32,.3)}' +
    /* la vitre : le verre peint du petit socle, plus mince */
    '.so-v{--rf:9px;position:absolute;overflow:hidden;isolation:isolate;touch-action:pan-y;cursor:grab;' +
    'box-shadow:0 -5px 10px -6px rgba(70,50,24,.42),0 1px 0 rgba(96,72,38,.34),0 18px 30px -20px rgba(70,50,24,.55),0 9px 16px -9px rgba(70,50,24,.42);' +
    'background:linear-gradient(112deg,rgba(255,255,255,0) calc(var(--rf)*13),rgba(255,255,255,.3) calc(var(--rf)*15),rgba(255,255,255,.1) calc(var(--rf)*28),rgba(255,255,255,0) calc(var(--rf)*29.5),rgba(255,255,255,0) calc(var(--rf)*31),rgba(255,255,255,.18) calc(var(--rf)*32.5),rgba(255,255,255,.06) calc(var(--rf)*36),rgba(255,255,255,0) calc(var(--rf)*37.5)),' +
    'linear-gradient(180deg,rgba(255,255,255,.62) 0,rgba(255,252,246,.36) 14px,rgba(252,250,242,.3) 62%,rgba(255,255,255,.5) 100%)}' +
    '.so-v.tire{cursor:grabbing}' +
    '.so-v::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(112deg,rgba(255,255,255,0) calc(var(--rf)*13),rgba(255,255,255,.2) calc(var(--rf)*15),rgba(255,255,255,.06) calc(var(--rf)*28),rgba(255,255,255,0) calc(var(--rf)*29.5)),linear-gradient(180deg,rgba(255,255,255,.42) 0,rgba(255,255,255,0) 8px);' +
    'box-shadow:inset 0 1.5px 0 #fff,inset 1px 0 0 rgba(255,255,255,.65),inset -1px 0 0 rgba(255,255,255,.5),inset 0 -3px 0 rgba(192,212,200,.72),inset 0 -4.5px 0 rgba(255,255,255,.55),inset 0 -20px 22px -20px rgba(122,94,52,.26)}' +
    /* le texte : une seule italique */
    '.so-i{position:absolute;z-index:2;margin:0;white-space:nowrap;font:italic 400 17px/1 ' + GAR + ';color:#54483B;pointer-events:none}.so-i b{display:inline-block;font:400 25px/1 ' + CAS + ';color:#2A241E;margin-right:.34em;letter-spacing:.012em}.so-i sup{font-size:.56em;line-height:0;position:relative;top:-.55em;vertical-align:baseline;margin:0 .1em 0 .02em}' +
    '.so2 .soc.tel .so-i{display:flex;align-items:baseline;justify-content:space-between}.so2 .soc.tel .so-i b,.so3 .soc.tel .so-i b{font-size:21px}' +
    /* au téléphone, avant le premier geste, le cabochon porte l'invitation */
    '.so-c,.so-v>.so-i{transition:opacity .4s}.so1 .soc.inv .so-c{opacity:0}.so1 .soc.tel .so-i{left:0;right:0;text-align:center;opacity:0}.so1 .soc.tel.inv .so-i{opacity:1}' +
    /* la vue immersive, et, pendant le voyage à la molette, le retour à la page */
    '.so-im{position:absolute;z-index:3}.so-im .zpil{position:static!important;transform:none!important;display:flex!important;gap:0}' +
    '.so-im button.zim,.so-im button.zvyb{font:italic 400 16.5px/1 ' + GAR + ';letter-spacing:.01em;text-transform:none;color:#2A241E;background:linear-gradient(180deg,#FBF9F3 0,#FFFFFF 55%,#F1F3EB 100%);border:0;border-radius:20px;padding:7px 18px 9px;margin:0;opacity:1;transform:none;-webkit-backdrop-filter:none;backdrop-filter:none;transition:color .3s;' +
    'box-shadow:0 6px 10px -6px rgba(70,50,24,.6),0 1px 2px rgba(70,50,24,.24),0 0 0 .5px rgba(96,72,38,.3),inset 0 1.5px 0 #fff,inset 0 0 5px rgba(140,166,148,.35),inset 0 -2.5px 2px rgba(166,192,176,.7)}' +
    '.so-im button.zim:hover,.so-im button.zvyb:hover{background:linear-gradient(180deg,#4A3A26 0,#33271A 100%)!important;color:#F8F2E6}.so-im button.zvyb{display:none}.so-im .zvyb svg{display:none}.so-im .zvyb kbd{font:inherit;font-size:.86em;letter-spacing:0;box-shadow:none;padding:0;margin:0 0 0 .5em;opacity:.62}' +
    '.so-v>.so-im button.zim,.so-v>.so-im button.zvyb{padding:5px 17px 7px}html.zvoy .so-im button.zvyb{display:inline-flex}html.zvoy .so-im button.zim{display:none}' +
    /* les dix époques, pour le clavier et les lecteurs d'écran */
    '.so-n{position:absolute;left:50%;top:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}' +
    /* 1 : le cabochon ; sa base claire passe sous les noms, son poli par-dessus */
    '.so-c{position:absolute;left:0;top:0;pointer-events:none}.so-cb,.so-cp{position:absolute;pointer-events:none;border-radius:999px;box-sizing:border-box}' +
    '.so-cb{background:radial-gradient(70% 78% at 50% 112%,rgba(255,255,255,1) 0,rgba(255,255,255,0) 78%),linear-gradient(180deg,#F1EDE1 0,#FAF8F1 34%,#FFFFFF 66%,#F2F5EC 100%);box-shadow:0 12px 16px -9px rgba(70,50,24,.62),0 3px 4px -1px rgba(70,50,24,.28),0 0 0 .5px rgba(96,72,38,.36)}' +
    '.so-cp{background:linear-gradient(180deg,rgba(255,255,255,.5) 0,rgba(255,255,255,0) 9px);' +
    'box-shadow:inset 0 1.5px 0 #fff,inset 0 0 0 1px rgba(255,255,255,.95),inset 0 0 8px 1px rgba(126,150,132,.34),inset 0 -3px 2.5px rgba(160,188,170,.8),inset 0 -6px 7px -2px rgba(255,255,255,.95),inset 13px 0 13px -12px rgba(104,130,112,.7),inset -13px 0 13px -12px rgba(104,130,112,.7)}' +
    /* 2 : la perle */
    '.so-p{position:absolute;z-index:2;left:0;top:0;pointer-events:none;border-radius:50%;background:url(d/perle.webp) center/100% 100% no-repeat;box-shadow:0 5px 5px -2px rgba(62,44,20,.5),0 1px 1.5px rgba(62,44,20,.45);will-change:transform}' +
    '@media (max-width:1000px){.so-im .zvyb kbd{display:none}}' +
    '@media (max-width:760px){.so-v{--rf:4.2px;box-shadow:0 -5px 10px -6px rgba(70,50,24,.42),0 1px 0 rgba(96,72,38,.32),0 7px 10px -7px rgba(70,50,24,.55)}.so-i{font-size:15px}.so-i b{font-size:20px}.so-im button.zim{font-size:15px;padding:6px 14px 8px}}' +
    '@media (prefers-reduced-motion:reduce){.so-w{transition:none!important}}';
  d.head.appendChild(css);

  window.__socle = function (A) {
    var R = el('div', 'soc zlnv'), HT = el('div', 'so-h'), V = el('div', 'so-v'), IM = el('div', 'so-im'), N = el('div', 'so-n'), Y = el('p', 'so-i', '<b></b><span></span>'), YB = Y.firstChild, YT = Y.lastChild, yb = '', yt = '', yn = 0, yf = 1, dt = 16, t0 = 0,
      tel = false, bas = false, L = 0, X0 = 0, YS = 0, HS = 0, dip = 0, F = 60, pk = '', base = 0, MO = matchMedia('(prefers-reduced-motion:reduce)').matches, noms = [], hold = null, dr = null;
    var st0 = window.__zst(), n = st0.k.length, i;
    for (i = 0; i < n; i++) noms.push(A.nom(i));
    R.appendChild(HT); R.appendChild(V); A.bb.appendChild(R);
    if (SO === 1) { R.appendChild(IM); R.appendChild(Y); } else { V.appendChild(Y); V.appendChild(IM); }
    N.setAttribute('role', 'group'); noms.forEach(function (t, k) { var b = el('button', ''); b.type = 'button'; b.textContent = t; b.onclick = function (e) { e.stopPropagation(); vaEpoque(k); }; N.appendChild(b); }); R.appendChild(N);
    A.pp(IM);

    /* ——— un mot en grandes lettres : la part nette, et ses pieds derrière la vitre ——— */
    function mot(c) {
      var a = el('p', 'so-w ' + (c || ''), '<span></span><i></i>'), G = el('div', 'so-g'), g = a.cloneNode(true); G.appendChild(g); G.setAttribute('aria-hidden', 'true'); HT.appendChild(a); V.insertBefore(G, V.firstChild);
      var o = { a: a, g: g, G: G, h: '', w: 1, x: 0 };
      o.ecrit = function (h) { if (o.h === h) return; o.h = h; a.firstChild.innerHTML = g.firstChild.innerHTML = h; };
      o.corps = function (f, ls) { [a, g].forEach(function (e) { e.style.fontSize = f + 'px'; e.style.letterSpacing = ls == null ? '' : ls + 'px'; }); o.w = a.firstChild.getBoundingClientRect().width; };
      /* x : le bord gauche, y : la ligne de base, dans le bandeau */
      o.pose = function (x, y) {
        a.style.left = a.style.top = '0px'; var tr = a.style.transform; a.style.transform = 'none'; var b = a.lastChild.getBoundingClientRect().top - a.getBoundingClientRect().top; a.style.transform = tr;
        o.x = x; a.style.left = x + 'px'; a.style.top = (y - b) + 'px';
        g.style.left = g.style.top = '0px'; G.style.left = (x - X0) + 'px'; G.style.top = (y - b - YS) + 'px'; G.style.width = o.w + 'px'; G.style.height = a.offsetHeight + 'px';
      };
      return o;
    }
    var T = mot('');

    /* ——— où l'on est : chaque époque a la même part du chemin, quel que soit son nombre d'œuvres ——— */
    function bornes(k) { var s = window.__zst(), f = 181.1; return [k ? s.k[k].z - .3 : s.mn, k < n - 1 ? s.k[k + 1].z - .3 : f]; }
    function ou(z) { var s = window.__zst(), k = 0; while (k < n - 1 && z >= s.k[k + 1].z - .3) k++; var b = bornes(k); return k + cl((z - b[0]) / (b[1] - b[0]), 0, .9999); }
    function zDe(q) { var k = cl(Math.floor(q), 0, n - 1), b = bornes(k); return b[0] + (q - k) * (b[1] - b[0]); }
    function vaEpoque(k) { var s = window.__zst(); if (s.k[k]) { hold = { q: k, t: Date.now() }; A.va(s.k[k].z + .02); } }
    /* un point du chemin : l'œuvre ou le titre d'époque le plus proche */
    function vaPoint(q) {
      var s = window.__zst(), z = zDe(q), m = s.k[Math.floor(q)].z + .02, D = Math.abs(z - m); s.it.forEach(function (o) { var e = Math.abs(o.z - z); if (e < D) { D = e; m = o.z; } });
      hold = { q: ou(m), t: Date.now(), z: m }; A.va(m);
    }
    function tenu(q) { if (!hold) return false; if (Math.abs(q - hold.q) < .02 || Date.now() - hold.t > 14000) { hold = null; return false; } return true; }
    function an(st) { var v = st.yr == null ? 0 : st.yr; return [A.mil(Math.abs(v)), v < 0 ? A.mots().av : v < 1000 ? A.mots().ap : '']; }
    /* le mot fort (l'année, ou le nom de l'époque) et sa suite ; f : le mot fort change en fondu */
    function ecris(b, t, f) {
      if (t !== yt) { yt = t; YT.innerHTML = t; Y._w = 0; }
      if (b === yb) { if (!Y._w) Y._w = Y.offsetWidth; return; }
      yb = b; if (f && YB.textContent && !MO) yf = Math.min(yf, 0) - .001; else metB();
      if (!Y._w) Y._w = Y.offsetWidth;
    }
    function metB() { YB.innerHTML = yb; YB.style.display = yb ? '' : 'none'; yf = 1; Y._w = Y.offsetWidth; }
    /* le fondu du mot fort : il s'éteint (yf de 0 à -1), change, se rallume (de 0 à 1) */
    function fondu() {
      if (yf === 1) return; if (yf < 0) { yf -= dt / 170; if (yf <= -1) { metB(); yf = .001; } } else yf = Math.min(1, yf + dt / 260);
      YB.style.opacity = (yf < 0 ? 1 + yf : yf).toFixed(3);
    }
    /* vers une valeur, au même rythme quel que soit l'écran */
    function vers(v, c, tau) { return MO ? c : v + (c - v) * (1 - Math.exp(-dt / tau)); }

    /* ——— la mise en place ——— */
    function pose() {
      var W = innerWidth, H = innerHeight, t = A.titre(), fo = d.fonts ? d.fonts.status : '', k = [t, W, H, fo].join('|'); if (k === pk) return; pk = k;
      tel = W <= 760; bas = !tel && H <= 800; R.classList.toggle('tel', tel);
      (tel && SO < 3 || SO === 1 ? R : V).appendChild(IM); (SO === 1 && !tel ? R : V).appendChild(Y);
      var mg = tel ? 12 : Math.round(cl(W * .042, 28, 56)), cj = /[\u2e80-\u9fff\uf900-\ufaff]/.test(t), bd = tel ? 14 : 26, bw; L = W - 2 * mg; X0 = mg;
      [T.a, T.g].forEach(function (e) { e.classList.toggle('cj', cj); }); T.ecrit(t); T.corps(100); var em = T.w / 100, emE = 0;
      if (E2) noms.forEach(function (q, j) { E2.ecrit(A.ord(q)); E2.corps(100); EW[j] = E2.w / 100; emE = Math.max(emE, EW[j]); });
      bw = IM.getBoundingClientRect().width || (tel ? 100 : 160);
      if (tel) F = SO === 3 ? Math.min((L - 2 * bd) * .94 / em, 40) : Math.min((L - bw - 26) / em, 40);
      else if (SO === 1) F = Math.min(L * .5 / em, H * .058, 80);
      else if (SO === 2) F = Math.min((L - 2 * bd - 60) / (em + emE), H * .064, 84);
      else F = Math.min((L - 2 * bd) * .74 / em, H * .062, 84);
      F = Math.round(F * 10) / 10;
      var c = pose.c || (pose.c = d.createElement('canvas').getContext('2d')); c.font = '400 ' + F + 'px ' + (cj ? CJK : CAS);
      var m = c.measureText(t.toUpperCase()), cap = c.measureText('E').actualBoundingBoxAscent || F * .68, haut = Math.max(cap, m.actualBoundingBoxAscent || 0), pied = 0; dip = Math.round(cap * VQ);
      if (cj) { pied = m.actualBoundingBoxDescent || F * .08; dip = Math.round(VQ * (haut + pied)); }
      var pt = tel ? 7 : bas ? 8 : 10, pb = tel ? 11 : bas ? 13 : 16, rg = SO === 1 ? (tel ? 41 : bas ? 45 : 51) : tel ? (SO === 2 ? 34 : 38) : bas ? 39 : 44;
      YS = Math.round(pt + haut + pied - dip); HS = dip + rg; base = YS + dip - pied;
      R.style.height = (YS + HS + pb) + 'px'; HT.style.height = YS + 'px';
      V.style.left = X0 + 'px'; V.style.top = YS + 'px'; V.style.width = L + 'px'; V.style.height = HS + 'px'; V.style.borderRadius = (tel ? 15 : 20) + 'px'; R.style.setProperty('--fl', cl(F * .0165, 1.2, 2.6).toFixed(2) + 'px');
      T.corps(F); if (E2) E2.corps(F);
      POSE[SO](bd, bw);
    }

    var E2 = null, EW = [], POSE = {}, SUIT = {};

    /* ——————————————————————————————— 1 : LE CABOCHON ——————————————————————————————— */
    var CV, CB, CP, NM = [], SK = [], fs1 = 26, dpr = 1, Q1 = .56, u1 = -1, ud = null, hv = -1, INV = null, uk = '';
    if (SO === 1) {
      CB = el('i', 'so-cb'); CV = el('canvas', 'so-c'); CP = el('i', 'so-cp'); V.appendChild(CB); V.appendChild(CV); V.appendChild(CP);
      POSE[1] = function (bd) {
        T.pose(tel ? X0 + bd : Math.round(X0 + (L - T.w) / 2), base);
        IM.style.right = (tel ? X0 + 2 : X0 + 4) + 'px'; IM.style.top = Math.max(2, YS - (IM.offsetHeight || 32) - (tel ? 5 : 8)) + 'px';
        Y.style.left = tel ? '' : (X0 + 6) + 'px'; Y.style.top = (tel ? dip + (HS - dip) / 2 - 8 : YS - 33) + 'px';
        dpr = cl(devicePixelRatio || 1, 1, 3); fs1 = tel ? 19 : bas ? 23 : cl(L * .0215, 22, 27); Q1 = tel ? .64 : .62;
        CV.width = Math.round(L * dpr); CV.height = Math.round(HS * dpr); CV.style.width = L + 'px'; CV.style.height = HS + 'px';
        NM = noms.map(nomPeint); var g = tel ? 44 : 92, s = 0; SK = [];
        NM.forEach(function (o, k) { if (k) s += NM[k - 1].w / 2 + g + o.w / 2; SK.push(s); });
        uk = '';
      };
      SUIT[1] = function (st) {
        /* le nom reste sous le cabochon tant qu'on est dans l'époque ; il roule vers le suivant dans la brume qui les sépare */
        var q = ou(st.z), k = Math.floor(q), b = bornes(k), u = k; if (k < n - 1) u += lisse((st.z - (b[1] - 2.7)) / 2.7);
        if (dr && dr.on) u = dr.u; else if (hold) { if (tenu(k === hold.q ? hold.q : q)) u = hold.q; }
        if (u1 < 0) u1 = u; u1 = vers(u1, u, dr && dr.on ? 22 : hold ? 190 : 45); if (Math.abs(u - u1) < .0006) u1 = u;
        var i = invite(st), a = an(st); R.classList.toggle('inv', tel && !!i); if (i) ecris('', i); else if (!tel) ecris(a[0], a[1]);
        bande(u1);
      };
    }
    /* un nom d'époque, dessiné une fois en grand : c'est lui que le verre déforme. Le « e » des siècles reste en exposant */
    function nomPeint(t) {
      var c = d.createElement('canvas'), g = c.getContext('2d'), P = [], m = t.match(/^([IVX]{2,})e\s+(.*)$/), ls = fs1 * .055, f = '400 ' + fs1 + 'px ' + CAS, f2 = '400 ' + fs1 * .56 + 'px ' + CAS, x = 0, H0 = fs1 * 1.5;
      if (m) P = [[m[1], f, 0], ['e', f2, fs1 * .3], ['\u2009' + m[2].toUpperCase(), f, 0]]; else P = [[t.toUpperCase(), f, 0]];
      var ec = function (go) { x = 0; P.forEach(function (p) { g.font = p[1]; for (var i = 0; i < p[0].length; i++) { var w0 = g.measureText(p[0].slice(0, i)).width; if (go) g.fillText(p[0][i], x + w0 + i * ls + 2, fs1 * 1.1 - p[2]); } x += g.measureText(p[0]).width + p[0].length * ls; }); return x - ls; };
      var w = ec(false); c.width = Math.ceil((w + 4) * dpr); c.height = Math.ceil(H0 * dpr); g.scale(dpr, dpr); g.fillStyle = '#2A2119'; g.textBaseline = 'alphabetic'; ec(true);
      g.font = f; return { c: c, w: w + 4, h: H0, y: fs1 * 1.1 - (g.measureText('E').actualBoundingBoxAscent || fs1 * .68) / 2 };
    }
    /* le verre, en une dimension : au centre, taille vraie ; au bord du cabochon, les lettres se resserrent ; dans la vitre, plus petites ; aux deux bouts, elles tournent avec le chant */
    var TB = null, IX = [], IS = [], AL = [], VS = [];
    function table(a, rs) {
      var X = L / 2 - (tel ? 7 : 12), Xc = X * (tel ? .5 : .62), N1 = 32, xr = 0, j, t, col = Math.round(L * dpr), mid = col / 2; IX.length = 0;
      var RM = [0]; for (j = 1; j <= N1; j++) { t = (j - .5) / N1; xr += rs / N1 * (1 + (Q1 - 1) * lisse(t) - .3 * Math.sin(Math.PI * t)); RM.push(xr); }
      TB = { a: a, rs: rs, xr: xr, X: X, Xc: Xc };
      TB.x = function (s) {
        var q = Math.abs(s), x; if (q <= a) x = q; else if (q < a + rs) { var r = (q - a) / rs * N1, i = Math.floor(r); x = a + RM[i] + (RM[Math.min(N1, i + 1)] - RM[i]) * (r - i); } else x = a + xr + (q - a - rs) * Q1;
        if (x > Xc) x = Xc + (X - Xc) * Math.sin(Math.min(Math.PI / 2, (x - Xc) / (X - Xc))); return s < 0 ? -x : x;
      };
      /* l'inverse, pour chaque colonne de points : quel endroit de la bande on y voit, à quelle hauteur, avec quelle force */
      TB.s = function (x) {
        var q = Math.abs(x), v = 1, al = 1, s; if (q >= X) return null;
        if (q > Xc) { var an = Math.asin((q - Xc) / (X - Xc)); al = Math.cos(an); v = .8 + .2 * al; q = Xc + (X - Xc) * an; }
        if (q <= a) s = q; else if (q < a + xr) { var i = 0; while (i < N1 - 1 && RM[i + 1] < q - a) i++; var r = (q - a - RM[i]) / Math.max(1e-4, RM[i + 1] - RM[i]); s = a + (i + r) * rs / N1; v *= 1 + (Q1 - 1) * lisse((i + r) / N1); al *= 1 - .2 * lisse((i + r) / N1); }
        else { s = a + rs + (q - a - xr) / Q1; v *= Q1; al *= .8; }
        return [x < 0 ? -s : s, v, al];
      };
    }
    function bande(u) {
      var iv = R.classList.contains('inv'), K = iv + '|' + u.toFixed(4) + '|' + hv + '|' + L + '|' + HS; if (K === uk) return; uk = K;
      var k = Math.floor(cl(u, 0, n - 1)), e = u - k, k2 = Math.min(n - 1, k + 1), S0 = SK[k] + (SK[k2] - SK[k]) * e, a = (NM[k].w + (NM[k2].w - NM[k].w) * e) / 2 + (tel ? 9 : 13), rs = tel ? 26 : 34;
      table(a, rs);
      var hc = HS - dip - (tel ? 10 : 14), yc = dip + (HS - dip) / 2 + (tel ? 0 : .5), wc = iv ? Math.min(L - 40, (YT.offsetWidth || 200) + 46) : 2 * (a + TB.xr * .72);
      [CB, CP].forEach(function (c) { c.style.width = wc.toFixed(2) + 'px'; c.style.height = hc + 'px'; c.style.left = ((L - wc) / 2).toFixed(2) + 'px'; c.style.top = (yc - hc / 2 - .5) + 'px'; });
      var g = CV.getContext('2d'), col = CV.width; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, col, CV.height); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
      NM.forEach(function (o, j) {
        var s0 = SK[j] - o.w / 2 - S0, s1 = s0 + o.w, x0 = TB.x(s0), x1 = TB.x(s1), al; if (x1 - x0 < .5) return;
        var plat = s0 >= -a && s1 <= a ? 1 : Math.min(Math.abs(s0), Math.abs(s1)) > a + rs && s0 * s1 > 0 && Math.max(Math.abs(x0), Math.abs(x1)) < TB.Xc ? Q1 : 0;
        if (plat) { g.globalAlpha = plat === 1 ? 1 : j === hv ? 1 : .8; g.drawImage(o.c, (L / 2 + x0) * dpr, (yc - o.y * plat) * dpr, (x1 - x0) * dpr, o.h * plat * dpr); return; }
        for (var c = Math.max(0, Math.floor((L / 2 + x0) * dpr)), cz = Math.min(col, Math.ceil((L / 2 + x1) * dpr)), p = TB.s(c / dpr - L / 2), q; c < cz; c++, p = q) {
          q = TB.s((c + 1) / dpr - L / 2); if (!p || !q) continue;
          var sx = (p[0] - s0) / o.w * o.c.width, sw = (q[0] - p[0]) / o.w * o.c.width; if (sx < 0) { sw += sx; sx = 0; } if (sx + sw > o.c.width) sw = o.c.width - sx; if (sw <= 0) continue;
          g.globalAlpha = j === hv ? Math.min(1, p[2] * 1.4) : p[2]; g.drawImage(o.c, sx, 0, sw, o.c.height, c, (yc - o.y * p[1]) * dpr, 1, o.h * p[1] * dpr);
        }
      });
      g.globalAlpha = 1;
    }
    function nomA(x) { if (!TB) return -1; var p = TB.s(x - L / 2); if (!p) return -1; var k = Math.floor(cl(u1, 0, n - 1)), S0 = SK[k] + (SK[Math.min(n - 1, k + 1)] - SK[k]) * (u1 - k), b = -1, D = 1e9; SK.forEach(function (s, j) { var e = Math.max(0, Math.abs(s - S0 - p[0]) - NM[j].w / 2); if (e < D) { D = e; b = j; } }); return b; }

    /* ——————————————————————————————— 2 : LES DEUX MOTS ——————————————————————————————— */
    var PE, xa = 0, xb = 0, dP = 19, em2 = -1, q1 = -1, pv = -1;
    if (SO === 2) {
      E2 = mot('enc'); PE = el('i', 'so-p'); V.appendChild(PE);
      POSE[2] = function (bd, bw) {
        T.pose(X0 + bd, base); dP = tel ? 15 : 20; PE.style.width = PE.style.height = dP + 'px'; em2 = -1; yn = 0; [E2.a, E2.G].forEach(function (e) { e.style.display = tel ? 'none' : ''; });
        /* au téléphone, les deux mots ne tiennent pas sur une ligne : l'époque et l'année sont dans la vitre, et la perle roule sur son bord */
        (tel ? R : V).appendChild(PE);
        if (tel) { IM.style.right = (X0 + 2) + 'px'; IM.style.top = Math.max(2, YS - (IM.offsetHeight || 32) - 5) + 'px'; xa = bd; xb = L - bd - dP; Y.style.left = Y.style.right = bd + 'px'; Y.style.top = (dip + 5) + 'px'; }
        else { IM.style.right = '10px'; IM.style.top = Math.round(dip + (HS - 4 - dip - (IM.offsetHeight || 30)) / 2) + 'px'; xa = bd; xb = L - bw - 8 - 40 - dP; Y.style.right = ''; }
      };
      SUIT[2] = function (st) {
        var q = ou(st.z), s = dr && dr.on ? dr.q : hold && tenu(q) ? hold.q : q; if (q1 < 0) q1 = s; q1 = hold || (dr && dr.on) ? vers(q1, s, dr ? 30 : 160) : vers(q1, s, 28);
        var x = xa + (xb - xa) * q1 / n, y = dip + (HS - dip) / 2 + 1, k = pv >= 0 ? pv : Math.floor(dr && dr.on ? dr.q : hold ? hold.q : q), i = invite(st), a = an(st);
        if (tel) { PE.style.transform = 'translate(' + (X0 + x).toFixed(2) + 'px,' + (YS + HS - dP * .56).toFixed(2) + 'px)'; ecris(A.ord(noms[k]).toUpperCase().replace(/<(\/?)SUP>/g, '<$1sup>').replace('>E<', '>e<'), i || (a[1] ? a.join(' ') : a[0]), 1); return; }
        PE.style.transform = 'translate(' + x.toFixed(2) + 'px,' + (y - dP / 2).toFixed(2) + 'px)'; epoque(k);
        if (pv >= 0) ecris('', A.ord(A.per(pv))); else if (i) ecris('', i); else ecris(a[0], a[1]);
        /* l'année suit la perle ; près du bout, elle passe de l'autre côté */
        var g = x + dP + 11, c = g + Y._w > xb + dP + 26 ? -1 : 1; if (!yn) { yn = c; Y._o = 1; } if (c !== yn) { Y._o -= dt / 200; if (Y._o <= 0) { Y._o = 0; yn = c; } } else Y._o = Math.min(1, Y._o + dt / 260); Y.style.opacity = Y._o.toFixed(3);
        Y.style.left = (yn < 0 ? x - 11 - Y._w : g).toFixed(1) + 'px'; Y.style.top = (y - Y.offsetHeight / 2 - .5) + 'px';
      };
    }
    /* le nom de l'époque descend derrière la vitre, le suivant en remonte, comme un décor dans sa trappe ; ex : son enfoncement, de 0 (debout) à 1 (rentré) */
    var ep = 0, ex = 0, eo = -1;
    function epoque(k) {
      if (em2 < 0 || MO) { if (em2 !== k) { em2 = k; metE(); ep = 0; ex = 0; } }
      else if (k !== em2) { if (k !== eo || ep !== 1) { eo = k; if (ep !== 1) { ex = ep === 2 ? Math.sqrt(Math.pow(1 - ex, 3)) : 0; ep = 1; } } }
      else if (ep === 1) { ep = 2; ex = 1 - Math.pow(ex * ex, 1 / 3); }                       // on revient avant qu'il ait disparu : il remonte
      var va = pv >= 0 ? .55 : 1; if (ep === 1) { ex += dt / (250 * va); if (ex >= 1) { em2 = k; metE(); ep = 2; ex = 0; } } else if (ep === 2) { ex += dt / (560 * va); if (ex >= 1) ep = ex = 0; }
      var y = ep === 1 ? ex * ex : ep === 2 ? Math.pow(1 - ex, 3) : 0, t = y ? 'translateY(' + (y * (HS + 8)).toFixed(2) + 'px)' : 'none'; if (t !== E2.t) { E2.t = t; E2.a.style.transform = E2.g.style.transform = t; E2.g.style.opacity = y ? Math.max(0, 1 - Math.max(0, y * (HS + 8) - 3) / (dip * 1.15)).toFixed(3) : ''; }
    }
    function metE() { E2.ecrit(A.ord(noms[em2])); E2.corps(F); E2.pose(X0 + L - 26 - E2.w, base); }

    /* ——————————————————————————————— 3 : LE TITRE S'ÉCRIT ——————————————————————————————— */
    var T2, LW = 0, mx = 0;                                       // mx : la souris dans la vitre : l'époque qu'elle montre se lit sous elle
    if (SO === 3) {
      T2 = mot('or');
      POSE[3] = function (bd, bw) {
        var t = A.titre(), nb = Array.from(t).length, w0, ls; T2.ecrit(T.h); T.corps(F, 0); w0 = T.w; ls = (L - 2 * bd - w0) / Math.max(1, nb - 1); T.corps(F, ls); T2.corps(F, ls); T.pose(X0 + bd, base); T2.pose(X0 + bd, base); LW = L - 2 * bd;
        IM.style.right = '10px'; IM.style.top = Math.round(dip + (HS - 4 - dip - (IM.offsetHeight || 30)) / 2) + 'px'; xa = bd; xb = L - bw - 8 - (tel ? 14 : 30); yn = 0;
        /* au téléphone, l'époque et l'année doivent tenir à gauche de la pastille : la plus longue des dix lignes donne la taille de toutes */
        YB.style.fontSize = YT.style.fontSize = '';
        if (tel) {
          var c = pose.c, m = 0, u; noms.forEach(function (o, k) {
            c.font = '400 21px ' + CAS; var w = c.measureText(o.toUpperCase()).width + o.length * .25 + 7.2; c.font = 'italic 400 15px ' + GAR;
            m = Math.max(m, w + c.measureText(k ? k === 1 ? A.mil(2980) + ' ' + A.mots().av : A.mil(1945) : A.mil(142000) + ' ' + A.mots().av).width);
          });
          u = Math.min(1, (xb - xa) / m); if (u < 1) { YB.style.fontSize = (21 * u).toFixed(2) + 'px'; YT.style.fontSize = (15 * u).toFixed(2) + 'px'; }
        }
      };
      SUIT[3] = function (st) {
        var q = ou(st.z), s = dr && dr.on ? dr.q : hold && tenu(q) ? hold.q : q; if (q1 < 0) q1 = s; q1 = hold || (dr && dr.on) ? vers(q1, s, dr ? 30 : 160) : vers(q1, s, 28);
        var x = LW * q1 / n, c = 'inset(-40% ' + (LW - x).toFixed(1) + 'px -40% -40px)'; T2.a.style.clipPath = T2.g.style.clipPath = c;
        var k = pv >= 0 ? pv : Math.floor(dr && dr.on ? dr.q : hold ? hold.q : q), i = invite(st), a = an(st);
        ecris(tel && i ? '' : A.ord(noms[k]).toUpperCase().replace(/<(\/?)SUP>/g, '<$1sup>').replace('>E<', '>e<'), pv >= 0 ? A.ord(A.per(pv)) : i || (a[1] ? a.join(' ') : a[0]), 1);
        var g = Math.max(xa, Math.min(xb - Y._w, (pv >= 0 ? mx : xa + x) - Y._w / 2)); yn = yn ? vers(yn, g, 110) : g; Y.style.left = yn.toFixed(2) + 'px'; Y.style.top = (dip + (HS - dip - Y.offsetHeight) / 2) + 'px';
      };
    }

    /* ——— la première fois, une phrase dit comment voyager ; elle laisse la place à l'année dès le premier pas ——— */
    function invite(st) { var h = invite.h || (invite.h = d.querySelector('.zhi')); if (invite.f || (h && h.classList.contains('off')) || st.z > st.mn + 1.2) { invite.f = 1; return ''; } return A.mots()[tel ? 'tel' : 'inv' + SO]; }

    /* ——— la main : on tire, ou l'on touche un endroit du chemin ——— */
    function qA(x) { var w = SO === 3 ? LW : xb - xa; return cl((x - xa - (SO === 3 ? 0 : dP / 2)) / w * n, 0, n - .001); }
    function prend(x) { dr = { x: x, on: false, u: u1, u0: u1, q: qA(x) }; }
    function tire(x) {
      if (!dr.on && Math.abs(x - dr.x) > 5) { dr.on = true; hold = null; pv = -1; V.classList.add('tire'); }
      if (!dr.on) return;
      if (SO === 1) { var k = Math.floor(cl(dr.u0, 0, n - 1)), S0 = SK[k] + (SK[Math.min(n - 1, k + 1)] - SK[k]) * (dr.u0 - k), s = cl(S0 - (x - dr.x) * 1.35, SK[0], SK[n - 1]), j = 0; while (j < n - 2 && s > SK[j + 1]) j++; dr.u = j + (s - SK[j]) / (SK[j + 1] - SK[j]); } else dr.q = qA(x);
    }
    function lache(non) {
      if (!dr) return; var o = dr; dr = null; V.classList.remove('tire'); if (non) return;
      tL = Date.now(); if (SO === 1) { var x = o.x, k = o.on ? Math.round(o.u) : nomA(x); if (k >= 0) vaEpoque(k); hv = -1; } else { pv = -1; vaPoint(o.q); }
    }
    var tL = 0, xV = function (e) { return e.clientX - V.getBoundingClientRect().left; }, bouton = function (e) { return e.target.closest && e.target.closest('button'); };
    V.addEventListener('pointerdown', function (e) { if (e.button || bouton(e)) return; prend(xV(e)); try { V.setPointerCapture(e.pointerId); } catch (_) { } });
    V.addEventListener('pointermove', function (e) {
      var x = xV(e); mx = x; if (dr) { tire(x); return; }
      if (e.pointerType !== 'mouse') return;
      if (SO === 1) { var h = nomA(x); hv = h === Math.round(u1) ? -1 : h; V.style.cursor = hv >= 0 ? 'pointer' : ''; } else pv = bouton(e) ? -1 : x < xb + dP + 20 || SO === 3 ? Math.floor(qA(x)) : -1;
    });
    V.addEventListener('pointerup', function () { lache(); }); V.addEventListener('pointercancel', function () { lache(true); });
    V.addEventListener('pointerleave', function () { if (!dr) { hv = -1; pv = -1; V.style.cursor = ''; } });
    /* au téléphone, la page garde le doigt, pour défiler librement : elle nous passe un simple toucher (un clic) et, par __verre, le glissé commencé dans la vitre */
    V.addEventListener('click', function (e) { e.stopPropagation(); if (bouton(e) || Date.now() - tL < 500) return; prend(xV(e)); lache(); });
    window.__verre = function (t, x, y) {
      if (t === 'pris') { var r = V.getBoundingClientRect(), b = IM.getBoundingClientRect(); if (R.offsetParent === null || x < r.left || x > r.right || y < r.top || y > r.bottom + 12 || x > b.left - 6 && y > b.top - 6 && y < b.bottom + 6) return false; prend(x - r.left); return true; }
      if (dr) { if (t === 'tire') tire(x - V.getBoundingClientRect().left); else lache(t !== 'leve'); } return true;
    };

    return { pose: pose, suit: function (st, t) { dt = MO ? 1e4 : cl(t - t0, 0, 70) || 0; t0 = t; if (L && R.offsetParent !== null) { SUIT[SO](st); fondu(); } }, titre: function () { pk = ''; } };
  };
})();
