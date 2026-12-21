/* The Art of Adornment · la une, 19 décembre 2026 au soir. Styles : une-plus.css (chargé après air.css).
   Se pose sur la une validée sans la modifier :
   - la Sélection en sommaire illustré : cinq essais, chacun avec son œuvre entière, sa rubrique et son chapô ;
   - la Vitrine en cabinet : les huit bijoux à la fois, chacun avec son essai et sa rubrique, le grand mot derrière eux ;
   - après Gemmes, le bandeau des pierres (220) : une rangée de pierres dessinées mène au lexique, le mot du jour à l'encyclopédie ;
   - sous les langues (219), l'Encyclopédie et le Lexique des pierres ; sur téléphone, dans le menu. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver) return;
  var host = B.host, LEX = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/lexique/';
  var UI = {
    fr: { selp: 'cinq essais à lire d’abord', pi: 'Lexique des pierres', pis: 'Les pierres de la parure, de la plus dure à la plus tendre', mj: 'Le mot du jour', tl: 'Tout le lexique', te: 'Toute l’encyclopédie', ln: 'Lire la notice', en: 'Encyclopédie' },
    en: { selp: 'five essays to read first', pi: 'Lexicon of stones', pis: 'The stones of adornment, from the hardest to the softest', mj: 'Word of the day', tl: 'The whole lexicon', te: 'The whole encyclopaedia', ln: 'Read the entry', en: 'Encyclopaedia' },
    it: { selp: 'cinque saggi da leggere per primi', pi: 'Lessico delle pietre', pis: 'Le pietre dell’ornamento, dalla più dura alla più tenera', mj: 'La parola del giorno', tl: 'Tutto il lessico', te: 'Tutta l’enciclopedia', ln: 'Leggi la voce', en: 'Enciclopedia' },
    zh: { selp: '先读这五篇', pi: '宝石词汇', pis: '饰物之石，由硬至软', mj: '今日一词', tl: '全部宝石', te: '全部词条', ln: '阅读词条', en: '百科' }
  };
  /* la rangée de pierres : de la plus dure à la plus tendre */
  var RANG = ['Diamant', 'Rubis', 'Saphir', 'Émeraude', 'Spinelle', 'Aigue-marine', 'Tourmaline', 'Améthyste', 'Grenat', 'Opale', 'Turquoise', 'Lapis-lazuli', 'Perle'];
  function L() { var l = B.lang ? B.lang() : 'en'; return UI[l] ? l : 'en'; }
  function $(q, r) { return [].slice.call((r || document).querySelectorAll(q)); }
  function q1(q, r) { return (r || document).querySelector(q); }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function nomR(k) { var h = q1('.n-rk[data-r="' + k + '"] h2.mj'); return h ? h.getAttribute('aria-label') : k; }
  function essai(e) {
    var z = q1('.n-rk .es[data-e="' + e + '"]'); if (!z) return null; var a = q1('h4 a', z), im = q1('.im', z), rk = z.closest('.n-rk');
    return { e: e, t: a.textContent, h: a.getAttribute('href'), d: (q1('p', z) || {}).textContent || '', src: q1('img', im).getAttribute('src'), jo: im.classList.contains('jo'), r: rk ? nomR(rk.dataset.r) : '' };
  }

  var SV = (location.search.match(/[?&]sel=([0-9a-e])/) || [])[1] || 'd';
  function selection() {
    var s = q1('.n-sel'); if (!s || s.classList.contains('up')) return; var u = UI[L()], t = q1('.n-sn p', s);
    var E = $('.n-sn a[data-s7]', s).map(function (a) { return essai(a.dataset.s7); }).filter(Boolean); if (!E.length) return;
    var R = ['I', 'II', 'III', 'IV', 'V'];
    E.forEach(function (x) { var im = q1('.n-si img[data-i7="' + x.e + '"]', s); if (im) { x.src = im.getAttribute('src'); x.cl = im.classList.contains('mul') ? 'mul' : im.classList.contains('jo') ? 'jo' : ''; } else x.cl = x.jo ? 'jo' : ''; });
    if (SV === 'c' || SV === 'd' || SV === 'e') return scene(s, E, t ? t.textContent : '', u, R);
    if (SV === '9' || SV === 'a' || SV === 'b') return compact(s, E, t ? t.textContent : '', u, R);
    if (SV === '8') return serti(s, E, t ? t.textContent : '', u, R);
    if (SV === '6' || SV === '7') return grand(s, E, t ? t.textContent : '', u, R);
    s.classList.add('up');
    s.appendChild(el('div', 'up-sel s' + SV, '<div class="up-mot" aria-hidden="true">' + esc(t ? t.textContent : '') + '</div><div class="up-hd"><span class="up-nm">' + esc(t ? t.textContent : '') + '</span><span class="up-ss">' + esc(u.selp) + '</span></div><div class="up-w"><div class="up-g">' +
      E.map(function (x, i) { return '<a href="' + esc(x.h) + '" data-up="' + x.e + '"><span class="up-n">' + R[i] + '</span><span class="up-i' + (x.jo ? ' jo' : '') + '"><img src="' + esc(x.src) + '" alt="" loading="lazy" decoding="async"></span><span class="up-c"><span class="up-r">' + esc(x.r) + '</span><span class="up-t">' + esc(x.t) + '</span><span class="up-d">' + esc(x.d) + '</span></span></a>'; }).join('') + '</div></div>'));
    var us = q1('.up-sel', s), ug = q1('.up-g', s);
    if (SV === '1') { var tr = function () { var r = us.getBoundingClientRect(), vh = innerHeight, k = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))), m = Math.max(0, ug.scrollWidth - us.clientWidth); ug.style.transform = 'translateX(' + (-k * m).toFixed(1) + 'px)'; }; addEventListener('scroll', tr, { passive: true }); addEventListener('resize', tr); tr(); }
    if (SV === '3') $('.up-g a', s).forEach(function (a) { a.addEventListener('mousemove', function (ev) { var r = a.getBoundingClientRect(); a.style.setProperty('--x', (ev.clientX - r.left) + 'px'); }); });
    $('.up-g a', s).forEach(function (a) { a.addEventListener('click', function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button || !B.une) return; ev.preventDefault(); B.une(a.dataset.up, q1('img', a).getBoundingClientRect()); }); });
  }

  var LI = { fr: 'Lire l’essai', en: 'Read the essay', it: 'Leggi il saggio', zh: '阅读全文' };
  function ouvre(a) { a.addEventListener('click', function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button || !B.une) return; ev.preventDefault(); B.une(a.dataset.up, q1('img', a).getBoundingClientRect()); }); }
  function grand(s, E, nom, u, R) {
    s.classList.add('up', 'up-' + SV); var li = LI[L()] || LI.en, h = '<div class="up-hd"><span class="up-nm">' + esc(nom) + '</span><span class="up-ss">' + esc(u.selp) + '</span></div>';
    if (SV === '6') {
      h += '<div class="cv-st">' + E.map(function (x, i) { return '<a class="cv' + (i ? '' : ' on') + '" href="' + esc(x.h) + '" data-up="' + x.e + '"><span class="cv-r"><b>' + R[i] + '</b>' + esc(x.r) + '</span><span class="cv-t">' + esc(x.t) + '</span><span class="cv-i ' + x.cl + '"><img src="' + esc(x.src) + '" alt="" decoding="async"></span><span class="cv-d">' + esc(x.d) + '</span><span class="cv-l">' + esc(li) + ' →</span></a>'; }).join('') + '</div>' +
        '<div class="cv-nv">' + E.map(function (x, i) { return '<button type="button" class="' + (i ? '' : 'on') + '" data-k="' + i + '"><b>' + R[i] + '</b><span>' + esc(x.t) + '</span><i></i></button>'; }).join('') + '</div>';
      var n = el('div', 'up-sel s6', h); s.appendChild(n);
      var A = $('.cv', n), K = $('.cv-nv button', n), k = 0, tm = 0, calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
      function va(j) { k = (j + A.length) % A.length; A.forEach(function (a, i) { a.classList.toggle('on', i === k); }); K.forEach(function (b, i) { b.classList.toggle('on', i === k); b.classList.remove('run'); }); if (!calme && !n.matches(':hover')) { void K[k].offsetWidth; K[k].classList.add('run'); } }
      K.forEach(function (b) { b.addEventListener('mouseenter', function () { va(+b.dataset.k); }); b.addEventListener('click', function () { va(+b.dataset.k); }); });
      K.forEach(function (b) { b.querySelector('i').addEventListener('animationend', function () { if (b.classList.contains('run')) va(k + 1); }); });
      n.addEventListener('mouseleave', function () { va(k); }); n.addEventListener('mouseenter', function () { K[k].classList.remove('run'); });
      A.forEach(ouvre); va(0); window.__cv = va;
    } else {
      h += '<div class="sc-l">' + E.map(function (x, i) { return '<a class="sc" href="' + esc(x.h) + '" data-up="' + x.e + '"><span class="sc-r"><b>' + R[i] + '</b>' + esc(x.r) + '</span><span class="sc-t">' + esc(x.t) + '</span><span class="sc-d">' + esc(x.d) + '</span><span class="sc-i ' + x.cl + '"><img src="' + esc(x.src) + '" alt="" decoding="async"></span></a>'; }).join('') + '</div>';
      var m = el('div', 'up-sel s7', h); s.appendChild(m); $('.sc', m).forEach(ouvre);
    }
  }

  /* Les titres sertis : l'œuvre prend la place d'une lettre du titre, comme une pierre dans sa monture */
  var SERT = { inclusion: 'o', time: 'O', virtues: 'o', purpose: 'U', forever: 'v' };
  function sertit(x) {
    var t = x.t, k = SERT[x.e], i = -1, im = '<span class="st-j st-' + (k ? k.toLowerCase() : 'q') + ' ' + x.cl + '" aria-hidden="true"><img src="' + esc(x.src) + '" alt="" decoding="async"></span>';
    if (k) i = k === k.toUpperCase() ? t.toLowerCase().lastIndexOf(k.toLowerCase()) : t.toLowerCase().indexOf(k);
    if (i >= 0) { var a = t.lastIndexOf(' ', i) + 1, z = t.indexOf(' ', i); if (z < 0) z = t.length; if (t.slice(z).trim().length < 2) z = t.length; return '<span class="st-m">' + esc(t.slice(0, a)) + '<span class="st-w">' + esc(t.slice(a, i)) + im + esc(t.slice(i + 1, z)) + '</span>' + esc(t.slice(z)) + '</span>'; }
    var m = t.length / 2, b = -1; for (var j = 0; j < t.length; j++) if (t[j] === ' ' && (b < 0 || Math.abs(j - m) < Math.abs(b - m))) b = j;
    im = im.replace(/st-[ouv] /, 'st-q ');
    return b < 0 ? '<span class="st-m">' + esc(t) + '</span>' + im : '<span class="st-m">' + esc(t.slice(0, b)) + '</span>' + im + '<span class="st-m">' + esc(t.slice(b + 1)) + '</span>';
  }
  function serti(s, E, nom, u, R) {
    s.classList.add('up', 'up-8');
    var n = el('div', 'up-sel s8', '<div class="up-hd"><span class="up-nm">' + esc(nom) + '</span><span class="up-ss">' + esc(u.selp) + '</span></div><div class="st-l">' +
      E.map(function (x, i) { return '<a class="st" href="' + esc(x.h) + '" data-up="' + x.e + '" aria-label="' + esc(x.t) + '"><span class="st-r"><b>' + R[i] + '</b>' + esc(x.r) + '</span><span class="st-t">' + sertit(x) + '</span><span class="st-d">' + esc(x.d) + '</span></a>'; }).join('') + '</div>');
    s.appendChild(n); $('.st', n).forEach(ouvre);
  }

  /* Variantes compactes : 9 la phrase sertie, a le ruban, b le fil */
  function compact(s, E, nom, u, R) {
    s.classList.add('up', 'up-8'); var hd = '<div class="up-hd"><span class="up-nm">' + esc(nom) + '</span><span class="up-ss">' + esc(u.selp) + '</span></div>', n, h;
    function it(x, i) { return '<a class="st" href="' + esc(x.h) + '" data-up="' + x.e + '" data-d="' + esc(x.d) + '" aria-label="' + esc(x.t) + '"><b class="st-n">' + R[i] + '</b><span class="st-t">' + sertit(x) + '</span></a>'; }
    if (SV === '9') {
      n = el('div', 'up-sel s8 s9', hd + '<p class="st-p">' + E.map(it).join(' ') + '</p><p class="st-x">&nbsp;</p>');
      var x = q1('.st-x', n); $('.st', n).forEach(function (a) { a.addEventListener('mouseenter', function () { x.textContent = a.dataset.d; x.classList.add('on'); }); a.addEventListener('mouseleave', function () { x.classList.remove('on'); }); });
    } else if (SV === 'a') {
      h = E.map(it).join(''); n = el('div', 'up-sel s8 sa', hd + '<div class="rb"><div class="rb-t">' + h + h + '</div></div>');
    } else {
      n = el('div', 'up-sel sb', hd + '<div class="fl"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,0 Q50,200 100,0" fill="none" vector-effect="non-scaling-stroke"/></svg>' +
        E.map(function (x, i) { var t = (i * 2 + 1) / 10; return '<a class="fl-a" href="' + esc(x.h) + '" data-up="' + x.e + '" style="left:' + (t * 100) + '%;--y:' + (4 * t * (1 - t)).toFixed(3) + '"><span class="fl-i ' + x.cl + '"><img src="' + esc(x.src) + '" alt="" decoding="async"></span><span class="fl-r"><b>' + R[i] + '</b>' + esc(x.r) + '</span><span class="fl-t">' + esc(x.t) + '</span></a>'; }).join('') + '</div>');
    }
    s.appendChild(n); $('.st,.fl-a', n).forEach(ouvre);
  }

  /* Effets : c l'orbite, d le croisement, e la loupe */
  function scene(s, E, nom, u, R) {
    s.classList.add('up', 'up-8'); var hd = '<div class="up-hd"><span class="up-nm">' + esc(nom) + '</span><span class="up-ss">' + esc(u.selp) + '</span></div>', n, N = E.length;
    function im(x) { return '<span class="sj ' + x.cl + '"><img src="' + esc(x.src) + '" alt="" decoding="async" draggable="false"></span>'; }
    function cap(x, i) { return '<span class="sk"><b>' + R[i] + '</b>' + esc(x.r) + '</span>'; }
    if (SV === 'c') {
      n = el('div', 'up-sel sor', hd + '<div class="so-s"><div class="so-T">' + E.map(function (x, i) { return '<span class="so-t' + (i ? '' : ' on') + '">' + esc(x.t) + '</span>'; }).join('') + '</div>' +
        E.map(function (x, i) { return '<a class="so-a" href="' + esc(x.h) + '" data-up="' + x.e + '" data-k="' + i + '" aria-label="' + esc(x.t) + '">' + im(x) + '</a>'; }).join('') + '</div>' +
        '<div class="so-c">' + E.map(function (x, i) { return '<p class="' + (i ? '' : 'on') + '">' + cap(x, i) + '<i>' + esc(x.d) + '</i></p>'; }).join('') + '</div>');
      s.appendChild(n);
      var A = $('.so-a', n), T = $('.so-t', n), C = $('.so-c p', n), st = q1('.so-s', n), rot = 0, but = 0, k = 0, tm = 0, calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
      var pose = function () { var w = st.clientWidth, Rr = Math.min(w * .36, 470);
        A.forEach(function (a, i) { var an = (i - rot) * 2 * Math.PI / N, z = Math.cos(an), d = (z + 1) / 2, sc = .42 + .58 * d * d; a.style.transform = 'translate(-50%,-50%) translate(' + (Math.sin(an) * Rr).toFixed(1) + 'px,' + ((1 - d) * -46).toFixed(1) + 'px) scale(' + sc.toFixed(3) + ')'; a.style.zIndex = Math.round(d * 100) + 2; a.style.opacity = (.3 + .7 * d).toFixed(2); }); T.forEach(function (e) { if (e.dataset.w == w) return; e.dataset.w = w; e.style.fontSize = ''; var m = e.scrollWidth, lim = Math.min(w * .92, 1284 * w / 1440); if (m > lim) e.style.fontSize = (parseFloat(getComputedStyle(e).fontSize) * lim / m).toFixed(1) + 'px'; }); };
      var pas = function () { var d = but - rot; if (Math.abs(d) < .001) { rot = but; pose(); tm = 0; return; } rot += d * .085; pose(); tm = requestAnimationFrame(pas); };
      var va = function (j) { but = j; k = ((j % N) + N) % N; T.forEach(function (e, i) { e.classList.toggle('on', i === k); }); C.forEach(function (e, i) { e.classList.toggle('on', i === k); }); if (!tm) tm = requestAnimationFrame(pas); };
      A.forEach(function (a, i) { a.addEventListener('click', function (ev) { if (i === k) return; ev.preventDefault(); ev.stopImmediatePropagation(); var d = i - k; if (d > N / 2) d -= N; if (d < -N / 2) d += N; va(but + d); }, true); });
      var auto = setInterval(function () { if (!calme && !n.matches(':hover') && n.getBoundingClientRect().top < innerHeight && n.getBoundingClientRect().bottom > 0) va(but + 1); }, 3600);
      addEventListener('resize', pose); pose(); window.__so = va;
    } else if (SV === 'd') {
      n = el('div', 'up-sel sx', hd + '<div class="sx-s"><div class="sx-T">' + E.map(function (x) { return '<span>' + esc(x.t) + '</span>'; }).join('') + '</div><div class="sx-J">' +
        E.map(function (x, i) { return '<a class="sx-a" href="' + esc(x.h) + '" data-up="' + x.e + '">' + im(x) + cap(x, i) + '<span class="sx-n">' + esc(x.t) + '</span></a>'; }).join('') + '</div></div>');
      s.appendChild(n);
      var sT = q1('.sx-T', n), sJ = q1('.sx-J', n), sS = q1('.sx-s', n);
      var tr = function () { var r = sS.getBoundingClientRect(), vh = innerHeight, p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))), w = sS.clientWidth;
        sT.style.transform = 'translateX(' + (w * .55 - p * (sT.scrollWidth - w * .1)).toFixed(1) + 'px)'; sJ.style.transform = 'translateX(' + (-(sJ.scrollWidth - w * .78) + p * (sJ.scrollWidth - w * .56)).toFixed(1) + 'px)'; };
      addEventListener('scroll', tr, { passive: true }); addEventListener('resize', tr); tr();
    } else {
      var row = '<div class="sl-r">' + E.map(function (x, i) { return '<a class="sl-a" href="' + esc(x.h) + '" data-up="' + x.e + '">' + im(x) + cap(x, i) + '<span class="sl-n">' + esc(x.t) + '</span></a>'; }).join('') + '</div>';
      n = el('div', 'up-sel sl', hd + '<div class="sl-s">' + row + '<div class="sl-l" aria-hidden="true"><div class="sl-z">' + row + '</div></div></div>');
      s.appendChild(n);
      var S = q1('.sl-s', n), Lz = q1('.sl-l', n), Z = q1('.sl-z', n), G = 2.6;
      S.addEventListener('mousemove', function (ev) { var r = S.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, h = Lz.offsetWidth / 2; Z.style.width = r.width + 'px'; Lz.style.transform = 'translate(' + (x - h) + 'px,' + (y - h) + 'px)'; Z.style.transform = 'translate(' + (h - x * G) + 'px,' + (h - y * G) + 'px) scale(' + G + ')'; Lz.classList.add('on'); });
      S.addEventListener('mouseleave', function () { Lz.classList.remove('on'); });
    }
    $('.so-a,.sx-a,.sl-s>.sl-r .sl-a', n).forEach(ouvre);
  }

  function vitrine() {
    var v = q1('.vit'); if (!v || v.classList.contains('up')) return; v.classList.add('up');
    $('.vt button[data-e]', v).forEach(function (b) { var x = essai(b.dataset.e); if (x) b.appendChild(el('span', 'up-vr', esc(x.r))); });
  }

  var DATA = null;
  function bandeau() {
    var g = q1('.n-rk[data-r="diamonds"]'), rs = g && g.closest('.pv-rs'); if (!rs || q1('.up-pi')) return;
    if (!window.TAOAGemme) return; if (!DATA) { DATA = 'wait'; fetch(LEX + 'lexique.json').then(function (r) { return r.json(); }).then(function (d) { DATA = d; bandeau(); }).catch(function () { DATA = null; }); return; } if (DATA === 'wait') return;
    var u = UI[L()], G = window.TAOAGemme, P = {}; DATA.pierres.forEach(function (p) { P[p.n] = p; });
    var mots = DATA.mots.slice().sort(function (a, b) { return a.n.localeCompare(b.n, 'fr'); }), d = new Date(), j = mots[(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % mots.length];
    var rang = RANG.filter(function (n) { return P[n]; }).map(function (n) { var p = P[n], c = (p.pl.match(/#[0-9A-Fa-f]{6}/) || [])[0], f = (p.pl.split(',')[0] || '').trim();
      return '<a href="' + LEX + '#pierre-' + slug(n) + '" title="' + esc(n) + '">' + G.gemme(c, f, 64) + '<span>' + esc(n) + '</span></a>'; }).join('');
    var n = el('div', 'up-pi', '<div class="up-st"><div class="up-hd"><span class="up-nm">' + esc(u.pi) + '</span><span class="up-ss">' + esc(u.pis) + '</span><a class="up-to" href="' + LEX + '#pierres">' + esc(u.tl) + ' →</a></div>' +
      '<div class="up-rg">' + rang + '</div>' +
      '<a class="up-mj" href="' + LEX + '#mot-' + slug(j.n) + '"><span class="up-k">' + esc(u.mj) + '</span><b>' + esc(j.n) + '</b>' + (j.e ? '<i>' + esc(j.e) + '</i>' : '') + '<span class="up-mt">' + esc(j.t[0]) + '</span><span class="up-to">' + esc(u.ln) + ' →</span></a></div>');
    n.lang = 'fr'; rs.parentNode.insertBefore(n, rs.nextSibling);
  }

  /* Séparations entre rubriques (propositions : ?sep=1 le rang de pierres, 2 le chiffre, 3 le fil d'or) */
  var SP = (location.search.match(/[?&]sep=([1-3])/) || [])[1] || '';
  var TEINTE = { heritage: ['#E4A23A', 'taille coussin'], diamonds: ['#0E7A52', 'taille émeraude'], markets: ['#A0122A', 'taille ovale'], maisons: ['#1D3F96', 'taille coussin'], clients: ['#7A4BA0', 'taille poire'] };
  function separe() {
    if (!SP || !window.TAOAGemme) return; var G = window.TAOAGemme, R = ['I', 'II', 'III', 'IV', 'V'];
    $('.n-rk').forEach(function (rk, i) { if (q1('.up-sp', rk)) return; var k = rk.dataset.r, c = TEINTE[k] || TEINTE.heritage, ph = (q1('.m-ph', rk) || {}).textContent || '', h;
      if (SP === '1') h = '<div class="sp-l"><i></i><span class="sp-g">' + [18, 25, 38, 25, 18].map(function (w) { return G.gemme(c[0], c[1], w); }).join('') + '</span><i></i></div>';
      else if (SP === '2') h = '<div class="sp-l"><i></i><b>' + R[i] + '</b><i></i></div>';
      else h = '<div class="sp-f"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,0 Q50,200 100,0" fill="none" vector-effect="non-scaling-stroke"/></svg><span class="sp-p">' + G.gemme(c[0], c[1], 34) + '</span></div>';
      var n = el('div', 'up-sp sp' + SP, h + '<p>' + esc(ph) + '</p>'); rk.insertBefore(n, rk.firstChild); });
  }

  /* Rubriques : les effets d'Opinion sur les grands titres (couleur du mot, lettres qui s'encrent au survol d'un essai, œuvre qui grandit, léger relief à la souris et au défilement) */
  var RKS = [], rkt = 0, fin = matchMedia('(hover:hover)').matches || /[?&]fx=1/.test(location.search), RUB = (location.search.match(/[?&]rub=([123])/) || [])[1] || '';
  function rubriques() {
    $('.n-rk').forEach(function (rk) { if (rk.dataset.fx) return; var m = q1('.mj', rk), L = m ? $('i', m).filter(function (i) { return !i.classList.contains('sp'); }) : [], es = $('.es', rk); if (!m || !es.length) return; rk.dataset.fx = '1'; rk.classList.add('up-fx'); if (fin) rk.classList.add('up-h'); if (RUB) rk.classList.add('up-r' + RUB);
      L.forEach(function (i, j) { i.classList.add('f' + Math.min(es.length - 1, Math.floor((j + .5) / L.length * es.length))); });
      es.forEach(function (e, k) { e.addEventListener('mouseenter', function () { rk.dataset.foc = k; }); e.addEventListener('mouseleave', function () { rk.dataset.foc = ''; }); });
      if (fin) rk.addEventListener('mousemove', function (ev) { var r = rk.getBoundingClientRect(); rk.style.setProperty('--mx', ((ev.clientX - r.left) / r.width * 2 - 1).toFixed(3)); rk.style.setProperty('--my', ((ev.clientY - r.top) / r.height * 2 - 1).toFixed(3)); });
      RKS.push(rk); });
    if (!rkt && RKS.length) { rkt = 1; var sy = function () { var H = innerHeight; RKS.forEach(function (rk) { var r = rk.getBoundingClientRect(); if (r.bottom > -100 && r.top < H + 100) rk.style.setProperty('--sy', Math.max(-1, Math.min(1, (r.top + r.height / 2 - H / 2) / H)).toFixed(3)); }); }; addEventListener('scroll', sy, { passive: true }); sy(); }
  }

  /* La une : variantes de la bande des quatre essais (?hb=2 noms de rubrique en grand, ?hb=3 bande Lin sous le tableau, avec les œuvres) */
  var HB = (location.search.match(/[?&]hb=([2-6])/) || [])[1] || '', hbt = 0;
  function bande4() {
    if (!HB) return; document.documentElement.classList.add('up-hb' + HB);
    if (HB === '5' && !hbt) { hbt = 1; var n = 0, tour = function () { var x = $('.hr.hr-f .hr-l a', host); if (!x.length) return; x.forEach(function (e, i) { e.classList.toggle('on', i === n % x.length); }); n++; }; tour(); setInterval(tour, 3600); }
    if (HB !== '3' && HB !== '6') return;
    var hr = q1('.hr.hr-f', host), l = hr && q1('.hr-l', hr); if (!l) return; var as = $('a', l), sig = as.map(function (a) { var e = q1('.n-rk [href$="' + a.dataset.slug + '"]', host); e = e && (e.closest('.es') || e); var im = e && q1('.im img', e); return a.dataset.slug + (im ? im.getAttribute('src') : ''); }).join('|');
    var b = q1('.up-b4', host); if (b && b.dataset.s === sig) return; if (b) b.remove(); b = el('div', 'up-b4' + (HB === '6' ? ' fin' : '')); b.dataset.s = sig;
    as.forEach(function (a) { var e = q1('.n-rk [href$="' + a.dataset.slug + '"]', host); e = e && (e.closest('.es') || e); var im = e && q1('.im img', e), c = el('a'); c.href = '#';
      c.innerHTML = '<span class="b4-i">' + (im ? '<img alt="" src="' + esc(im.getAttribute('src')) + '">' : '') + '</span><span class="b4-x"><span class="b4-k">' + esc(q1('.hr-lk', a).textContent) + '</span><span class="b4-t">' + esc(q1('.hr-lt', a).textContent) + '</span></span>';
      c.addEventListener('click', function (ev) { ev.preventDefault(); a.click(); }); b.appendChild(c); });
    hr.parentNode.insertBefore(b, hr.nextSibling); var hb = q1('.hr-b', hr); if (hb) b.style.setProperty('--b4x', Math.round(hb.getBoundingClientRect().left - hr.getBoundingClientRect().left) + 'px');
  }
  /* Menu : le tableau de la rubrique (choisi par Laura-Rachel le 20 décembre 2026 ; styles : une-plus.css).
     Plus de panneau posé sur la page : au survol d'une rubrique, la une change de tableau. Chaque rubrique a le sien, la lumière part du bijou,
     la figure sort de l'ombre ; le nom de la rubrique, sa phrase et ses trois essais prennent la place du titre de la une.
     Ailleurs (page défilée, essai), le même tableau dans une bande sous le menu réduit. Au téléphone, le menu d'origine.
     ?mn=0 rend le panneau d'origine sur grand écran. */
  if (!/[?&]mn=0(&|$)/.test(location.search)) { document.documentElement.classList.add('up-mnj'); mondes(); }
  function mondes() {
    var nav = q1('nav.tb'), root = document.documentElement; if (!nav) return;
    var MET = ' · The Metropolitan Museum of Art, New York', MZ = ' · 大都会艺术博物馆，纽约';
    var CR = {
      heritage: { fr: 'Franz Xaver Winterhalter, L’Impératrice Eugénie, 1854' + MET, en: 'Franz Xaver Winterhalter, The Empress Eugénie, 1854' + MET, it: 'Franz Xaver Winterhalter, L’imperatrice Eugenia, 1854' + MET, zh: '弗朗茨·克萨韦尔·温特哈尔特，《欧仁妮皇后》，1854年' + MZ },
      diamonds: { fr: 'Rembrandt, La Femme à l’œillet, début des années 1660' + MET, en: 'Rembrandt, Woman with a Pink, early 1660s' + MET, it: 'Rembrandt, Donna con garofano, primi anni 1660' + MET, zh: '伦勃朗，《持石竹花的女子》，1660年代初' + MZ },
      markets: { fr: 'Petrus Christus, Un orfèvre dans son atelier, 1449' + MET, en: 'Petrus Christus, A Goldsmith in his Shop, 1449' + MET, it: 'Petrus Christus, Un orafo nella sua bottega, 1449' + MET, zh: '彼得鲁斯·克里斯蒂，《作坊中的金匠》，1449年' + MZ },
      maisons: { fr: 'Charles Sprague Pearce, Le Joaillier arabe, vers 1882' + MET, en: 'Charles Sprague Pearce, The Arab Jeweler, ca. 1882' + MET, it: 'Charles Sprague Pearce, Il gioielliere arabo, 1882 circa' + MET, zh: '查尔斯·斯普拉格·皮尔斯，《阿拉伯珠宝匠》，约1882年' + MZ },
      clients: { fr: 'Jean-Auguste-Dominique Ingres, La Princesse de Broglie, 1851-1853' + MET, en: 'Jean Auguste Dominique Ingres, The Princesse de Broglie, 1851–53' + MET, it: 'Jean-Auguste-Dominique Ingres, La principessa di Broglie, 1851-1853' + MET, zh: '让-奥古斯特-多米尼克·安格尔，《布罗伊公主》，1851–1853年' + MZ }
    }, TK = { fr: 'Trois essais', en: 'Three essays', it: 'Tre saggi', zh: '三篇文章' };
    CRM = CR;
    var bg = el('div', 'tj-bg'); bg.setAttribute('aria-hidden', 'true'); nav.appendChild(bg);
    /* où se pose le tableau : sur la une, il prend la place de l'image jusqu'au bas du tableau de la une ; ailleurs, c'est une bande sous le menu */
    function geo() {
      var hr = q1('.hr.hr-f', host), sur = !!hr && root.classList.contains('ovh') && nav.classList.contains('ov'), h2 = q1('.hd-2', nav), nb = h2 ? h2.getBoundingClientRect().bottom : 60;
      nav.classList.toggle('tj-une', sur); nav.style.setProperty('--tjn', Math.round(nb) + 'px');
      nav.style.setProperty('--tjh', Math.round(sur ? Math.max(nb + 380, hr.getBoundingClientRect().bottom) : nb + Math.max(340, Math.min(440, innerHeight * .52))) + 'px');
    }
    function tableau(r) {
      var im = q1('img[data-r="' + r + '"]', bg); if (!im) { im = el('img'); im.alt = ''; im.dataset.r = r; im.src = 'menu-' + r + '.jpg'; bg.appendChild(im); }
      bg.dataset.r = r; void im.offsetWidth; $('img', bg).forEach(function (x) { x.classList.toggle('on', x === im); });
    }
    new MutationObserver(function () {
      var fi = q1('.lc-fe .fi', nav), fp = fi && q1('.fp', fi); if (!fp || fi.dataset.tj || root.clientWidth <= 900) return; fi.dataset.tj = '1';
      var r = fp.dataset.sec7, a = q1('.hd-2 a[data-sec="' + r + '"]', nav), t = a ? a.textContent.trim() : '', l = L();
      geo(); fi.dataset.r = r;
      $('button[data-v]', fi).forEach(function (b, i) { b.style.setProperty('--i', i); var x = q1('b', b); if (x) x.dataset.n = ['I', 'II', 'III'][i]; });
      fi.insertAdjacentHTML('afterbegin', '<span class="tj-k">' + esc(TK[l] || TK.en) + '</span><span class="tj-h">' + esc(t) + '</span>');
      fi.insertAdjacentHTML('beforeend', '<span class="tj-c">' + esc((CR[r] || {})[l] || (CR[r] || {}).en || '') + '</span>'); tableau(r);
    }).observe(nav, { childList: true, subtree: true });
    /* la page sait que le menu est ouvert (la une cède alors la place) */
    new MutationObserver(function () { root.classList.toggle('tj-ouv', nav.classList.contains('lc-ouv')); }).observe(nav, { attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', geo); addEventListener('scroll', function () { if (nav.classList.contains('lc-ouv')) geo(); }, { passive: true }); geo();
    /* sur la une, le tableau prend toute l'image : s'il restait ouvert tant que la souris est dessus, la une ne serait plus accessible.
       Hors de la ligne du menu et du bloc de texte, il se referme donc de lui-même au bout d'un instant ; descendre vers les essais le garde ouvert. */
    var tf = 0, stop = function () { clearTimeout(tf); tf = 0; }, ferme = function () { tf = 0; if (nav.classList.contains('lc-ouv')) nav.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); };
    nav.addEventListener('mousemove', function (ev) {
      if (!nav.classList.contains('tj-une') || !nav.classList.contains('lc-ouv')) return stop();
      var t = ev.target, h2 = q1('.hd-2', nav), bas = h2 ? h2.getBoundingClientRect().bottom + 70 : 0;
      if (!t.closest || !t.closest('.lc-fe') || t.closest('.fi') || ev.clientY < bas) return stop();
      if (ev.movementY > 0) stop(); if (!tf) tf = setTimeout(ferme, 1000);
    });
    nav.addEventListener('mouseleave', stop);
    /* les tableaux sont prêts avant qu'on les demande */
    var prets = 0, pre = function () { if (prets || root.clientWidth <= 900) return; prets = 1; Object.keys(CR).forEach(function (k) { new Image().src = 'menu-' + k + '.jpg'; }); }; nav.addEventListener('mouseover', pre); if (matchMedia('(hover:hover)').matches) addEventListener('load', function () { setTimeout(pre, 2500); });
  }
  /* Le logo : le sous-titre en petites capitales autour d'une grande esperluette (styles : une-plus.css). Le chinois garde sa ligne. */
  (function () {
    var nv = document.querySelector('nav.tb'), bo = nv && nv.querySelector('.tt'), so = bo && bo.querySelector('.tt-s'); if (!so) return;
    var a = document.createElement('span'); a.className = 'tt-a'; a.setAttribute('aria-hidden', 'true'); bo.appendChild(a);
    function deux(t, k) { var w = t.split(' '), best = 1, d = 1e9, i; if (k && w.length > k) { best = k; d = -1; } for (i = 1; i < w.length; i++) { var x = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (x < d) { d = x; best = i; } } return w.length < 2 ? esc(t) : esc(w.slice(0, best).join(' ')) + '<br>' + esc(w.slice(best).join(' ')); }
    function ecrire() { var t = so.textContent.trim(), m = t.match(/^(.+?)\s(et|and|e|und|y)\s(.+)$/); document.documentElement.classList.toggle('up-lg', !!m); if (!m) { a.innerHTML = ''; return; } a.innerHTML = '<span class="a1">' + deux(m[1], 2) + '</span><i>&amp;</i><span class="a2">' + deux(m[3]) + '</span>'; }
    new MutationObserver(ecrire).observe(so, { childList: true, characterData: true, subtree: true }); ecrire();
  })();
  var t = 0;
  /* 219 : l'Encyclopédie et le Lexique des pierres au bout de la barre de menu (21 déc.) ; sur téléphone, dans le menu */
  function savoirs() {
    var nav = q1('nav.tb'); if (!nav) return; var u = UI[L()], lg = q1('.hd-1 .tb-l', nav), mm = q1('.hd-m', nav);
    var x = q1('.tb-x', nav); if (!x && lg) { x = el('span', 'tb-x'); x.setAttribute('role', 'group'); lg.parentNode.insertBefore(x, lg.nextSibling); }
    if (x && x.dataset.l !== L()) { x.dataset.l = L(); x.innerHTML = '<a href="' + LEX + '#encyclopedie">' + esc(u.en) + '</a><a href="' + LEX + '#pierres">' + esc(u.pi) + '</a>'; }
    if (mm) { $('a.tb-xm', mm).forEach(function (a) { a.remove(); }); var ml = q1('.tb-l', mm); [[u.en, '#encyclopedie'], [u.pi, '#pierres']].forEach(function (v) { var a = el('a', 'tb-xm'); a.href = LEX + v[1]; a.textContent = v[0]; mm.insertBefore(a, ml); }); }
  }
  /* La bande des quatre essais « comme le menu » (21 décembre 2026), inactive sans paramètre : ?hb=m.
     Au repos : les quatre essais sous leur filet, et plus d'air en bas, car les repères du tableau montent au bout du filet.
     Au survol d'un titre, la une change de tableau comme dans le menu : celui de l'essai sort de l'ombre,
     sa rubrique, son titre et son chapô prennent la place du titre de la une. Quitter la bande rend la une. */
  var HM = /[?&]hb=m(&|$)/.test(location.search), CRM, hmt = 0, hmr = 0, hme = 0, hmq = 0;
  function bandeM() {
    if (!HM) return; var hr = q1('.hr.hr-f', host), l = hr && q1('.hr-l', hr), tx = hr && q1('.hr-t', hr), nav = q1('nav.tb');
    /* si la une a été quittée pendant qu'un essai la tenait (essai ouvert d'un clic), l'en-tête retrouve sa figure */
    if (nav && nav.classList.contains('up-es') && !(hr && hr.classList.contains('up-es'))) nav.classList.remove('up-es');
    if (!l || !tx) return; var as = $('a[data-slug]', l); if (!as.length) return;
    var root = document.documentElement; root.classList.add('up-hbm');
    var eb = q1('.up-eb', hr); if (!eb) { eb = el('div', 'up-eb'); eb.setAttribute('aria-hidden', 'true'); hr.insertBefore(eb, q1('.hr-go', hr) || q1('.hr-b', hr)); }
    var et = q1('.up-et', tx); if (!et) { et = el('div', 'up-et', '<div class="hr-k"></div><div class="hr-h"></div><div class="hr-s"></div>'); et.setAttribute('aria-hidden', 'true'); tx.appendChild(et); }
    var ec = q1('.up-ec', hr); if (!ec) { ec = el('div', 'hr-c up-ec'); ec.setAttribute('aria-hidden', 'true'); hr.appendChild(ec); }
    /* où commence le tableau (sous le menu) et où passe le filet de la bande, en points de la page agrandie.
       Le haut du tableau ne se mesure que lorsque l'en-tête est posé sur la une, en haut de page : dès que la page défile,
       l'en-tête se replie et le tableau garde sa place dans la une. */
    var hb = hr.getBoundingClientRect(), z = hr.offsetWidth ? hb.width / hr.offsetWidth : 1, ly = ((hb.bottom - l.getBoundingClientRect().top) / z).toFixed(1) + 'px';
    var h2 = nav && nav.classList.contains('ov') && Math.abs(hb.top + (window.scrollY || 0)) < 3 && q1('.hd-2', nav); hme = !h2;
    if (h2) { var en = Math.round((h2.getBoundingClientRect().bottom - hb.top) / z) + 'px'; if (hr.style.getPropertyValue('--en') !== en) hr.style.setProperty('--en', en); }
    if (hr.style.getPropertyValue('--ly') !== ly) hr.style.setProperty('--ly', ly);
    function montrer(a) {
      clearTimeout(hmt); var r = a.dataset.rb || '', im = q1('img[data-r="' + r + '"]', eb); if (!im) { im = el('img'); im.alt = ''; im.dataset.r = r; im.src = 'menu-' + r + '.jpg'; eb.appendChild(im); }
      eb.dataset.r = r; void im.offsetWidth; $('img', eb).forEach(function (x) { x.classList.toggle('on', x === im); });
      if (et.dataset.s !== a.dataset.slug) {
        var cd = q1('.pv-cds a.pv-cd[data-slug="' + a.dataset.slug + '"] .pv-sf', host), k = q1('.hr-lk', a), tt = q1('.hr-lt', a);
        et.dataset.s = a.dataset.slug; et.classList.remove('on'); et.children[0].textContent = k ? k.textContent : ''; et.children[1].textContent = tt ? tt.textContent : ''; et.children[2].textContent = cd ? cd.textContent : ''; void et.offsetWidth;
      }
      var c = (CRM && CRM[r]) || {}; ec.textContent = c[L()] || c.en || '';
      et.classList.add('on'); as.forEach(function (x) { x.classList.toggle('on', x === a); }); hr.classList.add('up-es'); if (nav) nav.classList.add('up-es');
    }
    function cacher() { clearTimeout(hmt); hmt = setTimeout(function () { hr.classList.remove('up-es'); if (nav) nav.classList.remove('up-es'); et.classList.remove('on'); et.dataset.s = ''; as.forEach(function (x) { x.classList.remove('on'); }); }, 160); }
    if (!l.dataset.hm) {
      l.dataset.hm = '1';
      as.forEach(function (a) { a.addEventListener('mouseenter', function () { montrer(a); }); a.addEventListener('focus', function () { montrer(a); }); });
      l.addEventListener('mouseleave', cacher); l.addEventListener('focusout', function (ev) { if (!l.contains(ev.relatedTarget)) cacher(); });
    }
    if (!hmr) { hmr = 1; addEventListener('resize', function () { requestAnimationFrame(bandeM); }); if (document.fonts && document.fonts.ready) document.fonts.ready.then(bandeM); setTimeout(bandeM, 900); setTimeout(bandeM, 2400);
      /* une mesure restée en attente (page chargée ou redimensionnée alors qu'elle avait défilé) se fait au retour en haut de page */
      addEventListener('scroll', function () { if (hme && (window.scrollY || 0) < 28) { clearTimeout(hmq); hmq = setTimeout(bandeM, 420); } }, { passive: true }); }
  }
  function tout() { t = 0; savoirs(); if (q1('.pv-ar', host)) return; selection(); vitrine(); bandeau(); separe(); rubriques(); bande4(); bandeM(); }
  new MutationObserver(function () { if (!t) t = requestAnimationFrame(tout); }).observe(host, { childList: true, subtree: true });
  tout();
})();
