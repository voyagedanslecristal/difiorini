/* The Art of Adornment · la une : la carte des entretiens filmés, entre Maisons et Homo adornatus (demande de Laura-Rachel, 22 décembre 2026).
   Un calque volant, comme tous les ajouts (parties.js, estFeuille). Rien ne s'affiche sans ?iv= tant qu'elle n'a pas choisi.
   Refusés, à ne pas reprendre : les portraits, les fauteuils, la loupe, la pièce vide, les cartes de lettres seules, les pierres et le bracelet, les silhouettes
   dessinées, les tableaux sous un voile sombre (« affreux »), le sable d'or sur fond noir (« super moche », 23 décembre : « propose autre chose de bien mieux,
   et adapté au site, et pro »).
   Huitième série : la grammaire du site, celle des pages de rubrique qu'elle a validées le même jour (« l'œuvre en majesté », rubrique-page.js) : le nom en très
   grandes capitales couleur sable sur toute la largeur de la feuille, une œuvre de musée en très grand qui passe devant les lettres, le texte à côté, le cartel.
   ?iv=a « Les regardeurs » (son titre) : une broche à l'œil cerclée de perles, début du XIXe siècle : un bijou qui regarde
   ?iv=b « De vive voix » : les lèvres de jaspe jaune d'une reine d'Égypte : la parole
   ?iv=c « Conversations » : la Galerie du Palais gravée par Abraham Bosse vers 1638 : on y converse entre les livres, les éventails et les dentelles
   Les trois œuvres sont au Metropolitan Museum of Art, dans le domaine public (accès libre). La carte mène à entretiens/ (page « bientôt »).
   Aucun nom d'invité, aucune citation tant que rien n'est tourné. Styles : entretiens.css. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]iv=([abcd])/) || [])[1] || '', B = window.TAOA; if (!V || !B || !B.host) return;
  var host = B.host, D = 'entretiens/', VER = '3220', calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* mot : le mot en très grand ; nom : le titre entier (il reste en français dans toutes les langues, comme « Maisons ») ;
     œuvre : fichier, largeur, hauteur, puis la boîte de l'objet seul dans l'image (sans son ombre) ; ct : le cartel, en français puis en anglais */
  var MODE = {
    a: { mot: 'Regardeurs', nom: 'Les regardeurs', o: ['idoles.webp', 1554, 918], ct: [['Idoles aux yeux', 'albâtre, Tell Brak, Syrie, vers\u00a03700-3500\u00a0av.\u00a0J.-C.'], ['Eye idols', 'alabaster, Tell Brak, Syria, ca.\u00a03700–3500\u00a0BCE']] },
    b: { mot: 'Regardeurs', nom: 'Les regardeurs', o: ['coupe.webp', 1595, 972], ct: [['Coupe à yeux', 'terre cuite à figures noires, Attique, vers\u00a0520\u00a0av.\u00a0J.-C.'], ['Eye-cup', 'black-figure terracotta, Attica, ca.\u00a0520\u00a0BCE']] },
    c: { mot: 'Regardeurs', nom: 'Les regardeurs', o: ['visiteurs.webp', 1400, 1221], ct: [['Étienne de Lavallée-Poussin', 'Spectateurs devant une cascade, détail, eau-forte, Rome,\u00a01764'], ['Étienne de Lavallée-Poussin', 'Group of People Looking at a Waterfall, detail, etching, Rome,\u00a01764']] },
    d: { mot: 'Regardeurs', nom: 'Les regardeurs', o: ['degas.webp', 1100, 1283], ct: [['Edgar Degas', 'Mary Cassatt au Louvre, la galerie étrusque, détail, eau-forte et aquatinte,\u00a01879-1880'], ['Edgar Degas', 'Mary Cassatt at the Louvre: The Etruscan Gallery, detail, etching and aquatint,\u00a01879–80']] }
  }[V];
  /* k : la petite ligne au-dessus du titre ; s : la phrase en italique ; b : bientôt */
  var UI = {
    fr: { s: 'Les acteurs et les penseurs du marché du luxe prennent la parole, devant la caméra.', k: 'Entretiens filmés', b: 'Bientôt' },
    en: { s: 'The players and the thinkers of the luxury market speak on camera.', k: 'Filmed interviews', b: 'Coming soon' },
    it: { s: 'I protagonisti e i pensatori del mercato del lusso si raccontano davanti alla telecamera.', k: 'Interviste filmate', b: 'Prossimamente' },
    zh: { s: '奢⁠侈⁠品市场的从⁠业⁠者与思⁠想⁠者，在镜⁠头⁠前畅⁠谈。', k: '影像访谈', b: '即将推出' }
  };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function sup(s) { return esc(s).replace(/\b([IVX]+)e\b/g, '$1<sup>e</sup>'); }
  function carte(l) {
    var u = UI[l] || UI.en, c = MODE.ct[l === 'fr' ? 0 : 1], i = 0, o = MODE.o;
    return '<a class="iv-in" href="' + D + '" aria-label="' + esc(MODE.nom + ' : ' + u.k + '. ' + u.s + ' ' + u.b) + '"><i class="iv-z"></i>' +
      '<span class="iv-n" aria-hidden="true"><span class="iv-m"><span>' + MODE.mot.toLocaleUpperCase('fr').split('').map(function (x) { return '<i style="--i:' + i++ + '">' + (x === ' ' ? '&nbsp;' : esc(x)) + '</i>'; }).join('') + '</span></span></span>' +
      '<span class="iv-p"><span class="iv-pi"><span class="iv-o"><img src="' + D + o[0] + '?v=' + VER + '" width="' + o[1] + '" height="' + o[2] + '" decoding="async" loading="lazy" alt="' + esc(c.join(', ')) + '"></span></span>' +
      '<span class="iv-px"><span class="iv-l">' + esc(u.k) + '</span><span class="iv-t">' + esc(MODE.nom) + '</span><span class="iv-ph">' + esc(u.s) + '</span>' +
      '<span class="iv-k">' + esc(u.b) + '</span><span class="iv-c"><b>' + sup(c[0]) + '</b><br>' + sup(c[1]) + '</span></span></span></a>';
  }
  var io = null;
  function pose() {
    var hr = host.querySelector('.pv-ct > .pv-rs[data-rb="clients"]'); if (!hr) return;
    var l = B.lang(), e = host.querySelector('.pv-ct > .iv');
    if (e && e.dataset.l === l) return;
    if (!e) {
      e = document.createElement('div'); e.className = 'iv iv-v' + V + (calme || !window.IntersectionObserver ? ' fixe' : ''); hr.parentNode.insertBefore(e, hr);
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
      larg = W; e.style.setProperty('--q', (W / 100).toFixed(4) + 'px');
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
