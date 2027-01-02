/* « Voyage dans un tableau » : Un orfèvre dans sa boutique (Petrus Christus, 1449, Met, domaine public), avec du relief. Propositions du 22 décembre 2026, dont la 3 avec ?ec=8 est en ligne ; les autres restent à l'essai.
   ?tb=1 le tableau entre dans la page : le titre sur le lin, le tableau grandit quand on descend jusqu'à remplir l'écran, puis le défilement mène d'un détail à l'autre.
   ?tb=2 le titre est dans le tableau, VOYAGE derrière les personnages et DANS UN TABLEAU devant eux ; on entre et l'on se déplace au clic (treize étapes).
   ?tb=3 la même ouverture, mais c'est le défilement qui fait avancer : on passe à travers le titre et l'on finit dans le miroir.
   ?ec= les encarts du voyage (22 décembre 2026) : 1 un feuillet glissé dans le tableau, derrière l'orfèvre, les bijoux ou le miroir (devant.webp dit ce qui passe devant) ;
   4, 5, 6 l’encart de départ en calque semi-transparent, du plus léger au plus laiteux (sa demande du 22 décembre) ;
   7 le calque à décalquer : sous la feuille, la peinture devient un dessin au trait (trait.webp) ; 8 le même calque que 5, glissé dans la scène, derrière ce qui est devant ;
   2 une page de papier sur toute la hauteur, le titre à cheval sur la page et la peinture ; 3 une bande de papier au pied du tableau.
   Le relief : cabinet/orfevre/profondeur.webp donne à chaque point sa distance (clair = proche) ; fond.webp et fond-profondeur.webp : ce qu'il y a derrière les figures ; un nuanceur WebGL2 cherche, pour chaque point de l'écran,
   ce que l'on voit depuis l'endroit où l'on se tient. Textes et points de vue : ceux de cabinet-essais.js (window.CT_DATA). Styles : tableau.css. */
