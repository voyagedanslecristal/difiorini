/* Le pied de page de la revue : « Un seul filet ».
   Laura-Rachel, le 24 décembre 2026, devant le ciel de Paris alors en ligne : « j'aime pas, finalement. Propose un autre design bien plus beau. »
   Son choix du 29 décembre 2026, en trois temps : « Les grands noms » (les cinq rubriques en grand, chacune avec sa phrase, puis une feuille plus claire : la grammaire
   du menu du téléphone), « Cinq colonnes alignées » (une seule grille, cinq listes rangées sous les cinq noms), « Un seul filet » (un filet fin et continu sous les cinq titres).
   Ses règles : fond clair ; aucune image ; aucun essai (« quand il y en aura plein ce sera fouilli ») ; compact ; les mentions légales en bas, jamais en colonne ;
   Contact est la page de la revue, rien ne la nomme elle (« il ne faut pas que ce soit ma pub »).
   Le 1er janvier 2027 : « non c'est super comme c'est actuellement, il faut juste ajouter la partie droits », puis « fais encore plus professionnel » et, sur trois finitions, « Comme les listes ».
   Au-dessus du filet d'encre, rien n'a bougé. La partie droits (MOTS.x) s'écrit comme les listes, ses titres sur un filet ; la ligne du copyright et les pages légales ferment la page.
   Le crédit du Met est à la page Crédits des images (feuillets.js), et nulle part dans le pied (« plus dissimulé »).
   Trois places :
   · la une, après #host ; le pied d'origine n'est masqué que lorsque celui-ci est construit ;
   · les pages de rubrique (« il faut le sommaire et le pied de page sur les pages dédiées aux rubriques aussi », 29 décembre) : il y prend la place de la ligne
     « Les autres rubriques », dont il tient le rôle ; la rubrique ouverte y est en rouge, comme dans la barre ;
   · une page à part (Index, mentions légales…) qui charge ce script : le pied se pose dans son <footer class="pp">, ou à la fin de la page.
   Dans la une, les mots viennent de la page partout où elle les écrit (rubriques, phrases, devise, « À la une », « Tous les essais ») ; MOTS dit le reste,
   et tout sur une page à part. Une rubrique ouvre sa page, comme dans la barre ; « Le Fil des âges », « Cabinet de curiosités » et « Voyage dans un tableau » mènent à leur
   place dans la une. Depuis une page à part, ces liens portent une ancre (#rubrique-maisons, #fil-des-ages, #tous-les-essais…) que ce script lit à l'arrivée dans la une.
   ?pp=0 rend le pied d'origine, qui reste aussi en place si ce script ne peut rien construire. Styles : pied.css.
   Le pied précédent (le ciel de Paris à l'heure réelle, en ligne du 23 au 29 décembre 2026) reste dans l'historique du dépôt. */
