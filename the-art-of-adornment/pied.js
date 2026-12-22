/* Le pied de page de la une : la nuit sur Paris.
   Demande de Laura-Rachel (22 décembre 2026) : un pied « qui se dissocie vraiment du reste ». Le ciel a été retenu (« ok pour le ciel, mais améliore le »).
   Ce que l'on voit est le vrai ciel de Paris à la minute près, regard vers le sud, du levant (à gauche) au couchant (à droite), de l'horizon au zénith :
   étoiles du catalogue de l'atlas, Lune avec sa phase, planètes, figures du zodiaque et des grandes constellations. La nuit tombe à mesure que l'on descend.
   Aucune image : tout est calculé (WebGL 2). Styles : pied.css. Les liens reprennent ceux du pied d'origine (.pv-ft) : un clic ici déclenche le clic là-bas.
   Actif seulement avec ?pp=n tant que ce n'est pas publié ; ?tr=0 retire les tracés (essai). Repères d'essai : window.PP_DATE (instant), window.PP_T (horloge figée, en secondes). */
(function () {
  if (!/[?&]pp=n/.test(location.search)) return;
  var root = document.documentElement, host = document.getElementById('host'); if (!host) return;
  var TRACES = !/[?&]tr=0/.test(location.search), P = null, sig = '', lv = '', tv = '', ta = 0, calme = matchMedia('(prefers-reduced-motion:reduce)').matches, RAD = Math.PI / 180, LAT = 48.8566 * RAD, LON = 2.3522;
  root.classList.add('pp-on');
  function q(s, r) { return (r || document).querySelector(s); }
  function $(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function lg() { var l = (window.TAOA && window.TAOA.lang()) || 'fr'; return MOTS[l] ? l : 'en'; }

  /* ───────── les mots ───────── */
  var MOTS = {
    fr: { s: ['Encyclopédie', 'Lexique des pierres'], n: 'Le ciel de Paris, {d}, à {h}. Regard vers le sud.', j: 'Derrière le jour, les étoiles de Paris, {d}, à {h}. Regard vers le sud.',
      ph: ['Nouvelle lune', 'Premier croissant', 'Premier quartier', 'Lune gibbeuse croissante', 'Pleine lune', 'Lune gibbeuse décroissante', 'Dernier quartier', 'Dernier croissant'],
      pl: ['Mercure', 'Vénus', 'Mars', 'Jupiter', 'Saturne'], pm: 'Pléiades',
      zo: ['Bélier', 'Taureau', 'Gémeaux', 'Cancer', 'Lion', 'Vierge', 'Balance', 'Scorpion', 'Sagittaire', 'Capricorne', 'Verseau', 'Poissons'],
      co: ['Orion', 'Grand Chien', 'Petit Chien', 'Cocher', 'Persée', 'Cassiopée', 'Andromède', 'Pégase', 'Cygne', 'Lyre', 'Aigle', 'Bouvier', 'Couronne boréale', 'Hercule', 'Grande Ourse', 'Dauphin', 'Corbeau', 'Baleine', 'Ophiuchus'],
      et: ['Sirius', 'Arcturus', 'Véga', 'Capella', 'Rigel', 'Procyon', 'Bételgeuse', 'Altaïr', 'Aldébaran', 'Antarès', 'Spica', 'Pollux', 'Fomalhaut', 'Deneb', 'Régulus', 'Castor'] },
    en: { s: ['Encyclopaedia', 'Lexicon of stones'], n: 'The sky over Paris, {d}, at {h}. Looking south.', j: 'Behind the daylight, the stars over Paris, {d}, at {h}. Looking south.',
      ph: ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous moon', 'Full moon', 'Waning gibbous moon', 'Last quarter', 'Waning crescent'],
      pl: ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'], pm: 'Pleiades',
      zo: ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpius', 'Sagittarius', 'Capricornus', 'Aquarius', 'Pisces'],
      co: ['Orion', 'Canis Major', 'Canis Minor', 'Auriga', 'Perseus', 'Cassiopeia', 'Andromeda', 'Pegasus', 'Cygnus', 'Lyra', 'Aquila', 'Boötes', 'Corona Borealis', 'Hercules', 'Ursa Major', 'Delphinus', 'Corvus', 'Cetus', 'Ophiuchus'],
      et: ['Sirius', 'Arcturus', 'Vega', 'Capella', 'Rigel', 'Procyon', 'Betelgeuse', 'Altair', 'Aldebaran', 'Antares', 'Spica', 'Pollux', 'Fomalhaut', 'Deneb', 'Regulus', 'Castor'] },
    it: { s: ['Enciclopedia', 'Lessico delle pietre'], n: 'Il cielo di Parigi, {d}, alle {h}. Sguardo verso sud.', j: 'Dietro la luce del giorno, le stelle di Parigi, {d}, alle {h}. Sguardo verso sud.',
      ph: ['Luna nuova', 'Luna crescente', 'Primo quarto', 'Luna gibbosa crescente', 'Luna piena', 'Luna gibbosa calante', 'Ultimo quarto', 'Luna calante'],
      pl: ['Mercurio', 'Venere', 'Marte', 'Giove', 'Saturno'], pm: 'Pleiadi',
      zo: ['Ariete', 'Toro', 'Gemelli', 'Cancro', 'Leone', 'Vergine', 'Bilancia', 'Scorpione', 'Sagittario', 'Capricorno', 'Acquario', 'Pesci'],
      co: ['Orione', 'Cane Maggiore', 'Cane Minore', 'Auriga', 'Perseo', 'Cassiopea', 'Andromeda', 'Pegaso', 'Cigno', 'Lira', 'Aquila', 'Boote', 'Corona Boreale', 'Ercole', 'Orsa Maggiore', 'Delfino', 'Corvo', 'Balena', 'Ofiuco'],
      et: ['Sirio', 'Arturo', 'Vega', 'Capella', 'Rigel', 'Procione', 'Betelgeuse', 'Altair', 'Aldebaran', 'Antares', 'Spica', 'Polluce', 'Fomalhaut', 'Deneb', 'Regolo', 'Castore'] },
    zh: { s: ['百科', '宝石词汇'], n: '巴黎的夜空，{d} {h}，面向南方。', j: '白昼背后的巴黎群星，{d} {h}，面向南方。',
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
    if (!ft || !m || !s || !root.classList.contains('nv-une')) { if (P) P.hidden = true; return; }
    var l = lg(), tx = ft.textContent, k = l + tx; if (P && k === sig) { P.hidden = false; return; }
    /* la langue vient de changer, mais la page n'a pas encore récrit son propre pied : on l'attend un instant, pour ne jamais mêler deux langues */
    if (P && l !== lv && tx === tv && (ta = ta || Date.now()) > Date.now() - 2500) { setTimeout(veille, 200); return; }
    ta = 0; lv = l; tv = tx; sig = k;
    var tous = $('a', ft), cols = $('.pv-cap', ft).map(function (c) { return $('a', c.nextElementSibling); }), sv = MOTS[l].s, base = (window.TAOA_BASE || '') + '/lexique/';
    /* « À propos » et « Contact » sont pris en charge par apropos.js */
    function un(a, i) { var n = a === cols[1][0] ? '#a-propos' : a === cols[1][2] ? '#contact' : ''; return '<a href="' + (n || esc(a.getAttribute('href') || '#')) + '"' + (n ? '' : ' data-i="' + tous.indexOf(a) + '"') + '>' + esc(a.textContent) + '</a>'; }
    var tag = (q('.pv-ft .pv-dim', host) || { textContent: '' }).textContent.replace(/[{}]/g, '').trim(), bl = $('.pv-bl span', host).map(function (x) { return x.textContent; }), cr = (q('.cr', host) || { textContent: '' }).textContent;
    var svg = function (e, c, a) { return '<svg class="' + c + '" viewBox="' + e.getAttribute('viewBox') + '" ' + a + '>' + e.innerHTML + '</svg>'; };
    if (!P) {
      P = document.createElement('footer'); P.className = 'pp'; P.innerHTML = '<div class="pp-sc" aria-hidden="true"><canvas class="pp-gl"></canvas><div class="pp-no"></div></div><div class="pp-in"></div>';
      host.parentNode.insertBefore(P, host.nextSibling); cv = q('.pp-gl', P); NO = q('.pp-no', P);
      P.addEventListener('click', function (e) {
        var a = e.target.closest('a[data-i]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
        var L = { English: 'en', 'Français': 'fr', Italiano: 'it', '中文': 'zh' }[a.textContent], lb = L && q('nav.tb .tb-l button[data-l="' + L + '"]');
        if (lb) { e.preventDefault(); lb.click(); return; }
        var v = $('.pv-ft a', host)[+a.dataset.i]; if (v) { e.preventDefault(); v.click(); }
      });
      P.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && !calme) { var r = P.getBoundingClientRect(); vis = [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; plus(); } });
      P.addEventListener('pointerleave', function () { vis = [0, 0]; plus(); });
      if (window.IntersectionObserver) { new IntersectionObserver(function (e) { vu = e[0].isIntersecting; if (vu) { charger(); plus(); } }, { rootMargin: '1600px 0px' }).observe(P); } else charger();
      setInterval(function () { if (vu && !window.PP_DATE && Math.floor(Date.now() / 6e4) !== minute) heure(); }, 5000);
    }
    P.hidden = false; P.lang = l === 'zh' ? 'zh-Hans' : l;
    q('.pp-in', P).innerHTML = '<div class="pp-lo">' + svg(s, 'pp-ms', 'aria-hidden="true"') + svg(m, 'pp-w', 'role="img" aria-label="The Art of Adornment"') + '<p class="pp-tag">' + esc(tag) + '</p></div>' +
      '<div class="pp-li"><p class="pp-r">' + cols[0].slice(0, 5).map(un).join(' ') + '</p>' +
      '<p class="pp-s"><a href="' + base + '#encyclopedie">' + sv[0] + '</a> <a href="' + base + 'pierres/">' + sv[1] + '</a> ' + un(cols[1][1]) + ' ' + un(cols[0][5]) + ' ' + un(cols[1][0]) + ' ' + un(cols[1][2]) + '</p>' +
      '<p class="pp-s pp-la">' + cols[2].map(un).join(' ') + '</p></div>' +
      '<div class="pp-b"><span>' + esc(bl[0] || '') + '</span><p><em class="pp-ci"></em><span>' + esc(cr) + '</span></p><span>' + esc(bl[1] || '') + '</span></div>';
    TK = ''; heure();
  }

  /* ───────── le ciel : astres et géométrie ───────── */
  var cv, NO, gl, PG = {}, vu = false, charge = 0, CI = null, AST = null, minute = -1;
  var MV = [0, 1, 0, 0, 0, 1, 1, 0, 0], GA = .9, JOUR = false, LUNE = null, CORPS = [], NB = 0, NL = 0, IP = 0, ETO = [], CON = [];
  var W = 0, H = 0, F = 1, HZ = 0, TX = new Float32Array(112), NT = 0, ZC = [0, 0, 0, 0], ZB = [0, 0, 0, 0], VIDES = [], TK = '';
  function vec(raDeg, de) { var a = raDeg * RAD, d = de * RAD; return [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)]; }
  function charger() {
    if (charge) return; charge = 1; moteur(); /* le ciel ne s'allume qu'à l'approche du pied : rien n'est créé pour qui ne descend pas jusque-là */
    /* le catalogue et le moteur d'éphémérides sont ceux de l'atlas : mêmes adresses, donc déjà en mémoire si l'atlas a été vu */
    var u = { 'globe-etoiles': 'atlas/globe-etoiles.js', 'globe-astro': 'atlas/globe-astro.js' };
    try { $('script', q('iframe[title="Atlas"]').contentDocument).forEach(function (s) { var m = (s.src || '').match(/(globe-etoiles|globe-astro)\.js/); if (m) u[m[1]] = s.src; }); } catch (e) {}
    function js(a, f) { var e = document.createElement('script'); e.src = a; e.onload = e.onerror = f; document.head.appendChild(e); }
    function suite() { AST = window.Astronomy || null; heure(); }
    if (!gl) return; /* sans WebGL, le dégradé seul : rien à charger */
    (window.CIEL ? function (f) { f(); } : function (f) { js(u['globe-etoiles'], f); })(function () { if (CI = window.CIEL, CI && gl) { semer(); heure(); } window.Astronomy ? suite() : js(u['globe-astro'], suite); });
  }
  /* l'instant : matrice du ciel (J2000 → horizon de Paris), Soleil, Lune, planètes */
  function heure() {
    var now = window.PP_DATE ? new Date(window.PP_DATE) : new Date(), ut = (now - Date.UTC(2000, 0, 1, 12)) / 864e5, A = AST, Rn, Rw, Rz, sol, t, ob;
    minute = Math.floor(now / 6e4);
    if (A) { t = A.MakeTime(ut); ob = new A.Observer(48.8566, LON, 35); var r = A.Rotation_EQJ_HOR(t, ob).rot; Rn = [r[0][0], r[1][0], r[2][0]]; Rw = [r[0][1], r[1][1], r[2][1]]; Rz = [r[0][2], r[1][2], r[2][2]]; }
    else { /* sans le moteur : le temps sidéral suffit pour les étoiles */
      var th = ((280.46061837 + 360.98564736629 * ut + LON) % 360) * RAD, c = Math.cos(th), s = Math.sin(th), cl = Math.cos(LAT), sl = Math.sin(LAT);
      Rn = [-sl * c, -sl * s, cl]; Rw = [s, -c, 0]; Rz = [cl * c, cl * s, sl];
    }
    /* caméra tournée vers le sud : x vers l'ouest (à droite), y vers le zénith, z vers le sud */
    MV = Rw.concat(Rz, [-Rn[0], -Rn[1], -Rn[2]]);
    function corps(n) { var e = A.Equator(n, t, ob, false, true).vec, d = Math.hypot(e.x, e.y, e.z); return [e.x / d, e.y / d, e.z / d]; }
    if (A) sol = corps('Sun'); else { var g = (357.528 + .9856003 * ut) * RAD, lo = (280.46 + .9856474 * ut) * RAD + (1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * RAD, ob2 = 23.439 * RAD; sol = [Math.cos(lo), Math.cos(ob2) * Math.sin(lo), Math.sin(ob2) * Math.sin(lo)]; }
    var sc = cam(sol); JOUR = sc[1] > Math.sin(-6 * RAD);
    /* la lueur du couchant penche du côté où se trouve le Soleil : à droite le soir, à gauche avant l'aube */
    GA = .8 * sc[0] / (Math.hypot(sc[0], sc[2]) || 1);
    LUNE = null; CORPS = [];
    if (A) {
      var lv = corps('Moon'), il = A.Illumination('Moon', t), ph = A.MoonPhase(t), d = sol[0] * lv[0] + sol[1] * lv[1] + sol[2] * lv[2], tg = [sol[0] - d * lv[0], sol[1] - d * lv[1], sol[2] - d * lv[2]], n = Math.hypot(tg[0], tg[1], tg[2]) || 1;
      LUNE = { v: lv, k: il.phase_fraction, s: [lv[0] + .03 * tg[0] / n, lv[1] + .03 * tg[1] / n, lv[2] + .03 * tg[2] / n], nom: ph < 7 || ph > 353 ? 0 : ph < 83 ? 1 : ph < 97 ? 2 : ph < 173 ? 3 : ph < 187 ? 4 : ph < 263 ? 5 : ph < 277 ? 6 : 7 };
      ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'].forEach(function (b, i) { CORPS.push({ v: corps(b), m: A.Illumination(b, t).mag, i: i }); });
    }
    if (gl && NB) { var z = new Float32Array(40); CORPS.forEach(function (c, i) { z.set([c.v[0], c.v[1], c.v[2], PLT[i][0], PLT[i][1], PLT[i][2], Math.max(-2.1, c.m), -1], i * 8); }); gl.bindBuffer(gl.ARRAY_BUFFER, PG.be); gl.bufferSubData(gl.ARRAY_BUFFER, IP * 32, z); }
    /* la légende, à l'heure de Paris */
    var ci = P && q('.pp-ci', P), l = lg(), M = MOTS[l];
    if (ci) { try {
      var loc = { fr: 'fr-FR', en: 'en-GB', it: 'it-IT', zh: 'zh-CN' }[l], jour = new Intl.DateTimeFormat(loc, { timeZone: 'Europe/Paris', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now).replace(',', ''),
        hm = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hour12: false }).format(now).split(/[:h ]+/), hh = +hm[0], mm = hm[1];
      ci.textContent = (JOUR ? M.j : M.n).replace('{d}', jour).replace('{h}', l === 'fr' ? hh + ' h ' + mm : l === 'en' ? ((hh + 11) % 12 + 1) + ':' + mm + (hh < 12 ? ' am' : ' pm') : hh + ':' + mm);
    } catch (e) { ci.textContent = ''; } }
    TK = ''; sale = true; plus();
  }
  function cam(v) { return [MV[0] * v[0] + MV[1] * v[1] + MV[2] * v[2], MV[3] * v[0] + MV[4] * v[1] + MV[5] * v[2], MV[6] * v[0] + MV[7] * v[1] + MV[8] * v[2]]; }
  /* projection stéréographique centrée sur le sud de l'horizon : l'horizon reste une droite, au bas du pied */
  function proj(v) { var c = cam(v); if (c[2] < -.86) return null; var k = F / (1 + c[2]); return [W / 2 + c[0] * k, HZ - c[1] * k, c[1]]; }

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
      CON.push({ z: c.z, c: c.c, pts: pts, sg: sg });
    });
    NL = seg.length / 9; gl.bindBuffer(gl.ARRAY_BUFFER, PG.bl); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(seg), gl.STATIC_DRAW);
    PLE = vec(56.75, 24.11);
  }
  var PLE = null, BRI = [];

  /* les noms : constellations, étoiles de première grandeur, planètes, Lune. Placés là où ils ne touchent ni le texte ni un autre nom. */
  function noms() {
    if (!NO) return; var M = MOTS[lg()], L = [];
    function dans(p, m) { return p && p[0] > m && p[0] < W - m && p[1] > m && p[1] < HZ - 40 && p[2] > .05; }
    CON.forEach(function (c) { /* sous la figure, ou au-dessus si la place est prise */
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0; c.pts.forEach(function (v) { var p = proj(v); if (dans(p, -30)) { n++; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } });
      if (!TRACES || !c.vis || n < c.pts.length * .5) return; L.push({ t: c.z != null ? M.zo[c.z] : M.co[c.c], k: 'c', x: (x0 + x1) / 2, y: y1 + 17, y2: y0 - 15, x0: x0, x1: x1, ym: (y0 + y1) / 2, pr: 2 });
    });
    ETO.forEach(function (e) { var p = proj(e.v); if (dans(p, 10)) L.push({ t: M.et[e.k], k: 'e', x: p[0], y: p[1], dx: 9 + Math.max(0, 1.6 - e.m) * 2, pr: 1 }); });
    if (PLE) { var pp = proj(PLE); if (dans(pp, 10)) L.push({ t: M.pm, k: 'e', x: pp[0], y: pp[1], dx: 13, pr: 1 }); }
    CORPS.forEach(function (c) { var p = proj(c.v); if (dans(p, 10) && c.m < 2.5) L.push({ t: M.pl[c.i], k: 'a', x: p[0], y: p[1], dx: 10, pr: 0 }); });
    if (LUNE) { var pl = proj(LUNE.v); if (dans(pl, 10) && libreLune(pl[0], pl[1]) > .6) L.push({ t: M.ph[LUNE.nom], k: 'l', x: pl[0], y: pl[1], dx: RL() + 12, pr: 0 }); }
    L.sort(function (a, b) { return a.pr - b.pr; });
    NO.innerHTML = L.map(function (e) { return '<span class="' + e.k + '">' + esc(e.t) + '</span>'; }).join('');
    var pris = [], T = [], OB = L.filter(function (e) { return e.k !== 'c'; }).map(function (e) { var d = e.dx - 2; return { x: e.x, y: e.y, r: [e.x - d, e.y - d, e.x + d, e.y + d] }; }); BRI.forEach(function (v) { var p = proj(v); if (dans(p, 0)) OB.push({ x: p[0], y: p[1], r: [p[0] - 5, p[1] - 5, p[0] + 5, p[1] + 5] }); }); for (var i = 0; i < NT; i++) T.push([TX[i * 4] - 12, TX[i * 4 + 1] - 8, TX[i * 4 + 2] + 12, TX[i * 4 + 3] + 8]);
    var bas = HZ - F * .135; T = T.concat(VIDES);
    var SG = []; CON.forEach(function (c) { if (c.vis && TRACES) c.sg.forEach(function (g) { var a = proj(g[0]), b = proj(g[1]); if (g.ok && a && b) SG.push([a[0], a[1], b[0], b[1]]); }); });
    function coupe(b) { return SG.some(function (g) { /* le segment traverse-t-il le rectangle ? */
      var t0 = 0, t1 = 1, dx = g[2] - g[0], dy = g[3] - g[1], pq = [[-dx, g[0] - b[0]], [dx, b[2] - g[0]], [-dy, g[1] - b[1]], [dy, b[3] - g[1]]];
      for (var i = 0; i < 4; i++) { var p = pq[i][0], q = pq[i][1]; if (!p) { if (q < 0) return false; } else { var r = q / p; if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } } } return true; }); }
    function libre(b, e) { if (b[0] < 14 || b[2] > W - 14 || b[1] < 12 || b[3] > bas) return false; return !T.concat(pris).some(function (r) { return b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1]; }) && !OB.some(function (o) { return (e.k === 'c' || Math.abs(o.x - e.x) + Math.abs(o.y - e.y) > 3) && b[0] < o.r[2] && b[2] > o.r[0] && b[1] < o.r[3] && b[3] > o.r[1]; }) && !coupe(b); }
    $('span', NO).forEach(function (s, i) {
      var e = L[i], w = s.offsetWidth, hh = s.offsetHeight, essais = e.k === 'c' ? [[e.x - w / 2, e.y - hh / 2], [e.x - w / 2, e.y2 - hh / 2], [e.x0, e.y - hh / 2], [e.x1 - w, e.y - hh / 2], [e.x0, e.y2 - hh / 2], [e.x1 - w, e.y2 - hh / 2], [e.x1 + 14, e.ym - hh / 2], [e.x0 - 14 - w, e.ym - hh / 2]] : [[e.x + e.dx, e.y - hh / 2], [e.x - e.dx - w, e.y - hh / 2], [e.x - w / 2, e.y - e.dx - hh - 2], [e.x - w / 2, e.y + e.dx + 2]], ok = null;
      essais.some(function (t) { var b = [t[0] - 5, t[1] - 3, t[0] + w + 5, t[1] + hh + 3]; if (libre(b, e)) { ok = t; pris.push(b); return true; } });
      if (ok) s.style.transform = 'translate(' + ok[0].toFixed(1) + 'px,' + ok[1].toFixed(1) + 'px)'; else s.style.display = 'none';
    });
  }
  function libreLune(x, y) { var m = 1e9, r = RL(); for (var i = 0; i < NT; i++) { var dx = Math.max(TX[i * 4] - x, x - TX[i * 4 + 2], 0), dy = Math.max(TX[i * 4 + 1] - y, y - TX[i * 4 + 3], 0); m = Math.min(m, Math.hypot(dx, dy)); } return Math.max(0, Math.min(1, (m - r - 2) / 16)); }
  function RL() { return W < 700 ? 13 : 16; } /* rayon de la Lune, grossie pour que sa phase se lise */

  /* ───────── le dessin ───────── */
  var COMMUN = '#version 300 es\nprecision highp float;precision highp int;\nuniform vec2 R,O;uniform float F,HZ,p,GA;uniform vec4 TX[28],ZC,ZB;uniform int NT;\n' +
    /* la lueur du couchant, bande posée sur l'horizon : x va de -1 (levant, à gauche) à 1 (couchant, à droite) ; elle est un peu plus haute du côté du Soleil
       et sa hauteur (en focales, soit à peu près des radians) baisse quand la nuit tombe */
    'float cote(float x){float d=x-GA;return exp(-d*d/1.1);}\n' +
    'float haut(float x){return mix(.78,.43,p)*(.80+.30*cote(x));}\n' +
    'float boite(vec2 s,vec4 b){vec2 d=max(b.xy-s,s-b.zw);return length(max(d,0.))+min(max(d.x,d.y),0.);}\n' +
    /* 0 sur un mot, 1 loin de tout texte */
    'float voile(vec2 s){float a=1.;for(int i=0;i<28;i++){if(i>=NT)break;a*=smoothstep(1.,20.,boite(s,TX[i]));}return a;}\n';
  var VQ = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  /* le fond : dégradé du ciel, lueur du couchant, Voie lactée, halo de la Lune ; calculé à demi-taille, seulement quand quelque chose change */
  var FA = COMMUN + 'out vec4 o;uniform float S,LV;uniform mat3 GI;uniform vec4 LU;\n' +
    'float h3(vec3 v){return fract(sin(dot(v,vec3(127.1,311.7,74.7)))*43758.5453);}\n' +
    'float n3(vec3 v){vec3 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}\n' +
    'float f3(vec3 v){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(v);v=v*2.03+11.3;a*=.5;}return s;}\n' +
    'void main(){vec2 s=vec2(gl_FragCoord.x,R.y*S-gl_FragCoord.y)/S,u=vec2(s.x-R.x*.5-O.x,HZ+O.y-s.y)/F;float r2=dot(u,u);vec3 d=vec3(2.*u,1.-r2)/(1.+r2);\n' +
    'float alt=asin(clamp(d.y,-1.,1.)),a=max(alt,0.),x=u.x*F*2./R.x,co=cote(x),t=max(u.y*2.,0.)/haut(x)+.17*(1.-co);\n' +
    'vec3 nuit=mix(vec3(.011,.019,.066),vec3(.046,.072,.215),exp(-a*2.3)),bleu=mix(vec3(.060,.100,.270),vec3(.135,.200,.420),exp(-a*2.));vec3 c=mix(bleu,nuit,smoothstep(0.,.85,p));\n' +
    /* Voie lactée, en coordonnées galactiques */
    'vec3 g=GI*d;float b=asin(clamp(g.z,-1.,1.)),cen=.5+.5*g.x/max(length(g.xy),1e-4),wd=mix(.13,.22,cen),mw=exp(-b*b/(wd*wd))*(.45+.55*cen)*(.35+1.3*f3(g*5.));\n' +
    'mw*=1.-.7*smoothstep(.44,.72,f3(g*vec3(8.,8.,19.)+3.))*exp(-b*b/.006);c+=vec3(.50,.60,.92)*mw*.13*smoothstep(.5,1.,p)*smoothstep(.02,.5,a);\n' +
    /* le couchant */
    'vec3 r=vec3(1.,.89,.66);r=mix(r,vec3(.99,.73,.43),smoothstep(.02,.11,t));r=mix(r,vec3(.90,.50,.36),smoothstep(.07,.23,t));r=mix(r,vec3(.62,.30,.38),smoothstep(.15,.39,t));r=mix(r,vec3(.33,.20,.40),smoothstep(.30,.60,t));r=mix(r,vec3(.14,.13,.33),smoothstep(.48,.82,t));\n' +
    'c=mix(r,c,smoothstep(.58,1.,t));\n' +
    'if(LU.z>0.){float dm=length(s-LU.xy-O)/LU.z;c+=vec3(.72,.80,1.)*(.2+.8*LU.w)*LV*(.20*exp(-dm/2.2)+.05*exp(-dm/9.));}\n' +
    'o=vec4(c,1.);}';
  /* l'assemblage : le fond, la Lune, une étoile filante de loin en loin */
  var FB = COMMUN + 'out vec4 o;uniform sampler2D TF;uniform vec2 CS;uniform float D,FT,LV;uniform vec4 LU,FI;uniform vec2 LD;\n' +
    'float h2(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}\n' +
    'float vn(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}\n' +
    /* le grain qui efface les marches du dégradé : tiré en nombres entiers, pour qu'aucune trame régulière n'apparaisse, quel que soit l'écran */
    'float hd(vec2 q){uvec2 v=uvec2(q);v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v=v^(v>>16u);v.x+=v.y*1664525u;v.y+=v.x*1664525u;v=v^(v>>16u);return float((v.x^v.y)>>8u)*5.9604645e-8;}\n' +
    'void main(){vec3 c=texture(TF,gl_FragCoord.xy/CS).rgb;vec2 s=vec2(gl_FragCoord.x,CS.y-gl_FragCoord.y)/D;\n' +
    'if(LU.z>0.){vec2 w=(s-LU.xy-O)/LU.z;float r=length(w);if(r<1.15){vec2 n=vec2(-LD.y,LD.x);vec2 k=vec2(dot(w,LD),dot(w,n));float xt=-(2.*LU.w-1.)*sqrt(max(0.,1.-k.y*k.y)),lit=smoothstep(-.05,.05,k.x-xt),mu=sqrt(max(0.,1.-r*r));\n' +
    'float mer=smoothstep(.36,.78,.6*vn(k*2.3+vec2(3.1,1.7))+.4*vn(k*5.+9.));vec3 m=vec3(1.,.975,.92)*(.74+.26*mu)*(1.-.17*mer)*lit+vec3(.10,.13,.20)*(1.-lit)*(.5+.5*mu);\n' +
    'c=mix(c,m,smoothstep(1.+.8/LU.z,1.-.8/LU.z,r)*LV);}}\n' +
    'if(FT>=0.){float L=length(FI.zw);vec2 n=FI.zw/L,w=s-FI.xy-FI.zw*FT;float al=-dot(w,n),pe=dot(w,vec2(-n.y,n.x)),en=sin(3.14159*FT),I=(step(0.,al)*exp(-al/(L*.6*en+8.)*3.)*exp(-pe*pe/.46)+exp(-dot(w,w)/1.5))*en;if(I>.004)c+=vec3(1.,.97,.9)*I*voile(s);}\n' +
    'o=vec4(c+(hd(gl_FragCoord.xy)+hd(gl_FragCoord.xy+vec2(517.,131.))-1.)/255.,1.);}';
  /* les étoiles : des points, plus gros et auréolés pour les brillantes ; elles scintillent, davantage près de l'horizon, et s'effacent dans la lueur et sous les mots */
  var VE = COMMUN + 'in vec3 a;in vec3 b;in vec2 e;uniform mat3 MV;uniform float D,T,LIM;out vec4 vc;out vec2 vk;\n' +
    'void main(){vec3 c=MV*a;float k=F/(1.+c.z);vec2 s=vec2(R.x*.5+c.x*k,HZ-c.y*k)+O;float m=e.x,alt=asin(clamp(c.y,-1.,1.)),x=c.x*k*2./R.x;\n' +
    'if(c.z<-.86||m>90.||s.x<-40.||s.x>R.x+40.||s.y<-40.||c.y<0.){gl_Position=vec4(2.,2.,2.,1.);return;}\n' +
    'float pla=step(e.y,-.5),rc=max(.5,2.3-.36*m),I=m<5.2?min(1.,1.32-.13*m):.62*pow(10.,-.2*(m-5.2)),ho=m<2.4?rc*(2.8+(2.4-m)*2.2):rc*2.1;ho=min(ho,22.);\n' +
    'float am=(.06+.40*exp(-alt/.30))*(1.-pla)*step(m,5.2),tw=1.+am*(.6*sin(T*(2.1+e.y*3.7)+e.y*40.)+.4*sin(T*(5.3+e.y*4.9)+e.y*91.));\n' +
    'float t=2.*c.y/(1.+c.z)/haut(x)+.17*(1.-cote(x)),vis=mix(smoothstep(LIM+.9,LIM-.9,m),1.,pla)*smoothstep(.34,1.05,t)*smoothstep(.0,.07,alt)*voile(s);\n' +
    'vec3 col=mix(b,b*vec3(1.,.84,.66),exp(-alt/.13));float px=max(1.,2.*ho*D);vk=vec2(rc/ho,m<2.4?.20+.10*(2.4-m):0.);vc=vec4(col*I*tw*vis*min(1.,2.*ho*D),1.);\n' +
    'gl_PointSize=px;gl_Position=vec4(s.x/R.x*2.-1.,1.-s.y/R.y*2.,0.,1.);}';
  var FE = '#version 300 es\nprecision highp float;in vec4 vc;in vec2 vk;out vec4 o;void main(){float r=length(gl_PointCoord*2.-1.);if(r>1.)discard;float h=1.-r;o=vec4(vc.rgb*(exp(-r*r/(vk.x*vk.x)*1.3)+vk.y*h*h*h),1.);}';
  /* les tracés : un fil d'or d'étoile en étoile, qui s'arrête avant de les toucher et se dessine quand la nuit est tombée */
  var VL = COMMUN + 'in vec3 a;in vec3 b;in vec3 e;in float f;uniform mat3 MV;out vec3 vl;out vec2 vs;\n' +
    'vec3 pr(vec3 v){vec3 c=MV*v;float k=F/(1.+max(c.z,-.8));return vec3(vec2(R.x*.5+c.x*k,HZ-c.y*k)+O,c.y);}\n' +
    'void main(){float ga=(length(a)-1.)*16.,gb=(length(b)-1.)*16.;vec3 ua=normalize(a),ub=normalize(b),A=pr(ua),B=pr(ub);vec2 d=B.xy-A.xy;float L=max(length(d),1e-3);d/=L;float k=min(1.,L*.5/(ga+gb));vec2 s=mix(A.xy+d*ga*k,B.xy-d*gb*k,e.x)+vec2(-d.y,d.x)*e.y*.95;\n' +
    'vec3 ca=MV*ua,cb=MV*ub;if(min(ca.z,cb.z)<-.7||max(A.z,B.z)<.02||L<10.||f<.5){gl_Position=vec4(2.,2.,2.,1.);return;}\n' +
    'vl=vec3(e.y,e.z,mix(A.z,B.z,e.x));vs=s;gl_Position=vec4(s.x/R.x*2.-1.,1.-s.y/R.y*2.,0.,1.);}';
  var FL = COMMUN + 'in vec3 vl;in vec2 vs;out vec4 o;uniform float TR;void main(){float fz=mix(34.,64.,smoothstep(500.,1100.,R.x)),al=asin(clamp(vl.z,-1.,1.)),a=(1.-smoothstep(.2,1.,abs(vl.x)))*smoothstep(vl.y-.03,vl.y+.03,TR*1.06)*smoothstep(.05,.24,al)*voile(vs)*smoothstep(6.,fz,boite(vs,ZC))*smoothstep(4.,fz*.6,boite(vs,ZB))*.62*min(1.,TR*1.6);o=vec4(vec3(.96,.80,.52)*a,a);}';

  function moteur() {
    var opt = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: !(window.PP_SW || window.BZ_SW) };
    gl = cv.getContext('webgl2', opt); if (!gl) { P.classList.add('pp-sans'); return; }
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error('pied.js', gl.getShaderInfoLog(x)); return x; }
    function prog(v, f, at) { var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); at.forEach(function (n, i) { gl.bindAttribLocation(p, i, n); }); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error('pied.js', gl.getProgramInfoLog(p)); var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var k = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[k] = gl.getUniformLocation(p, k); } return { p: p, u: u }; }
    PG.a = prog(VQ, FA, ['a']); PG.b = prog(VQ, FB, ['a']); PG.e = prog(VE, FE, ['a', 'b', 'e']); PG.l = prog(VL, FL, ['a', 'b', 'e', 'f']);
    PG.bq = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, PG.bq); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    PG.be = gl.createBuffer(); PG.bl = gl.createBuffer(); PG.bv = gl.createBuffer();
    /* le fond est gardé dans une texture ; en demi-flottants si possible, pour un dégradé sans marches */
    PG.fl = !!gl.getExtension('EXT_color_buffer_float'); PG.tx = gl.createTexture(); PG.fb = gl.createFramebuffer();
    /* si le navigateur reprend le contexte (trop de dessins ouverts dans la page), le dégradé seul prend le relais ; s'il le rend, le ciel se rallume */
    if (!cv.pp) { cv.pp = 1;
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); gl = null; NB = NL = 0; P.classList.add('pp-sans'); });
      cv.addEventListener('webglcontextrestored', function () { PG = {}; fw = fh = 0; moteur(); if (!gl) return; P.classList.remove('pp-sans'); if (CI) { semer(); heure(); } TK = ''; sale = true; plus(); });
    }
  }
  var vis = [0, 0], cur = [0, 0], tk = 0, sale = true, fw = 0, fh = 0, pv = -1, ov = [9, 9], t0 = performance.now(), dern = 0, fil0 = -1;
  function meme(a, b) { return a === b || Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 1e-6; }
  function mesurer() {
    var b = P.getBoundingClientRect(), w = Math.round(b.width), h = Math.round(b.height), k = w + 'x' + h + P.lang + minute; if (k === TK) return; TK = k;
    W = w; H = h; F = 2 * Math.max(W / 4, H / 2.3); HZ = H - 9;
    var R = $('.pp-lo svg,.pp-tag,.pp-in a,.pp-b>span,.pp-b p>*', P).slice(0, 28); NT = R.length; R.forEach(function (e, i) { var r = e.getBoundingClientRect(); TX.set([r.left - b.left - 9, r.top - b.top - 3, r.right - b.left + 9, r.bottom - b.top + 3], i * 4); });
    /* entre le titre et les liens, et entre les liens et la légende : aucun nom du ciel ne s'y glisse */
    var bo = function (s) { var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; $(s, P).forEach(function (e) { var r = e.getBoundingClientRect(); x0 = Math.min(x0, r.left - b.left); y0 = Math.min(y0, r.top - b.top); x1 = Math.max(x1, r.right - b.left); y1 = Math.max(y1, r.bottom - b.top); }); return [x0, y0, x1, y1]; }, b1 = bo('.pp-lo svg,.pp-tag'), b2 = bo('.pp-li a'), b3 = bo('.pp-b p>*');
    VIDES = [[Math.min(b1[0], b2[0]), b1[3] - 4, Math.max(b1[2], b2[2]), b2[1] + 4]]; if (b3[1] - b2[3] < 130) VIDES.push([Math.min(b2[0], b3[0]), b2[3] - 4, Math.max(b2[2], b3[2]), b3[1] + 4]); /* sur téléphone, cet intervalle est la fenêtre de ciel : les noms y ont leur place */
    /* le bloc central (titre et liens) : aucun tracé ne passe derrière */
    var z = ZC = [Math.min(b1[0], b2[0]), b1[1], Math.max(b1[2], b2[2]), b2[3]], zb = ZB = b3;
    /* une figure dont trop de fils seraient coupés par le texte ou noyés dans la lueur ne se montre pas */
    var bas = HZ - F * .135, dr = [], pres = function (x, y) { return y > bas || (x > z[0] - 30 && x < z[2] + 30 && y > z[1] - 30 && y < z[3] + 30) || (x > zb[0] - 22 && x < zb[2] + 22 && y > zb[1] - 22 && y < zb[3] + 22); };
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
      c.vis = n >= Math.ceil(c.sg.length * .5) && g <= n * .45 && ct <= n * .34; c.sg.forEach(function (s) { var v = c.vis && s.ok && TRACES ? 1 : 0; dr.push(v, v, v, v, v, v); });
    });
    if (gl && NL) { gl.bindBuffer(gl.ARRAY_BUFFER, PG.bv); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dr), gl.DYNAMIC_DRAW); }
    noms(); sale = true;
  }
  function placer(ts) {
    tk = 0; if (!P || P.hidden) return; var r = P.getBoundingClientRect(), HV = innerHeight; if (r.top > HV + 80 || r.bottom < -80) return;
    var p = calme ? 1 : Math.max(0, Math.min(1, (HV - r.top) / r.height * 1.03)); P.style.setProperty('--p', p.toFixed(4));
    mesurer(); if (!gl) return;
    var fixe = window.PP_T != null, T = fixe ? +window.PP_T : (ts - t0) / 1000, anime = !calme && !fixe && vu && !document.hidden;
    if (anime && ts - dern < 30) { plus(); return; } dern = ts;
    cur[0] += (vis[0] - cur[0]) * (fixe ? 1 : .07); cur[1] += (vis[1] - cur[1]) * (fixe ? 1 : .07);
    var ox = -cur[0] * 14, oy = -cur[1] * 8 - (1 - p) * 56, d = Math.min(2, devicePixelRatio || 1, Math.sqrt(6.5e6 / (W * H))), w1 = Math.round(W * d), h1 = Math.round(H * d);
    if (cv.width !== w1 || cv.height !== h1) { cv.width = w1; cv.height = h1; sale = true; }
    NO.style.transform = 'translate3d(' + ox.toFixed(2) + 'px,' + oy.toFixed(2) + 'px,0)';
    function commun(g) { var u = g.u; gl.useProgram(g.p); gl.uniform2f(u.R, W, H); gl.uniform2f(u.O, ox, oy); gl.uniform1f(u.F, F); gl.uniform1f(u.HZ, HZ); gl.uniform1f(u.p, p); gl.uniform1f(u.GA, GA); if (u.TX) { gl.uniform4fv(u.TX, TX); gl.uniform1i(u.NT, NT); } if (u.ZC) gl.uniform4fv(u.ZC, ZC); if (u.ZB) gl.uniform4fv(u.ZB, ZB); if (u.MV) gl.uniformMatrix3fv(u.MV, false, [MV[0], MV[3], MV[6], MV[1], MV[4], MV[7], MV[2], MV[5], MV[8]]); return u; }
    var lp = LUNE && proj(LUNE.v), lu = lp && lp[2] > -.02 ? [lp[0], lp[1], RL(), LUNE.k] : [0, 0, 0, 0], lv = lp ? libreLune(lp[0] + ox, lp[1] + oy) : 0, u;
    /* 1. le fond, quand il a changé */
    if (sale || Math.abs(p - pv) > .0015 || Math.abs(ox - ov[0]) + Math.abs(oy - ov[1]) > .3) {
      var S = d / 2, a = Math.ceil(W * S), b2 = Math.ceil(H * S); gl.bindTexture(gl.TEXTURE_2D, PG.tx);
      if (a !== fw || b2 !== fh) { fw = a; fh = b2; gl.texImage2D(gl.TEXTURE_2D, 0, PG.fl ? gl.RGBA16F : gl.RGBA8, a, b2, 0, gl.RGBA, PG.fl ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.bindFramebuffer(gl.FRAMEBUFFER, PG.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, PG.tx, 0); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, PG.fb); gl.viewport(0, 0, a, b2); gl.disable(gl.BLEND); u = commun(PG.a); gl.uniform1f(u.S, S); gl.uniform1f(u.LV, lv); gl.uniform4fv(u.LU, lu);
      var gi = []; for (var c = 0; c < 3; c++) for (var l = 0; l < 3; l++) gi.push(GAL[l][0] * MV[c * 3] + GAL[l][1] * MV[c * 3 + 1] + GAL[l][2] * MV[c * 3 + 2]); gl.uniformMatrix3fv(u.GI, false, gi);
      quad(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); sale = false; pv = p; ov = [ox, oy];
    }
    /* 2. l'assemblage */
    gl.viewport(0, 0, w1, h1); gl.disable(gl.BLEND); u = commun(PG.b); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, PG.tx); gl.uniform1i(u.TF, 0); gl.uniform2f(u.CS, w1, h1); gl.uniform1f(u.D, d); gl.uniform4fv(u.LU, lu); gl.uniform1f(u.LV, lv);
    var ld = [1, 0]; if (lp) { var q2 = proj(LUNE.s); if (q2) { var n = Math.hypot(q2[0] - lp[0], q2[1] - lp[1]) || 1; ld = [(q2[0] - lp[0]) / n, (q2[1] - lp[1]) / n]; } } gl.uniform2fv(u.LD, ld);
    var ft = -1; if (!calme && p > .9) {
      if (fil0 < 0) fil0 = T + 3; var fk = Math.max(0, Math.floor((T - fil0) / 37)), al = function (n) { var v = Math.sin(fk * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); }, fa = (al(1) < .5 ? 1 : -1) * (120 + 90 * al(2));
      ft = (T - fil0 - 37 * fk - (fk ? 9 * al(0) : 0)) / 1.05; if (ft < 0 || ft > 1) ft = -1; else gl.uniform4f(u.FI, W * (.14 + .72 * al(3)), H * (.07 + .26 * al(4)), fa, Math.abs(fa) * .42);
    }
    gl.uniform1f(u.FT, ft);
    quad();
    if (NB) {
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      /* 3. les tracés */
      u = commun(PG.l); gl.uniform1f(u.TR, Math.max(0, Math.min(1, (p - .5) / .45))); gl.bindBuffer(gl.ARRAY_BUFFER, PG.bl); for (var i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); }
      gl.bindBuffer(gl.ARRAY_BUFFER, PG.bv); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, NL); gl.disableVertexAttribArray(3);
      /* 4. les étoiles, en lumière ajoutée */
      gl.blendFunc(gl.ONE, gl.ONE); u = commun(PG.e); gl.uniform1f(u.D, d); gl.uniform1f(u.T, calme ? 0 : T); gl.uniform1f(u.LIM, -.4 + 10.2 * Math.max(0, Math.min(1, (p - .1) / .82)));
      gl.bindBuffer(gl.ARRAY_BUFFER, PG.be); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 24); gl.drawArrays(gl.POINTS, 0, NB);
      gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2);
    }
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
