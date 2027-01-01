/* The Art of Adornment · atlas, 21 décembre : secondes propositions demandées par Laura-Rachel (les premières, refusées, sont retirées).
   ?ep=  la frise des époques : 1 les six bijoux · 2 le rang de perles · 3 une seule frise (celle du bas choisit l'époque)
   ?rg=  la frise du temps : 1 le pendentif · 2 la poussière d'or (dates × latitudes) · 3 les festons
   ?al=  le coin d'informations : 1 le cadran · 2 l'horizon · 3 dans la fiche
   Dans la une, le titre est porté par la page (atlas-une.js, ?tt=) : celui du cadre s'efface. */
(function () {
  'use strict';
  var q = location.search, H = document.documentElement, V = {};
  /* validé par Laura-Rachel le 22 décembre (« je valide ») : sa frise des époques en grand, seule chronologie, l'époque survolée s'ouvre (ep=b) ;
     le ciel emplit toute la section (ci=1) ; trois légendes sous le globe (al=4). Sur écran large seulement : le téléphone garde l'atlas d'avant. */
  var DEF = { ep: 'b', /* al : le 22 décembre au soir, Laura-Rachel revient à l'almanach compact (?al=4 remet les trois légendes) */ tl: '2', fz: '5', bg: '1', vp: '2', fy: '1', lb: '1' };   /* lb : l'étiquette de la frise · 1 sous l'étoile, reliée par un fil · 2 une ligne fixe sous les années */   /* fy 1 : « l'étoile », finition de la frise choisie par Laura-Rachel le 23 décembre */   /* bg 1 : « une seule ligne », choisie par Laura-Rachel le 23 décembre (?bg=0 : l'almanach d'avant) */   /* 22 décembre, 12 h 05 (Laura-Rachel) : « les étoiles autour du globe ne doivent pas dépasser partout ailleurs, finalement, car ça gêne la lecture » : le ciel reste autour du globe (?ci=1 le fait déborder) · fz 5 : « la poussière d'étoiles », choisie par Laura-Rachel le 22 décembre */
  ['ep', 'rg', 'al', 'ci', 'tl', 'fz', 'bg', 'vp', 'fy', 'lb'].forEach(function (k) { var m = q.match(new RegExp('[?&]' + k + '=([0-9a-z]+)')), v = m ? m[1] : DEF[k]; if (v && v !== '0') { V[k] = v; H.classList.add('v21-' + k + v); } });
  if (V.ep === '6' || V.ep === '7') H.classList.add('v21-ep4');                /* quatrième tour : mêmes bases que le 4, bijoux beaucoup plus grands */
  function root() { var h = document.querySelector('#host .tg-h'); return h && h.shadowRoot; }
  /* 22 décembre : en-tête léger (?tl=) ; le nom du lieu, dans la fiche, descend de 73 à 54 px */
  if (V.tl) { var itl = setInterval(function () { var r = root(); if (!r) return; clearInterval(itl); var st = document.createElement('style'); st.textContent = '#nc .nk{display:none!important}#nc .nn{font-size:54px!important;margin-top:12px!important}' +   /* 24 décembre (Laura-Rachel) : « supprime ATLAS 148 LIEUX » */
      /* 22 décembre, 19 h 41 (Laura-Rachel) : « la typographie du texte à gauche est un peu grande » : un cran de moins sur ordinateur (lieu 46, date 20, texte 18,5) ;
         et « Voir … de près » ne recouvre plus la légende de la Lune : il monte au-dessus de la ligne lieu / Soleil / Lune, sur un fond plein */
      (window.innerWidth >= 760 ? '#nc .nn{font-size:46px!important;line-height:1.3!important}#mp-ad{font-size:20px!important}#nc .nt{font-size:18.5px!important;line-height:1.45!important}#nc .cot{font-size:15px!important}' + (V.al === '4' ? '#mp-czb{bottom:118px!important;background:rgba(246,243,236,.95)!important}' : '') : '') + (window.innerWidth < 760 ? '#stage{height:' + (window.V21PH ? window.V21PH + 'px' : 'max(630px,calc(630px + (100vw - 400px)*.64))') + '!important}#nc .nn{font-size:44px!important}#card{margin-top:0!important}#nc .nn{margin-top:0!important}' +
      /* « trop disparate » : sous le globe, deux lignes rangées sur la marge du texte : « Voir de près » et le zoom, puis le Soleil et la Lune */
      '#stage .tools{top:auto!important;bottom:0!important;right:0!important}#mp-czb{top:auto!important;left:0!important;right:auto!important;bottom:1px!important}#stage .hlw{top:auto!important;left:0!important;right:0!important;bottom:54px!important;border-top:1px solid rgba(38,34,30,.16);border-bottom:1px solid rgba(38,34,30,.16);padding:12px 0 12px}'   /* 13 h 02 : « le Voir Paris de près doit être en dessous » */ : '');   /* téléphone, 22 décembre : « plus aéré, c'est fouillis » : de l'air autour du globe */ r.appendChild(st); setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 60); }, 300); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ——— la frise du temps ——— */
  var CAD = {}; if (V.rg === '1' || V.rg === '4' || V.rg === '5') fetch('lieux-obj/cadres.json').then(function (r) { return r.json(); }).then(function (j) { j.forEach(function (k) { CAD[k] = 1; }); CAD.ok = 1; }).catch(function () {});
  function regle() {
    var rl = document.querySelector('#host .tg > .mp-rule .mp-rl'), PL = window.PL; if (!rl || !PL) return;
    if (V.rg === '2' && !rl.dataset.v21) {                                   /* la poussière d'or : chaque lieu à sa date et à sa latitude */
      rl.dataset.v21 = '1';
      [].forEach.call(rl.querySelectorAll('.tk'), function (t) { var p = PL[+t.dataset.i]; if (p) t.style.setProperty('--y', Math.max(0, Math.min(1, (64 - p.lat) / 102)).toFixed(4)); });
    }
    if (V.rg === '1' || V.rg === '4' || V.rg === '6') {                                      /* le pendentif (1) ; posé sur le filet (4) : l'objet du lieu choisi pend au fil, à sa date */
      var on = rl.querySelector('.tk.on'), pd = rl.querySelector('.v21-pd'); if (!on) return; var i = +on.dataset.i, p = PL[i]; if (!p) return;
      if (!pd) { pd = document.createElement('div'); pd.className = 'v21-pd'; pd.innerHTML = '<span class="in"><img alt="" decoding="async"><b></b><em></em></span>'; rl.appendChild(pd); }
      var r = root(), ad = r && r.getElementById('mp-ad'), dt = ad ? ad.textContent : '', sig = p.k + '|' + p.n + '|' + dt;
      if (pd.style.left !== on.style.left) pd.style.left = on.style.left;
      if (pd.dataset.s !== sig) {
        pd.dataset.s = sig; var im = pd.querySelector('img'); pd.classList.remove('ok'); pd.classList.toggle('cad', !!CAD[p.k]);
        im.onload = function () { if (pd.dataset.s === sig) pd.classList.add('ok'); }; im.src = 'lieux-obj/' + p.k + '.webp';
        pd.querySelector('b').textContent = p.n; pd.querySelector('em').textContent = dt;
      }
      var W = rl.clientWidth, x = parseFloat(on.style.left) / 100 * W, inn = pd.firstChild, w = inn.offsetWidth / 2, dx = x - w < 0 ? w - x : x + w > W ? W - x - w : 0;
      inn.style.transform = 'translateX(calc(-50% + ' + dx.toFixed(1) + 'px))';
    }
  }
  if (V.rg === '1' || V.rg === '2' || V.rg === '4' || V.rg === '6') setInterval(regle, 250);
  if (V.rg === '6') H.classList.add('v21-rg4');                                  /* cinquième tour : le filet du 4, sans l'objet */

  /* ——— quatrième tour · ?rg=5 le cortège : chaque lieu a son bijou debout sur le filet, à sa date ; la souris les fait grandir à son passage ——— */
  function cortege() {
    var rl = document.querySelector('#host .tg > .mp-rule .mp-rl'), PL = window.PL; if (!rl || !PL) return;
    var ct = rl.querySelector('.v21-ct');
    if (!ct) {
      if (!CAD.ok) return;
      ct = document.createElement('div'); ct.className = 'v21-ct'; rl.appendChild(ct);
      var cap = document.createElement('p'); cap.className = 'v21-cc'; cap.innerHTML = '<em></em><b></b>'; ct.appendChild(cap);
      [].forEach.call(rl.querySelectorAll('.tk'), function (t) {
        var i = +t.dataset.i, p = PL[i]; if (!p) return; if (CAD[p.k]) { t.classList.add('v21-sc'); return; }   /* les scènes encadrées restent un simple trait */
        var im = document.createElement('img'); im.alt = ''; im.decoding = 'async'; im.src = 'lieux-obj/' + p.k + '.webp'; im.style.left = t.style.left; im.dataset.i = i; im.__t = t; ct.appendChild(im);
      });
      var last = -99, Wd = rl.clientWidth; [].slice.call(ct.querySelectorAll('img')).sort(function (a, b) { return parseFloat(a.style.left) - parseFloat(b.style.left); }).forEach(function (im) { var x = parseFloat(im.style.left) / 100 * Wd; if (x - last >= 34) { last = x; im.dataset.v = '1'; } else im.__t.classList.add('v21-sc'); });   /* un bijou tous les 34 px au plus : les autres restent des traits */
      rl.__mx = null;
    }
    var ims = ct.querySelectorAll('img'), r = rl.getBoundingClientRect(), W = r.width, on = rl.querySelector('.tk.on'), oi = on ? on.dataset.i : '', mx = rl.__mx, best = null, bd = 1e9;
    var fx = mx != null ? mx : (on ? parseFloat(on.style.left) / 100 * W : null);
    [].forEach.call(ims, function (im) {
      var x = parseFloat(im.style.left) / 100 * W, d = fx == null ? 1e9 : Math.abs(x - fx), k = Math.exp(-d * d / (2 * 46 * 46));
      if (mx == null) k = im.dataset.i === oi ? 1 : 0;
      var vis = im.dataset.v || im.dataset.i === oi; if (im.hidden === !!vis) im.hidden = !vis; if (!vis) return;
      if (d < bd) { bd = d; best = im; }
      
      var sc = (1 + 3.6 * k).toFixed(3); if (im.style.scale !== sc) { im.style.scale = sc; im.style.zIndex = Math.round(k * 100); }
    });
    var cap2 = ct.querySelector('.v21-cc'), bi = mx != null && best ? best : (oi ? ct.querySelector('img[data-i="' + oi + '"]') : null);
    if (bi) { var p = PL[+bi.dataset.i], x = parseFloat(bi.style.left) / 100 * W; cap2.style.left = Math.max(90, Math.min(W - 90, x)) + 'px'; cap2.querySelector('b').textContent = p.n; var ad = root() && root().getElementById('mp-ad'); cap2.querySelector('em').textContent = bi.dataset.i === oi && ad ? ad.textContent : ''; cap2.style.opacity = 1; } else cap2.style.opacity = 0;
  }
  if (V.rg === '5') {
    setInterval(cortege, 120);
    document.addEventListener('pointermove', function (e) { var rl = document.querySelector('#host .tg > .mp-rule .mp-rl'); if (!rl) return; var r = rl.getBoundingClientRect(); rl.__mx = (e.clientY < r.top - 20 || e.clientY > r.bottom + 10) ? null : e.clientX - r.left; cortege(); });
    document.addEventListener('click', function (e) { var im = e.target.closest && e.target.closest('.v21-ct img'); if (im && window.__go) window.__go(+im.dataset.i); });
  }

  /* ——— troisième tour : l'esprit d'Opinion. Le mot ATLAS derrière les époques ; la souris déplace doucement les plans ——— */
  var MOT = { fr: 'ATLAS', en: 'ATLAS', it: 'ATLANTE', zh: '地图集' };
  function opinion() {
    var era = document.querySelector('#host .tg > .mp-era'); if (!era) return;
    if (!era.querySelector('.v21-mot')) {
      var lg = (document.documentElement.lang || 'fr').slice(0, 2), w = MOT[lg] || 'ATLAS', m = document.createElement('p'); m.className = 'v21-mot'; m.setAttribute('aria-hidden', 'true');
      m.innerHTML = w.split('').map(function (c) { return '<span>' + c + '</span>'; }).join(''); era.insertBefore(m, era.firstChild);
    }
    if (!era.__v21) {
      era.__v21 = 1;
      era.addEventListener('pointerover', function (e) { var b = e.target.closest('.en'); era.dataset.hv = b ? b.dataset.e : ''; });
      era.addEventListener('pointerleave', function () { era.dataset.hv = ''; });
      era.addEventListener('pointermove', function (e) { var r = era.getBoundingClientRect(); era.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); });
    }
    var sel = era.querySelector('.en[aria-pressed="true"]'), f = era.dataset.hv || (sel ? sel.dataset.e : '') || (window.V21FOC != null ? String(window.V21FOC) : ''); if (era.dataset.foc !== f) era.dataset.foc = f;
  }
  if (/^[4-9]$/.test(V.ep || '')) setInterval(opinion, 200);
  if (V.ep === '9') setInterval(function () {                                  /* le globe monte devant le mot : la scène et le ciel remontent, la fiche reste à sa place */
    var r = root(); if (!r || r.getElementById('v21-e9')) return; var st = document.createElement('style'); st.id = 'v21-e9';
    st.textContent = '.atl > .stage,.atl > canvas.sky{transform:translateY(-64px)}'; r.appendChild(st);
  }, 300);
  if (V.rg === '4') document.addEventListener('pointermove', function (e) { var rl = document.querySelector('#host .tg > .mp-rule .mp-rl'); if (!rl) return; var r = rl.getBoundingClientRect(); if (e.clientY < r.top - 80 || e.clientY > r.bottom + 40) return; rl.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); });

  /* ——— sixième tour · ?ep=a les grandes dates, ?ep=b l'accordéon : la frise des époques d'origine, en grand, devient la seule chronologie.
     Chaque lieu y a son trait, à sa date, dans son époque ; la frise du bas s'efface (il en reste « Voyager dans le temps »). ——— */
  function frise() {
    var era = document.querySelector('#host .tg > .mp-era'), rl = document.querySelector('#host .tg > .mp-rule .mp-rl'), PL = window.PL; if (!era || !rl || !PL) return;
    var ens = era.querySelectorAll('.en'), ers = rl.querySelectorAll('.er'), tks = rl.querySelectorAll('.tk'); if (!ens.length || ens.length !== ers.length || !tks.length) return;
    if (!era.querySelector('.v21-tks')) {
      var R = rl.getBoundingClientRect(), W = R.width || 1, seg = [].map.call(ers, function (e) { var r = e.getBoundingClientRect(); return [(r.left - R.left) / W * 100, r.width / W * 100]; });
      var box = [].map.call(ens, function (b) { var s = document.createElement('span'); s.className = 'v21-tks'; b.appendChild(s); return s; });
      [].forEach.call(ens, function (b) { var bn = b.querySelector('.bn'); if (bn && !b.querySelector('.v21-rg')) { var e = document.createElement('span'); e.className = 'v21-rg'; e.textContent = bn.textContent; b.appendChild(e); var nm = b.querySelector('.nm'); if (nm) nm.dataset.r = bn.textContent; } });
      [].forEach.call(tks, function (t) {
        var L = parseFloat(t.style.left), k = seg.length - 1; for (var j = 0; j < seg.length; j++) if (L <= seg[j][0] + seg[j][1] + .001) { k = j; break; }
        var u = document.createElement('u'); u.className = 'v21-t'; u.dataset.i = t.dataset.i; u.dataset.l = Math.max(0, Math.min(100, (L - seg[k][0]) / seg[k][1] * 100)).toFixed(2); u.style.left = 'clamp(' + (k ? '0px' : '9px') + ',' + u.dataset.l + '%,' + (k < seg.length - 1 ? '100%' : 'calc(100% - 9px)') + ')'; box[k].appendChild(u);   /* au bout de la frise, l'étoile reste entière */
      });
    }
    /* 22 décembre, 12 h : « propose mieux ». ?fz=5 la constellation (les lieux, étoiles d'or reliées d'un pointillé, comme le ciel du globe) · ?fz=6 le collier (les lieux, perles sur un fil qui pend d'un bout à l'autre) */
    var ew = era.querySelector('.ew') || era;   /* 24 décembre : mep.js récrit la frise à chaque époque choisie ; le repère est donc posé sur la partie récrite, sinon les étoiles retombaient toutes sur une ligne droite */
    if ((V.fz === '5' || V.fz === '6') && !ew.__fz) {
      ew.__fz = 1; var NS = 'http://www.w3.org/2000/svg', n = ens.length;
      [].forEach.call(era.querySelectorAll('.v21-tks'), function (bx, k) {
        var pts = [], yf = function (l, i) { if (V.fz === '6') { var x = (k + l / 100) / n; return 2 + 34 * 4 * x * (1 - x); } var h = ((+i + 7) * 2654435761 >>> 0) % 1000 / 1000; return 4 + h * 26; };
        [].slice.call(bx.querySelectorAll('.v21-t')).forEach(function (u) { var l = +u.dataset.l, y = yf(l, u.dataset.i); u.style.top = y.toFixed(1) + 'px'; if (V.fz === '5') { var z = 3 + (((+u.dataset.i + 3) * 40503 >>> 0) % 7) * .55; u.style.width = u.style.height = z.toFixed(1) + 'px'; u.style.marginLeft = (-z / 2).toFixed(1) + 'px'; } pts.push([l, y]); });
        if (V.fz === '6') { pts = []; for (var q = 0; q <= 24; q++) pts.push([q / 24 * 100, yf(q / 24 * 100)]); } else pts.sort(function (a, b) { return a[0] - b[0]; });
        var sv = document.createElementNS(NS, 'svg'); sv.setAttribute('viewBox', '0 0 100 40'); sv.setAttribute('preserveAspectRatio', 'none'); sv.setAttribute('class', 'v21-fl');
        var pl = document.createElementNS(NS, 'polyline'); pl.setAttribute('points', pts.map(function (p) { return p[0].toFixed(2) + ',' + p[1].toFixed(1); }).join(' ')); pl.setAttribute('vector-effect', 'non-scaling-stroke'); sv.appendChild(pl); bx.insertBefore(sv, bx.firstChild);
      });
    }
    if (!era.querySelector('.v21-lb')) { var lb = document.createElement('p'); lb.className = 'v21-lb'; lb.innerHTML = '<em></em><b></b>'; era.appendChild(lb); }
    if (!era.__v21f) {
      era.__v21f = 1;
      /* 24 décembre (Laura-Rachel) : « des bugs dans l'affichage du mois, de la date et du lieu quand on survole ». Le lieu survolé était celui dont le dessin touchait la souris : l'étoile, plus fine que son point,
         perdait la souris aussitôt trouvée et l'étiquette clignotait. C'est maintenant le lieu le plus proche de la souris ou du doigt ; il ne change que si l'on bouge. Au téléphone, le doigt glisse sur la frise et le lieu s'ouvre quand il se lève. */
      var proche = function (e) {
        var bx = era.querySelector('.v21-tks'); if (!bx) return null; var b = bx.getBoundingClientRect(); if (e.clientY < b.top - 6 || e.clientY > b.bottom + 12) return null;
        var best = null, bd = e.pointerType === 'mouse' ? 18 : 30, tenu = null;
        [].forEach.call(era.querySelectorAll('.v21-t'), function (u) { var r = u.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - e.clientX, (r.top + r.height / 2 - e.clientY) * .6); if (u.dataset.i === era.__hv) tenu = d; if (d < bd) { bd = d; best = u.dataset.i; } });
        return tenu != null && best != null && tenu < bd + 2 ? era.__hv : best;
      };
      var ouvre = function (i) {
        var pr = era.querySelector('.en[aria-pressed="true"]'); era.__hv = null;
        if (pr && !pr.querySelector('.v21-t[data-i="' + i + '"]') && window.__eraSet) window.__eraSet(-1, false);   /* l'époque affichée suit le lieu */
        if (window.__go) window.__go(+i); suivre();
      };
      var x0 = 0, glisse = false;
      era.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') return; x0 = e.clientX; glisse = false; era.__hv = proche(e); suivre(); });
      era.addEventListener('pointermove', function (e) { var a = era.__hv; if (e.pointerType !== 'mouse') { if (a == null) return; if (Math.abs(e.clientX - x0) > 8) glisse = true; } var n = proche(e); if (e.pointerType !== 'mouse' && n == null) return; if (n !== a) { era.__hv = n; suivre(); } });
      era.addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse') return; if (glisse && era.__hv != null) ouvre(era.__hv); });
      era.addEventListener('pointercancel', function () { era.__hv = null; suivre(); });
      era.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') return; era.__hv = null; suivre(); });
      era.addEventListener('transitionrun', function (e) { if (/flex|width/.test(e.propertyName)) suivre(); });
      era.addEventListener('click', function (e) { if (!e.detail) return; var i = glisse ? null : era.__hv != null ? era.__hv : proche(e); if (i == null && !glisse) return; e.stopPropagation(); e.preventDefault(); glisse = false; if (i != null) ouvre(i); }, true);
    }
    var on = rl.querySelector('.tk.on'), oi = on ? on.dataset.i : '', hv = era.__hv != null ? era.__hv : (window.V21HV != null ? String(window.V21HV) : null), cur = hv != null ? hv : oi, tg = null;
    [].forEach.call(era.querySelectorAll('.v21-t'), function (u) { var o = u.dataset.i === oi, h = u.dataset.i === hv; if (u.classList.contains('on') !== o) u.classList.toggle('on', o); if (u.classList.contains('hv') !== h) u.classList.toggle('hv', h); if (u.dataset.i === cur) tg = u; });
    var lb2 = era.querySelector('.v21-lb'); if (!tg) { lb2.style.opacity = 0; return; }
    var p = PL[+cur], ad = root() && root().getElementById('mp-ad'), r1 = tg.getBoundingClientRect(), r0 = era.getBoundingClientRect(), x = r1.left + r1.width / 2 - r0.left,   /* l'axe de l'étoile */ dt = window.__atDate ? (window.__atDate(+cur) || '') : (cur === oi && ad ? ad.textContent : '');   /* 23 décembre : pendant « Voyager dans le temps », l'étiquette prenait le nom du lieu suivant avec la date du précédent */
    if (lb2.dataset.s !== cur + '|' + dt + '|' + p.n) { lb2.dataset.s = cur + '|' + dt + '|' + p.n; lb2.classList.remove('v21-in'); if (hv == null) { void lb2.offsetWidth; lb2.classList.add('v21-in'); }   /* au survol, le nom change sans s'éteindre */ lb2.querySelector('b').textContent = p.n; lb2.querySelector('em').textContent = dt; }
    if (V.lb === '2') { lb2.style.left = ''; lb2.style.opacity = 1; return; }
    /* 23 décembre : l'étiquette se place sur l'axe de l'étoile par mesure directe (elle tombait une soixantaine de pixels à côté) : on pose, on mesure, on corrige l'écart */
    var rl0 = lb2.getBoundingClientRect(), w = rl0.width, cible = Math.max(r0.left + w / 2, Math.min(r0.right - w / 2, r1.left + r1.width / 2)), ec = cible - (rl0.left + w / 2);
    if (Math.abs(ec) > .4) { lb2.style.left = ((parseFloat(lb2.style.left) || 0) + ec).toFixed(1) + 'px'; }
    lb2.style.setProperty('--dx', (r1.left + r1.width / 2 - cible).toFixed(1) + 'px'); lb2.style.setProperty('--sy', (parseFloat(tg.style.top) || 0).toFixed(1) + 'px'); lb2.style.opacity = 1;
  }
  /* pendant qu'une époque s'élargit, l'étiquette suit son étoile image par image (elle la rattrapait par à-coups) */
  var svT = 0, svR = 0; function suivre() { svT = performance.now() + 800; if (!svR) svR = requestAnimationFrame(function f() { frise(); svR = performance.now() < svT ? requestAnimationFrame(f) : 0; }); }
  if (V.ep === 'a' || V.ep === 'b') setInterval(frise, 150);

  /* ——— ?ci=1 · le ciel déborde (demande du 21 décembre) : étoiles, planètes et comètes ne tiennent plus dans un carré autour du globe ;
     le ciel va jusqu'aux bords du cadre, que la une étend d'un bord de l'écran à l'autre (atlas-une.js) ——— */
  if (V.ci === '1') setInterval(function () {
    var r = root(), st = r && r.getElementById('stage'); if (!st) return; var b = st.getBoundingClientRect(); if (!b.width) return;
    var mx = Math.max(70, Math.round(b.left)), my = Math.max(64, Math.round(b.top)); if (!window.V21SKY || window.V21SKY[0] !== mx || window.V21SKY[1] !== my) window.V21SKY = [mx, my];
  }, 400);

  /* ——— 1er janvier 2027, Laura-Rachel : « l'image animée du globe est coupée sur la droite, elle doit aller jusqu'au bord extrême de l'écran ».
     Le cadre garde sa largeur (le texte, la frise et le globe ne bougent pas). Le ciel se dessine plus large que lui, du seul côté droit, et la une en montre la suite sur une toile posée
     entre le cadre et le bord de l'écran (atlas-une.js, TAOA_BORD), recopiée à chaque image. À gauche, rien ne change (sa règle du 22 décembre : le ciel ne gêne pas la lecture).
     Pas au téléphone ni dans la vue en grand. ——— */
  if (V.ci !== '1' && window.parent !== window) (function () {
    var P = null, st = null, LU = []; try { P = window.parent.TAOA_BORD; } catch (e) {} if (!P) return;
    function moitie(c, x0, x1, H, rx) {
      if (!(LU[2] > 0 && rx > 0)) return; c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, H); c.clip(); c.translate(LU[0], LU[1]); c.scale(rx / LU[2], 1);
      var q = c.createRadialGradient(0, 0, 0, 0, 0, LU[2]); q.addColorStop(0, '#fff'); q.addColorStop(.56, '#fff'); q.addColorStop(.78, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = q; c.fillRect(-LU[2], -LU[2], 2 * LU[2], 2 * LU[2]); c.restore();
    }
    /* le raccord : sur ses douze derniers pixels, la lumière du cadre s'éteint pendant que celle de la toile s'allume, et les deux superposées redonnent exactement la même clarté.
       Bord à bord, il restait un filet vertical, clair ou sombre selon la façon dont le navigateur arrondit le bord du cadre (« le bas semble être coupé ») */
    var RA = 12;
    /* vu de près, la carte couvre la scène : la toile n'entre pas dans le cadre (sa lumière passerait par-dessus la carte), elle part de son bord */
    function pres() { var m = st && st.querySelector('#mp-cz'); if (!m) return false; var c = getComputedStyle(m); return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > 0; }
    function fondu(x0, H, sens) {   /* sens : la largeur de la toile, ou 0 pour le cadre */
      var a = Math.floor(x0 - RA), w = sens || RA + 12, o = document.createElement('canvas'), x = o.getContext('2d'), d, i, j; if (sens) a = x0 - RA; o.width = w; o.height = H; o._x = a; d = x.createImageData(w, H);
      for (j = 0; j < H; j++) for (i = 0; i < w; i++) {
        var t = Math.max(0, Math.min(1, (a + i + .5 - x0 + RA) / RA)), q = Math.hypot((a + i + .5 - LU[0]) / LU[4], (j + .5 - LU[1]) / LU[2]), l = q < .56 ? 1 : q < .78 ? 1 - (q - .56) / .44 : q < 1 ? (1 - q) / .44 : 0, n = (j * w + i) * 4;
        d.data[n] = d.data[n + 1] = d.data[n + 2] = 255; d.data[n + 3] = Math.round(255 * (1 - Math.pow(1 - l, sens ? t : 1 - t)));
      }
      x.putImageData(d, 0, 0); return o;
    }
    var FB = null, FK = '';
    function f() {
      var r = root(); st = r && r.getElementById('stage'); if (!st) return; var b = st.getBoundingClientRect(), z = b.width / (st.offsetWidth || 1); if (!b.width) return;
      var w = window.__IMM || window.innerWidth < 760 ? 0 : P.large(), dr = w ? Math.ceil((window.innerWidth - b.right + w / P.echelle()) / z) : 0;
      if (dr) {
        /* la lumière du globe : à gauche, la même qu'avant ; la moitié droite s'étire jusqu'au bord. Peinte d'un seul tenant (deux fonds CSS côte à côte laissent un filet entre eux) */
        if (!r.getElementById('v21-dr')) { var s = document.createElement('style'); s.id = 'v21-dr'; s.textContent = '#stage.v21dr{background:none!important}#v21lum{position:absolute;left:0;top:0;width:calc(100% + 8px);height:100%;pointer-events:none;display:none}#stage.v21dr #v21lum{display:block}'; r.appendChild(s); }
        var cs = getComputedStyle(st), n = function (p) { return parseFloat(cs.getPropertyValue(p)) || 0; }, W = st.offsetWidth, H = st.offsetHeight, l = r.getElementById('v21lum');
        LU = [Math.round(n('--mp-cx') || W / 2), n('--mp-cy'), n('--mp-ry'), n('--mp-rx')]; LU.push(W - LU[0] + dr); var x0 = (window.innerWidth - b.left) / z, k = LU.join('|') + '|' + W + '|' + H + '|' + x0.toFixed(2) + '|' + (RA = pres() ? 0 : 12);
        if (!l) { l = document.createElement('canvas'); l.id = 'v21lum'; st.insertBefore(l, st.firstChild); }
        if (l._k !== k) { l._k = k; l.width = W + 8; l.height = H; var x = l.getContext('2d'); moitie(x, 0, LU[0], H, LU[3]); moitie(x, LU[0], W + 8, H, LU[4]); if (RA && x0 > LU[0] + RA + 1) { var ba = fondu(x0, H, 0); x.clearRect(ba._x, 0, W + 9, H); x.drawImage(ba, ba._x, 0); } }
      }
      if (st.classList.contains('v21dr') !== !!dr) st.classList.toggle('v21dr', !!dr);
      var ho = r.host, ox = dr ? 'visible' : ''; if (ho && ho.style.overflowX !== ox) ho.style.overflowX = ox;   /* le cadre coupe lui-même à son bord, au pixel près */
      if ((window.V21DR || 0) !== dr) window.V21DR = dr; if (!dr) P.cache();
    }
    /* la carte de près (« Voir … de près ») se poursuit elle aussi : ses planches (.rl), leurs teintes et leur fondu rond, redits sur la toile ; les noms restent dans le cadre */
    var OF = document.createElement('canvas'), TM = { tm: [262, [240, 166, 104, .3], [240, 166, 104, .07], [96, 110, 170, .13]], te: [98, [226, 118, 76, .32], [226, 118, 76, .09], [70, 66, 128, .2]] };
    function carte(c, b, z, x0, w, g, dpr) {
      var m = st.querySelector('#mp-cz'); if (!m) return; var cm = getComputedStyle(m), om = +cm.opacity, bas = (cm.clipPath.match(/-?[\d.]+px/g) || [])[2]; if (!(om > 0) || cm.visibility === 'hidden' || cm.display === 'none') return;
      bas = Math.max(0, parseFloat(bas) || 0);
      m.querySelectorAll('.rl').forEach(function (e) {
        var ce = getComputedStyle(e), oe = +ce.opacity, q = e.getBoundingClientRect(); if (!(oe > .004) || q.right <= window.innerWidth) return;
        var X = (q.left - b.left) / z - x0, Y = (q.top - b.top) / z, L = q.width / z, h = q.height / z, o = OF.getContext('2d'); if (OF.width !== c.canvas.width || OF.height !== c.canvas.height) { OF.width = c.canvas.width; OF.height = c.canvas.height; }
        o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.globalAlpha = 1; o.clearRect(0, 0, OF.width, OF.height); o.setTransform(dpr, 0, 0, dpr, 0, g.my * dpr);
        for (var i = 0; i < e.children.length; i++) {
          var k = e.children[i], ck = getComputedStyle(k), ok = +ck.opacity, t = TM[k.className]; if (!(ok > .004)) continue; o.globalAlpha = ok; o.globalCompositeOperation = ck.mixBlendMode === 'multiply' ? 'multiply' : 'source-over'; if ('filter' in o) o.filter = ck.filter || 'none';
          if (/^(IMG|CANVAS)$/.test(k.tagName)) { try { if (k.width) o.drawImage(k, X, Y, L, h); } catch (er) {} }
          else if (t && m.classList.contains('lt')) { var a = t[0] * Math.PI / 180, sx = Math.sin(a), sy = -Math.cos(a), d = (Math.abs(L * sx) + Math.abs(h * sy)) / 2, lg = o.createLinearGradient(X + L / 2 - sx * d, Y + h / 2 - sy * d, X + L / 2 + sx * d, Y + h / 2 + sy * d); [0, .46, 1].forEach(function (p, n) { lg.addColorStop(p, 'rgba(' + t[n + 1].join(',') + ')'); }); o.fillStyle = lg; o.fillRect(X, Y, L, h); }
        }
        if ('filter' in o) o.filter = 'none'; o.globalAlpha = 1; var mk = ce.maskImage || ce.webkitMaskImage || '', re = /(rgba?\([^)]*\)|transparent|#000) ([\d.]+)%/g, v; if (mk.indexOf('radial') === 0) {
          var rg = o.createRadialGradient(X + L / 2, Y + h / 2, 0, X + L / 2, Y + h / 2, Math.min(L, h) / 2); while ((v = re.exec(mk))) rg.addColorStop(Math.min(1, v[2] / 100), v[1]); o.globalCompositeOperation = 'destination-in'; o.fillStyle = rg; o.fillRect(-9, -g.my - 9, w + 18, g.H + 2 * g.my + 18); }
        c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); c.rect(0, 0, c.canvas.width, Math.round((g.my + g.H - bas) * dpr)); c.clip(); c.globalAlpha = om * oe; c.drawImage(OF, 0, 0); c.restore();
      });
    }
    /* globe-ciel.js, à la fin de chaque image : ce qui dépasse du cadre passe sur la toile de la une */
    window.V21BORD = function (ciel, g, dpr) {
      if (!st || !g.dr || !window.V21DR) return; if (pres() !== !RA) f(); var b = st.getBoundingClientRect(), z = b.width / g.W, xc = (window.innerWidth - b.left) / z, x0 = xc - RA, H = g.H + 2 * g.my, w = g.W + g.dr - x0; if (w < RA + 1) return;
      var c = P.toile(b.top - g.my * z, H * z, Math.round(w * dpr), Math.round(H * dpr), RA * z); if (!c) return;
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height);
      c.setTransform(dpr, 0, 0, dpr, -x0 * dpr, g.my * dpr);
      var k = LU.join('|') + '|' + g.H + '|' + xc.toFixed(2) + '|' + Math.ceil(w) + '|' + RA; if (FK !== k) { FK = k; FB = fondu(xc, g.H, Math.ceil(w) + 1); } c.drawImage(FB, x0, 0); c.setTransform(1, 0, 0, 1, 0, 0);
      c.beginPath(); c.rect(Math.round(RA * dpr), 0, c.canvas.width, c.canvas.height); c.save(); c.clip();   /* les astres et la carte, eux, commencent au bord du cadre */
      var o = +getComputedStyle(ciel).opacity; c.globalAlpha = isNaN(o) ? 1 : o; c.drawImage(ciel, -(x0 + g.mx) * dpr, 0); c.globalAlpha = 1;
      carte(c, b, z, x0, w, g, dpr); c.restore();
    };
    setInterval(f, 300); f();
  })();

  /* ——— le coin d'informations : le globe (globe-ciel.js) confie ses données, la proposition les dessine ——— */
  var ALCSS = '.hl.alm{display:block!important;max-width:none!important}.hlw{left:8px!important}' +
    '.v21a{display:flex;align-items:center;gap:26px;padding:14px 34px 14px 0;text-transform:none;letter-spacing:0;color:#26221E}' +
    '.v21a svg{display:block;flex:none;overflow:visible}.v21a text{font:400 12.5px "EB Garamond",serif;fill:#4E463E;font-variant-numeric:oldstyle-nums}.v21a text.k{font:500 7px Outfit,sans-serif;letter-spacing:.2em;fill:#8A8076}' +
    '.v21a .tx{display:flex;flex-direction:column;gap:7px;max-width:150px}.v21a.hz{flex-direction:column;align-items:flex-start;gap:4px}.v21a.hz .tx{order:-1;flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:4px 12px;max-width:330px;padding-left:6px}.v21a.hz .tx b{font-size:27px}.v21a.hz .tx small{margin:0 0 0 6px;flex:0 0 100%}.v21a .tx b{font:400 34px/1 "Libre Caslon Display","EB Garamond",serif;font-variant-numeric:oldstyle-nums;color:#26221E}' +
    '.v21a .tx cite{font:italic 400 17px/1.1 "EB Garamond","Noto Serif SC",serif;color:#5E554C}' +
    '.v21a .tx small{display:flex;align-items:center;gap:8px;margin-top:5px;font:500 8.5px/1.4 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#7A7066}.v21a .tx small svg{width:14px;height:14px}' +
    (V.al === '3' ? '' : '.hlw::before{content:"";position:absolute;left:-40px;right:-10px;top:-26px;bottom:-22px;background:radial-gradient(closest-side,rgba(244,239,230,.96) 58%,rgba(244,239,230,0));z-index:-1}') +
    '.v21-cl{display:flex!important;align-items:center;gap:8px;margin:7px 0 0!important;font:italic 400 15.5px/1.25 "EB Garamond","Noto Serif SC",serif!important;color:#6A6056!important}.v21-cl svg{width:13px;height:13px;flex:none}.v21-cl u{text-decoration:none;font-variant-numeric:oldstyle-nums;color:#26221E}' +
    '.v21o{display:flex;gap:46px;padding:12px 0 6px;text-transform:none;letter-spacing:0}.v21o>span{display:flex;flex-direction:column;align-items:flex-start;min-width:0}' +
    '.v21o small{font:500 8.5px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#6E655C;margin-bottom:11px}' +
    '.v21o b{font:400 23px/1 "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;font-variant-numeric:lining-nums;color:#26221E;white-space:nowrap;height:23px;display:flex;align-items:center}.v21o b svg{width:20px;height:20px;display:block}' +
    '.v21o cite{margin-top:8px;font:italic 400 15px/1.2 "EB Garamond","Noto Serif SC",serif;color:#6A6056;white-space:nowrap}' +
    '@media (max-width:700px){.v21o{gap:18px}.v21o b{font-size:16px}.v21o cite{font-size:11.5px;white-space:normal}}' +
    '@media (max-width:700px){.v21a{gap:14px;padding:8px 0}.v21a .tx b{font-size:24px}.v21a .tx cite{font-size:14px}.v21a svg.g{width:150px;height:auto}}';
  function hm(s) { var m = String(s).match(/(\d+)\D+(\d+)/); return m ? (+m[1]) + (+m[2]) / 60 : NaN; }
  function cadran(d) {                                                      /* le cadran des vingt-quatre heures : midi en haut, minuit en bas, l'arc d'or du jour */
    var cx = 100, cy = 70, R = 50, P = function (h, r) { var a = h / 24 * 2 * Math.PI; return [(cx - r * Math.sin(a)).toFixed(1), (cy + r * Math.cos(a)).toFixed(1)]; };
    var a = hm(d.rs[0]), b = hm(d.rs[1]), n = hm(d.h), s = '<svg class="g" width="200" height="140" viewBox="0 0 200 140" aria-hidden="true"><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="rgba(38,34,30,.3)" stroke-width="1"/>';
    for (var h = 0; h < 24; h++) { var p1 = P(h, R + 4), p2 = P(h, R + (h % 6 ? 7 : 11)); s += '<path d="M' + p1 + 'L' + p2 + '" stroke="rgba(38,34,30,' + (h % 6 ? '.3' : '.6') + ')" stroke-width=".8"/>'; }
    if (a === a && b === b) {
      var A = P(a, R), B = P(b, R); s += '<path d="M' + A + 'A' + R + ' ' + R + ' 0 ' + (b - a > 12 ? 1 : 0) + ' 1 ' + B + '" fill="none" stroke="#B8923F" stroke-width="2.6" stroke-linecap="round"/>';
      var ta = P(a, R + 18), tb = P(b, R + 18); s += '<text x="' + ta[0] + '" y="' + (+ta[1] + 4) + '" text-anchor="end">' + esc(d.rs[0]) + '</text><text x="' + tb[0] + '" y="' + (+tb[1] + 4) + '">' + esc(d.rs[1]) + '</text>';
    }
    if (n === n) { var S = P(n, R), day = d.st === 'jour'; s += '<circle cx="' + S[0] + '" cy="' + S[1] + '" r="' + (day ? 6.5 : 4.5) + '" fill="' + (day ? '#D9B25A' : '#F4EFE6') + '" stroke="' + (day ? '#F4EFE6' : '#26221E') + '" stroke-width="' + (day ? 2 : 1.2) + '"/>'; }
    return s + '<g transform="translate(' + (cx - 13) + ' ' + (cy - 13) + ') scale(1.45)">' + d.moon.replace(/<\/?svg[^>]*>/g, '') + '</g></svg>';
  }
  function horizon(d) {                                                     /* l'horizon : la course du soleil au-dessus de la ligne, du lever au coucher */
    var a = hm(d.rs[0]), b = hm(d.rs[1]), n = hm(d.h), x0 = 34, x1 = 246, y = 74, rx = (x1 - x0) / 2, ry = 52, cx = (x0 + x1) / 2;
    var s = '<svg class="g" width="280" height="112" viewBox="0 0 280 112" aria-hidden="true"><path d="M6 ' + y + 'H274" stroke="rgba(38,34,30,.5)" stroke-width="1"/>' +
      '<path d="M' + x0 + ' ' + y + 'A' + rx + ' ' + ry + ' 0 0 1 ' + x1 + ' ' + y + '" fill="none" stroke="#B8923F" stroke-width="1" stroke-dasharray="1 5" stroke-linecap="round"/>' +
      '<path d="M' + x0 + ' ' + (y - 4) + 'v8M' + x1 + ' ' + (y - 4) + 'v8" stroke="#26221E" stroke-width="1"/>' +
      '<text x="' + x0 + '" y="' + (y + 22) + '" text-anchor="middle">' + esc(d.rs[0]) + '</text><text x="' + x1 + '" y="' + (y + 22) + '" text-anchor="middle">' + esc(d.rs[1]) + '</text>' +
      '<text class="k" x="' + x0 + '" y="' + (y + 35) + '" text-anchor="middle">' + esc(d.a[1]).toUpperCase() + '</text><text class="k" x="' + x1 + '" y="' + (y + 35) + '" text-anchor="middle">' + esc(d.a[2]).toUpperCase() + '</text>';
    if (a === a && b === b && n === n) {
      var day = n >= a && n <= b, f = day ? (n - a) / (b - a) : ((n - b + 24) % 24) / (24 - (b - a)), an = Math.PI * f;
      var sx = day ? cx - rx * Math.cos(an) : cx + rx * Math.cos(an), sy = day ? y - ry * Math.sin(an) : y + 15 * Math.sin(an);
      s += day ? '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="13" fill="rgba(217,178,90,.2)"/><circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="6.5" fill="#D9B25A" stroke="#F4EFE6" stroke-width="2"/>'
        : '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="4.5" fill="#F4EFE6" stroke="rgba(38,34,30,.6)" stroke-width="1.1"/>';
    }
    return s + '</svg>';
  }
  if (V.al) window.V21AL = function (hl, d) {
    var r = hl.getRootNode(); if (r && r.getElementById && !r.getElementById('v21-al')) { var st = document.createElement('style'); st.id = 'v21-al'; st.textContent = ALCSS; r.appendChild(st); }
    var sig = [V.al, d.n, d.h, d.st, d.rs.join(), d.ph, d.a[0]].join('|'); if (hl.dataset.v21 === sig && (V.al !== '3' ? hl.firstChild : r.querySelector('.v21-cl'))) return; hl.dataset.v21 = sig;
    if (V.al === '3') {                                                      /* dans la fiche : le coin se vide, une ligne de plus sous l'heure du lieu */
      hl.innerHTML = ''; var ct = r.querySelector('.cot'); if (!ct) { hl.dataset.v21 = ''; return; }
      var cl = r.querySelector('.v21-cl'); if (!cl) { cl = document.createElement('p'); cl.className = 'v21-cl'; ct.parentNode.insertBefore(cl, ct.nextSibling); }
      cl.innerHTML = d.moon + '<span>' + esc(d.a[0]) + ' <u>' + esc(d.rs[0]) + ' – ' + esc(d.rs[1]) + '</u> · ' + esc(d.ph.toLowerCase()) + '</span>'; return;
    }
    if (V.al === '4') { hl.innerHTML = '<span class="v21o"><span><small>' + esc(d.n) + '</small><b>' + esc(d.h) + '</b><cite>' + esc(d.sl) + '</cite></span><span><small>' + esc(d.a[0]) + '</small><b>' + esc(d.rs[0]) + ' – ' + esc(d.rs[1]) + '</b><cite>' + esc(d.a[1].toLowerCase()) + ' · ' + esc(d.a[2].toLowerCase()) + '</cite></span><span><small>' + esc(d.a[3]) + '</small><b class="m">' + d.moon + '</b><cite>' + esc(d.ph.toLowerCase()) + '</cite></span></span>'; return; }
    hl.innerHTML = '<span class="v21a' + (V.al === '2' ? ' hz' : '') + '">' + (V.al === '1' ? cadran(d) : horizon(d)) + '<span class="tx"><b>' + esc(d.h) + '</b><cite>' + esc(d.n) + ', ' + esc(d.sl) + '</cite>' + (V.al === '2' ? '<small>' + d.moon + esc(d.ph) + '</small>' : '<small>' + esc(d.ph) + '</small>') + '</span></span>';
  };
  /* ——— 23 décembre, 8 h 24 (Laura-Rachel) : « il faut améliorer l'apparition de ces éléments, c'est encore très fouillis ; Voir de près devrait être ailleurs ». Trois compositions à l'essai (rien sans ?bg=) :
     ?bg=1 la ligne : un filet, le soleil, la lune, le zoom ; « Voir … de près » sous la carte gravée de la fiche
     ?bg=2 la phrase : l'almanach s'écrit en une phrase centrée sous le globe ; « voir de près » au bout des coordonnées
     ?bg=3 le ciel : les heures sous le Soleil dessiné, la phase sous la Lune dessinée ; sous le globe, un seul objet : − Voir … de près +
     Dans les trois : l'heure n'est plus répétée (elle est dans la fiche), les étoiles s'écartent du texte, « Voyager dans le temps » rejoint la frise du temps.
     Téléphone : « Voir … de près » reste sous le globe, tout en bas (sa règle du 22 décembre). ——— */
  if (V.bg) (function () {
    var B = V.bg, TEL = function () { return window.innerWidth < 760; };
    window.V21BG = B;                                                         /* globe-ciel.js : étoiles écartées des textes ; bg=3 écrit les heures et la phase dans le ciel */
    var PRES = { fr: 'voir de près', en: 'see it up close', it: 'da vicino', zh: '近看' };
    var SOL = '<svg class="so" viewBox="0 0 20 20" width="19" height="19" aria-hidden="true"><circle cx="10" cy="10" r="8.6" fill="none" stroke="#C09A3E" stroke-width=".7"/><circle cx="10" cy="10" r="5" fill="#D2A94B"/></svg>';
    /* 24 décembre (« corrige le bug ici ») : en fenêtre étroite, le globe et le Soleil descendaient entre les deux filets. Le rayon tient compte de la bande d'infos (lu par le moteur, le ciel et la vue de près),
       et rien de ce qui est dessiné ne passe sous le premier filet, même globe agrandi */
    if (B === '1') window.V21R = function (W, H) { if (window.__IMM) return TEL() ? W * .45 : innerHeight > innerWidth ? Math.min(W * .4, H * .46) : Math.max(90, Math.min(W * .3, H * .472, W * .54 - 62 - Math.max(236, Math.min(400, W * .24)))); return Math.max(90, Math.min(W * .41, H * .385, H * .52 - (TEL() ? 172 : 124))); };
    function borne(r) {
      var st = r.getElementById('stage'), hw = st && st.querySelector('.hlw'); if (!hw || !hw.offsetHeight) return; var F = hw.offsetTop;
      [].forEach.call(st.children, function (e) {
        if (e.tagName !== 'CANVAS' && e.id !== 'pins' || e.id === 'v21lum') return;   /* la lumière du globe finit de s'éteindre sous le filet : coupée là, le bas paraissait tranché (Laura-Rachel, 1er janvier 2027) */
        var b = window.__IMM && !TEL() ? 0 : Math.max(0, Math.round(e.offsetTop + e.offsetHeight - F)); if (e.__borne === b) return; e.__borne = b;
        e.style.clipPath = 'inset(-600px -600px ' + b + 'px -600px)';
      });
    }
    var CSS = '#stage .hlw{pointer-events:none}.hl.alm{display:flex!important;text-transform:none;letter-spacing:0;color:#4E463E}.hl.alm svg{flex:none;display:block}' +
      '@keyframes v21in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}' +
      '.v21l>*,.v21p>*{animation:v21in .9s cubic-bezier(.2,.7,.2,1) both}.v21l>*:nth-child(2),.v21p>*:nth-child(2){animation-delay:.16s}' +
      /* le zoom : deux signes nus, sans cases */
      '#stage .tools{gap:0;align-items:center}#stage .tools button{border:0!important;background:none!important;width:36px;height:36px;padding:0;font:300 21px/1 Outfit,sans-serif;color:#26221E;transition:color .25s}#stage .tools #zo{order:-1}#stage .tools button:hover{color:#A12C1C}' +
      /* « voir de près », dans la fiche */
      '.v21v{appearance:none;background:none;border:0;padding:0;margin:0;cursor:pointer;display:inline-flex;align-items:center;gap:8px;font:italic 400 18.5px/1.2 "EB Garamond","Noto Serif SC",serif;color:#26221E;animation:v21in .9s .1s both;transition:color .25s}.v21v svg{width:16px;height:16px;color:#A8843F;flex:none}.v21v span{border-bottom:1px solid rgba(168,132,63,.6);padding-bottom:2px;transition:border-color .25s}.v21v:hover,.v21v:hover svg{color:#A12C1C}.v21v:hover span{border-color:#A12C1C}.v21v:focus-visible,#mp-czb:focus-visible,#stage .tools button:focus-visible{outline:1px solid #A12C1C;outline-offset:4px}' +
      '.v21v[hidden]{display:none!important}#mp-czb{white-space:nowrap}#atlas.zh .v21v,#atlas.zh .v21p,#atlas.zh #mp-czb{font-style:normal!important}' +
      '#atlas[data-cz="1"] .hlw .hl{color:#26221E;text-shadow:0 0 5px #F1EADC,0 0 5px #F1EADC,0 0 9px #F1EADC,0 0 14px #F1EADC,0 0 20px #F1EADC!important}#atlas[data-cz="1"] .hlw .hl svg{filter:drop-shadow(0 0 5px #F1EADC)}' +
      '@media (prefers-reduced-motion:reduce){.v21l>*,.v21p>*,.v21v{animation:none}}' +
      (B === '1' ?
        '#stage .hlw{left:0!important;right:0!important;bottom:0!important}.hl.alm{border-top:1px solid rgba(168,132,63,.45);padding:0;height:80px;align-items:center}.v21l{display:grid;grid-template-columns:auto auto;justify-content:start;gap:13px 52px;align-items:center;font:400 17px/1 "EB Garamond","Noto Serif SC",serif;font-variant-numeric:lining-nums}.v21l>span{display:flex;gap:10px;align-items:center;white-space:nowrap}.v21l svg{width:19px;height:19px}.v21l.fx>*{animation:none}.v21l .co{font:500 11.5px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.18em;color:#26221E}.v21l .co .cap{white-space:nowrap}.v21l .co i{display:inline-block;width:18px;border-top:1px solid #A4823F;border-radius:0;height:0;background:none;vertical-align:middle;margin:0 9px 2px}.v21l .he{font-style:italic;color:#5E554C}#atlas.zh .v21l .he{font-style:normal}.v21l .he>i{flex:none;width:9px;height:9px;margin:0 5px;border-radius:50%}#nc .nco{display:none!important}' +
        /* vu de près, la carte s'arrête net au filet : les infos du moment restent sur le papier */
        '#mp-cz{clip-path:inset(-600px -600px 81px -600px)}#stage .tools{bottom:22px!important;right:-10px!important}#nc .v21v{display:flex;width:max-content;margin:8px auto 0}#nc #mp-ai{cursor:zoom-in;pointer-events:auto}' : '') +
      (B === '2' ?
        '#stage .hlw{left:0!important;right:0!important;bottom:4px!important}.hl.alm{justify-content:center;padding-left:8%}.v21p{display:block;text-align:center;font:italic 400 18.5px/1.45 "EB Garamond","Noto Serif SC",serif;font-variant-numeric:lining-nums}.v21p>span{display:block;white-space:nowrap}' +
        '#stage .tools{bottom:auto!important;top:50%!important;right:-12px!important;flex-direction:column}#atlas #stage .tools #zo{order:1}#nc .nco{position:relative}#nc .v21v{position:absolute;right:0;top:0;translate:0 -3px;font-size:17.5px}' : '') +
      (B === '3' ? '@media (min-width:760px){.hl.alm{display:none!important}}' : '') +
      /* en vue de près, le bouton du globe : un mot, sans pastille */
      '@media (min-width:760px){' + (B === '3' ?
        '#mp-czb{left:54%!important;right:auto!important;bottom:6px!important;translate:-50% 0;height:40px;padding:0 58px;gap:10px;border:1px solid rgba(168,132,63,.5);background:rgba(246,243,236,.55);box-shadow:none;border-radius:20px;font:italic 400 18px/1 "EB Garamond","Noto Serif SC",serif;letter-spacing:0;text-transform:none;white-space:nowrap}#mp-czb .i{color:#A8843F}#mp-czb:hover{color:#A12C1C;background:rgba(246,243,236,.95)}' +
        '#stage .tools{left:54%!important;right:auto!important;bottom:6px!important;height:40px;width:var(--bw,250px);translate:-50% 0;justify-content:space-between;z-index:7;pointer-events:none!important;padding:0 8px;box-sizing:border-box}#stage .tools button{pointer-events:auto}#atlas[data-cz] .tools button{pointer-events:none}#atlas[data-cz] #mp-czb{padding:0 26px;background:rgba(246,243,236,.92)}' :
        '#atlas:not([data-cz]) #mp-czb{opacity:0!important;visibility:hidden!important;pointer-events:none}#mp-czb{bottom:' + (B === '1' ? 96 : 72) + 'px!important;box-shadow:none;border-color:rgba(168,132,63,.5);background:rgba(246,243,236,.92)!important;font:italic 400 17.5px/1 "EB Garamond","Noto Serif SC",serif;letter-spacing:0;text-transform:none}') + '}' +
      /* 23 décembre (Laura-Rachel) : « dans l'application, Voir Paris de près doit aussi être vers la carte gravée » : sous la carte gravée, elle-même cliquable.
         23 décembre au soir : « pas Voir de près à deux reprises » : un seul lien, sous la carte ; sous le globe, le bouton ne sert plus qu'à « Revenir au globe » */
      (B === '1' ? '@media (min-width:760px) and (max-width:860px){#stage{height:640px!important}}' : '') +
      '@media (max-width:759px){' + (B === '1' ? '#mp-cz{clip-path:inset(-600px -600px 129px -600px)}#nc .v21v{margin:10px auto 6px!important}#atlas:not([data-cz]) #mp-czb{opacity:0!important;visibility:hidden!important;pointer-events:none}' : '.v21v{display:none!important}') + '#stage .tools{top:auto!important;bottom:0!important;right:-10px!important;flex-direction:row}#atlas #stage .tools #zo{order:-1}#stage .tools button{width:44px;height:44px}' +
        '#mp-czb{left:0!important;bottom:0!important;height:44px!important;padding:0!important;border:0;background:none!important;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;font:italic 400 19px/1 "EB Garamond","Noto Serif SC",serif;letter-spacing:0;text-transform:none}#mp-czb .i{color:#A8843F}#mp-czb .t{border-bottom:1px solid rgba(168,132,63,.6);padding-bottom:3px}' +
        (B === '1' ? '#stage .hlw{border:0!important;padding:0!important;bottom:48px!important}.hl.alm{border-bottom:1px solid rgba(168,132,63,.45);height:80px}.v21l{font-size:15.5px;gap:13px 10px;justify-content:space-between;width:100%}.v21l .co{font-size:10.5px;letter-spacing:.12em}.v21l .co i{width:12px;margin:0 6px 2px}.v21l .he>i{margin:0 1px 0 0}.v21l>span{gap:7px}.v21l .mo{display:none}.v21l svg{width:17px;height:17px}' : '') +
        (B === '2' ? '#stage .hlw{border:0!important;padding:0!important;bottom:62px!important}.hl.alm{padding:0}.v21p{font-size:17.5px}.v21p>span{white-space:normal}' : '') +
        (B === '3' ? '#stage .hlw{border:0!important;padding:0!important;bottom:62px!important}.hl.alm{padding:0;justify-content:center}.v21p{display:block;text-align:center;font:italic 400 17.5px/1.45 "EB Garamond","Noto Serif SC",serif;font-variant-numeric:lining-nums}.v21p>span{display:block}#mp-czb{left:50%!important;translate:-50% 0}#stage .tools{left:0!important;right:0!important;justify-content:space-between;pointer-events:none!important;border-top:1px solid rgba(168,132,63,.45);padding-top:4px}#stage .tools button{pointer-events:auto}#atlas[data-cz] .tools button{pointer-events:none}' : '') + '}';
    var st0 = document.createElement('style');                                /* « Voyager dans le temps » : sur la ligne de l'index, au départ de la frise */
    st0.textContent = '#host .tg > .mp-rule.v19{position:absolute!important;left:0;top:var(--v21-voy,88px);width:auto!important;min-height:0!important;margin:0!important;height:auto!important;z-index:4}#host .tg > .mp-rule.v19 .mp-voy{position:static!important;padding:0!important;white-space:nowrap}#host .tg > .mp-rule.v19 .mp-rl{position:absolute!important;width:var(--v21-w,972px)}#host .tg{position:relative}' +
      '@media (min-width:760px){#host .tg > .mp-ixb{translate:0 4px}}@media (max-width:759px){html[class*=v21-tl] #host .tg > .mp-era.v19{margin-top:66px!important}#host .tg > .mp-rule.v19 .mp-voy{padding:10px 0!important}}';
    document.head.appendChild(st0);
    /* 23 décembre, 9 h 04 (Laura-Rachel, sur « Voir Kimberley de près ») : « plus élégant, pas animé ». Compositions immobiles, sans loupe ni soulignement (rien sans ?vp=) :
       ?vp=1 en petites capitales au-dessus du nom, comme « Septembre 1792 / Paris » sur la frise · ?vp=2 le nom en grand, « voir » et « de près » en italique d'or autour · ?vp=3 une ligne de capitales espacées, comme la légende d'une planche gravée */
    if (V.vp) {
      var T1 = V.vp === '1' ? '{display:block;text-align:center;white-space:nowrap}§ .p{display:block;font:500 9.5px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.24em;margin-right:-.24em;text-transform:uppercase;color:#8A682C}§ .n{display:block;margin-top:9px;font:400 28px/1.05 "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;color:#26221E}'
        : V.vp === '2' ? '{display:block;white-space:nowrap;font:italic 400 18.5px/1.1 "EB Garamond","Noto Serif SC",serif;color:#8A682C}§ .n{font:400 29px/1.1 "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;color:#26221E;margin:0 .1em}'
        : '{display:block;white-space:nowrap;font:400 14.5px/1.2 "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;letter-spacing:.2em;margin-right:-.2em;text-transform:uppercase;color:#6B5630}';
      CSS += '#nc .v21v{display:block;margin:' + (V.vp === '1' ? 16 : 14) + 'px auto 0;animation:none}#nc .v21v .t0' + T1.replace(/§/g, '#nc .v21v') + '#nc .v21v span{border:0;padding:0;transition:color .2s}#nc .v21v:hover span{color:#A12C1C}' +
        '@media (max-width:759px){#mp-czb .i{display:none!important}#mp-czb .t{border:0!important;padding:' + (V.vp === '1' ? '6px 0 0' : '0') + '!important}#mp-czb .t0' + T1.replace(/§/g, '#mp-czb').replace('text-align:center', 'text-align:left').replace(/29px|28px/, '24px').replace('18.5px', '17px').replace('14.5px', '13px').replace('letter-spacing:.2em', 'letter-spacing:.13em').replace('margin-top:9px', 'margin-top:6px') + '}';
    }
    /* le texte composé : le bouton de mep.js donne la phrase dans la langue du moment ; le nom du lieu y est mis à part */
    function compose(tout, lg) {
      var on = document.querySelector('#host .mp-rl .tk.on'), pl = on && window.PL && window.PL[+on.dataset.i], nom = pl ? pl.n : '', k = nom ? tout.indexOf(nom) : -1; if (k < 0) return '';
      var n = '<span class="n">' + esc(nom) + '</span>';
      return '<span class="t0">' + (V.vp === '1' ? '<span class="p">' + esc(PRES[lg] || PRES.en) + '</span>' + n : esc(tout.slice(0, k)) + (V.vp === '2' ? n : esc(nom)) + esc(tout.slice(k + nom.length))) + '</span>';
    }
    function approche(v, z, lg) {
      var tout = z.dataset.t || ''; if (v.dataset.t === tout + lg) return; var h = compose(tout, lg); if (!h) return;
      v.dataset.t = tout + lg; v.setAttribute('aria-label', tout); v.innerHTML = h;
    }
    if (V.vp) setInterval(function () {                                       /* téléphone : même écriture pour le bouton sous le globe */
      if (!TEL()) return; var r = root(), z = r && r.getElementById('mp-czb'), t = z && z.lastChild; if (!z || !z.dataset.t || t.querySelector('.t0') || (r.getElementById('atlas') || {}).dataset.cz) return;
      var h = compose(z.dataset.t, (H.lang || 'fr').slice(0, 2)); if (h) t.innerHTML = h;
    }, 150);
    window.V21AL = function (hl, d) {
      var lg = (H.lang || 'fr').slice(0, 2), sig = [B, d.n, d.rs.join(), d.ph, B === '1' ? d.h + d.st : '', lg, TEL()].join('|'); if (hl.dataset.v21 === sig && (hl.firstChild || B === '3')) return; hl.dataset.v21 = sig;
      var a = esc(d.rs[0]), b = esc(d.rs[1]), ok = a && b, ph = esc(d.ph.toLowerCase());
      window.V21SK = { sun: ok ? d.rs[0] + ' – ' + d.rs[1] : '', moon: d.ph.toLowerCase().replace(/^lune /, '').replace(/^luna /, '') };
      /* 24 décembre (Laura-Rachel) : « les coordonnées et le 12 h 43 il fait jour, pleine lune, etc., tout sous le globe entre les deux lignes ; la partie en dessous est uniquement historique, donc pas d'infos temps réel ».
         Deux rangées : le lieu et son heure à gauche, le soleil et la lune à droite. La lune est dessinée : une phase longue s'écrit sans le mot « lune ». */
      if (B === '1') {
        var pc = d.ph.toLowerCase(); if (pc.length > 14) pc = pc.replace(/^lun[ae] /, '').replace(/ (de lune|di luna|moon)$/, '');
        var meme = hl.dataset.lieu === d.n; hl.dataset.lieu = d.n;               /* l'heure qui avance ne rejoue pas l'apparition */
        hl.innerHTML = '<span class="v21l' + (meme ? ' fx' : '') + '"><span class="co">' + String(d.co || '').replace(/<span class="cot">.*$/, '') + '</span><span>' + (ok ? SOL + '<span class="mo">' + esc(d.a[0]) + '</span><span>' + a + ' – ' + b + '</span>' : '') + '</span><span class="he"><i class="' + (d.st === 'jour' ? 'j' : d.st === 'nuit' ? 'n' : 'c') + '"></i><span>' + esc(d.h) + (lg === 'zh' ? '，' : ', ') + esc(d.sl) + '</span></span><span>' + d.moon + '<span>' + esc(pc) + '</span></span></span>';
      }
      else if (B === '2' || TEL()) {                                         /* sur téléphone, le ciel est trop serré pour porter les heures : la phrase y remplace */
        var P1 = { fr: ['Ici, le soleil se lève à ' + a + ' et se couche à ' + b + '.', 'Cette nuit, ' + ph + '.'], en: ['Here the sun rises at ' + a + ' and sets at ' + b + '.', 'Tonight, ' + ph + '.'], it: ['Qui il sole sorge alle ' + a + ' e tramonta alle ' + b + '.', 'Stanotte, ' + ph + '.'], zh: ['此地日出 ' + a + '，日落 ' + b + '。', '今夜，' + ph + '。'] }[lg] || [];
        hl.innerHTML = '<span class="v21p">' + (ok ? '<span>' + P1[0] + '</span>' : '') + '<span>' + P1[1] + '</span></span>';
      } else hl.innerHTML = '';
    };
    setInterval(function () {
      var r = root(); if (!r) return; var at = r.getElementById('atlas'), z = r.getElementById('mp-czb'), lg = (H.lang || 'fr').slice(0, 2);
      if (!r.getElementById('v21-bg')) { var s = document.createElement('style'); s.id = 'v21-bg'; s.textContent = CSS.replace(/(^|[},{])(#stage|#mp-czb)/g, '$1#atlas $2'); r.appendChild(s); }
      var tg = document.querySelector('#host .tg'), era = tg && tg.querySelector('.mp-era');
      var voy = tg && tg.querySelector('.mp-voy'), fl = tg && tg.querySelector('.gl-n');
      if (voy && era && fl) {                                                 /* le bouton se cale sur la ligne des flèches (ordinateur) ou juste au-dessus de la frise (téléphone) */
        var mid = function (e) { var q = e.getBoundingClientRect(); return q.top + q.height / 2; }, cible = TEL() ? era.getBoundingClientRect().top - 34 : mid(fl), ec = cible - mid(voy);
        if (Math.abs(ec) > .6) tg.style.setProperty('--v21-voy', ((parseFloat(tg.style.getPropertyValue('--v21-voy')) || 88) + ec).toFixed(1) + 'px');
        var tw = tg.clientWidth + 'px'; if (tg.style.getPropertyValue('--v21-w') !== tw) tg.style.setProperty('--v21-w', tw);
      }
      if (B === '1') borne(r);
      if (!z) return;
      if (B === '3') { var tl = r.querySelector('#stage .tools'), w = z.offsetWidth + 'px'; if (tl && at && !at.dataset.cz && tl.style.getPropertyValue('--bw') !== w) tl.style.setProperty('--bw', w); return; }
      var v = r.querySelector('.v21v'), ai = r.getElementById('mp-ai'), co = r.querySelector('#nc .nco'), hote = B === '1' ? ai : co; if (!hote) return;
      if (!v) { v = document.createElement('button'); v.type = 'button'; v.className = 'v21v'; v.innerHTML = '<i hidden></i><span></span>'; v.addEventListener('click', function (e) {
        e.stopPropagation(); var q = r.getElementById('mp-czb'); if (!q) return; q.click();
        try {                                                                 /* écran étroit : la fiche est sous le globe ; la page remonte jusqu'à lui */
          var y = window.frameElement.getBoundingClientRect(), k = y.width / window.innerWidth, h = r.getElementById('stage').getBoundingClientRect().top * k + y.top, vh = window.parent.innerHeight;
          if (h < -.25 * vh || h > .6 * vh) window.parent.postMessage({ taoaAtlas: 'w', dy: h - 90, dx: 0, doux: true }, location.origin);
        } catch (x) {}
      }); }
      var ich = B === '1' && r.getElementById('mp-ich'), apres = ich && ich.parentNode === ai.parentNode ? ich : ai;   /* après les vignettes : mep.js les recolle sans cesse à l'image */
      if (B === '1' ? v.parentNode !== ai.parentNode || v.previousElementSibling !== apres : v.parentNode !== co) { if (B === '1') apres.parentNode.insertBefore(v, apres.nextSibling); else co.appendChild(v); }
      var ic = z.querySelector('.i svg'), pres = !!(at && at.dataset.cz), tx = B === '1' ? z.textContent.trim() : (PRES[lg] || PRES.en), off = pres || !z.classList.contains('v');
      if (v.hidden !== off) v.hidden = off;
      if (V.vp && B === '1') { if (!pres) approche(v, z, lg); }
      else if (!pres && ic && v.dataset.t !== tx) { v.dataset.t = tx; v.innerHTML = ic.outerHTML + '<span></span>'; v.lastChild.textContent = tx; v.setAttribute('aria-label', z.textContent.trim()); }
      if (B === '1' && !ai.__v21) { ai.__v21 = 1; ai.addEventListener('click', function () { if (!v.hidden) v.click(); }); }
    }, 200);
  })();
})();
