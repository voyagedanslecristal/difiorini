/* Le pied de page de la une : le ciel de Paris en ce moment.
   Demandes de Laura-Rachel : un pied « qui se dissocie vraiment du reste » (22 décembre 2026) ; le ciel retenu (« ok pour le ciel, mais améliore le ») ;
   puis, le 23 décembre : « rends la encore plus belle, et intègre du mouvement. Il faut que l'on voie le ciel actuel au dessus de Paris. »
   Ce que l'on voit est le vrai ciel de Paris à l'instant même, regard vers le sud, du levant (à gauche) au couchant (à droite), de l'horizon au zénith :
   la couleur du ciel suit la hauteur réelle du Soleil (jour, aube et crépuscule, nuit), le Soleil et la Lune sont à leur place, la Lune avec sa phase et son visage,
   les planètes, les étoiles du catalogue de l'atlas, le zodiaque et les grandes constellations en fils d'or. De jour, les étoiles restent tracées, comme sur une horloge astronomique.
   Le mouvement : à l'arrivée, les trois dernières heures défilent jusqu'au présent (l'heure court dans la légende), puis les fils d'or se tracent ; ensuite le ciel vit
   (scintillement, reflets le long des fils, étoiles filantes, légère dérive) et se remet à l'heure toutes les quinze secondes.
   Aucune image : tout est calculé (WebGL 2). Styles : pied.css. Les liens reprennent ceux du pied d'origine (.pv-ft) : un clic ici déclenche le clic là-bas.
   En ligne depuis le 23 décembre 2026 (son choix sur carte : « Oui, le jour et la nuit »). ?pp=0 rend le pied d'origine, qui reste aussi en place si ce script ne peut rien construire.
   Essais : ?tr=0 retire les tracés, ?jour=0 garde la nuit à toute heure, ?roue=0 retire le défilé de l'arrivée.
   Repères d'essai : window.PP_DATE (instant), window.PP_T (horloge figée, en secondes), window.PP_R0 (début du défilé, en secondes d'horloge). */
