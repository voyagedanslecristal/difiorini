/* The Art of Adornment · le menu du téléphone, « la feuille qui glisse », choisi par Laura-Rachel le 24 décembre 2026.
   Sept grands noms, chacun avec sa phrase, sans image : les cinq rubriques sur le lin, l'Encyclopédie et le Lexique sur une feuille plus claire (« Chacun sa phrase », choisi le 28 décembre 2026). À l'ouverture les noms sont beiges, puis l'encre les gagne l'un après l'autre ; dans la feuille d'une rubrique, son nom passe en très grandes lettres beiges derrière les essais (« L'encre et le grand nom », choisi le 29 décembre 2026). Toucher une rubrique fait glisser sa feuille : sa phrase, ses essais et leur résumé, puis « Toute la rubrique ».
   Les liens restent ceux du menu d'origine (.hd-m), que ce fichier relit à chaque ouverture ; les essais viennent de perspectives-<langue>.txt : rien à tenir à jour ici. Styles : menu-mobile.css.
   Sans effet au-dessus de 900 px. ?mt=0 rend la liste d'origine. */
(function () {
  'use strict';
  var B = window.TAOA; if (/[?&]mt=0(&|$)/.test(location.search) || !B || !B.nav) return;
  var nav = B.nav, root = document.documentElement, burger = nav.querySelector('.hd-b'), src = nav.querySelector('.hd-m'); if (!burger || !src) return;
  var petit = matchMedia('(max-width:900px)'), calme = matchMedia('(prefers-reduced-motion:reduce)');
  var OR = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  var UI = { fr: ['Menu', 'Fermer le menu', 'Rechercher', 'Langue', 'Toute la rubrique'], en: ['Menu', 'Close the menu', 'Search', 'Language', 'The whole section'], it: ['Menu', 'Chiudi il menu', 'Cerca', 'Lingua', 'Tutta la sezione'], zh: ['菜单', '关闭菜单', '搜索', '语言', '查看整个栏目'] };
  /* le sous-titre des deux ouvrages de référence, celui de leur page */
  var RF = { fr: ['Les mots de la parure', 'De la plus dure à la plus tendre'], en: ['The words of adornment', 'From the hardest to the softest'], it: ['Le parole dell’ornamento', 'Dalla più dura alla più tenera'], zh: ['装饰的词汇', '由最硬到最软'] };
  var LG = [['en', 'EN', 'English'], ['fr', 'FR', 'Français'], ['it', 'IT', 'Italiano'], ['zh', '中文', '中文']];
  /* le tableau de la revue, comme sur ordinateur : ses mots et ses encarts sont ceux de sommaire.js. ?ms=1, 2, 3 : les trois dessins d'essai */
  var MS = (location.search.match(/[?&]ms=([123])/) || [0, '1'])[1], SON = { fr: 'Son encart', en: 'Its feature', it: 'Il suo inserto', zh: '本栏专页' };
  var BE = (location.search.match(/[?&]be=([a-k])/) || [0, 'k'])[1], EC = /[jk]/.test(BE) ? BE : ''; if (EC) BE = 'g';   /* EC : l'ouverture de l'encart, j ou k */
  /* où l'on est dans la revue : ce nom passe en rouge, comme sur la ligne de gauche de l'ordinateur (fil.js) */
  function ici() {
    var ct = document.querySelector('.pv-ct'), y = innerHeight * .45, o = 'haut';
    if (!ct || !ct.offsetHeight) { var h = document.querySelector('#host [data-rb]'); return h ? h.dataset.rb : ''; }
    [['op', '.pv-ct > .nv .mot'], ['se', '.pv-ct > .nv .n-sel']].concat(OR.map(function (k) { return [k, '.pv-rs[data-rb="' + k + '"]']; }), [['.vtb', '.pv-ct .vtb'], ['.vit', '.pv-ct .vit']]).forEach(function (b) { var e = document.querySelector(b[1]); if (e && e.offsetHeight && e.getBoundingClientRect().top < y) o = b[0]; });
    return o;
  }
  function som() { return window.TAOA_SOMMAIRE || {}; }
  function br(s) { return String(s || '').replace(/<br>/g, ''); }
  var ES = {}, f = null, ouvert = false, rub = '';
  function q1(q) { return f.querySelector(q); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function lg() { var l = B.lang(); return UI[l] ? l : 'en'; }
  function ty(s, l) { s = String(s || '').replace(/'/g, '’'); return l === 'fr' ? s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : s; }
  function lien(q) { return src.querySelector(q); }
  function signe() { return [].map.call(src.querySelectorAll('a'), function (a) { return a.textContent.trim(); }).sort().join('|'); } /* triés : le menu d'origine déplace ses liens en s'ouvrant, sans changer un mot */

  /* les essais de chaque rubrique, dans l'ordre du fichier : [identifiant, titre, résumé] */
  function essais(l, cb) {
    if (ES[l] && ES[l].ok) return cb && cb(); if (ES[l]) { if (cb) ES[l].w.push(cb); return; } var e = ES[l] = { ok: false, w: cb ? [cb] : [], r: {} };
    fetch('perspectives-' + l + '.txt').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      t.replace(/\r/g, '').split(/^=== */m).slice(1).forEach(function (b) {
        var L = b.split('\n'), m = {}; for (var i = 1; i < L.length && L[i].trim(); i++) { var x = L[i].match(/^(\w+):\s*(.*)$/); if (x) m[x[1]] = x[2]; }
        if (m.rubric && m.title) (e.r[m.rubric] = e.r[m.rubric] || []).push([L[0].trim(), ty(m.title, l), ty(m.dek, l)]);
      });
      e.ok = true; e.w.forEach(function (g) { g(); });
    }).catch(function () { delete ES[l]; });
  }

  var TR = '<svg width="17" height="11" viewBox="0 0 17 11" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 .6h17M0 5.5h17M0 10.4h17"/></svg>';
  function clos(l) { var t = som().T; return '<button type="button" class="mtl-x" aria-label="' + UI[l][1] + '"><span>' + esc(t ? t[l].fe : '') + '</span><i></i><i></i></button>'; }
  /* l'encart de la rubrique : le bloc de la une qui la suit */
  function encart(k, l) { var x = som().EN && som().EN[k]; if (!x) return ''; var n = x[1][l] || x[1].en; return '<a class="mtl-en" href="#" data-g="' + x[0] + '"><small>' + SON[l] + '</small><b>' + esc(n[0]) + '</b><span>' + esc(n[1]) + '</span></a>'; }

  function composer() {
    var avant = rub, l = lg(), u = UI[l], S = som(), t = S.T && S.T[l], loupe = nav.querySelector('.hd-s2 svg'), h0 = f.scrollTop;
    var logo = nav.querySelector('.hd-t svg.tt-p') || nav.querySelector('.hd-t svg.tt-c'), petits = [].slice.call(src.querySelectorAll('a')).filter(function (a) { return !a.dataset.sec; });
    function ref(a) { return a.classList.contains('tb-xm'); }
    function dit(n, p) { return '<b>' + esc(n.trim()) + '</b>' + (p ? '<small>' + esc(p).replace(', ', ', <br class="mtl-co">').replace('une Maison', 'une\u00a0Maison') + '</small>' : ''); }
    function li(a, c, p) { return '<a' + (c ? ' class="' + c + '"' : '') + ' href="' + esc(a.getAttribute('href')) + '" data-i="' + petits.indexOf(a) + '">' + (c ? dit(a.textContent, p) : esc(a.textContent.trim())) + '</a>'; }
    function bl(g, n, p) { return '<a class="mtl-n" href="#" data-g="' + g + '">' + dit(n, p) + '</a>'; }
    function lb(x) { return '<p class="mtl-lb">' + esc(br(x)) + '</p>'; }
    var opn = document.querySelector('.pv-ct > .nv .mot'), sen = document.querySelector('.pv-ct > .nv .n-sel .n-sn > p');
    var une = t ? '<nav class="mtl-u">' + lb(t.une) + '<div>' + bl('haut', t.cv[0], t.cv[1]) + bl('op', opn ? opn.getAttribute('aria-label') : { it: 'Opinione', zh: '观点' }[l] || 'Opinion', t.op) + bl('se', sen ? sen.textContent.trim() : { fr: 'Sélection', it: 'Selezione', zh: '精选' }[l] || 'Selection', t.se) + '</div></nav>' : '';
    var part = (S.PART || []).filter(function (x) { return x[0]; }).map(function (x) { var n = x[2][l] || x[2].en; return bl(x[0], n[0], n[1]); }).join('');
    rub = ''; f.classList.remove('mtl-s1'); f.lang = l === 'zh' ? 'zh-Hans' : l; f.setAttribute('aria-label', t ? t.so : u[0]);
    f.innerHTML = '<div class="mtl-h"><span class="mtl-so">' + TR + '<span>' + esc(t ? t.so : u[0]) + '</span></span><span class="mtl-l" aria-hidden="true">' + (logo ? logo.outerHTML : '') + '</span>' + clos(l) + '</div>' +
      '<button type="button" class="mtl-f">' + (loupe ? loupe.outerHTML : '') + '<span>' + esc(t ? t.ch : u[2]) + '</span></button>' + une +
      '<nav class="mtl-r">' + lb(t ? t.rub : '') + '<div>' + OR.map(function (k) {
        var a = lien('a[data-sec="' + k + '"]'); if (!a) return '';
        var n = '<a class="mtl-n" data-k="' + k + '"' + (MS === '3' ? '' : ' aria-expanded="false"') + ' href="' + esc(a.getAttribute('href')) + '">' + dit(a.textContent, B.ph && B.ph(k, l)) + (EC ? '<svg class="mtl-fl" width="8" height="15" viewBox="0 0 8 15" fill="none" stroke="currentColor" stroke-width=".9" aria-hidden="true"><path d="M.7.7 7 7.5.7 14.3"/></svg>' : '') + '</a>';
        return MS === '3' ? '<div class="mtl-gp">' + n + ((ES[l] && ES[l].r[k]) || []).map(function (e) { return '<a class="mtl-e" href="#" data-e="' + esc(e[0]) + '">' + esc(e[1]) + '</a>'; }).join('') + encart(k, l) + '</div>' : n;
      }).join('') + '</div></nav><div class="mtl-v"><nav class="mtl-w">' + lb(t ? t.part : '') + '<div>' + petits.filter(ref).map(function (a, i) { return li(a, 'mtl-n', RF[l][i]); }).join('') + part + '</div></nav>' +
      '<div class="mtl-b"><div class="mtl-p">' + petits.filter(function (a) { return !ref(a) && !(t && a.hasAttribute('data-front')); }).map(function (a) { return li(a); }).join('') + '</div>' +
      '<div class="mtl-g" role="group" aria-label="' + u[3] + '">' + LG.map(function (x) { return '<button type="button" data-l="' + x[0] + '" aria-label="' + x[2] + '" aria-pressed="' + (x[0] === l) + '"' + (x[0] === l ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div></div>' +
      (EC === 'k' ? '<nav class="mtl-ra" inert><i></i>' + OR.map(function (k) { var a = lien('a[data-sec="' + k + '"]'); return a ? '<a href="#" data-k="' + k + '"><span>' + esc(a.textContent.trim()) + '</span></a>' : ''; }).join('') + '</nav>' : '') + '<div class="mtl-o"></div><section class="mtl-s" tabindex="-1" inert></section>';
    if (MS === '3' && !(ES[l] && ES[l].ok)) essais(l, function () { if (ouvert && !rub && lg() === l) { f.classList.add('mtl-fixe'); composer(); } });
    f.scrollTop = h0;
    [].forEach.call(f.querySelectorAll('.mtl-n'), function (n, i) { n.style.setProperty('--i', i); });
    var ou = ici(), la = ou && [].filter.call(f.querySelectorAll('.mtl-n'), function (n) { return n.dataset.k === ou || n.dataset.g === ou; })[0]; if (la) { la.classList.add('ici'); la.setAttribute('aria-current', 'true'); }
    f._p = petits; f._s = signe(); essais(l); glisse(); if (avant) feuille(avant); /* la feuille ouverte le reste */
  }

  /* ---------- la feuille ---------- */
  function remplir(k) {
    var l = lg(), u = UI[l], a = lien('a[data-sec="' + k + '"]'), L = (ES[l] && ES[l].r[k]) || [], s = q1('.mtl-s');
    s.setAttribute('aria-label', a.textContent.trim());
    s.innerHTML = '<button type="button" class="mtl-rt"><svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M18 6H1M6 1 1 6l5 5"/></svg>' + esc(som().T ? som().T[l].so : u[0]) + '</button>' + clos(l) + '<h2>' + esc(a.textContent.trim()) + '</h2><p class="mtl-ph">' + esc(B.ph ? B.ph(k, l) : '') + '</p>' +
      L.map(function (e) { return '<a class="mtl-t" href="#" data-e="' + esc(e[0]) + '"><b>' + esc(e[1]) + '</b><span>' + esc(e[2]) + '</span></a>'; }).join('') + encart(k, l) + '<a class="mtl-tt" href="' + esc(a.getAttribute('href')) + '" data-r="' + k + '">' + u[4] + '</a><i class="mtl-gn" aria-hidden="true" data-n="' + esc(a.textContent.trim()) + '"></i>';
    [].forEach.call(s.children, function (n, i) { n.style.setProperty('--j', i); });
  }
  function arriere(non) { ['.mtl-h', '.mtl-f', '.mtl-u', '.mtl-r', '.mtl-v'].forEach(function (q) { var n = q1(q); if (n) n.toggleAttribute('inert', non); }); q1('.mtl-s').toggleAttribute('inert', !non); if (q1('.mtl-ra')) q1('.mtl-ra').toggleAttribute('inert', !non); }
  /* le trait à gauche de l'encart, celui de la une sur ordinateur (fil.js) : la rubrique ouverte est rouge, toucher un autre nom change l'encart */
  function trait(k) {
    var ra = q1('.mtl-ra'); if (!ra) return; [].forEach.call(ra.querySelectorAll('a'), function (a) { var o = a.dataset.k === k; a.classList.toggle('on', o); if (o) { a.setAttribute('aria-current', 'true'); var i = ra.querySelector('i'); i.style.top = a.offsetTop + 'px'; i.style.height = a.offsetHeight + 'px'; } else a.removeAttribute('aria-current'); });
  }
  function feuille(k) {
    var l = lg(), n0 = rub && q1('.mtl-n[data-k="' + rub + '"]'); if (n0) n0.setAttribute('aria-expanded', 'false'); if (rub === k && f.classList.contains('mtl-s1')) return; f.classList.toggle('mtl-ch', !!n0); rub = k; remplir(k); trait(k); q1('.mtl-s').scrollTop = 0; arriere(true); f.classList.add('mtl-s1'); q1('.mtl-n[data-k="' + k + '"]').setAttribute('aria-expanded', 'true');
    q1('.mtl-s').focus({ preventScroll: true });
    if (!ES[l] || !ES[l].ok) essais(l, function () { if (ouvert && rub === k && lg() === l) remplir(k); });
  }
  function retour() { if (!rub) return; f.classList.remove('mtl-fixe'); f.classList.add('mtl-vu'); var n = q1('.mtl-n[data-k="' + rub + '"]'); rub = ''; f.classList.remove('mtl-s1'); arriere(false); if (n) { n.setAttribute('aria-expanded', 'false'); n.focus({ preventScroll: true }); } }
  /* la feuille suit le doigt vers la droite et rend le menu */
  function glisse() {
    var s = q1('.mtl-s'), x0, y0, dx, t0, m;
    s.addEventListener('touchstart', function (e) { m = e.touches.length === 1 ? 0 : -1; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; t0 = e.timeStamp; }, { passive: true });
    s.addEventListener('touchmove', function (e) {
      if (m < 0) return; var x = e.touches[0].clientX - x0, y = e.touches[0].clientY - y0; if (!m) { if (Math.abs(x) < 8 && Math.abs(y) < 8) return; m = x > Math.abs(y) * 1.2 ? 1 : -1; if (m < 0) return; s.style.transition = 'none'; }
      e.preventDefault(); dx = Math.max(0, x); s.style.transform = 'translateX(' + dx + 'px)';
    }, { passive: false });
    function fin(e) { if (m !== 1) return; m = -1; s.style.transition = ''; s.style.transform = ''; if (dx > s.offsetWidth * .3 || (dx > 40 && dx / (e.timeStamp - t0) > .5)) retour(); }
    s.addEventListener('touchend', fin); s.addEventListener('touchcancel', fin);
  }
  /* ouvrir un essai : le même chemin que partout ailleurs, un lien data-slug dans la page */
  function essai(e) { if (B.rub) B.rub(); var h = document.getElementById('host'), p = h && (h.querySelector('.pv') || h); if (!p) return; var a = document.createElement('a'); a.dataset.slug = e; a.href = '#'; a.style.display = 'none'; p.appendChild(a); a.click(); a.remove(); scrollTo(0, 0); }

  function faire() {
    f = document.createElement('div'); f.className = 'mtl'; f.dataset.ms = MS; f.dataset.be = MS === '1' ? BE : ''; f.dataset.ec = EC; f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.tabIndex = -1; document.body.appendChild(f);
    /* pris avant tout le monde, sur window : le mot du jour (motdef.js) réagit à l'endroit touché, même recouvert par le menu */
    addEventListener('click', function (e) {
      if (!ouvert || !f.contains(e.target)) return; e.stopImmediatePropagation();
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; if (e.target.classList.contains('mtl-o')) return retour(); var t = e.target.closest('a,button'); if (!t || !f.contains(t)) return;
      if (t.dataset.l) { var b = nav.querySelector('.tb-l button[data-l="' + t.dataset.l + '"]'); if (b) b.click(); return setTimeout(function () { f.classList.add('mtl-fixe'); composer(); var o = q1('.mtl-g .on'); if (o) o.focus({ preventScroll: true }); }, 140); }
      e.preventDefault(); var c = t.classList;
      if (c.contains('mtl-x')) return fermer(true); if (c.contains('mtl-rt')) return retour(); if (t.dataset.k && MS === '3') t.dataset.r = t.dataset.k; else if (t.dataset.k) { f.classList.remove('mtl-fixe'); f.classList.add('mtl-vu'); return feuille(t.dataset.k); }
      if (c.contains('mtl-f')) { fermer(); var s = nav.querySelector('.hd-s2'); return s && s.click(); }
      if (t.dataset.e) { fermer(); return essai(t.dataset.e); }
      if (t.dataset.g) { fermer(); return som().aller(t.dataset.g); }
      var o = t.dataset.r ? lien('a[data-sec="' + t.dataset.r + '"]') : [].filter.call(src.querySelectorAll('a'), function (a) { return !a.dataset.sec && a.getAttribute('href') === t.getAttribute('href') && a.textContent.trim() === f._p[+t.dataset.i].textContent.trim(); })[0] || f._p[+t.dataset.i];
      if (o) o.click(); fermer();
    }, true);
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); return rub ? retour() : fermer(true); } if (e.key !== 'Tab') return;
      var l = [].filter.call(f.querySelectorAll('a,button'), function (x) { return !x.closest('[inert]'); }), d = l[0], z = l[l.length - 1], a = document.activeElement; if (e.shiftKey && (a === d || a === f || a.classList.contains('mtl-s'))) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && a === z) { e.preventDefault(); d.focus(); }
    });
    /* la page ne défile pas dessous */
    function tient(e) { var s = q1('.mtl-s'), z = rub ? s : f; if ((rub && !s.contains(e.target)) || z.scrollHeight <= z.clientHeight + 1) e.preventDefault(); }
    f.addEventListener('wheel', tient, { passive: false });
    f.addEventListener('touchmove', tient, { passive: false });
  }
  function ouvrir() {
    if (!f) faire(); clearTimeout(f._t); ouvert = true; rub = ''; f.classList.remove('mtl-fixe', 'mtl-vu'); f.style.display = 'flex'; composer(); encre(); f.scrollTop = 0; void f.offsetWidth; f.classList.add('on'); root.classList.add('mtl-ouv'); burger.setAttribute('aria-expanded', 'true'); f.focus({ preventScroll: true });
  }
  /* l'encre gagne les noms : la classe ne reste que le temps du geste, après quoi les lettres redeviennent de simples lettres */
  function encre() { clearTimeout(f._e); f.classList.remove('mtl-enc'); if (calme.matches || !window.CSS || !CSS.registerProperty) return; f.classList.add('mtl-enc'); f._e = setTimeout(function () { f.classList.remove('mtl-enc'); }, 2100); }
  function fermer(rendre) {
    if (!ouvert) return; ouvert = false; f.classList.remove('on'); root.classList.remove('mtl-ouv'); burger.setAttribute('aria-expanded', 'false'); f._t = setTimeout(function () { f.style.display = 'none'; }, calme.matches ? 0 : 420); if (rendre) burger.focus({ preventScroll: true });
  }
  root.classList.add('mtl-act');
  addEventListener('click', function (e) { if (!petit.matches || !e.target.closest || !e.target.closest('nav.tb .hd-b')) return; e.preventDefault(); e.stopImmediatePropagation(); ouvrir(); }, true);
  /* après un changement de langue, le menu d'origine change ses mots un peu plus tard : la feuille se relit dès qu'ils diffèrent */
  var rl = 0; new MutationObserver(function () { if (ouvert && !rl) rl = setTimeout(function () { rl = 0; if (ouvert && signe() !== f._s) { f.classList.add('mtl-fixe'); composer(); } }, 60); }).observe(src, { childList: true, subtree: true, characterData: true });
  setInterval(function () { if (ouvert && signe() !== f._s) { f.classList.add('mtl-fixe'); composer(); } }, 500);   /* un lien arrivé en retard */
  addEventListener('resize', function () { if (ouvert && !petit.matches) fermer(); });
})();
