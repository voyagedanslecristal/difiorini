/* « Voyage dans un tableau » : Un orfèvre dans sa boutique (Petrus Christus, 1449, Met, domaine public), avec du relief. Propositions du 22 décembre 2026, inactives sans ?tb=.
   ?tb=1 le tableau entre dans la page : le titre sur le lin, le tableau grandit quand on descend jusqu'à remplir l'écran, puis le défilement mène d'un détail à l'autre.
   ?tb=2 le titre est dans le tableau, VOYAGE derrière les personnages et DANS UN TABLEAU devant eux ; on entre et l'on se déplace au clic (treize étapes).
   ?tb=3 la même ouverture, mais c'est le défilement qui fait avancer : on passe à travers le titre et l'on finit dans le miroir.
   Le relief : cabinet/orfevre/profondeur.webp donne à chaque point sa distance (clair = proche) ; fond.webp et fond-profondeur.webp : ce qu'il y a derrière les figures ; un nuanceur WebGL2 cherche, pour chaque point de l'écran,
   ce que l'on voit depuis l'endroit où l'on se tient. Textes et points de vue : ceux de cabinet-essais.js (window.CT_DATA). Styles : tableau.css. */
(function () {
  var m = location.search.match(/[?&]tb=([123])/); if (!m) return; var V = m[1], H = document.documentElement; H.classList.add('tb', 'tb' + V);
  var PW = 3159, PH = 3671, D = 'cabinet/orfevre/', CREME = '#F7EFDD';
  var ETAPES = ['aureole', 'patenotre', 'corail', 'bagues', 'balance', 'miroir'];                                        /* le voyage au défilement ; au clic, les treize */
  /* distance de chaque détail (0 le mur, 1 le bord du comptoir) : c'est lui qui reste immobile quand on se penche */
  var LOIN = { aureole: .62, coco: .34, cristal: .27, corail: .27, langues: .24, broches: .24, patenotre: .26, bagues: .38, perles: .38, miroir: .74, pieces: .76, balance: .7, ceinture: .92 };
  var UI = {
    fr: { a: 'VOYAGE', b: 'DANS UN TABLEAU', l: 'Voyage dans un tableau', e: 'Histoire de l’art et joaillerie', d: 'Bruges, 1449, chez un orfèvre', en: 'Entrer dans le tableau', de: 'Descendez pour entrer', p: 'Précédente', s: 'Suivante', x: 'Ressortir du tableau', z: 'Passer le voyage', n: 'Étape {i} sur {n}', c: 'Petrus Christus, Un orfèvre dans sa boutique, 1449. The Metropolitan Museum of Art, New York.' },
    en: { a: 'VOYAGE', b: 'INTO A PAINTING', l: 'Voyage into a painting', e: 'Art history and jewellery', d: 'Bruges, 1449, at a goldsmith’s', en: 'Enter the painting', de: 'Scroll down to enter', p: 'Previous', s: 'Next', x: 'Leave the painting', z: 'Skip the voyage', n: 'Stop {i} of {n}', c: 'Petrus Christus, A Goldsmith in his Shop, 1449. The Metropolitan Museum of Art, New York.' }
  };
  var VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;precision highp int;out vec4 o;\n' +
    'uniform sampler2D tP,tD,tE,tF,tA,tB,tG,tH;uniform vec2 uV,uC,uA;uniform float uS,uB,uF,uK,uTa,uTb,uE,uG,uLib;uniform vec4 uRa,uRb;\n' +
    'const vec2 P=vec2(3159.,3671.);\n' +
    'vec2 pt(vec2 q,float d){float e=d-uF;return uC+(q-uC-uA*e)/(1.+uB*e);}\n' +
    'float pf(vec2 p){return textureLod(tD,clamp(p/P,.001,.999),0.).r;}\n' +
    /* une photographie de détail prend le relais là où elle couvre, avec un bord fondu */
    'vec3 det(vec3 c,sampler2D t,vec2 p,vec4 m,vec2 z,float al){vec2 r=p-m.zw;float k=m.x*m.x+m.y*m.y;vec2 u=vec2(m.x*r.x+m.y*r.y,-m.y*r.x+m.x*r.y)/k/z;vec3 s=texture(t,clamp(u,0.,1.)).rgb;vec2 b=smoothstep(vec2(0.),vec2(.05),u)*smoothstep(vec2(0.),vec2(.05),1.-u);return mix(c,s,b.x*b.y*al);}\n' +
    'float ti(sampler2D t,vec2 p,vec4 r){vec2 u=(p-r.xy)/r.zw;float a=texture(t,clamp(u,0.,1.)).a;return (u.x<0.||u.y<0.||u.x>1.||u.y>1.)?0.:a;}\n' +
    'void main(){vec2 f=vec2(gl_FragCoord.x,uV.y-gl_FragCoord.y);vec2 q=uC+(f-uV*.5)*uS;\n' +
    'float d=1.,s=1./30.,h=0.;for(int i=0;i<31;i++){h=pf(pt(q,d));if(h>=d)break;d-=s;}float lo=d,hi=min(d+s,1.);for(int i=0;i<5;i++){float g=(lo+hi)*.5;if(pf(pt(q,g))>=g)lo=g;else hi=g;}d=max(lo,0.);\n' +
    'vec2 p=pt(q,d);vec3 c=texture(tP,clamp(p/P,.0005,.9995)).rgb;\n' +
    'c=det(c,tE,p,vec4(.442545,.002997,1916.028,588.253),vec2(2861.,3722.),uE);c=det(c,tF,p,vec4(.410165,.00101,1327.187,929.797),vec2(2444.,2761.),uG);\n' +
    /* au bord d'une figure, la peinture s'étirerait vers le fond : on y montre à la place ce qu'il y a derrière (fond.webp, repeint sans les figures) */
    'vec2 n=vec2(pf(p+vec2(5.,0.))-pf(p-vec2(5.,0.)),pf(p+vec2(0.,5.))-pf(p-vec2(0.,5.)))/10.;vec2 y=(pt(q,d-.05)-pt(q,d+.05))/.1;float w=smoothstep(.45,1.3,dot(n,y));\n' +
    'if(w>0.){float e=d;for(int i=0;i<6;i++)e=mix(e,textureLod(tH,clamp(pt(q,e)/P,.001,.999),0.).r,.75);c=mix(c,texture(tG,clamp(pt(q,e)/P,.001,.999)).rgb,w);d=mix(d,e,w);}\n' +
    'vec3 cr=vec3(.969,.937,.867);if(uTa>0.){float dt=.42;float a=ti(tA,pt(q,dt),uRa)*uTa;a*=1.-smoothstep(dt-.02,dt+.03,d);c=mix(c,cr,a);}\n' +
    'if(uTb>0.){float a=ti(tB,pt(q,1.5),uRb)*uTb;c=mix(c,cr,a);}\n' +
    /* encadré sur la page, le tableau garde son bord net ; plein écran, il n'en a plus */
    'float al=1.;if(uLib>0.){vec2 b=min(q,P-q)/uS;al=clamp(min(b.x,b.y)+.5,0.,1.);}o=vec4(c*al,al);}';

  function monte(v, B) {
    var T = window.CT_DATA.T, POSE = window.CT_DATA.POSE, L = B.L, u = UI[L], calme = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = B.$, q1 = B.q1, esc = B.esc;
    var defile = V !== '2', lin = V === '1', LI = defile ? ETAPES.map(function (k) { return T.filter(function (t) { return t[0] === k; })[0]; }) : T, N = LI.length;
    function tx(t) { return t[7][L].map(function (s) { s = B.ty(s); return L === 'fr' ? B.nb(s) : s; }); }
    v.className = 'bk vtb tbv'; v.setAttribute('aria-label', u.l);
    function mot(s) { return s.split('').map(function (c) { return c === ' ' ? '<i class="sp"></i>' : '<i>' + c + '</i>'; }).join(''); }
    v.innerHTML = '<div class="tb-pin">' + '<h2 class="tb-ti" aria-label="' + esc(u.l) + '">' + (lin ? '<span class="tb-l1">' + mot(u.a) + '</span><span class="tb-l2">' + mot(u.b) + '</span>' : '') + '</h2>' +
      '<canvas class="tb-cv" role="img" aria-label="' + esc(u.c) + '"></canvas>' +
      (lin ? '<p class="tb-ey">' + esc(u.e) + '</p>' : '') + '<div class="tb-bas"><span class="tb-e1">' + esc(lin ? u.d : u.e) + '</span>' + (defile ? '<span class="tb-de">' + esc(u.de) + '</span>' : '<button type="button" class="tb-en">' + esc(u.en) + '</button>') + '</div>' +
      '<div class="tb-an" aria-hidden="true"><span></span></div>' +
      LI.map(function (t, i) { var x = tx(t), po = POSE[t[0]] || ['gm', .668, .5]; return '<div class="cb-fi tb-fi tb-' + po[0].charAt(0) + ' tb-' + po[0].charAt(1) + '" data-i="' + i + '"' + (defile ? '' : ' role="dialog" aria-label="' + esc(x[0]) + '"') + '><div class="cb-fe"></div>' + (defile ? '' : '<button type="button" class="cb-x" aria-label="' + esc(u.x) + '"></button>') +
        '<div class="cb-tx"><p class="cb-no">' + esc(u.n.replace('{i}', i + 1).replace('{n}', N)) + '</p><h3>' + esc(x[0]) + '</h3><p class="cb-ac">' + esc(x[1]) + '</p><p class="cb-ex">' + esc(x[2]) + '</p>' + (defile ? '' : '<p class="cb-nv"><button type="button" class="cb-pr">' + esc(u.p) + '</button><button type="button" class="cb-su">' + esc(u.s) + '</button></p>') + '</div></div>'; }).join('') +
      (defile ? '<button type="button" class="tb-pa">' + esc(u.z) + '</button>' : '') + '<p class="tb-cr">' + esc(u.c) + '</p></div>';
    if (v.parentElement.classList.contains('nv')) v.parentElement.style.zIndex = '20';
    var pin = q1('.tb-pin', v), cv = q1('.tb-cv', v), fis = $('.tb-fi', v), an = q1('.tb-an', v);
    var g = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g) return false;
    function sh(t, s) { var x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(x)); return x; }
    var pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(pr, 'a'), 2, g.FLOAT, false, 0, 0);
    var U = {}; 'tP tD tE tF tA tB tG tH uV uC uA uS uB uF uTa uTb uE uG uLib uRa uRb'.split(' ').forEach(function (n) { U[n] = g.getUniformLocation(pr, n); });
    var tex = {}; 'P D E F A B G H'.split(' ').forEach(function (n, i) { tex[n] = { i: i, t: g.createTexture(), ok: 0 }; g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, tex[n].t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); g.uniform1i(U['t' + n], i); });
    function pose(n, im) { var t = tex[n]; g.activeTexture(g.TEXTURE0 + t.i); g.bindTexture(g.TEXTURE_2D, t.t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      if (n === 'D' || n === 'H') g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); else { g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); } t.ok = 1; sale = true; marche(); }
    function charge(n, f, puis) { var i = new Image(); i.onload = function () { (i.decode ? i.decode() : Promise.resolve()).then(function () { pose(n, i); if (puis) puis(); }, function () {}); }; i.src = D + f + '.webp'; }

    var W = 0, Hh = 0, k = 1, dpr = 1, unite = 1, tel = false, sale = true, raf = 0, vu = false, t0 = 0, la = false, temps = 0, cur = -1, souris = { x: 0, y: 0 }, pen = { x: 0, y: 0 }, visible = -2;
    var RA = [0, 0, 1, 1], RB = [0, 0, 1, 1], cam = null, vol = null;
    /* un point de vue : centre (pixels du tableau), pixels du tableau par pixel d'écran, distance du sujet, titre, cadre */
    function borne(c) { var w = W * c.s / 2, h = Hh * c.s / 2; c.x = w * 2 > PW ? PW / 2 : Math.max(w + 24, Math.min(PW - w - 24, c.x)); c.y = h * 2 > PH ? PH / 2 : Math.max(h + 6, Math.min(PH - h - 24, c.y)); return c; }
    function plein() { var s = Math.min(PW / W, PH / Hh) * .985; return borne({ x: PW / 2, y: 0, s: s, f: .5, t: 1, l: 0 }); }
    function pageLin() { var w = Math.min(W * .86, 740 * unite), s = PW / w; return { x: PW / 2, y: (Hh / 2 - (tel ? 150 : 372 * unite)) * s, s: s, f: .5, t: 0, l: 1 }; }
    function depart() { return lin ? pageLin() : plein(); }
    function but(i) { var t = LI[i], po = POSE[t[0]] || ['gm', .668, .5], s = (tel ? t[5] * .62 : t[5]) / W, fx = tel ? .5 : po[1], fy = tel ? .27 : po[2];
      if (!tel && W / Hh > 1.55) s = Math.min(PW / W, s * 1.12);
      var c = borne({ x: t[1] + (.5 - fx) * W * s, y: t[2] + (.5 - fy) * Hh * s, s: s, f: LOIN[t[0]], t: 0, l: 0 }); return c; }
    function ee(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    /* d'un point de vue à l'autre : l'échelle varie en proportion, et l'on prend un peu de recul en chemin quand on va loin */
    function entre(a, b, q) { var e = ee(q), d = Math.hypot(a.x - b.x, a.y - b.y) / (W * Math.max(a.s, b.s)), r = Math.sin(Math.PI * e) * Math.min(.34, d * .5) * (a.l || b.l || a.t ? 0 : 1), s = Math.exp(Math.log(a.s) * (1 - e) + Math.log(b.s) * e + r);
      if (!a.l && !b.l) s = Math.min(s, Math.min(PW / W, PH / Hh) * .985);                                               /* jamais plus large que le tableau */
      /* le centre avance avec l'échelle, pour que le point visé grandisse sur place */
      var w = Math.abs(a.s - b.s) < 1e-4 ? e : (a.s - Math.exp(Math.log(a.s) * (1 - e) + Math.log(b.s) * e)) / (a.s - b.s); if (a.s / b.s < 1.6 && b.s / a.s < 1.6) w = e;
      var c = { x: a.x + (b.x - a.x) * w, y: a.y + (b.y - a.y) * w, s: s, f: a.f + (b.f - a.f) * e, t: a.t * (1 - Math.max(0, Math.min(1, (q - .3) / .28))) + b.t * Math.max(0, q * 2 - 1), l: a.l + (b.l - a.l) * (q >= 1 ? 1 : q > 0 ? 0 : 0) };
      if (a.l || b.l) c.l = (PW / s < W || PH / s < Hh) ? 1 : 0; return c.l ? c : (s * W <= PW && s * Hh <= PH ? borne(c) : c); }

    /* ───── le titre écrit dans le tableau ───── */
    function ecris(n, txt, larg, cap) { var c = document.createElement('canvas'), x = c.getContext('2d'), w = 2048, F = '400 200px "Libre Caslon Display"'; x.font = F; var hc = x.measureText('H').actualBoundingBoxAscent, ls = txt.split(''), ws = ls.map(function (l) { return l === ' ' ? 78 : x.measureText(l).width; }), som = ws.reduce(function (a, b) { return a + b; }, 0), sc = cap * w / larg / hc, trou = (w - 8 - som * sc) / (ls.length - 1);
      if (trou < 0) { sc = (w - 8) / som; trou = 0; } c.width = w; c.height = Math.ceil(hc * sc * 1.14); x.font = '400 ' + 200 * sc + 'px "Libre Caslon Display"'; x.fillStyle = '#fff'; var p = 4; ls.forEach(function (l, i) { x.fillText(l, p, hc * sc * 1.05); p += ws[i] * sc + trou; }); pose(n, c); return c.height * larg / w; }
    function titres() { if (lin) return; var c = plein(), x0 = c.x - W * c.s / 2, y0 = c.y - Hh * c.s / 2, m = Math.max(tel ? 22 : 24, (W - 1284 * unite) / 2) * c.s, l = W * c.s - 2 * m;
      /* le plan du titre est plus loin que le sujet : on compense pour qu'il tombe juste à l'écran au repos */
      var h = ecris('A', u.a, l, Math.min(l * .12, 310)); RA = [x0 + m, y0 + 22 * c.s, l, h];
      var h2 = ecris('B', u.b, l, l * .07); RB = [x0 + m, y0 + Hh * c.s - h2 - (tel ? 96 : 92) * c.s, l, h2]; }

    function dessine() { if (!cam || !tex.P.ok || !tex.D.ok || !tex.G.ok || !tex.H.ok) return; sale = false; var c = cam, px = c.s / dpr;
      g.viewport(0, 0, cv.width, cv.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
      var s0 = Math.min(PW / W, PH / Hh), z = Math.max(0, Math.log(s0 / c.s) / Math.log(3)), am = tel ? 26 : c.l ? 60 : 84;                          /* z : à quel point on est entré */
      g.uniform2f(U.uV, cv.width, cv.height); g.uniform2f(U.uC, c.x, c.y); g.uniform1f(U.uS, px); g.uniform1f(U.uF, c.f);
      g.uniform2f(U.uA, pen.x * am * c.s - (c.l ? 0 : (c.x - PW / 2) * .07 * Math.min(1, z * 2)), pen.y * am * .6 * c.s - (c.l ? 0 : (c.y - PH / 2) * .035 * Math.min(1, z * 2))); g.uniform1f(U.uB, Math.min(.24, z * .2));
      g.uniform1f(U.uTa, lin ? 0 : c.t * la2); g.uniform1f(U.uTb, lin ? 0 : c.t * la2); g.uniform4fv(U.uRa, RA); g.uniform4fv(U.uRb, RB);
      g.uniform1f(U.uE, tex.E.ok ? Math.min(1, z * 2.4) : 0); g.uniform1f(U.uG, tex.F.ok ? Math.min(1, z * 2.4) : 0); g.uniform1f(U.uLib, c.l);
      g.drawArrays(g.TRIANGLES, 0, 3); v.classList.toggle('tb-ded', !c.l); }
    var la2 = calme ? 1 : 0;
    function feuille(i) { if (i === visible) return; visible = i; fis.forEach(function (f, j) { f.classList.toggle('on', j === i); }); }

    /* ───── au défilement : la page donne la position, l'image la rejoint en douceur ───── */
    var ALLER = 1, ARRET = .72, prog = 0, lis = -1;
    function total() { return N * (ALLER + ARRET) + .25; }
    function hautDe() { return Hh * .72 * (tel ? .8 : 1); }
    function lireDefil() { var r = v.getBoundingClientRect(), p = (Math.min(innerHeight - Hh * k, haut()) - r.top) / k / hautDe(); prog = Math.max(0, Math.min(total(), p)); }
    function haut() { return innerWidth < 760 ? 52 : 48; }
    function scene(p) { var pas = ALLER + ARRET, i = Math.min(N - 1, Math.floor(p / pas)), q = Math.min(1, (p - i * pas) / ALLER), a = i ? but(i - 1) : depart(), b = but(i), c = entre(a, b, q);
      /* à l'arrêt, on continue d'avancer, à peine ; devant le miroir, on y entre */
      var ar = Math.max(0, Math.min(1, (p - i * pas - ALLER) / ARRET)), gl = i === N - 1 ? .2 : .05; function pousse(c, a) { if (!a) return c; c.s *= 1 - gl * a; return borne(c); }
      if (i && q < 1) { a = pousse(a, 1); a = a || but(i - 1); c = entre(a, b, q); } if (q >= 1) c = pousse(c, ar);
      return { c: c, i: q > .86 ? i : (i && q < .1 ? i - 1 : -1) }; }

    function pas(now) { raf = 0; if (window.TB_T != null) { if (window.TB_T === t0 && !sale) { raf = requestAnimationFrame(pas); return; } now = window.TB_T; } var dt = Math.min(window.TB_T != null ? .2 : .05, Math.max(.0001, (now - t0) / 1000)); t0 = now; temps += dt; var bouge = false;
      if (la && la2 < 1) { la2 = Math.min(1, la2 + dt / 1.4); bouge = true; }
      if (defile) { var d = prog - lis; if (lis < 0) lis = prog; else if (Math.abs(d) > .0004) { lis += d * (calme ? 1 : 1 - Math.exp(-dt * 6.5)); bouge = true; } var s = scene(lis); cam = s.c; feuille(s.i); v.classList.toggle('tb-dep', lis > .1); }
      else if (vol) { vol.q = Math.min(1, vol.q + dt / vol.d); cam = entre(vol.a, vol.b, vol.q); bouge = true; if (vol.q > .74) feuille(cur); if (vol.q >= 1) vol = null; }
      /* on se penche avec la souris ; sans elle, le regard flotte */
      var cx = calme ? 0 : -souris.x, cy = calme ? 0 : -souris.y; if (!sur && !calme) { cx = Math.sin(temps / 2.6) * .42; cy = Math.cos(temps / 3.4) * .3; }
      if (Math.abs(cx - pen.x) + Math.abs(cy - pen.y) > .001) { var f = 1 - Math.exp(-dt * 3.2); pen.x += (cx - pen.x) * f; pen.y += (cy - pen.y) * f; bouge = true; }
      if (bouge || sale) dessine(); if (vu && !calme || bouge) raf = requestAnimationFrame(pas); }
    var sur = false; function marche() { if (!raf && (vu || calme)) { if (window.TB_T == null) t0 = performance.now(); raf = requestAnimationFrame(pas); } }

    /* ───── au clic : treize étapes ───── */
    function aller(i) { var a = cam, b = i < 0 ? depart() : but(i), d = Math.hypot(a.x - b.x, a.y - b.y) / (W * a.s) + Math.abs(Math.log(a.s / b.s)); cur = i; feuille(-1); an.classList.remove('on'); v.classList.toggle('tb-dep', i >= 0); vol = { a: { x: a.x, y: a.y, s: a.s, f: a.f, t: a.t, l: a.l }, b: b, q: 0, d: calme ? .01 : Math.min(3, 1.5 + d * .75) };
      charge2(); var r = v.getBoundingClientRect(); if (i >= 0 && Math.abs(r.top - haut()) > 3) scrollBy({ top: r.top - haut(), behavior: calme ? 'auto' : 'smooth' }); marche(); }
    function sous(e) { var r = cv.getBoundingClientRect(), x = cam.x + ((e.clientX - r.left) / k - W / 2) * cam.s, y = cam.y + ((e.clientY - r.top) / k - Hh / 2) * cam.s, m = -1, dm = 1.5; LI.forEach(function (t, i) { var a = (x - t[1]) / t[3], b = (y - t[2]) / t[4], d = a * a + b * b; if (d < dm) { dm = d; m = i; } }); return m; }
    if (defile) q1('.tb-pa', v).addEventListener('click', function () { scrollBy({ top: v.getBoundingClientRect().bottom - haut(), behavior: 'auto' }); });
    if (!defile) {
      q1('.tb-en', v).addEventListener('click', function (e) { e.stopPropagation(); aller(0); });
      cv.addEventListener('click', function (e) { var i = sous(e); if (i >= 0 && i !== cur) aller(i); else if (cur >= 0) aller(-1); });
      cv.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch' || vol) return; var i = sous(e); cv.style.cursor = i >= 0 ? 'pointer' : cur >= 0 ? 'zoom-out' : ''; if (i >= 0 && i !== cur && cur < 0) { var r = pin.getBoundingClientRect(); an.firstChild.textContent = tx(LI[i])[0]; an.style.transform = 'translate(' + (e.clientX - r.left) / k + 'px,' + (e.clientY - r.top) / k + 'px)'; an.classList.add('on'); } else an.classList.remove('on'); });
      cv.addEventListener('pointerleave', function () { an.classList.remove('on'); });
      fis.forEach(function (f, i) { q1('.cb-x', f).addEventListener('click', function () { aller(-1); }); q1('.cb-pr', f).addEventListener('click', function () { aller((i + N - 1) % N); }); q1('.cb-su', f).addEventListener('click', function () { aller((i + 1) % N); }); });
      addEventListener('keydown', function (e) { if (cur < 0) return; if (e.key === 'Escape') aller(-1); if (e.key === 'ArrowRight') aller((cur + 1) % N); if (e.key === 'ArrowLeft') aller((cur + N - 1) % N); });
    }
    pin.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; var r = pin.getBoundingClientRect(); sur = true; souris.x = (e.clientX - r.left) / r.width * 2 - 1; souris.y = (e.clientY - r.top) / r.height * 2 - 1; });
    pin.addEventListener('pointerleave', function () { sur = false; });

    var c2 = false; function charge2() { if (c2) return; c2 = true; charge('E', 'etageres'); charge('F', 'tete'); }
    function geo() { k = v.getBoundingClientRect().width / v.offsetWidth || 1; tel = innerWidth < 760; var h = (innerHeight - haut()) / k; pin.style.height = h + 'px'; pin.style.top = haut() / k + 'px'; W = pin.clientWidth; Hh = h; unite = tel ? W / 700 : W / 1626 * (W / Hh > 1.55 ? .86 : 1); v.style.setProperty('--tu', unite + 'px');
      dpr = Math.min(tel ? 1.6 : 1.5, (devicePixelRatio || 1) * k); if (window.TB_DPR) dpr = window.TB_DPR; cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr);
      if (defile) v.style.height = Hh + total() * hautDe() + 'px'; if (cur < 0) { cam = depart(); vol = null; } else { cam = but(cur); vol = null; } titres(); lis = -1; sale = true; voir(); }
    function voir() { var r = v.getBoundingClientRect(), vh = innerHeight; vu = r.bottom > -40 && r.top < vh + 40;
      if (!p0 && r.top < vh * 2.6) { p0 = true; charge('D', 'profondeur'); charge('G', 'fond'); charge('H', 'fond-profondeur'); charge('P', 'tableau-m', function () { charge('P', 'tableau-g'); }); }
      if (r.top < vh * .55 && r.bottom > 0) { if (!la) { la = true; v.classList.add('tb-la'); } if (defile) charge2(); }
      if (defile) lireDefil(); marche(); }
    var p0 = false, tm = 0; addEventListener('scroll', voir, { passive: true }); addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(geo, 80); });
    geo(); (document.fonts && document.fonts.load ? document.fonts.load('400 100px "Libre Caslon Display"') : Promise.resolve()).then(geo);
    window.TB_ALLER = aller; window.TB_ETAT = function () { return { prog: prog, lis: lis, cam: cam, W: W, Hh: Hh, k: k, vis: visible, total: total() * hautDe() * k, tex: Object.keys(tex).map(function (n) { return tex[n].ok; }).join('') }; };
    return true;
  }
  window.TB_MONTE = monte;
})();
