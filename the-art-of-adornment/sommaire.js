/* The Art of Adornment · LE SOMMAIRE (29 décembre 2026, « on est vite perdu. Il faut comprendre comment le site est organisé »).
   Dans la barre du haut, le mot « Sommaire » prend la place de la loupe et ouvre « le tableau de la revue », choisi par Laura-Rachel :
   une feuille claire, texte seul, en trois étages. À la une (la couverture, Opinion, Sélection) ; les cinq rubriques, chacune avec sa phrase,
   ses essais et son encart, sur une seule grille (« rends encore plus pro. Pas la peine de mettre I II III IV et V ») ; à part, Voyage dans un tableau, Cabinet de curiosités et l'Encyclopédie (« Voyage dans un tableau et cabinet de
   curiosité est séparé, et ne doit pas être relié à Homo adornatus »). La recherche est en tête de la feuille.
   Ordinateur seulement (à partir de 901 px) : le téléphone garde son menu. ?so=0 rend la loupe. */
(function () {
  'use strict';
  var B = window.TAOA, H = document.documentElement; if (!B || !B.host || !B.nav || /[?&]so=0/.test(location.search)) return;
  var host = B.host, nav = B.nav, R = window.TAOA_BASE || '', grand = matchMedia('(min-width:901px)'), calme = matchMedia('(prefers-reduced-motion:reduce)');
  var btn = nav.querySelector('.hd-s'), bar = nav.querySelector('.hd-2'); if (!btn || !bar) return;
  var RUB = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  var T = {
    fr: { so: 'Sommaire', fe: 'Fermer', ch: 'Rechercher un essai', une: 'À la une', rub: 'Les cinq <br>rubriques', enc: 'Leurs <br>encarts', part: 'À part', ap: 'À propos', co: 'Contact',
      cv: ['En couverture', 'Cinq essais, un par rubrique'], op: 'Trois partis pris, hors rubriques', se: 'Cinq essais à lire d’abord' },
    en: { so: 'Contents', fe: 'Close', ch: 'Search the essays', une: 'Front page', rub: 'The five <br>sections', enc: 'Their <br>features', part: 'Apart', ap: 'About', co: 'Contact',
      cv: ['On the cover', 'Five essays, one from each section'], op: 'Three points of view, outside the sections', se: 'Five essays to read first' },
    it: { so: 'Sommario', fe: 'Chiudi', ch: 'Cerca un saggio', une: 'Prima pagina', rub: 'Le cinque <br>sezioni', enc: 'I loro <br>inserti', part: 'A parte', ap: 'Chi siamo', co: 'Contatti',
      cv: ['In copertina', 'Cinque saggi, uno per sezione'], op: 'Tre prese di posizione, fuori sezione', se: 'Cinque saggi da leggere per primi' },
    zh: { so: '目录', fe: '关闭', ch: '搜索文章', une: '头版', rub: '五个栏目', enc: '各栏专页', part: '另设', ap: '关于', co: '联系',
      cv: ['封面', '五篇文章，每栏一篇'], op: '三篇立场鲜明的文章，不属任何栏目', se: '先读这五篇' }
  };
  /* les encarts : le bloc de la une, son nom, sa phrase */
  var EN = {
    heritage: ['.tf', { fr: ['Le Fil des âges', 'La parure, de la préhistoire à nos jours'], en: ['The Thread of Ages', 'Adornment, from prehistory to today'], it: ['Il filo delle età', 'L’ornamento, dalla preistoria a oggi'], zh: ['时光之线', '从史前到今天的饰物'] }],
    diamonds: ['.up-pi', { fr: ['Lexique des pierres', 'Cinquante-sept pierres, de la plus dure à la plus tendre'], en: ['Lexicon of Stones', 'Fifty-seven stones, from the hardest to the softest'], it: ['Lessico delle pietre', 'Cinquantasette pietre, dalla più dura alla più tenera'], zh: ['宝石词汇', '五十七种宝石，由硬到软'] }],
    markets: ['.tg-at', { fr: ['Atlas de la parure', 'Les lieux où la parure a fait l’histoire'], en: ['Atlas of Adornment', 'The places where adornment made history'], it: ['Atlante dell’ornamento', 'I luoghi in cui l’ornamento ha fatto la storia'], zh: ['装饰地图集', '饰物写下历史的地方'] }],
    maisons: ['.iv', { fr: ['Entretiens', 'Les acteurs du luxe devant la caméra, bientôt'], en: ['Interviews', 'The people of luxury on camera, soon'], it: ['Interviste', 'I protagonisti del lusso davanti alla cinepresa, presto'], zh: ['影像访谈', '奢侈品业界人士出镜，即将推出'] }],
    clients: ['.phr', { fr: ['À quoi sert un bijou ?', 'Trente-trois coquillages, cent quarante-deux mille ans'], en: ['What Is a Jewel For?', 'Thirty-three shells, one hundred and forty-two thousand years'], it: ['A che serve un gioiello?', 'Trentatré conchiglie, centoquarantaduemila anni'], zh: ['珠宝何用？', '三十三枚贝壳，十四万二千年'] }]
  };
  var PART = [
    ['.vtb', '', { fr: ['Voyage dans un tableau', 'Huit peintures où l’on entre'], en: ['Into a Painting', 'Eight paintings to walk into'], it: ['Viaggio in un quadro', 'Otto dipinti in cui entrare'], zh: ['走进一幅画', '八幅可以走进去的画'] }],
    ['.vit', '', { fr: ['Cabinet de curiosités', 'Ouvrez un tiroir, au hasard'], en: ['Cabinet of Curiosities', 'Open a drawer, at random'], it: ['Gabinetto delle curiosità', 'Aprite un cassetto, a caso'], zh: ['珍奇柜', '随手拉开一只抽屉'] }],
    ['', R + '/lexique/#encyclopedie', { fr: ['Encyclopédie', 'Les 53 mots de la parure'], en: ['Encyclopaedia', 'The 53 words of adornment'], it: ['Enciclopedia', 'Le 53 parole dell’ornamento'], zh: ['百科', '饰物的五十三个词'] }]
  ];
  var TROIS = '<svg class="sm-3" width="17" height="11" viewBox="0 0 17 11" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 .6h17M0 5.5h17M0 10.4h17"/></svg>';
  var LOUPE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M21 21l-6-6"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function L() { var l = B.lang(); return T[l] ? l : 'en'; }
  function q(s, r) { return (r || document).querySelector(s); }

  /* ───── le mot dans la barre ───── */
  H.classList.add('sm');
  btn.innerHTML = TROIS + '<span class="sm-w"></span>'; btn.removeAttribute('data-find'); btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
  function mot() { var t = T[L()].so, w = q('.sm-w', btn); if (w.textContent !== t) { w.textContent = t; btn.setAttribute('aria-label', t); } }
  /* le mot prend de la place : les rubriques s'écartent juste de ce qu'il faut, et se resserrent un peu si elles touchent le groupe de droite */
  var att = 0;
  function place() {
    att = 0; mot(); nav.style.removeProperty('--sm-d'); nav.style.removeProperty('--sm-m'); if (nav.classList.contains('sm-seul')) nav.classList.remove('sm-seul'); if (!grand.matches) return;
    var as = [].filter.call(bar.children, function (a) { return a.dataset.sec || a.dataset.front; }); if (!as.length) return;
    function txt(a, fin) { var c = getComputedStyle(a); return fin ? a.getBoundingClientRect().right - parseFloat(c.paddingRight) : a.getBoundingClientRect().left + parseFloat(c.paddingLeft); }
    function mesure() {
      H.style.setProperty('--lgs', Math.ceil(btn.getBoundingClientRect().width) + 'px');
      var b = btn.getBoundingClientRect(), a0 = as[0].getBoundingClientRect(), d = 0, trop = 0; if (!b.width || !a0.width) return null;
      var lo = q('.tt-c', nav), k = 2 * as.length - 2; lo = lo && lo.getBoundingClientRect();
      if (lo && lo.width && lo.left > b.left && lo.bottom > a0.top && lo.top < a0.bottom) {
        /* barre repliée, tout sur une ligne : sommaire, logo, rubriques, langue. Les rubriques tiennent entre le logo et la langue ; elles se resserrent d'abord, puis se décalent (31 décembre : à 1280 px, « À la une » passait sur le logo) */
        var g = txt(as[0]), w = txt(as[as.length - 1], true) - g, c = g + w / 2, la = q('.hd-1 .tb-l', nav).getBoundingClientRect(), fin = la.left - 18, deb = lo.right + 28;
        var m = Math.max(0, (w - (fin - deb)) / k); w -= k * Math.min(9, m);
        d = Math.min(0, fin - c - w / 2); d += Math.max(0, deb - (c - w / 2 + d));
        return [d, m, 6.5];
      }
      d = Math.max(0, b.right + 26 - txt(as[0]));
      /* à droite : l'Encyclopédie et le Lexique (couverture), ou la fin de la barre */
      var x = q('.tb-x a, a.tb-xb', nav), lim = x && x.getBoundingClientRect().width ? x.getBoundingClientRect().left - 34 : nav.getBoundingClientRect().right - 20; trop = txt(as[as.length - 1], true) + d - lim;
      return [d, trop / (2 * as.length - 1)];
    }
    var r = mesure(); if (!r) return;
    /* s'il n'y a vraiment pas la place (fenêtre étroite, langue aux noms longs), les trois traits restent seuls */
    if (r[1] > (r[2] || 9)) { nav.classList.add('sm-seul'); r = mesure() || r; }
    if (r[0]) nav.style.setProperty('--sm-d', r[0].toFixed(1) + 'px'); if (r[1] > 0) nav.style.setProperty('--sm-m', (-Math.min(9, r[1])).toFixed(2) + 'px');
  }
  function plus() { if (!att) att = requestAnimationFrame(place); }
  new MutationObserver(plus).observe(bar, { childList: true, subtree: true, characterData: true });
  /* dès que la barre change d'état (grande, repliée), tout de suite, pour qu'aucune image ne montre les mots mal placés ; sm-seul, posé par place(), ne compte pas */
  function etat() { return nav.className.replace(/\bsm-seul\b/, '').replace(/\s+/g, ' ').trim(); }
  var et = etat();
  new MutationObserver(function () { var e = etat(); if (e === et) return; et = e; place(); plus(); }).observe(nav, { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', plus); if (document.fonts && document.fonts.ready) document.fonts.ready.then(plus); setTimeout(plus, 600); setTimeout(plus, 2500); place();

  /* ───── les essais : lus dans la une quand elle est là, sinon dans le fichier de la langue ───── */
  var ES = {}, PH = {};
  function lire() {
    var l = L(), ct = q('.pv-ct', host); if (!ct) return;
    var e = {}, p = {}, ok = true;
    RUB.forEach(function (r) {
      var rs = q('.pv-rs[data-rb="' + r + '"]', ct); if (!rs) { ok = false; return; }
      var vus = {}; e[r] = [].map.call(rs.querySelectorAll('a[data-slug]'), function (a) { var t = q('.pv-hl', a) || (a.closest('h4') ? a : null); return t && !vus[a.dataset.slug] ? (vus[a.dataset.slug] = 1, [a.dataset.slug, t.textContent.trim()]) : null; }).filter(Boolean).slice(0, 3);
      var ph = q('.m-ph', rs); p[r] = ph ? ph.textContent.trim() : ''; if (e[r].length < 1) ok = false;
    });
    if (ok) { ES[l] = e; PH[l] = p; }
  }
  function charger(l, puis) {
    fetch(R + '/perspectives-' + l + '.txt').then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      if (!t || ES[l]) return; var e = {}, s = '', r = '';
      t.split('\n').forEach(function (x) { var m; if ((m = x.match(/^=== *([a-z0-9-]+)/))) { s = m[1]; r = ''; } else if (s && (m = x.match(/^rubric: *(\S+)/))) r = m[1]; else if (s && r && (m = x.match(/^title: *(.+)/))) { (e[r] = e[r] || []).push([s, m[1].trim()]); s = ''; } });
      if (RUB.every(function (k) { return e[k]; })) { ES[l] = e; puis(); }
    }).catch(function () {});
  }

  /* ───── la feuille ───── */
  var f, v, ouvert = false, sig = '';
  function nom(r) { var a = q('a[data-sec="' + r + '"]', bar); return a ? a.textContent.trim() : ''; }
  function composer() {
    lire(); var l = L(), t = T[l], e = ES[l], p = PH[l] || {};
    if (!e) charger(l, function () { if (ouvert) composer(); });
    var opn = q('.pv-ct > .nv .mot', host), sen = q('.pv-ct > .nv .n-sel .n-sn > p', host);
    var une = [[t.cv[0], t.cv[1], 'data-g="haut"'], [opn ? opn.getAttribute('aria-label') : (l === 'it' ? 'Opinione' : l === 'zh' ? '观点' : 'Opinion'), t.op, 'data-g="op"'], [sen ? sen.textContent.trim() : (l === 'en' ? 'Selection' : l === 'it' ? 'Selezione' : l === 'zh' ? '精选' : 'Sélection'), t.se, 'data-g="se"']];
    var h = '<div class="sm-hd"><span class="sm-t">' + TROIS + '<span>' + esc(t.so) + '</span></span><button type="button" class="sm-ch">' + LOUPE + '<span>' + esc(t.ch) + '</span></button><button type="button" class="sm-x">' + esc(t.fe) + ' <i aria-hidden="true">✕</i></button></div>';
    /* une seule grille : l'étiquette à gauche, puis cinq colonnes ; les entrées de « À la une » et de « À part » tombent sur les colonnes 1, 3 et 5 */
    function trois(c, x, i) { return '<a class="sm-i ' + c + ' sm-c' + (i * 2 + 1) + '" ' + x[2] + '><span class="sm-n">' + esc(x[0]) + '</span><span class="sm-p">' + esc(x[1]) + '</span></a>'; }
    h += '<div class="sm-gr">';
    h += '<p class="sm-lb sm-ra">' + esc(t.une) + '</p>' + une.map(function (u, i) { return trois('sm-ra', [u[0], u[1], 'href="#" ' + u[2]], i); }).join('');
    h += '<i class="sm-hr sm-h1"></i><p class="sm-lb sm-rb">' + t.rub + '</p>';
    h += RUB.map(function (r, i) { return '<div class="sm-rb sm-k' + (i + 1) + '"><a href="#" class="sm-n" data-r="' + r + '">' + esc(nom(r)) + '</a><p class="sm-ph">' + esc(p[r] || '') + '</p></div>'; }).join('');
    h += '<i class="sm-hr sm-h2"></i>' + RUB.map(function (r, i) { return '<div class="sm-es sm-re sm-k' + (i + 1) + '">' + (e ? e[r].map(function (y) { return '<a href="' + R + '/' + y[0] + '" data-e="' + y[0] + '">' + esc(y[1]) + '</a>'; }).join('') : '') + '</div>'; }).join('');
    h += '<i class="sm-hr sm-h2"></i><p class="sm-lb sm-rn">' + t.enc + '</p>';
    h += RUB.map(function (r, i) { var x = EN[r], xn = x[1][l] || x[1].en; return '<a class="sm-en sm-rn sm-k' + (i + 1) + '" href="#" data-g="' + x[0] + '"><span class="sm-xn">' + esc(xn[0]) + '</span><span class="sm-xp">' + esc(xn[1]) + '</span></a>'; }).join('');
    h += '<i class="sm-hr sm-h1"></i><p class="sm-lb sm-rc">' + esc(t.part) + '</p>' + PART.map(function (x, i) { var n = x[2][l] || x[2].en; return trois('sm-rc', [n[0], n[1], x[0] ? 'href="#" data-g="' + x[0] + '"' : 'href="' + x[1] + '"'], i); }).join('');
    h += '</div>';
    h += '<div class="sm-ft"><span><a href="' + R + '/a-propos/">' + esc(t.ap) + '</a><a href="' + R + '/a-propos/#contact">' + esc(t.co) + '</a></span><span class="sm-la">' + ['en', 'fr', 'it', 'zh'].map(function (c, i) { return '<button type="button" data-l="' + c + '" lang="' + c + '"' + (c === B.lang() ? ' class="on" aria-current="true"' : '') + '>' + ['EN', 'FR', 'IT', '中文'][i] + '</button>'; }).join('') + '</span></div>';
    sig = signe(); f.innerHTML = h; f.lang = l === 'zh' ? 'zh-Hans' : l;
  }
  function signe() { var ph = host.querySelectorAll('.pv-ct .m-ph'); return B.lang() + '|' + bar.textContent + '|' + !!q('.pv-ct', host) + '|' + !!ES[L()] + '|' + ph.length + (ph[0] ? ph[0].textContent : ''); }
  /* aller à un bloc de la une : si l'on est dans un essai, on revient d'abord à la une */
  function bloc(g) { var ct = q('.pv-ct', host), m; if (!ct) return null; if (g === 'op') { m = q(':scope > .nv .mot', ct); return m ? m.closest('.nv') : null; } return g === 'se' ? q(':scope > .nv .n-sel', ct) : q(g, ct); }
  function aller(g) {
    var front = q('a[data-front]', bar);
    if (g === 'haut') { if (front) front.click(); return scrollTo({ top: 0, behavior: calme.matches ? 'auto' : 'smooth' }); }
    var n = 0; if (!bloc(g) && front) front.click();
    (function essaie() {
      var e = bloc(g); if (!e) { if (++n < 40) setTimeout(essaie, 100); return; }
      function but() { return Math.max(0, Math.round(e.getBoundingClientRect().top + scrollY - 60)); }
      var stop = false, S = ['wheel', 'touchstart', 'keydown', 'pointerdown']; function st() { stop = true; S.forEach(function (k) { removeEventListener(k, st); }); } S.forEach(function (k) { addEventListener(k, st, { passive: true }); });
      scrollTo({ top: but(), behavior: calme.matches ? 'auto' : 'smooth' });
      /* les blocs traversés prennent leur hauteur en route, ou juste après l'arrivée : on tient le but tant que la page bouge, sauf si la main a repris (comme le fil) */
      function tenir() { if (!stop && Math.abs(but() - scrollY) > 2) scrollTo({ top: but(), behavior: 'auto' }); }
      setTimeout(function () { if (stop) return; tenir(); var ro = new ResizeObserver(tenir), ct = q('.pv-ct', host); if (ct) ro.observe(ct); var iv = setInterval(function () { if (stop) { clearInterval(iv); ro.disconnect(); } else tenir(); }, 250); setTimeout(st, 12000); }, calme.matches ? 0 : 950);
    })();
  }
  function essai(s) { if (B.rub) B.rub(); var p = q('.pv', host) || host, a = document.createElement('a'); a.dataset.slug = s; a.href = '#'; a.style.display = 'none'; p.appendChild(a); a.click(); a.remove(); scrollTo(0, 0); }
  function faire() {
    v = document.createElement('div'); v.className = 'sm-v'; document.body.appendChild(v); v.addEventListener('click', function () { fermer(); });
    f = document.createElement('div'); f.className = 'sm-f'; f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.tabIndex = -1; document.body.appendChild(f);
    f.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; var t = e.target.closest('a,button'); if (!t || !f.contains(t)) return; var c = t.classList, d = t.dataset;
      if (c.contains('sm-x')) return fermer(true);
      if (c.contains('sm-ch')) { fermer(); var front = q('a[data-front]', bar); if (!q('.pv-sb', host) && front) front.click(); scrollTo(0, 0); return setTimeout(function () { var sb = q('.pv-sb', host); if (sb) sb.click(); }, 60); }
      if (d.l) { var b = q('.tb-l button[data-l="' + d.l + '"]', nav); if (b) b.click(); return setTimeout(function () { composer(); var o = q('.sm-la .on', f); if (o) o.focus({ preventScroll: true }); }, 160); }
      if (d.e) { e.preventDefault(); fermer(); return essai(d.e); }
      if (d.r) { e.preventDefault(); fermer(); var a = q('a[data-sec="' + d.r + '"]', bar); return a && a.click(); }
      if (d.g) { e.preventDefault(); fermer(); return aller(d.g); }
      fermer();
    });
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); return fermer(true); } if (e.key !== 'Tab') return;
      var l = f.querySelectorAll('a,button'), d = l[0], z = l[l.length - 1], a = document.activeElement; if (e.shiftKey && (a === d || a === f)) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && a === z) { e.preventDefault(); d.focus(); }
    });
    /* la page ne défile pas dessous */
    function tient(e) { if (f.scrollHeight <= f.clientHeight + 1 || !f.contains(e.target)) e.preventDefault(); }
    f.addEventListener('wheel', tient, { passive: false }); v.addEventListener('wheel', function (e) { e.preventDefault(); }, { passive: false });
  }
  function ouvrir() {
    if (!f) faire(); clearTimeout(f._t); ouvert = true; var r = q('.hd-1', nav).getBoundingClientRect(); f.style.setProperty('--sm-x', Math.max(24, Math.round(r.left)) + 'px');
    f.style.display = 'block'; v.style.display = 'block'; composer(); f.scrollTop = 0; void f.offsetWidth; H.classList.add('sm-ouv'); btn.setAttribute('aria-expanded', 'true'); f.focus({ preventScroll: true });
  }
  function fermer(rendre) {
    if (!ouvert) return; ouvert = false; H.classList.remove('sm-ouv'); btn.setAttribute('aria-expanded', 'false'); f._t = setTimeout(function () { f.style.display = 'none'; v.style.display = 'none'; }, calme.matches ? 0 : 460); if (rendre) btn.focus({ preventScroll: true });
  }
  /* pris avant la barre, qui ouvrait la recherche sur ce bouton */
  addEventListener('click', function (e) { if (!grand.matches || !e.target.closest || !e.target.closest('nav.tb .hd-s')) return; e.preventDefault(); e.stopImmediatePropagation(); if (ouvert) fermer(); else ouvrir(); }, true);
  var rl = 0; new MutationObserver(function () { if (ouvert && !rl) rl = setTimeout(function () { rl = 0; if (ouvert && signe() !== sig) composer(); }, 80); }).observe(bar, { childList: true, subtree: true, characterData: true });
  setInterval(function () { if (ouvert && signe() !== sig) composer(); }, 500);   /* la une se recompose un peu après un changement de langue */
  addEventListener('resize', function () { if (ouvert && !grand.matches) fermer(); });
  window.TAOA_SOMMAIRE = { ouvrir: ouvrir, fermer: fermer, T: T, EN: EN, PART: PART, aller: aller };   /* le menu du téléphone (menu-mobile.js) reprend ces mots */
})();
