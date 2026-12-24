/* Pistes pour le pied de page (24 décembre 2026), derrière ?pf=1 à 9 ; rien sans le paramètre. */
(function () {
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

  var v = (location.search.match(/[?&]pf=([1-9])/) || [])[1]; if (!v) return;
  var RAD = Math.PI / 180, PAPIER = '../bibliotheque/img/ph_ivo.webp', C, A, Z, W, H, tel, L, M, GA2, S = [], FG = [], BO = [];
  function q(s, r) { return (r || document).querySelector(s); }
  function $(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function vec(ra, de) { var a = ra * RAD, d = de * RAD; return [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)]; }
  function js(u) { return new Promise(function (r) { var e = document.createElement('script'); e.src = u; e.onload = e.onerror = r; document.head.appendChild(e); }); }
  function alea(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /* le ciel de l'instant, en repère de Paris : [ouest, haut, sud] */
  var ROT;
  function hor(w) { var R = ROT, x = R[0][0] * w[0] + R[1][0] * w[1] + R[2][0] * w[2], y = R[0][1] * w[0] + R[1][1] * w[1] + R[2][1] * w[2], z = R[0][2] * w[0] + R[1][2] * w[1] + R[2][2] * w[2]; return [y, z, -x]; }
  function equ(h) { var R = ROT, x = -h[2], y = h[0], z = h[1]; return [R[0][0] * x + R[0][1] * y + R[0][2] * z, R[1][0] * x + R[1][1] * y + R[1][2] * z, R[2][0] * x + R[2][1] * y + R[2][2] * z]; }
  function calcul() {
    var now = window.PP_DATE ? new Date(window.PP_DATE) : new Date(), t = A.MakeTime(now), ob = new A.Observer(48.8566, 2.3522, 40);
    ROT = A.Rotation_EQJ_HOR(t, ob).rot;
    var ST = C.ST, n = ST.length / 3; S = []; for (var i = 0; i < n; i++) S.push({ e: vec(ST[i * 3], ST[i * 3 + 1]), m: ST[i * 3 + 2], ra: ST[i * 3], de: ST[i * 3 + 1] });
    function proche(ra, de) { var w = vec(ra, de), b = null, bd = .9997; S.forEach(function (s) { var d = w[0] * s.e[0] + w[1] * s.e[1] + w[2] * s.e[2]; if (d > bd) { bd = d; b = s; } }); return b || { e: w, m: 5 }; }
    FG = []; ZOD.forEach(function (k, i) { FG.push({ n: M.zo[i], z: 1, p: (C.L[k] || []).map(function (p) { var r = []; for (var j = 0; j < p.length; j += 2) r.push(proche(p[j], p[j + 1])); return r; }) }); });
    FIG.forEach(function (f, i) { var st = []; for (var j = 0; j < f[0].length; j += 2) st.push(proche(f[0][j] * 15, f[0][j + 1])); FG.push({ n: M.co[i], p: f[1].map(function (l) { return l.map(function (x) { return st[x]; }); }) }); });
    S.forEach(function (s) { s.h = hor(s.e); }); FG.forEach(function (f) { f.p.forEach(function (l) { l.forEach(function (s) { s.h = s.h || hor(s.e); }); }); });
    NOM.forEach(function (e, i) { var s = proche(e[0] * 15, e[1]); s.nom = M.et[i]; s.c = e; });
    BO = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'].map(function (b, i) { var u = A.Equator(b, t, ob, false, true).vec, d = Math.hypot(u.x, u.y, u.z), e = [u.x / d, u.y / d, u.z / d]; return { b: b, n: i ? (i > 1 ? M.pl[i - 2] : (M.lu || 'Lune')) : M.so, h: hor(e), ph: b === 'Moon' ? A.MoonPhase(t) : 0 }; });
    /* une planète à moins de 9° du Soleil se perd dans sa lumière : elle n'est pas dessinée */
    BO = BO.filter(function (b, i) { var s = BO[0].h; return i < 2 || b.h[0] * s[0] + b.h[1] * s[1] + b.h[2] * s[2] < .9877; });
  }
  /* deux vues : 'z' tout le ciel, zénith au centre ; 's' la moitié sud, posée sur l'horizon */
  function vue(k, cx, cy, R) { return function (h) { var d, x, y; if (k === 'z') { if (h[1] < -.02) return null; d = 1 + h[1]; x = h[0]; y = h[2]; return [cx + R * x / d, cy + R * y / d]; } if (h[1] < -.02 || h[2] < -.35) return null; d = 1 + h[2]; return [cx + R * h[0] / d, cy - R * h[1] / d]; }; }
  function toile(p, w, h, cl) { var c = document.createElement('canvas'), d = Math.min(3, devicePixelRatio || 1); c.width = Math.round(w * d); c.height = Math.round(h * d); c.style.cssText = 'width:' + w + 'px;height:' + h + 'px'; c.className = cl || ''; p.appendChild(c); var g = c.getContext('2d'); g.scale(d, d); g.lineCap = 'round'; return g; }
  function gal(e) { return [GAL[0][0] * e[0] + GAL[0][1] * e[1] + GAL[0][2] * e[2], GAL[1][0] * e[0] + GAL[1][1] * e[1] + GAL[1][2] * e[2], GAL[2][0] * e[0] + GAL[2][1] * e[1] + GAL[2][2] * e[2]]; }
  function lait(g3) { var b = Math.asin(g3[2]) / RAD, l = Math.atan2(g3[1], g3[0]), k = .55 + .45 * Math.cos(l), w = 7 + 4 * k; var f = Math.sin(l * 9 + b * .3) * .5 + Math.sin(l * 23 - b * .6) * .3 + Math.sin(l * 41 + b) * .2, fente = Math.exp(-Math.pow((b - 1.5 * Math.sin(l * 6)) / 2.2, 2)) * k * .75; return Math.max(0, Math.exp(-Math.pow((b + 2 * f) / w, 2)) * (.45 + .55 * k) * (1 + .35 * f) - fente * .5); }
  function figures(g, pr, o) {
    FG.forEach(function (f) {
      var P = [], ok = 0, n = 0; f.p.forEach(function (l) { for (var i = 1; i < l.length; i++) { n++; var a = pr(l[i - 1].h), b = pr(l[i].h); if (!a || !b || (o.dans && !(o.dans(a) && o.dans(b)))) continue; ok++; P.push([a, b, l[i - 1].m, l[i].m]); } });
      f.vis = ok >= n * .6; if (!f.vis) return; f.pts = [];
      P.forEach(function (s) { var d = Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]), u = [(s[1][0] - s[0][0]) / d, (s[1][1] - s[0][1]) / d], ga = o.ec(s[2]), gb = o.ec(s[3]); f.pts.push(s[0], s[1]); if (d < ga + gb + 1) return; g.beginPath(); g.moveTo(s[0][0] + u[0] * ga, s[0][1] + u[1] * ga); g.lineTo(s[1][0] - u[0] * gb, s[1][1] - u[1] * gb); g.stroke(); });
    });
  }
  function nomsFig(g, pr, o) {
    var pris = o.pris || []; function met(t, x, y, al) { var w = g.measureText(t).width + (o.ls || 0) * t.length, x0 = al === 'c' ? x - w / 2 : x, b = [x0 - 4, y - 11, x0 + w + 4, y + 5]; if ((o.dans && !(o.dans([b[0], b[1]]) && o.dans([b[2], b[3]]) && o.dans([b[0], b[3]]) && o.dans([b[2], b[1]]))) || pris.some(function (r) { return b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1]; })) return false; pris.push(b); g.textAlign = 'left'; if (o.halo) { g.save(); g.strokeStyle = 'rgba(248,239,218,.9)'; g.lineWidth = o.halo; g.lineJoin = 'round'; g.strokeText(t, x0, y); g.restore(); } g.fillText(t, x0, y); return true; }
    var obst = pris.length; FG.forEach(function (f) { if (f.vis) f.p.forEach(function (l) { l.forEach(function (s) { var p = pr(s.h); if (p) pris.push([p[0] - 3, p[1] - 3, p[0] + 3, p[1] + 3]); }); for (var i = 1; i < l.length; i++) { var a = pr(l[i - 1].h), b = pr(l[i].h); if (a && b) for (var k = 1; k < 8; k++) { var x = a[0] + (b[0] - a[0]) * k / 8, y = a[1] + (b[1] - a[1]) * k / 8; pris.push([x - 2, y - 2, x + 2, y + 2]); } } }); });
    BO.forEach(function (b, i) { var p = pr(b.h); if (p) { var e = i ? (i < 2 ? 15 : 7) : o.rs; pris.push([p[0] - e + 2, p[1] - e + 2, p[0] + e - 2, p[1] + e - 2]); } });
    BO.forEach(function (b, i) { var p = pr(b.h); if (!p) return; g.save(); g.fillStyle = o.cb; g.font = o.fb; met(b.n, p[0] + (i === 0 ? o.rs + 9 : i === 1 ? 17 : 10), p[1] + 4) || met(b.n, p[0], p[1] + (i < 2 ? o.rs + 17 : 19), 'c') || met(b.n, p[0], p[1] - o.rs - 8, 'c'); g.restore(); });
    g.save(); g.fillStyle = o.cc; g.font = o.fc; if (o.ls) g.letterSpacing = o.ls + 'px';
    FG.forEach(function (f) { if (!f.vis || (o.zo && !f.z)) return; var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, sx = 0; f.pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); var t = o.maj ? f.n.toUpperCase() : f.n; met(t, (x0 + x1) / 2, y1 + 20, 'c') || met(t, (x0 + x1) / 2, y0 - 12, 'c') || met(t, x1 + 12, (y0 + y1) / 2) || met(t, (x0 + x1) / 2, (y0 + y1) / 2, 'c'); });
    g.restore(); g.save(); g.fillStyle = o.ce; g.font = o.fe; S.forEach(function (s) { if (!s.nom) return; var p = pr(s.h); if (p) met(s.nom, p[0] + 9, p[1] + 4) || met(s.nom, p[0] - g.measureText(s.nom).width - 9, p[1] + 4); }); g.restore();
  }
  function lune(g, x, y, r, ph, cl, om) { /* la phase vraie */ var k = Math.cos(ph * RAD), dr = ph < 180 ? 1 : -1; g.save(); g.fillStyle = om; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = cl; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2, dr < 0); g.ellipse(x, y, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, (k > 0) === (dr > 0)); g.fill(); g.restore(); }
  function astreE(g, x, y, r) { g.beginPath(); for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8 - Math.PI / 2, rr = i % 2 ? r * .34 : (i % 4 ? r * .62 : r); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }

  function parties() { /* les mots du pied en ligne, repris tels quels */
    var o = { m: q('.pp-w').outerHTML.replace('pp-w', 'pz-w'), s: q('.pp-ms').outerHTML.replace('pp-ms', 'pz-s'), d: q('.pp-ta') ? q('.pp-ta').outerHTML.replace('pp-ta', 'pz-d') : '<p class="pz-dt">' + q('.pp-tag').innerHTML + '</p>', c: $('.pp-t span').map(function (e) { return e.textContent; }), cr: q('.pp-cr').textContent, ci: '' };
    o.b = '<div class="pz-b">' + $('.pp-ba>div').map(function (e) { return '<div>' + e.innerHTML + '</div>'; }).join('') + '</div>';
    o.p = '<p class="pz-p">' + $('.pp-pg a').map(function (e) { return e.outerHTML; }).join('') + '</p>'; o.l = '<p class="pz-l">' + q('.pp-la').innerHTML + '</p>';
    o.f = '<p class="pz-f"><span>' + o.c[0] + '</span><span>' + o.c[1] + '</span></p>'; o.cr = '<p class="pz-r">' + o.cr + '</p>';
    var d = window.PP_DATE ? new Date(window.PP_DATE) : new Date(), lo = { fr: 'fr-FR', en: 'en-GB', it: 'it-IT', zh: 'zh-CN' }[L];
    var j = new Intl.DateTimeFormat(lo, { timeZone: 'Europe/Paris', day: 'numeric', month: 'long', year: 'numeric' }).format(d), h = new Intl.DateTimeFormat(lo, { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' }).format(d); if (L === 'fr') h = h.replace(':', ' h ');
    o.i = '<p class="pz-i">' + ({ fr: 'Le ciel de Paris, ', en: 'The sky over Paris, ', it: 'Il cielo di Parigi, ', zh: '巴黎的天空，' })[L] + j + ', ' + h + '</p>'; return o;
  }
  var HTML = {
    1: function (o) { return '<div class="pz-ciel"></div><div class="pz-g"><div class="pz-t">' + o.s + o.m + o.d + '</div>' + o.b + '<div class="pz-bas">' + o.p + o.l + '</div>' + o.cr + o.f + '</div>' + o.i; },
    2: function (o) { return '<div class="pz-ciel"></div>' + o.i + '<div class="pz-t">' + o.s + o.d + o.m + '</div>' + o.b + '<div class="pz-bas">' + o.p + o.l + '</div>' + '<div class="pz-fin">' + o.cr + o.f + '</div>'; },
    3: function (o) { return '<div class="pz-ciel"></div><div class="pz-t e">' + o.s + o.m + '</div><div class="pz-t c">' + o.s + o.m + '</div><div class="pz-sol">' + o.d + o.i + o.b + '<div class="pz-bas">' + o.p + o.l + '</div><div class="pz-fin">' + o.cr + o.f + '</div></div>'; },
  };
  var DES = {
    /* 1. la carte du ciel, gravée à l'encre et rehaussée d'or sur le papier */
    1: function (g) {
      var R = tel ? W * .60 : Math.min(H * .60, W * .37), cx = tel ? W * .5 : Math.max(W - R * .80, W * .515 + R + 38), cy = tel ? H - R - 44 : H * .515, pr = vue('z', cx, cy, R), en = 'rgba(38,45,74,', or = '#A47A34', i, r = alea(5);
      g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip();
      var gr = g.createRadialGradient(cx, cy, R * .2, cx, cy, R); gr.addColorStop(0, 'rgba(255,250,238,.55)'); gr.addColorStop(.75, 'rgba(255,250,238,.12)'); gr.addColorStop(1, 'rgba(120,96,56,.13)'); g.fillStyle = gr; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      /* la Voie lactée au pointillé, comme sur les planches gravées */
      g.fillStyle = en + '.42)'; for (i = 0; i < (tel ? 26000 : 90000); i++) { var a = r() * 6.2832, ra = Math.sqrt(r()), x = ra * Math.cos(a), y = ra * Math.sin(a), k = x * x + y * y, hh = [2 * x / (1 + k), (1 - k) / (1 + k), 2 * y / (1 + k)], d = lait(gal(equ(hh))); if (r() < d * .62) { var s = .55 + .45 * r(); g.fillRect(cx + R * x, cy + R * y, s, s); } }
      /* hauteurs et azimuts */
      g.strokeStyle = en + '.17)'; g.lineWidth = .7; [15, 30, 45, 60, 75].forEach(function (h) { g.beginPath(); g.arc(cx, cy, R * Math.tan((90 - h) / 2 * RAD), 0, 7); g.stroke(); });
      for (i = 0; i < 24; i++) { var b = i * 15 * RAD, r0 = i % 6 ? R * Math.tan(7.5 * RAD) : 0; g.beginPath(); g.moveTo(cx + r0 * Math.cos(b), cy + r0 * Math.sin(b)); g.lineTo(cx + R * Math.cos(b), cy + R * Math.sin(b)); g.stroke(); }
      /* l'écliptique et l'équateur */
      [[23.439, or, 1.1, []], [0, en + '.45)', .8, [2, 5]]].forEach(function (c) { g.strokeStyle = c[1]; g.lineWidth = c[2]; g.setLineDash(c[3]); g.beginPath(); var der = null; for (var l = 0; l <= 360; l++) { var u = [Math.cos(l * RAD), Math.sin(l * RAD) * Math.cos(c[0] * RAD), Math.sin(l * RAD) * Math.sin(c[0] * RAD)], p = pr(hor(u)); if (p) g[der ? 'lineTo' : 'moveTo'](p[0], p[1]); der = p; } g.stroke(); g.setLineDash([]); });
      g.strokeStyle = en + '.8)'; g.lineWidth = tel ? .85 : 1.05; var ta = function (m) { return Math.max(.5, (tel ? 3.1 : 4.3) - .72 * m); }; figures(g, pr, { ec: function (m) { return ta(m) + 3.2; } });
      S.forEach(function (s) { var p = pr(s.h); if (!p) return; if (s.m < 1.7) { g.fillStyle = or; astreE(g, p[0], p[1], ta(s.m) * 1.95); } else { g.fillStyle = en + (s.m < 4 ? '.95)' : '.6)'); g.beginPath(); g.arc(p[0], p[1], ta(s.m) * .72, 0, 7); g.fill(); } });
      BO.forEach(function (b, i) { var p = pr(b.h); if (!p) return; if (!i) { g.strokeStyle = or; g.lineWidth = 1; var rs = tel ? 9 : 14; for (var k = 0; k < 32; k++) { var t = k * Math.PI / 16, e = k % 2 ? rs * 1.45 : rs * 1.95; g.beginPath(); g.moveTo(p[0] + Math.cos(t) * rs * 1.2, p[1] + Math.sin(t) * rs * 1.2); g.lineTo(p[0] + Math.cos(t) * e, p[1] + Math.sin(t) * e); g.stroke(); } var so = g.createRadialGradient(p[0] - rs * .3, p[1] - rs * .3, 1, p[0], p[1], rs); so.addColorStop(0, '#E9CB86'); so.addColorStop(1, or); g.fillStyle = so; g.beginPath(); g.arc(p[0], p[1], rs, 0, 7); g.fill(); } else if (i === 1) { lune(g, p[0], p[1], tel ? 8 : 12, b.ph, '#FBF4E4', '#262D4A'); g.strokeStyle = en + '.9)'; g.beginPath(); g.arc(p[0], p[1], tel ? 8 : 12, 0, 7); g.stroke(); } else { g.fillStyle = or; g.beginPath(); g.arc(p[0], p[1], tel ? 2.8 : 3.8, 0, 7); g.fill(); g.strokeStyle = or; g.lineWidth = .8; g.beginPath(); g.arc(p[0], p[1], tel ? 5 : 6.6, 0, 7); g.stroke(); } });
      nomsFig(g, pr, { dans: function (p) { return Math.hypot(p[0] - cx, p[1] - cy) < R - 4 && p[0] < W - 8 && p[1] < H - 6; }, zo: tel, rs: tel ? 16 : 26, cb: '#8A6224', fb: 'italic 500 ' + (tel ? 12 : 16) + 'px "EB Garamond"', cc: en + '.86)', fc: '500 ' + (tel ? 7.5 : 9.5) + 'px Outfit', maj: 1, ls: tel ? 1.3 : 2.2, ce: en + '.8)', fe: 'italic 400 ' + (tel ? 11 : 14) + 'px "EB Garamond"' });
      g.restore();
      /* le limbe gradué */
      var e1 = tel ? 7 : 11, e2 = tel ? 25 : 38; g.strokeStyle = en + '.9)'; g.lineWidth = 1.3; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.lineWidth = .7; [R + e1, R + e2].forEach(function (x) { g.beginPath(); g.arc(cx, cy, x, 0, 7); g.stroke(); });
      for (i = 0; i < 360; i++) { var t = i * RAD; if (i % 2 === 0) { g.lineWidth = .7; g.beginPath(); g.moveTo(cx + R * Math.cos(t), cy + R * Math.sin(t)); g.lineTo(cx + (R + e1) * Math.cos(t), cy + (R + e1) * Math.sin(t)); g.stroke(); } if (i % 10 === 0) { var card = { 90: 0, 180: 1, 270: 2, 0: 3 }[i], mot = card != null ? ({ fr: ['SUD', 'EST', 'NORD', 'OUEST'], en: ['SOUTH', 'EAST', 'NORTH', 'WEST'], it: ['SUD', 'EST', 'NORD', 'OVEST'], zh: ['南', '东', '北', '西'] })[L][card] : (630 - i) % 360 + '°', rr = R + (e1 + e2) / 2; g.save(); g.translate(cx + rr * Math.cos(t), cy + rr * Math.sin(t)); var inv = i > 0 && i < 180; g.rotate(t + (inv ? -Math.PI / 2 : Math.PI / 2)); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = card != null ? '#8A6224' : en + '.75)'; g.font = card != null ? '500 ' + (tel ? 9 : 12) + 'px Outfit' : '400 ' + (tel ? 7 : 9) + 'px Outfit'; g.letterSpacing = card != null ? '3px' : '.6px'; g.fillText(mot, 0, 1); g.restore(); } }
    },
    /* 2. le papier gaufré et doré au fer : la lumière vient du côté où se trouve le Soleil */
    2: function (g) {
      var hz = tel ? 390 : H * .47, F = tel ? W * .82 : W * .5, pr0 = vue('s', W / 2, hz, F), pr = function (h) { var p = pr0(h); return p && p[0] > -20 && p[0] < W + 20 && p[1] > -20 ? p : null; };
      var z = q('.pz-w', Z), rz = z.getBoundingClientRect(), b0 = Z.getBoundingClientRect(), T = [rz.left - b0.left, rz.top - b0.top, rz.width, rz.height], z2 = q('.pz-s', Z).getBoundingClientRect(), T2 = [z2.left - b0.left, z2.top - b0.top, z2.width, z2.height];
      var dedans = function (p) { return p[1] > (tel ? 56 : 62) && p[1] < T2[1] - (tel ? 14 : 20) && p[0] > 26 && p[0] < W - 26; };
      var or = document.createElement('canvas'); or.width = g.canvas.width; or.height = g.canvas.height; var o = or.getContext('2d'), dp = g.canvas.width / W; o.scale(dp, dp); o.lineCap = 'round';
      o.strokeStyle = o.fillStyle = '#000'; o.lineWidth = tel ? 1.1 : 1.5; var ta = function (m) { return Math.max(.8, (tel ? 4 : 5.6) - .95 * m); };
      figures(o, pr, { ec: function (m) { return ta(m) + 4; }, dans: dedans }); S.forEach(function (s) { var p = pr(s.h); if (!p || !dedans(p) || s.m > 4.6) return; if (s.m < 2.4) astreE(o, p[0], p[1], ta(s.m) * 2.1); else { o.beginPath(); o.arc(p[0], p[1], ta(s.m) * .72, 0, 7); o.fill(); } });
      BO.forEach(function (b, i) { var p = pr(b.h); if (!p || !dedans(p)) return; if (!i) { var rs = tel ? 13 : 21; o.beginPath(); o.arc(p[0], p[1], rs, 0, 7); o.fill(); for (var k = 0; k < 32; k++) { var t = k * Math.PI / 16, e = k % 2 ? 1.5 : 2; o.beginPath(); o.moveTo(p[0] + Math.cos(t) * rs * 1.25, p[1] + Math.sin(t) * rs * 1.25); o.lineTo(p[0] + Math.cos(t) * rs * e, p[1] + Math.sin(t) * rs * e); o.stroke(); } } else if (i === 1) { lune(o, p[0], p[1], tel ? 10 : 15, b.ph, '#000', 'rgba(0,0,0,.18)'); } else { o.beginPath(); o.arc(p[0], p[1], 3.4, 0, 7); o.fill(); o.beginPath(); o.arc(p[0], p[1], 7, 0, 7); o.stroke(); } });
      var sol = BO[0].h, lx = sol[1] > 0 ? Math.max(-.9, Math.min(.9, sol[0] * 1.2)) : -.6;
      Z.dataset.lx = lx.toFixed(2);
      gaufre(g, or, T, T2, lx, dp);
      nomsFig(g, pr, { dans: function (p) { return dedans(p) && (tel || p[1] > 66); }, zo: tel, rs: tel ? 26 : 42, cb: '#6F4E1B', fb: 'italic 500 ' + (tel ? 13 : 16.5) + 'px "EB Garamond"', cc: 'rgba(94,70,34,.9)', fc: '500 ' + (tel ? 7.5 : 9) + 'px Outfit', maj: 1, ls: 2.2, ce: 'rgba(60,48,32,.78)', fe: 'italic 400 ' + (tel ? 12 : 14) + 'px "EB Garamond"' });
    },
    /* 3. la voûte : la moitié sud du ciel, demi-cercle posé sur l'horizon */
    3: function (g) {
      var b0 = Z.getBoundingClientRect(), t = ['.pz-w', '.pz-s'].map(function (c) { var e = q('.pz-t.e ' + c, Z).getBoundingClientRect(); return [e.left - b0.left - 10, e.top - b0.top - 8, e.right - b0.left + 10, e.bottom - b0.top + 8]; }), R = +Z.dataset.r, cx = W / 2, cy = +Z.dataset.y; voute(g, cx, cy, R, t);
    },
  };
  function nuit(g, w, h, cx, hz, R, ban) {
    var pr0 = vue('s', cx, hz, R), n = 3, cw = Math.ceil(w / n), ch = Math.ceil(h / n), t = document.createElement('canvas'), c, d, x, y, r = alea(9); t.width = cw; t.height = ch; c = t.getContext('2d'); d = c.createImageData(cw, ch);
    var ST = [[0, 5, 8, 24], [.40, 9, 15, 44], [.66, 22, 30, 78], [.80, 58, 46, 98], [.90, 142, 82, 92], [.965, 224, 146, 92], [1, 250, 216, 160]];
    for (y = 0; y < ch; y++) for (x = 0; x < cw; x++) { var X = (x * n - cx) / R, Y = (hz - y * n) / R, u = Math.max(0, Math.min(1, 1 - Y / (hz / R))), i = 0; u = Math.max(0, u - .035 * Math.pow(X, 2)); while (i < 5 && u > ST[i + 1][0]) i++; var f = Math.max(0, Math.min(1, (u - ST[i][0]) / (ST[i + 1][0] - ST[i][0]))), k = X * X + Y * Y, hh = [2 * X / (1 + k), 2 * Y / (1 + k), (1 - k) / (1 + k)], l = Y > 0 ? lait(gal(equ(hh))) * Math.max(0, 1 - Math.pow(u, 5) * 2) : 0, o = (y * cw + x) * 4, br = (r() - .5) * 2.4; f = f * f * (3 - 2 * f); for (var j = 0; j < 3; j++) d.data[o + j] = ST[i][j + 1] + (ST[i + 1][j + 1] - ST[i][j + 1]) * f + l * [58, 56, 74][j] + br; d.data[o + 3] = 255; }
    c.putImageData(d, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(t, 0, 0, cw * n, ch * n);
    var dans = function (p) { return p[0] > 0 && p[0] < w && p[1] > 0 && p[1] < hz - 14; }, bas = function (p) { return Math.max(0, Math.min(1, (hz - 30 - p[1]) / 130)); };
    for (var i = 0; i < (tel ? 2600 : 7000); i++) { var a = r() * 6.28, z = r(), s = Math.sqrt(1 - z * z), hh = [s * Math.cos(a), Math.abs(s * Math.sin(a)), z], p = pr0(hh); if (!p || !dans(p)) continue; var l = lait(gal(equ(hh))); if (r() > .25 + l) continue; g.fillStyle = 'rgba(226,230,255,' + (.12 + .42 * r() * r()) * bas(p) + ')'; g.fillRect(p[0], p[1], .8, .8); }
    var pr = function (hh) { var p = pr0(hh); return p && dans(p) ? p : null; }, lib = function (p) { return dans(p) && !(ban && (Math.hypot(p[0] - cx, p[1] - hz) > R - 6 || ban.some(function (b) { return p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3]; }))); };
    g.strokeStyle = 'rgba(226,190,120,.72)'; g.lineWidth = tel ? .9 : 1.1; figures(g, pr, { ec: function (m) { return Math.max(3, 7.4 - 1.1 * m); }, dans: lib });
    S.forEach(function (s) { var p = pr(s.h); if (!p) return; var e = bas(p), ra = Math.max(.45, 2.5 - .47 * s.m), co = s.c ? [255 * s.c[2], 255 * s.c[3], 255 * s.c[4]].map(Math.round) : [236, 236, 255]; if (s.m < 3) { var gl = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], ra * 7); gl.addColorStop(0, 'rgba(' + co + ',' + .55 * e + ')'); gl.addColorStop(.3, 'rgba(' + co + ',' + .12 * e + ')'); gl.addColorStop(1, 'rgba(' + co + ',0)'); g.fillStyle = gl; g.fillRect(p[0] - ra * 7, p[1] - ra * 7, ra * 14, ra * 14); } g.fillStyle = 'rgba(255,253,246,' + (s.m < 3 ? 1 : .8) * e + ')'; g.beginPath(); g.arc(p[0], p[1], ra, 0, 7); g.fill(); });
    BO.forEach(function (b, i) { var p = pr(b.h); if (!p) return; if (!i) { var gl = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], 90); gl.addColorStop(0, 'rgba(255,240,205,.95)'); gl.addColorStop(.12, 'rgba(255,232,180,.75)'); gl.addColorStop(.3, 'rgba(255,205,140,.2)'); gl.addColorStop(1, 'rgba(255,190,130,0)'); g.fillStyle = gl; g.fillRect(p[0] - 90, p[1] - 90, 180, 180); g.fillStyle = '#FFF8E6'; g.beginPath(); g.arc(p[0], p[1], 11, 0, 7); g.fill(); } else if (i === 1) { var gm = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], 60); gm.addColorStop(0, 'rgba(240,238,225,.4)'); gm.addColorStop(1, 'rgba(240,238,225,0)'); g.fillStyle = gm; g.fillRect(p[0] - 60, p[1] - 60, 120, 120); lune(g, p[0], p[1], 13, b.ph, '#FBF5E6', 'rgba(70,74,104,.9)'); } else { g.fillStyle = '#FFE9BC'; g.beginPath(); g.arc(p[0], p[1], 2.8, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,226,170,.6)'; g.lineWidth = .8; g.beginPath(); g.arc(p[0], p[1], 6, 0, 7); g.stroke(); } });
    return { pr: pr, dans: lib };
  }
  function noms(g, k, extra) { nomsFig(g, k.pr, { dans: function (p) { return k.dans(p) && (!extra || extra(p)); }, zo: tel, rs: 16, cb: 'rgba(255,240,208,.95)', fb: 'italic 400 ' + (tel ? 13 : 15) + 'px "EB Garamond"', cc: 'rgba(232,204,150,.8)', fc: '400 ' + (tel ? 7.5 : 9) + 'px Outfit', maj: 1, ls: 2.4, ce: 'rgba(246,238,221,.66)', fe: 'italic 400 ' + (tel ? 11.5 : 13.5) + 'px "EB Garamond"' }); }
  function voute(g, cx, cy, R, ban) {
    g.save(); g.beginPath(); g.arc(cx, cy, R, Math.PI, 0); g.closePath(); g.clip(); var k = nuit(g, W, H, cx, cy, R, ban); noms(g, k, function (p) { return Math.hypot(p[0] - cx, p[1] - cy) < R - 12 && p[1] < cy - 60; });
    var o = g.createRadialGradient(cx, cy, R * .93, cx, cy, R); o.addColorStop(0, 'rgba(2,4,14,0)'); o.addColorStop(1, 'rgba(2,4,14,.55)'); g.fillStyle = o; g.fillRect(cx - R, cy - R, 2 * R, R); g.restore();
    /* le limbe d'or, de l'est à l'ouest */
    var e1 = tel ? 5 : 8, or = g.createLinearGradient(cx - R, 0, cx + R, 0); [[0, '#8E6728'], [.2, '#D9B56C'], [.38, '#A67C36'], [.55, '#F0D698'], [.75, '#A67C36'], [1, '#C99F54']].forEach(function (s) { or.addColorStop(s[0], s[1]); }); g.strokeStyle = or; g.lineWidth = tel ? 1.6 : 2.4; g.beginPath(); g.arc(cx, cy, R + 1, Math.PI, 0); g.stroke(); g.lineWidth = .9; g.beginPath(); g.arc(cx, cy, R + e1 * 2.3, Math.PI, 0); g.stroke();
    for (var i = 0; i <= 180; i++) { var t = Math.PI + i * RAD, l = i % 15 === 0 ? 2.3 : i % 5 === 0 ? 1.5 : .8; if (tel && i % 5 && i % 2) continue; g.lineWidth = i % 15 ? .8 : 1.3; g.beginPath(); g.moveTo(cx + (R + 1) * Math.cos(t), cy + (R + 1) * Math.sin(t)); g.lineTo(cx + (R + e1 * l) * Math.cos(t), cy + (R + e1 * l) * Math.sin(t)); g.stroke(); }
  }
  /* le relief : hauteur = la forme adoucie ; la lumière rase vient de lx */
  function gaufre(g, orC, T, T2, lx, dp) {
    var w = g.canvas.width, h = Math.min(g.canvas.height, Math.round((T[1] + T[3] + 40) * dp)), m = document.createElement('canvas'); m.width = w; m.height = h; var c = m.getContext('2d', { willReadFrequently: true });
    function flou(r, src) { var f = document.createElement('canvas'); f.width = w; f.height = h; var x = f.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.filter = r ? 'blur(' + r * dp + 'px)' : 'none'; x.drawImage(src, 0, 0); return x.getImageData(0, 0, w, h).data; }
    function mot(sel, t) { c.save(); c.scale(dp, dp); c.translate(t[0], t[1]); var vb = sel.getAttribute('viewBox').split(' ').map(Number); c.scale(t[2] / vb[2], t[2] / vb[2]); c.translate(-vb[0], -vb[1]); c.fillStyle = '#fff'; $('path', sel).forEach(function (p) { c.save(); var tr = p.transform.baseVal.consolidate(); if (tr) { var a = tr.matrix; c.transform(a.a, a.b, a.c, a.d, a.e, a.f); } c.fill(new Path2D(p.getAttribute('d'))); c.restore(); }); c.restore(); }
    mot(q('.pz-w', Z), T); mot(q('.pz-s', Z), T2);
    var u = tel ? .55 : 1, h1 = flou(1.1 * u, m), h2 = flou(3.2 * u, m), h3 = flou(9 * u, m), ob = document.createElement('canvas'); ob.width = w; ob.height = h; var oc = ob.getContext('2d'); oc.drawImage(orC, 0, 0); oc.globalCompositeOperation = 'source-in'; oc.fillStyle = '#fff'; oc.fillRect(0, 0, w, h); var o0 = flou(0, ob), o1 = flou(.7, ob);
    var im = g.getImageData(0, 0, w, h), D = im.data, ly = -.8, n = Math.hypot(lx, ly); lx /= n; ly /= n; var pas = Math.max(1, Math.round(dp)), r = alea(3);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var i = (y * w + x) * 4, a = i + (x < w - pas ? pas : 0) * 4, b = i + (y < h - pas ? pas * w : 0) * 4, a0 = i - (x >= pas ? pas : 0) * 4, b0 = i - (y >= pas ? pas * w : 0) * 4;
      var gx = (h1[a] - h1[a0]) * .95 + (h2[a] - h2[a0]) * 1.1 + (h3[a] - h3[a0]) * .8, gy = (h1[b] - h1[b0]) * .95 + (h2[b] - h2[b0]) * 1.1 + (h3[b] - h3[b0]) * .8, s = -(gx * lx + gy * ly) / 255 * -1;
      /* s > 0 : la pente regarde la lumière */
      s = -s; var pl = h1[i] / 255, om = Math.max(0, h3[i] / 255 - pl) * .26, e = s > 0 ? Math.min(1, s * 1.05) : Math.max(-1, s * .95), k0, k1, k2;
      if (e > 0) { k0 = 1 + e * .10; k1 = 1 + e * .12; k2 = 1 + e * .17; } else { k0 = 1 + e * .50; k1 = 1 + e * .57; k2 = 1 + e * .67; }
      D[i] = Math.min(255, D[i] * (k0 + pl * .022 - om)); D[i + 1] = Math.min(255, D[i + 1] * (k1 + pl * .024 - om * 1.05)); D[i + 2] = Math.min(255, D[i + 2] * (k2 + pl * .03 - om * 1.15));
      if (o0[i] > 2) { var q0 = o0[i] / 255, X = x / dp, Y = y / dp, f = .5 + .5 * Math.sin((X * .9 + Y * 1.7) * .012 + 1.2 * Math.sin(X * .0051)), f2 = Math.pow(f, 5), pe = ((o1[a] - o1[a0]) * lx + (o1[b] - o1[b0]) * ly) / 255, gr = (r() - .5) * .1, v0 = Math.max(0, Math.min(1.25, .30 + f * .42 + f2 * .34 + pe * -.55 + gr)), G = [92 + v0 * 150, 62 + v0 * 134, 20 + v0 * 92]; for (var j = 0; j < 3; j++) D[i + j] = D[i + j] * (1 - q0) + Math.min(255, G[j]) * q0; }
    }
    g.putImageData(im, 0, 0);
  }

  /* ───────── la carte gravée, seconde manière : limbe à trois bandes, hachures, bande du zodiaque, or ───────── */
  var ENC = 'rgba(33,40,68,', ORO = '#A2752C';
  function carte(g, o) {
    var cx = o.cx, cy = o.cy, R = o.R, k = o.k, r = alea(o.g || 5), i, sens = o.sous ? -1 : 1;
    /* sous : la moitié du ciel qui est sous nos pieds, au même instant */
    var pr = function (h) { var y = h[1] * sens; if (y < -.004) return null; return [cx + sens * R * h[0] / (1 + y), cy + R * h[2] / (1 + y)]; };
    var inv = function (x, y) { var q2 = x * x + y * y; return [sens * 2 * x / (1 + q2), sens * (1 - q2) / (1 + q2), 2 * y / (1 + q2)]; };
    var vu = function (x, y, m) { return x > -m && x < W + m && y > -m && y < H + m; }, or = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R); [[0, '#8C6223'], [.22, '#C9A050'], [.38, '#93682A'], [.55, '#D8B568'], [.72, '#94692A'], [1, '#C0954A']].forEach(function (s) { or.addColorStop(s[0], s[1]); });
    g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip();
    var gr = g.createRadialGradient(cx, cy, R * .1, cx, cy, R); gr.addColorStop(0, 'rgba(255,253,246,.62)'); gr.addColorStop(.7, 'rgba(255,251,240,.30)'); gr.addColorStop(1, 'rgba(150,122,74,.12)'); g.fillStyle = gr; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    /* hachures de taille-douce le long du bord : la carte se creuse comme une coupe */
    g.lineWidth = .55 * k; var nh = Math.round(R * 2.1); for (i = 0; i < nh; i++) { var t = i / nh * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); if (!vu(cx + R * c, cy + R * s, 90)) continue; var l = R * (i % 4 === 0 ? .085 : i % 2 ? .030 : .055) * (.8 + .4 * r()); g.strokeStyle = ENC + '.34)'; g.beginPath(); g.moveTo(cx + R * c, cy + R * s); g.lineTo(cx + (R - l) * c, cy + (R - l) * s); g.stroke(); }
    /* la Voie lactée, au pointillé serré */
    var np = Math.min(420000, R * R * .75 / k); for (i = 0; i < np; i++) { var a = r() * 6.2832, ra = Math.sqrt(r()), x = ra * Math.cos(a), y = ra * Math.sin(a), X = cx + R * x, Y = cy + R * y; if (!vu(X, Y, 0)) continue; var d = lait(gal(equ(inv(x, y)))); d = d * d * .9; if (r() < d) { var z = (.5 + .55 * r()) * k; g.fillStyle = ENC + (.30 + .3 * r()) + ')'; g.fillRect(X, Y, z, z); } }
    /* hauteurs, azimuts */
    g.strokeStyle = ENC + '.16)'; g.lineWidth = .7 * k; [10, 20, 30, 40, 50, 60, 70, 80].forEach(function (h) { g.beginPath(); g.arc(cx, cy, R * Math.tan((90 - h) / 2 * RAD), 0, 7); g.stroke(); });
    for (i = 0; i < 36; i++) { var b = i * 10 * RAD, r0 = i % 9 ? R * Math.tan(5 * RAD) : 0; g.beginPath(); g.moveTo(cx + r0 * Math.cos(b), cy + r0 * Math.sin(b)); g.lineTo(cx + R * Math.cos(b), cy + R * Math.sin(b)); g.stroke(); }
    /* la bande du zodiaque : deux filets, une échelle de degrés, douze noms posés sur la courbe */
    var ec = function (lo, la) { var L0 = lo * RAD, B = la * RAD, e = 23.439 * RAD, X = Math.cos(B) * Math.cos(L0), y = Math.cos(B) * Math.sin(L0), z = Math.sin(B); return pr(hor([X, y * Math.cos(e) - z * Math.sin(e), y * Math.sin(e) + z * Math.cos(e)])); };
    function courbe(la, st, lw, da) { g.strokeStyle = st; g.lineWidth = lw * k; g.setLineDash(da || []); g.beginPath(); var der = null; for (var l = 0; l <= 360; l += .5) { var p = ec(l, la); if (p) g[der ? 'lineTo' : 'moveTo'](p[0], p[1]); der = p; } g.stroke(); g.setLineDash([]); }
    g.save(); g.fillStyle = 'rgba(190,146,68,.10)'; for (i = 0; i < 360; i += 2) { var q1 = ec(i, 8), q2 = ec(i + 2.05, 8), q3 = ec(i + 2.05, -8), q4 = ec(i, -8); if (q1 && q2 && q3 && q4) { g.beginPath(); g.moveTo(q1[0], q1[1]); g.lineTo(q2[0], q2[1]); g.lineTo(q3[0], q3[1]); g.lineTo(q4[0], q4[1]); g.fill(); } } g.restore();
    courbe(8, or, 1); courbe(-8, or, 1); courbe(9, or, .6); courbe(-9, or, .6); courbe(0, or, 1.5);
    for (i = 0; i < 360; i++) { var a1 = ec(i, 8), a2 = ec(i, 9), a3 = ec(i, -8), a4 = ec(i, -9); g.strokeStyle = or; g.lineWidth = .7 * k; [[a1, a2], [a3, a4]].forEach(function (z) { if (z[0] && z[1]) { g.beginPath(); g.moveTo(z[0][0], z[0][1]); g.lineTo(z[1][0], z[1][1]); g.stroke(); } }); }
    /* l'équateur céleste */
    g.strokeStyle = ENC + '.5)'; g.lineWidth = .8 * k; g.setLineDash([2 * k, 5 * k]); g.beginPath(); var der = null; for (i = 0; i <= 360; i++) { var pe = pr(hor([Math.cos(i * RAD), Math.sin(i * RAD), 0])); if (pe) g[der ? 'lineTo' : 'moveTo'](pe[0], pe[1]); der = pe; } g.stroke(); g.setLineDash([]);
    /* figures et étoiles */
    var hors = function (p) { return !(o.ex || []).some(function (b) { return p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3]; }); }; var ta = function (m) { return Math.max(.55, 4.9 - .84 * m) * k; }; g.strokeStyle = ENC + '.88)'; g.lineWidth = 1.25 * k; figures(g, pr, { ec: function (m) { return ta(m) + 3.4 * k; }, dans: o.ex ? hors : null });
    S.forEach(function (s) { var p = pr(s.h); if (!p || !vu(p[0], p[1], 10) || !hors(p)) return; if (s.m < 1.7) { g.fillStyle = or; astreE(g, p[0], p[1], ta(s.m) * 2.3); g.strokeStyle = '#7A5418'; g.lineWidth = .5 * k; g.stroke(); } else if (s.m < 3.1) { g.fillStyle = ENC + '.96)'; etoile6(g, p[0], p[1], ta(s.m) * 1.35); } else { g.fillStyle = ENC + (s.m < 4.2 ? '.92)' : '.58)'); g.beginPath(); g.arc(p[0], p[1], ta(s.m) * .7, 0, 7); g.fill(); } });
    var rs = o.rs || 19 * k, pris = [], ex = o.ex || [];
    BO.forEach(function (b, i) { var p = pr(b.h); if (!p || !hors(p)) return; if (!i) soleil(g, p[0], p[1], rs, k); else if (i === 1) { var rl = rs * .82; g.save(); g.fillStyle = '#F6EBD2'; g.beginPath(); g.arc(p[0], p[1], rl + 4 * k, 0, 7); g.fill(); g.restore(); lune(g, p[0], p[1], rl, b.ph, '#FFFAEC', '#2B3355'); g.strokeStyle = or; g.lineWidth = 1.4 * k; g.beginPath(); g.arc(p[0], p[1], rl + 1, 0, 7); g.stroke(); } else { g.fillStyle = '#F6EBD2'; g.beginPath(); g.arc(p[0], p[1], 9 * k, 0, 7); g.fill(); g.fillStyle = or; g.beginPath(); g.arc(p[0], p[1], 4.4 * k, 0, 7); g.fill(); g.strokeStyle = or; g.lineWidth = 1 * k; g.beginPath(); g.arc(p[0], p[1], 7.6 * k, 0, 7); g.stroke(); } });
    ex.forEach(function (e) { pris.push(e); });
    /* les noms des signes suivent la bande */
    g.font = '500 ' + 9.5 * k + 'px Outfit'; g.fillStyle = '#7C571E'; g.textAlign = 'center'; g.textBaseline = 'middle';
    var segs = []; FG.forEach(function (f) { f.p.forEach(function (l) { for (var j = 1; j < l.length; j++) { var a = pr(l[j - 1].h), b = pr(l[j].h); if (a && b) for (var u = 0; u <= 10; u++) segs.push([a[0] + (b[0] - a[0]) * u / 10, a[1] + (b[1] - a[1]) * u / 10]); } }); });
    BO.forEach(function (b, i) { var u = pr(b.h); if (u) for (var j = 0; j < 12; j++) for (var q0 = 0; q0 < 3; q0++) { var rr = (i ? 11 * k : rs * 2.1) * (q0 + 1) / 3; segs.push([u[0] + rr * Math.cos(j * .5236), u[1] + rr * Math.sin(j * .5236)]); } });
    FG.slice(0, 12).forEach(function (f) {
      var X = 0, Y = 0, c0 = Math.cos(23.439 * RAD), s0 = Math.sin(23.439 * RAD), mot = f.n.toUpperCase().split(''), tot = 0, best = null; f.p.forEach(function (l) { l.forEach(function (s) { X += s.e[0]; Y += s.e[1] * c0 + s.e[2] * s0; }); }); var lo = Math.atan2(Y, X) / RAD, larg = mot.map(function (ch) { return g.measureText(ch).width + 2.8 * k; }); tot = larg.reduce(function (a, b) { return a + b; }, 0);
      [-6.4, 6.4, -4.4, 4.4].forEach(function (la) { [0, 3, -3, 6, -6, 9, -9].forEach(function (de) {
        var A0 = ec(lo + de, la), A1 = ec(lo + de + 1, la); if (!A0 || !A1) return; var pas = Math.hypot(A1[0] - A0[0], A1[1] - A0[1]), dir = A1[0] >= A0[0] ? 1 : -1, x = -tot / 2, bon = true, co = Math.abs(de) * .25 + (Math.abs(la) < 6 ? 1 : 0);
        var pos = larg.map(function (w) { var d = lo + de + dir * (x + w / 2) / pas, p = ec(d, la), a = ec(d - .5, la), b = ec(d + .5, la); x += w; if (!p || !a || !b || !vu(p[0], p[1], -10) || !hors(p) || Math.hypot(p[0] - cx, p[1] - cy) > R * .97) { bon = false; return null; } segs.forEach(function (z) { if (Math.abs(z[0] - p[0]) < 8 * k && Math.abs(z[1] - p[1]) < 8 * k) co += 2; }); return [p[0], p[1], Math.atan2((b[1] - a[1]) * dir, (b[0] - a[0]) * dir)]; });
        if (bon && (!best || co < best.co)) best = { co: co, pos: pos }; }); });
      if (!best || best.co > 9) return; best.pos.forEach(function (p, j) { g.save(); g.translate(p[0], p[1]); g.rotate(p[2]); g.strokeStyle = 'rgba(246,234,208,.9)'; g.lineWidth = 4 * k; g.lineJoin = 'round'; g.strokeText(mot[j], 0, 0); g.fillText(mot[j], 0, 0); g.restore(); pris.push([p[0] - 6 * k, p[1] - 6 * k, p[0] + 6 * k, p[1] + 6 * k]); });
    });
    g.textBaseline = 'alphabetic';
    var fz = FG; FG = FG.filter(function (f) { return !f.z; }).concat(FG.filter(function (f) { return f.z; }).map(function (f) { return { n: '', vis: f.vis, pts: f.pts, p: f.p, z: 1 }; }));
    nomsFig(g, pr, { pris: pris, dans: function (p) { return Math.hypot(p[0] - cx, p[1] - cy) < R * .955 && vu(p[0], p[1], -8) && hors(p); }, halo: 4.5 * k, rs: rs * 1.95, cb: '#7C571E', fb: 'italic 500 ' + 17 * Math.max(k, .72) + 'px "EB Garamond"', cc: ENC + '.86)', fc: '500 ' + 9.5 * Math.max(k, .72) + 'px Outfit', maj: 1, ls: 2.2 * k, ce: ENC + '.82)', fe: 'italic 400 ' + 14.5 * Math.max(k, .74) + 'px "EB Garamond"' }); FG = fz;
    g.restore();
    /* le limbe : filet double, degrés, grande bande des heures et des points cardinaux */
    var e = [0, 4, 13, 17, 45, 49, 52].map(function (x) { return x * k; }); g.strokeStyle = ENC + '.92)'; [[0, 1.6], [1, .7], [2, .7], [3, .7], [4, .7], [5, .7], [6, 1.9]].forEach(function (x) { g.lineWidth = x[1] * k; g.beginPath(); g.arc(cx, cy, R + e[x[0]], 0, 7); g.stroke(); });
    g.save(); g.strokeStyle = 'rgba(190,146,68,.16)'; g.lineWidth = e[4] - e[3]; g.beginPath(); g.arc(cx, cy, R + (e[3] + e[4]) / 2, 0, 7); g.stroke(); g.restore();
    for (i = 0; i < 360; i++) { var t = i * RAD, C1 = Math.cos(t), S1 = Math.sin(t); if (!vu(cx + R * C1, cy + R * S1, 60)) continue; if (i % 2 === 0) { g.strokeStyle = ENC + '.92)'; g.lineWidth = (e[2] - e[1]); g.lineCap = 'butt'; g.beginPath(); g.arc(cx, cy, R + (e[1] + e[2]) / 2, t, t + RAD); if (R > 170) { g.save(); g.globalAlpha = .82; g.stroke(); g.restore(); } }
      if (!hors([cx + (R + 31 * k) * C1, cy + (R + 31 * k) * S1])) continue; if (i % 10 === 0) { var az = (o.sous ? 90 + i : 630 - i) % 360, card = { 180: 0, 90: 1, 0: 2, 270: 3 }[(630 - (o.sous ? 180 - i + 360 : i)) % 360]; card = o.sous ? { 90: 0, 180: 3, 270: 2, 0: 1 }[i] : { 90: 0, 180: 1, 270: 2, 0: 3 }[i]; var az2 = [180, 90, 0, 270][card], mo = card != null ? ({ fr: ['SUD', 'EST', 'NORD', 'OUEST'], en: ['SOUTH', 'EAST', 'NORTH', 'WEST'], it: ['SUD', 'EST', 'NORD', 'OVEST'], zh: ['南', '东', '北', '西'] })[L][card] : (o.sous ? (90 + i) % 360 : (630 - i) % 360) + '°', rr = R + (e[3] + e[4]) / 2; if (o.sous && card == null) mo = ((i + 90) % 360) + '°'; g.save(); g.translate(cx + rr * C1, cy + rr * S1); g.rotate(t + (i > 0 && i < 180 ? -Math.PI / 2 : Math.PI / 2)); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = card != null ? '#7C571E' : ENC + '.8)'; g.font = card != null ? '400 ' + 19 * k + 'px "Libre Caslon Text"' : '400 ' + 9.5 * Math.max(k, .8) + 'px Outfit'; g.letterSpacing = (card != null ? 5 : .8) * k + 'px'; g.fillText(mo, 0, k); g.restore(); }
      else if (i % 5 === 0) { g.fillStyle = or; astreE(g, cx + (R + (e[3] + e[4]) / 2) * C1, cy + (R + (e[3] + e[4]) / 2) * S1, 4.2 * k); } }
  }
  function etoile6(g, x, y, r) { g.beginPath(); for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6 - Math.PI / 2, q0 = i % 2 ? r * .42 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q0, y + Math.sin(a) * q0); } g.closePath(); g.fill(); }
  /* le Soleil des graveurs : seize rayons, droits et flammés */
  function soleil(g, x, y, r, k) {
    g.save(); g.translate(x, y); var hl = g.createRadialGradient(0, 0, r * 1.2, 0, 0, r * 3); hl.addColorStop(0, 'rgba(252,244,224,1)'); hl.addColorStop(.35, 'rgba(252,244,224,.8)'); hl.addColorStop(1, 'rgba(252,244,224,0)'); g.fillStyle = hl; g.beginPath(); g.arc(0, 0, r * 3, 0, 7); g.fill(); var or = g.createLinearGradient(-r * 2, -r * 2, r * 2, r * 2); or.addColorStop(0, '#E2BE72'); or.addColorStop(.5, '#A97C31'); or.addColorStop(1, '#D9B365');
    for (var i = 0; i < 16; i++) { g.save(); g.rotate(i * Math.PI / 8); g.fillStyle = or; g.strokeStyle = '#7A5418'; g.lineWidth = .6 * k; g.beginPath(); if (i % 2) { g.moveTo(-r * .17, -r * 1.12); g.bezierCurveTo(-r * .32, -r * 1.42, r * .20, -r * 1.55, 0, -r * 1.95); g.bezierCurveTo(r * .34, -r * 1.6, -r * .02, -r * 1.42, r * .17, -r * 1.12); } else { g.moveTo(-r * .19, -r * 1.12); g.lineTo(0, -r * 2.1); g.lineTo(r * .19, -r * 1.12); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
    var d = g.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r); d.addColorStop(0, '#F5DFA6'); d.addColorStop(.6, '#D3A954'); d.addColorStop(1, '#9F7229'); g.fillStyle = d; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = '#7A5418'; g.lineWidth = .9 * k; g.stroke(); g.lineWidth = .5 * k; g.beginPath(); g.arc(0, 0, r * .86, 0, 7); g.stroke();
    g.restore();
  }
  /* la gravure s'interrompt autour des lettres, comme sur les cartes anciennes */
  function reserve(g, sel, ep, dx) {
    var b0 = Z.getBoundingClientRect(); $(sel, Z).forEach(function (sv) { var b = sv.getBoundingClientRect(), vb = sv.getAttribute('viewBox').split(' ').map(Number), e = b.width / vb[2]; g.save(); g.globalCompositeOperation = 'destination-out'; g.translate(b.left - b0.left, b.top - b0.top); g.scale(e, e); g.translate(-vb[0], -vb[1]); g.lineJoin = 'round'; $('path', sv).forEach(function (p) { g.save(); var tr = p.transform.baseVal.consolidate(); if (tr) { var a = tr.matrix; g.transform(a.a, a.b, a.c, a.d, a.e, a.f); } var P = new Path2D(p.getAttribute('d')), ec = g.getTransform(), s = Math.hypot(ec.a, ec.b) / Math.min(3, devicePixelRatio || 1); [[2, .35], [1.5, .5], [1, .8], [.7, 1]].forEach(function (x) { g.globalAlpha = x[1]; g.lineWidth = ep * 2 * x[0] / s; g.stroke(P); }); g.globalAlpha = 1; g.fill(P); g.restore(); }); g.restore(); });
  }
  function boites(sel, m) { var b0 = Z.getBoundingClientRect(); return $(sel, Z).map(function (e) { var b = e.getBoundingClientRect(); return [b.left - b0.left - m, b.top - b0.top - m, b.right - b0.left + m, b.bottom - b0.top + m]; }); }
  HTML[4] = function (o) { return '<div class="pz-ciel"></div><div class="pz-t">' + o.s + o.m + '</div><div class="pz-sol">' + o.d + o.i + o.b + '<div class="pz-bas">' + o.p + o.l + '</div><div class="pz-fin">' + o.cr + o.f + '</div></div>'; };
  HTML[5] = function (o) { return '<div class="pz-ciel"></div><div class="pz-g"><div class="pz-t">' + o.s + o.m + o.d + '</div>' + o.b + '<div class="pz-bas">' + o.p + o.l + '</div>' + o.i + o.cr + o.f + '</div>'; };
  HTML[6] = function (o) { return '<div class="pz-ciel"></div><div class="pz-t">' + o.s + o.d + o.m + '</div>' + o.b + '<div class="pz-bas">' + o.p + o.l + '</div><div class="pz-fin">' + o.cr + o.i + o.f + '</div>'; };
  DES[4] = function (g) { var R = +Z.dataset.r; carte(g, { cx: W / 2, cy: +Z.dataset.y, R: R, k: tel ? .56 : .92, ex: boites('.pz-t svg', tel ? 5 : 12) }); reserve(g, '.pz-t svg', tel ? 3.5 : 8); };
  DES[5] = function (g) { if (tel) { carte(g, { cx: W * .5, cy: W * .10, R: W * .62, k: .6 }); carte(g, { cx: W * .5, cy: H - W * .10, R: W * .62, k: .6, sous: 1, g: 8 }); return; } var R = Math.min(H * .47, W * .285), d = Math.max(0, R * .06); carte(g, { cx: -d + 10, cy: H * .5, R: R, k: .9 }); carte(g, { cx: W + d - 10, cy: H * .5, R: R, k: .9, sous: 1, g: 8 }); };
  DES[6] = function (g) { var R = tel ? W * 1.02 : W * .60, b = tel ? 372 : Math.min(H * .47, W * .30); carte(g, { cx: W / 2, cy: b - R, R: R, k: tel ? .62 : 1.08, rs: tel ? 14 : 25 }); };

  /* ───────── 7 : la sphère armillaire, réglée sur le ciel de Paris ; le titre passe au travers ───────── */
  HTML[7] = function (o) { return '<div class="pz-ciel"></div><div class="pz-t">' + o.s + o.m + '</div><div class="pz-av"></div><div class="pz-sol">' + o.d + o.i + o.b + '<div class="pz-bas">' + o.p + o.l + '</div><div class="pz-fin">' + o.cr + o.f + '</div></div>'; };
  function eclip(e) { var c = Math.cos(23.439 * RAD), s = Math.sin(23.439 * RAD); return Math.atan2(e[1] * c + e[2] * s, e[0]) / RAD; }
  HTML[8] = function (o) { return '<div class="pz-ciel"></div><div class="pz-g"><div class="pz-t">' + o.s + o.m + o.d + '</div>' + o.b + '<div class="pz-bas">' + o.p + o.l + '</div>' + o.cr + o.f + '</div><div class="pz-av"></div>'; };
  DES[7] = DES[8] = function (g) {
    var R = +Z.dataset.r, y = +Z.dataset.y, dp = Math.min(3, devicePixelRatio || 1), U = new URLSearchParams(location.search);
    var zod = FG.slice(0, 12).map(function (f) { var X = 0, Y = 0, z = 0; f.p.forEach(function (l) { l.forEach(function (s) { X += s.e[0]; Y += s.e[1]; z += s.e[2]; }); }); return { n: f.n, l: eclip([X, Y, z]) }; });
    var car = { fr: ['SUD', 'EST', 'NORD', 'OUEST'], en: ['SOUTH', 'EAST', 'NORTH', 'WEST'], it: ['SUD', 'EST', 'NORD', 'OVEST'], zh: ['南', '东', '北', '西'] }[L];
    var app = PiedSphere.creer({ w: W, h: H, dpr: dp, R: R, cx: +Z.dataset.x || W / 2, cy: y, hor: hor, zod: zod, car: car, lacet: U.get('la') ? +U.get('la') : null, tang: U.get('ta') ? +U.get('ta') : null, roul: +U.get('ro') || 0, fig: U.get('fi') === '0' ? null : FG.map(function (f) { return f.p; }), st: S.filter(function (s) { return s.m < 3.6; }), sol: equ(BO[0].h), lun: equ(BO[1].h) });
    var av = q('.pz-av', Z); av.innerHTML = ''; var ga = toile(av, W, H), tout = document.createElement('canvas'); tout.width = W * dp; tout.height = H * dp; var t = tout.getContext('2d');
    /* l'ombre portée sur le papier, puis l'arrière, puis (devant le titre) l'avant */
    Z.sph = function (h, l) {
      app.tourner(h, l); g.clearRect(0, 0, W, H); ga.clearRect(0, 0, W, H); t.globalCompositeOperation = 'copy'; t.drawImage(app.rendre(), 0, 0); t.globalCompositeOperation = 'source-in'; t.fillStyle = '#4a3414'; t.fillRect(0, 0, W * dp, H * dp);
      [[34, 46, 26, .30], [14, 20, 9, .22]].forEach(function (q0) { g.save(); g.globalAlpha = q0[3]; g.filter = 'blur(' + q0[2] * (R / 400) * dp + 'px)'; g.drawImage(tout, q0[0] * R / 400, q0[1] * R / 400, W, H); g.restore(); });
      g.drawImage(app.rendre('arriere'), 0, 0, W, H); ga.drawImage(app.rendre('avant'), 0, 0, W, H);
    }; Z.sph(0, 0);
  };

  function pose() {
    var P = q('.pp'); Z.style.height = ''; W = Z.clientWidth; tel = W <= 760; var min = innerHeight - 50; Z.style.setProperty('--h', min + 'px');
    if (v === '3') { var R = tel ? W * .5 - 24 : Math.min(W * .40, min * .625), y = R + (tel ? 60 : 52); Z.dataset.r = R; Z.dataset.y = y; Z.style.setProperty('--r', R + 'px'); Z.style.setProperty('--y', y + 'px'); }
    if (v === '4' || +v > 6) { var R4 = tel ? W * .5 - 34 : Math.min(W * .36, min * (v === '4' ? .365 : .372)), y4 = R4 + (tel ? 54 : 70); if (v === '7') { R4 = tel ? W * .385 : Math.min(W * .29, min * .345); y4 = tel ? R4 + 92 : R4 * 1.13 + 10; Z.dataset.x = tel ? W * .53 : W / 2 + R4 * .17; } if (v === '8') { R4 = tel ? W * .62 : Math.min(W * .34, min * .56); y4 = tel ? W * .30 : min * .49; Z.dataset.x = tel ? W * .5 : W - R4 * .40; } Z.dataset.r = R4; Z.dataset.y = y4; Z.style.setProperty('--r', R4 + 'px'); Z.style.setProperty('--y', y4 + 'px'); }
    H = Z.clientHeight;
    if (v === '3') { var tt = q('.pz-t.c', Z).getBoundingClientRect(), bb = Z.getBoundingClientRect(); q('.pz-t.c', Z).style.clipPath = 'circle(' + Z.dataset.r + 'px at ' + (W / 2 - tt.left + bb.left) + 'px ' + (Z.dataset.y - (tt.top - bb.top)) + 'px)'; }
    var c = q('.pz-ciel', Z); c.innerHTML = ''; var g = toile(c, W, H);
    function va() { DES[v](g); document.documentElement.classList.add('pz-ok'); }
    if (v === '2') { var im = new Image(); im.onload = function () { var s = 1300; for (var y = 0; y < H; y += s * 1524 / 2600) for (var x = 0; x < W; x += s) g.drawImage(im, x, y, s, s * 1524 / 2600); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#FFF7E8'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; va(); }; im.src = PAPIER; } else va();
  }
  function pret() {
    L = document.documentElement.lang.slice(0, 2); M = MOTS[L] || MOTS.fr; var P = q('.pp'); Z = document.createElement('footer'); Z.className = 'pz pz' + v; Z.lang = document.documentElement.lang; Z.innerHTML = HTML[v](parties()); P.parentNode.insertBefore(Z, P.nextSibling); P.style.setProperty('display', 'none', 'important'); calcul(); pose();
  }
  var at = setInterval(function () { if (!q('.pp .pp-in a')) return; clearInterval(at); Promise.all([js('atlas/globe-etoiles.js'), js('atlas/globe-astro.js'), +v > 6 ? js('pied-sphere.js') : 0, document.fonts.load('italic 15px "EB Garamond"'), document.fonts.load('italic 500 15px "EB Garamond"'), document.fonts.load('500 9px Outfit'), document.fonts.load('400 19px "Libre Caslon Text"'), document.fonts.ready]).then(function () { C = window.CIEL; A = window.Astronomy; pret(); }); }, 60);
})();