(function () {
  if (/[?&]pp=0/.test(location.search)) return;
  var root = document.documentElement, host = document.getElementById('host'); if (!host) return;
  var PM = +(/[?&]pm=(\d)/.exec(location.search) || [0, 0])[1], MB = matchMedia('(max-width:760px)'); if (PM) root.classList.add('pm' + PM); /* ESSAI : compositions du téléphone */
  var TRACES = !/[?&]tr=0/.test(location.search), NUITS = /[?&]jour=0/.test(location.search), ROUE = !/[?&]roue=0/.test(location.search), P = null, sig = '', lv = '', tv = '', ta = 0, calme = matchMedia('(prefers-reduced-motion:reduce)').matches, RAD = Math.PI / 180, LAT = 48.8566 * RAD, LON = 2.3522;
  /* Le ciel de jour. Demande de Laura-Rachel du 23 décembre 2026 : « le bleu est criard et semble trop différent du reste du site », il ne doit pas tomber « comme un cheveu sur la soupe ».
     Le jour reste donc dans la famille du ciel de nuit : un bleu d'encre peu saturé, celui des dessins de l'atlas, qui finit à l'horizon dans l'ivoire du papier du site.
     Elle l'a choisi le 23 décembre, devant un bleu-gris plus clair et devant la nuit à toute heure.
     c : zénith, bas du ciel, brume de l'horizon ; f : vitesse du dégradé, finesse de la brume, sa force ; o : l'ombre sous les mots. */
  var JR = { c: [.080, .118, .225, .285, .350, .480, .960, .895, .760], f: [2.4, 11, .66], o: '12,18,38' };
  /* le même dégradé, peint en CSS le temps que le ciel dessiné se charge */
  function degrade() { var c = JR.c, f = JR.f, s = []; [[0, 1.12], [.4, .68], [.72, .30], [.9, .10], [1, 0]].forEach(function (k) { var e = Math.exp(-k[1] * f[0]), b = Math.exp(-k[1] * f[1]) * f[2], v = [0, 1, 2].map(function (i) { var j = c[i] + (c[3 + i] - c[i]) * e; return Math.round(255 * (j + (c[6 + i] - j) * b)); }); s.push('rgb(' + v + ') ' + k[0] * 100 + '%'); }); return 'linear-gradient(' + s + ')'; }
  /* le pied d'origine n'est masqué (classe pp-on, pied.css) que lorsque celui-ci est construit et montré ; la classe n'est touchée que si elle change, pour ne pas réveiller l'observateur plus bas */
  function marque(v) { if (root.classList.contains('pp-on') !== v) root.classList.toggle('pp-on', v); }
  function q(s, r) { return (r || document).querySelector(s); }
  function $(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function lg() { var l = (window.TAOA && window.TAOA.lang()) || 'fr'; return MOTS[l] ? l : 'en'; }

  /* ───────── les mots ───────── */
  var MOTS = {
    fr: { s: ['Encyclopédie', 'Lexique des pierres'], n: 'Le ciel de Paris en ce moment\u00a0: {d}, {h}. Regard vers le sud.', j: 'Le ciel de Paris en ce moment\u00a0: {d}, {h}. Regard vers le sud\u00a0; le jour cache les étoiles, les voici à leur place.', so: 'Soleil', ne: ['Galaxie d’Andromède', 'Nébuleuse d’Orion'],
      ph: ['Nouvelle lune', 'Premier croissant', 'Premier quartier', 'Lune gibbeuse croissante', 'Pleine lune', 'Lune gibbeuse décroissante', 'Dernier quartier', 'Dernier croissant'],
      pl: ['Mercure', 'Vénus', 'Mars', 'Jupiter', 'Saturne'], pm: 'Pléiades',
      zo: ['Bélier', 'Taureau', 'Gémeaux', 'Cancer', 'Lion', 'Vierge', 'Balance', 'Scorpion', 'Sagittaire', 'Capricorne', 'Verseau', 'Poissons'],
      co: ['Orion', 'Grand Chien', 'Petit Chien', 'Cocher', 'Persée', 'Cassiopée', 'Andromède', 'Pégase', 'Cygne', 'Lyre', 'Aigle', 'Bouvier', 'Couronne boréale', 'Hercule', 'Grande Ourse', 'Dauphin', 'Corbeau', 'Baleine', 'Ophiuchus'],
      et: ['Sirius', 'Arcturus', 'Véga', 'Capella', 'Rigel', 'Procyon', 'Bételgeuse', 'Altaïr', 'Aldébaran', 'Antarès', 'Spica', 'Pollux', 'Fomalhaut', 'Deneb', 'Régulus', 'Castor'] },
    en: { s: ['Encyclopaedia', 'Lexicon of stones'], n: 'The sky over Paris right now: {d}, {h}. Looking south.', j: 'The sky over Paris right now: {d}, {h}. Looking south; daylight hides the stars, here they are in their places.', so: 'Sun', ne: ['Andromeda Galaxy', 'Orion Nebula'],
      ph: ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous moon', 'Full moon', 'Waning gibbous moon', 'Last quarter', 'Waning crescent'],
      pl: ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'], pm: 'Pleiades',
      zo: ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpius', 'Sagittarius', 'Capricornus', 'Aquarius', 'Pisces'],
      co: ['Orion', 'Canis Major', 'Canis Minor', 'Auriga', 'Perseus', 'Cassiopeia', 'Andromeda', 'Pegasus', 'Cygnus', 'Lyra', 'Aquila', 'Boötes', 'Corona Borealis', 'Hercules', 'Ursa Major', 'Delphinus', 'Corvus', 'Cetus', 'Ophiuchus'],
      et: ['Sirius', 'Arcturus', 'Vega', 'Capella', 'Rigel', 'Procyon', 'Betelgeuse', 'Altair', 'Aldebaran', 'Antares', 'Spica', 'Pollux', 'Fomalhaut', 'Deneb', 'Regulus', 'Castor'] },
    it: { s: ['Enciclopedia', 'Lessico delle pietre'], n: 'Il cielo di Parigi in questo momento: {d}, {h}. Sguardo verso sud.', j: 'Il cielo di Parigi in questo momento: {d}, {h}. Sguardo verso sud; il giorno nasconde le stelle, eccole al loro posto.', so: 'Sole', ne: ['Galassia di Andromeda', 'Nebulosa di Orione'],
      ph: ['Luna nuova', 'Luna crescente', 'Primo quarto', 'Luna gibbosa crescente', 'Luna piena', 'Luna gibbosa calante', 'Ultimo quarto', 'Luna calante'],
      pl: ['Mercurio', 'Venere', 'Marte', 'Giove', 'Saturno'], pm: 'Pleiadi',
      zo: ['Ariete', 'Toro', 'Gemelli', 'Cancro', 'Leone', 'Vergine', 'Bilancia', 'Scorpione', 'Sagittario', 'Capricorno', 'Acquario', 'Pesci'],
      co: ['Orione', 'Cane Maggiore', 'Cane Minore', 'Auriga', 'Perseo', 'Cassiopea', 'Andromeda', 'Pegaso', 'Cigno', 'Lira', 'Aquila', 'Boote', 'Corona Boreale', 'Ercole', 'Orsa Maggiore', 'Delfino', 'Corvo', 'Balena', 'Ofiuco'],
      et: ['Sirio', 'Arturo', 'Vega', 'Capella', 'Rigel', 'Procione', 'Betelgeuse', 'Altair', 'Aldebaran', 'Antares', 'Spica', 'Polluce', 'Fomalhaut', 'Deneb', 'Regolo', 'Castore'] },
    zh: { s: ['百科', '宝石词汇'], n: '此刻巴黎的天空：{d} {h}，面向南方。', j: '此刻巴黎的天空：{d} {h}，面向南方；白昼隐去的星辰，各在其位。', so: '太阳', ne: ['仙女座星系', '猎户座大星云'],
      ph: ['新月', '蛾眉月', '上弦月', '盈凸月', '满月', '亏凸月', '下弦月', '残月'],
      pl: ['水星', '金星', '火星', '木星', '土星'], pm: '昴星团',
      zo: ['白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '室女座', '天秤座', '天蝎座', '人马座', '摩羯座', '宝瓶座', '双鱼座'],
      co: ['猎户座', '大犬座', '小犬座', '御夫座', '英仙座', '仙后座', '仙女座', '飞马座', '天鹅座', '天琴座', '天鹰座', '牧夫座', '北冕座', '武仙座', '大熊座', '海豚座', '乌鸦座', '鲸鱼座', '蛇夫座'],
      et: ['天狼星', '大角星', '织女星', '五车二', '参宿七', '南河三', '参宿四', '牛郎星', '毕宿五', '心宿二', '角宿一', '北河三', '北落师门', '天津四', '轩辕十四', '北河二'] }
  };
  var ZOD = ['Ari', 'Tau', 'Gem', 'Cnc', 'Leo', 'Vir', 'Lib', 'Sco', 'Sgr', 'Cap', 'Aqr', 'Psc'];
  /* grandes constellations hors du zodiaque, dans l'ordre de MOTS.co : étoiles (ascension droite en heures, déclinaison en degrés, J2000), puis tracés par numéros d'étoile.
     Chaque point est ramené sur l'étoile du catalogue la plus proche. */
  var FIG = [
    [[5.9195, 7.41, 5.4189, 6.35, 5.6793, -1.94, 5.6036, -1.2, 5.5334, -.3, 5.7959, -9.67, 5.2423, -8.2, 5.5856, 9.93], [[7, 0, 2, 5, 6, 4, 1, 7], [2, 3, 4]]],
    [[6.7525, -16.72, 6.3783, -17.96, 7.0504, -23.83, 7.1399, -26.39, 6.9771, -28.97, 7.4016, -29.3], [[1, 0, 2, 3, 4], [3, 5]]],
    [[7.655, 5.22, 7.4525, 8.29], [[0, 1]]],
    [[5.2782, 46, 5.9921, 44.95, 5.9954, 37.21, 5.4382, 28.61, 4.9499, 33.17], [[0, 1, 2, 3, 4, 0]]],
    [[3.0799, 53.51, 3.4054, 49.86, 3.7154, 47.79, 3.9642, 40.01, 3.9022, 31.88, 3.1361, 40.96], [[0, 1, 2, 3, 4], [1, 5]]],
    [[.153, 59.15, .6751, 56.54, .9451, 60.72, 1.4303, 60.24, 1.9066, 63.67], [[0, 1, 2, 3, 4]]],
    [[.1398, 29.09, .6555, 30.86, 1.1622, 35.62, 2.065, 42.33], [[0, 1, 2, 3]]],
    [[23.0793, 15.21, 23.0629, 28.08, .1398, 29.09, .2206, 15.18, 22.691, 10.83, 22.17, 6.2, 21.7364, 9.88, 22.7167, 30.22], [[0, 1, 2, 3, 0, 4, 5, 6], [1, 7]]],
    [[20.6905, 45.28, 20.3705, 40.26, 19.9384, 35.08, 19.512, 27.96, 19.7496, 45.13, 20.7702, 33.97, 21.2156, 30.23], [[0, 1, 2, 3], [4, 1, 5, 6]]],
    [[18.6156, 38.78, 18.7462, 37.61, 18.8347, 33.36, 18.9824, 32.69, 18.9084, 36.9], [[0, 1, 2, 3, 4, 1]]],
    [[19.771, 10.61, 19.8464, 8.87, 19.9219, 6.41, 19.425, 3.11, 19.1042, -4.88, 19.0902, 13.86, 20.1884, -.82], [[0, 1, 2], [5, 3, 6], [1, 3, 4]]],
    [[14.261, 19.18, 14.7498, 27.07, 15.2584, 33.31, 15.0324, 40.39, 14.5346, 38.31, 14.5305, 30.37, 13.9114, 18.4], [[6, 0, 1, 2, 3, 4, 5, 0]]],
    [[15.5488, 31.36, 15.4638, 29.11, 15.5781, 26.71, 15.7124, 26.3, 15.8266, 26.07, 15.9598, 26.88], [[0, 1, 2, 3, 4, 5]]],
    [[16.6881, 31.6, 16.7149, 38.92, 17.2508, 36.81, 17.0048, 30.93, 16.5037, 21.49, 16.3653, 19.15, 17.2505, 24.84], [[0, 1, 2, 3, 0, 4, 5], [3, 6]]],
    [[11.0621, 61.75, 11.0307, 56.38, 11.8972, 53.69, 12.2571, 57.03, 12.9005, 55.96, 13.3988, 54.93, 13.7923, 49.31], [[3, 0, 1, 2, 3, 4, 5, 6]]],
    [[20.5536, 11.3, 20.6258, 14.6, 20.6606, 15.91, 20.7776, 16.12, 20.7243, 15.07], [[0, 1, 2, 3, 4, 1]]],
    [[12.2634, -17.54, 12.4977, -16.52, 12.5731, -23.4, 12.1687, -22.62], [[0, 1, 2, 3, 0]]],
    [[3.038, 4.09, 2.9953, 8.91, 2.749, 10.11, 2.4693, 8.46, 2.7217, 3.24, 2.658, .33, 1.8577, -10.34, 1.4004, -8.18, 1.1432, -10.18, .3238, -8.82, .7265, -17.99, 1.7345, -15.94], [[0, 1, 2, 3, 4, 0], [4, 5, 6, 7, 8, 9, 10, 11, 6]]],
    [[17.5822, 12.56, 16.9611, 9.38, 16.5152, 1.98, 16.2391, -3.69, 16.3054, -4.69, 16.6193, -10.57, 17.173, -15.72, 17.7246, 4.57], [[0, 1, 2, 3, 4, 5, 6, 7, 0]]]
  ];
  /* étoiles nommées, dans l'ordre de MOTS.et : ascension droite (heures), déclinaison, teinte */
  var NOM = [[6.7525, -16.72, .8, .88, 1], [14.261, 19.18, 1, .8, .58], [18.6156, 38.78, .82, .89, 1], [5.2782, 46, 1, .93, .74], [5.2423, -8.2, .76, .86, 1], [7.655, 5.22, 1, .97, .88],
    [5.9195, 7.41, 1, .7, .48], [19.8464, 8.87, .95, .97, 1], [4.5987, 16.51, 1, .76, .52], [16.4901, -26.43, 1, .66, .45], [13.4199, -11.16, .78, .87, 1], [7.7553, 28.03, 1, .86, .66],
    [22.9608, -29.62, .92, .95, 1], [20.6905, 45.28, .93, .96, 1], [10.1395, 11.97, .82, .89, 1], [7.5767, 31.89, .93, .96, 1]];
  var PLT = [[1, .9, .8], [1, .98, .9], [1, .62, .42], [1, .93, .8], [1, .9, .68]], GAL = [[-.0548755604, -.8734370902, -.4838350155], [.4941094279, -.44482963, .7469822445], [-.867666149, -.1980763734, .4559837762]];

  /* ───────── le texte du pied ───────── */
  function construire() {
    var ft = q('.pv-ft', host), m = q('nav .tt-m') || q('.tt-m'), s = q('nav .tt-ms') || q('.tt-ms');
    if (!ft || !m || !s || !root.classList.contains('nv-une')) { if (P) P.hidden = true; marque(false); return; }
    var l = lg(), tx = ft.textContent, es = $('.hr-f .hr-l a[data-slug]', host), k = l + tx + es.map(function (a) { return a.dataset.k + a.dataset.t; }).join('|'); if (P && k === sig) { P.hidden = false; marque(true); return; }
    /* la langue vient de changer, mais la page n'a pas encore récrit son propre pied : on l'attend un instant, pour ne jamais mêler deux langues */
    if (P && l !== lv && tx === tv && (ta = ta || Date.now()) > Date.now() - 2500) { setTimeout(veille, 200); return; }
    /* les liens du pied d'origine : les rubriques, puis À propos, Tous les essais et Contact (sous le nom de la publication), puis les langues.
       Tant qu'essai.js ne les a pas écrits, on attend : l'observateur du bas rappelle */
    var cap = $('.pv-cap', ft), cols = [cap[0], null, cap[cap.length - 1]].map(function (c) { return c ? $('a', c.nextElementSibling) : $('.pv-suite a', ft); }); if (cols[1].length < 3) return;
    ta = 0; lv = l; tv = tx; sig = k;
    var tous = $('a', ft), sv = MOTS[l].s, base = (window.TAOA_BASE || '') + '/lexique/';
    /* « À propos » et « Contact » ont leur page, a-propos/ : l'adresse est écrite ici même, pour que ces deux liens ne dépendent pas du moment où apropos.js récrit les ancres */
    function un(a, i) { var ap = (window.TAOA_BASE || '') + '/a-propos/', n = a === cols[1][0] ? ap : a === cols[1][2] ? ap + '#contact' : ''; return '<a href="' + (n || esc(a.getAttribute('href') || '#')) + '"' + (n ? '' : ' data-i="' + tous.indexOf(a) + '"') + '>' + esc(a.textContent) + '</a>'; }
    var tag = (q('.pv-ft .pv-dim', host) || { textContent: '' }).textContent.replace(/[{}]/g, '').trim(), bl = $('.pv-bl span', host).map(function (x) { return x.textContent; }), cr = (q('.cr', host) || { textContent: '' }).textContent;
    var svg = function (e, c, a) { return '<svg class="' + c + '" viewBox="' + e.getAttribute('viewBox') + '" ' + a + '>' + e.innerHTML + '</svg>'; };
    if (!P) {
      P = document.createElement('footer'); P.className = 'pp'; P.innerHTML = '<div class="pp-sc" aria-hidden="true"><canvas class="pp-gl"></canvas><div class="pp-no"></div></div><div class="pp-in"></div>';
      host.parentNode.insertBefore(P, host.nextSibling); cv = q('.pp-gl', P); NO = q('.pp-no', P); P.style.setProperty('--pp-oj', JR.o); P.style.setProperty('--pp-dj', degrade());
      P.addEventListener('click', function (e) {
        var a = e.target.closest('a[data-i],a[data-s]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
        /* un essai : le clic sur le même essai, dans la bande de la une ; une langue : le bouton de l'en-tête ; le reste : le lien du pied d'origine */
        if (a.dataset.s) { var b = q('.hr-f .hr-l a[data-slug="' + a.dataset.s + '"]', host); if (b) { e.preventDefault(); b.click(); } return; }
        var L = a.dataset.l, lb = L && q('nav.tb .tb-l button[data-l="' + L + '"]');
        if (lb) { e.preventDefault(); lb.click(); return; }
        var v = $('.pv-ft a', host)[+a.dataset.i]; if (v) { e.preventDefault(); v.click(); }
      });
      P.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && !calme) { var r = P.getBoundingClientRect(); vis = [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; plus(); } });
      P.addEventListener('pointerleave', function () { vis = [0, 0]; plus(); });
      if (window.IntersectionObserver) { new IntersectionObserver(function (e) { vu = e[0].isIntersecting; if (vu) { charger(); plus(); } }, { rootMargin: '1600px 0px' }).observe(P); } else charger();
      /* le ciel se remet à l'heure toutes les quinze secondes : la dérive des étoiles est celle du vrai ciel, sans à-coup visible */
      setInterval(function () { if (vu && !document.hidden && !window.PP_DATE && Math.floor(Date.now() / 15e3) !== tic) heure(); }, 3000);
    }
    P.hidden = false; marque(true); P.lang = l === 'zh' ? 'zh-Hans' : l;
    /* tout le texte se tient en haut du ciel. « Le sommaire » : choix de Laura-Rachel, 23 décembre 2026 (« améliore cette partie »).
       La légende et les deux mentions en ligne de tête ; le titre tel que la couverture le compose, avec sa devise ; un essai sous chaque rubrique, celui de la bande de la une ; les pages, les langues, le crédit des images.
       Le bas du ciel reste libre jusqu'à l'horizon : c'est là que passent le Soleil, la Lune, les planètes et le zodiaque */
    var devise = (q('nav .tt-a') || { innerHTML: '' }).innerHTML.replace(/ style="[^"]*"/g, ''), adr = (window.TAOA_BASE || '') + '/';
    q('.pp-in', P).innerHTML = (PM === 3 ? cadran(bl) : '') + '<div class="pp-t"><span>' + esc(bl[0] || '') + '</span><span>' + esc(bl[1] || '') + '</span></div><p class="pp-ci"></p>' +
      '<div class="pp-lo">' + svg(s, 'pp-ms', 'aria-hidden="true"') + (devise ? '<p class="pp-ta" aria-label="' + esc(tag) + '">' + devise + '</p>' : '<p class="pp-tag">' + esc(tag) + '</p>') + svg(m, 'pp-w', 'role="img" aria-label="The Art of Adornment"') + '</div>' +
      '<div class="pp-ba">' + cols[0].slice(0, 5).map(function (a) {
        var n = a.textContent.trim(), e = es.filter(function (x) { return x.dataset.k === n; })[0];
        return '<div><p class="k">' + un(a) + '</p>' + (e ? '<p class="t"><a href="' + adr + e.dataset.slug + '" data-s="' + e.dataset.slug + '">' + esc(e.dataset.t) + '</a></p>' : '') + '</div>';
      }).join('') + '</div>' +
      '<div class="pp-li"><p class="pp-pg"><span><a href="' + base + '#encyclopedie">' + sv[0] + '</a><a href="' + base + 'pierres/">' + sv[1] + '</a></span><span>' + un(cols[1][1]) + un(cols[0][5]) + '</span><span>' + un(cols[1][0]) + un(cols[1][2]) + '</span></p>' +
      '<p class="pp-la">' + cols[2].map(function (a, i) { var c = ['en', 'fr', 'it', 'zh'][i]; return '<a href="#" data-i="' + tous.indexOf(a) + '" data-l="' + c + '" lang="' + c + '" aria-label="' + esc(a.textContent) + '"' + (c === l ? ' class="on"' : '') + '>' + ['EN', 'FR', 'IT', '中文'][i] + '</a>'; }).join('') + '</p></div>' +
      '<p class="pp-cr">' + esc(cr) + '</p>';
    TK = ''; civ = nv = -1; lgv = ''; heure();
  }

  /* ESSAI pm=3, « Le cadran » : la lunette, sa minuterie de vingt-quatre heures et les points cardinaux ; « Écrit à Paris » au bord, là où une montre porte son origine */
  function cadran(bl) {
    var o = '', c = Math.cos, s = Math.sin, i, a; for (i = 0; i < 144; i++) { a = i * 2.5 * RAD; var l = i % 6 ? 2.4 : 5.4; o += 'M' + (200 + 200 * s(a)).toFixed(2) + ' ' + (200 - 200 * c(a)).toFixed(2) + 'L' + (200 + (200 - l) * s(a)).toFixed(2) + ' ' + (200 - (200 - l) * c(a)).toFixed(2); }
    return '<div class="pp-cad" aria-hidden="true"><svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="200"/><path d="' + o + '"/></svg></div>';
  }

  /* ───────── le ciel : astres et géométrie ───────── */
  var cv, NO, gl, PG = {}, vu = false, charge = 0, pret = 0, vif = 0, CI = null, AST = null, tic = -1, INST = 0;
  var MV = [0, 1, 0, 0, 0, 1, 1, 0, 0], MA = MV, SOL = [0, 0, -1], GA = .9, JOUR = false, LUNE = null, CORPS = [], NB = 0, NL = 0, IP = 0, ETO = [], CON = [];
  var W = 0, H = 0, HS = 0, EAU = false, DM = null, PO = null, LET = [0, 0, 0, 0], DEV = [0, 0, 0, 0], F = 1, HZ = 0, TX = new Float32Array(112), NT = 0, ZC = [0, 0, 0, 0], ZB = [0, 0, 0, 0], VIDES = [], TK = '';
  function vec(raDeg, de) { var a = raDeg * RAD, d = de * RAD; return [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)]; }
  function charger() {
    if (charge) return; charge = 1; moteur(); /* le ciel ne s'allume qu'à l'approche du pied : rien n'est créé pour qui ne descend pas jusque-là */
    /* le catalogue et le moteur d'éphémérides sont ceux de l'atlas : mêmes adresses, donc déjà en mémoire si l'atlas a été vu */
    var u = { 'globe-etoiles': 'atlas/globe-etoiles.js', 'globe-astro': 'atlas/globe-astro.js' };
    try { $('script', q('iframe[title="Atlas"]').contentDocument).forEach(function (s) { var m = (s.src || '').match(/(globe-etoiles|globe-astro)\.js/); if (m) u[m[1]] = s.src; }); } catch (e) {}
    function js(a, f) { var e = document.createElement('script'); e.src = a; e.onload = e.onerror = f; document.head.appendChild(e); }
    function suite() { AST = window.Astronomy || null; heure(); }
    if (!gl) return; /* sans WebGL, le dégradé seul : rien à charger */
    (window.CIEL ? function (f) { f(); } : function (f) { js(u['globe-etoiles'], f); })(function () { if (CI = window.CIEL, CI && gl) { semer(); heure(); } pret = 1; plus(); window.Astronomy ? suite() : js(u['globe-astro'], suite); });
  }
  /* le fond peint, sous le ciel dessiné : on le voit le temps que le ciel se charge, et seul quand WebGL manque. Il a la couleur de l'heure :
     celle du début du défilé tant que le défilé n'a pas eu lieu, pour que le ciel dessiné vienne s'y fondre sans à-coup */
  function teinte() {
    if (!P) return; var th = !calme && DR && !fini && !P.classList.contains('pp-sans') ? HRW * 15.041 * RAD : 0, co = Math.cos(th), si = Math.sin(th), hs = NUITS ? -1 : cam(SOL, th ? mul(MV, [co, -si, 0, si, co, 0, 0, 0, 1]) : MV)[1];
    P.classList.toggle('pp-jour', hs > .03); P.classList.toggle('pp-crep', hs <= .03 && hs > -.14);
    /* sans le ciel dessiné, l'ombre des lettres prend aussi la teinte de l'heure */
    if (P.classList.contains('pp-sans')) { jv = -1; P.style.setProperty('--j', hs > .03 ? '1' : hs > -.14 ? '.45' : '0'); }
  }
  /* l'instant : matrice du ciel (J2000 → horizon de Paris), Soleil, Lune, planètes */
  function heure() {
    var now = window.PP_DATE ? new Date(window.PP_DATE) : new Date(), ut = (now - Date.UTC(2000, 0, 1, 12)) / 864e5, A = AST, Rn, Rw, Rz, t, ob;
    tic = Math.floor(now / 15e3); INST = +now;
    if (A) { t = A.MakeTime(ut); ob = new A.Observer(48.8566, LON, 35); var r = A.Rotation_EQJ_HOR(t, ob).rot; Rn = [r[0][0], r[1][0], r[2][0]]; Rw = [r[0][1], r[1][1], r[2][1]]; Rz = [r[0][2], r[1][2], r[2][2]]; }
    else { /* sans le moteur : le temps sidéral suffit pour les étoiles */
      var th = ((280.46061837 + 360.98564736629 * ut + LON) % 360) * RAD, c = Math.cos(th), s = Math.sin(th), cl = Math.cos(LAT), sl = Math.sin(LAT);
      Rn = [-sl * c, -sl * s, cl]; Rw = [s, -c, 0]; Rz = [cl * c, cl * s, sl];
    }
    /* caméra tournée vers le sud : x vers l'ouest (à droite), y vers le zénith, z vers le sud */
    MV = Rw.concat(Rz, [-Rn[0], -Rn[1], -Rn[2]]);
    function corps(n) { var e = A.Equator(n, t, ob, false, true).vec, d = Math.hypot(e.x, e.y, e.z); return [e.x / d, e.y / d, e.z / d]; }
    if (A) SOL = corps('Sun'); else { var g = (357.528 + .9856003 * ut) * RAD, lo = (280.46 + .9856474 * ut) * RAD + (1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * RAD, ob2 = 23.439 * RAD; SOL = [Math.cos(lo), Math.cos(ob2) * Math.sin(lo), Math.sin(ob2) * Math.sin(lo)]; }
    JOUR = !NUITS && cam(SOL)[1] > Math.sin(-6 * RAD);
    teinte();
    LUNE = null; CORPS = [];
    if (A) {
      var lv = corps('Moon'), il = A.Illumination('Moon', t), ph = A.MoonPhase(t), vers = function (w) { var d = w[0] * lv[0] + w[1] * lv[1] + w[2] * lv[2], g = [w[0] - d * lv[0], w[1] - d * lv[1], w[2] - d * lv[2]], n = Math.hypot(g[0], g[1], g[2]) || 1; return [lv[0] + .03 * g[0] / n, lv[1] + .03 * g[1] / n, lv[2] + .03 * g[2] / n]; };
      /* s : un pas vers le Soleil (le côté éclairé) ; n : un pas vers le nord de la Lune, à un degré et demi près celui de l'écliptique (l'orientation de son visage) */
      LUNE = { v: lv, k: il.phase_fraction, s: vers(SOL), n: vers([0, -.39778, .91748]), nom: ph < 7 || ph > 353 ? 0 : ph < 83 ? 1 : ph < 97 ? 2 : ph < 173 ? 3 : ph < 187 ? 4 : ph < 263 ? 5 : ph < 277 ? 6 : 7 };
      /* de jour, une planète prise dans l'éclat du Soleil (à moins de neuf degrés) ne se montre pas */
      ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'].forEach(function (b, i) { var v = corps(b); CORPS.push({ v: v, m: JOUR && v[0] * SOL[0] + v[1] * SOL[1] + v[2] * SOL[2] > .9877 ? 99 : A.Illumination(b, t).mag, i: i }); });
    }
    if (gl && NB) { var z = new Float32Array(40); CORPS.forEach(function (c, i) { z.set([c.v[0], c.v[1], c.v[2], PLT[i][0], PLT[i][1], PLT[i][2], Math.max(-2.1, c.m), -1], i * 8); }); gl.bindBuffer(gl.ARRAY_BUFFER, PG.be); gl.bufferSubData(gl.ARRAY_BUFFER, IP * 32, z); }
    legende(INST, 1);
    TK = ''; sale = true; plus();
  }
  /* la légende, à l'heure de Paris. Pendant le défilé de l'arrivée, l'heure y court jusqu'au présent. */
  var FMT = {}, lgv = '';
  function legende(inst, mesure) {
    var ci = P && q('.pp-ci', P), l = lv || lg(), M = MOTS[l]; if (!ci) return;
    function texte(d) {
      var f = FMT[l] || (FMT[l] = [new Intl.DateTimeFormat({ fr: 'fr-FR', en: 'en-GB', it: 'it-IT', zh: 'zh-CN' }[l], { timeZone: 'Europe/Paris', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hour12: false })]),
        jour = f[0].format(d).replace(',', ''), hm = f[1].format(d).split(/[:h ]+/), hh = +hm[0], mm = hm[1];
      return (PM === 2 && MB.matches ? 'Le ciel de Paris en ce moment\u00a0: {d}, {h}. Regard vers le nord\u00a0: chaque étoile laisse la trace de ses six dernières heures.' : PM === 3 && MB.matches ? 'Tout le ciel de Paris en ce moment, d’un horizon à l’autre\u00a0: {d}, {h}.' : JOUR ? M.j : M.n).replace('{d}', jour).replace('{h}', l === 'fr' ? hh + '\u00a0h\u00a0' + mm : l === 'en' ? ((hh + 11) % 12 + 1) + ':' + mm + (hh < 12 ? '\u00a0am' : '\u00a0pm') : hh + ':' + mm);
    }
    try {
      var tx = texte(new Date(inst));
      if (mesure) { /* la hauteur de la légende est réservée d'avance : l'heure qui court ne déplace jamais la page */
        var k = l + tx + P.offsetWidth; if (k !== lgv) { lgv = k; ci.style.minHeight = ''; ci.textContent = texte(new Date(inst - HRW * 36e5)); var h1 = ci.offsetHeight; ci.textContent = tx; ci.style.minHeight = Math.max(h1, ci.offsetHeight) + 'px'; }
      }
      if (tx !== ci.textContent) ci.textContent = tx;
    } catch (e) { ci.textContent = ''; }
  }
  function cam(v, M) { M = M || MV; return [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]]; }
  /* projection stéréographique centrée sur le sud de l'horizon : l'horizon reste une droite, au bas du pied */
  function proj(v, M) { var c = cam(v, M); if (DM) { if (c[1] < -.3) return null; var kd = DM[2] / (1 + c[1]); return [DM[0] + c[0] * kd, DM[1] + c[2] * kd, c[1]]; } if (PO) { var qx = -c[0], qy = c[1] * .65796 + c[2] * .75305, qz = c[1] * .75305 - c[2] * .65796; if (qz < -.86) return null; var kp = PO[2] / (1 + qz); return [PO[0] + qx * kp, PO[1] - qy * kp, c[1]]; } if (c[2] < -.86) return null; var k = F / (1 + c[2]); return [W / 2 + c[0] * k, HZ - c[1] * k, c[1]]; }

  /* les étoiles : celles du catalogue, puis une poussière d'étoiles faibles, plus serrée le long de la Voie lactée ; les tracés */
  function semer() {
    var S = CI.ST, n0 = S.length / 3, ND = 24000, i, a = new Float32Array((n0 + ND + 5) * 8), o = 0, rnd = (function (s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })(1905);
    function proche(raH, de, lim) { var v = vec(raH * 15, de), b = -1, bd = Math.cos((lim || 1.5) * RAD); for (var i = 0; i < n0; i++) { if (Math.abs(S[i * 3 + 1] - de) > 2) continue; var w = vec(S[i * 3], S[i * 3 + 1]), d = v[0] * w[0] + v[1] * w[1] + v[2] * w[2]; if (d > bd) { bd = d; b = i; } } return b; }
    var teinte = {}; ETO = []; NOM.forEach(function (e, k) { var i = proche(e[0], e[1]); if (i >= 0) { teinte[i] = e; ETO.push({ v: vec(S[i * 3], S[i * 3 + 1]), k: k, m: S[i * 3 + 2] }); } });
    BRI = []; for (i = 0; i < n0; i++) {
      var v = vec(S[i * 3], S[i * 3 + 1]), t = (i * .6180339887) % 1, c = teinte[i] ? teinte[i].slice(2) : t < .2 ? [1, .86, .7] : t < .42 ? [1, .95, .86] : t < .72 ? [.96, .97, 1] : [.8, .88, 1];
      a.set([v[0], v[1], v[2], c[0], c[1], c[2], S[i * 3 + 2], rnd()], o); o += 8; if (S[i * 3 + 2] < 3.7) BRI.push(v);
    }
    for (i = 0; i < ND;) { /* tirage en coordonnées galactiques, puis retour à l'équateur */
      var z = rnd() * 2 - 1, l = rnd() * 2 * Math.PI, b = Math.asin(z), dens = .2 + .8 * Math.exp(-b * b / .055) * (.62 + .38 * Math.cos(l)); if (rnd() > dens) continue;
      var gx = Math.cos(b) * Math.cos(l), gy = Math.cos(b) * Math.sin(l), m = 5.2 + Math.log(1 + rnd() * 62) / Math.LN10 * 2, tt = rnd();
      a.set([GAL[0][0] * gx + GAL[1][0] * gy + GAL[2][0] * z, GAL[0][1] * gx + GAL[1][1] * gy + GAL[2][1] * z, GAL[0][2] * gx + GAL[1][2] * gy + GAL[2][2] * z, tt < .3 ? 1 : .88, .94, tt < .3 ? .84 : 1, m, rnd()], o); o += 8; i++;
    }
    IP = n0 + ND; NB = IP + 5; for (i = 0; i < 5; i++) a.set([0, 0, -1, 0, 0, 0, 99, -1], (IP + i) * 8);
    gl.bindBuffer(gl.ARRAY_BUFFER, PG.be); gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW);
    /* tracés : zodiaque de l'atlas, puis les grandes constellations. Le fil s'arrête avant chaque étoile, d'autant plus tôt qu'elle est brillante :
       cet écart (en pixels) voyage dans la longueur des deux vecteurs du segment */
    var L = [], seg = [], ecart = function (m) { return Math.max(2.6, Math.min(7, 7.4 - 1.15 * m)); }; CON = [];
    ZOD.forEach(function (k, n) { var pl = (CI.L[k] || []).map(function (p) { var r = []; for (var i = 0; i < p.length; i += 2) { var v = vec(p[i], p[i + 1]), k = proche(p[i] / 15, p[i + 1], .35); v.g = ecart(k >= 0 ? S[k * 3 + 2] : 5); r.push(v); } return r; }); L.push({ z: n, p: pl }); });
    FIG.forEach(function (f, n) { var st = []; for (var i = 0; i < f[0].length; i += 2) { var k = proche(f[0][i], f[0][i + 1]), v = k >= 0 ? vec(S[k * 3], S[k * 3 + 1]) : vec(f[0][i] * 15, f[0][i + 1]); v.g = ecart(k >= 0 ? S[k * 3 + 2] : 5); st.push(v); } L.push({ c: n, p: f[1].map(function (p) { return p.map(function (i) { return st[i]; }); }) }); });
    L.forEach(function (c) {
      var tot = 0, pts = []; c.p.forEach(function (p) { for (var i = 1; i < p.length; i++) tot += Math.acos(Math.min(1, p[i][0] * p[i - 1][0] + p[i][1] * p[i - 1][1] + p[i][2] * p[i - 1][2])); p.forEach(function (v) { pts.push(v); }); });
      var u = 0; c.p.forEach(function (p) { for (var i = 1; i < p.length; i++) { var d = Math.acos(Math.min(1, p[i][0] * p[i - 1][0] + p[i][1] * p[i - 1][1] + p[i][2] * p[i - 1][2])), u1 = u + d / tot, ka = 1 + p[i - 1].g / 16, kb = 1 + p[i].g / 16; [[0, -1], [1, -1], [0, 1], [0, 1], [1, -1], [1, 1]].forEach(function (k) { seg.push(p[i - 1][0] * ka, p[i - 1][1] * ka, p[i - 1][2] * ka, p[i][0] * kb, p[i][1] * kb, p[i][2] * kb, k[0], k[1], k[0] ? u1 : u); }); u = u1; } });
      var sg = []; c.p.forEach(function (p) { for (var i = 1; i < p.length; i++) sg.push([p[i - 1], p[i]]); });
      CON.push({ z: c.z, c: c.c, pts: pts, sg: sg, ph: (CON.length * .618034 % 1) * .98 });
    });
    NL = seg.length / 9; gl.bindBuffer(gl.ARRAY_BUFFER, PG.bl); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(seg), gl.STATIC_DRAW);
    PLE = vec(56.75, 24.11);
  }
  var PLE = null, BRI = [];
  /* la galaxie d'Andromède (et son grand axe) et la nébuleuse d'Orion */
  var M31 = vec(10.685, 41.269), M42 = vec(83.822, -5.391), M31A = (function () { var a = 10.685 * RAD, d = 41.269 * RAD, pa = 35 * RAD, n = [-Math.sin(d) * Math.cos(a), -Math.sin(d) * Math.sin(a), Math.cos(d)], e = [-Math.sin(a), Math.cos(a), 0]; return [0, 1, 2].map(function (i) { return n[i] * Math.cos(pa) + e[i] * Math.sin(pa); }); })();

  /* les noms : constellations, étoiles de première grandeur, planètes, Lune. Placés là où ils ne touchent ni le texte ni un autre nom. */
  function noms() {
    if (!NO) return; var M = MOTS[lv || lg()], L = [];
    function dans(p, m) { if (PO) return false; if (DM) return p && p[2] > .02 && Math.hypot(p[0] - DM[0], p[1] - DM[1]) < DM[2] - 12 - Math.max(0, m); return p && p[0] > m && p[0] < W - m && p[1] > m && p[1] < HZ - 40 && p[2] > .05; }
    CON.forEach(function (c) { /* sous la figure, ou au-dessus si la place est prise */
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0; c.pts.forEach(function (v) { var p = proj(v); if (dans(p, -30)) { n++; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } });
      if (!TRACES || !c.vis || n < c.pts.length * .5) return; L.push({ t: c.z != null ? M.zo[c.z] : M.co[c.c], k: 'c', x: (x0 + x1) / 2, y: y1 + 17, y2: y0 - 15, x0: x0, x1: x1, ym: (y0 + y1) / 2, pr: 2 });
    });
    ETO.forEach(function (e) { var p = proj(e.v); if (dans(p, 10)) L.push({ t: M.et[e.k], k: 'e', x: p[0], y: p[1], dx: 9 + Math.max(0, 1.6 - e.m) * 2, pr: 1 }); });
    if (PLE) { var pp = proj(PLE); if (dans(pp, 10)) L.push({ t: M.pm, k: 'e', x: pp[0], y: pp[1], dx: 13, pr: 1 }); }
    if (!JOUR) [M31, M42].forEach(function (v, i) { var p = proj(v); if (dans(p, 10)) L.push({ t: M.ne[i], k: 'e', x: p[0], y: p[1], dx: i ? 12 : 24, pr: 1.5 }); });
    if (NB) CORPS.forEach(function (c) { var p = proj(c.v); if (dans(p, 10) && c.m < 2.5) L.push({ t: M.pl[c.i], k: 'a', x: p[0], y: p[1], dx: 10, pr: 0 }); });
    var ps = !NUITS && proj(SOL); if (ps && ps[0] > 10 && ps[0] < W - 10 && ps[1] > 10 && ps[2] > .02 && libreLune(ps[0], ps[1]) > .6) L.push({ t: M.so, k: 'l', x: ps[0], y: ps[1], dx: RL() + 13, pr: 0 });
    if (LUNE) { var pl = proj(LUNE.v); if (dans(pl, 10) && libreLune(pl[0], pl[1]) > .6) L.push({ t: M.ph[LUNE.nom], k: 'l', x: pl[0], y: pl[1], dx: RL() + 12, pr: 0 }); }
    L.sort(function (a, b) { return a.pr - b.pr; });
    NO.innerHTML = L.map(function (e) { return '<span class="' + e.k + '">' + esc(e.t) + '</span>'; }).join('');
    var pris = [], T = [], OB = L.filter(function (e) { return e.k !== 'c'; }).map(function (e) { var d = e.dx - 2; return { x: e.x, y: e.y, r: [e.x - d, e.y - d, e.x + d, e.y + d] }; }); BRI.forEach(function (v) { var p = proj(v); if (dans(p, 0)) OB.push({ x: p[0], y: p[1], r: [p[0] - 5, p[1] - 5, p[0] + 5, p[1] + 5] }); }); for (var i = 0; i < NT; i++) T.push([TX[i * 4] - 12, TX[i * 4 + 1] - 8, TX[i * 4 + 2] + 12, TX[i * 4 + 3] + 8]);
    var bas = DM ? 1e9 : JOUR ? HZ - 44 : HZ - F * .135; T = T.concat(VIDES); T.push([ZC[0] - 6, ZC[1] - 6, ZC[2] + 6, ZC[3] + 6]);
    var SG = []; CON.forEach(function (c) { if (c.vis && TRACES) c.sg.forEach(function (g) { var a = proj(g[0]), b = proj(g[1]); if (g.ok && a && b) SG.push([a[0], a[1], b[0], b[1]]); }); });
    function coupe(b) { return SG.some(function (g) { /* le segment traverse-t-il le rectangle ? */
      var t0 = 0, t1 = 1, dx = g[2] - g[0], dy = g[3] - g[1], pq = [[-dx, g[0] - b[0]], [dx, b[2] - g[0]], [-dy, g[1] - b[1]], [dy, b[3] - g[1]]];
      for (var i = 0; i < 4; i++) { var p = pq[i][0], q = pq[i][1]; if (!p) { if (q < 0) return false; } else { var r = q / p; if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } } } return true; }); }
    function libre(b, e) { if (DM && [[0, 1], [0, 3], [2, 1], [2, 3]].some(function (k) { return Math.hypot(b[k[0]] - DM[0], b[k[1]] - DM[1]) > DM[2] - 13; })) return false; if (b[0] < 14 || b[2] > W - 14 || b[1] < 12 || b[3] > bas) return false; return !T.concat(pris).some(function (r) { return b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1]; }) && !OB.some(function (o) { return (e.k === 'c' || Math.abs(o.x - e.x) + Math.abs(o.y - e.y) > 3) && b[0] < o.r[2] && b[2] > o.r[0] && b[1] < o.r[3] && b[3] > o.r[1]; }) && !coupe(b); }
    $('span', NO).forEach(function (s, i) {
      var e = L[i], w = s.offsetWidth, hh = s.offsetHeight, essais = e.k === 'c' ? [[e.x - w / 2, e.y - hh / 2], [e.x - w / 2, e.y2 - hh / 2], [e.x0, e.y - hh / 2], [e.x1 - w, e.y - hh / 2], [e.x0, e.y2 - hh / 2], [e.x1 - w, e.y2 - hh / 2], [e.x1 + 14, e.ym - hh / 2], [e.x0 - 14 - w, e.ym - hh / 2]] : [[e.x + e.dx, e.y - hh / 2], [e.x - e.dx - w, e.y - hh / 2], [e.x - w / 2, e.y - e.dx - hh - 2], [e.x - w / 2, e.y + e.dx + 2], [e.x - e.dx * .7 - w, e.y + e.dx * .7], [e.x - e.dx * .7 - w, e.y - e.dx * .7 - hh], [e.x + e.dx * .7, e.y + e.dx * .7], [e.x + e.dx * .7, e.y - e.dx * .7 - hh]], ok = null;
      essais.some(function (t) { var b = [t[0] - 5, t[1] - 3, t[0] + w + 5, t[1] + hh + 3]; if (libre(b, e)) { ok = t; pris.push([b[0] - 6, b[1] - 7, b[2] + 6, b[3] + 7]); return true; } });
      if (ok) s.style.transform = 'translate(' + ok[0].toFixed(1) + 'px,' + ok[1].toFixed(1) + 'px)'; else s.style.display = 'none';
    });
  }
  /* la Lune et le Soleil passent derrière les mots comme derrière un nuage : entiers tant qu'ils ne les touchent pas, puis éclipsés d'un coup, jamais à demi */
  function libreLune(x, y) { var m = 1e9, r = RL(); for (var i = 0; i < NT; i++) { var dx = Math.max(TX[i * 4] - x, x - TX[i * 4 + 2], 0), dy = Math.max(TX[i * 4 + 1] - y, y - TX[i * 4 + 3], 0); m = Math.min(m, Math.hypot(dx, dy)); } return Math.max(0, Math.min(1, (m - r + 1) / 7)); }
  function RL() { return W < 700 ? 13 : 16; } /* rayon de la Lune, grossie pour que sa phase se lise */

  /* ───────── le dessin ───────── */
  /* p : la nuit (0 = heure bleue, 1 = nuit close), d'après la hauteur réelle du Soleil et l'entrée du pied dans l'écran ; DJ : le jour (0 = Soleil couché, 1 = plein jour) */
  var COMMUN = '#version 300 es\nprecision highp float;precision highp int;\nuniform vec2 R,O;uniform float F,HZ,p,GA,DJ,HA;uniform vec3 DM,PO;uniform vec4 TX[28],ZC,ZB;uniform int NT;\n' +
    /* la lueur de l'horizon, bande posée sur lui : x va de -1 (levant, à gauche) à 1 (couchant, à droite) ; elle est un peu plus haute du côté du Soleil
       et sa hauteur (en focales, soit à peu près des radians) baisse quand la nuit tombe */
    'float cote(float x){float d=x-GA;return exp(-d*d/1.1);}\n' +
    'float haut(float x){return HA*mix(.78,.43,p)*(.80+.30*cote(x));}\n' +
    /* vers le pôle céleste : l'axe de la caméra passe par lui (latitude de Paris) ; x vers l'est, y vers le zénith */
    'const float SL=.75305,CL=.65796;\nvec2 pol(vec3 c){vec3 q=vec3(-c.x,c.y*CL+c.z*SL,c.y*SL-c.z*CL);float k=PO.z/(1.+max(q.z,-.9));return PO.xy+vec2(q.x,-q.y)*k;}\n' +
    'vec3 lop(vec2 s){vec2 u=vec2(s.x-PO.x,PO.y-s.y)/PO.z;float r2=dot(u,u);vec3 q=vec3(2.*u,1.-r2)/(1.+r2);return vec3(-q.x,q.y*CL+q.z*SL,q.y*SL-q.z*CL);}\n' +
    'float boite(vec2 s,vec4 b){vec2 d=max(b.xy-s,s-b.zw);return length(max(d,0.))+min(max(d.x,d.y),0.);}\n' +
    /* 0 sur un mot, 1 loin de tout texte */
    'float voile(vec2 s){float a=1.;for(int i=0;i<28;i++){if(i>=NT)break;a*=smoothstep(1.,20.,boite(s,TX[i]));}return a;}\n';
  var VQ = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  /* le fond : couleur du ciel selon l'heure, lueur de l'horizon, Voie lactée, galaxie et nébuleuse, halos du Soleil et de la Lune ; calculé à demi-taille, seulement quand quelque chose change */
  var FA = COMMUN + 'out vec4 o;uniform float S,LV;uniform mat3 GI;uniform vec4 LU;uniform vec3 SD,DS[4],JC[3],JF;\n' +
    'float h3(vec3 v){return fract(sin(dot(v,vec3(127.1,311.7,74.7)))*43758.5453);}\n' +
    'float n3(vec3 v){vec3 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}\n' +
    'float f3(vec3 v){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(v);v=v*2.03+11.3;a*=.5;}return s;}\n' +
    'void main(){vec2 s=vec2(gl_FragCoord.x,R.y*S-gl_FragCoord.y)/S,u=vec2(s.x-R.x*.5-O.x,HZ+O.y-s.y)/F;float r2=dot(u,u);vec3 d=vec3(2.*u,1.-r2)/(1.+r2);vec2 qd=vec2(0.);if(DM.z>0.){qd=(s-DM.xy)/DM.z;float ql=length(qd);vec2 qi=ql>1.?qd/(ql*ql):qd;r2=dot(qi,qi);d=vec3(2.*qi.x,1.-r2,2.*qi.y)/(1.+r2);}if(PO.z>0.)d=lop(s-O);\n' +
    'float alt=asin(clamp(d.y,-1.,1.)),a=max(alt,0.),x=u.x*F*2./R.x;if(DM.z>0.||PO.z>0.){u.y=d.y/(1.+length(d.xz));x=GA+(1.-dot(normalize(d.xz+1e-5),normalize(SD.xz+1e-5)))*1.05;}float co=cote(x),t=max(u.y*2.,0.)/haut(x)+.17*(1.-co),nu=smoothstep(.5,1.,p),su=PO.z>0.?smoothstep(-.45,.10,d.z):0.;alt=mix(alt,1.57,su);a=max(alt,0.);t+=2.*su;\n' +
    'vec3 nuit=mix(vec3(.011,.019,.066),vec3(.046,.072,.215),exp(-a*2.3)),bleu=mix(vec3(.060,.100,.270),vec3(.135,.200,.420),exp(-a*2.));vec3 c=mix(bleu,nuit,smoothstep(0.,.85,p));\n' +
    /* Voie lactée, en coordonnées galactiques : plus chaude vers le centre de la Galaxie */
    'vec3 g=GI*d;float b=asin(clamp(g.z,-1.,1.)),cen=.5+.5*g.x/max(length(g.xy),1e-4),wd=mix(.13,.22,cen),mw=exp(-b*b/(wd*wd))*(.45+.55*cen)*(.35+1.3*f3(g*5.));\n' +
    'mw*=1.-.7*smoothstep(.44,.72,f3(g*vec3(8.,8.,19.)+3.))*exp(-b*b/.006);c+=mix(vec3(.50,.60,.92),vec3(.86,.74,.66),cen*cen*.7)*mw*.16*nu*smoothstep(.02,.5,a);\n' +
    /* la galaxie d'Andromède (allongée selon son grand axe), la nébuleuse d'Orion, le voile des Pléiades */
    'vec3 w=d-DS[0]*dot(d,DS[0]);float la=dot(w,DS[1]),lb=length(w-DS[1]*la);c+=vec3(.80,.84,1.)*(.10*exp(-la*la/.0007-lb*lb/.00006)+.15*exp(-(la*la+lb*lb)/.00002))*nu*step(0.,dot(d,DS[0]));\n' +
    'float dn=1.-dot(d,DS[2]);c+=vec3(1.,.62,.78)*.20*exp(-dn/.00004)*nu;dn=1.-dot(d,DS[3]);c+=vec3(.55,.72,1.)*.07*exp(-dn/.00012)*nu;\n' +
    /* la lueur de l'horizon : le couchant ou l'aube du côté du Soleil, puis les lumières de la ville quand la nuit est close */
    'vec3 r=vec3(1.,.89,.66);r=mix(r,vec3(.99,.73,.43),smoothstep(.02,.11,t));r=mix(r,vec3(.90,.50,.36),smoothstep(.07,.23,t));r=mix(r,vec3(.62,.30,.38),smoothstep(.15,.39,t));r=mix(r,vec3(.33,.20,.40),smoothstep(.30,.60,t));r=mix(r,vec3(.14,.13,.33),smoothstep(.48,.82,t));\n' +
    'c=mix(r,c,smoothstep(.58,1.,t));\n' +
    /* le jour : un bleu d'encre (JC, voir JR), plus clair vers l'horizon, la brume ivoire, le halo du Soleil ; les teintes se réchauffent quand le Soleil est bas */
    'if(DJ>0.){float an=acos(clamp(dot(d,SD),-1.,1.))+4.*su,sb=exp(-max(SD.y,0.)*7.);\n' +
    'vec3 jo=mix(JC[0],JC[1],exp(-a*JF.x));jo=mix(jo,JC[2],exp(-a*JF.y)*JF.z);float pr=exp(-an*1.1);jo=mix(jo,r,(1.-smoothstep(.04,.42,t))*sb*.8*pr);\n' +
    'jo=mix(jo,vec3(1.,.86,.60),sb*.7*exp(-a*7.)*pr);\n' +
    'jo=mix(jo,mix(vec3(1.,.97,.87),vec3(1.,.84,.56),sb),clamp(.66*exp(-an/.05)+.30*exp(-an/.20)+.12*exp(-an/.7),0.,1.)*smoothstep(-.08,.02,SD.y));\n' +
    'c=mix(c,jo,DJ);}\n' +
    'if(LU.z>0.){float dm=length(s-LU.xy-O)/LU.z;c+=vec3(.72,.80,1.)*(.2+.8*LU.w)*mix(.3,1.,LV)*(1.-.85*DJ)*(.20*exp(-dm/2.2)+.05*exp(-dm/9.));}\n' +
    /* hors du cadran : la nuit, où sa lueur déborde un peu */
    'if(DM.z>0.){float ql=length(qd),de=(ql-1.)*DM.z;vec3 h=mix(vec3(.010,.016,.050),vec3(.052,.076,.150),DJ);h=mix(h,h*.55,smoothstep(0.,1.,s.y/R.y));if(de>-1.)c=mix(c,h+c*(.34*exp(-max(de,0.)/16.)+.16*exp(-max(de,0.)/64.)),smoothstep(-.6,.6,de));}\n' +
    'o=vec4(c,1.);}';
  /* l'assemblage : le fond, le Soleil, la Lune et son visage, une étoile filante de loin en loin */
  var FB = COMMUN + 'out vec4 o;uniform sampler2D TF;uniform vec2 CS;uniform float D,FT,FM,LV;uniform vec4 LU,FI,SO;uniform vec2 LD,LN;uniform vec3 SC;\n' +
    'float h2(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}\n' +
    'float vn(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}\n' +
    /* le grain qui efface les marches du dégradé : tiré en nombres entiers, pour qu'aucune trame régulière n'apparaisse, quel que soit l'écran */
    'float hd(vec2 q){uvec2 v=uvec2(q);v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v=v^(v>>16u);v.x+=v.y*1664525u;v.y+=v.x*1664525u;v=v^(v>>16u);return float((v.x^v.y)>>8u)*5.9604645e-8;}\n' +
    /* les mers de la Lune, dans son propre repère : x vers la mer des Crises (à droite quand son nord est en haut), y vers son nord */
    'float me(vec2 q,vec2 c,vec2 r){vec2 d=(q-c)/r;return exp(-dot(d,d));}\n' +
    'float mers(vec2 q){return me(q,vec2(-.25,.52),vec2(.30,.24))+me(q,vec2(.26,.45),vec2(.17,.17))+me(q,vec2(.50,.16),vec2(.20,.17))+me(q,vec2(.80,.29),vec2(.075,.11))+me(q,vec2(.74,-.12),vec2(.10,.15))+me(q,vec2(.54,-.27),vec2(.08,.08))+me(q,vec2(-.25,-.36),vec2(.20,.16))+me(q,vec2(-.56,-.41),vec2(.09,.10))+me(q,vec2(-.62,.18),vec2(.22,.36))+me(q,vec2(-.38,-.05),vec2(.16,.14))+me(q,vec2(.06,.22),vec2(.08,.07))+.8*me(q,vec2(-.05,.80),vec2(.42,.05));}\n' +
    'void main(){vec3 c=texture(TF,gl_FragCoord.xy/CS).rgb;vec2 s=vec2(gl_FragCoord.x,CS.y-gl_FragCoord.y)/D;\n' +
    /* le Soleil : un disque clair et sa couronne, coupé par l'horizon */
    'if(SO.z>0.){vec2 w=(s-SO.xy-O)/SO.z;float r=length(w),h=smoothstep(HZ+O.y+1.,HZ+O.y-2.,s.y);if(DM.z>0.)h=smoothstep(DM.z+.5,DM.z-.5,length(s-DM.xy));if(PO.z>0.)h=smoothstep(-.004,.004,lop(s-O).y);if(r<7.){c=mix(c,SC,.7*exp(-max(r-1.,0.)*1.5)*SO.w*h);c=mix(c,mix(SC,vec3(1.),.55),smoothstep(1.+.8/SO.z,1.-.8/SO.z,r)*SO.w*h);}}\n' +
    /* la Lune : sa phase tournée vers le Soleil, ses mers ; de jour, seule sa part éclairée se voit, pâle sur l'azur */
    'if(LU.z>0.){vec2 w=(s-LU.xy-O)/LU.z;float r=length(w);if(r<1.15){vec2 n=vec2(-LD.y,LD.x);vec2 k=vec2(dot(w,LD),dot(w,n));float xt=-(2.*LU.w-1.)*sqrt(max(0.,1.-k.y*k.y)),lit=smoothstep(-.05,.05,k.x-xt),mu=sqrt(max(0.,1.-r*r));\n' +
    'vec2 q=vec2(dot(w,vec2(-LN.y,LN.x)),dot(w,LN));float mer=smoothstep(.34,.72,mers(q)+.22*(vn(q*7.+3.)-.5)),ty=me(q,vec2(-.14,-.68),vec2(.06,.06));\n' +
    'vec3 m=vec3(1.,.975,.92)*(.74+.26*mu)*(1.-.25*mer+.10*ty)*lit+vec3(.10,.13,.20)*(1.-lit)*(.5+.5*mu);m=mix(m,mix(c,vec3(1.),.80*(1.-.30*mer)),DJ);\n' +
    'c=mix(c,m,smoothstep(1.+.8/LU.z,1.-.8/LU.z,r)*LV*mix(1.,lit,DJ));}}\n' +
    'if(FT>=0.){float L=length(FI.zw);vec2 n=FI.zw/L,w=s-FI.xy-FI.zw*FT;float al=-dot(w,n),pe=dot(w,vec2(-n.y,n.x)),en=sin(3.14159*FT),I=(step(0.,al)*exp(-al/(L*.6*en+8.)*3.)*(exp(-pe*pe/.46)+.16*exp(-pe*pe/5.))+exp(-dot(w,w)/1.5)+.3*exp(-dot(w,w)/11.))*en*FM;if(I>.004)c+=vec3(1.,.97,.9)*I*voile(s);}\n' +
    'o=vec4(c+(hd(gl_FragCoord.xy)+hd(gl_FragCoord.xy+vec2(517.,131.))-1.)/255.,1.);}';
  /* les étoiles : des points, plus gros et auréolés pour les brillantes, avec une fine aigrette pour les toutes premières ; elles scintillent, davantage et en couleurs près de l'horizon,
     et s'effacent dans la lueur et sous les mots. De jour, seules celles du catalogue restent, dorées, comme sur une carte ; elles brillent légèrement
     (demande du 23 décembre 2026) : un cœur clair, une auréole qui s'ajoute au ciel sans le masquer, un scintillement lent et, de loin en loin, un éclat bref en croix (ec). */
  var VE = COMMUN + 'in vec3 a;in vec3 b;in vec2 e;uniform mat3 MV;uniform float D,T,LIM;out vec4 vc;out vec3 vk;\n' +
    'void main(){vec3 c=MV*a;float k=F/(1.+c.z);vec2 s=vec2(R.x*.5+c.x*k,HZ-c.y*k)+O;float m=e.x,alt=asin(clamp(c.y,-1.,1.)),x=c.x*k*2./R.x,uy=2.*c.y/(1.+c.z);if(DM.z>0.){k=DM.z/(1.+max(c.y,-.5));s=DM.xy+vec2(c.x,c.z)*k;x=GA;uy=2.*c.y/(1.+length(c.xz));}if(PO.z>0.){s=pol(c)+O;x=GA;uy=2.*c.y/(1.+length(c.xz));}\n' +
    'if((DM.z<=0.&&PO.z<=0.&&c.z<-.86)||m>90.||s.x<-40.||s.x>R.x+40.||s.y<-40.||c.y<0.){gl_Position=vec4(2.,2.,2.,1.);return;}\n' +
    'float pla=step(e.y,-.5),rc=max(.5,2.3-.36*m),I=m<5.2?min(1.,1.32-.13*m):.62*pow(10.,-.2*(m-5.2)),ho=m<2.4?rc*(2.8+(2.4-m)*2.2):rc*2.1,ec=pow(max(0.,sin(T*(.55+e.y*.35)+e.y*57.)),28.)*step(m,3.7)*(1.-pla)*DJ,ai=clamp((1.25-m)*.7,0.,1.)*(1.-.45*DJ)+.7*ec;ho=min(mix(ho,max(ho,rc*3.8),DJ)*(1.+.9*ai),26.);\n' +
    'float am=mix(.06+.40*exp(-alt/.30),.34,DJ)*(1.-pla)*step(m,5.2),ph=T*(5.3+e.y*4.9)+e.y*91.,tw=1.+am*(.6*sin(T*(2.1+e.y*3.7)+e.y*40.)+.4*sin(ph))+.45*ec;\n' +
    'float t=uy/haut(x)+.17*(1.-cote(x)),vis=mix(smoothstep(LIM+.9,LIM-.9,m),1.,pla)*mix(smoothstep(.34,1.05,t),1.,DJ)*smoothstep(.0,mix(.07,.16,DJ),alt)*voile(s);\n' +
    'vec3 col=mix(b,b*vec3(1.,.84,.66),exp(-alt/.13));col*=1.+am*step(m,2.6)*.6*vec3(sin(ph*1.3),sin(ph*1.3+2.1),sin(ph*1.3+4.2));col=mix(col,vec3(1.,.86,.56),DJ*.9);\n' +
    'float px=max(1.,2.*ho*D);vk=vec3(rc/ho,max(m<2.4?.20+.10*(2.4-m):0.,.34*DJ),ai);vc=vec4(col*I*tw*vis*min(1.,2.*ho*D)*mix(1.,.9,DJ),DJ*min(1.,I*vis*1.2));\n' +
    'gl_PointSize=px;gl_Position=vec4(s.x/R.x*2.-1.,1.-s.y/R.y*2.,0.,1.);}';
  var FE = '#version 300 es\nprecision highp float;in vec4 vc;in vec3 vk;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float h=1.-r,ai=vk.z*(exp(-abs(q.x)/(vk.x*.22))*exp(-abs(q.y)*3.2)+exp(-abs(q.y)/(vk.x*.22))*exp(-abs(q.x)*3.2))*.5*h;float cz=exp(-r*r/(vk.x*vk.x)*1.3),au=vk.y*h*h*h+ai;o=vec4(vc.rgb*(cz+au)+vec3(1.,.96,.86)*cz*cz*.35*min(1.,vc.a*4.),vc.a*min(1.,cz+.25*au));}';
  /* les tracés : un fil d'or d'étoile en étoile, qui s'arrête avant de les toucher. Chaque figure se trace à son tour après le défilé de l'arrivée (f porte 1 + son rang, entre 0 et 1) ;
     une pointe claire mène le trait, puis, de loin en loin, un éclat court le long de la figure */
  var VL = COMMUN + 'in vec3 a;in vec3 b;in vec3 e;in float f;uniform mat3 MV;out vec3 vl;out vec2 vs;flat out float vf;\n' +
    'vec3 pr(vec3 v){vec3 c=MV*v;if(DM.z>0.){float q=DM.z/(1.+max(c.y,-.5));return vec3(DM.xy+vec2(c.x,c.z)*q,c.y);}if(PO.z>0.)return vec3(pol(c)+O,c.y);float k=F/(1.+max(c.z,-.8));return vec3(vec2(R.x*.5+c.x*k,HZ-c.y*k)+O,c.y);}\n' +
    'void main(){float ga=(length(a)-1.)*16.,gb=(length(b)-1.)*16.;vec3 ua=normalize(a),ub=normalize(b),A=pr(ua),B=pr(ub);vec2 d=B.xy-A.xy;float L=max(length(d),1e-3);d/=L;float k=min(1.,L*.5/(ga+gb));if(DM.z>0.){ga*=.5;gb*=.5;}vec2 s=mix(A.xy+d*ga*k,B.xy-d*gb*k,e.x)+vec2(-d.y,d.x)*e.y*3.;\n' +
    'vec3 ca=MV*ua,cb=MV*ub;if((DM.z<=0.&&PO.z<=0.&&min(ca.z,cb.z)<-.7)||max(A.z,B.z)<.02||L<10.||f<.5){gl_Position=vec4(2.,2.,2.,1.);return;}\n' +
    'vl=vec3(e.y,e.z,mix(A.z,B.z,e.x));vs=s;vf=f-1.;gl_Position=vec4(s.x/R.x*2.-1.,1.-s.y/R.y*2.,0.,1.);}';
  var FL = COMMUN + 'in vec3 vl;in vec2 vs;flat in float vf;out vec4 o;uniform float TR,T,VI;void main(){float fz=mix(34.,64.,smoothstep(500.,1100.,R.x)),al=asin(clamp(vl.z,-1.,1.)),tr=clamp((TR-vf*1.1)/1.7,0.,1.),x=abs(vl.x)*3.;\n' +
    'float lieu=smoothstep(mix(.05,.03,DJ),mix(.24,.13,DJ),al)*voile(vs)*smoothstep(6.,fz,boite(vs,ZC))*smoothstep(4.,fz*.6,boite(vs,ZB)),trace=smoothstep(vl.y-.03,vl.y+.03,tr*1.06)*min(1.,tr*1.6);\n' +
    'float cy=17.+vf*9.,tg=mod(T+vf*53.,cy),ec=(exp(-pow((vl.y-tg/2.6)/.03,2.))*step(1.,tr)+exp(-pow((vl.y-tr*1.06)/.03,2.))*step(tr,.999)*step(.001,tr))*VI;\n' +
    'float fil=(1.-smoothstep(.19,.95,x))*mix(.62,.74,DJ),aura=exp(-x*x/2.6),A=min(1.,(fil*(1.+.6*ec)+aura*(.09+.22*ec))*lieu*trace);o=vec4(mix(mix(vec3(.96,.80,.52),vec3(1.,.82,.46),DJ),vec3(1.,.95,.80),min(1.,ec))*A,A);}';

  /* ESSAI pm=1, « La ligne d'horizon » : sous l'horizon, l'eau reflète le ciel et le titre dressé à contre-jour */
  var FW = '#version 300 es\nprecision highp float;precision highp int;out vec4 o;uniform sampler2D TS,TM,TB;uniform vec2 CS;uniform float D,T,HS,F,W,DJ,NU,OX,RG,KF,OP;uniform vec4 LE,SO,LU,DV;uniform vec3 SD,LD,SC,FO,EN;\n' +
    'float h2(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}\n' +
    'float hd(vec2 q){uvec2 v=uvec2(q);v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v=v^(v>>16u);v.x+=v.y*1664525u;v.y+=v.x*1664525u;v=v^(v>>16u);return float((v.x^v.y)>>8u)*5.9604645e-8;}\n' +
    /* bruit de valeur et sa pente */
    'vec3 vn(vec2 v){vec2 i=floor(v),f=fract(v),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);float a=h2(i),b=h2(i+vec2(1,0)),c=h2(i+vec2(0,1)),d=h2(i+1.);return vec3(mix(mix(a,b,u.x),mix(c,d,u.x),u.y),du*vec2(mix(b-a,d-c,u.y),mix(c-a,d-b,u.x)));}\n' +
    /* la pente de l'eau : quatre trains de rides ; chacun s'efface quand un point de l'écran en couvre plusieurs, et passe alors dans la rugosité */
    'vec2 pente(vec2 P,vec2 e,out float ru){vec2 g=vec2(0.);ru=0.;float f=1.1,a=.040;mat2 m=mat2(.8,.6,-.6,.8);vec2 q=P;for(int i=0;i<5;i++){vec2 fr=vec2(f*.62,f);float t=T*sqrt(f)*.55;vec2 k=max(fr*e*1.4,0.);float w=exp(-dot(k,k));vec3 n=vn(q*fr+vec2(t*.35,-t)*(mod(float(i),2.)<1.?1.:-.8)+float(i)*17.3);g+=n.yz*vec2(.62,1.)*a*w;ru+=a*a*.9*(1.-w*w);f*=1.93;a*=.80;q=q+g*.35;}ru=sqrt(ru);return g;}\n' +
    'vec3 vers(vec3 v,vec2 g){vec3 n=normalize(vec3(-g.x,1.,-g.y));return reflect(v,n);}\n' +
    'vec2 ec(vec3 c){float k=F/(1.+c.z);return vec2(W*.5+c.x*k,HS-abs(c.y)*k);}\n' +
    'vec3 ciel(vec2 q){q.x=abs(q.x);q.x=W-abs(W-q.x);return texture(TS,vec2(q.x/W,1.-clamp(q.y,1.,HS-1.)/HS)).rgb;}\n' +
    /* le titre dans l'eau : net là où les rides se voient, fondu en hauteur là où elles sont trop fines pour l'écran (TB) */
    'float lettres(vec2 q,float k){vec2 m=(q-LE.xy)/(LE.zw-LE.xy);if(m.x<0.||m.x>1.||m.y<0.||m.y>1.)return 0.;return mix(texture(TM,m).r,texture(TB,m).r,k);}\n' +
    'void main(){vec2 s=vec2(gl_FragCoord.x,CS.y-gl_FragCoord.y)/D;float gr=(hd(gl_FragCoord.xy)+hd(gl_FragCoord.xy+vec2(517.,131.))-1.)/255.;\n' +
    'if(s.y<HS){o=vec4(texelFetch(TS,ivec2(gl_FragCoord.x,gl_FragCoord.y-(CS.y-HS*D)),0).rgb,1.);return;}\n' +
    'float yb=s.y-HS+.5,pf=smoothstep(150.,290.,yb);if(pf>=1.){o=vec4(FO+gr,1.);return;}float xf=(s.x-W*.5)/F,fp=F*.5*(1.+xf*xf),az=2.*atan(xf);vec3 v=normalize(vec3(sin(az),-yb/fp,cos(az)));vec2 P=v.xz/max(-v.y,1e-4),e=vec2(1./yb,fp/(yb*yb));\n' +
    'float ru;vec2 g=pente(P,e,ru);float sg=ru*RG+.002;vec3 c=vec3(0.);float st=0.;for(int i=0;i<5;i++){float z=(float(i)-2.)*.75,w=exp(-z*z*.5);c+=ciel(ec(vers(v,g+vec2(0.,z*sg))))*w;st+=w;}c/=st;\n' +
    'c=mix(c,EN,OP*lettres(ec(vers(v,g)),KF*smoothstep(.15,.95,ru/.0597)));\n' +
    'float ct=clamp(-v.y,0.,1.),fr=.02+.98*pow(1.-ct,3.4);\n' +
    /* le chemin de lumière du Soleil ou de la Lune : la part des facettes qui le renvoient vers nous */
    'vec3 li=vec3(0.);for(int k=0;k<2;k++){vec4 A=k==0?SO:LU;vec3 L=k==0?SD:LD;if(A.z<=0.)continue;vec3 h=normalize(L-v);vec2 n=-h.xz/max(h.y,.05)-g*1.0;float sx=.030+ru*.8,sz=.055+ru*1.1,pr=exp(-n.x*n.x/(2.*sx*sx)-n.y*n.y/(2.*sz*sz));vec3 b=vn(P*vec2(9.,15.)+vec2(T*.4,-T*1.3));vec3 b2=vn(P*vec2(23.,31.)-vec2(T*.5,T*1.9));float sc=smoothstep(.55,.95,b.x*.6+b2.x*.55);sc=mix(sc,.35,smoothstep(1.,6.,P.y*.35));li+=(k==0?SC*vec3(1.,.94,.80):vec3(.86,.90,1.)*.8)*A.w*pr*(.10+1.5*sc);}\n' +
    /* la lumière passe sous la devise sans la troubler */
    'vec2 dv=max(DV.xy-s,s-DV.zw);li*=mix(.22,1.,smoothstep(0.,30.,length(max(dv,0.))));c=mix(FO,c,clamp(fr*1.25,0.,1.)*(1.-pf))+li*(.35+.65*fr)*(1.-smoothstep(85.,190.,yb));o=vec4(c+gr,1.);}';
  var RUG = +(/[?&]rg=([\d.]+)/.exec(location.search) || [0, .14])[1], LM = [0, 0, 0, 0];
  function toile(w, h) {
    if (!PG.st) { PG.st = gl.createTexture(); PG.sf = gl.createFramebuffer(); PG.tm = gl.createTexture(); PG.tb = gl.createTexture(); PG.w = prog(VQ, FW, ['a']); }
    if (PG.sw !== w || PG.sh !== h) {
      PG.sw = w; PG.sh = h; gl.bindTexture(gl.TEXTURE_2D, PG.st); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
      gl.bindFramebuffer(gl.FRAMEBUFFER, PG.sf); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, PG.st, 0);
      /* le titre, en ombre : le même dessin que le SVG de la page, avec de la marge au-dessus, et son image renversée sous la ligne ; puis le même, fondu en hauteur */
      var sv = q('.pp-w', P), vb = sv.getAttribute('viewBox').split(' ').map(Number), mg = 46, lw = LET[2] - LET[0], k = Math.min(2.5, 2000 / lw), hl = HS - LET[1], ht = mg + hl + mg, cn = function () { var c = document.createElement('canvas'); c.width = Math.ceil(lw * k); c.height = Math.ceil(ht * k); return c; }, A = cn(), B = cn(), x = A.getContext('2d'), y = B.getContext('2d'), ch = $('path', sv).map(function (a) { return new Path2D(a.getAttribute('d')); }), e = lw / vb[2];
      x.fillStyle = '#000'; x.fillRect(0, 0, A.width, A.height); x.fillStyle = '#fff'; [1, -1].forEach(function (g) { x.save(); x.beginPath(); x.rect(0, g > 0 ? 0 : (mg + hl) * k, A.width, g > 0 ? (mg + hl) * k : A.height); x.clip(); x.setTransform(k * e, 0, 0, g * k * e, 0, (mg + hl - g * hl) * k); ch.forEach(function (c) { x.fill(c); }); x.restore(); });
      y.fillStyle = '#000'; y.fillRect(0, 0, B.width, B.height); y.globalCompositeOperation = 'lighter'; var sp2 = F * (.0597 * RUG + .002), n = 24, tot = 0, w2 = []; for (var i = -n; i <= n; i++) { var z = i / n * 2.6; w2.push(Math.exp(-z * z / 2)); tot += w2[w2.length - 1]; } w2.forEach(function (v, i) { y.globalAlpha = v / tot; y.drawImage(A, 0, (i - n) / n * 2.6 * sp2 * k); });
      LM = [0, LET[1] - mg, 0, HS + mg];
      [[PG.tm, A], [PG.tb, B]].forEach(function (a) { gl.bindTexture(gl.TEXTURE_2D, a[0]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, a[1]); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); }); });
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, PG.sf);
  }
  function eau(w1, h1, d, T, sd, dj, qn, lp, lu, lv, sp, so, ox) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w1, h1); gl.disable(gl.BLEND); var u = PG.w.u; gl.useProgram(PG.w.p);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, PG.tm); gl.uniform1i(u.TM, 1); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, PG.tb); gl.uniform1i(u.TB, 2); gl.uniform1f(u.RG, RUG); gl.uniform1f(u.OP, +(/[?&]op=([\d.]+)/.exec(location.search) || [0, .74])[1]); gl.uniform1f(u.KF, +(/[?&]kf=([\d.]+)/.exec(location.search) || [0, .5])[1]); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, PG.st); gl.uniform1i(u.TS, 0);
    gl.uniform2f(u.CS, w1, h1); gl.uniform1f(u.D, d); gl.uniform1f(u.T, calme ? 0 : T); gl.uniform1f(u.HS, HS); gl.uniform1f(u.F, F); gl.uniform1f(u.W, W); gl.uniform1f(u.DJ, dj); gl.uniform1f(u.NU, qn); gl.uniform1f(u.OX, ox); gl.uniform4f(u.LE, LET[0], LM[1], LET[2], LM[3]); gl.uniform4fv(u.DV, DEV);
    var ml = LUNE ? cam(LUNE.v, MA) : [0, -1, 0], sb = Math.exp(-Math.max(sd[1], 0) * 7);
    gl.uniform4fv(u.SO, so); gl.uniform4f(u.LU, lu[0], lu[1], lu[2], lv * (.25 + .75 * lu[3]) * (1 - .7 * dj)); gl.uniform3fv(u.SD, sd); gl.uniform3fv(u.LD, ml); gl.uniform3f(u.SC, 1, .97 - .12 * sb, .86 - .30 * sb);
    var mx = function (a, b, t) { return a.map(function (x, i) { return x + (b[i] - x) * t; }); }; gl.uniform3fv(u.FO, mx([.018, .026, .070], [.074, .108, .205], dj)); gl.uniform3fv(u.EN, mx([.020, .026, .070], [.050, .070, .150], dj));
    quad();
  }
  /* ESSAI pm=2, « Le filé d'étoiles » : chaque étoile laisse la trace de son chemin des dernières heures autour du pôle, comme sur une photographie posée */
  var VP = COMMUN + 'in vec2 a;in vec3 b;in vec3 c;in vec2 e;uniform mat3 MV;uniform float D,AN,T,CA;out vec4 vc;out float vx;\n' +
    'vec3 tour(vec3 v,float t){float k=cos(t),z=sin(t);return vec3(v.x*k-v.y*z,v.x*z+v.y*k,v.z);}\n' +
    'void main(){float an=AN*a.x;vec3 c0=MV*tour(b,an),c1=MV*tour(b,an+.004);vec2 s=pol(c0)+O,d=s-(pol(c1)+O);d/=max(length(d),1e-4);float m=e.x,l=m<2.2?1.5:m<3.4?1.1:m<4.6?.85:.65;s+=vec2(-d.y,d.x)*a.y*(l+.8);\n' +
    'float alt=asin(clamp(c0.y,-1.,1.)),t=2.*c0.y/(1.+length(c0.xz))/haut(GA)+.0,I=m<5.2?min(1.15,1.5-.19*m):.40*pow(10.,-.13*(m-5.2)),q=1.-a.x;\n' +
    'float vis=mix(smoothstep(.30,1.05,t),1.,DJ*.6)*smoothstep(.0,.10,alt)*voile(s)*mix(CA,1.,smoothstep(-6.,118.,boite(s,ZC)));\n' +
    'vec3 cs=max(vec3(0.),mix(vec3(dot(c,vec3(.33))),c,2.1));float fr=fract(e.y*7.31);if(m>2.2)cs=mix(cs,fr<.30?vec3(1.,.80,.50):fr<.62?vec3(1.,.95,.86):vec3(.62,.76,1.),.55);vec3 col=mix(cs,cs*vec3(1.,.84,.62),exp(-alt/.25));col=mix(col,vec3(1.,.80,.47),DJ*.92);vc=vec4(col,DJ)*min(1.,I*vis*(.10+.90*q*q)*.92);vx=a.y*(l+.8)/l;if(e.y<-.5||s.x<-20.||s.x>R.x+20.)vc=vec4(0.);gl_Position=vec4(s.x/R.x*2.-1.,1.-s.y/R.y*2.,0.,1.);}';
  var FP = '#version 300 es\nprecision highp float;in vec4 vc;in float vx;out vec4 o;void main(){float f=1.-smoothstep(.35,1.15,abs(vx));o=vc*f;}';
  function file(commun, T, an) {
    if (!PG.p) { PG.p = prog(VP, FP, ['a', 'b', 'c', 'e']); var z = [], n = 40; for (var i = 0; i <= n; i++) z.push(i / n, -1, i / n, 1); PG.bz = gl.createBuffer(); PG.nz = z.length / 2; gl.bindBuffer(gl.ARRAY_BUFFER, PG.bz); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(z), gl.STATIC_DRAW); }
    var u = commun(PG.p); gl.uniform1f(u.AN, an); gl.uniform1f(u.CA, +(/[?&]ca=([\d.]+)/.exec(location.search) || [0, .2])[1]); gl.uniform1f(u.T, T); gl.bindBuffer(gl.ARRAY_BUFFER, PG.bz); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, PG.be); [[1, 3, 0], [2, 3, 12], [3, 2, 24]].forEach(function (k) { gl.enableVertexAttribArray(k[0]); gl.vertexAttribPointer(k[0], k[1], gl.FLOAT, false, 32, k[2]); gl.vertexAttribDivisor(k[0], 1); });
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, PG.nz, Math.min(NB, CI.ST.length / 3 + FILN)); [1, 2, 3].forEach(function (k) { gl.vertexAttribDivisor(k, 0); }); gl.disableVertexAttribArray(3);
  }
  var FILN = +(/[?&]fn=(\d+)/.exec(location.search) || [0, 2200])[1];
  function moteur() {
    var opt = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: !(window.PP_SW || window.BZ_SW) };
    gl = cv.getContext('webgl2', opt); if (!gl) { P.classList.add('pp-sans'); teinte(); return; }
    sh = function (t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error('pied.js', gl.getShaderInfoLog(x)); return x; };
    prog = function (v, f, at) { var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); at.forEach(function (n, i) { gl.bindAttribLocation(p, i, n); }); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error('pied.js', gl.getProgramInfoLog(p)); var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var k = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[k] = gl.getUniformLocation(p, k); } return { p: p, u: u }; };
    PG.a = prog(VQ, FA, ['a']); PG.b = prog(VQ, FB, ['a']); PG.e = prog(VE, FE, ['a', 'b', 'e']); PG.l = prog(VL, FL, ['a', 'b', 'e', 'f']);
    PG.bq = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, PG.bq); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    PG.be = gl.createBuffer(); PG.bl = gl.createBuffer(); PG.bv = gl.createBuffer();
    /* le fond est gardé dans une texture ; en demi-flottants si possible, pour un dégradé sans marches */
    PG.fl = !!gl.getExtension('EXT_color_buffer_float'); PG.tx = gl.createTexture(); PG.fb = gl.createFramebuffer();
    /* si le navigateur reprend le contexte (trop de dessins ouverts dans la page), le dégradé seul prend le relais ; s'il le rend, le ciel se rallume */
    if (!cv.pp) { cv.pp = 1;
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); gl = null; NB = NL = 0; vif = 0; P.classList.remove('pp-vif'); P.classList.add('pp-sans'); teinte(); });
      cv.addEventListener('webglcontextrestored', function () { PG = {}; fw = fh = 0; moteur(); if (!gl) return; P.classList.remove('pp-sans'); if (CI) { semer(); heure(); } TK = ''; sale = true; plus(); });
    }
  }
  var sh, prog, vis = [0, 0], cur = [0, 0], tk = 0, sale = true, fw = 0, fh = 0, ov = [9, 9], t0 = performance.now(), dern = 0, fil0 = -1;
  function cadre(e) { if (e.tagName === 'P') { var g = document.createRange(); g.selectNodeContents(e); var r = g.getBoundingClientRect(); if (r.width) return r; } return e.getBoundingClientRect(); }
  function meme(a, b) { return a === b || Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 1e-6; }
  /* la barre du haut reste posée sur la page : le pied prend la hauteur qui reste sous elle, pour que la légende ne passe jamais dessous */
  var nbt = -1e9, nbv = -1;
  function barre(ts) {
    if (ts - nbt < 400 && nbv >= 0) return; nbt = ts;
    var n = q('nav.tb'), r = n && n.getBoundingClientRect(), cs = r && r.top < 1 && r.bottom > 0 && r.bottom < innerHeight * .3 && getComputedStyle(n), h = cs && cs.position === 'fixed' && cs.visibility !== 'hidden' && cs.display !== 'none' ? Math.round(r.bottom) : 0;
    if (h !== nbv) { nbv = h; P.style.setProperty('--pp-n', h + 'px'); return true; }
  }
  function mesurer() {
    var b = P.getBoundingClientRect(), w = Math.round(b.width), h = Math.round(b.height), k = w + 'x' + h + P.lang + tic; if (k === TK) return; TK = k;
    W = w; H = HS = h; EAU = PM === 1 && MB.matches;
    if (EAU) { var le = q('.pp-w', P).getBoundingClientRect(); HS = Math.round(le.top - b.top + le.height * .981); LET = [le.left - b.left, le.top - b.top, le.right - b.left, le.top - b.top + le.height]; var dv = cadre(q('.pp-ta,.pp-tag', P)); DEV = [dv.left - b.left, dv.top - b.top, dv.right - b.left, dv.bottom - b.top]; P.style.setProperty('--hz', HS + 'px'); }
    DM = null; if (PM === 3 && MB.matches) { var ca = q('.pp-cad', P).getBoundingClientRect(); DM = [ca.left - b.left + ca.width / 2, ca.top - b.top + ca.height / 2, ca.width / 2 * .945]; }
    PO = PM === 2 && MB.matches ? [W / 2, H - 262, 640] : null;
    F = Math.min(2 * Math.max(W / 4, HS / 2.3), W * 1.45); /* sur un écran étroit, le champ s'élargit : on voit des figures entières */ HZ = EAU ? HS : H - 9;
    var R = $(EAU ? '.pp-ms,.pp-ci' : '.pp-lo svg,.pp-tag,.pp-ta,.pp-in a,.pp-cr,.pp-ci,.pp-t>span', P).slice(0, 28); NT = R.length; R.forEach(function (e, i) { var r = cadre(e); TX.set([r.left - b.left - 9, r.top - b.top - 3, r.right - b.left + 9, r.bottom - b.top + 3], i * 4); });
    /* entre la légende, le titre et les liens : aucun nom du ciel ne s'y glisse */
    var bo = function (s) { var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; $(s, P).forEach(function (e) { var r = cadre(e); x0 = Math.min(x0, r.left - b.left); y0 = Math.min(y0, r.top - b.top); x1 = Math.max(x1, r.right - b.left); y1 = Math.max(y1, r.bottom - b.top); }); return [x0, y0, x1, y1]; }, b1 = bo(EAU ? '.pp-ms,.pp-ci' : '.pp-lo svg,.pp-tag,.pp-ta'), b2 = EAU ? b1 : bo('.pp-li a,.pp-cr'), b3 = EAU ? [-9999, -9999, -9990, -9990] : bo('.pp-ci'), b4 = bo('.pp-t>span');
    var x0 = Math.min(b1[0], b2[0]), x1 = Math.max(b1[2], b2[2]); VIDES = [[x0, b1[3] - 4, x1, b2[1] + 4]];
    /* le bloc central (titre et liens) : aucun tracé ne passe derrière ; la légende a sa propre zone, sauf si elle le touche presque : elle s'y joint alors */
    var z = ZC = [x0, b1[1], x1, b2[3]], zb = ZB = b3;
    if (EAU) VIDES = [[0, 0, W, b1[3] + 10]]; else if (b3[3] < b1[1] + 2 && b1[1] - b3[3] < 130) { VIDES.push([Math.min(x0, b3[0]), Math.min(b3[1], b4[1]) - 4, Math.max(x1, b3[2]), b1[1] + 4]); z = ZC = [Math.min(x0, b3[0]), b3[1], Math.max(x1, b3[2]), z[3]]; zb = ZB = [-9999, -9999, -9990, -9990]; }
    else if (b3[1] > b2[3] - 2 && b3[1] - b2[3] < 130) { VIDES.push([Math.min(x0, b3[0]), b2[3] - 4, Math.max(x1, b3[2]), b3[1] + 4]); z = ZC = [Math.min(x0, b3[0]), z[1], Math.max(x1, b3[2]), b3[3]]; zb = ZB = [-9999, -9999, -9990, -9990]; }
    /* une figure dont trop de fils seraient coupés par le texte ou noyés dans la lueur ne se montre pas */
    if (DM) { ZC = z = b1; ZB = zb = [-9999, -9999, -9990, -9990]; VIDES = []; }
    var bas = DM ? 1e9 : HZ - F * .135, dr = [], pres = function (x, y) { return y > bas || (DM && Math.hypot(x - DM[0], y - DM[1]) > DM[2] - 10) || (x > z[0] - 30 && x < z[2] + 30 && y > z[1] - 30 && y < z[3] + 30) || (x > zb[0] - 22 && x < zb[2] + 22 && y > zb[1] - 22 && y < zb[3] + 22); };
    CON.forEach(function (c) {
      var n = 0, g = 0, ct = 0; c.sg.forEach(function (s) {
        var p = proj(s[0]), q2 = proj(s[1]); s.ok = false; if (!p || !q2 || p[2] < .02 || q2[2] < .02) return; var x = (p[0] + q2[0]) / 2, y = (p[1] + q2[1]) / 2; if (x < 0 || x > W || y < 0) return;
        /* un fil qui plongerait presque entier vers le texte ou la lueur est retiré : pas de bouts perdus ; les autres s'y fondent doucement */
        var k = 0; for (var i = 0; i < 7; i++) if (pres(p[0] + (q2[0] - p[0]) * i / 6, p[1] + (q2[1] - p[1]) * i / 6)) k++; s.ok = k < 4; n++; if (!s.ok) g++; if (Math.hypot(q2[0] - p[0], q2[1] - p[1]) < 10) ct++;
      });
      /* les fils gardés doivent se tenir : un ou deux fils détachés du corps de la figure s'en vont aussi */
      var K = c.sg.filter(function (s) { return s.ok; }), gr = K.map(function (s, i) { return i; }), tete = function (i) { while (gr[i] !== i) i = gr[i]; return i; };
      K.forEach(function (s, i) { for (var j = 0; j < i; j++) { var t = K[j]; if (meme(t[0], s[0]) || meme(t[0], s[1]) || meme(t[1], s[0]) || meme(t[1], s[1])) gr[tete(i)] = tete(j); } });
      var cp = {}, mx = 0; K.forEach(function (s, i) { var k = tete(i); cp[k] = (cp[k] || 0) + 1; mx = Math.max(mx, cp[k]); }); K.forEach(function (s, i) { if (cp[tete(i)] < Math.min(3, mx)) { s.ok = false; g++; } });
      c.vis = n >= Math.ceil(c.sg.length * .5) && g <= n * .45 && ct <= n * .34; c.sg.forEach(function (s) { var v = c.vis && s.ok && TRACES && !PO ? 1 + c.ph : 0; dr.push(v, v, v, v, v, v); });
    });
    if (gl && NL) { gl.bindBuffer(gl.ARRAY_BUFFER, PG.bv); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dr), gl.DYNAMIC_DRAW); }
    noms(); sale = true;
  }
  /* le défilé de l'arrivée : HRW heures en DR secondes ; R0 : son début, à l'horloge du pied (null tant qu'il n'a pas commencé) */
  var HRW = PM === 2 && MB.matches ? 6 : 3, DR = !ROUE ? 0 : HRW > 3 ? 6 : 4.6, R0 = null, fini = 0, cle = '', civ = -1, nv = -1, jv = -1;
  function mul(A, B) { var r = []; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) r.push(A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]); return r; }
  function borne(x) { return Math.max(0, Math.min(1, x)); }
  function placer(ts) {
    tk = 0; if (!P || P.hidden) return; var r = P.getBoundingClientRect(), HV = innerHeight; if (r.top > HV + (vif ? 80 : 700) || r.bottom < -80) return; /* la première image se dessine avant que le pied n'entre, pour qu'il arrive déjà fondu sur son fond peint */
    if (barre(ts || 0)) r = P.getBoundingClientRect(); var p = calme ? 1 : borne((HV - r.top) / (EAU ? HS * 1.12 : DM ? (DM[1] + DM[2]) * 1.12 : r.height) * 1.03); P.style.setProperty('--p', p.toFixed(4));
    mesurer(); if (!gl) return;
    var fixe = window.PP_T != null, T = fixe ? +window.PP_T : (ts - t0) / 1000, anime = !calme && !fixe && vu && !document.hidden;
    /* le défilé se joue à la cadence de l'écran ; ensuite, une image sur deux suffit au scintillement */
    if (anime && ts - dern < (R0 !== null && T - R0 < DR + .2 ? 8 : 30)) { plus(); return; } dern = ts;
    /* le ciel part de trois heures plus tôt et tourne autour du pôle jusqu'au présent, dès que le ciel libre (sous les mots) est à moitié entré dans l'écran */
    var yl = Math.max(ZC[3], ZB[3]), entre = EAU ? r.top + HS * .8 < HV : DM ? r.top + DM[1] + DM[2] * .3 < HV : yl > 0 && yl < H ? r.top + (yl + H) / 2 < HV : p > .5;
    if (window.PP_R0 != null) R0 = +window.PP_R0; else if (R0 === null && pret && (calme || entre)) R0 = calme ? T - 99 : T + .12;
    var w = !DR ? 1 : R0 === null ? 0 : borne((T - R0) / DR), e = w * w * w * (w * (6 * w - 15) + 10), th = (1 - e) * HRW * 15.041 * RAD, co = Math.cos(th), si = Math.sin(th);
    MA = th ? mul(MV, [co, -si, 0, si, co, 0, 0, 0, 1]) : MV;
    /* le Soleil de cet instant donne la couleur du ciel : qn la nuit (de −4° à −15° sous l'horizon), dj le jour (de −5° à +3°) */
    var sd = cam(SOL, MA), sa = Math.asin(borne(sd[1] * .5 + .5) * 2 - 1), qn = NUITS ? 1 : borne((-sa - 4 * RAD) / (11 * RAD)), dj = NUITS ? 0 : borne((sa + 5 * RAD) / (8 * RAD)), pe = Math.min(p, qn); dj = dj * dj * (3 - 2 * dj);
    /* la lueur penche du côté où se trouve le Soleil : à droite le soir, à gauche avant l'aube, au milieu en pleine nuit */
    GA = .8 * sd[0] / (Math.hypot(sd[0], sd[2]) || 1);
    /* la suite : la légende vient avec le défilé, l'heure y court ; puis les fils se tracent et les noms se posent */
    var tt = R0 === null ? -9 : T - R0 - DR - .15, nm = borne((tt - 1.9) / 1.2) * borne((p - .66) * 3.4), cio = R0 === null ? 0 : borne((T - R0) / .7), ci = q('.pp-ci', P);
    if (Math.abs(nm - nv) > .003) { nv = nm; NO.style.opacity = nm.toFixed(3); }
    if (ci && Math.abs(cio - civ) > .003) { civ = cio; ci.style.opacity = cio.toFixed(3); }
    if (R0 !== null) legende(w < 1 ? INST - (1 - e) * HRW * 36e5 : INST);
    if (w === 1 && !fini) { fini = 1; teinte(); } /* le défilé a eu lieu : le fond peint passe à l'heure présente */
    if (Math.abs(dj - jv) > .01) { jv = dj; P.style.setProperty('--j', dj.toFixed(2)); P.classList.toggle('pp-jr', dj > .5); }
    cur[0] += (vis[0] - cur[0]) * (fixe ? 1 : .07); cur[1] += (vis[1] - cur[1]) * (fixe ? 1 : .07);
    /* le ciel flotte très lentement derrière les mots, et suit un peu la souris */
    var ox = DM ? 0 : -cur[0] * 14 + (calme ? 0 : 8 * Math.sin(T * .19)), oy = EAU || DM ? 0 : -cur[1] * 8 - (1 - p) * 56 + (calme ? 0 : 5 * Math.sin(T * .13 + 1)), d = Math.min(2, devicePixelRatio || 1, Math.sqrt(6.5e6 / (W * H))), w1 = Math.round(W * d), h1 = Math.round(H * d), hs = EAU ? Math.round(HS * d) : h1;
    if (cv.width !== w1 || cv.height !== h1) { cv.width = w1; cv.height = h1; sale = true; }
    NO.style.transform = 'translate3d(' + ox.toFixed(2) + 'px,' + oy.toFixed(2) + 'px,0)';
    function commun(g) { var u = g.u; gl.useProgram(g.p); gl.uniform2f(u.R, W, HS); gl.uniform2f(u.O, ox, oy); gl.uniform1f(u.F, F); gl.uniform1f(u.HZ, HZ); gl.uniform1f(u.p, pe); gl.uniform1f(u.GA, GA); gl.uniform1f(u.DJ, dj); gl.uniform1f(u.HA, EAU ? 1.3 : DM ? .78 : 1); gl.uniform3fv(u.DM, DM || [0, 0, 0]); gl.uniform3fv(u.PO, PO || [0, 0, 0]); if (u.TX) { gl.uniform4fv(u.TX, TX); gl.uniform1i(u.NT, NT); } if (u.ZC) gl.uniform4fv(u.ZC, ZC); if (u.ZB) gl.uniform4fv(u.ZB, ZB); if (u.MV) gl.uniformMatrix3fv(u.MV, false, [MA[0], MA[3], MA[6], MA[1], MA[4], MA[7], MA[2], MA[5], MA[8]]); return u; }
    var lp = LUNE && proj(LUNE.v, MA), lu = lp && lp[2] > -.02 ? [lp[0], lp[1], RL(), LUNE.k] : [0, 0, 0, 0], lv = lp ? libreLune(lp[0] + ox, lp[1] + oy) : 0, u;
    var sp = dj > 0 && proj(SOL, MA), so = sp && sp[2] > -.04 ? [sp[0], sp[1], RL(), dj * (.22 + .78 * libreLune(sp[0] + ox, sp[1] + oy))] : [0, 0, 0, 0];
    if (PO) { if (lp && lp[1] < ZC[3] + 40) lu = [0, 0, 0, 0]; if (sp && sp[1] < ZC[3] + 40) so = [0, 0, 0, 0]; }
    /* 1. le fond, quand il a changé */
    var k = [pe.toFixed(3), dj.toFixed(3), th.toFixed(5), sd[0].toFixed(3), sd[1].toFixed(3), lv.toFixed(2)].join();
    if (sale || k !== cle || Math.abs(ox - ov[0]) + Math.abs(oy - ov[1]) > .3) {
      var S = d / 2, a = Math.ceil(W * S), b2 = Math.ceil(HS * S); gl.bindTexture(gl.TEXTURE_2D, PG.tx);
      if (a !== fw || b2 !== fh) { fw = a; fh = b2; gl.texImage2D(gl.TEXTURE_2D, 0, PG.fl ? gl.RGBA16F : gl.RGBA8, a, b2, 0, gl.RGBA, PG.fl ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.bindFramebuffer(gl.FRAMEBUFFER, PG.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, PG.tx, 0); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, PG.fb); gl.viewport(0, 0, a, b2); gl.disable(gl.BLEND); u = commun(PG.a); gl.uniform1f(u.S, S); gl.uniform1f(u.LV, lv); gl.uniform4fv(u.LU, lu); gl.uniform3fv(u.SD, sd); gl.uniform3fv(u.JC, JR.c); gl.uniform3fv(u.JF, EAU ? [2.3, 6.2, .86] : JR.f);
      gl.uniform3fv(u.DS, cam(M31, MA).concat(cam(M31A, MA), cam(M42, MA), cam(PLE || [0, 0, 1], MA)));
      var gi = []; for (var c = 0; c < 3; c++) for (var l = 0; l < 3; l++) gi.push(GAL[l][0] * MA[c * 3] + GAL[l][1] * MA[c * 3 + 1] + GAL[l][2] * MA[c * 3 + 2]); gl.uniformMatrix3fv(u.GI, false, gi);
      quad(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); sale = false; cle = k; ov = [ox, oy];
    }
    /* 2. l'assemblage */
    if (EAU) toile(w1, hs); gl.viewport(0, 0, w1, hs); gl.disable(gl.BLEND); u = commun(PG.b); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, PG.tx); gl.uniform1i(u.TF, 0); gl.uniform2f(u.CS, w1, hs); gl.uniform1f(u.D, d); gl.uniform4fv(u.LU, lu); gl.uniform1f(u.LV, lv); gl.uniform4fv(u.SO, so); var sb = Math.exp(-Math.max(sd[1], 0) * 7); gl.uniform3f(u.SC, 1, .97 - .12 * sb, .86 - .30 * sb);
    var ld = [1, 0], ln = [0, -1], dir = function (v) { var q2 = proj(v, MA), n = q2 && (Math.hypot(q2[0] - lp[0], q2[1] - lp[1]) || 1); return q2 ? [(q2[0] - lp[0]) / n, (q2[1] - lp[1]) / n] : null; };
    if (lp) { ld = dir(LUNE.s) || ld; ln = dir(LUNE.n) || ln; } gl.uniform2fv(u.LD, ld); gl.uniform2fv(u.LN, ln);
    /* les étoiles filantes : la première peu après que les noms se sont posés, puis une toutes les vingt secondes environ, jamais deux pareilles.
       Elles traversent le ciel libre : sous les mots au milieu, de haut en bas sur les côtés, et s'éloignent toujours du texte */
    var ft = -1; if (!calme && pe > .9 && tt > 3.6) {
      if (fil0 < 0) fil0 = T + .5; var fk = Math.max(0, Math.floor((T - fil0) / 19)), al = function (n) { var v = Math.sin((fk + 1) * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); }, fec = Math.min(1, .45 + W / 1600), lo = (130 + 170 * al(2)) * fec, pt = .22 + .5 * al(5);
      var fx0 = W * (.07 + .86 * al(3)), fzn = fx0 > ZC[0] - 50 && fx0 < ZC[2] + 50, fde = fzn ? ZC[3] + 26 : H * .07, fy0 = fde + Math.max(0, HZ - 210 - fde) * .6 * al(4), fa = (fzn ? (al(1) < .5 ? 1 : -1) : fx0 < ZC[0] ? -1 : 1) * lo * Math.cos(pt);
      ft = (T - fil0 - 19 * fk - (fk ? 8 * al(0) : 0)) / (.75 + .6 * al(6)); if (ft < 0 || ft > 1) ft = -1; else { gl.uniform4f(u.FI, fx0, fy0, fa, lo * Math.sin(pt)); gl.uniform1f(u.FM, !fk ? 1 : al(7) < .3 ? .55 : .75 + .25 * al(8)); }
    }
    gl.uniform1f(u.FT, ft);
    quad();
    if (NB) {
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      var fils = function () {
      /* 3. les tracés */
      u = commun(PG.l); gl.uniform1f(u.TR, calme ? 99 : tt); gl.uniform1f(u.T, T); gl.uniform1f(u.VI, calme ? 0 : 1); gl.bindBuffer(gl.ARRAY_BUFFER, PG.bl); for (var i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); }
      gl.bindBuffer(gl.ARRAY_BUFFER, PG.bv); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, NL); gl.disableVertexAttribArray(3); }; if (!EAU) fils();
      if (PO) { gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); file(commun, T, -HRW * 15.041 * RAD * (R0 === null ? 0 : e)); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }
      /* 4. les étoiles, en lumière ajoutée : elles sortent à mesure que le pied entre, les plus faibles seulement quand la nuit est close */
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); u = commun(PG.e); gl.uniform1f(u.D, d); gl.uniform1f(u.T, calme ? 0 : T); gl.uniform1f(u.LIM, Math.min(-.4 + 10.2 * borne((p - .1) / .82), 4.4 + 5.4 * qn));
      gl.bindBuffer(gl.ARRAY_BUFFER, PG.be); for (var j = 0; j < 3; j++) gl.enableVertexAttribArray(j); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 24); gl.drawArrays(gl.POINTS, 0, NB);
      gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2);
    }
    if (EAU) { eau(w1, h1, d, T, sd, dj, qn, lp, lu, lv, sp, so, ox); if (NB) { gl.enable(gl.BLEND); gl.viewport(0, h1 - hs, w1, hs); fils(); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); } }
    /* le ciel dessiné se fond sur le fond peint dès qu'il est complet */
    if (pret && !vif) { vif = 1; P.classList.add('pp-vif'); }
    if (anime || Math.abs(vis[0] - cur[0]) + Math.abs(vis[1] - cur[1]) > .003) plus();
  }
  function quad() { gl.bindBuffer(gl.ARRAY_BUFFER, PG.bq); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function plus() { if (!tk) tk = requestAnimationFrame(placer); }
  addEventListener('scroll', plus, { passive: true }); addEventListener('resize', plus); addEventListener('load', plus); document.addEventListener('visibilitychange', plus);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { TK = ''; plus(); });
  var to = 0; function veille() { if (!to) to = setTimeout(function () { to = 0; construire(); }, 120); }
  new MutationObserver(veille).observe(host, { childList: true, subtree: true });
  new MutationObserver(veille).observe(root, { attributes: true, attributeFilter: ['class', 'lang'] }); veille();
})();
