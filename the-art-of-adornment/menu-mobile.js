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

  function composer() {
    var avant = rub, l = lg(), u = UI[l], logo = nav.querySelector('.hd-t svg.tt-p') || nav.querySelector('.hd-t svg.tt-c'), loupe = nav.querySelector('.hd-s2 svg');
    var petits = [].slice.call(src.querySelectorAll('a')).filter(function (a) { return !a.dataset.sec; });
    /* les deux ouvrages de référence ont la taille des rubriques ; la une et les pages de la revue sont au pied */
    function ref(a) { return a.classList.contains('tb-xm'); }
    function dit(n, p) { return '<b>' + esc(n.trim()) + '</b>' + (p ? '<small>' + esc(p) + '</small>' : ''); }
    function li(a, c, p) { return '<a' + (c ? ' class="' + c + '"' : '') + ' href="' + esc(a.getAttribute('href')) + '" data-i="' + petits.indexOf(a) + '">' + (c ? dit(a.textContent, p) : esc(a.textContent.trim())) + '</a>'; }
    rub = ''; f.classList.remove('mtl-s1'); f.lang = l === 'zh' ? 'zh-Hans' : l; f.setAttribute('aria-label', u[0]);
    f.innerHTML = '<div class="mtl-h"><button type="button" class="mtl-x" aria-label="' + u[1] + '"><i></i><i></i></button><a class="mtl-l" href="./" aria-label="The Art of Adornment">' + (logo ? logo.outerHTML : 'The Art of Adornment') + '</a><button type="button" class="mtl-f" aria-label="' + u[2] + '">' + (loupe ? loupe.outerHTML : '') + '</button></div>' +
      '<nav class="mtl-r">' + OR.map(function (k) {
        var a = lien('a[data-sec="' + k + '"]'); return a ? '<a class="mtl-n" data-k="' + k + '" aria-expanded="false" href="' + esc(a.getAttribute('href')) + '">' + dit(a.textContent, B.ph && B.ph(k, l)) + '</a>' : '';
      }).join('') + '</nav><div class="mtl-v"><nav class="mtl-w">' + petits.filter(ref).map(function (a, i) { return li(a, 'mtl-n' + (i ? '' : ' mtl-n1'), RF[l][i]); }).join('') + '</nav>' +
      '<div class="mtl-b"><div class="mtl-p">' + petits.filter(function (a) { return !ref(a); }).map(function (a) { return li(a); }).join('') + '</div>' +
      '<div class="mtl-g" role="group" aria-label="' + u[3] + '">' + LG.map(function (x) { return '<button type="button" data-l="' + x[0] + '" aria-label="' + x[2] + '" aria-pressed="' + (x[0] === l) + '"' + (x[0] === l ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="mtl-o"></div><section class="mtl-s" tabindex="-1" inert></section>';
    [].forEach.call(f.querySelectorAll('.mtl-n'), function (n, i) { n.style.setProperty('--i', i); });
    f._p = petits; f._s = signe(); essais(l); glisse(); if (avant) feuille(avant); /* la feuille ouverte le reste */
  }

  /* ---------- la feuille ---------- */
  function remplir(k) {
    var l = lg(), u = UI[l], a = lien('a[data-sec="' + k + '"]'), L = (ES[l] && ES[l].r[k]) || [], s = q1('.mtl-s');
    s.setAttribute('aria-label', a.textContent.trim());
    s.innerHTML = '<button type="button" class="mtl-rt"><svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M18 6H1M6 1 1 6l5 5"/></svg>' + u[0] + '</button><h2>' + esc(a.textContent.trim()) + '</h2><p class="mtl-ph">' + esc(B.ph ? B.ph(k, l) : '') + '</p>' +
      L.map(function (e) { return '<a class="mtl-t" href="#" data-e="' + esc(e[0]) + '"><b>' + esc(e[1]) + '</b><span>' + esc(e[2]) + '</span></a>'; }).join('') + '<a class="mtl-tt" href="' + esc(a.getAttribute('href')) + '" data-r="' + k + '">' + u[4] + '</a><i class="mtl-gn" aria-hidden="true" data-n="' + esc(a.textContent.trim()) + '"></i>';
    [].forEach.call(s.children, function (n, i) { n.style.setProperty('--j', i); });
  }
  function arriere(non) { ['.mtl-r', '.mtl-v', '.mtl-l', '.mtl-f'].forEach(function (q) { q1(q).toggleAttribute('inert', non); }); q1('.mtl-s').toggleAttribute('inert', !non); }
  function feuille(k) {
    var l = lg(); rub = k; remplir(k); q1('.mtl-s').scrollTop = 0; arriere(true); f.scrollTop = 0; f.classList.add('mtl-s1'); q1('.mtl-n[data-k="' + k + '"]').setAttribute('aria-expanded', 'true');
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
    f = document.createElement('div'); f.className = 'mtl'; f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.tabIndex = -1; document.body.appendChild(f);
    /* pris avant tout le monde, sur window : le mot du jour (motdef.js) réagit à l'endroit touché, même recouvert par le menu */
    addEventListener('click', function (e) {
      if (!ouvert || !f.contains(e.target)) return; e.stopImmediatePropagation();
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; if (e.target.classList.contains('mtl-o')) return retour(); var t = e.target.closest('a,button'); if (!t || !f.contains(t)) return;
      if (t.dataset.l) { var b = nav.querySelector('.tb-l button[data-l="' + t.dataset.l + '"]'); if (b) b.click(); return setTimeout(function () { f.classList.add('mtl-fixe'); composer(); var o = q1('.mtl-g .on'); if (o) o.focus({ preventScroll: true }); }, 140); }
      e.preventDefault(); var c = t.classList;
      if (c.contains('mtl-x')) return fermer(true); if (c.contains('mtl-rt')) return retour(); if (t.dataset.k) { f.classList.remove('mtl-fixe'); f.classList.add('mtl-vu'); return feuille(t.dataset.k); }
      if (c.contains('mtl-f')) { fermer(); var s = nav.querySelector('.hd-s2'); return s && s.click(); }
      if (t.dataset.e) { fermer(); return essai(t.dataset.e); }
      var o = c.contains('mtl-l') ? lien('a[data-front]') : t.dataset.r ? lien('a[data-sec="' + t.dataset.r + '"]') : [].filter.call(src.querySelectorAll('a'), function (a) { return !a.dataset.sec && a.getAttribute('href') === t.getAttribute('href') && a.textContent.trim() === f._p[+t.dataset.i].textContent.trim(); })[0] || f._p[+t.dataset.i];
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
  addEventListener('resize', function () { if (ouvert && !petit.matches) fermer(); });
})();
