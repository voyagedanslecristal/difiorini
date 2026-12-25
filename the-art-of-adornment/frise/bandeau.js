/* The Art of Adornment · Le Fil des âges : LE BANDEAU SOUS LA SCÈNE, trois présentations (?so=1, 2 ou 3 ; sans ce paramètre, rien ne change).
   25 décembre 2026, Laura-Rachel, sur les trois premières : « non plus élégant. Et voir en immersion doit être en haut à droite, sur verre, plus visible ».
   Commun aux trois : le titre est entier, rien ne passe devant lui ; il reprend le dessin du logo de la revue (capitales, petit mot et A en italique).
   Avec lui, une seule ligne : l'époque où l'on est, et l'année. « Voir en immersion » est dans le paysage, en haut à droite, sur une plaque de verre.
   1 : LA LIGNE DE PIERRES. Au bord du paysage, une ligne de pierres taillées baguette entre deux fils d'or : une pierre par œuvre, une barrette d'or entre deux époques.
       Celle où l'on est devient topaze ; les facettes changent d'éclat quand on avance. Images calculées en trois dimensions : d/pierres-*.webp (ordre et nombre des œuvres : PAR).
   2 : L'ENSEIGNE. Le titre à la feuille d'or sous une plaque de verre, comme aux devantures des joailliers. Le reflet passe sur l'or quand on voyage, ou sous la main.
   3 : LE PAPIER DÉCOUPÉ. Le titre est découpé dans le papier de la page : le sol du paysage passe derrière les lettres.
   habillage.js garde la main sur la hauteur du bandeau et sur la scène ; il appelle pose() (mise en place), suit() (à chaque image) et titre() (autre langue). */
