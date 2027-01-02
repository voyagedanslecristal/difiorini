/* LA UNE DE LA REVUE, validée les 17 et 18 décembre 2026.
   Cinq œuvres se succèdent en fondu, une par essai de la une : chaque tableau parle du sujet de son essai (22 décembre 2026).
   Sur grand écran, une figure peut passer devant les lettres d'ADORNMENT, et les filets des rubriques s'ouvrent autour d'elle (champs f, x, y, g ; aucun des cinq tableaux actuels ne s'en sert).
   Pour ajouter une œuvre : une-<clé>.webp (2 800 px de large), une-<clé>-m.webp (1 700 px, petits écrans), une-<clé>-tete.webp (la figure détourée, qui sert de masque), puis une ligne ci-dessous. Si un essai de la une change, lui choisir son tableau ici. */
(function () {
  var nav = document.querySelector('nav.tb'), host = document.getElementById('host'), root = document.documentElement; if (!nav || !host) return;
  /* e : l'essai dont parle le tableau ; m : hauteur/largeur de l'image pour petits écrans, si elle est plus haute ; km et cm : l'œuvre et sa légende, si le petit écran en montre une autre ;
     r : hauteur/largeur de l'image ; f : cadre de la figure détourée ; x et y : où tombent son milieu et son sommet, en part de la largeur du titre ;
     g : l'ouverture des filets ; p : petit écran [point de l'image x, y, place x, y dans la fenêtre, grossissement] */
  /* 2 janvier 2027, choix de Laura-Rachel : cinq détails de tableaux anciens, des mains et des objets, sans visage. Aucune figure ne passe devant le titre (pas de f) ; km : le cadrage en hauteur du même détail, au téléphone. */
  var O = [
    { k: 'couronne', km: 'couronne-tel', s: 'heritage', q: 0.415, e: 'public-luxury', r: .6, m: 1.5, p: [.5, .42, .5, .42, 1], c: ['Henry Bone, d’après François Gérard, Charles X, roi de France, 1829, détail · The Metropolitan Museum of Art, New York', 'Henry Bone, after François Gérard, Charles X, King of France, 1829, detail · The Metropolitan Museum of Art, New York', 'Henry Bone, da François Gérard, Carlo X, re di Francia, 1829, particolare · The Metropolitan Museum of Art, New York', '亨利·博恩，仿弗朗索瓦·热拉尔，《法国国王查理十世》，1829年，局部 · 大都会艺术博物馆，纽约'], cm: ['Henry Bone, Charles X, 1829, détail · The Met, New York', 'Henry Bone, Charles X, 1829, detail · The Met, New York', 'Henry Bone, Carlo X, 1829, particolare · The Met, New York', '亨利·博恩，《查理十世》，1829年，局部 · 大都会艺术博物馆'] },
    { k: 'instruments', km: 'instruments-tel', s: 'diamonds', q: 0.43, e: 'lab-grown', r: .6, m: 1.7, p: [.5, .42, .5, .42, 1], c: ['Jacques Louis David, Antoine Laurent Lavoisier et son épouse, 1788, détail · The Metropolitan Museum of Art, New York', 'Jacques Louis David, Antoine Laurent Lavoisier and His Wife, 1788, detail · The Metropolitan Museum of Art, New York', 'Jacques-Louis David, Antoine-Laurent Lavoisier e sua moglie, 1788, particolare · The Metropolitan Museum of Art, New York', '雅克-路易·大卫，《拉瓦锡夫妇像》，1788年，局部 · 大都会艺术博物馆，纽约'], cm: ['David, Lavoisier et son épouse, 1788, détail · The Met, New York', 'David, Lavoisier and His Wife, 1788, detail · The Met, New York', 'David, Lavoisier e sua moglie, 1788, particolare · The Met, New York', '大卫，《拉瓦锡夫妇像》，1788年，局部 · 大都会艺术博物馆'] },
    { k: 'balance', km: 'balance-tel', s: 'markets', q: 0.335, e: 'trust', r: .6, m: 1.34, p: [.5, .42, .5, .42, 1], c: ['Petrus Christus, Un orfèvre dans son atelier, 1449, détail · The Metropolitan Museum of Art, New York', 'Petrus Christus, A Goldsmith in His Shop, 1449, detail · The Metropolitan Museum of Art, New York', 'Petrus Christus, Un orafo nella sua bottega, 1449, particolare · The Metropolitan Museum of Art, New York', '彼得鲁斯·克里斯蒂，《金匠在店中》，1449年，局部 · 大都会艺术博物馆，纽约'], cm: ['Petrus Christus, Un orfèvre, 1449, détail · The Met, New York', 'Petrus Christus, A Goldsmith, 1449, detail · The Met, New York', 'Petrus Christus, Un orafo, 1449, particolare · The Met, New York', '克里斯蒂，《金匠在店中》，1449年，局部 · 大都会艺术博物馆'] },
    { k: 'artisan', km: 'artisan-tel', s: 'maisons', q: 0.375, e: 'hand', r: .6, m: 1.46, p: [.5, .42, .5, .42, 1], c: ['Atelier de Robert Campin, Triptyque de Mérode, vers 1427-1432, détail · The Metropolitan Museum of Art, New York', 'Workshop of Robert Campin, Mérode Altarpiece, c. 1427–1432, detail · The Metropolitan Museum of Art, New York', 'Bottega di Robert Campin, Trittico di Mérode, 1427-1432 circa, particolare · The Metropolitan Museum of Art, New York', '罗伯特·坎平工作室，《梅罗德祭坛画》，约1427–1432年，局部 · 大都会艺术博物馆，纽约'], cm: ['Robert Campin (atelier), Triptyque de Mérode, vers 1427-1432, détail · The Met, New York', 'Workshop of Robert Campin, Mérode Altarpiece, c. 1427–1432, detail · The Met, New York', 'Robert Campin (bottega), Trittico di Mérode, 1427-1432 circa, particolare · The Met, New York', '坎平工作室，《梅罗德祭坛画》，约1427–1432年，局部 · 大都会艺术博物馆'] },
    { k: 'bagues', km: 'bagues-tel', s: 'clients', q: 0.485, e: 'virtues', r: .6, m: 1.34, p: [.5, .42, .5, .42, 1], c: ['Barthel Bruyn le Jeune, Portrait d’une femme de la famille Slosgin, 1557, détail · The Metropolitan Museum of Art, New York', 'Barthel Bruyn the Younger, Portrait of a Woman of the Slosgin Family, 1557, detail · The Metropolitan Museum of Art, New York', 'Barthel Bruyn il Giovane, Ritratto di una donna della famiglia Slosgin, 1557, particolare · The Metropolitan Museum of Art, New York', '小巴特尔·布鲁因，《斯洛斯金家族女子肖像》，1557年，局部 · 大都会艺术博物馆，纽约'], cm: ['Barthel Bruyn le Jeune, Femme de la famille Slosgin, 1557, détail · The Met, New York', 'Barthel Bruyn the Younger, Woman of the Slosgin Family, 1557, detail · The Met, New York', 'Barthel Bruyn il Giovane, Donna della famiglia Slosgin, 1557, particolare · The Met, New York', '小布鲁因，《斯洛斯金家族女子》，1557年，局部 · 大都会艺术博物馆'] }
  ], PAS = 6500, FONDU = 1900;
  var mq = window.matchMedia('(min-width:1100px),(min-width:1020px) and (orientation:landscape)'), calme = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var cur = +(new URLSearchParams(location.search).get('hbi') || 0) % O.length, jeton = 0, minuteur = 0, tenu = calme || /[?&]hbi=/.test(location.search), cadre = 0, attente = 0,
    fige = /[?&]hbi=/.test(location.search), PASM = 6200, REPOS = 8000, repos = 0, main = false, passe = false;   /* téléphone : le pas, le temps laissé après un geste, le doigt posé, le passage en cours */
  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function lg() { return Math.max(0, ['fr', 'en', 'it', 'zh'].indexOf(window.TAOA ? TAOA.lang() : 'fr')); }
  function credit(o) { return (!mq.matches && o.cm || o.c)[lg()]; }
  function fichier(o) { return mq.matches ? 'une-' + o.k + '.webp' : 'une-' + (o.km || o.k) + '-m.webp'; }
  var V1 = 'linear-gradient(180deg,rgba(16,12,9,.66),rgba(16,12,9,.42) 55%,rgba(16,12,9,0))', V2 = 'linear-gradient(180deg,rgba(16,12,9,0) 26%,rgba(16,12,9,.56) 58%,rgba(16,12,9,.92) 100%)';
  try { ['--f0', '--f1'].forEach(function (n) { CSS.registerProperty({ name: n, syntax: '<length>', inherits: true, initialValue: '0px' }); }); } catch (e) {}
  var A = 'html.une-n.ovh nav.tb.ov ', css = [
    '.hr-sl{position:absolute;inset:0;overflow:hidden}.hr-sl img{position:absolute;display:block;max-width:none;object-fit:fill}',
    '.hr-sl::after{content:"";position:absolute;z-index:1;inset:0 0 auto;height:300px;background:' + V1 + '}.hr-f::before{display:none}',
    '.une-in{animation:une-in ' + FONDU + 'ms ease both}.une-out{animation:une-in ' + FONDU + 'ms ease reverse both}@keyframes une-in{from{opacity:0}}',
    '.hr-dp,.hr-tb{position:absolute;inset:0;overflow:hidden;isolation:isolate}.hr-gm,.hr-fg{display:none;position:absolute}.hr-n{position:absolute;z-index:3;left:var(--hrx,36px);bottom:6px;display:flex;gap:8px}',
    '.hr-n button{display:block;width:34px;height:26px;padding:0;border:0;background:none;cursor:pointer;position:relative}',
    '.hr-n button::after{content:"";position:absolute;left:0;right:0;top:12px;height:1px;background:rgba(255,255,255,.5);transition:background .5s}.hr-n button[aria-current=true]::after{height:2px;background:#fff}',
    '.hr-n button:focus-visible{outline:1px solid #fff;outline-offset:1px}.hr-f .hr-c{max-width:calc(100% - 2*var(--hrx,36px) - 200px)}',
    '@media (max-width:1019.98px),(max-width:1099.98px) and (orientation:portrait){.hr-f{touch-action:pan-y}}',
    '@media (max-width:900px){.hr-f{height:540px}.hr-f .hr-b{bottom:84px}.hr-f .hr-c{display:block;left:var(--hrx,36px);bottom:40px;max-width:none;white-space:normal;text-align:left;line-height:1.5;letter-spacing:.8px;min-height:26px}.hr-n{bottom:8px}}',
    'html.une-n nav.tb.ov .tt-fig{overflow:hidden}html.ovh body nav.glass-nav.tb.ov{transition:none}',
    A + '.hd-2{justify-content:flex-start;padding-left:52px;border-color:transparent;transition:--f0 ' + FONDU + 'ms ease,--f1 ' + FONDU + 'ms ease;background:linear-gradient(90deg,rgba(255,255,255,.4) 0 var(--f0),transparent var(--f0) var(--f1),rgba(255,255,255,.4) var(--f1)) 0 0/100% 1px no-repeat,linear-gradient(90deg,rgba(255,255,255,.72) 0 var(--f0),transparent var(--f0) var(--f1),rgba(255,255,255,.72) var(--f1)) 0 100%/100% 1px no-repeat;background-origin:border-box}',
    A + '.hd-2 a,' + A + '.hd-1 .tb-l button{text-shadow:0 0 14px rgba(16,12,9,.6),0 0 3px rgba(16,12,9,.4)}' + A + '.hd-1 .tb-l button{color:rgba(255,255,255,.86)!important}' + A + '.hd-1 .tb-l button.on{color:#fff!important}',
    'html.une-s1.ovh nav.tb.ov .hd-2 a{letter-spacing:1.3px;padding-left:9px;padding-right:9px}html.une-s2.ovh nav.tb.ov .hd-2 a{font-size:10px;letter-spacing:.8px;padding-left:6px;padding-right:6px}',
    /* 19 déc. 2026 : les deux filets passent derrière la figure détourée, au tracé près ; ils sont dessinés sous elle, dans son calque, et le texte reste devant */
    'html.une-n.ovh.une-fl nav.tb.ov .hd-2{background:none!important;position:relative;z-index:3}html.une-n.ovh.une-fl nav.tb.ov .hd-1{z-index:4}',
    '@media (prefers-reduced-motion:reduce){.une-in,.une-out{animation:none}}'
  ].join('\n'), st = el('style'); st.textContent = css; document.head.appendChild(st);
  var fig = nav.querySelector('.tt-fig'); if (!fig) { fig = el('span', 'tt-fig'); nav.appendChild(fig); } fig.textContent = '';

  /* place l'image : le point (ax, ay) tombe en (tx, ty), sans jamais découvrir un bord */
  function poser(o, W, H, hw, grand) {
    var h1 = W * (!mq.matches && o.m || o.r), ax, ay, tx, ty, s = 1;
    if (grand && !o.f) { ax = tx = .5; tx *= W; ay = .1; ty = .0755 * hw; } else if (grand) { ax = o.f[0] + o.f[2] / 2; ay = o.f[1]; tx = Math.max((W - hw) / 2 + o.x * hw, W - (1 - ax) * W * 1.3); ty = o.y * hw; } else { ax = o.p[0]; ay = o.p[1]; tx = o.p[2] * W; ty = o.p[3] * H; s = o.p[4]; }
    s = Math.max(s, H / h1, tx / (ax * W), (W - tx) / ((1 - ax) * W), ty / (ay * h1), (H - ty) / ((1 - ay) * h1));
    /* la rubrique passe derrière la figure : le tableau se cale pour que son nom tombe toujours sous « Extrait de l'Encyclopédie » */
    if (!grand && innerWidth <= 900) { var yc = Math.max(214, H * .29); s = Math.max(s, yc / (o.q * h1)); return { x: tx - ax * W * s, y: Math.max(H - h1 * s, yc - o.q * h1 * s), w: W * s, h: h1 * s }; }
    return { x: tx - ax * W * s, y: ty - ay * h1 * s, w: W * s, h: h1 * s };
  }
  /* téléphone : le nom de la rubrique, en grand, passe derrière la figure du tableau. s : la rubrique ; q : sa hauteur dans l'image ; une-<clé>-devant-m.webp : ce qui passe devant */
  var toile = document.createElement('canvas').getContext('2d');
  function corps(t, L) { toile.font = '400 100px "Libre Caslon Display","Noto Serif SC",serif'; return Math.min(104, L / toile.measureText(t).width * 100); }
  function nommer(im, g, W, z) {
    var d = im.parentNode, o = O[+im.dataset.i], mo = d.querySelector('.hr-gm'), fg = d.querySelector('.hr-fg'), a = nav.querySelector('.hd-2 a[data-sec="' + o.s + '"]'), t = a ? a.textContent.toUpperCase() : ''; if (!mo) return;
    var f = corps(t, W - 40), ht = g.y + o.q * g.h - f * .82;
    if (mo.dataset.m !== t) { mo.dataset.m = t; mo.textContent = t; }
    var tr = mo.style.translate; mo.style.cssText = 'font-size:' + f / z + 'px;top:' + ht / z + 'px;--ox:' + g.x / z + 'px;--iy:' + (g.y - ht) / z + 'px;--ow:' + g.w / z + 'px;--ih:' + g.h / z + 'px;--im:url(' + im.src + ')'; mo.style.translate = tr;
    var u = 'url(une-' + (o.km || o.k) + '-devant-m.webp?v=2) 0 0/100% 100% no-repeat', fi = fg.firstChild || fg.appendChild(el('i'));
    fi.style.cssText = im.style.cssText + ';position:absolute;background:' + V1 + ' ' + -g.x / z + 'px ' + -g.y / z + 'px/' + W / z + 'px 300px no-repeat,url(' + im.src + ') 0 0/100% 100% no-repeat;-webkit-mask:' + u + ';mask:' + u;
  }
  function ranger() {
    var h = host.querySelector('.hr-f'); if (!h || !h.offsetParent) { root.classList.remove('une-n'); return; }
    var r = h.getBoundingClientRect(), z = h.offsetWidth ? r.width / h.offsetWidth : 1, W = r.width, H = r.height, hw = parseFloat(nav.style.getPropertyValue('--hw')) || Math.min(W - 64, 1284), grand = mq.matches;
    [].forEach.call(h.querySelectorAll('.hr-sl img'), function (im) { var g = poser(O[+im.dataset.i], W, H, hw, grand); im.style.cssText = 'left:' + g.x / z + 'px;top:' + g.y / z + 'px;width:' + g.w / z + 'px;height:' + g.h / z + 'px'; if (!grand) nommer(im, g, W, z); });
    root.classList.toggle('une-n', grand); if (!grand) { root.classList.remove('une-fl'); return; }
    var fr = fig.getBoundingClientRect(), b2 = nav.querySelector('.hd-2'), r2 = b2 && nav.classList.contains('ov') ? b2.getBoundingClientRect() : null, hx0 = (W - hw) / 2;
    if (r2 && r2.height) {
      var y0 = r2.top - fr.top, y1 = r2.bottom - fr.top - 1, ln = function (a, y) { return 'linear-gradient(rgba(255,255,255,' + a + '),rgba(255,255,255,' + a + ')) ' + hx0.toFixed(1) + 'px ' + y.toFixed(1) + 'px/' + hw.toFixed(1) + 'px 1px no-repeat'; };
      fig.style.height = Math.ceil(y1 + 2) + 'px'; var fils = ln(.4, y0) + ',' + ln(.72, y1); root.classList.add('une-fl');
    } else { fig.style.height = (hw * .1853).toFixed(1) + 'px'; fils = ''; root.classList.remove('une-fl'); }
    /* les filets, sous les figures : chacun porte le détourage de son tableau, élargi de quelques points (une-*-fil.webp), et s'efface exactement là où la figure passe */
    var fl = fig.querySelector(':scope > .une-fil'); if (!fl) { fl = el('span', 'une-fil'); fig.insertBefore(fl, fig.firstChild); }
    var vi = [].slice.call(fig.querySelectorAll(':scope > i')); [].forEach.call(fl.children, function (b) { if (vi.indexOf(b._i) < 0) b.remove(); });
    vi.forEach(function (e) {
      var b = e._fil; if (!b || !b.isConnected) { b = e._fil = el('b', e.className); b._i = e; fl.appendChild(b); } else if (/une-out/.test(e.className) && b.className !== e.className) b.className = e.className;
      if (!fils) { b.style.display = 'none'; return; }
      var o = O[+e.dataset.i], g = poser(o, W, H, hw, true), m = o.f ? 'url(une-' + o.k + '-fil.webp?v=2210) ' + g.x + 'px ' + g.y + 'px/' + g.w + 'px ' + g.h + 'px no-repeat' : 'none';
      b.style.cssText = 'position:absolute;display:block;left:0;top:0;width:' + W + 'px;height:' + H + 'px;background:' + fils + ';-webkit-mask:' + m + ';mask:' + m;
    });
    [].forEach.call(fig.querySelectorAll(':scope > i'), function (e) {
      var o = O[+e.dataset.i]; if (!o.f) { e.style.display = 'none'; return; } var g = poser(o, W, H, hw, true), m = 'url(une-' + o.k + '-tete.webp) ' + (g.x + o.f[0] * g.w) + 'px ' + (g.y + o.f[1] * g.h) + 'px/' + o.f[2] * g.w + 'px ' + o.f[3] * g.h + 'px no-repeat';
      e.style.cssText = 'position:absolute;display:block;left:0;top:0;width:' + W + 'px;height:' + H + 'px;background:var(--une-voile,' + V2 + ') 0 0/100% 100% no-repeat,' + V1 + ' 0 0/100% ' + 300 * z + 'px no-repeat,url(' + fichier(o) + ') ' + g.x + 'px ' + g.y + 'px/' + g.w + 'px ' + g.h + 'px no-repeat;-webkit-mask:' + m + ';mask:' + m;
    });
    if (nav.classList.contains('ov')) {
      var o = O[cur], g = poser(o, W, H, hw, true), hx = (W - hw) / 2, c = root.classList, a = nav.querySelectorAll('.hd-2 a'), tl = nav.querySelector('.hd-1 .tb-l'), libre = hw - 52 - (tl ? tl.offsetWidth : 0) - 30, tot = function () { var t = 0; [].forEach.call(a, function (x) { t += x.offsetWidth; }); return t; };
      nav.style.setProperty('--f0', (o.g ? Math.max(0, g.x + o.g[0] * g.w - hx) : 0).toFixed(0) + 'px'); nav.style.setProperty('--f1', (o.g ? Math.min(hw, g.x + o.g[1] * g.w - hx) : 0).toFixed(0) + 'px');
      c.remove('une-s1', 'une-s2'); if (tot() > libre) { c.add('une-s1'); if (tot() > libre) c.add('une-s2'); }
    }
  }
  function bientot() { if (!cadre) cadre = requestAnimationFrame(function () { cadre = 0; monter(); ranger(); }); }
  function legende(h, i) { h.querySelector('.hr-c').textContent = credit(O[i]); [].forEach.call(h.querySelectorAll('.hr-n button'), function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); }); }
  function image(i, cls) { var im = new Image(); im.alt = credit(O[i]); im.decoding = 'async'; im.dataset.i = i; im.className = cls || ''; im.src = fichier(O[i]); return im; }
  function diapo(i) { var d = el('div', 'hr-dp'); d.appendChild(el('span', 'hr-gm')); d.appendChild(el('i', 'hr-fg')); d.appendChild(el('i', 'hr-vo')).style.background = V1; d.appendChild(image(i)); d.setAttribute('data-i', i); return d; }
  /* sur grand écran, chaque tableau a son cadre : plans.js y pose le relief */
  function toile1(i, cls) { var d = el('div', 'hr-tb' + (cls ? ' ' + cls : '')); d.appendChild(image(i)); return d; }
  function figure(i, cls) { var e = el('i', cls); e.dataset.i = i; return e; }
  function monter() {
    var h = host.querySelector('.hr-f'), sl = h && h.querySelector('.hr-sl'); if (!sl || sl.firstChild) return;
    sl.appendChild(mq.matches ? toile1(cur) : diapo(cur)); fig.textContent = ''; fig.appendChild(figure(cur));
    var n = el('div', 'hr-n'); O.forEach(function (o, i) { var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', credit(o)); b.addEventListener('click', function (e) { e.stopPropagation(); if (mq.matches) tenu = true; else repos = REPOS; aller(i); }); n.appendChild(b); }); h.appendChild(n);
    legende(h, cur); prevoir(); court(h); doigt(h); var pi = sl.querySelector('img'); if (pi.complete && pi.naturalWidth) posee(); else pi.addEventListener('load', posee);
  }
  /* au téléphone, le regard s'avance très lentement vers ce qui compte dans le tableau (x et y en part de la largeur de l'image) ; le tracé lumineux, lui, a été retiré le 1er janvier 2027 à la demande de Laura-Rachel */
  var VERS = { 'couronne-tel': [.49, .72], 'instruments-tel': [.5, .5], 'balance-tel': [.45, .6], 'artisan-tel': [.45, .9], 'bagues-tel': [.45, .9] };
  addEventListener('une-posee', function (e) {
    var im = e.detail.image, d = im.parentNode, s = im.style, k = parseFloat(s.width), v = VERS[(im.src.split('/').pop() || '').replace(/^une-|(-m)?\..*$/g, '')]; if (mq.matches || !v || !k || !d.animate || d._va) return; d._va = 1;
    d.style.transformOrigin = parseFloat(s.left) + v[0] * k + 'px ' + (parseFloat(s.top) + v[1] * k) + 'px'; d.animate([{ scale: 1 }, { scale: 1.035 }], { duration: 7000, easing: 'cubic-bezier(.35,0,.4,1)', fill: 'forwards' });
  });
  /* pour plans.js : le tableau est en place, ou il s'en va */
  function posee() { if (scrollY > innerHeight * .6 || document.hidden) return; var h = host.querySelector('.hr-f'), l = h ? h.querySelectorAll('.hr-sl img') : []; if (l.length) dispatchEvent(new CustomEvent('une-posee', { detail: { une: h, image: l[l.length - 1], hote: l[l.length - 1].parentNode } })); }
  function arrive(d) { dispatchEvent(new CustomEvent('une-arrive', { detail: { hote: d, image: d.querySelector('img') } })); }
  function part() { dispatchEvent(new CustomEvent('une-part')); }
  /* au téléphone, une phrase suffit sous le titre */
  function court(h) { var s = h.querySelector('.hr-s'), n = host.querySelector('.pv-lw .pv-sd .pv-n'); if (!s || !n || s.querySelector('.hr-cx')) return; var a = el('span', 'hr-lx'), b = el('span', 'hr-cx'); while (s.firstChild) a.appendChild(s.firstChild); b.textContent = n.textContent; s.appendChild(a); s.appendChild(b); }
  function aller(i, seul) {
    if (!mq.matches) { glisser(i, seul); return; }
    var h = host.querySelector('.hr-f'), sl = h && h.querySelector('.hr-sl'); if (!sl) return; clearTimeout(minuteur); /* un choix de la main n'est jamais doublé par le passage automatique */ var j = ++jeton, cd = toile1(i, 'une-in'), im = cd.firstChild, mk = new Image(), mf = new Image(), fo = !!O[i].f; if (fo) { mk.src = 'une-' + O[i].k + '-tete.webp'; mf.src = 'une-' + O[i].k + '-fil.webp?v=2210'; }
    Promise.all([im.decode ? im.decode() : 0, fo && mk.decode ? mk.decode() : 0, fo && mf.decode ? mf.decode().catch(function () {}) : 0]).then(function () {
      if (j !== jeton || !sl.isConnected) return; if (i === cur) { prevoir(); return; } cur = i; dispatchEvent(new CustomEvent('une-tableau', { detail: { seul: seul, essai: O[i].e } }));
      part(); [].forEach.call(fig.querySelectorAll(':scope > i'), function (e) { e.className = 'une-out'; }); fig.appendChild(figure(i, 'une-in')); sl.appendChild(cd); legende(h, i); ranger(); arrive(cd); prevoir();
      clearTimeout(attente); attente = setTimeout(function () { while (sl.children.length > 1) sl.removeChild(sl.firstChild); var vx = fig.querySelectorAll(':scope > i'); for (var q = 0; q < vx.length - 1; q++) { if (vx[q]._fil) vx[q]._fil.remove(); fig.removeChild(vx[q]); } posee(); }, FONDU + 150);
    }, function () { if (j === jeton) prevoir(); });
  }
  /* TÉLÉPHONE (24 décembre 2026, « il faut que les articles à la une défilent ») : les essais glissent de droite à gauche, seuls ou sous le doigt, le titre avec son tableau.
     L'image n'attend jamais decode() seul : Safari le refuse parfois, et la une restait alors sur le premier tableau. */
  function prete(im) {
    return new Promise(function (ok, non) {
      function fini() { var t = setTimeout(ok, 1200); (im.decode ? im.decode() : Promise.resolve()).catch(function () {}).then(function () { clearTimeout(t); ok(); }); }
      if (im.complete && im.naturalWidth) fini(); else { im.addEventListener('load', fini); im.addEventListener('error', non); }
    });
  }
  function anime(e, k, ms, courbe) { return new Promise(function (ok) { if (!e || !e.animate) return ok(); var a = e.animate(k, { duration: ms, easing: courbe, fill: 'both' }); setTimeout(function () { a.cancel(); ok(); }, ms); }); }
  /* le nom de la rubrique arrive entier avec son tableau, un peu en retard sur lui, comme un plan plus lointain (choisi par Laura-Rachel le 24 décembre 2026) */
  var LOIN = .3;
  function mot(im) { return im.querySelector('.hr-gm'); }
  function decale(im, x) { im.style.translate = x + 'px'; var m = mot(im); if (m) m.style.translate = x * LOIN + 'px'; }
  var DOUX = 'cubic-bezier(.45,.05,.2,1)', VIF = 'cubic-bezier(.2,.7,.2,1)';
  /* mène le tableau im à sa place, depuis la position du doigt x, et change le titre pendant qu'il est effacé */
  function passer(h, i, im, sens, x, ms, seul) {
    var sl = h.querySelector('.hr-sl'), W = h.offsetWidth, vieux = [].filter.call(sl.children, function (o) { return o !== im; }), tx = h.querySelector('.hr-t'), ct = h.querySelector('.hr-c'), c = ms > 600 ? DOUX : VIF, o0 = Math.max(0, 1 - Math.abs(x) / W * 1.8);
    var doux = calme && ms > 600;   /* « Réduire les animations » sur le téléphone : la une avance quand même, en fondu ; sous le doigt, elle glisse */
    passe = true; cur = i; clearTimeout(minuteur); part();
    if (doux) sens = 0; else vieux.forEach(function (o) { decale(o, -sens * W); anime(o, [{ translate: x + 'px' }, { translate: -sens * W + 'px' }], ms, c); anime(mot(o), [{ translate: x * LOIN + 'px' }, { translate: -sens * W * LOIN + 'px' }], ms, c); });
    if (!doux) anime(mot(im), [{ translate: (x + sens * W) * LOIN + 'px' }, { translate: '0px' }], ms * 1.5, c);
    decale(im, 0); anime(im, doux ? [{ opacity: 0 }, { opacity: 1 }] : [{ translate: x + sens * W + 'px' }, { translate: '0px' }], ms, doux ? 'ease' : c).then(function () { vieux.forEach(function (o) { o.remove(); }); passe = false; prevoir(); posee(); });
    anime(ct, [{ opacity: o0 }, { opacity: 0 }], ms * .35, 'linear').then(function () { legende(h, i); anime(ct, [{ opacity: 0 }, { opacity: 1 }], ms * .5, 'ease'); });
    [].forEach.call(h.querySelectorAll('.hr-n button'), function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    anime(tx, [{ opacity: o0, translate: x * .6 + 'px' }, { opacity: 0, translate: -sens * W * .35 + 'px' }], ms * .35, 'ease-in').then(function () {
      tx.style.opacity = tx.style.translate = ''; dispatchEvent(new CustomEvent('une-tableau', { detail: { seul: seul, essai: O[i].e } }));
      anime(tx, [{ opacity: 0, translate: sens * W * .3 + 'px' }, { opacity: 1, translate: '0px' }], ms * .65, VIF);
    });
  }
  function glisser(i, seul) {
    var h = host.querySelector('.hr-f'), sl = h && h.querySelector('.hr-sl'); if (!sl || passe || main) return; clearTimeout(minuteur); if (i === cur) { prevoir(); return; }
    var j = ++jeton, im = diapo(i), n = O.length, sens = (i - cur + n) % n <= n / 2 ? 1 : -1;
    prete(im.querySelector('img')).then(function () { if (j !== jeton || main || passe || !sl.isConnected) { if (!main && !passe) prevoir(); return; } decale(im, sens * h.offsetWidth); sl.appendChild(im); ranger(); arrive(im); passer(h, i, im, sens, 0, 950, seul); }, function () { if (j === jeton) prevoir(); });
  }
  function doigt(h) {
    if (h._doigt) return; h._doigt = true; var x0, y0, t0, dx = 0, axe = 0, vo = null, bouge = 0, sl = h.querySelector('.hr-sl'), tx = h.querySelector('.hr-t'), ct = h.querySelector('.hr-c');
    function voisin(s) { if (vo && vo.s === s) return; if (vo) vo.im.remove(); var i = (cur + s + O.length) % O.length, im = diapo(i); decale(im, s * h.offsetWidth + dx); vo = { s: s, i: i, im: im }; sl.appendChild(im); ranger(); arrive(im); }
    function suivre() { var W = h.offsetWidth; [].forEach.call(sl.children, function (o) { decale(o, vo && o === vo.im ? vo.s * W + dx : dx); }); tx.style.opacity = ct.style.opacity = Math.max(0, 1 - Math.abs(dx) / W * 1.8); tx.style.translate = dx * .6 + 'px'; }
    h.addEventListener('touchstart', function (e) { bouge = 0; if (mq.matches || passe || main || e.touches.length > 1) return; var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); dx = axe = 0; vo = null; main = true; }, { passive: true });
    h.addEventListener('touchmove', function (e) {
      if (!main) return; var t = e.touches[0], ax = t.clientX - x0, ay = t.clientY - y0;
      if (!axe) { if (Math.abs(ax) < 8 && Math.abs(ay) < 8) return; axe = Math.abs(ax) > Math.abs(ay) ? 1 : 2; if (axe === 2) { main = false; prevoir(); return; } x0 += ax > 0 ? 8 : -8; ax = t.clientX - x0; bouge = 1; part(); }
      if (e.cancelable) e.preventDefault(); dx = ax; if (dx) voisin(dx < 0 ? 1 : -1); suivre();
    }, { passive: false });
    function lache(annule) {
      if (!main) return; main = false; var v = vo, W = h.offsetWidth, part = v && !annule && (Math.abs(dx) > W * .22 || Math.abs(dx) > 24 && Math.abs(dx) / (Date.now() - t0) > .3); vo = null;
      if (axe !== 1 || !v) { prevoir(); return; } repos = REPOS; ct.style.opacity = '';
      if (part) { jeton++; passer(h, v.i, v.im, v.s, dx, 420, false); return; }
      passe = true; var x = dx, vx = sl.firstChild, o0 = tx.style.opacity; tx.style.opacity = tx.style.translate = ''; decale(vx, 0); decale(v.im, v.s * W);
      anime(tx, [{ opacity: o0, translate: x * .6 + 'px' }, { opacity: 1, translate: '0px' }], 260, VIF); anime(vx, [{ translate: x + 'px' }, { translate: '0px' }], 260, VIF); anime(mot(vx), [{ translate: x * LOIN + 'px' }, { translate: '0px' }], 260, VIF); anime(mot(v.im), [{ translate: (v.s * W + x) * LOIN + 'px' }, { translate: v.s * W * LOIN + 'px' }], 260, VIF);
      anime(v.im, [{ translate: v.s * W + x + 'px' }, { translate: v.s * W + 'px' }], 260, VIF).then(function () { v.im.remove(); passe = false; prevoir(); });
    }
    h.addEventListener('touchend', function () { lache(false); }); h.addEventListener('touchcancel', function () { lache(true); });
    /* un glissement n'ouvre pas l'essai */
    h.addEventListener('click', function (e) { if (bouge) { bouge = 0; e.preventDefault(); e.stopPropagation(); } }, true);
    /* les deux voisins se chargent d'avance, une fois la page tranquille */
    setTimeout(function () { if (!mq.matches) [1, O.length - 1].forEach(function (k) { new Image().src = fichier(O[(cur + k) % O.length]); }); }, 2500);
  }
  function prevoir() {
    clearTimeout(minuteur); if (tenu && (mq.matches || fige)) return; dispatchEvent(new CustomEvent('une-bientot', { detail: { src: fichier(O[(cur + 1) % O.length]) } }));
    minuteur = setTimeout(function () { var h = host.querySelector('.hr-f'); if (!h || document.hidden || !h.offsetParent || window.scrollY > h.offsetHeight || main || (window.TAOA_UNE_TENUE && TAOA_UNE_TENUE())) { prevoir(); return; } aller((cur + 1) % O.length, true); }, mq.matches ? PAS : repos || PASM); repos = 0;
  }
  window.TAOA_UNE = { essais: O.map(function (o) { return o.e; }), essai: function () { return O[cur].e; }, pas: PAS, montrer: function (e) { O.forEach(function (o, i) { if (o.e === e) aller(i); }); } };   /* pour bande.js */
  window.addEventListener('resize', bientot);
  if (mq.addEventListener) mq.addEventListener('change', function () { var h = host.querySelector('.hr-f'), sl = h && h.querySelector('.hr-sl'); if (sl) { while (sl.firstChild) sl.removeChild(sl.firstChild); sl.appendChild(mq.matches ? toile1(cur) : diapo(cur)); legende(h, cur); ranger(); sl.querySelector('img').addEventListener('load', posee); } bientot(); });
  new MutationObserver(bientot).observe(host, { childList: true, subtree: true });
  new MutationObserver(bientot).observe(nav, { attributes: true, attributeFilter: ['class'] });
  var hd = nav.querySelector('.hd-2'); if (hd) new MutationObserver(bientot).observe(hd, { childList: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(bientot);
  bientot(); setTimeout(bientot, 400); setTimeout(bientot, 1500);
})();