(function () {
  var m = location.search.match(/[?&]tb=([123])/), V = m ? m[1] : '3', EC = +((location.search.match(/[?&]ec=([0-8])/) || [])[1] || (m ? 0 : 8)),   /* sans paramètre : la version choisie, tb=3 et ec=8 */
       H = document.documentElement; H.classList.add('tb', 'tb' + V); if (EC) H.classList.add('ec', 'ec' + (EC > 6 && innerWidth <= 760 ? 5 : EC)); /* sur téléphone, le calque simple */
  var PW = 3159, PH = 3671, D = 'cabinet/orfevre/', CREME = '#F7EFDD';
  var ETAPES = ['aureole', 'patenotre', 'corail', 'bagues', 'balance', 'miroir'];                                        /* le voyage au défilement ; au clic, les treize */
  /* distance de chaque détail (0 le mur, 1 le bord du comptoir) : c'est lui qui reste immobile quand on se penche */
  var LOIN = { aureole: .62, coco: .34, cristal: .27, corail: .27, langues: .24, broches: .24, patenotre: .26, bagues: .38, perles: .38, miroir: .74, pieces: .76, balance: .7, ceinture: .92 };
  var UI = {
    fr: { a: 'VOYAGE', b: 'DANS UN TABLEAU', l: 'Voyage dans un tableau', e: 'Histoire de l’art joaillier', d: 'Bruges, 1449, chez un orfèvre', en: 'Entrer dans le tableau', de: 'Descendez pour entrer', p: 'Précédente', s: 'Suivante', x: 'Ressortir du tableau', z: 'Passer le voyage', sr: 'Les tableaux', ts: 'Tableau suivant', n: 'Étape {i} sur {n}', c: 'Petrus Christus, Un orfèvre dans sa boutique, 1449. The Metropolitan Museum of Art, New York.' },
    en: { a: 'VOYAGE', b: 'INTO A PAINTING', l: 'Voyage into a painting', e: 'A history of the jeweller’s art', d: 'Bruges, 1449, at a goldsmith’s', en: 'Enter the painting', de: 'Scroll down to enter', p: 'Previous', s: 'Next', x: 'Leave the painting', z: 'Skip the voyage', sr: 'The paintings', ts: 'Next painting', n: 'Stop {i} of {n}', c: 'Petrus Christus, A Goldsmith in his Shop, 1449. The Metropolitan Museum of Art, New York.' }
  };
  /* ec=1 : pour chaque étape, le feuillet [x, y, largeur, hauteur] (unités de la une, depuis le centre en largeur et le haut), sa distance, ce qui passe devant (planche et main, orfèvre, miroir),
     le corps du titre, ses lignes, la colonne de texte [x, y, largeur] dans le feuillet */
  var FEU = {
    aureole: [-753, 150, 900, 850, .6, [0, 1, 0], 236, [56, 494, 540]], patenotre: [-753, 60, 930, 900, .5, [1, 1, 0], 184, [56, 436, 450]],
    corail: [-753, 672, 1010, 462, .7, [1, 0, 0], 204, [56, 252, 850]], bagues: [-753, 596, 1040, 536, .7, [1, 0, 0], 136, [56, 340, 850]],
    balance: [-753, 34, 1016, 526, .7, [1, 0, 0], 144, [56, 332, 850]], miroir: [-753, 230, 1290, 680, .7, [0, 0, 1], 310, [56, 350, 700]] };
  /* ec=7, 8 : le feuillet de calque [x, y, largeur, hauteur], sa distance, ce qui passe devant, rien, la colonne de texte, la part de la feuille réservée au texte */
  var CAL = EC === 7 ? {
    aureole: [-642, 214, 900, 780, .75, [0, 0, 0], 0, [48, 196, 384], .5], patenotre: [-642, 56, 812, 800, .6, [0, 0, 0], 0, [48, 48, 372], .46],
    corail: [-388, 96, 756, 1016, .75, [0, 0, 0], 0, [48, 664, 400], .6, .62], bagues: [-642, 340, 1046, 772, .75, [0, 0, 0], 0, [48, 430, 400], .42, .52],
    balance: [-642, 170, 992, 800, .8, [0, 0, 0], 0, [48, 236, 400], .44], miroir: [-642, 236, 1236, 700, .8, [0, 0, 0], 0, [48, 170, 400], .36] } : {
    aureole: [-560, 296, 760, 474, .56, [0, 1, 0], 0, [48, 50, 400], 0], patenotre: [-600, 262, 622, 463, .24, [1, 0, 0], 0, [48, 46, 360], 0],
    corail: [-190, 70, 558, 420, .25, [1, 0, 0], 0, [48, 46, 392], 0], bagues: [-352, 690, 760, 392, .37, [1, 0, 1], 0, [48, 50, 420], 0],
    balance: [-300, 62, 629, 416, .66, [1, 0, 0], 0, [48, 46, 400], 0], miroir: [-110, 372, 650, 440, .7, [0, 0, 1], 0, [48, 50, 390], 0] };
  var CQ = EC > 6;
  var VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;precision highp int;out vec4 o;\n' +
    'uniform sampler2D tP,tD,tE,tF,tA,tB,tG,tH,tM,tS;uniform vec4 uRs;uniform vec3 uM,uCt;uniform vec4 uMr;uniform vec2 uMe;uniform float uMp,uDs,uTs,uTt,uCq,uTz,uOu,uBa;uniform sampler2D tT;uniform vec2 uV,uC,uA;uniform float uS,uB,uF,uK,uTa,uTb,uE,uG,uLib;uniform vec4 uRa,uRb;\n' +
    'const vec2 P=vec2(3159.,3671.);\n' +
    'vec2 pt(vec2 q,float d){float e=d-uF;return uC+(q-uC-uA*e)/(1.+uB*e);}\n' +
    'float pf(vec2 p){return textureLod(tD,clamp(p/P,.001,.999),0.).r;}\n' +
    /* une photographie de détail prend le relais là où elle couvre, avec un bord fondu */
    'vec3 det(vec3 c,sampler2D t,vec2 p,vec4 m,vec2 z,float al){vec2 r=p-m.zw;float k=m.x*m.x+m.y*m.y;vec2 u=vec2(m.x*r.x+m.y*r.y,-m.y*r.x+m.x*r.y)/k/z;vec3 s=texture(t,clamp(u,0.,1.)).rgb;vec2 b=smoothstep(vec2(0.),vec2(.05),u)*smoothstep(vec2(0.),vec2(.05),1.-u);return mix(c,s,b.x*b.y*al);}\n' +
    /* la découpe d'une étape (devant-<étape>.webp) : en haut, le contour ; dans le cinquième du bas, la distance de ce qui passe devant, lissée et prolongée au-delà du contour */
    'vec2 md(vec2 p){vec2 u=clamp((p-uMr.xy)/uMr.zw,.001,.999);return uMp>0.?vec2(u.x,min(u.y,.985)*.8):u;}\n' +
    'float mp5(vec2 p){vec2 u=clamp((p-uMr.xy)/uMr.zw,.01,.99);return textureLod(tM,vec2(u.x,.8+.2*clamp(u.y,.05,.95)),1.).r;}\n' +
    'float ti(sampler2D t,vec2 p,vec4 r){vec2 u=(p-r.xy)/r.zw;float a=texture(t,clamp(u,0.,1.)).a;return (u.x<0.||u.y<0.||u.x>1.||u.y>1.)?0.:a;}\n' +
    'void main(){vec2 f=vec2(gl_FragCoord.x,uV.y-gl_FragCoord.y);vec2 q=uC+(f-uV*.5)*uS;q.y=min(q.y,P.y*1.99-q.y);\n' +
    'float d=1.,s=1./30.,h=0.;for(int i=0;i<31;i++){h=pf(pt(q,d));if(h>=d)break;d-=s;}float lo=d,hi=min(d+s,1.);for(int i=0;i<5;i++){float g=(lo+hi)*.5;if(pf(pt(q,g))>=g)lo=g;else hi=g;}d=max(lo,0.);\n' +
    'vec2 p=pt(q,d);vec3 c=texture(tP,clamp(p/P,.0005,.9995)).rgb;\n' +
    'c=det(c,tE,p,vec4(.442545,.002997,1916.028,588.253),vec2(2861.,3722.),uE);c=det(c,tF,p,vec4(.410165,.00101,1327.187,929.797),vec2(2444.,2761.),uG);\n' +
    /* au bord d'une figure, la peinture s'étirerait vers le fond : on y montre à la place ce qu'il y a derrière (fond.webp, repeint sans les figures) */
    'vec2 n=vec2(pf(p+vec2(5.,0.))-pf(p-vec2(5.,0.)),pf(p+vec2(0.,5.))-pf(p-vec2(0.,5.)))/10.;vec2 y=(pt(q,d-.05)-pt(q,d+.05))/.1;float w=smoothstep(.45,1.3,dot(n,y));\n' +
    'if(w>0.){float e=d;for(int i=0;i<6;i++)e=mix(e,textureLod(tH,clamp(pt(q,e)/P,.001,.999),0.).r,.75);c=mix(c,texture(tG,clamp(pt(q,e)/P,.001,.999)).rgb,w);d=mix(d,e,w);}\n' +
    'vec3 cr=vec3(.969,.937,.867),cr2=vec3(.969,.937,.867);if(uTa>0.){float dt=.42;float a=ti(tA,pt(q,dt),uRa)*uTa;a*=1.-smoothstep(dt-.02,dt+.03,d);c=mix(c,cr,a);}\n' +
    'if(uTb>0.){float a=ti(tB,pt(q,1.5),uRb)*uTb;c=mix(c,cr2,a);}\n' +
    /* le feuillet : posé à sa distance, il reçoit l'ombre de ce qui passe devant lui et porte la sienne sur la peinture */
    'if(uTs>0.){vec2 z=pt(q,uDs),u=(z-uRs.xy)/uRs.zw,mp=clamp(p/P,.001,.999),g=max(uRs.xy-z,z-uRs.xy-uRs.zw)/uS,pm=p;float wm=w,da=uMe.x*uS+.002;' +
    /* sous une découpe d'étape, ce qui passe devant est peint d'un seul tenant, à sa distance lissée : le relief ne dentelle plus le contour ; l'effet se fond au-delà de la feuille */
    'if(uMp>0.){for(int i=0;i<6;i++)pm=pt(q,mp5(pm));float lo2=length(max(g,0.))*uS*uMe.x/.036,k=uTs*(1.-smoothstep(4.,58.,lo2));vec3 mm=textureLod(tM,md(pm),0.).rgb*uM;float on=smoothstep(.5-da,.5+da,max(mm.r,max(mm.g,mm.b)));wm=0.;c=mix(c,texture(tP,clamp(mix(p,pm,smoothstep(0.,.8,k))/P,.0005,.9995)).rgb,on*smoothstep(0.,.25,k));}' +
    'vec3 dm=textureLod(tM,md(pm),0.).rgb*uM;float dv=smoothstep(.5-da,.5+da,max(dm.r,max(dm.g,dm.b)))*(1.-smoothstep(0.,.5,wm));vec2 g2=g,f0=f;float so=max(g.x,g.y-10.);' +
    'float om=(1.-smoothstep(-6.,34.,so))*(uCq>0.?.26:.42);c*=1.-om*uTs*(1.-dv);float dd=max(max(g.x,g.y),0.);vec4 fe=texture(tS,clamp(u,0.,1.));' +
    /* le calque : la peinture au travers, adoucie, éclaircie, et le trait relevé qui se dessine de gauche à droite */
    'if(uCq>0.){vec3 s=textureLod(tP,mp,uCq>1.5?1.6:2.3).rgb;float y=dot(s,vec3(.3,.59,.11));s=mix(vec3(y),s,uCq>1.5?.74:1.02);s=(s-.5)*.7+.5;s=clamp(s*1.42*vec3(1.03,1.,.93),0.,1.);float g=fract(sin(dot(floor(f0/1.5),vec2(12.9898,78.233)))*43758.5453);' +
    'float mi=uCq>1.5?.655:.55;vec3 k=mix(s,vec3(.973,.93,.835),mi+.05*(1.-u.y)+(g-.5)*.035);if(uCq>1.5){float t=texture(tT,mp).r;float ap=smoothstep(0.,.3,uOu*1.5-.2-u.x);float zt=smoothstep(uTz-.04,uTz+.14,u.x+(uBa>0.?max(0.,uBa-u.y)*2.4:0.));k=mix(k,vec3(.17,.115,.075),t*ap*mix(.07,.94,zt)*(1.-w));}float bo=smoothstep(-2.2,-.6,max(g2.x,g2.y));fe=vec4(mix(k,vec3(1.,.985,.94),bo*.55),1.);}' +
    'float b=clamp(.5-max(g.x,g.y),0.,1.);vec3 ov=textureLod(tM,md(pm+vec2(-9.,-15.)*uS),uMe.y).rgb*uM;float ob=smoothstep(.12,.85,max(ov.r,max(ov.g,ov.b)));c=mix(c,fe.rgb*(1.-(uCq>0.?.34:.5)*ob),b*uTs*(1.-dv));}\n' +
    /* la moitié du titre écrite sur la peinture (ec=2) : à l'écran, elle ne bouge pas, mais ce qui passe devant la cache */
    'if(uTt>0.){vec2 u=(f-uRs.xy)/uRs.zw;float a=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?0.:texture(tS,u).a;c=mix(c,uCt,a*uTt*(1.-smoothstep(.35,.65,dot(textureLod(tM,clamp((p-uMr.xy)/uMr.zw,.001,.999),0.).rgb,uM)*(1.-smoothstep(0.,.5,w)))));}\n' +
    /* encadré sur la page, le tableau garde son bord net ; plein écran, il n'en a plus */
    'float al=1.;if(uLib>0.){vec2 b=min(q,P-q)/uS;al=clamp(min(b.x,b.y)+.5,0.,1.);}o=vec4(c*al,al);}';

  /* la série (voyages.js) : un tableau est monté à la fois ; celui que l'on quitte s'efface sur le suivant */
  var GR = H.classList.contains('gr');   /* le titre d'un bord à l'autre (« doit prendre tout l'espace », 1er janvier) ; VOYAGE passe devant le chapeau de l'orfèvre et reste derrière la coiffe */
  var SERIE = V === '3' && EC === 8 && window.TB_SERIE || null;
  function choisis(t) {
    if (!t || !t.T) { PW = 3159; PH = 3671; D = 'cabinet/orfevre/'; return { T: window.CT_DATA.T, POSE: window.CT_DATA.POSE, LOIN: LOIN, CAL: CAL, ET: ETAPES, det: true, y0: 0, x0: 0, fs: GR ? FS.replace('smoothstep(dt-.02,dt+.03,d)', 'smoothstep(.487,.503,d)') : FS }; }
    PW = t.PW; PH = t.PH; D = 'cabinet/' + t.k + '/'; var o = { T: [], POSE: {}, LOIN: {}, CAL: {}, DEV: {}, ET: [], y0: t.y0 || 0, x0: t.x0 || 0, c: t.c, clair: t.clair, fs: (GR && /^(latour|anglaise)$/.test(t.k) ? FS.replace('smoothstep(dt-.02,dt+.03,d)', 'smoothstep(1.,1.1,d)') : FS).replace('vec2(3159.,3671.)', 'vec2(' + PW + '.,' + PH + '.)').replace('cr=vec3(.969,.937,.867),cr2=vec3(.969,.937,.867)', 'cr=vec3(' + (t.titre || '.969,.937,.867') + '),cr2=vec3(' + (t.titre2 || '.969,.937,.867') + ')') };
    var Q = (window.TB_CALQUES || {})[t.k] || {}; t.T.forEach(function (e) { var k = e[0], c = e[8], f = Q[k]; o.T.push([k, e[1], e[2], e[3], e[4], e[5], '', e[9]]); o.POSE[k] = [e[7][0] < .5 ? 'dm' : 'gm', e[7][0], e[7][1]]; o.LOIN[k] = e[6]; o.CAL[k] = [c[0], c[1], c[2], c[3], c[4], c[5], 0, [c[7] || 48, 48, c[6] || c[2] - 100], 0];
      /* une feuille qui a sa découpe (TB_CALQUES) passe derrière les personnages et les bijoux de l'étape */
      if (f) { o.CAL[k] = f[0].concat(e[6] * .6, [[1, 0, 0]], 0, [[f[1][1], f[1][2], f[1][0]]], 0); o.DEV[k] = { f: 'devant-' + k, r: f[2], e: [.036 / f[3], 4.6], p: 1 }; } o.ET.push(k); });
    return o;
  }

  function monte(v, B, no) {
    if (SERIE && no == null) no = Math.max(0, SERIE.map(function (t) { return t.k; }).indexOf((location.search.match(/[?&]ta=(\w+)/) || [])[1] || 'orfevre'));
    var X = choisis(SERIE && SERIE[no]), mort = false, LOIN = X.LOIN, CAL = X.CAL, ETAPES = X.ET, FS = X.fs, T = X.T, POSE = X.POSE, DEV = X.DEV || {}, L = B.L, u = Object.assign({}, UI[L], X.c ? { c: X.c[L] } : 0), calme = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = B.$, q1 = B.q1, esc = B.esc;
    /* en ligne (ec=8), le défilement reste libre : la partie tient dans un écran et l'on n'entre dans le tableau qu'en cliquant */
    var defile = V !== '2' && EC !== 8, lin = V === '1', LI = defile || EC === 8 ? ETAPES.map(function (k) { return T.filter(function (t) { return t[0] === k; })[0]; }) : T, N = LI.length;
    function tx(t) { return (t[7][L] || t[7].fr).map(function (s) { s = B.ty(s); return L === 'fr' ? B.nb(s) : s; }); }
    v.className = 'bk vtb tbv' + (X.clair ? ' tb-clair' : ''); v.setAttribute('aria-label', u.l);
    /* un long titre se coupe en deux lignes, près du milieu */
    function deux(s) { if (s.length < 12) return [s]; var m = s.length / 2, b = -1; for (var i = 0; i < s.length; i++) if (/\s/.test(s[i]) && (b < 0 || Math.abs(i - m) < Math.abs(b - m))) b = i; return b < 0 ? [s] : [s.slice(0, b), s.slice(b + 1)]; }
    /* le lieu, puis l'année : sous verre, l'année passe dessous, plus petite (encart-verre.css) */
    function lieu(s) { var m = s.match(/^(.*?)(\s*[,，]\s*)(\d+.*)$/); return m ? '<span class="tb-li">' + esc(m[1]) + '</span><span class="tb-vi">' + esc(m[2]) + '</span><span class="tb-da">' + esc(m[3]) + '</span>' : '<span class="tb-li">' + esc(s) + '</span>'; }
    function mot(s) { return s.split('').map(function (c) { return c === ' ' ? '<i class="sp"></i>' : '<i>' + c + '</i>'; }).join(''); }
    v.innerHTML = '<div class="tb-pin">' + '<h2 class="tb-ti" aria-label="' + esc(u.l) + '">' + (lin ? '<span class="tb-l1">' + mot(u.a) + '</span><span class="tb-l2">' + mot(u.b) + '</span>' : '') + '</h2>' +
      '<canvas class="tb-cv" role="img" aria-label="' + esc(u.c) + '"></canvas>' +
      (lin ? '<p class="tb-ey">' + esc(u.e) + '</p>' : '') + '<div class="tb-bas"><span class="tb-e1">' + esc(lin ? u.d : u.e) + '</span>' + (defile ? '<span class="tb-de">' + esc(u.de) + '</span>' : '<button type="button" class="tb-en"><span>' + esc(u.en).replace(/^(\S+) (.+)$/, '$1 <em>$2</em>') + '</span></button>') + '</div>' +
      '<div class="tb-an" aria-hidden="true"><span></span></div>' +
      LI.map(function (t, i) { var x = tx(t), po = POSE[t[0]] || ['gm', .668, .5]; return '<div class="cb-fi tb-fi tb-' + po[0].charAt(0) + ' tb-' + po[0].charAt(1) + '" data-i="' + i + '"' + (defile ? '' : ' role="dialog" aria-label="' + esc(x[0]) + '"') + '><div class="cb-fe"></div>' + (defile ? '' : '<button type="button" class="cb-x" aria-label="' + esc(u.x) + '"></button>') +
        '<div class="cb-tx"><p class="cb-no">' + esc(u.n.replace('{i}', i + 1).replace('{n}', N)) + '</p><h3>' + (EC === 3 ? deux(x[0]).map(esc).join('<br>') : esc(x[0])) + '</h3><p class="cb-ac">' + esc(x[1]) + '</p><p class="cb-ex">' + esc(x[2]) + '</p>' + (defile ? '' : '<p class="cb-nv"><button type="button" class="cb-pr">' + esc(u.p) + '</button><button type="button" class="cb-su">' + esc(SERIE && i === N - 1 ? u.ts : u.s) + '</button></p>') + '</div></div>'; }).join('') +
      '<button type="button" class="tb-pa">' + esc(defile ? u.z : u.x) + '</button>' + (SERIE ? '<div class="tb-sr" role="group" aria-label="' + esc(u.sr) + '">' + SERIE.map(function (t, i) { return '<button type="button"' + (i === no ? ' aria-current="true"' : '') + '>' + lieu(t.lieu[L]) + '</button>'; }).join('') + '<i class="tb-len" aria-hidden="true"></i></div>' : '') + '<p class="tb-cr">' + esc(u.c) + '</p></div>';
    var nv = v.parentElement.classList.contains('nv') ? v.parentElement : null; if (nv) nv.style.zIndex = '20';
    var pin = q1('.tb-pin', v), cv = q1('.tb-cv', v), fis = $('.tb-fi', v), an = q1('.tb-an', v);
    var g = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g || g.isContextLost()) return false;
    function sh(t, s) { var x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(x)); return x; }
    var pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(pr, 'a'), 2, g.FLOAT, false, 0, 0);
    var U = {}; 'tM tS tT uMp uCq uTz uOu uBa uRs uM uMr uMe uDs uTs uTt uCt tP tD tE tF tA tB tG tH uV uC uA uS uB uF uTa uTb uE uG uLib uRa uRb'.split(' ').forEach(function (n) { U[n] = g.getUniformLocation(pr, n); });
    var tex = {}; 'P D E F A B G H M S T'.split(' ').forEach(function (n, i) { tex[n] = { i: i, t: g.createTexture(), ok: 0 }; g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, tex[n].t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); g.uniform1i(U['t' + n], i); });
    var imP = null, mots = {}, D0 = D;
    function pose(n, im) { if (n === 'P') imP = im; else if (n === 'A' || n === 'B') mots[n] = im; var t = tex[n]; g.activeTexture(g.TEXTURE0 + t.i); g.bindTexture(g.TEXTURE_2D, t.t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      if (n === 'D' || n === 'H') g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); else { g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); } t.ok = 1; sale = true; marche(); }
    function charge(n, f, puis) { var i = new Image(); i.onload = function () { (i.decode ? i.decode() : Promise.resolve()).then(function () { if (mort) return; pose(n, i); if (puis) puis(); }, function () {}); }; i.src = D + f + '.webp'; }

    var W = 0, Hh = 0, k = 1, dpr = 1, unite = 1, tel = false, sale = true, raf = 0, vu = false, t0 = 0, la = false, temps = 0, cur = -1, souris = { x: 0, y: 0 }, pen = { x: 0, y: 0 }, visible = -2;
    var RA = [0, 0, 1, 1], RB = [0, 0, 1, 1], cam = null, vol = null;
    /* un point de vue : centre (pixels du tableau), pixels du tableau par pixel d'écran, distance du sujet, titre, cadre */
    function borne(c) { var w = W * c.s / 2, h = Hh * c.s / 2; c.x = w * 2 > PW ? PW / 2 : Math.max(w + 24, Math.min(PW - w - 24, c.x)); c.y = h * 2 > PH ? PH / 2 : Math.max(h + 6, Math.min(PH - h - 24 + bas(c), c.y)); return c; }
    /* au téléphone le calque couvre le bas de l'écran : le regard peut descendre d'autant sous le bord du tableau (la peinture s'y reflète, dans le shader) pour que l'objet reste visible au-dessus */
    function bas(c) { return tel ? Hh * c.s * .36 * (1 - (c.t || 0)) : 0; }
    function plein() { var s = Math.min(PW / W, PH / Hh) * .985; return borne({ x: PW / 2 + X.x0, y: X.y0 + Hh * s / 2, s: s, f: .5, t: 1, l: 0 }); }
    function pageLin() { var w = Math.min(W * .86, 740 * unite), s = PW / w; return { x: PW / 2, y: (Hh / 2 - (tel ? 150 : 372 * unite)) * s, s: s, f: .5, t: 0, l: 1 }; }
    function depart() { var c = lin ? pageLin() : plein(); c.r = 1; return c; }
    function but(i) { var t = LI[i], po = POSE[t[0]] || ['gm', .668, .5], s = (tel ? t[5] * .62 : t[5]) / W, fx = tel ? .5 : po[1], fy = tel ? .27 : po[2];
      if (!tel && W / Hh > 1.55) s = Math.min(PW / W, s * 1.12);
      if (EC === 3 && !tel) fy -= .13; if (EC === 2 && !tel) fx = Math.max(fx, .7); if (EC === 1 && !tel && t[0] === 'corail') fy = .3; var c = borne({ x: t[1] + (.5 - fx) * W * s, y: t[2] + (.5 - fy) * Hh * s, s: s, f: LOIN[t[0]], t: 0, l: 0 }); return c; }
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
      if (GR && !tel) { m = (W < 1001 ? 32 : 74) * c.s; l = W * c.s - m - (W < 1001 ? 32 : 36) * c.s; }
      /* le plan du titre est plus loin que le sujet : on compense pour qu'il tombe juste à l'écran au repos */
      var h = ecris('A', u.a, l, Math.min(l * .12, 310)); RA = [x0 + m, y0 + 22 * c.s, l, h];
      var h2 = ecris('B', u.b, l, l * .07); if (GR && !tel) { m += 16 * c.s; l -= 32 * c.s; }
      RB = [x0 + m, y0 + Hh * c.s - h2 - (SERIE ? tel || W < 1001 ? 148 : 132 : tel ? 96 : 92) * c.s, l, h2]; }

    /* le bouton « Entrer dans le tableau », en cristal (voyage-verre.js) */
    var VR = EC === 8 && !lin && document.documentElement.classList.contains('ev-v') && window.TB_VERRE ? window.TB_VERRE(q1('.tb-en', v), cv) : null;
    if (VR && calme) ['pointerenter', 'pointerleave'].forEach(function (n) { q1('.tb-en', v).addEventListener(n, function () { sale = true; marche(); }); });
    if (VR && window.ResizeObserver) new ResizeObserver(function () { if (!mort) { sale = true; marche(); } }).observe(q1('.tb-en', v));
    function dessine() { if (!cam || !tex.P.ok || !tex.D.ok || !tex.G.ok || !tex.H.ok) return; sale = false; var c = cam, px = c.s / dpr;
      g.viewport(0, 0, cv.width, cv.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
      var s0 = Math.min(PW / W, PH / Hh), z = Math.max(0, Math.log(s0 / c.s) / Math.log(3)), am = tel ? 26 : c.l ? 60 : 84;                          /* z : à quel point on est entré */
      g.uniform2f(U.uV, cv.width, cv.height); g.uniform2f(U.uC, c.x, c.y); g.uniform1f(U.uS, px); g.uniform1f(U.uF, c.f);
      function pose3(c, px, py) { var z = Math.max(0, Math.log(s0 / c.s) / Math.log(3)); var r = EC !== 8 ? 1 : c.r == null ? .1 : c.r, m = Math.max(.42, r); return { a: px * am * c.s * m - (c.l ? 0 : (c.x - PW / 2) * .07 * Math.min(1, z * 2)) * r, b: py * am * .6 * c.s * m - (c.l ? 0 : (c.y - PH / 2) * .035 * Math.min(1, z * 2)) * r, B: Math.min(.24, z * .2) * r }; }
      var A = pose3(c, pen.x, pen.y); g.uniform2f(U.uA, A.a, A.b); g.uniform1f(U.uB, A.B);
      if (PA) { g.uniform1f(U.uTt, Math.max(0, fe.o - .5) * 2); if (fe.i >= 0) { var j = fe.i, kd = cv.width / W, b2 = PA[j]; g.uniform4f(U.uRs, b2.x * kd, b2.y * kd, b2.w * kd, b2.h * kd); g.uniform3fv(U.uM, b2.m); g.uniform4f(U.uMr, 0, 0, PW, PH); g.uniform3fv(U.uCt, b2.k); } }
      if (FE) { g.uniform1f(U.uTs, CQ ? Math.min(1, fe.o * 2.5) : fe.o > 0 ? 1 : 0); if (fe.o > 0 && fe.i >= 0) { var i = fe.i, k0 = FE[i], r = but(i), R = pose3(r, 0, 0), e = k0.d - r.f, ps = function (x, y) { return [r.x + ((x - W / 2) * r.s - R.a * e) / (1 + R.B * e), r.y + ((y - Hh / 2) * r.s - R.b * e) / (1 + R.B * e)]; };
        var gl = CQ ? -Math.pow(1 - Math.min(1, fe.o), 3) * 70 * unite : -Math.pow(1 - Math.min(1, fe.o), fe.v === fe.i ? 3 : 1.4) * (k0.x + k0.w + 60 * unite), p0 = ps(k0.x + gl, k0.y), p1 = ps(k0.x + gl + k0.w, k0.y + k0.h); g.uniform4f(U.uRs, p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]); g.uniform1f(U.uDs, k0.d); g.uniform1f(U.uCq, CQ ? EC === 7 ? 2 : 1 : 0); g.uniform1f(U.uTz, k0.z || 0); g.uniform1f(U.uBa, k0.b || 0); g.uniform1f(U.uOu, fe.v === fe.i ? fe.o : 1); g.uniform3fv(U.uM, k0.q && mPose !== k0.q.f ? [0, 0, 0] : k0.m); g.uniform4fv(U.uMr, k0.q ? k0.q.r : [0, 0, PW, PH]); g.uniform1f(U.uMp, k0.q && k0.q.p && mPose === k0.q.f ? 1 : 0); g.uniform2fv(U.uMe, k0.q ? k0.q.e : [.018, 3.2]);
        /* le texte, dans la page, suit le feuillet au pixel près */
        var e2 = k0.d - c.f, sx = function (p) { return [(A.a * e2 + (p[0] - c.x) * (1 + A.B * e2)) / c.s + W / 2, (A.b * e2 + (p[1] - c.y) * (1 + A.B * e2)) / c.s + Hh / 2]; }, a0 = sx(p0), a1 = sx(p1);
        fis[i].style.transform = 'translate(' + a0[0] + 'px,' + a0[1] + 'px) scale(' + (a1[0] - a0[0]) / k0.w + ')'; fis[i].style.opacity = CQ ? Math.max(0, Math.min(1, fe.o * 3 - .8)) : 1; } }
      g.uniform1f(U.uTa, lin ? 0 : c.t * la2); g.uniform1f(U.uTb, lin ? 0 : c.t * la2); g.uniform4fv(U.uRa, RA); g.uniform4fv(U.uRb, RB);
      g.uniform1f(U.uE, tex.E.ok ? Math.min(1, z * 2.4) : 0); g.uniform1f(U.uG, tex.F.ok ? Math.min(1, z * 2.4) : 0); g.uniform1f(U.uLib, c.l);
      g.drawArrays(g.TRIANGLES, 0, 3); if (B.pret) { var pret = B.pret; B.pret = null; pret(); } v.classList.toggle('tb-ded', !c.l); }
    var la2 = calme ? 1 : 0;
    /* ───── les feuillets glissés dans le tableau ───── */
    var FE = null, fe = { i: -1, v: -1, o: 0 };
    /* les places de CAL sont mesurées dans une fenêtre de 1626 × 1186 : la feuille reste accrochée au même endroit du tableau à toutes les tailles */
    function refe(i) { var a = W, b = Hh; W = 1626; Hh = 1186; var r = but(i); W = a; Hh = b; return r; }
    /* dans une fenêtre basse, une feuille à découpe se raccourcit par le haut plutôt que de descendre sur les personnages, et laisse libre le bouton de sortie */
    function feuillets() { FE = null; if ((EC !== 1 && !CQ) || tel) return; FE = LI.map(function (t, i) { var f = (CQ ? CAL : FEU)[t[0]], r0 = CQ && refe(i), r1 = r0 && but(i), n = r0 ? r0.s / r1.s : unite, w = f[2] * n, q = DEV[t[0]], bas0 = q ? 36 : 14, y0 = r0 && Hh / 2 + (r0.y + (f[1] - 593) * r0.s - r1.y) / r1.s, h = f[3] * n - (q ? Math.max(0, 14 - y0) : 0), d = Math.min(2, dpr * 1.15), c = document.createElement('canvas'), x = c.getContext('2d'); if (CQ) d = 2 / w; c.width = Math.round(w * d); c.height = Math.round(h * d);
        if (!CQ) { x.fillStyle = '#EADFC8'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = papier(x); x.fillRect(0, 0, c.width, c.height);
        x.fillStyle = '#B99A62'; x.scale(d * n, d * n); x.font = '400 ' + f[6] + 'px "Libre Caslon Display"'; x.textBaseline = 'alphabetic'; if ('letterSpacing' in x) x.letterSpacing = '-' + f[6] * .012 + 'px';
        deux(tx(t)[0]).forEach(function (l, j) { x.fillText(l, 50, 62 + f[6] * (.74 + j * .86)); }); }
        var b = fis[i]; b.style.width = w + 'px'; b.style.height = h + 'px'; var y = q1('.cb-tx', b); y.style.left = f[7][0] * n + 'px'; y.style.top = f[7][1] * n + 'px'; y.style.width = f[7][2] * n + 'px';
        return { x: r0 ? W / 2 + (r0.x + f[0] * r0.s - r1.x) / r1.s : W / 2 + f[0] * n, y: r0 ? Math.max(14, Math.min(Hh - h - bas0, y0)) : f[1] * n * Math.min(1, Hh / (1186 * n)), w: w, h: h, d: f[4], m: f[5], q: q, z: f[8], b: f[9], c: c }; }); if (fe.i >= 0) pose('S', FE[fe.i].c); }
    /* ec=2 : le titre court de la page à la peinture ; la part peinte est dans la scène. Pour chaque étape : hauteur, largeur du titre, corps le plus grand, deux lignes ou une, ce qui passe devant, couleur sur la peinture */
    var PA = null, CR = [.969, .937, .867], PAG = { aureole: [150, 1290, 236, 1, [0, 1, 0], CR], patenotre: [150, 1290, 236, 1, [0, 0, 0], CR], corail: [486, 800, 236, 1, [0, 0, 0], CR], bagues: [330, 800, 236, 2, [0, 0, 0], CR], balance: [150, 1290, 236, 1, [1, 0, 0], CR], miroir: [230, 1170, 420, 1, [0, 0, 1], CR] };
    function pages() { PA = null; if (EC !== 2 || tel) return; var n = unite, x0 = W / 2 - 642 * n, bord = x0 + 500 * n, F = '"Libre Caslon Display"'; v.style.setProperty('--bord', 508 * n + 'px'); PA = LI.map(function (t, i) { var c = document.createElement('canvas'), x = c.getContext('2d'), g = PAG[t[0]], l = g[3] > 1 ? deux(tx(t)[0]) : [tx(t)[0]]; x.font = '400 200px ' + F; if ('letterSpacing' in x) x.letterSpacing = '-2.4px';
        var c0 = Math.min(g[2], g[1] / Math.max.apply(0, l.map(function (s) { return x.measureText(s).width; })) * 200), h = q1('h3', fis[i]), y = g[0] * n, il = l.length > 1 ? .86 : 1; h.innerHTML = l.map(esc).join('<br>'); h.style.fontSize = c0 * n + 'px'; h.style.lineHeight = il; h.style.top = y + 'px';
        c.width = Math.round((W - bord) * dpr); c.height = Math.round(c0 * (l.length * il + .3) * n * dpr); x = c.getContext('2d'); x.scale(dpr, dpr); x.font = '400 ' + c0 * n + 'px ' + F; if ('letterSpacing' in x) x.letterSpacing = -c0 * n * .012 + 'px'; x.fillStyle = '#fff';
        var m = x.measureText('L'), bl = c0 * n * il * .5 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2; l.forEach(function (s, j) { x.fillText(s, x0 - 8 * n - bord, bl + j * c0 * n * il); }); return { x: bord, y: y, w: W - bord, h: c0 * (l.length * il + .3) * n, m: g[4], k: g[5], c: c }; }); if (fe.i >= 0) pose('S', PA[fe.i].c); }
    function papier(x) { var n = 220, c = document.createElement('canvas'), y = c.getContext('2d'), m = y.createImageData(n, n), g = 7; c.width = c.height = n; for (var i = 0; i < n * n; i++) { g = (g * 16807) % 2147483647; var v = g / 2147483647; m.data[4 * i] = 96; m.data[4 * i + 1] = 72; m.data[4 * i + 2] = 40; m.data[4 * i + 3] = v * v * 20; } y.putImageData(m, 0, 0); return x.createPattern(c, 'repeat'); }
    /* ce qui passe devant la feuille : une découpe pour tout le tableau (devant.webp, l'orfèvre), ou une par étape, chargée un pas à l'avance et posée quand la feuille est cachée */
    var DE = {}, mPose = '';
    function decoupe(i) { var q = LI[i] && DEV[LI[i][0]], im; if (!q || tel || DE[q.f]) return; im = DE[q.f] = new Image(); im.onload = function () { im.pret = 1; if (!mort && fe.i >= 0) devant(fe.i); }; im.src = D + q.f + '.webp?v=1'; }
    function devant(i) { var q = DEV[LI[i][0]]; decoupe(i); if (q && DE[q.f] && DE[q.f].pret && mPose !== q.f) { mPose = q.f; pose('M', DE[q.f]); } }
    function glisse(dt) { if (!FE && !PA) return false; if (fe.v !== fe.i) { if (fe.o > 0) { fe.o = Math.max(0, fe.o - dt / .6); return true; } if (fe.i >= 0 && FE) fis[fe.i].style.opacity = 0; fe.i = fe.v; if (fe.i >= 0) { pose('S', (FE || PA)[fe.i].c); if (FE) devant(fe.i); } return true; }
      if (fe.i >= 0 && fe.o < 1) { fe.o = Math.min(1, fe.o + dt / (calme ? .01 : EC === 7 ? 1.9 : 1.15)); return true; } return false; }
    function feuille(i) { fe.v = i; if (i === visible) return; visible = i; fis.forEach(function (f, j) { f.classList.toggle('on', j === i); }); }

    /* ───── au défilement : la page donne la position, l'image la rejoint en douceur ───── */
    var ALLER = 1, ARRET = .72, prog = 0, lis = -1;
    function total() { return N * (ALLER + ARRET) + .25; }
    function hautDe() { return Hh * .72 * (tel ? .8 : 1); }
    function lireDefil() { var r = v.getBoundingClientRect(), p = (Math.min(innerHeight - Hh * k, haut()) - r.top) / k / hautDe(); prog = Math.max(0, Math.min(total(), p)); }
    function haut() { return innerWidth < 760 ? 52 : 48; }
    /* le haut du tableau une fois la feuille du dessus levée (dessous.css) ; sans elle, son bord réel */
    var DS = document.documentElement.classList.contains('vl') && nv;
    function cime() { var r = v.getBoundingClientRect(); return DS ? r.bottom - Hh * k : r.top; }
    function scene(p) { var pas = ALLER + ARRET, i = Math.min(N - 1, Math.floor(p / pas)), q = Math.min(1, (p - i * pas) / ALLER), a = i ? but(i - 1) : depart(), b = but(i), c = entre(a, b, q);
      /* à l'arrêt, on continue d'avancer, à peine ; devant le miroir, on y entre */
      var ar = Math.max(0, Math.min(1, (p - i * pas - ALLER) / ARRET)), gl = i === N - 1 && EC !== 1 && !CQ ? .2 : .05; function pousse(c, a) { if (!a) return c; c.s *= 1 - gl * a; return borne(c); }
      if (i && q < 1) { a = pousse(a, 1); a = a || but(i - 1); c = entre(a, b, q); } if (q >= 1) c = pousse(c, ar);
      /* le relief vit pendant le trajet ; à l'arrêt, presque plus : le tableau retrouve son dessin exact, sans raccord autour des figures */
      function li(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); } c.r = Math.max(.1, (1 - li(.5, 1, q)) * (i ? li(0, .35, q) : 1));
      return { c: c, i: q > .86 ? i : (i && q < .1 ? i - 1 : -1) }; }

    function pas(now) { raf = 0; if (mort) return; if (window.TB_T != null) { if (window.TB_T === t0 && !sale) { raf = requestAnimationFrame(pas); return; } now = window.TB_T; } var dt = Math.min(window.TB_T != null ? .2 : .05, Math.max(.0001, (now - t0) / 1000)); t0 = now; temps += dt; var bouge = false;
      if (la && la2 < 1) { la2 = Math.min(1, la2 + dt / 1.4); bouge = true; }
      if (defile) { var d = prog - lis; if (lis < 0) lis = prog; else if (Math.abs(d) > .0004) { lis += d * (calme ? 1 : 1 - Math.exp(-dt * 6.5)); bouge = true; } var s = scene(lis); cam = s.c; feuille(s.i); v.classList.toggle('tb-dep', lis > .1); }
      else if (vol) { vol.q = Math.min(1, vol.q + dt / vol.d); cam = entre(vol.a, vol.b, vol.q); var e3 = ee(vol.q), ra = vol.a.r == null ? .1 : vol.a.r, rb = vol.b.r == null ? .1 : vol.b.r; cam.r = Math.max(ra + (rb - ra) * e3, .75 * Math.sin(Math.PI * vol.q)); bouge = true; if (vol.q > .74) feuille(cur); if (vol.q >= 1) vol = null; }
      if (glisse(dt)) bouge = true;
      /* on se penche avec la souris ; sans elle, le regard flotte */
      var cx = calme ? 0 : -souris.x, cy = calme ? 0 : -souris.y; if (!sur && !calme) { cx = Math.sin(temps / 2.6) * .42; cy = Math.cos(temps / 3.4) * .3; }
      if (Math.abs(cx - pen.x) + Math.abs(cy - pen.y) > .001) { var f = 1 - Math.exp(-dt * 3.2); pen.x += (cx - pen.x) * f; pen.y += (cy - pen.y) * f; bouge = true; }
      if (bouge || sale) { dessine(); if (VR && !sale && (cur < 0 || vol)) VR.tire(); } if (vu && !calme || bouge) raf = requestAnimationFrame(pas); }
    var sur = false; function marche() { if (!raf && (vu || calme)) { if (window.TB_T == null) t0 = performance.now(); raf = requestAnimationFrame(pas); } }

    /* ───── au clic : treize étapes ───── */
    function aller(i) { var a = cam, b = i < 0 ? depart() : but(i), d = Math.hypot(a.x - b.x, a.y - b.y) / (W * a.s) + Math.abs(Math.log(a.s / b.s)); cur = i; decoupe(i); decoupe(i + 1); feuille(-1); an.classList.remove('on'); v.classList.toggle('tb-dep', i >= 0); vol = { a: { x: a.x, y: a.y, s: a.s, f: a.f, t: a.t, l: a.l, r: a.r }, b: b, q: 0, d: calme ? .01 : Math.min(3, 1.5 + d * .75) };
      charge2(); var ci = cime(); if (i >= 0 && Math.abs(ci - haut()) > 3) scrollBy({ top: ci - haut(), behavior: calme ? 'auto' : 'smooth' }); marche(); }
    function sous(e) { var r = cv.getBoundingClientRect(), x = cam.x + ((e.clientX - r.left) / k - W / 2) * cam.s, y = cam.y + ((e.clientY - r.top) / k - Hh / 2) * cam.s, m = -1, dm = 1.5; LI.forEach(function (t, i) { var a = (x - t[1]) / t[3], b = (y - t[2]) / t[4], d = a * a + b * b; if (d < dm) { dm = d; m = i; } }); return m; }
    q1('.tb-pa', v).addEventListener('click', function () { if (defile) scrollBy({ top: v.getBoundingClientRect().bottom - haut(), behavior: 'auto' }); else aller(-1); });
    if (!defile) {
      q1('.tb-en', v).addEventListener('click', function (e) { e.stopPropagation(); aller(0); });
      cv.addEventListener('click', function (e) { var i = sous(e); if (i >= 0 && i !== cur) aller(i); else if (cur >= 0) aller(-1); });
      cv.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch' || vol) return; var i = sous(e); cv.style.cursor = i >= 0 ? 'pointer' : cur >= 0 ? 'zoom-out' : ''; if (i >= 0 && i !== cur && cur < 0) { var r = pin.getBoundingClientRect(); an.firstChild.textContent = tx(LI[i])[0]; an.style.transform = 'translate(' + (e.clientX - r.left) / k + 'px,' + (e.clientY - r.top) / k + 'px)'; an.classList.add('on'); } else an.classList.remove('on'); });
      cv.addEventListener('pointerleave', function () { an.classList.remove('on'); });
      fis.forEach(function (f, i) { q1('.cb-x', f).addEventListener('click', function () { aller(-1); }); q1('.cb-pr', f).addEventListener('click', function () { aller((i + N - 1) % N); }); q1('.cb-su', f).addEventListener('click', function () { if (SERIE && i === N - 1) change((no + 1) % SERIE.length); else aller((i + 1) % N); }); });
      addEventListener('keydown', function (e) { if (mort || cur < 0) return; if (e.key === 'Escape') aller(-1); if (e.key === 'ArrowRight') aller((cur + 1) % N); if (e.key === 'ArrowLeft') aller((cur + N - 1) % N); });
    }
    /* 2 janvier 2027, Laura-Rachel : « il y a un bug », la partie toute blanche. Le navigateur peut reprendre sa mémoire graphique à tout moment (carte saturée, mise en veille, trop d'onglets) ;
       la toile reste alors vide pour toujours. La peinture simple (sans relief) prend aussitôt sa place, avec son titre, puis le tableau se remonte sur une toile neuve, à l'étape où l'on était. */
    function simple() { var o = document.createElement('canvas'), x = o.getContext('2d'), c = cam || depart(); o.className = 'tb-anc tb-sec'; o.width = Math.round(W * dpr); o.height = Math.round(Hh * dpr); o.style.height = Hh + 'px'; var I = imP; if (!I) { I = new Image(); I.onload = trace; I.src = D0 + 'tableau-m.webp'; } else trace(); return o;
      function trace() {
      var z = dpr / c.s, x0 = c.x - W * c.s / 2, y0 = c.y - Hh * c.s / 2; if (!c.l) { x.fillStyle = '#17110B'; x.fillRect(0, 0, o.width, o.height); } x.drawImage(I, -x0 * z, -y0 * z, PW * z, PH * z);
      if (!lin && c.t > 0) { x.globalAlpha = c.t; [['A', RA], ['B', RB]].forEach(function (q) { var m = mots[q[0]], r = q[1]; if (!m) return; var e = document.createElement('canvas'), y = e.getContext('2d'); e.width = m.width; e.height = m.height; y.drawImage(m, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = CREME; y.fillRect(0, 0, e.width, e.height); x.drawImage(e, (r[0] - x0) * z, (r[1] - y0) * z, r[2] * z, r[3] * z); }); } } }
    cv.addEventListener('webglcontextlost', function () { if (mort) return; var i = vol || cur >= 0 ? cur : -1, o = simple(); mort = true; cancelAnimationFrame(raf); if (VR) VR.meurt(); cv.style.visibility = 'hidden'; pin.insertBefore(o, cv.nextSibling); v.classList.add('tb-panne'); B.pertes = (B.pertes || 0) + 1; remonte(o, i, 0); });
    function remonte(o, i, n) { if (B.pertes > 8 || n > 10) return; setTimeout(function () { if (!v.isConnected) return; var r = v.getBoundingClientRect(); if (document.hidden || r.bottom < -innerHeight || r.top > innerHeight * 2) { remonte(o, -1, n); return; }   /* loin de l'écran, rien ne presse */
      var e = document.createElement('canvas').getContext('webgl2'), pe = e && !e.isContextLost() && e.getExtension('WEBGL_lose_context'); if (!e || e.isContextLost()) { remonte(o, i, n + 1); return; } if (pe) pe.loseContext();
      v.classList.remove('tb-panne', 'tb-dep', 'tb-ded', 'tb-la'); B.pret = function () { o.classList.add('fin'); setTimeout(function () { o.remove(); }, 1500); }; B.reprise = i; monte(v, B, no); q1('.tb-pin', v).appendChild(o); }, 400 * (n + 1)); }
    /* d'un tableau à l'autre : l'ancien reste affiché, le temps que le suivant soit prêt, puis s'efface */
    function change(n) { if (mort || n === no) return; sale = true; dessine(); var o = document.createElement('canvas'), y0 = cime(); o.className = 'tb-anc'; o.width = cv.width; o.height = cv.height; o.getContext('2d').drawImage(cv, 0, 0); o.style.height = Hh + 'px'; mort = true; cancelAnimationFrame(raf); if (VR) VR.meurt();
      var pe = g.getExtension('WEBGL_lose_context'); if (pe) pe.loseContext(); v.classList.remove('tb-dep', 'tb-ded', 'tb-la'); B.pret = function () { o.classList.add('fin'); setTimeout(function () { o.remove(); }, 1500); };
      monte(v, B, n); q1('.tb-pin', v).appendChild(o); var bt = $('.tb-sr button', v)[n]; if (bt) bt.focus({ preventScroll: true }); if (Math.abs(y0 - haut()) < innerHeight) scrollBy({ top: cime() - haut(), behavior: calme ? 'auto' : 'smooth' }); }
    if (SERIE) { var sr = q1('.tb-sr', v), la1 = q1('[aria-current]', sr); sr.scrollLeft = la1.offsetLeft - (sr.clientWidth - la1.offsetWidth) / 2; $('.tb-sr button', v).forEach(function (b, i) { b.addEventListener('click', function () { change(i); }); }); window.TB_CHANGE = change; lentille(sr, la1); }
    /* 31 décembre : une lueur sous le tableau où l'on est ; elle glisse sous celui que l'on désigne, et repart de là quand le tableau change */
    function lentille(sr, la) { var e = q1('.tb-len', sr);
      function va(b) { if (mort || !b.offsetWidth) return; e.style.width = b.offsetWidth + 'px'; e.style.transform = 'translateX(' + b.offsetLeft + 'px)'; B.lentille = [b.offsetLeft, b.offsetWidth]; }
      if (B.lentille) { e.style.width = B.lentille[1] + 'px'; e.style.transform = 'translateX(' + B.lentille[0] + 'px)'; e.offsetWidth; }
      va(la); $('button', sr).forEach(function (b) { b.addEventListener('pointerenter', function (x) { if (x.pointerType !== 'touch') va(b); }); b.addEventListener('focus', function () { va(b); }); b.addEventListener('blur', function () { va(la); }); });
      sr.addEventListener('pointerleave', function () { va(la); }); if (window.ResizeObserver) new ResizeObserver(function () { va(la); }).observe(la); }
    pin.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch' && (calme || e.target !== cv)) return; var r = pin.getBoundingClientRect(); sur = true; souris.x = (e.clientX - r.left) / r.width * 2 - 1; souris.y = (e.clientY - r.top) / r.height * 2 - 1; });
    pin.addEventListener('pointerleave', function () { sur = false; }); pin.addEventListener('pointercancel', function () { sur = false; });      /* au doigt : on se penche en faisant glisser, le regard flotte de nouveau quand on lâche */

    var c2 = false; function charge2() { if (c2 || !X.det) return; c2 = true; charge('E', 'etageres-r'); charge('F', 'tete-r'); }
    /* au téléphone, la hauteur de la fenêtre quand la barre du navigateur est dépliée : elle ne change pas pendant qu'on défile */
    function petite() { var s = document.createElement('div'); s.style.cssText = 'position:fixed;left:0;top:0;width:0;height:100vh;height:100svh;visibility:hidden'; document.body.appendChild(s); var h = Math.min(s.offsetHeight || innerHeight, innerHeight); s.remove(); return h; }
    var larg = 0;
    function geo() { if (mort) return; k = v.getBoundingClientRect().width / v.offsetWidth || 1; tel = innerWidth < 760; var h = ((tel ? petite() : innerHeight) - haut()) / k; larg = innerWidth; pin.style.height = h + 'px'; pin.style.top = haut() / k + 'px'; if (DS) { nv.style.setProperty('--vl-h', h + 'px'); nv.style.setProperty('--vl-t', haut() / k + 'px'); } W = pin.clientWidth; Hh = h; unite = tel ? W / 700 : W / 1626 * (W / Hh > 1.55 ? .86 : 1); v.style.setProperty('--tu', unite + 'px');
      dpr = Math.min(tel ? 1.6 : 1.5, (devicePixelRatio || 1) * k); if (window.TB_DPR) dpr = window.TB_DPR; cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr);
      if (defile) v.style.height = Hh + total() * hautDe() + 'px'; if (cur < 0) { cam = depart(); vol = null; } else { cam = but(cur); vol = null; } titres(); feuillets(); pages(); lis = -1; sale = true; voir(); }
    /* la une s'est reconstruite (une autre langue, un retour) : ce tableau n'est plus dans la page, il rend la carte graphique */
    function voir() { if (mort) return; if (!v.isConnected) { mort = true; cancelAnimationFrame(raf); if (VR) VR.meurt(); var px = g.getExtension('WEBGL_lose_context'); if (px) px.loseContext(); return; } var r = v.getBoundingClientRect(), vh = innerHeight; vu = r.bottom > -40 && r.top < vh + 40; if (!defile && !vu && cur >= 0) { cur = -1; vol = null; feuille(-1); cam = depart(); v.classList.remove('tb-dep'); sale = true; }   /* quand on est passé à la suite, le tableau se referme */
      if (!p0 && r.top < vh * 2.6) { p0 = true; charge('D', 'profondeur'); charge('G', 'fond'); charge('H', 'fond-profondeur'); if ((EC === 1 || EC === 2 || EC === 8) && !tel && !Object.keys(DEV).length) charge('M', 'devant'); if (EC === 7 && !tel) charge('T', 'trait'); charge('P', 'tableau-m', function () { charge('P', 'tableau-g'); }); }
      if ((DS ? cime() < vh * .8 : r.top < vh * .55) && r.bottom > 0) { if (!la) { la = true; v.classList.add('tb-la'); } if (defile || EC === 8) charge2(); }
      /* la partie passe devant la feuille précédente (20) seulement tant que son haut est à l'écran : sur téléphone et tablette, une fois ce haut sorti, la garder devant fait disparaître la toile dans Chrome */
      if (nv && !DS && (tel || innerHeight > innerWidth)) { var zn = r.top > 8 ? '20' : ''; if (nv.style.zIndex !== zn) nv.style.zIndex = zn; }
      if (defile) lireDefil(); marche(); }
    var p0 = false, tm = 0; addEventListener('scroll', voir, { passive: true }); addEventListener('resize', function () { clearTimeout(tm);
      if (tel && innerWidth === larg) { voir(); return; }                                                        /* la barre du navigateur se replie ou se déplie : refaire la scène couperait le vol en cours et ferait sauter la page */
      tm = setTimeout(geo, 80); });
    geo(); if (B.reprise >= 0 && !defile) { cur = B.reprise; cam = but(cur); cam.r = .1; decoupe(cur); feuille(cur); v.classList.add('tb-dep'); charge2(); } B.reprise = -1;
    (document.fonts && document.fonts.load ? document.fonts.load('400 100px "Libre Caslon Display"') : Promise.resolve()).then(geo);
    window.TB_ALLER = aller; window.TB_ETAT = function () { return { prog: prog, lis: lis, cam: cam, W: W, Hh: Hh, k: k, vis: visible, o: fe.o, total: total() * hautDe() * k, tex: Object.keys(tex).map(function (n) { return tex[n].ok; }).join('') }; };
    return true;
  }
  window.TB_MONTE = monte;
})();