(function () {
  'use strict';
  var SO = +((location.search.match(/[?&]so=([1-3])/) || [])[1] || 0); if (!SO || !/[?&]hb=8/.test(location.search)) return;
  var d = document, de = d.documentElement, GAR = '"EB Garamond","Noto Serif SC",Georgia,serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif', BOD = '"Bodoni Moda","EB Garamond",serif',
    CJK = '"Noto Serif SC","Songti SC","STSong","Source Han Serif SC","SimSun",serif', MO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function el(t, c, h) { var e = d.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sm(a, b, v) { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  de.classList.add('so', 'so' + SO);
  /* le verre : les biseaux sont ceux d'une vraie plaque (d/verre.webp, calculée) ; le milieu laisse voir ce qu'il y a derrière, un peu adouci */
  var VERRE = function (b, d) { var v = 'border-image:url(d/verre.webp) 96 fill/' + b + 'px/' + d + 'px stretch;'; return 'border-style:solid;border-color:transparent;-webkit-' + v + v; };
  /* les boutons de verre : « Voir en immersion », « Reprendre la revue », « Sortir », et « Fermer » quand on regarde une œuvre de près (oeuvre.js) */
  function BV(q, nuit) { var h = nuit ? 'html.nui' : 'html'; return [h + ' .bd-im button.zim', h + ' .bd-im button.zvyb', h + '.so button.zso', h + '.so button.oex'].map(function (b) { return b + q; }).join(','); }
  var css = el('style'); css.textContent =
    'html.so.nx[data-dh="8"] .dhb{padding:0!important}html.so .dhb>.dhG,html.so .dhb>.hbk,html.so .dhb>.dhn,html.so .dhb>.dhpb,html.so .dhb>.dhl{display:none!important}' +
    '.bd{position:relative;width:100%;color:#2A241E;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    /* le titre, à la manière du logo */
    '.bd-t{position:absolute;left:0;top:0;margin:0;white-space:nowrap;font:400 60px/1 ' + CAS + ';letter-spacing:.03em;color:#2A241E;pointer-events:none}' +
    '.bd-t i{font-family:' + BOD + ';font-style:italic;font-size:.9em;letter-spacing:0;margin:0 .05em}.bd-t em{font-family:' + BOD + ';font-style:italic;font-size:.95em;letter-spacing:.02em}.bd-t.cj{font-family:' + CJK + '}' +
    '.bd-t s{display:inline-block;width:0;height:0;vertical-align:baseline;text-decoration:none}' +
    /* l'époque et l'année */
    '.bd-y{position:absolute;margin:0;white-space:nowrap;pointer-events:none}.bd-y b{display:block;font:400 38px/1 ' + CAS + ';letter-spacing:.012em}.bd-y span{display:block;font:italic 400 21px/1 ' + GAR + ';color:#665744;overflow:hidden;text-overflow:ellipsis;padding:.12em .06em .24em 0}' +
    '.bd sup,.bd-n sup{font-size:.56em;line-height:0;position:relative;top:-.55em;vertical-align:baseline;margin:0 .08em 0 .02em}' +
    /* la vue immersive : une plaque de verre dans le paysage, en haut à droite ; pendant le voyage à la molette, elle rend la page ; en immersion, la même plaque, à la même place, en fait sortir */
    '.bd-im{position:fixed;z-index:1100;right:34px;top:30px}html.imm .bd-im{display:none}.bd-im .zpil{position:static!important;transform:none!important;display:block!important}' +
    BV('') + '{position:relative;isolation:isolate;display:block;box-sizing:border-box;margin:0;opacity:1;transform:none;cursor:pointer;font:400 25px/1 ' + CAS + ';letter-spacing:.022em;text-transform:none;white-space:nowrap;color:#1E1711;-webkit-text-stroke:.3px;padding:20px 32px 22px;border:0;border-radius:11px;' +
    'background:linear-gradient(180deg,rgba(255,255,255,.36) 0,rgba(255,254,250,.22) 50%,rgba(255,255,255,.32) 100%);-webkit-backdrop-filter:blur(5px) saturate(1.25);backdrop-filter:blur(5px) saturate(1.25);' +
    'box-shadow:0 24px 32px -18px rgba(40,34,20,.6),0 7px 12px -5px rgba(40,34,20,.3);transition:background .35s,color .5s,opacity .6s;-webkit-tap-highlight-color:transparent}' +
    BV('::before') + '{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;' + VERRE(32, 12) + '}' +
    /* le reflet d'une fenêtre, derrière les mots ; il traverse la plaque quand on s'en approche */
    BV('::after') + '{content:"";position:absolute;inset:2px;z-index:-2;border-radius:9px;pointer-events:none;background:linear-gradient(112deg,rgba(255,255,255,0) 40%,rgba(255,255,255,.66) 41.5%,rgba(255,255,255,.26) 52%,rgba(255,255,255,0) 53%,rgba(255,255,255,0) 55.5%,rgba(255,255,255,.36) 56.5%,rgba(255,255,255,.06) 61%,rgba(255,255,255,0) 62%) 0 0/300% 100% no-repeat;background-position:62% 0;transition:background-position 1.2s cubic-bezier(.3,.1,.2,1),opacity .5s}' +
    BV(':hover') + '{background:linear-gradient(180deg,rgba(255,255,255,.7) 0,rgba(255,253,248,.5) 46%,rgba(255,255,255,.62) 100%)!important;color:#1E1711!important}' + BV(':hover::after') + '{background-position:30% 0}' +
    /* la nuit étoilée de la dernière époque : le verre s'assombrit avec le ciel, les mots s'éclairent */
    BV('', 1) + '{color:#FBF5E9;background:linear-gradient(180deg,rgba(255,255,255,.16) 0,rgba(255,255,255,.07) 50%,rgba(255,255,255,.13) 100%)}' + BV('::after', 1) + '{opacity:.42}' +
    BV(' kbd') + '{font:italic 400 17px/1 ' + GAR + ';letter-spacing:0;text-transform:none;color:inherit;background:none;border:0;box-shadow:none;padding:0;margin:0 0 0 .7em;opacity:.66;-webkit-text-stroke:0}' +
    'html .bd-im button.zvyb,.bd-im .zvyb svg{display:none}html.zvoy .bd-im button.zvyb{display:block}html.zvoy .bd-im button.zim{display:none}' +
    'html.so button.zso,html.so button.oex{position:fixed;right:34px;top:30px}html.so button.zso{display:none}html.so.imm button.zso{display:block}html.so.imm.calme button.zso{opacity:0}' +
    /* les dix époques, pour le clavier et les lecteurs d'écran */
    '.bd-k{position:absolute;left:50%;top:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}' +
    /* 1 : la ligne de pierres */
    '.bd-l{position:absolute;left:0;top:0;overflow:hidden;pointer-events:none}.bd-l>div{position:absolute;left:0;top:0;height:100%;will-change:transform}.bd-l i{position:absolute;left:0;top:0;height:100%;background-repeat:no-repeat;background-size:100% 100%}.bd-l .f{width:100%}.bd-l .z{opacity:0}' +
    '.bd-g{position:absolute;pointer-events:none;border-radius:50%;background:radial-gradient(closest-side,rgba(226,160,52,.5) 0,rgba(226,160,52,.2) 45%,rgba(226,160,52,0) 100%)}' +
    '.bd-h{position:absolute;left:0;right:0;cursor:pointer;touch-action:pan-y}.so1 .bd-y{text-align:right}' +
    /* 2 : l'enseigne ; la feuille d'or au revers du verre, puis le verre */
    '.bd-p{position:absolute;border-radius:11px;touch-action:pan-y;cursor:pointer;background:rgba(255,254,250,.34);box-shadow:0 20px 26px -18px rgba(70,50,24,.55),0 3px 6px -2px rgba(70,50,24,.24)}.bd-p::before{content:"";position:absolute;inset:0;pointer-events:none;' + VERRE(32, 12) + '}' +
    '.bd-r{position:absolute;inset:3px;border-radius:9px;overflow:hidden;pointer-events:none}.bd-r i{position:absolute;top:-60%;bottom:-60%;left:0;width:34%;transform:translateX(var(--rx,20%)) skewX(-24deg);background:linear-gradient(90deg,rgba(255,255,255,0) 0,rgba(255,255,255,.5) 3%,rgba(255,255,255,.2) 58%,rgba(255,255,255,.04) 60%,rgba(255,255,255,.04) 65%,rgba(255,255,255,.34) 67%,rgba(255,255,255,0) 100%)}' +
    '.bd-t.or,.bd-t.ec{padding:.3em .12em .2em}.bd-t.or{color:transparent;-webkit-text-fill-color:transparent;background:linear-gradient(rgba(146,98,26,.3),rgba(146,98,26,.3)),url(d/or.webp) 50% 50%/1100px 220px;-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .6px 0 rgba(84,56,14,.55))}' +
    '.bd-t.ec{color:transparent;-webkit-text-fill-color:transparent;background:linear-gradient(108deg,rgba(255,247,214,0) 42.5%,rgba(255,247,214,.85) 47%,rgba(255,243,200,.16) 50%,rgba(255,243,200,.16) 51.5%,rgba(255,247,214,.6) 54%,rgba(255,247,214,0) 58%) 0 0/260% 100% no-repeat;background-position:var(--ox,50%) 0;-webkit-background-clip:text;background-clip:text}' +
    '.so2 .bd-e{position:absolute;margin:0;white-space:nowrap;pointer-events:none;font:400 27px/1 ' + CAS + ';letter-spacing:.014em}.so2 .bd-d{position:absolute;margin:0;white-space:nowrap;pointer-events:none;font:italic 400 23px/1 ' + GAR + ';color:#4A3D2E}' +
    /* 3 : le papier découpé */
    '.bd-c{position:absolute;pointer-events:none}.bd-n{position:absolute;left:0;right:0;height:34px}.bd-n button,.bd-n p{position:absolute;left:0;top:0;margin:0;border:0;padding:4px 2px 8px;background:none;white-space:nowrap;font:italic 400 22px/1 ' + GAR + ';color:#2A241E;-webkit-tap-highlight-color:transparent}' +
    '.bd-n button{cursor:pointer;font-family:' + CAS + ';font-style:normal;font-size:22px;letter-spacing:.012em}.bd-n button:hover{opacity:1!important;color:#7A5A22}.bd-n p{color:#665744;pointer-events:none}' +
    '@media (max-width:760px){.bd-im{right:12px;top:12px}' + BV('') + '{font-size:19px;padding:14px 21px 15px;border-radius:9px}html.so button.zso,html.so button.oex{right:12px;top:12px}' + BV('::before') + ',.bd-p::before{' + VERRE(24, 9) + '}.bd-n button,.bd-n p{font-size:18px}}';
  d.head.appendChild(css);

  window.__socle = function (A) {
    var R = el('div', 'bd zlnv'), T = el('h2', 'bd-t'), IM = el('div', 'bd-im'), K = el('div', 'bd-k'), Y = el('p', 'bd-y', '<b></b><span></span>'), YB = Y.firstChild, YT = Y.lastChild,
      st0 = window.__zst(), n = st0.k.length, noms = [], tel = false, bas = false, W = 0, X0 = 0, L = 0, F = 60, base = 0, em = 7, pk = '', dt = 16, t0 = 0, yb = null, yt = null, yf = 1, POSE = {}, SUIT = {}, NUIT = 171.75, nu = false, i;
    for (i = 0; i < n; i++) noms.push(A.nom(i));
    R.appendChild(T); A.bb.appendChild(R); d.body.appendChild(IM); A.pp(IM);
    K.setAttribute('role', 'group'); noms.forEach(function (t, k) { var b = el('button'); b.type = 'button'; b.textContent = t; b.onclick = function (e) { e.stopPropagation(); vaEpoque(k); }; K.appendChild(b); }); if (SO !== 3) R.appendChild(K);
    YB.style.transition = 'none';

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
    function hauteurs(f) {   // capitales, et avec l'accent
      var c = hauteurs.c || (hauteurs.c = d.createElement('canvas').getContext('2d')), t = A.titre(), cj = T.classList.contains('cj'); c.font = '400 ' + f + 'px ' + (cj ? CJK : CAS); var m = c.measureText(t.toUpperCase()), e = c.measureText('E');
      return cj ? [m.actualBoundingBoxAscent || f * .85, m.actualBoundingBoxAscent || f * .85, m.actualBoundingBoxDescent || f * .08] : [e.actualBoundingBoxAscent || f * .68, Math.max(m.actualBoundingBoxAscent || f * .9, f * .7), 0];
    }

    /* ——— où l'on est ——— */
    function bornes(k) { var s = window.__zst(); return [k ? s.k[k].z - .3 : s.mn, k < n - 1 ? s.k[k + 1].z - .3 : 181.1]; }
    function epo(z) { var s = window.__zst(), k = 0; while (k < n - 1 && z >= s.k[k + 1].z - .3) k++; return k; }
    function ou(z) { var k = epo(z), b = bornes(k); return k + cl((z - b[0]) / (b[1] - b[0]), 0, .9999); }
    function rang(z) { var it = window.__zst().it, m = it.length, j; if (z <= it[0].z) return 0; for (j = 0; j < m - 1; j++) if (z < it[j + 1].z) return j + (z - it[j].z) / Math.max(.01, it[j + 1].z - it[j].z); return m - 1; }
    function proche(q) { var s = window.__zst(), k = cl(Math.floor(q), 0, n - 1), b = bornes(k), z = b[0] + (q - k) * (b[1] - b[0]), D = 1e9, m = 0; s.it.forEach(function (o, j) { var e = Math.abs(o.z - z) + (o.k === k ? 0 : 50); if (e < D) { D = e; m = j; } }); return m; }
    function vaEpoque(k) { var s = window.__zst(); if (s.k[k]) A.va(s.k[k].z + .02); }
    function vaOeuvre(j) { var o = window.__zst().it[j]; if (o) A.va(o.z); }
    function an(v) { v = Math.round(v || 0); return A.mil(Math.abs(v)) + (v < 0 ? ' ' + A.mots().av : v < 1000 ? ' ' + A.mots().ap : ''); }
    function anDe(j) { var s = window.__zst(), y = String((window.__D[s.it[j].i] || {}).y || '').replace(/[\u2212\u2013-]/, '-').replace(/[^\d-]/g, ''); return parseInt(y, 10) || 0; }
    function nomDe(j) { var s = window.__zst(), c = s.cap && s.cap[s.it[j].i]; return c ? c[1] : ''; }
    /* la première fois, une phrase dit comment voyager ; elle laisse la place à l'année dès le premier pas */
    function invite(st) { var h = invite.h || (invite.h = d.querySelector('.zhi')); if (invite.f || (h && h.classList.contains('off')) || st.z > st.mn + 1.2) { invite.f = 1; return ''; } return A.mots()[tel ? 'tel' : 'inv' + SO]; }
    /* deux lignes : l'époque change en fondu, l'année court */
    function ecris(eb, et, b, t) {
      if (t !== yt) { yt = t; et.innerHTML = t; }
      if (b !== yb) { if (yb === null || MO) { eb.innerHTML = b; yf = 1; } else if (yf > 0) yf = -.001; yb = b; }
      if (yf < 1) { if (yf < 0) { yf -= dt / 160; if (yf <= -1) { eb.innerHTML = yb; yf = .001; } } else yf = Math.min(1, yf + dt / 260); eb.style.opacity = (yf < 0 ? 1 + yf : yf).toFixed(3); }
    }
    function vers(v, c, tau) { return MO ? c : v + (c - v) * (1 - Math.exp(-dt / tau)); }

    /* ——— la mise en place ——— */
    function pose() {
      var H = innerHeight, k = [A.titre(), innerWidth, H, d.fonts ? d.fonts.status : ''].join('|'); if (k === pk) return; pk = k; W = innerWidth;
      tel = W <= 760; bas = !tel && H <= 800; R.classList.toggle('tel', tel); X0 = tel ? 14 : Math.round(cl(W * .042, 28, 64)); L = W - 2 * X0;
      ecritTitre(T); T.style.fontSize = '100px'; em = T.getBoundingClientRect().width / 100; POSE[SO](H);
    }

    /* ——————————————————————————————— 1 : LA LIGNE DE PIERRES ——————————————————————————————— */
    var PAR = [1, 15, 13, 6, 6, 6, 13, 5, 2, 3], NP = 70, XS = [], PS = 0, LL, LI, LZ, HA, GL, hv = -1, dr = null, fl = -1, LG = 0, LH = 0, off = 0, V1, V2;
    /* la place de chaque pierre, comme dans le rendu (ligne2.py) : lt, sa longueur ; w, la hauteur des pierres */
    function range(lt, w, W1) {
      var k = w / 22, s = 2.6 * Math.max(k, .62), p = (lt - s * (PAR.length - 1)) / NP, x = 0, e = W1 / lt; XS = []; PS = p * e;
      PAR.forEach(function (m, q) { if (q) x += s; for (var j = 0; j < m; j++) { XS.push(x * e); x += p; } });
    }
    if (SO === 1) {
      LL = el('div', 'bd-l'); LI = el('div', ''); LL.appendChild(LI); LI.appendChild(el('i', 'f')); V1 = LI.appendChild(el('i', 'f')); V2 = LI.appendChild(el('i', 'f')); V1.style.opacity = V2.style.opacity = 0;
      LZ = [0, 1, 2].map(function () { var e = el('i', 'z'); LI.appendChild(e); return e; }); GL = el('i', 'bd-g'); HA = el('div', 'bd-h'); R.appendChild(GL); R.appendChild(LL); R.appendChild(Y); R.appendChild(HA);
      POSE[1] = function (H) {
        var lt = tel ? 1034 : 1626, w = tel ? 10.5 : 18, ht = tel ? 13 : 20.8, ho = tel ? 9 : 12, g = tel ? 't' : 'o', h; LG = tel ? lt : W; LH = ht; range(lt, w, LG); hv = -1;
        LL.style.top = (-ht / 2).toFixed(1) + 'px'; LL.style.width = W + 'px'; LL.style.height = (ht + ho) + 'px'; LI.style.width = LG + 'px';
        LI.children[0].style.backgroundImage = 'url(d/pierres-' + g + '1.webp)'; LZ.concat(V1, V2).forEach(function (e) { e.style.height = ht + 'px'; e.style.backgroundSize = LG + 'px ' + (ht + ho) + 'px'; }); LZ.forEach(function (e) { e.style.backgroundImage = 'url(d/pierres-' + g + 't.webp)'; e.style.width = PS + 'px'; e._k = -1; });   // l'ombre sur le papier n'est peinte qu'une fois
        /* les deux autres éclairages, qui font vivre les facettes : à l'ordinateur, une fois la page posée */
        V1.style.backgroundImage = V2.style.backgroundImage = ''; if (!tel && !MO) setTimeout(function () { if (tel) return; V1.style.backgroundImage = 'url(d/pierres-o2.webp)'; V2.style.backgroundImage = 'url(d/pierres-o3.webp)'; }, 1800);
        HA.style.top = (tel ? -20 : -20) + 'px'; HA.style.height = (tel ? 44 : 42) + 'px';
        YB.style.fontSize = YT.style.fontSize = ''; Y.style.maxWidth = '';
        F = tel ? Math.min(L * .57 / em, 34) : Math.min(L * .44 / em, H * .056, 72); F = Math.round(F * 10) / 10; h = hauteurs(F);
        base = Math.round(ht / 2 + (tel ? 13 : bas ? 15 : 21) + h[1]); var tw = metTitre(T, F, X0, base); R.style.height = (base + h[2] + (tel ? 17 : bas ? 20 : 30)) + 'px';
        /* à droite, l'époque sur la hauteur des capitales, l'année dessous : le bloc se cale sur la ligne du titre */
        var b1 = tel ? 21 : Math.round(Math.min(bas ? 32 : 38, F * .74)), b2 = tel ? 15 : Math.round(Math.min(bas ? 19 : 21, b1 * .62)), av = L - tw - (tel ? 16 : 60);
        if (tel) { var c = hauteurs.c, m = 0; c.font = '400 21px ' + CAS; noms.forEach(function (o) { m = Math.max(m, c.measureText(o).width * 1.02); }); if (m > av) { b1 = Math.floor(21 * av / m * 10) / 10; b2 = Math.min(15, b1 * .8); } }
        YB.style.fontSize = b1 + 'px'; YT.style.fontSize = b2 + 'px'; Y.style.right = X0 + 'px'; Y.style.left = ''; Y.style.maxWidth = Math.round(av) + 'px'; YT.style.marginTop = (tel ? 4 : 7) + 'px';
        var hy = b1 + b2 * 1.36 + (tel ? 4 : 7); Y.style.top = Math.round(base - h[0] / 2 - hy / 2 + (tel ? 1 : 2)) + 'px'; fl = -1;
      };
      SUIT[1] = function (st) {
        var f = dr && dr.on ? dr.f : rang(st.z), j = Math.floor(f), u = sm(.25, .75, f - j), k, c; if (fl < 0) fl = f; fl = vers(fl, f, 60);
        if (tel) { var x = lerpX(fl); off = cl(W / 2 - x, W - LG, 0); LI.style.transform = 'translate3d(' + off.toFixed(2) + 'px,0,0)'; }
        allume(LZ[0], j, 1 - u); allume(LZ[1], Math.min(NP - 1, j + 1), u); allume(LZ[2], hv, hv >= 0 ? 1 : 0);
        c = lerpX(f) + off; GL.style.transform = 'translate3d(' + c.toFixed(1) + 'px,0,0)';
        if (!tel && !MO) { var p = (st.z * .42) % 3; V1.style.opacity = p < 1 ? sm(0, 1, p).toFixed(3) : p < 2 ? 1 : 0; V2.style.opacity = p < 1 ? 0 : p < 2 ? sm(1, 2, p).toFixed(3) : (1 - sm(2, 3, p)).toFixed(3); }
        k = hv >= 0 ? hv : dr && dr.on ? Math.round(dr.f) : -1;
        if (k >= 0) { var nm = nomDe(k); ecris(YB, YT, A.ord(noms[st.it[k].k]), (tel || !nm ? '' : nm + ', ') + an(anDe(k))); } else ecris(YB, YT, A.ord(noms[epo(st.z)]), invite(st) || an(st.yr));
      };
    }
    function lerpX(f) { var j = cl(Math.floor(f), 0, NP - 1), a = XS[j], b = XS[Math.min(NP - 1, j + 1)]; return a + (b - a) * (f - j) + PS / 2; }
    function allume(e, j, o) { if (o && j !== e._k) { e._k = j; e.style.left = XS[j] + 'px'; e.style.backgroundPosition = -XS[j] + 'px 0'; } e.style.opacity = o ? o.toFixed(3) : 0; }
    function pierreA(x) { x -= off; var b = 0, D = 1e9; XS.forEach(function (a, j) { var e = Math.abs(a + PS / 2 - x); if (e < D) { D = e; b = j; } }); return b; }

    /* ——————————————————————————————— 2 : L'ENSEIGNE ——————————————————————————————— */
    var PL, TE, RE, EP, DA, xs = -1, pv = -1, lu = .3, dA = 0, dI = 0;
    if (SO === 2) {
      PL = el('div', 'bd-p'); TE = el('div', 'bd-t ec'); TE.setAttribute('aria-hidden', 'true'); RE = el('div', 'bd-r', '<i></i>'); EP = el('p', 'bd-e'); DA = el('p', 'bd-d'); T.classList.add('or'); R.insertBefore(PL, T); R.appendChild(TE); R.appendChild(EP); R.appendChild(DA); PL.appendChild(RE);
      POSE[2] = function (H) {
        var y = tel ? 12 : bas ? 13 : 20, hp = tel ? 60 : bas ? 76 : Math.round(cl(H * .08, 84, 100)), h, c, tw, wp; ecritTitre(TE);
        F = Math.min((tel ? L - 40 : L * .5) / em, hp * (tel ? .67 : .71)); F = Math.round(F * 10) / 10; h = hauteurs(F); c = y + hp / 2 - 1; base = Math.round(c + h[0] / 2 + (h[2] ? -h[2] / 2 : (h[1] - h[0]) * .16));
        tw = metTitre(T, F, W / 2, base, true); metTitre(TE, F, W / 2, base, true); tw -= F * .24; wp = tel ? W - 24 : Math.round(tw + hp * 1.24);
        PL.style.left = Math.round((W - wp) / 2) + 'px'; PL.style.width = wp + 'px'; PL.style.top = y + 'px'; PL.style.height = hp + 'px';
        if (tel) { EP.style.left = X0 + 'px'; DA.style.right = X0 + 'px'; EP.style.fontSize = '20px'; DA.style.fontSize = '17px'; EP.style.top = (y + hp + 13) + 'px'; DA.style.top = (y + hp + 14.5) + 'px'; R.style.height = (y + hp + 13 + 20 + 13) + 'px'; }
        /* l'époque et l'année sur le papier, de part et d'autre, sur la ligne du titre */
        else { var a = (W - wp) / 2 - X0 - 30, s = Math.min(1, a / 262), fe = (bas ? 30 : 38) * s, fd = (bas ? 24 : 29) * s; EP.style.fontSize = fe + 'px'; DA.style.fontSize = fd + 'px'; DA._i = null; EP.style.left = DA.style.right = X0 + 'px'; EP.style.top = Math.round(base - fe * .82) + 'px'; DA.style.top = Math.round(base - fd * .8) + 'px'; R.style.height = (y + hp + (bas ? 22 : 32)) + 'px';
          /* l'invitation est plus longue qu'une année : elle s'écrit un peu plus petit, et toujours dans la place qui reste */
          var g = hauteurs.c, t = A.mots().inv2; g.font = 'italic 400 ' + fd + 'px ' + GAR; dI = Math.min(fd * .84, fd * (a + 6) / Math.max(1, g.measureText(t).width)); dA = fd; }
      };
      SUIT[2] = function (st) {
        var q = ou(st.z), j = dr ? dr.j : pv; lu = vers(lu, j >= 0 ? xs : q / n, j >= 0 ? 120 : 260);
        TE.style.setProperty('--ox', (118 - lu * 136).toFixed(2) + '%'); RE.firstChild.style.setProperty('--rx', (lu * 250 - 28).toFixed(2) + '%');
        if (j >= 0) ecris(EP, DA, A.ord(noms[st.it[j].k]), an(anDe(j))); else { var iv = invite(st); if (!tel && DA._i !== !!iv) { DA._i = !!iv; DA.style.fontSize = (iv ? dI : dA) + 'px'; } ecris(EP, DA, A.ord(noms[epo(st.z)]), iv || an(st.yr)); }
      };
    }

    /* ——————————————————————————————— 3 : LE PAPIER DÉCOUPÉ ——————————————————————————————— */
    var C, NL, NB = [], DN, MK, SH, u3 = -1, bx = null, NW = [], bru = 0;
    if (SO === 3) {
      C = el('canvas', 'bd-c'); C.setAttribute('role', 'img'); T.style.visibility = 'hidden'; NL = el('div', 'bd-n'); R.appendChild(C); R.appendChild(NL); DN = el('p', '');
      noms.forEach(function (t, k) { var b = el('button', '', A.ord(t)); b.type = 'button'; b.onclick = function (e) { e.stopPropagation(); vaEpoque(k); }; NL.appendChild(b); NB.push(b); }); NL.appendChild(DN);
      POSE[3] = function (H) {
        F = tel ? Math.min((L - 6) / em, 54) : Math.min(L * .66 / em, H * .078, 100); F = Math.round(F * 10) / 10; var h = hauteurs(F), pt = tel ? 13 : bas ? 14 : 20, D = Math.min(3, devicePixelRatio || 1), w, m = 12;
        base = Math.round(pt + h[1]); w = metTitre(T, F, W / 2, base, true); var x0 = Math.round((W - w) / 2) - m, y0 = base - Math.ceil(h[1]) - m, cw = Math.ceil(w) + 2 * m, ch = Math.ceil(h[1] + h[2] + F * .24) + 2 * m;
        C.width = Math.round(cw * D); C.height = Math.round(ch * D); C.style.left = x0 + 'px'; C.style.top = y0 + 'px'; C.style.width = cw + 'px'; C.style.height = ch + 'px'; C.setAttribute('aria-label', A.titre()); bx = { x: x0, w: cw, h: ch, D: D };
        /* le trou, l'ombre que le bord du papier y laisse tomber, et la lèvre claire de la coupe */
        MK = lettres(cw, ch, D, m, base - y0, '#fff', 0, 0); var inv = d.createElement('canvas'), g; inv.width = C.width; inv.height = C.height; g = inv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, inv.width, inv.height); g.globalCompositeOperation = 'destination-out'; g.drawImage(MK, 0, 0);
        SH = d.createElement('canvas'); SH.width = C.width; SH.height = C.height; g = SH.getContext('2d'); [[F * .06, .9, 2.2, .62], [F * .02, .5, .9, .55]].forEach(function (o) { g.shadowColor = 'rgba(38,24,6,' + o[3] + ')'; g.shadowBlur = o[0] * D; g.shadowOffsetX = o[1] * D; g.shadowOffsetY = o[2] * D; g.drawImage(inv, 0, 0); });
        MK._l = lettres(cw, ch, D, m + .7, base - y0 + 1.1, 'rgba(255,255,255,.95)', 0, 0);
        var yl = Math.round(base + h[2] + (tel ? 13 : bas ? 13 : 19)); NL.style.top = yl + 'px'; R.style.height = (yl + (tel ? 36 : bas ? 40 : 48)) + 'px'; NW = NB.map(function (b) { return b.offsetWidth; }); u3 = -1; decoupe();
      };
      window.ZAPRES = function (c) { if (bx) decoupe(c); };
      SUIT[3] = function (st) {
        var k = epo(st.z), b = bornes(k), u = k, wd; if (k < n - 1) u += sm(b[1] - 2.7, b[1], st.z); bru = Math.sin(Math.PI * (u - k)); if (u3 < 0) u3 = u; u3 = vers(u3, u, 60);
        var t = invite(st) || an(st.yr); if (t !== yt) { yt = t; DN.textContent = t; } wd = DN.offsetWidth; var kc = Math.round(u3), e0 = Math.abs(u3 - kc), g = tel ? 8 : 14, ouv = 1 - sm(.02, .3, e0);
        /* l'époque où l'on est, avec l'année, au milieu ; la précédente et la suivante aux deux bouts */
        NB.forEach(function (o, j) {
          var v = j - u3, a = Math.abs(v), x = W / 2 - NW[j] / 2 - (j === kc ? (wd + g) / 2 * ouv : 0) + cl(v, -1.4, 1.4) * (L / 2 - NW[j] / 2), al = a < 1 ? 1 - .52 * sm(.1, .8, a) : .48 * (1 - sm(1, 1.35, a));
          if (tel) al = 1 - sm(.12, .5, a); if (al < .01) { if (o._v !== 0) { o._v = 0; o.style.visibility = 'hidden'; } return; } if (o._v !== 1) { o._v = 1; o.style.visibility = ''; } o.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)'; o.style.opacity = al.toFixed(3);
        });
        DN.style.transform = 'translate3d(' + (W / 2 - NW[kc] / 2 - (wd + g) / 2 * ouv + NW[kc] + g + (kc - u3) * L / 2).toFixed(2) + 'px,1px,0)'; DN.style.opacity = ouv.toFixed(3);
      };
    }
    function lettres(cw, ch, D, x, y, col) {
      var c = d.createElement('canvas'), g; c.width = C.width; c.height = C.height; g = c.getContext('2d'); g.scale(D, D); g.fillStyle = col; g.textBaseline = 'alphabetic';
      /* chaque morceau du titre est lu dans la page : la toile et le texte ont ainsi le même dessin */
      var r0 = T.getBoundingClientRect(), W0 = d.createRange(); [].forEach.call(T.childNodes, function (nd) {
        if (nd.nodeName === 'S') return; var tx = nd.firstChild || nd, cs = getComputedStyle(nd.nodeType === 1 ? nd : T), j; g.font = cs.fontStyle + ' 400 ' + cs.fontSize + ' ' + cs.fontFamily;
        for (j = 0; j < tx.length; j++) { if (tx.data[j] === ' ') continue; W0.setStart(tx, j); W0.setEnd(tx, j + 1); g.fillText(tx.data[j], x + W0.getBoundingClientRect().left - r0.left, y); }
      }); return c;
    }
    function decoupe(src) {
      src = src || decoupe.s; if (!MK) return; var g = C.getContext('2d'), w = C.width, h = C.height; g.globalCompositeOperation = 'copy'; g.drawImage(MK, 0, 0); g.globalCompositeOperation = 'source-in';
      if (src && src.width) { decoupe.s = src; var e = src.width / W, sh = Math.min(src.height, bx.h * e); g.drawImage(src, Math.max(0, bx.x * e), src.height - sh, Math.min(src.width, bx.w * e), sh, 0, 0, w, h); } else { g.fillStyle = '#B99C68'; g.fillRect(0, 0, w, h); }
      g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(62,40,12,' + (.32 + .16 * bru).toFixed(3) + ')'; g.fillRect(0, 0, w, h); g.drawImage(SH, 0, 0); g.globalCompositeOperation = 'destination-over'; g.drawImage(MK._l, 0, 0);
    }

    /* ——— la main ——— */
    function bouton(e) { return e.target.closest && e.target.closest('button'); }
    var ZN = SO === 1 ? HA : PL, tL = 0;
    function xZ(e) { return e.clientX - ZN.getBoundingClientRect().left; }
    function sous(x) { if (SO === 1) return pierreA(x); var w = ZN.clientWidth; xs = cl(x / w, 0, 1); return proche(cl(xs * n, 0, n - .001)); }
    function prend(x) { dr = { x: x, on: false, j: -1, f: 0, f0: rang(window.__zst().z) }; if (SO === 2) dr.j = sous(x); }
    /* au téléphone, la ligne de pierres est plus longue que l'écran : le doigt la tire, comme un fil */
    function tire(x) { if (Math.abs(x - dr.x) > 5) dr.on = true; if (!dr.on) return; if (SO === 1) { if (tel) dr.f = cl(dr.f0 - (x - dr.x) / PS, 0, NP - 1); else { hv = sous(x); dr.f = hv; } } else dr.j = sous(x); }
    function lache(non) { if (!dr) return; var o = dr; dr = null; if (non) { hv = -1; return; } tL = Date.now(); vaOeuvre(SO === 1 ? o.on && tel ? Math.round(o.f) : pierreA(o.on ? xL : o.x) : o.j); if (tel) hv = -1; }
    var xL = 0;
    if (ZN) {
      ZN.addEventListener('pointerdown', function (e) { if (e.button || bouton(e)) return; xL = xZ(e); prend(xL); try { ZN.setPointerCapture(e.pointerId); } catch (_) { } });
      ZN.addEventListener('pointermove', function (e) { var x = xL = xZ(e); if (dr) { tire(x); return; } if (e.pointerType === 'mouse') { if (SO === 1) hv = pierreA(x); else pv = sous(x); } });
      ZN.addEventListener('pointerup', function () { lache(); }); ZN.addEventListener('pointercancel', function () { lache(true); });
      ZN.addEventListener('pointerleave', function () { if (!dr) { hv = pv = -1; } });
      ZN.addEventListener('click', function (e) { e.stopPropagation(); if (Date.now() - tL < 500) return; prend(xZ(e)); lache(); });
    }
    /* au téléphone, la page garde le doigt, pour défiler librement : elle nous passe un simple toucher (un clic) et, par __verre, le glissé commencé sur la ligne ou sur la plaque */
    window.__verre = function (t, x, y) {
      if (!ZN || R.offsetParent === null) return false; var r = ZN.getBoundingClientRect();
      if (t === 'pris') { if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false; xL = x - r.left; prend(xL); return true; }
      if (dr) { xL = x - r.left; if (t === 'tire') tire(xL); else lache(t !== 'leve'); } return true;
    };

    return { pose: pose, suit: function (st, t) { dt = MO ? 1e4 : cl(t - t0, 0, 70) || 0; t0 = t; var u = st.z > NUIT; if (u !== nu) { nu = u; de.classList.toggle('nui', u); } if (W && R.offsetParent !== null) SUIT[SO](st); }, titre: function () { pk = ''; yt = null; if (SO === 3) NB.forEach(function (b, k) { b.innerHTML = A.ord(noms[k]); }); } };
  };
})();
