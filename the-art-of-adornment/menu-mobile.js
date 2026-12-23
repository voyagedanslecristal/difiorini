/* The Art of Adornment · le menu du téléphone, choisi par Laura-Rachel le 23 décembre 2026.
   Une feuille de lin qui prend tout l'écran : les cinq rubriques en grandes capitales qui tiennent la largeur, un bijou passe devant chaque nom.
   Les liens restent ceux du menu d'origine (.hd-m), que ce fichier relit à chaque ouverture : rien à tenir à jour ici. Styles : menu-mobile.css.
   Sans effet au-dessus de 900 px. ?mt=0 rend la liste d'origine. */
(function () {
  'use strict';
  var B = window.TAOA; if (/[?&]mt=0(&|$)/.test(location.search) || !B || !B.nav) return;
  var nav = B.nav, root = document.documentElement, burger = nav.querySelector('.hd-b'), src = nav.querySelector('.hd-m'); if (!burger || !src) return;
  var petit = matchMedia('(max-width:900px)'), calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var BJ = { heritage: 'v-fermail', diamonds: 'v-plume', markets: 'couronne', maisons: 'montre', clients: 'v-intaille' };
  var OR = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  var UI = { fr: ['Menu', 'Fermer le menu', 'Rechercher', 'Langue'], en: ['Menu', 'Close the menu', 'Search', 'Language'], it: ['Menu', 'Chiudi il menu', 'Cerca', 'Lingua'], zh: ['菜单', '关闭菜单', '搜索', '语言'] };
  var LG = [['en', 'EN'], ['fr', 'FR'], ['it', 'IT'], ['zh', '中文']];
  var f = null, ouvert = false;
  function $(q, r) { return [].slice.call((r || f).querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function lg() { var l = B.lang(); return UI[l] ? l : 'en'; }
  function lien(q) { return src.querySelector(q); }

  function composer() {
    var l = lg(), u = UI[l], logo = nav.querySelector('.hd-t svg.tt-p') || nav.querySelector('.hd-t svg.tt-c'), loupe = nav.querySelector('.hd-s2 svg');
    var petits = [].slice.call(src.querySelectorAll('a')).filter(function (a) { return !a.dataset.sec; });
    /* les deux ouvrages de référence d'abord, puis la une et les pages de la revue */
    var refs = petits.filter(function (a) { return a.classList.contains('tb-xm'); }), pages = petits.filter(function (a) { return !a.classList.contains('tb-xm'); });
    function li(a) { return '<a href="' + esc(a.getAttribute('href')) + '" data-i="' + petits.indexOf(a) + '">' + esc(a.textContent) + '</a>'; }
    f.lang = l === 'zh' ? 'zh-Hans' : l; f.setAttribute('aria-label', u[0]);
    f.innerHTML = '<div class="mtl-h"><button type="button" class="mtl-x" aria-label="' + u[1] + '"><i></i><i></i></button><a class="mtl-l" href="./" aria-label="The Art of Adornment">' + (logo ? logo.outerHTML : 'The Art of Adornment') + '</a><button type="button" class="mtl-f" aria-label="' + u[2] + '">' + (loupe ? loupe.outerHTML : '') + '</button></div>' +
      '<nav class="mtl-r">' + OR.map(function (k, i) {
        var a = lien('a[data-sec="' + k + '"]'); if (!a) return ''; var n = a.textContent.trim();
        return '<a class="mtl-n mtl-' + k + '" style="--i:' + i + '" data-k="' + k + '" href="' + esc(a.getAttribute('href')) + '" aria-label="' + esc(n) + '"><span class="mtl-m" aria-hidden="true"><span>' + esc(n.toLocaleUpperCase(l)) + '</span></span><img src="menu/b-' + BJ[k] + '.webp" alt=""></a>';
      }).join('') + '</nav>' +
      '<div class="mtl-b"><div class="mtl-e">' + refs.map(li).join('') + '</div><div class="mtl-p">' + pages.map(li).join('') + '</div>' +
      '<div class="mtl-g" role="group" aria-label="' + u[3] + '">' + LG.map(function (x) { return '<button type="button" data-l="' + x[0] + '"' + (x[0] === l ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + x[1] + '</button>'; }).join('') + '</div>' + '</div>';
    f._p = petits; tenir();
  }
  /* chaque nom tient exactement la largeur ; si l'écran est bas, tout se réduit ensemble */
  function tenir() {
    if (!f) return; var r = f.querySelector('.mtl-r'), S = $('.mtl-m'); if (!r || !r.clientWidth) return;
    var W = r.clientWidth, mx = (lg() === 'zh' ? .21 : .27) * W, T = S.map(function (s) { var x = s.firstChild; x.style.fontSize = '100px'; return Math.min(mx, 100 * W / x.getBoundingClientRect().width * .995); });
    var h = T.reduce(function (a, b) { return a + b; }, 0) * .8, k = Math.min(1, (r.clientHeight - 14 * 4) / h);
    S.forEach(function (s, i) { s.firstChild.style.fontSize = (T[i] * k).toFixed(2) + 'px'; });
    f.style.setProperty('--gr', Math.min(1.25 * Math.max(1, W / 440), r.clientHeight / 400).toFixed(3));
  }

  function faire() {
    f = document.createElement('div'); f.className = 'mtl'; f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.tabIndex = -1; document.body.appendChild(f);
    /* pris avant tout le monde, sur window : le mot du jour (motdef.js) réagit à l'endroit touché, même recouvert par le menu */
    addEventListener('click', function (e) {
      if (!ouvert || !f.contains(e.target)) return; e.stopImmediatePropagation();
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; var t = e.target.closest('a,button'); if (!t) return;
      if (t.dataset.l) { var b = nav.querySelector('.tb-l button[data-l="' + t.dataset.l + '"]'); if (b) b.click(); return setTimeout(function () { f.classList.add('mtl-fixe'); composer(); var o = f.querySelector('.mtl-g .on'); if (o) o.focus({ preventScroll: true }); }, 140); }
      e.preventDefault();
      if (t.classList.contains('mtl-x')) return fermer(true);
      if (t.classList.contains('mtl-f')) { fermer(); var s = nav.querySelector('.hd-s2'); return s && s.click(); }
      var o = t.classList.contains('mtl-l') ? lien('a[data-front]') : t.dataset.k ? lien('a[data-sec="' + t.dataset.k + '"]') : f._p[+t.dataset.i];
      if (o) o.click(); fermer();
    }, true);
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); return fermer(true); } if (e.key !== 'Tab') return;
      var l = $('a,button'), d = l[0], z = l[l.length - 1], a = document.activeElement; if (e.shiftKey && (a === d || a === f)) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && a === z) { e.preventDefault(); d.focus(); }
    });
    /* la page ne défile pas dessous */
    function tient(e) { if (f.scrollHeight <= f.clientHeight + 1) e.preventDefault(); }
    f.addEventListener('wheel', tient, { passive: false });
    f.addEventListener('touchmove', tient, { passive: false });
  }
  function ouvrir() {
    if (!f) faire(); clearTimeout(f._t); ouvert = true; f.classList.remove('mtl-fixe'); f.style.display = 'flex'; composer(); f.scrollTop = 0; void f.offsetWidth; f.classList.add('on'); burger.setAttribute('aria-expanded', 'true'); f.focus({ preventScroll: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(tenir);
  }
  function fermer(rendre) {
    if (!ouvert) return; ouvert = false; f.classList.remove('on'); burger.setAttribute('aria-expanded', 'false'); f._t = setTimeout(function () { f.style.display = 'none'; }, calme ? 0 : 420); if (rendre) burger.focus({ preventScroll: true });
  }
  root.classList.add('mtl-act');
  addEventListener('click', function (e) { if (!petit.matches || !e.target.closest || !e.target.closest('nav.tb .hd-b')) return; e.preventDefault(); e.stopImmediatePropagation(); ouvrir(); }, true);
  addEventListener('resize', function () { if (!ouvert) return; if (!petit.matches) fermer(); else tenir(); });
  /* les images sont là avant qu'on ouvre */
  function pre() { OR.forEach(function (k) { new Image().src = 'menu/b-' + BJ[k] + '.webp'; }); }
  if (petit.matches) { if (document.readyState === 'complete') setTimeout(pre, 1500); else addEventListener('load', function () { setTimeout(pre, 1500); }); }
})();
