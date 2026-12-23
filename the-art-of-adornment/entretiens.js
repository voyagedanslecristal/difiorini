/* The Art of Adornment · la une : la carte des entretiens filmés, entre Maisons et Homo adornatus (demande de Laura-Rachel, 22 décembre 2026).
   Un calque volant, comme tous les ajouts (parties.js, estFeuille). Rien ne s'affiche sans ?iv= tant qu'elle n'a pas choisi.
   Refusés, à ne pas reprendre : les portraits, les fauteuils, la loupe, la pièce vide, les quatre cartes de lettres du 22 décembre (guillemets géants,
   générique, deux mots géants, faisceau), les pierres et le bracelet, les silhouettes dessinées, les tableaux sous un voile sombre, le sable d'or sur
   fond noir, et les œuvres de musée devant le nom (23 décembre, 11 h 43 : « je préfère sans illustration, propose autre chose, plus pro. et propose
   d'autres titres »).
   Neuvième série : aucune image, la typographie du site seule, dans l'esprit de ce qu'elle a jugé « pro » ailleurs (l'en-tête de l'Encyclopédie,
   esprit BnF et INHA ; la ligne de Sélection ; le titre beige de l'Atlas).
   ?iv=a « Les Entretiens de la parure » : le bandeau, jumeau du titre « Atlas de la parure »
   (« Grands témoins » écarté : Sup de Luxe nomme ainsi ses conférences d'invités)
   ?iv=b « Orfèvres en la matière » : la notice de catalogue (rubriques et filets)
   ?iv=c « Questions de luxe » : la ligne de Sélection, puis la phrase en grand, dont les mots s'encrent l'un après l'autre
   ?iv=d « Les Connaisseurs » : les deux voix, acteurs et penseurs, en deux colonnes
   La carte mène à entretiens/ (page « bientôt »). Aucun nom d'invité, aucune citation tant que rien n'est tourné. Styles : entretiens.css. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]iv=([abcd])/) || [])[1] || '', B = window.TAOA; if (!V || !B || !B.host) return;
  var host = B.host, D = 'entretiens/';
  /* les titres à l'essai ; ?nt=<numéro> pose n'importe lequel sur n'importe quelle carte. Le titre reste en français dans toutes les langues, comme « Maisons ».
     Le second est le titre tel qu'il s'écrit (em : le petit mot en italique ; br : la coupe sur deux lignes, pour la notice seulement) */
  var T = [0,
    ['Les Entretiens de la parure', 'Les Entretiens <br><em>de la</em> parure'], ['Orfèvres en la matière', 'Orfèvres <br>en la matière'], ['Questions de luxe', 'Questions <br>de luxe'],
    ['Les Connaisseurs', 'Les <br>Connaisseurs'], ['Paroles d’orfèvres', 'Paroles <br>d’orfèvres'], ['La parole est au luxe', 'La parole <br>est au luxe'],
    ['Les Voix du luxe', 'Les Voix <br>du luxe'], ['Le Luxe en personne', 'Le Luxe <br>en personne'], ['Les Initiés', 'Les Initiés'], ['Les Éclaireurs', 'Les <br>Éclaireurs'],
    ['Mise au point', 'Mise <br>au point'], ['In extenso', 'In extenso'],
    /* 13 et suivants : un seul mot, court, le même dans toutes les langues (Laura-Rachel, 23 décembre, 12 h 22 : « un mot qu'on peut utiliser dans toutes les langues, comme vivavoce ») */
    ['Viva voce'], ['Dixit'], ['Agora'], ['Iris']];
  var NT = +(location.search.match(/[?&]nt=(\d+)/) || [])[1] || { a: 1, b: 2, c: 3, d: 4 }[V], NOM = T[NT] || T[1];
  var court = !NOM[1]; if (court) NOM = [NOM[0], NOM[0]]; if (V !== 'b') NOM = [NOM[0], NOM[1].replace('<br>', '')];
  /* k : la petite ligne ; s : la phrase ; g : la même, par groupes de sens qui ne se coupent pas (c) ; q : celle qui répond au titre « Questions de luxe » ; b : bientôt ; u : la série ; p : l'étiquette de la notice ; r : les rubriques de la notice (b) ; v : les deux voix (d) ; f : la phrase à côté de leur titre */
  var UI = {
    fr: { k: 'Entretiens filmés', s: 'Les acteurs et les penseurs du marché du luxe s’expriment devant la caméra.', b: 'Bientôt', u: 'Une série de The Art of Adornment', p: 'Nouvelle série',
      g: ['Les acteurs et les penseurs', 'du marché du luxe', 's’expriment', 'devant la caméra.'], q: ['Les acteurs et les penseurs', 'du marché', 'y répondent', 'devant la caméra.'],
      r: [['Sujet', 'Le marché du luxe'], ['Invités', 'Ses acteurs et ses penseurs'], ['Parution', 'Bientôt']],
      v: [['Les acteurs', 'Ceux qui font le marché du luxe.'], ['Les penseurs', 'Ceux qui le pensent.']], f: 'Acteurs et penseurs s’expriment devant la caméra.' },
    en: { k: 'Filmed interviews', s: 'The players and the thinkers of the luxury market speak on camera.', b: 'Coming soon', u: 'A series by The Art of Adornment', p: 'New series',
      g: ['The players and the thinkers', 'of the luxury market', 'speak on camera.'], q: ['The players and the thinkers', 'of the luxury market', 'answer on camera.'],
      r: [['Subject', 'The luxury market'], ['Guests', 'Its players and its thinkers'], ['Release', 'Coming soon']],
      v: [['The players', 'Those who make the luxury market.'], ['The thinkers', 'Those who make sense of it.']], f: 'Players and thinkers speak on camera.' },
    it: { k: 'Interviste filmate', s: 'I protagonisti e i pensatori del mercato del lusso si raccontano davanti alla telecamera.', b: 'Prossimamente', u: 'Una serie di The Art of Adornment', p: 'Nuova serie',
      g: ['I protagonisti e i pensatori', 'del mercato del lusso', 'si raccontano', 'davanti alla telecamera.'], q: ['I protagonisti e i pensatori', 'del mercato del lusso', 'rispondono', 'davanti alla telecamera.'],
      r: [['Tema', 'Il mercato del lusso'], ['Ospiti', 'I suoi protagonisti e i suoi pensatori'], ['Uscita', 'Prossimamente']],
      v: [['I protagonisti', 'Chi fa il mercato del lusso.'], ['I pensatori', 'Chi lo pensa.']], f: 'Protagonisti e pensatori si raccontano davanti alla telecamera.' },
    zh: { k: '影像访谈', s: '奢侈品市场的从业者与思想者，在镜头前畅谈。', b: '即将推出', u: 'The Art of Adornment 系列', p: '全新系列',
      g: ['奢侈品市场的', '从业者与思想者，', '在镜头前畅谈。'], q: ['奢侈品市场的', '从业者与思想者，', '在镜头前作答。'],
      r: [['主题', '奢侈品市场'], ['嘉宾', '它的从业者与思想者'], ['上线', '即将推出']],
      v: [['从业者', '造就奢侈品市场的人。'], ['思想者', '思考它的人。']], f: '从业者与思想者，在镜头前畅谈。' }
  };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  /* la phrase est dite : ses mots s'encrent l'un après l'autre quand la carte arrive (iv-at : en attente, retiré par arrive()) */
  var rang = 0;
  function dit(x, l) { return (l === 'zh' ? x.split('') : x.split(' ')).map(function (m) { return '<span class="iv-w" style="--n:' + (rang++) + '">' + esc(m) + '</span>'; }).join(l === 'zh' ? '' : ' '); }
  function carte(l) {
    rang = 0;
    var u = UI[l] || UI.en, t = '<span class="iv-t">' + NOM[1] + '</span>', k = '<span class="iv-l">' + esc(u.k) + '</span>', b = '<span class="iv-k">' + esc(u.b) + '</span>', h;
    if (V === 'a') h = '<span class="iv-e">' + k + b + '</span><span class="iv-h">' + t + '<span class="iv-ph">' + esc(u.s) + '</span></span>';
    else if (V === 'b') h = '<span class="iv-e">' + k + '<span class="iv-bx">' + esc(u.p) + '</span></span><span class="iv-g"><span class="iv-c1">' + t + '<span class="iv-u">' + esc(u.u) + '</span></span><span class="iv-c2">' +
      u.r.map(function (x, i) { return '<span class="iv-r"><span class="iv-rk">' + esc(x[0]) + '</span><span class="iv-rv' + (i === 2 ? ' iv-rg' : '') + '">' + esc(x[1]) + '</span></span>'; }).join('') + '</span></span>';
    else if (V === 'c') h = '<span class="iv-e">' + k + t + b + '</span><span class="iv-gd">' + (NT === 3 ? u.q : u.g).map(function (x) { return '<span>' + dit(x, l) + '</span>'; }).join(l === 'zh' ? '' : ' ') + '</span>';
    else h = '<span class="iv-e">' + k + b + '</span><span class="iv-h">' + t + '<span class="iv-ph">' + esc(u.f) + '</span></span><span class="iv-g">' + u.v.map(function (x) { return '<span class="iv-v"><span class="iv-rk">' + esc(x[0]) + '</span><span class="iv-vv">' + dit(x[1], l) + '</span></span>'; }).join('') + '</span>';
    return '<a class="iv-in" href="' + D + '" aria-label="' + esc(NOM[0] + ' : ' + u.k + '. ' + u.s + ' ' + u.b) + '"><i class="iv-z"></i>' + h + '</a>';
  }
  function pose() {
    var hr = host.querySelector('.pv-ct > .pv-rs[data-rb="clients"]'); if (!hr) return;
    var l = B.lang(), e = host.querySelector('.pv-ct > .iv');
    if (e && e.dataset.l === l) return;
    if (!e) { e = document.createElement('div'); e.className = 'iv iv-v' + V + (court ? ' iv-court' : ''); hr.parentNode.insertBefore(e, hr); }
    var f = e.querySelector('.iv-in'), t = document.createElement('div'); t.innerHTML = carte(l); e.dataset.l = l; e.lang = l === 'zh' ? 'zh-Hans' : l;
    if (f) e.replaceChild(t.firstChild, f); else e.appendChild(t.firstChild);
    if (!vu && dyn) { e.classList.add('iv-at'); guet.observe(e); }
    larg = 0; suit();
  }
  var vu = false, dyn = 'IntersectionObserver' in window && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var guet = dyn && new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { vu = true; guet.disconnect(); requestAnimationFrame(function () { x.target.classList.remove('iv-at'); }); } }); }, { threshold: .6 });
  /* --q : un centième de la largeur de la colonne (la une est agrandie par « zoom », et cqw y est compté deux fois) */
  var larg = 0;
  function suit() {
    var e = host.querySelector('.iv > .iv-in'); if (!e) return; var r = e.getBoundingClientRect(); if (!r.width) return;
    var z = e.querySelector('.iv-z').getBoundingClientRect().width / 100 || 1, W = r.width / z;
    if (Math.abs(W - larg) > .5) { larg = W; e.style.setProperty('--q', (W / 100).toFixed(4) + 'px');
      if (court && V === 'b') { var t = e.querySelector('.iv-t'), c = t.parentNode, st = getComputedStyle(c); t.style.cssText = 'display:inline-block;font-size:100px'; var w = t.getBoundingClientRect().width / z, d = c.clientWidth - parseFloat(st.paddingRight); t.style.cssText = ''; e.style.setProperty('--ft', Math.min(innerWidth <= 760 ? 74 : 94, 100 * d / w).toFixed(2) + 'px'); } }
  }
  var f = 0; function plus() { if (!f) f = requestAnimationFrame(function () { f = 0; suit(); }); }
  addEventListener('resize', plus); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { larg = 0; suit(); });
  var a = 0; new MutationObserver(function () { if (!a) a = requestAnimationFrame(function () { a = 0; pose(); plus(); }); }).observe(host, { childList: true, subtree: true });
  pose();
})();
