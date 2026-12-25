/* The Art of Adornment · la une : « Entretiens », la carte des entretiens filmés, entre Maisons et Homo adornatus
   (demande de Laura-Rachel, 22 décembre 2026 ; design et œuvre choisis par elle le 23 décembre ; le 25, « Il faut l'appeler ENTRETIENS », à la place d'« Agora »).
   Un calque volant, comme tous les ajouts (parties.js, estFeuille), dans la grammaire des pages de rubrique (« l'œuvre en majesté », rubrique-page.js) :
   le mot en très grandes capitales couleur sable sur toute la largeur de la feuille, une œuvre de musée qui passe devant les lettres, le texte à côté, le cartel.
   L'œuvre : sept statuettes grecques de femmes drapées, réunies comme pour une conversation (Metropolitan Museum of Art, 253135, 247499, 247553, 251510, 247581, 249218 et 248166), dans le domaine public (accès libre).
   La carte mène à entretiens/ (page « bientôt », même composition). Aucun nom d'invité, aucune citation, aucune date tant que rien n'est tourné. Styles : entretiens.css.
   Refusés, à ne pas reprendre : les portraits, les fauteuils, la loupe, la pièce vide, les cartes de lettres seules, les bijoux en icônes, la broche à l'œil,
   les silhouettes dessinées, les tableaux sous un voile sombre, le sable d'or sur fond noir. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host) return;
  var host = B.host, D = 'entretiens/', VER = '3270', calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* o : le fichier de l'œuvre, sa largeur, sa hauteur ; ct : le cartel, en français puis en anglais */
  var R = { o: ['assemblee.webp', 1562, 1030], ct: [['Femmes drapées', 'terres cuites grecques, IVe-IIe\u00a0siècle av.\u00a0J.-C.'], ['Draped women', 'Greek terracottas, 4th–2nd\u00a0century\u00a0BCE']] };
  /* n : le mot en très grand, dans la langue du lecteur ; k puis s : une seule phrase, qui commence en titre (les espaces insécables gardent les groupes entiers) et finit en italique ; b : bientôt */
  var UI = {
    fr: { n: 'Entretiens', k: 'Les\u00a0acteurs et\u00a0les\u00a0penseurs du\u00a0marché\u00a0du\u00a0luxe', s: 'prennent la parole, devant la caméra.', b: 'Bientôt' },
    en: { n: 'Interviews', k: 'The\u00a0players and\u00a0the\u00a0thinkers of\u00a0the\u00a0luxury\u00a0market', s: 'speak on camera.', b: 'Coming soon' },
    it: { n: 'Interviste', k: 'I\u00a0protagonisti e\u00a0i\u00a0pensatori del\u00a0mercato\u00a0del\u00a0lusso', s: 'si raccontano davanti alla telecamera.', b: 'Prossimamente' },
    zh: { n: '影像访谈', k: '奢⁠侈⁠品市场的从⁠业⁠者与思⁠想⁠者', s: '在镜⁠头⁠前畅⁠谈。', b: '即将推出' }
  };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function sup(s) { return esc(s).replace(/\b([IVX]+)(er|e)\b/g, '$1<sup>$2</sup>'); }
  function carte(l) {
    var u = UI[l] || UI.en, c = R.ct[l === 'fr' ? 0 : 1], i = 0, o = R.o;
    return '<a class="iv-in" href="' + D + '" aria-label="' + esc(u.n + '. ' + u.k + ' ' + u.s + ' ' + u.b) + '"><i class="iv-z"></i>' +
      '<span class="iv-n" aria-hidden="true"><span class="iv-m"><span>' + u.n.toLocaleUpperCase('fr').split('').map(function (x) { return '<i style="--i:' + i++ + '">' + (x === ' ' ? '&nbsp;' : esc(x)) + '</i>'; }).join('') + '</span></span></span>' +
      '<span class="iv-p"><span class="iv-pi"><span class="iv-o"><img src="' + D + o[0] + '?v=' + VER + '" width="' + o[1] + '" height="' + o[2] + '" decoding="async" loading="lazy" alt="' + esc(c.join(', ')) + '"></span></span>' +
      '<span class="iv-px"><span class="iv-t">' + esc(u.k) + '</span><span class="iv-ph">' + esc(u.s) + '</span>' +
      '<span class="iv-k">' + esc(u.b) + '</span><span class="iv-c"><b>' + sup(c[0]) + '</b><br>' + sup(c[1]) + '</span></span></span></a>';
  }
  var io = null;
  function pose() {
    var hr = host.querySelector('.pv-ct > .pv-rs[data-rb="clients"]'); if (!hr) return;
    var l = B.lang(), e = host.querySelector('.pv-ct > .iv');
    if (e && e.dataset.l === l) return;
    if (!e) {
      e = document.createElement('div'); e.className = 'iv' + (calme || !window.IntersectionObserver ? ' fixe' : ''); hr.parentNode.insertBefore(e, hr);
      /* les lettres montent une à une et l'œuvre se pose quand la carte entre dans l'écran, une seule fois */
      if (!calme && window.IntersectionObserver) { io = new IntersectionObserver(function (x) { if (x[0].isIntersecting) { e.classList.add('vu'); io.disconnect(); } }, { rootMargin: '0px 0px -14% 0px' }); io.observe(e); }
    }
    var f = e.querySelector('.iv-in'), t = document.createElement('div'); t.innerHTML = carte(l); e.dataset.l = l; e.lang = l === 'zh' ? 'zh-Hans' : l;
    if (f) e.replaceChild(t.firstChild, f); else e.appendChild(t.firstChild);
    /* le mot est remesuré à chaque pose (changement de langue) et quand les caractères sont arrivés */
    larg = 0; suit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { larg = 0; suit(); });
  }
  /* --q : un centième de la largeur de la colonne (la une est agrandie par « zoom ») ; le mot tient exactement cette largeur ;
     au défilement l'œuvre avance un peu moins vite que son texte, comme sur les pages de rubrique. Rien ne retient jamais le défilement. */
  var larg = 0;
  function suit() {
    var e = host.querySelector('.iv > .iv-in'); if (!e) return; var r = e.getBoundingClientRect(), H = innerHeight; if (!r.width) return;
    var z = e.querySelector('.iv-z').getBoundingClientRect().width / 100 || 1, W = r.width / z;
    if (Math.abs(W - larg) > .5) {
      larg = W; e.style.setProperty('--q', (W / 100).toFixed(4) + 'px'); if (/^zh/.test(e.parentNode.lang)) return;   /* les quatre caractères chinois : entretiens.css */
      var s = e.querySelector('.iv-m > span'); s.style.fontSize = '100px'; var w = s.getBoundingClientRect().width / z; if (w) s.style.fontSize = (100 * W / w * .996).toFixed(2) + 'px'; else larg = 0;
    }
    if (calme || r.bottom < -200 || r.top > H + 200 || innerWidth <= 760) return;
    var c = Math.max(-1, Math.min(1, (r.top + r.height / 2 - H / 2) / H));
    e.querySelector('.iv-pi').style.transform = 'translateY(' + (c * 30).toFixed(1) + 'px)';
  }
  var f = 0; function plus() { if (!f) f = requestAnimationFrame(function () { f = 0; suit(); }); }
  addEventListener('scroll', plus, { passive: true }); addEventListener('resize', function () { larg = 0; plus(); });
  var a = 0; new MutationObserver(function () { if (!a) a = requestAnimationFrame(function () { a = 0; pose(); plus(); }); }).observe(host, { childList: true, subtree: true });
  pose();
})();
