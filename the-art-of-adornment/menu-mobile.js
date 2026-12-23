/* The Art of Adornment · le menu du téléphone (demande de Laura-Rachel, 23 décembre 2026 : « un design de menu beaucoup plus beau »).
   Une feuille qui prend tout l'écran, à la place de la liste sous l'en-tête. Deux propositions, inactives sans le paramètre :
   ?mt=1 l'affiche : les cinq rubriques en grandes capitales qui tiennent la largeur, un bijou passe devant chaque nom ;
   ?mt=2 le tableau : une peinture par rubrique, entière, sort de l'ombre au-dessus des noms (le pendant du menu de l'ordinateur).
   Les liens restent ceux du menu d'origine (.hd-m), que ce fichier relit à chaque ouverture : rien à tenir à jour ici. Styles : menu-mobile.css. */
(function () {
  'use strict';
  var B = window.TAOA, m = location.search.match(/[?&]mt=([12])(&|$)/), V = m && m[1]; if (!V || !B || !B.nav) return;
  var nav = B.nav, root = document.documentElement, burger = nav.querySelector('.hd-b'), src = nav.querySelector('.hd-m'); if (!burger || !src) return;
  var petit = matchMedia('(max-width:900px)'), calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var BJ = { heritage: 'v-fermail', diamonds: 'v-plume', markets: 'couronne', maisons: 'montre', clients: 'v-intaille' };
  var OR = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  var MET = ' · The Metropolitan Museum of Art, New York';
  var CR = {
    heritage: { fr: 'Franz Xaver Winterhalter, L’Impératrice Eugénie, 1854', en: 'Franz Xaver Winterhalter, The Empress Eugénie, 1854', it: 'Franz Xaver Winterhalter, L’imperatrice Eugenia, 1854', zh: '弗朗茨·克萨韦尔·温特哈尔特，《欧仁妮皇后》，1854年' },
    diamonds: { fr: 'Rembrandt, La Femme à l’œillet, début des années 1660', en: 'Rembrandt, Woman with a Pink, early 1660s', it: 'Rembrandt, Donna con garofano, primi anni 1660', zh: '伦勃朗，《持石竹花的女子》，1660年代初' },
    markets: { fr: 'Petrus Christus, Un orfèvre dans son atelier, 1449', en: 'Petrus Christus, A Goldsmith in his Shop, 1449', it: 'Petrus Christus, Un orafo nella sua bottega, 1449', zh: '彼得鲁斯·克里斯蒂，《作坊中的金匠》，1449年' },
    maisons: { fr: 'Charles Sprague Pearce, Le Joaillier arabe, vers 1882', en: 'Charles Sprague Pearce, The Arab Jeweler, ca. 1882', it: 'Charles Sprague Pearce, Il gioielliere arabo, 1882 circa', zh: '查尔斯·斯普拉格·皮尔斯，《阿拉伯珠宝匠》，约1882年' },
    clients: { fr: 'Jean-Auguste-Dominique Ingres, La Princesse de Broglie, 1851-1853', en: 'Jean Auguste Dominique Ingres, The Princesse de Broglie, 1851–53', it: 'Jean-Auguste-Dominique Ingres, La principessa di Broglie, 1851-1853', zh: '让-奥古斯特-多米尼克·安格尔，《布罗伊公主》，1851–1853年' }
  };
  var UI = { fr: ['Menu', 'Fermer le menu', 'Rechercher', 'Langue'], en: ['Menu', 'Close the menu', 'Search', 'Language'], it: ['Menu', 'Chiudi il menu', 'Cerca', 'Lingua'], zh: ['菜单', '关闭菜单', '搜索', '语言'] };
  var LG = [['en', 'EN'], ['fr', 'FR'], ['it', 'IT'], ['zh', '中文']];
  var f = null, ouvert = false, act = '', tour = 0;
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
    f.innerHTML = (V === '2' ? '<div class="mtl-tb" aria-hidden="true">' + OR.map(function (k) { return '<img data-k="' + k + '" src="menu/' + k + '.webp" alt="">'; }).join('') + '</div>' : '') +
      '<div class="mtl-h"><button type="button" class="mtl-x" aria-label="' + u[1] + '"><i></i><i></i></button><a class="mtl-l" href="./" aria-label="The Art of Adornment">' + (logo ? logo.outerHTML : 'The Art of Adornment') + '</a><button type="button" class="mtl-f" aria-label="' + u[2] + '">' + (loupe ? loupe.outerHTML : '') + '</button></div>' +
      '<nav class="mtl-r">' + OR.map(function (k, i) {
        var a = lien('a[data-sec="' + k + '"]'); if (!a) return ''; var n = a.textContent.trim();
        return V === '1' ? '<a class="mtl-n mtl-' + k + '" style="--i:' + i + '" data-k="' + k + '" href="' + esc(a.getAttribute('href')) + '" aria-label="' + esc(n) + '"><span class="mtl-m" aria-hidden="true"><span>' + esc(n.toLocaleUpperCase(l)) + '</span></span><img src="menu/b-' + BJ[k] + '.webp" alt=""></a>'
          : '<a class="mtl-n" style="--i:' + i + '" data-k="' + k + '" href="' + esc(a.getAttribute('href')) + '"><span>' + esc(n) + '</span></a>';
      }).join('') + '</nav>' +
      '<div class="mtl-b"><div class="mtl-e">' + refs.map(li).join('') + '</div><div class="mtl-p">' + pages.map(li).join('') + '</div>' +
      '<div class="mtl-g" role="group" aria-label="' + u[3] + '">' + LG.map(function (x) { return '<button type="button" data-l="' + x[0] + '"' + (x[0] === l ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + x[1] + '</button>'; }).join('') + '</div>' + (V === '2' ? '<p class="mtl-c"></p>' : '') + '</div>';
    f._p = petits; if (V === '2') montrer(act || ici() || OR[0]); tenir();
  }
  function ici() { var a = nav.querySelector('.hd-2 a.on[data-sec]'); return a ? a.dataset.sec : ''; }
  /* l'affiche : chaque nom tient exactement la largeur ; si l'écran est bas, tout se réduit ensemble */
  function tenir() {
    if (V !== '1' || !f) return; var r = f.querySelector('.mtl-r'), S = $('.mtl-m'); if (!r || !r.clientWidth) return;
    var W = r.clientWidth, mx = (lg() === 'zh' ? .21 : .27) * W, T = S.map(function (s) { var x = s.firstChild; x.style.fontSize = '100px'; return Math.min(mx, 100 * W / x.getBoundingClientRect().width * .995); });
    var h = T.reduce(function (a, b) { return a + b; }, 0) * .8, k = Math.min(1, (r.clientHeight - 14 * 4) / h);
    S.forEach(function (s, i) { s.firstChild.style.fontSize = (T[i] * k).toFixed(2) + 'px'; });
    f.style.setProperty('--gr', Math.min(1.25 * Math.max(1, W / 440), r.clientHeight / 400).toFixed(3));
  }
  function montrer(k) {
    act = k; $('.mtl-tb img').forEach(function (i) { i.classList.toggle('on', i.dataset.k === k); }); $('.mtl-n').forEach(function (a) { a.classList.toggle('on', a.dataset.k === k); });
    var c = f.querySelector('.mtl-c'); if (c) c.textContent = CR[k][lg()] + (lg() === 'zh' ? ' · 大都会艺术博物馆，纽约' : MET);
  }
  function lancer() { clearInterval(tour); if (V === '2' && !calme && ouvert) tour = setInterval(function () { if (!document.hidden) montrer(OR[(OR.indexOf(act) + 1) % OR.length]); }, 4200); }

  function faire() {
    f = document.createElement('div'); f.className = 'mtl mtl' + V; f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.tabIndex = -1; document.body.appendChild(f);
    /* pris avant tout le monde, sur window : le mot du jour (motdef.js) réagit à l'endroit touché, même recouvert par le menu */
    addEventListener('click', function (e) {
      if (!ouvert || !f.contains(e.target)) return; e.stopImmediatePropagation();
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; var t = e.target.closest('a,button'); if (!t) return;
      if (t.dataset.l) { var b = nav.querySelector('.tb-l button[data-l="' + t.dataset.l + '"]'); if (b) b.click(); return setTimeout(function () { f.classList.add('mtl-fixe'); composer(); var o = f.querySelector('.mtl-g .on'); if (o) o.focus({ preventScroll: true }); }, 140); }
      e.preventDefault();
      if (t.classList.contains('mtl-x')) return fermer(true);
      if (t.classList.contains('mtl-f')) { fermer(); var s = nav.querySelector('.hd-s2'); return s && s.click(); }
      var o = t.classList.contains('mtl-l') ? lien('a[data-front]') : t.dataset.k ? lien('a[data-sec="' + t.dataset.k + '"]') : f._p[+t.dataset.i];
      if (t.dataset.k && V === '2') montrer(t.dataset.k); if (o) o.click(); fermer();
    }, true);
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); return fermer(true); } if (e.key !== 'Tab') return;
      var l = $('a,button'), d = l[0], z = l[l.length - 1], a = document.activeElement; if (e.shiftKey && (a === d || a === f)) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && a === z) { e.preventDefault(); d.focus(); }
    });
    /* la page ne défile pas dessous */
    function tient(e) { if (f.scrollHeight <= f.clientHeight + 1) e.preventDefault(); }
    f.addEventListener('wheel', tient, { passive: false });
    f.addEventListener('touchmove', function (e) {
      tient(e); if (V !== '2') return; var t = e.touches[0], x = document.elementFromPoint(t.clientX, t.clientY), a = x && x.closest && x.closest('.mtl-n'); if (a && a.dataset.k !== act) { montrer(a.dataset.k); lancer(); }
    }, { passive: false });
    f.addEventListener('pointerover', function (e) { var a = e.target.closest('.mtl-n'); if (V === '2' && a && e.pointerType === 'mouse' && a.dataset.k !== act) { montrer(a.dataset.k); lancer(); } });
  }
  function ouvrir() {
    if (!f) faire(); clearTimeout(f._t); ouvert = true; act = ''; f.classList.remove('mtl-fixe'); f.style.display = 'flex'; composer(); f.scrollTop = 0; void f.offsetWidth; f.classList.add('on'); burger.setAttribute('aria-expanded', 'true'); f.focus({ preventScroll: true }); lancer();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(tenir);
  }
  function fermer(rendre) {
    if (!ouvert) return; ouvert = false; clearInterval(tour); f.classList.remove('on'); burger.setAttribute('aria-expanded', 'false'); f._t = setTimeout(function () { f.style.display = 'none'; }, calme ? 0 : 420); if (rendre) burger.focus({ preventScroll: true });
  }
  root.classList.add('mtl-act');
  addEventListener('click', function (e) { if (!petit.matches || !e.target.closest || !e.target.closest('nav.tb .hd-b')) return; e.preventDefault(); e.stopImmediatePropagation(); ouvrir(); }, true);
  addEventListener('resize', function () { if (!ouvert) return; if (!petit.matches) fermer(); else tenir(); });
  /* les images sont là avant qu'on ouvre */
  function pre() { OR.forEach(function (k) { new Image().src = 'menu/' + (V === '1' ? 'b-' + BJ[k] : k) + '.webp'; }); }
  if (petit.matches) { if (document.readyState === 'complete') setTimeout(pre, 1500); else addEventListener('load', function () { setTimeout(pre, 1500); }); }
})();