(function () {
  'use strict';
  if (/[?&]pp=0(&|$)/.test(location.search) || !window.MutationObserver) return;
  var root = document.documentElement, host = document.getElementById('host'), UNE = !!host && !!document.querySelector('nav.tb'), moi = document.currentScript;
  /* la racine de la revue : '' sur adornment.art ; la une la donne (TAOA_BASE), une page à part la lit dans l'adresse de ce script */
  var RV = window.TAOA_BASE != null ? window.TAOA_BASE : moi && moi.src ? new URL('.', moi.src).pathname.replace(/\/$/, '') : '';
  var OR = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], AN = 2026, DOM = 'adornment.art', ANC = { 'fil-des-ages': '.tf', 'cabinet-de-curiosites': '.vit', 'voyage-dans-un-tableau': '.vtb', 'a-quoi-sert-un-bijou': '.phr' };
  var LG = [['en', 'English'], ['fr', 'Français'], ['it', 'Italiano'], ['zh', '中文']], calme = matchMedia('(prefers-reduced-motion:reduce)');
  /* t : les six titres ; o : en regard ; p : hors-texte (31 décembre 2026 : « il faut que les titres soient les mêmes que dans le sommaire », donc ceux de sommaire.js) ; r : la revue ; c : contact ; v : votre compte ; l : la ligne légale ; d : la ligne du copyright ; x : la partie droits (d'abord son titre entier, la loi, la demande d'autorisation, son titre court ; puis trois titres et leurs textes) ; n, m : noms des deux navigations ;
     k : les rubriques, ph : leurs phrases (celles de lecture.js), dv : la devise. Dans la une, k, ph, dv et les deux premiers mots de r sont relus dans la page.
     Anglais, italien et chinois de t, o, c, l, d, x, n, m : traductions de Claude, à relire. */
  var MOTS = {
    fr: { t: ['En regard', 'Hors-texte', 'La revue', 'Langues', 'Contact', 'Votre compte'], o: ['Le Fil des âges', 'Lexique des pierres', 'Atlas de la parure', 'Entretiens', 'À quoi sert un bijou\u00a0?'], p: ['Voyage dans un tableau', 'Cabinet de curiosités', 'Encyclopédie'], r: ['À la une', 'Tous les essais', 'À propos', 'Index'], c: ['Rédaction', 'Presse et médias'], v: ['Se connecter', 'S’abonner'],
      l: ['Mentions légales', 'Confidentialité', 'Crédits des images', 'Haut de page'], d: '© {a} The Art of Adornment, écrit à Paris. Tous droits réservés.',
      x: [['Droits et autorisations', 'Code de la propriété intellectuelle, articles L.\u00a0111-1 et\u00a0suivants', 'Demander une autorisation', 'Droits'],
        ['Les textes', 'Les essais, les notices et les définitions, leurs titres et leurs traductions sont protégés par le droit d’auteur. Toute reproduction, représentation ou adaptation, intégrale ou partielle, est soumise à autorisation écrite.'],
        ['Les contenus', 'La composition des pages, les ouvrages de référence, les créations visuelles et le code source relèvent de la même protection. Les\u00a0œuvres d’art reproduites font l’objet de crédits et de licences distincts.'],
        ['Les idées', 'Toute citation, toute reprise d’une thèse, d’une analyse ou d’un concept éditorial mentionne la revue, l’essai et son adresse. Les\u00a0droits relatifs à la fouille de textes et de\u00a0données, notamment pour l’entraînement de systèmes d’intelligence artificielle, sont expressément réservés.']], n: 'Plan de la revue', m: 'Informations légales',
      k: ['Héritage vivant', 'Gemmes', 'Marchés', 'Maisons', 'Homo adornatus'], dv: 'Réflexions sur le premier des arts & le marché du luxe',
      ph: ['Des œuvres que l’on garde, et qui nous regardent.', 'Les profondeurs de la terre, ramenées à la lumière.', 'Ce que vaut la beauté, une fois pesée.', 'L’art de guider une Maison à travers le temps.', 'Ce que le corps confie au bijou.'] },
    en: { t: ['Alongside', 'Plates', 'The review', 'Languages', 'Contact', 'Your account'], o: ['The Thread of Ages', 'Lexicon of Stones', 'Atlas of Adornment', 'Interviews', 'What Is a Jewel For?'], p: ['Into a Painting', 'Cabinet of Curiosities', 'Encyclopaedia'], r: ['Front page', 'All essays', 'About', 'Index'], c: ['Editorial', 'Press and media'], v: ['Sign in', 'Subscribe'],
      l: ['Legal notice', 'Privacy', 'Image credits', 'Back to top'], d: '© {a} The Art of Adornment, written in Paris. All rights reserved.',
      x: [['Rights &amp; permissions', 'French Intellectual Property Code, articles\u00a0L.\u00a0111-1 et\u00a0seq.', 'Request permission', 'Rights'],
        ['The texts', 'The essays, the notes and the definitions, their titles and their translations are protected by copyright. Any reproduction, communication or adaptation, in whole or in part, requires written permission.'],
        ['The contents', 'The page design, the reference works, the visual creations and the source code enjoy the same protection. The works of art reproduced carry their own credits and licences.'],
        ['The ideas', 'Any quotation, and any use of an argument, an analysis or an editorial concept, cites the review, the essay and its address. All rights relating to text and data mining, and in particular to the training of artificial intelligence systems, are expressly reserved.']], n: 'Map of the review', m: 'Legal information',
      k: ['Living Heritage', 'Gems', 'Markets', 'Maisons', 'Homo adornatus'], dv: 'Thoughts on the first of the arts & the luxury market',
      ph: ['Works that we keep, and that keep watch over us.', 'The depths of the earth, brought back to the light.', 'What beauty is worth, once it has been weighed.', 'The art of guiding a Maison through time.', 'What the body confides to the jewel.'] },
    it: { t: ['A fronte', 'Fuori testo', 'La rivista', 'Lingue', 'Contatti', 'Il tuo account'], o: ['Il filo delle età', 'Lessico delle pietre', 'Atlante dell’ornamento', 'Interviste', 'A che serve un gioiello?'], p: ['Viaggio in un quadro', 'Gabinetto delle curiosità', 'Enciclopedia'], r: ['Prima pagina', 'Tutti i saggi', 'Profilo', 'Indice'], c: ['Redazione', 'Stampa e media'], v: ['Accedi', 'Abbonati'],
      l: ['Note legali', 'Privacy', 'Crediti delle immagini', 'Torna su'], d: '© {a} The Art of Adornment, scritto a Parigi. Tutti i diritti riservati.',
      x: [['Diritti e autorizzazioni', 'Codice francese della proprietà intellettuale, articoli\u00a0L.\u00a0111-1 e\u00a0seguenti', 'Chiedere un’autorizzazione', 'Diritti'],
        ['I testi', 'I saggi, le schede, le definizioni, i loro titoli e le loro traduzioni sono protetti dal diritto d’autore. Ogni riproduzione, comunicazione o adattamento, anche parziale, è soggetto ad autorizzazione scritta.'],
        ['I contenuti', 'La composizione delle pagine, le opere di consultazione, le creazioni visive e il codice sorgente godono della stessa protezione. Le opere d’arte riprodotte hanno crediti e licenze propri.'],
        ['Le idee', 'Ogni citazione, ogni ripresa di una tesi, di un’analisi o di un concetto editoriale indica la rivista, il saggio e il suo indirizzo. I\u00a0diritti relativi all’estrazione di testo e di dati, in particolare per l’addestramento di sistemi di intelligenza artificiale, sono espressamente riservati.']], n: 'Mappa della rivista', m: 'Informazioni legali',
      k: ['Patrimonio vivente', 'Gemme', 'Mercati', 'Maison', 'Homo adornatus'], dv: 'Riflessioni sulla prima delle arti & sul mercato del lusso',
      ph: ['Opere che custodiamo, e che ci guardano.', 'Le profondità della terra, riportate alla luce.', 'Quanto vale la bellezza, una volta pesata.', 'L’arte di guidare una Maison attraverso il tempo.', 'Ciò che il corpo confida al gioiello.'] },
    zh: { t: ['对页', '插页', '本刊', '语言', '联系', '我的账户'], o: ['时光之线', '宝石词汇', '装饰地图集', '影像访谈', '珠宝何用？'], p: ['走进一幅画', '珍奇柜', '百科'], r: ['头版', '全部文章', '简介', '索引'], c: ['编辑部', '媒体'], v: ['登录', '订阅'],
      l: ['法律声明', '隐私', '图片来源', '回到顶部'], d: '© {a} The Art of Adornment，写于巴黎。版权所有。',
      x: [['权利与许可', '法国《知识产权法典》第L.\u00a0111-1条及后续条款', '申请许可', '权利'],
        ['文字', '本刊的文章、词条与释义，连同其标题与译文，均受著作权保护。任何全部或部分的复制、传播或改编，均须取得书面许可。'],
        ['内容', '版面设计、参考工具、视觉创作与源代码受同等保护。所载艺术作品另有其来源说明与许可条款。'],
        ['观点', '凡引用本刊，或援用其论点、分析与编辑理念，须注明刊名、文章标题与网址。与文本和数据挖掘有关的权利，包括用于训练人工智能的权利，均予明确保留。']], n: '本刊导览', m: '法律信息',
      k: ['活态传承', '宝石', '市场', '世家', '人与饰'], dv: '关于最初的艺术与奢侈品市场的随想',
      ph: ['我们守护的作品，也在凝视我们。', '大地深处，重见光明。', '美，一经称量，价值几何。', '引领世家穿越时间的艺术。', '身体向珠宝倾诉的一切。'] }
  };
  var U = null, R = null, sU = '', sR = '', lv = '', nv = '', ta = 0, to = 0, ra = 0, obs = null, venu = false;
  function q(s, r) { return (r || document).querySelector(s); }
  function $(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function pur(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function T() { return window.TAOA || {}; }
  function lg() {
    var t = T(), l = t.lang && t.lang();
    if (!l && !UNE) { l = (root.lang || '').slice(0, 2).toLowerCase(); if (!MOTS[l]) { try { l = localStorage.getItem('taoa-lang') || ''; } catch (e) {} } if (!MOTS[l]) l = (navigator.language || '').slice(0, 2).toLowerCase(); }
    return MOTS[l] ? l : UNE ? 'fr' : 'en';
  }
  function marque(v) { if (root.classList.contains('pp-on') !== v) root.classList.toggle('pp-on', v); }

  /* ───────── les mots : ceux de MOTS, et ceux que la une écrit déjà ───────── */
  function noms() { var n = {}; $('nav.tb .hd-2 a[data-sec]').forEach(function (a) { n[a.dataset.sec] = pur(a.textContent); }); return n; }
  function lire(l) {
    var m = MOTS[l], w = { n: m.k.slice(), ph: m.ph, dv: m.dv, une: m.r[0], tous: m.r[1] }; if (!UNE) return w;
    var t = T(), n = noms(), a = q('nav .tt-a'), f = q('nav.tb .hd-2 a[data-front]'), al = q('.pv-ft a[data-lc-all]', host), dv;
    w.n = OR.map(function (k, i) { return n[k] || m.k[i]; }); if (t.ph) w.ph = OR.map(function (k, i) { return t.ph(k, l) || m.ph[i]; });
    /* la devise telle que la couverture la compose, avec son esperluette ; sinon celle de la barre */
    if (a && q('.a1', a) && q('.a2', a)) dv = pur(q('.a1', a).textContent) + ' & ' + pur(q('.a2', a).textContent); else dv = pur(((q('nav.tb .hd-g') || {}).textContent || '').replace(/[{}]/g, ''));
    if (dv) w.dv = dv.charAt(0).toUpperCase() + dv.slice(1);
    if (f && pur(f.textContent)) w.une = pur(f.textContent); if (al && pur(al.textContent)) w.tous = pur(al.textContent);
    return w;
  }
  /* la phrase d'une rubrique tient sur deux lignes : coupée après la virgule la plus proche du milieu ; sans virgule, à l'espace le plus proche du milieu qui ne suit pas un petit mot */
  function coupe(s) {
    s = pur(s); var m = s.length / 2, ou = -1, d = 1e9, re = /[,，]/g, x, i, w = 0;
    while ((x = re.exec(s))) if (x.index < s.length - 2 && Math.abs(x.index + 1 - m) < d) { d = Math.abs(x.index + 1 - m); ou = x.index + 1; }
    if (ou < 0) for (i = 0; i < s.length; i++) if (s.charAt(i) === ' ') { if (i - w > 3 && Math.abs(i - m) < d) { d = Math.abs(i - m); ou = i; } w = i + 1; }
    return ou < 0 ? esc(s) : esc(s.slice(0, ou).trim()) + (/\s/.test(s.charAt(ou)) ? ' ' : '') + '<br>' + esc(s.slice(ou).trim());
  }

  /* ───────── le pied ─────────
     Aucune balise <nav> ici : à chaque montage, perspectives.js (night) écrit une couleur claire, en ligne, sur tous les liens des <nav> de la page ; le rôle est donné par role="navigation".
     Chaque lien porte une vraie adresse ; dans la une, le geste est repris par clic(). Sur une page à part, le lien de cette page est marqué. */
  function lien(x) { var ici = !UNE && x[0].charAt(0) === '/' && x[0].indexOf('#') < 0 && x[0].replace(/\/$/, '') === location.pathname.replace(/\/(index\.html)?$/, ''); return '<a href="' + esc(x[0]) + '"' + (x[2] || '') + (ici ? ' class="on" aria-current="page"' : '') + '>' + esc(x[1]) + '</a>'; }
  function compose(l, ici, w) {
    var m = MOTS[l], an = new Date().getFullYear(), une = RV + '/', ad = ['editorial@' + DOM, 'press@' + DOM];
    var listes = [
      [[une + '#fil-des-ages', m.o[0], ' data-b=".tf"'], [RV + '/lexique/pierres/', m.o[1]], [RV + '/atlas-de-la-parure/', m.o[2]], [RV + '/entretiens/', m.o[3]], [une + '#a-quoi-sert-un-bijou', m.o[4], ' data-b=".phr"']],
      [[une + '#voyage-dans-un-tableau', m.p[0], ' data-b=".vtb"'], [une + '#cabinet-de-curiosites', m.p[1], ' data-b=".vit"'], [RV + '/lexique/#encyclopedie', m.p[2]]],
      [[une, w.une, ' data-a="une"'], [une + '#tous-les-essais', w.tous, ' data-a="tous"'], [RV + '/index/', m.r[3]], [RV + '/a-propos/', m.r[2]]],
      LG.map(function (x) { return ['#', x[1], ' data-l="' + x[0] + '" lang="' + (x[0] === 'zh' ? 'zh-Hans' : x[0]) + '"' + (x[0] === l ? ' class="on" aria-current="true"' : '')]; })
    ];
    /* les doubles invisibles : ils donnent à chaque colonne la mesure de son nom */
    var mesures = OR.map(function (k, i) {
      return '<span class="pp-z pp-c' + (i + 1) + '" aria-hidden="true">' + esc(w.n[i]) + '</span>';
    }).join('');
    var haut = OR.map(function (k, i) { return '<a class="pp-r pp-r' + (i + 1) + (k === ici ? ' on' : '') + '" href="' + esc(une + '#rubrique-' + k) + '" data-k="' + k + '"' + (k === ici ? ' aria-current="page"' : '') + '><b>' + esc(w.n[i]) + '</b><i>' + coupe(w.ph[i]) + '</i></a>'; }).join('');
    var bas = listes.map(function (c, i) { return '<div class="pp-k pp-k' + (i + 1) + '"><p class="pp-h">' + m.t[i] + '</p>' + c.map(lien).join('') + '</div>'; }).join('') +
      /* les deux adresses de la revue, celles de sa page Contact */
      '<div class="pp-k pp-k5"><p class="pp-h">' + lien([RV + '/contact/', m.t[4]]) + '</p>' + ad.map(function (x, i) { return '<a href="mailto:' + x + '"><i>' + m.c[i] + '</i>' + x + '</a>'; }).join('') + '</div>' +
      /* la future partie abonnés (1er janvier 2027) : tant qu'elle n'est pas ouverte, tout mène à sa page d'attente, votre-compte/ */
      '<div class="pp-k pp-k6"><p class="pp-h">' + lien([RV + '/votre-compte/', m.t[5]]) + '</p>' + m.v.map(function (x) { return lien([RV + '/votre-compte/', x]); }).join('') + '</div>';
    return '<div class="pp-w"><div class="pp-t"><a class="pp-nm" href="' + esc(une) + '" data-a="une" aria-label="The Art of Adornment">The Art <em>of</em> Adornment</a>' + (w.dv ? '<i class="pp-dv">' + esc(w.dv) + '</i>' : '') + '</div></div>' +
      '<div class="pp-q" role="navigation" aria-label="' + m.n + '">' + mesures + haut + '<span class="pp-fe" aria-hidden="true"></span><div class="pp-ks">' + bas + '</div></div>' +
      '<div class="pp-b"><div class="pp-w"><div class="pp-c">' +
      /* la partie droits : son titre (le mot seul, en petites capitales, quand elle tient en quatre colonnes ; en entier dans une fenêtre étroite et sur téléphone), la loi, la demande d'autorisation, puis les textes, les contenus, les idées */
      '<div class="pp-d"><div class="pp-d0"><p class="pp-dn">' + '<b>' + m.x[0][3] + '</b><span>' + m.x[0][0] + '</span>' + '</p><div class="pp-ds"><i>' + m.x[0][1].replace(/L\.\u00a0[\d-]+/, '<span class="pp-nb">$&</span>') + '</i>' + lien([RV + '/mentions-legales/#autorisation', m.x[0][2]]) + '</div></div>' +
      m.x.slice(1).map(function (x) { return '<div><p class="pp-dh">' + x[0] + '</p><p class="pp-dx">' + x[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="pp-cr"><i>' + m.d.replace('{a}', an > AN ? AN + '–' + an : AN) + '</i><div class="pp-ml" role="navigation" aria-label="' + m.m + '">' +
      lien([RV + '/mentions-legales/', m.l[0]]) + lien([RV + '/confidentialite/', m.l[1]]) + lien([RV + '/credits/', m.l[2]]) + lien(['#', m.l[3] + ' ↑', ' class="pp-hp" data-a="haut"']) +
      '</div></div></div></div></div>';
  }
  function neuf(f) { f = f || document.createElement('footer'); f.classList.add('pp'); f.addEventListener('click', clic); return f; }

  /* ───────── la composition : cinq colonnes si elles tiennent, sinon les noms l'un sous l'autre ─────────
     Les cinq noms se répartissent d'un bord à l'autre ; les cinq listes aussi, chacune à sa propre mesure, avec le même blanc entre elles (31 décembre 2026 : rangées sous les noms,
     elles laissaient « un très grand espace entre ouvrages et parcours »). Il faut toujours 40 px au moins entre deux noms, 30 entre deux listes, et chaque phrase en deux lignes : coupée à sa virgule, sinon partagée d'elle-même,
     sinon un demi-point plus petite, jusqu'à 15,5 px ; à défaut, trois lignes. Si rien ne passe avec les marges de la barre du haut, on essaie des marges de 40 px (.pp-s).
     Le calcul se refait à chaque largeur, chaque langue, et quand les caractères sont chargés. */
  function large(e) { var g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect().width; }
  function lignes(e) { var h = parseFloat(getComputedStyle(e).lineHeight); return h ? Math.round(e.getBoundingClientRect().height / h) : 1; }
  function colonnes(f) {
    var z = $('.pp-z', f), i;
    for (i = 0; i < z.length - 1; i++) if (z[i + 1].getBoundingClientRect().left + 2 - z[i].getBoundingClientRect().right < 40) return false;
    var s = 0, g = q('.pp-ks', f); $('.pp-k', g).forEach(function (k) { s += k.getBoundingClientRect().width; });
    return s + 5 * 30 <= g.getBoundingClientRect().width;
  }
  function phrases(f, max) {
    var ok = true;
    $('.pp-r i', f).forEach(function (e) { e.classList.remove('pp-l'); if (lignes(e) > 2) { e.classList.add('pp-l'); if (lignes(e) > max) ok = false; } });
    return ok;
  }
  function tient(f) {
    var C = [17, 16.5, 16, 15.5], N = [], s, c, n;
    function mets(x) { f.classList.toggle('pp-s', !!x[0]); }
    f.classList.remove('pp-s'); f.style.removeProperty('--pf');
    var serre = parseFloat(getComputedStyle(q('.pp-w', f)).paddingLeft) > 44;
    for (s = 0; s < (serre ? 2 : 1); s++) { mets([s]); if (colonnes(f)) N.push([s]); }
    for (s = 0; s < 2; s++) {
      for (c = 0; c < C.length; c++) for (n = 0; n < N.length; n++) if (N[n][0] === s) { mets(N[n]); f.style.setProperty('--pf', C[c] + 'px'); if (phrases(f, 2)) return true; }
      for (n = 0; n < N.length; n++) if (N[n][0] === s) { mets(N[n]); f.style.setProperty('--pf', '16px'); if (phrases(f, 3)) return true; }
    }
    return false;
  }
  function regle(f) {
    if (!f || f.hidden || !f.firstChild || !f.getBoundingClientRect().width) return;
    f.classList.remove('pp-m');
    if (innerWidth > 760 && tient(f)) aligne(f); else { f.classList.add('pp-m', 'pp-de'); f.classList.remove('pp-s'); f.style.removeProperty('--pf'); $('.pp-r i', f).forEach(function (e) { e.classList.remove('pp-l'); }); }
  }
  /* la partie droits : ses quatre titres à l'aplomb des listes (En regard, Hors-texte, à mi-chemin, Contact). Trop étroite, elle passe sur trois colonnes, son titre au-dessus (.pp-de). */
  function aligne(f) {
    var g = q('.pp-ks', f).getBoundingClientRect().left, a = q('.pp-k2', f).getBoundingClientRect().left - g, b = (q('.pp-k5', f).getBoundingClientRect().left - g - a) / 2;
    f.classList.remove('pp-de'); f.classList.toggle('pp-de', b < 262 || large(q('.pp-dn', f)) + 22 > a); f.style.setProperty('--da', a.toFixed(2) + 'px'); f.style.setProperty('--db', b.toFixed(2) + 'px');
  }
  /* les marges de la barre du haut : le pied de la une s'aligne sur elle à toutes les largeurs (celui d'une page de rubrique les reçoit de cette page) */
  function cale() {
    ra = 0; if (U && UNE) { var n = q('nav.tb'), h = n ? getComputedStyle(n).getPropertyValue('--hx').trim() : ''; if (h) { U.style.setProperty('--hx', h); document.documentElement.style.setProperty('--pp-hx', h); /* la légende du cabinet s'aligne dessus */ } else U.style.removeProperty('--hx'); }
    regle(U); regle(R);
  }
  function recale() { if (!ra) ra = requestAnimationFrame(cale); }

  function poser() {
    var l = lg(), lang = l === 'zh' ? 'zh-Hans' : l, w, s;
    /* une page à part : le pied dans son <footer class="pp">, sinon à la fin de la page */
    if (!UNE) {
      if (!U) { U = neuf(q('footer.pp')); U.classList.add('pp-seul'); if (!U.parentNode) document.body.appendChild(U); }
      w = lire(l); s = JSON.stringify([l, w]); if (s !== sU) { sU = s; U.lang = lang; U.innerHTML = compose(l, '', w); }
      return cale();
    }
    var n = noms(), pret = OR.every(function (k) { return n[k]; }), ns = pret ? OR.map(function (k) { return n[k]; }).join('|') : '', rp = q('.rp');
    if (rp && !obs) { obs = new MutationObserver(veille); obs.observe(rp, { childList: true, attributes: true, attributeFilter: ['class', 'data-rb'] }); }
    /* la langue vient de changer, mais la barre n'a pas encore récrit ses rubriques : on l'attend un instant, pour ne jamais mêler deux langues */
    if (pret && lv && l !== lv && ns === nv && (ta = ta || Date.now()) > Date.now() - 2500) { setTimeout(veille, 200); return; }
    if (pret) { ta = 0; lv = l; nv = ns; w = lire(l); }
    /* la une */
    if (pret && q('.pv-ft', host) && root.classList.contains('nv-une')) {
      if (!U) { U = neuf(); host.parentNode.insertBefore(U, host.nextSibling); }
      s = JSON.stringify([l, w]); if (s !== sU) { sU = s; U.lang = lang; U.innerHTML = compose(l, '', w); }
      U.hidden = false; marque(true); if (!venu) { venu = true; setTimeout(arrive, 0); }
    } else { if (U) U.hidden = true; marque(false); }
    /* la page de rubrique : le pied en est le dernier élément, remis à sa place chaque fois qu'elle se recompose */
    if (rp) {
      if (pret && rp.classList.contains('open') && q('.rp-in', rp)) {
        var ici = rp.dataset.rb || ''; if (!R) R = neuf();
        s = JSON.stringify([l, ici, w]); if (s !== sR) { sR = s; R.lang = lang; R.innerHTML = compose(l, ici, w); }
        if (rp.lastElementChild !== R) rp.appendChild(R);
        if (!rp.classList.contains('rp-pp')) rp.classList.add('rp-pp');
      } else if (rp.classList.contains('rp-pp') && !rp.classList.contains('open')) rp.classList.remove('rp-pp');
    }
    cale();
  }

  /* ───────── les gestes ───────── */
  /* le but est relu à chaque image : les blocs traversés prennent leur hauteur en route ; le moindre geste rend la main (comme le trait de gauche, fil.js) */
  function aller(e) {
    var a = scrollY, t0 = performance.now(), D = calme.matches ? 1 : 1300, fini = false, ro, S = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    function but() { return e ? (window.TAOA_HAUT ? TAOA_HAUT(e) : e.getBoundingClientRect().top) - 60 : -scrollY; }
    function stop() { fini = true; S.forEach(function (k) { removeEventListener(k, stop); }); if (ro) ro.disconnect(); } S.forEach(function (k) { addEventListener(k, stop, { passive: true }); });
    function tenir() { var c = q('.pv-ct', host); if (fini || !e || !c || !window.ResizeObserver) return stop(); ro = new ResizeObserver(function () { var b = but(); if (!fini && Math.abs(b) > 1) scrollTo({ top: scrollY + b, behavior: 'instant' }); }); ro.observe(c); setTimeout(stop, 20000); }
    (function f(n) { if (fini) return; var u = Math.min(1, Math.max(0, n - t0) / D), g = u < .5 ? 4 * u * u * u : 1 - Math.pow(2 - 2 * u, 3) / 2; scrollTo({ top: a + (scrollY + but() - a) * g, behavior: 'instant' }); if (u < 1) requestAnimationFrame(f); else tenir(); })(t0);
  }
  function alaune() { var f = q('nav.tb .hd-2 a[data-front]'); if (f) f.click(); else location.href = RV + '/'; }
  /* un bloc de la une : la page de rubrique se ferme ; depuis un essai, la une revient d'abord */
  function vers(sel, n) {
    var t = T(), e; if (t.rub) t.rub(); e = q(sel, host);
    if (e && root.classList.contains('nv-une')) return aller(e);
    if ((n = n || 0) > 14) return; if (!n) alaune();
    setTimeout(function () { vers(sel, n + 1); }, 250);
  }
  function tous() { var b = q('.pv-ft a[data-lc-all]', host); if (b) b.click(); return !!b; }
  function rubrique(k) { var t = T(), b; if (t.rubrique) t.rubrique(k); else if ((b = q('nav.tb .hd-2 a[data-sec="' + k + '"]'))) b.click(); else return false; return true; }
  /* la langue : dans la une, le bouton de la barre ; sur une page à part, son propre bouton de langue s'il existe, sinon la langue retenue pour toute la revue */
  function langue(l) {
    var b = q(UNE ? 'nav.tb .tb-l button[data-l="' + l + '"]' : '.lg button[data-l="' + l + '"]'); if (b) return b.click();
    if (UNE) return; try { localStorage.setItem('taoa-lang', l); } catch (e) {} root.lang = l === 'zh' ? 'zh-Hans' : l; poser();
  }
  function clic(e) {
    var a = e.target.closest ? e.target.closest('a') : null; if (!a || !this.contains(a)) return;
    var rp = UNE ? q('.rp') : null, dedans = !!rp && rp.contains(this), d = a.dataset;
    if (dedans) e.stopPropagation();             /* la page de rubrique annule tout clic sur un lien : ceux du pied restent de vrais liens */
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    if (d.l) { e.preventDefault(); langue(d.l); }
    else if (d.a === 'haut') { e.preventDefault(); if (dedans) rp.scrollTo({ top: 0, behavior: calme.matches ? 'auto' : 'smooth' }); else if (UNE) aller(null); else scrollTo({ top: 0, behavior: calme.matches ? 'auto' : 'smooth' }); }
    else if (!UNE) return;                        /* sur une page à part, tous les autres liens sont de vrais liens */
    else if (d.k) { e.preventDefault(); rubrique(d.k); }
    else if (d.a === 'une') { e.preventDefault(); alaune(); scrollTo(0, 0); }
    else if (d.a === 'tous') { e.preventDefault(); tous(); }
    else if (d.b) { e.preventDefault(); vers(d.b); }
  }
  /* l'arrivée dans la une par un lien du pied d'une autre page : l'ancre dit où aller, puis s'efface de l'adresse */
  function arrive() {
    var h = '', m; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {} if (!h) return;
    if ((m = h.match(/^rubrique-([a-z]+)$/)) && OR.indexOf(m[1]) >= 0) rubrique(m[1]); else if (ANC[h]) vers(ANC[h]); else if (h === 'tous-les-essais') tous(); else return;
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
  }

  function veille() { if (!to) to = setTimeout(function () { to = 0; poser(); }, UNE ? 120 : 0); }
  if (UNE) {
    new MutationObserver(veille).observe(host, { childList: true, subtree: true });
    var barre = q('nav.tb .hd-2'); if (barre) new MutationObserver(veille).observe(barre, { childList: true, subtree: true, characterData: true });
    addEventListener('hashchange', function () { if (venu) arrive(); });
  }
  new MutationObserver(veille).observe(root, { attributes: true, attributeFilter: UNE ? ['class', 'lang'] : ['lang'] });
  addEventListener('resize', recale); if (document.fonts && document.fonts.ready) document.fonts.ready.then(recale);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', recale);
  if (UNE || document.body) veille(); else addEventListener('DOMContentLoaded', veille);
})();
