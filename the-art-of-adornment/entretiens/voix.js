/* The Art of Adornment · la carte des entretiens filmés : la voix rendue visible, filmée de très près (entretiens.js charge ce fichier quand la carte approche).
   Deux plaques de laque noire, une par voix, du sable d'or dessus, et le nom de la rubrique debout à l'horizon. Rien n'est enregistré ni filmé : tout est calculé.
   Le sable peut faire trois choses :
   · écrire deux mots, un par plaque (« acteurs », « penseurs ») : d'abord épars, il se rassemble quand la carte arrive ; le mot de celui qui parle tremble avec sa voix ;
   · tracer la voix de chacun, un fuseau par syllabe, comme sur l'écran d'un monteur ; celui qui écoute n'a qu'un trait ;
   · dessiner les figures de Chladni (1787) : sur une plaque qui vibre, le sable quitte les endroits qui bougent et se rassemble sur les lignes immobiles,
     celles de l'équation d'une plaque carrée, cos(nπx)·cos(mπy) ± cos(mπx)·cos(nπy) ; les nombres m et n disent la hauteur du son.
   (Le plein jour et le bassin d'eau de la sixième série, écartés le 23 décembre, sont encore dans ce fichier : à retirer quand le titre sera choisi.)

   window.TAOAVoix.film(toile, { n: grains par plaque, ecrit: le sable écrit, trace: le sable trace la voix })   le déroulé complet d'une carte (voir plus bas) ; null sans WebGL2
   window.TAOAVoix.creer({ n: nombre de grains, A: largeur de la plaque en carrés, g: graine })   le sable d'une plaque :
     .figure(m, n, phi)   la figure visée (phi mêle les deux modes jumeaux : 0 ou π/2, un seul ; ±π/4, les figures classiques)
     .ecrit(x, y)         ou bien les places des grains dans un mot ; .pose() les y met tout de suite
     .pas(dt, E, choc)    fait vivre le sable pendant dt secondes ; E (0 à 1) est la force de la voix, choc (0 à 1) le début d'un tour de parole
     .X, .Y, .T, .n       les positions (0 à 1), les tailles et le nombre des grains
   window.TAOAVoix.ruban({ n, g })   le sable qui trace une voix : .trace(env, c), et les mêmes .X, .Y, .T, .n
   window.TAOAVoix.scene(toile)   la prise de vue (caméra, laque, titre, grains, halo) ; window.TAOAVoix.parole(t, d, g)   la force d'une voix au fil d'un tour de parole */
(function () {
  'use strict';
  var PI = Math.PI;
  function alea(g) { var s = g >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function creer(o) {
    var N = o.n | 0, A = o.A || 1, r = alea(o.g || 7), X = new Float32Array(N), Y = new Float32Array(N), T = new Float32Array(N), i;
    for (i = 0; i < N; i++) { X[i] = r() * A; Y[i] = r(); T[i] = .7 + r() * .6; }
    var m = 1, n = 2, c = Math.SQRT1_2, s = Math.SQRT1_2;
    function figure(mm, nn, phi) { m = mm; n = nn; c = Math.cos(phi); s = Math.sin(phi); }
    /* le sable peut aussi écrire : ecrit(x, y) donne à chaque grain sa place dans un mot, la plus proche possible de là où il se trouve. Il y revient quand la plaque se tait,
       sautille autour quand la voix parle, et s'en écarte d'un coup au début d'un tour de parole (choc, de 0 à 1) ; pose() l'y met tout de suite */
    var TX = null, TY = null;
    function ecrit(tx, ty) {
      var M = tx.length, gi = [], ti = [], K = 40, k, j, a, b;
      for (i = 0; i < N; i++) gi.push(i); for (i = 0; i < M; i++) ti.push(i);
      gi.sort(function (p, q) { return X[p] - X[q]; }); ti.sort(function (p, q) { return tx[p] - tx[q]; });
      TX = new Float32Array(N); TY = new Float32Array(N);
      for (k = 0; k < K; k++) {
        a = gi.slice(Math.floor(k * N / K), Math.floor((k + 1) * N / K)).sort(function (p, q) { return Y[p] - Y[q]; }); b = ti.slice(Math.floor(k * M / K), Math.floor((k + 1) * M / K)).sort(function (p, q) { return ty[p] - ty[q]; });
        for (j = 0; j < a.length; j++) { i = b[Math.min(b.length - 1, Math.floor(j * b.length / a.length))]; TX[a[j]] = tx[i]; TY[a[j]] = ty[i]; }
      }
    }
    function pose() { if (TX) { X.set(TX); Y.set(TY); } }
    function versMot(dt, E, choc) {
      var fr = 1 - Math.exp(-dt * (1.3 + 2.2 * E)), vm = .8 * dt, sg = (.0045 * E + .009 * choc) * Math.sqrt(dt * 60), dx, dy, l;
      for (var i = 0; i < N; i++) {
        dx = (TX[i] - X[i]) * fr; dy = (TY[i] - Y[i]) * fr; l = Math.sqrt(dx * dx + dy * dy); if (l > vm) { dx *= vm / l; dy *= vm / l; }
        X[i] += dx + (r() - .5) * sg * T[i]; Y[i] += dy + (r() - .5) * sg * T[i];
      }
    }
    function pas(dt, E, choc) {
      if (dt > .05) dt = .05; if (TX) return versMot(dt, E, choc || 0); if (E <= .001) return;
      /* chaque grain fait, à chaque instant, une part du chemin qui le sépare de la ligne immobile la plus proche (jamais plus : le sable ne dépasse pas la ligne),
         et sautille d'autant plus que la plaque bouge sous lui ; le tout ne dépend pas de la cadence des images */
      var fr = 1 - Math.exp(-2.4 * dt * E), vm = .5 * dt * (.35 + .65 * E), sq = Math.sqrt(dt * 60), j = .012 * E * sq, j0 = (o.d == null ? .0021 : o.d) * Math.sqrt(E) * sq, jt = .02 * Math.sqrt(E) * sq, g1, tg, a = n * PI, b = m * PI, eps = (a * a + b * b) * .03, x, y, ca, cb, sa, sb, cay, cby, say, sby, f, fu, fv, am, gg, dx, dy, l;
      for (var i = 0; i < N; i++) {
        x = X[i]; y = Y[i];
        ca = Math.cos(a * x); sa = Math.sin(a * x); cb = Math.cos(b * x); sb = Math.sin(b * x);
        cay = Math.cos(a * y); say = Math.sin(a * y); cby = Math.cos(b * y); sby = Math.sin(b * y);
        f = ca * cby * c + cb * cay * s;
        fu = -(a * sa * cby * c + b * sb * cay * s); fv = -(b * ca * sby * c + a * cb * say * s);
        am = f < 0 ? -f : f; gg = fu * fu + fv * fv + eps; dx = -fr * f * fu / gg; dy = -fr * f * fv / gg; l = Math.sqrt(dx * dx + dy * dy); if (l > vm) { dx *= vm / l; dy *= vm / l; }
        /* le long de la ligne, le sable s'étale : il ne reste pas en paquets */
        g1 = Math.sqrt(gg); tg = (r() - .5) * jt;
        x += dx - fv / g1 * tg + (r() - .5) * (j * am + j0) * T[i]; y += dy + fu / g1 * tg + (r() - .5) * (j * am + j0) * T[i];
        if (x < 0) x = -x; else if (x > A) x = 2 * A - x; if (y < 0) y = -y; else if (y > 1) y = 2 - y;
        X[i] = x; Y[i] = y;
      }
    }
    return { figure: figure, ecrit: ecrit, pose: pose, pas: pas, n: N, A: A, X: X, Y: Y, T: T };
  }
  /* la voix tracée : le sable suit le contour d'une voix qui avance sur la plaque, comme sur l'écran d'un monteur, un fuseau par syllabe ; quand la voix se tait, il ne reste qu'un trait.
     ruban({ n, g }) rend { X, Y, T, n, trace(env, c) } : env(x) dit la demi-épaisseur du ruban à l'abscisse x (0 à 1), c où passe son axe sur la plaque (0 au fond, 1 devant) */
  function ruban(o) {
    var N = o.n | 0, r = alea(o.g || 7), X = new Float32Array(N), Y = new Float32Array(N), T = new Float32Array(N), x0 = new Float32Array(N), u = new Float32Array(N), e1 = new Float32Array(N), e2 = new Float32Array(N), tb = new Float32Array(258), i, v;
    /* les grains du ruban : ses deux bords, deux fils plus fins à mi-hauteur, son axe ; quelques-uns (u = 9) restent épars sur la plaque */
    for (i = 0; i < N; i++) { x0[i] = r(); v = r(); u[i] = v < .35 ? 1 : v < .70 ? -1 : v < .77 ? .5 : v < .84 ? -.5 : v < .955 ? 0 : 9; e1[i] = r() + r() + r() - 1.5; e2[i] = r() + r() + r() - 1.5; T[i] = .7 + r() * .6; X[i] = x0[i]; Y[i] = u[i] === 9 ? r() : .5; }
    function trace(env, c) {
      var j, f, e; for (j = 0; j <= 256; j++) tb[j] = env(j / 256); tb[257] = tb[256];
      for (i = 0; i < N; i++) { if (u[i] === 9) continue; f = x0[i] * 256; j = f | 0; e = tb[j] + (tb[j + 1] - tb[j]) * (f - j); X[i] = x0[i] + e1[i] * (.0018 + .006 * e); Y[i] = c + u[i] * e + e2[i] * (.0032 + .016 * e); }
    }
    return { trace: trace, n: N, X: X, Y: Y, T: T };
  }
  /* la voix : des paquets de syllabes, des silences ; rend la force (0 à 1) à l'instant t d'un tour de parole commencé à t = 0 et long de d secondes */
  function parole(t, d, g) {
    if (t < 0 || t > d) return 0;
    var e = Math.min(1, t / .25) * Math.min(1, (d - t) / .5), sy = .5 + .5 * Math.sin(t * 9.1 + g) * Math.sin(t * 2.3 + g * 1.7), ph = Math.sin(t * 1.15 + g * .6);
    return e * (ph > -.72 ? .38 + .62 * sy : .05);
  }
  /* ——— la scène filmée de près, comme au cinéma (WebGL2) : deux plaques de laque côte à côte sur un plateau, une par voix, le sable dessus.
     Le titre se tient debout derrière elles, à l'horizon, et se reflète dans la laque ; l'objectif fait le point au milieu des plaques : devant et derrière, les grains
     deviennent des disques de lumière. La caméra glisse vers celui qui parle. De nuit : laque noire, sable d'or, halo des lumières. De jour : laque ivoire, sable d'encre.
     scene(toile) rend null sans WebGL2. ——— */
  var VS_P = '#version 300 es\nin vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}';
  var FS_0 = '#version 300 es\nprecision highp float;in vec2 q;out vec4 o;uniform vec3 C,R,U,F,TG,TN,TU;uniform float f,asp,zf,ap,lum,H,jour;uniform vec4 P[2];uniform vec2 V[2];uniform sampler2D T;uniform vec4 TT;uniform vec2 TS;\n' +
    /* le fond du plateau. De nuit : un noir chaud, une lueur basse derrière le titre. De jour : la couleur du lin, plus claire à l\'horizon */
    'vec3 fond(vec3 d){float az=atan(d.x,-d.z),e=d.y;vec3 n=vec3(.012,.011,.011);n+=vec3(1.,.72,.44)*.085*exp(-pow(az/.95,2.)-pow((e-.02)/.15,2.))*lum;n+=vec3(.55,.66,1.)*.014*exp(-pow((az+.9)/.5,2.)-pow((e-.1)/.25,2.))*lum;\n' +
    ' vec3 j=(vec3(.925,.890,.824)+vec3(.035,.040,.050)*exp(-pow(az/.9,2.)-pow((e+.2)/.2,2.)))*(.86+.14*lum);return mix(n,j,jour);}\n' +
    /* le titre : une image (rouge : les capitales, vert : l\'esperluette, bleu : la ligne du dessus) debout dans la scène ; chaque mot s\'éclaire quand sa voix parle. Rend la couleur (rgb) et la couverture (a) */
    'vec4 titre(vec2 p,float lod){if(TT.x<=0.)return vec4(0.);vec2 uv=vec2(p.x/TT.x+.5,(p.y+TT.z)/TT.y);if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)return vec4(0.);vec4 s=textureLod(T,uv,lod),g=textureLod(T,uv,3.4);\n' +
    ' float k=TS.y<.5?mix(TG.x,TG.y,smoothstep(TG.z-.16,TG.z+.16,p.x)):mix(TG.y,TG.x,smoothstep(TS.x-.03,TS.x+.03,p.y));\n' +
    ' vec3 n=((vec3(1.,.95,.86)*s.r*1.5+vec3(1.,.40,.24)*s.g*1.5)*k+vec3(.80,.76,.69)*s.b+vec3(1.,.78,.52)*(g.r+g.g)*.16*k*k)*lum;\n' +
    ' float a=clamp(s.r*(.55+.45*k)+s.g+s.b*.62,0.,1.);vec3 jr=(vec3(.150,.133,.118)*s.r+vec3(.63,.17,.11)*s.g+vec3(.30,.27,.24)*s.b)/max(s.r+s.g+s.b,.001);return mix(vec4(n,0.),vec4(jr,a),jour);}\n';
  var FS_P = FS_0 +
    'void main(){vec3 d=normalize(R*q.x*asp/f+U*q.y/f+F);vec3 c=fond(d);\n' +
    ' vec3 B0=vec3(0.,0.,TT.w);float dn=dot(d,TN);if(dn<0.){float t=dot(B0-C,TN)/dn;vec3 h=C+d*t;float s=dot(h-B0,TU);if(s>-.01){vec4 ti=titre(vec2(h.x,s),0.);c=mix(c+ti.rgb,mix(c,ti.rgb,ti.a),jour);}}\n' +
    ' if(d.y<-.0005){float t=-C.y/d.y;vec3 h=C+d*t;float z=dot(h-C,F);float fl=ap*abs(1.-zf/z)*z/f*2.+.0025;\n' +
    '  for(int i=0;i<2;i++){vec2 l=h.xz-P[i].xy;float cs=cos(P[i].z),sn=sin(P[i].z);l=vec2(cs*l.x+sn*l.y,-sn*l.x+cs*l.y)/P[i].w;float b=(1.-max(abs(l.x),abs(l.y)))*P[i].w;\n' +
    '   float dans=smoothstep(-fl,fl,b);\n' +
    /* de jour, la plaque porte une ombre douce sur le plateau */
    '   c*=1.-jour*.085*exp(-pow(max(0.,-b)/.07,1.4))*(1.-dans);\n' +
    '   if(dans>0.){vec3 r=vec3(d.x,-d.y,d.z);float fr=.04+.96*pow(1.-max(0.,-d.y),5.);vec4 ti=vec4(0.);float att=0.;float rn=dot(r,TN);if(rn<0.){float t2=dot(B0-h,TN)/rn;vec3 h2=h+r*t2;float s=dot(h2-B0,TU);if(t2>0.&&s>0.){ti=titre(vec2(h2.x,s),2.4+t2*3.2);att=min(1.,fr*2.4)*exp(-t2*.7);}}\n' +
    /* la laque reflète la lueur du fond et le titre, de plus en plus flou à mesure qu\'on s\'en éloigne ; le chant de la plaque accroche un filet de lumière */
    '    vec3 pn=vec3(.008,.0075,.0075)+fond(r)*fr*2.2+ti.rgb*att+vec3(1.,.80,.50)*(.10+.5*V[i].y)*exp(-pow(b/(fl*1.5+.004),2.))*step(0.,b)*lum;\n' +
    '    vec3 pj=mix(vec3(.958,.938,.898),vec3(.995,.985,.958),min(1.,fr*1.5))*(.86+.14*lum);pj=mix(pj,ti.rgb,ti.a*att*.55);pj+=.05*exp(-pow(b/(fl*1.5+.005),2.))*step(0.,b);\n' +
    '    c=mix(c,mix(pn,pj,jour),dans);}}}\n' +
    ' o=vec4(c,1.);}';
  /* ——— l'eau : un bassin d'eau noire à la place des plaques. Chaque voix y fait naître des ondes, par bouffées, comme des syllabes ; elles se croisent au milieu, sous l'esperluette,
     et le reflet du titre tremble avec elles. Le curseur en fait naître aussi. ——— */
  var FS_E = FS_0 + 'uniform float t,OM,KA,CE;uniform vec4 S[3];uniform vec2 D;\n' +
    'float parole(float tt,float d,float g){if(tt<0.||tt>d)return 0.;float e=smoothstep(0.,.9,tt)*smoothstep(0.,.8,d-tt);float sy=.5+.5*sin(tt*9.1+g)*sin(tt*2.3+g*1.7);float ph=sin(tt*1.15+g*.6);return e*mix(.06,.38+.62*sy,smoothstep(-.86,-.6,ph));}\n' +
    /* la pente de l\'eau (xy) et sa hauteur (z) : chaque source envoie sa voix, qui arrive avec le retard du chemin */
    'vec3 onde(vec2 p){vec3 g=vec3(0.);for(int i=0;i<3;i++){vec2 dl=p-S[i].xy;float r=length(dl)+.0001;float a=S[i].z;if(i<2)a*=parole(mod(t-r/CE-float(i)*D.x,2.*D.x),D.x-.7,1.3+float(i)*2.1)*exp(-r/2.6);else a*=exp(-r/.42);\n' +
    '  a/=sqrt(1.+r/.22);float ph=KA*r-OM*t+S[i].w;g.xy+=a*KA*cos(ph)*dl/r;g.z+=a*sin(ph);}return g;}\n' +
    'void main(){vec3 d=normalize(R*q.x*asp/f+U*q.y/f+F);vec3 c=fond(d);\n' +
    ' vec3 B0=vec3(0.,0.,TT.w);float dn=dot(d,TN);if(dn<0.){float tt=dot(B0-C,TN)/dn;vec3 h=C+d*tt;float s=dot(h-B0,TU);if(s>-.01){vec4 ti=titre(vec2(h.x,s),0.);c=mix(c+ti.rgb,mix(c,ti.rgb,ti.a),jour);}}\n' +
    ' if(d.y<-.0005){float tt=-C.y/d.y;vec3 h=C+d*tt;float b=min(P[0].x-abs(h.x),min(h.z-P[0].y,P[0].z-h.z));float fl=.003+.0016*tt;float dans=smoothstep(-fl,fl,b);\n' +
    '  c*=1.-jour*.085*exp(-pow(max(0.,-b)/.07,1.4))*(1.-dans);\n' +
    '  if(dans>0.){vec3 g=onde(h.xz);vec3 n=normalize(vec3(-g.x,1.,-g.y));vec3 r=reflect(d,n);r.y=abs(r.y);float fr=.035+.965*pow(1.-max(0.,dot(-d,n)),5.);\n' +
    '   vec4 ti=vec4(0.);float att=0.;float rn=dot(r,TN);if(rn<0.){float t2=dot(B0-h,TN)/rn;vec3 h2=h+r*t2;float s=dot(h2-B0,TU);if(t2>0.&&s>0.){ti=titre(vec2(h2.x,s),1.5+t2*2.4);att=exp(-t2*.42);}}\n' +
    /* de nuit : une eau noire, le reflet du titre et de la lueur du fond, des paillettes d\'or sur les crêtes tournées vers la lampe */
    '   vec3 Ls=normalize(vec3(.16,.21,-1.));float pa=pow(max(0.,dot(r,Ls)),300.);float az=atan(r.x,-r.z);vec3 boite=vec3(1.,.90,.74)*.42*smoothstep(.20,.42,r.y)*smoothstep(.80,.52,r.y)*smoothstep(1.5,.6,abs(az))*lum;\n' +
    '   vec3 wn=vec3(.006,.006,.0065)+(fond(r)*2.4+boite+ti.rgb*att)*min(1.,fr*2.3)+vec3(1.,.76,.42)*pa*4.*lum+vec3(1.,.80,.50)*.10*exp(-pow(b/(fl*1.5+.004),2.))*step(0.,b)*lum;\n' +
    /* de jour : un lait pâle, modelé par la lumière, où le titre se reflète en tremblant */
    '   float om=dot(n,normalize(vec3(-.35,.8,-.5)))-.8;vec3 wj=mix(vec3(.958,.938,.898),vec3(.995,.985,.958),min(1.,fr*1.5))*(.86+.14*lum)*(1.+om*1.5);wj=mix(wj,ti.rgb,ti.a*att*.6);wj+=vec3(1.)*pa*.5;\n' +
    '   c=mix(c,mix(wn,wj,jour),dans);}}\n' +
    ' o=vec4(c,1.);}';
  var VS_G = '#version 300 es\nin vec2 a;in float b;uniform vec3 C,R,U,F,Lu;uniform float f,asp,zf,ap,px,H,t,E,Li,mxp,jour;uniform vec4 P;out float vA;out float vR;out vec3 vC;\n' +
    'float h1(float n){return fract(sin(n*12.9898)*43758.5453);}\n' +
    'void main(){if(b<=0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vA=0.;vR=0.;vC=vec3(0.);return;}float id=float(gl_VertexID);float r1=h1(id+.5),r2=h1(id*1.37+11.),r3=h1(id*.73+29.),r4=h1(id*2.11+3.);\n' +
    ' vec2 l=(a-.5)*2.*P.w;float cs=cos(P.z),sn=sin(P.z);\n' +
    /* le sable fait de petits tas : les grains ont un peu de hauteur ; ceux que la voix fait sauter montent davantage */
    ' float saut=E*step(.84,h1(id+floor(t*11.)*7.))*r2;vec3 w=vec3(P.x+cs*l.x-sn*l.y,.004+r1*r1*.014+saut*.06,P.y+sn*l.x+cs*l.y);\n' +
    ' vec3 p=w-C;float z=dot(p,F);vec2 s2=vec2(f*dot(p,R)/asp,f*dot(p,U))/z;gl_Position=vec4(s2*z,0.,z);\n' +
    ' float coc=ap*abs(1.-zf/z)*H;float s0=px*b/z;float s=min(max(s0,1.25)+coc,mxp);gl_PointSize=s;vA=min(1.,(s0*s0+.6)/(s*s));vR=s;\n' +
    /* chaque grain a sa facette : il s\'allume quand elle renvoie la lampe vers l\'objectif, et s\'éteint quand la caméra glisse */
    ' vec3 n=normalize(vec3(r2-.5,.55+r3*.5,r4-.5));vec3 hv=normalize(normalize(Lu)+normalize(-p));float g=pow(max(0.,dot(n,hv)),90.);\n' +
    ' vec3 or=mix(vec3(1.,.72,.36),vec3(1.,.90,.66),r3*r3);float k=((.34+.5*b*r1)+g*9.+saut*2.5)*(.62+.5*Li);\n' +
    /* de jour : un sable d\'encre, qui assombrit ce qu\'il couvre */
    ' vec3 en=(vec3(1.)-mix(vec3(.13,.115,.10),vec3(.30,.25,.20),r3*r3))*(.80+.2*r1);vC=mix(or*k,en,jour);}';
  var FS_G = '#version 300 es\nprecision highp float;in float vA;in float vR;in vec3 vC;out vec4 o;\n' +
    /* hors du point, un grain devient un disque : un peu ovale, comme derrière un objectif de cinéma, le bord à peine plus clair */
    'void main(){vec2 d=gl_PointCoord*2.-1.;d.x*=1.+.22*smoothstep(4.,14.,vR);float r=length(d);if(r>1.)discard;float e=smoothstep(1.,1.-min(.9,2.6/vR),r);float bord=1.+.35*smoothstep(.55,1.,r)*smoothstep(6.,18.,vR);o=vec4(vC*vA*e*bord,1.);}';
  /* le halo : ce qui brille déborde un peu, comme sur une pellicule */
  var FS_B = '#version 300 es\nprecision highp float;in vec2 q;out vec4 o;uniform sampler2D S;uniform vec2 px;void main(){vec2 u=q*.5+.5;vec3 c=(texture(S,u+px*vec2(-1.,-1.)).rgb+texture(S,u+px*vec2(1.,-1.)).rgb+texture(S,u+px*vec2(-1.,1.)).rgb+texture(S,u+px*vec2(1.,1.)).rgb)*.25;float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(.55,1.6,l),1.);}';
  var FS_D = '#version 300 es\nprecision highp float;in vec2 q;out vec4 o;uniform sampler2D S;uniform vec2 px;void main(){vec2 u=q*.5+.5;o=vec4((texture(S,u+px*vec2(-1.,-1.)).rgb+texture(S,u+px*vec2(1.,-1.)).rgb+texture(S,u+px*vec2(-1.,1.)).rgb+texture(S,u+px*vec2(1.,1.)).rgb)*.25,1.);}';
  var FS_F = '#version 300 es\nprecision highp float;in vec2 q;out vec4 o;uniform sampler2D S;uniform vec2 px;void main(){vec2 u=q*.5+.5;vec3 c=texture(S,u).rgb*.1964;c+=(texture(S,u+px*1.41).rgb+texture(S,u-px*1.41).rgb)*.2969;c+=(texture(S,u+px*3.29).rgb+texture(S,u-px*3.29).rgb)*.0945;c+=(texture(S,u+px*5.18).rgb+texture(S,u-px*5.18).rgb)*.0104;o=vec4(c,1.);}';
  var FS_C = '#version 300 es\nprecision highp float;in vec2 q;out vec4 o;uniform sampler2D S,B;uniform float jour,kb;\n' +
    'float h2(vec2 p){uvec2 u=uvec2(p);uint n=u.x*1597334677u^u.y*3812015801u;n=(n^(n>>15))*2246822519u;return float(n>>8)/16777216.;}\n' +
    'void main(){vec2 u=q*.5+.5;vec3 c=texture(S,u).rgb+texture(B,u).rgb*kb;\n' +
    /* de nuit : les hautes lumières s\'arrondissent, les bords tombent dans le noir */
    ' vec2 v=q*vec2(.80,.92);float vg=smoothstep(.5,1.3,dot(v,v));vec3 n=(1.-exp(-c*1.55))*(1.-.6*vg);vec3 j=c*(1.-.04*vg);\n' +
    ' c=mix(n,j,jour)+(h2(gl_FragCoord.xy)-.5)/255.;o=vec4(c,1.);}';
  function scene(cv) {
    var gl; try { gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' }); } catch (e) { gl = null; } if (!gl) return null;
    function prog(v, f) { var p = gl.createProgram(), a = gl.createShader(gl.VERTEX_SHADER), b = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(a, v); gl.compileShader(a); gl.shaderSource(b, f); gl.compileShader(b); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { if (window.console) console.warn('voix.js', gl.getShaderInfoLog(a), gl.getShaderInfoLog(b), gl.getProgramInfoLog(p)); return null; } return p; }
    var PP = prog(VS_P, FS_P), PE = prog(VS_P, FS_E), PG = prog(VS_G, FS_G), PB = prog(VS_P, FS_B), PD = prog(VS_P, FS_D), PF = prog(VS_P, FS_F), PC = prog(VS_P, FS_C); if (!PP || !PE || !PG || !PB || !PD || !PF || !PC) return null;
    var demi = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float');
    var carre = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, carre); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var TP = [], perdu = false, MX = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1] || 64, tex = null, TI = null, FB = null;
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); perdu = true; });
    function U(p, n) { return gl.getUniformLocation(p, n); }
    function cible(w, h) { var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (demi) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { f: f, t: t, w: w, h: h }; }
    function cibles(W, H) { if (FB && FB.W === W && FB.H === H) return; if (FB) [FB.a, FB.b, FB.c, FB.d].forEach(function (x) { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); });
      var w = Math.max(8, W >> 2), h = Math.max(8, H >> 2), w8 = Math.max(4, W >> 3), h8 = Math.max(4, H >> 3); FB = { W: W, H: H, a: cible(W, H), b: cible(w, h), c: cible(w8, h8), d: cible(w8, h8) };
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE && demi) { demi = false; FB = null; cibles(W, H); } }
    function plein(p) { gl.bindBuffer(gl.ARRAY_BUFFER, carre); var l = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    /* le cadre large (ordinateur : les plaques côte à côte) et le cadre en hauteur (téléphone : l'une derrière l'autre, et le point passe de l'une à l'autre) :
       la caméra [x, y, z], ce qu'elle vise, la focale, le glissement vers celui qui parle [caméra, visée] ; les deux plaques [x, z, angle, demi-côté] ; le plan du titre (z) ; où l'on fait le point pour chaque voix (z) ; la largeur du titre */
    var CADRE = { l: { c: [0, .92, 1.72], v: [0, 0, -.1], f: 2.4, g: [.16, .2], p: [[-1.07, 0, 0, 1], [1.07, 0, 0, 1]], zt: -1.03, m: [0, 0], tl: 4.3 }, h: { c: [0, 2.2, 3.3], v: [0, 0, -.3], f: 2.6, g: [0, 0], p: [[0, 1.07, 0, 1], [0, -1.07, 0, 1]], zt: -2.17, m: [.8, -1.0], tl: 3.2 } };
    /* le titre : une toile 2D (rouge : les capitales, vert : l'esperluette, bleu : la ligne du dessus) ; g = { l: sa largeur dans la scène, b: la hauteur de sa ligne de pied (0 à 1 depuis le bas), x: l'abscisse de l'esperluette (−.5 à .5) } */
    function titre(cn, g) {
      if (!tex) tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cn); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var h = g.l * cn.height / cn.width; TI = { w: g.l, h: h, m: h * g.b, x: g.x * g.l, y: g.y == null ? -1 : h * (g.y - g.b), uni: !!g.uni };
    }
    function dessiner(PS, o) {
      if (perdu || gl.isContextLost()) return false;
      var W = cv.width, H = cv.height, asp = W / H, mx = o.mx || 0, my = o.my || 0, a = o.a == null ? 1 : o.a, K = o.cadre || CADRE[asp < 1.15 ? 'h' : 'l'], qui = o.qui || 0, Li = o.L || [1, 1], jour = o.jour ? 1 : 0, i, k;
      cibles(W, H);
      /* la caméra glisse très lentement, comme sur un rail, et se tourne vers celui qui parle ; la souris la déplace ; à l'arrivée de la carte elle s'approche */
      var gl_ = (o.t || 0) * .05, Cx = K.c[0] + qui * K.g[0] + mx * .28 + Math.sin(gl_) * .06, Cy = K.c[1] + (1 - a) * .30 - my * .07, Cz = K.c[2] + (1 - a) * .7;
      var fx = K.v[0] + qui * K.g[1] + mx * .06 - Cx, fy = K.v[1] - Cy, fz = K.v[2] - Cz, fl = Math.sqrt(fx * fx + fy * fy + fz * fz); fx /= fl; fy /= fl; fz /= fl;
      var rx = -fz, rz = fx, rl = Math.sqrt(rx * rx + rz * rz); rx /= rl; rz /= rl; var ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
      var f = o.f || K.f, ap = (o.ap || .04) * (1 + (1 - a) * 1.2);
      /* la mise au point : un peu en avant du milieu des plaques */
      var zm = o.pt == null ? K.m[0] + (K.m[1] - K.m[0]) * (qui + 1) / 2 : o.pt, zf = o.zf || ((K.v[0] + qui * K.g[1] - Cx) * fx + (0 - Cy) * fy + (zm - Cz) * fz) * (1 + (1 - a) * .5);
      gl.bindFramebuffer(gl.FRAMEBUFFER, FB.a.f); gl.viewport(0, 0, W, H); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      function commun(p) { gl.uniform3f(U(p, 'C'), Cx, Cy, Cz); gl.uniform3f(U(p, 'R'), rx, 0, rz); gl.uniform3f(U(p, 'U'), ux, uy, uz); gl.uniform3f(U(p, 'F'), fx, fy, fz); gl.uniform1f(U(p, 'f'), f); gl.uniform1f(U(p, 'asp'), asp); gl.uniform1f(U(p, 'zf'), zf); gl.uniform1f(U(p, 'ap'), ap); gl.uniform1f(U(p, 'H'), H); gl.uniform1f(U(p, 'jour'), jour); }
      var eau = !!o.eau, PQ = eau ? PE : PP; gl.useProgram(PQ); commun(PQ); gl.uniform1f(U(PQ, 'lum'), .2 + .8 * a);
      if (eau) { /* le bassin [demi-largeur, bord du fond, bord de devant] ; les deux voix et le curseur [x, z, force, phase] ; le temps, replié sur un tour complet */
        var D = o.tour || 6.5, om = 2 * PI * Math.round(16.5 * 2 * D / (2 * PI)) / (2 * D), ce = .42, so = o.so || [0, 0, 0], pt = o.ptr;
        if (pt) { var dx = rx * pt[0] * asp / f + ux * pt[1] / f + fx, dy = uy * pt[1] / f + fy, dz = rz * pt[0] * asp / f + uz * pt[1] / f + fz; if (dy < -.01) so = [Cx - dx * Cy / dy, Cz - dz * Cy / dy, pt[2]]; }
        gl.uniform4fv(U(PE, 'P'), [Math.max(Math.abs(K.p[0][0]), Math.abs(K.p[1][0])) + K.p[1][3] + .07, Math.min(K.p[0][1], K.p[1][1]) - K.p[1][3], 4, 0, 0, 0, 0, 0]); gl.uniform1f(U(PE, 't'), ((o.t || 0) % (2 * D) + 2 * D) % (2 * D)); gl.uniform1f(U(PE, 'OM'), om); gl.uniform1f(U(PE, 'KA'), om / ce); gl.uniform1f(U(PE, 'CE'), ce); gl.uniform2f(U(PE, 'D'), D, 0);
        gl.uniform4fv(U(PE, 'S'), [K.p[0][0], K.p[0][1] + .12, o.onde == null ? .0042 : o.onde, 0, K.p[1][0], K.p[1][1] + .12, o.onde == null ? .0042 : o.onde, 1.7, so[0], so[1], so[2] * .003, .6]);
      } else { gl.uniform4fv(U(PP, 'P'), [K.p[0][0], K.p[0][1], K.p[0][2], K.p[0][3], K.p[1][0], K.p[1][1], K.p[1][2], K.p[1][3]]); gl.uniform2fv(U(PP, 'V'), [o.E ? o.E[0] : 0, Li[0], o.E ? o.E[1] : 0, Li[1]]); }
      var PP_ = PP; PP = PQ;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(U(PP, 'T'), 0);
      var ph = Math.atan2(K.c[1] - K.v[1], K.c[2] - K.v[2]); gl.uniform3f(U(PP, 'TN'), 0, Math.sin(ph), Math.cos(ph)); gl.uniform3f(U(PP, 'TU'), 0, Math.cos(ph), -Math.sin(ph));
      if (TI && tex) { gl.uniform4f(U(PP, 'TT'), TI.w, TI.h, TI.m, K.zt); gl.uniform3f(U(PP, 'TG'), TI.uni ? .97 : .5 + .5 * Li[0], TI.uni ? .97 : .5 + .5 * Li[1], TI.x); gl.uniform2f(U(PP, 'TS'), TI.y, TI.y < 0 ? 0 : 1); } else gl.uniform4f(U(PP, 'TT'), 0, 1, 0, K.zt);
      plein(PP); PP = PP_;
      /* les grains, plaque par plaque */
      gl.useProgram(PG); commun(PG); gl.uniform1f(U(PG, 'px'), (o.g || .0034) * H * f / 2.4); gl.uniform1f(U(PG, 't'), o.t || 0); gl.uniform1f(U(PG, 'mxp'), Math.min(MX, H * .16)); gl.uniform3f(U(PG, 'Lu'), .35, .62, -.7);
      gl.enable(gl.BLEND); if (jour) gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_COLOR); else gl.blendFunc(gl.ONE, gl.ONE);
      for (k = 0; !eau && k < PS.length && k < 2; k++) {
        var P = PS[k], N = P.n, T = TP[k]; if (!T || T.n !== N) { T = TP[k] = { n: N, t: new Float32Array(N * 2), pos: gl.createBuffer(), tai: gl.createBuffer() }; P.neuf = true; gl.bindBuffer(gl.ARRAY_BUFFER, T.pos); gl.bufferData(gl.ARRAY_BUFFER, T.t, gl.DYNAMIC_DRAW); }
        if (P.neuf) { P.neuf = false; gl.bindBuffer(gl.ARRAY_BUFFER, T.tai); gl.bufferData(gl.ARRAY_BUFFER, P.T, gl.STATIC_DRAW); }
        for (i = 0; i < N; i++) { T.t[2 * i] = P.X[i]; T.t[2 * i + 1] = P.Y[i]; }
        gl.uniform4f(U(PG, 'P'), K.p[k][0], K.p[k][1], K.p[k][2], K.p[k][3]); gl.uniform1f(U(PG, 'E'), o.E ? o.E[k] : 0); gl.uniform1f(U(PG, 'Li'), Li[k]);
        gl.bindBuffer(gl.ARRAY_BUFFER, T.pos); gl.bufferSubData(gl.ARRAY_BUFFER, 0, T.t); var l = gl.getAttribLocation(PG, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, T.tai); l = gl.getAttribLocation(PG, 'b'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 1, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.POINTS, 0, N);
      }
      gl.disable(gl.BLEND);
      /* le halo : ce qui brille, réduit au quart puis au huitième de la taille, puis trois flous croisés d'un pas exact (un pas plus large dessinerait des fantômes) */
      var kb = jour ? 0 : (o.halo == null ? .7 : o.halo);
      if (kb > 0) {
        gl.viewport(0, 0, FB.b.w, FB.b.h); gl.bindFramebuffer(gl.FRAMEBUFFER, FB.b.f); gl.useProgram(PB); gl.bindTexture(gl.TEXTURE_2D, FB.a.t); gl.uniform1i(U(PB, 'S'), 0); gl.uniform2f(U(PB, 'px'), 1 / W, 1 / H); plein(PB);
        gl.viewport(0, 0, FB.c.w, FB.c.h); gl.bindFramebuffer(gl.FRAMEBUFFER, FB.c.f); gl.useProgram(PD); gl.bindTexture(gl.TEXTURE_2D, FB.b.t); gl.uniform1i(U(PD, 'S'), 0); gl.uniform2f(U(PD, 'px'), 1 / FB.b.w, 1 / FB.b.h); plein(PD);
        gl.useProgram(PF); gl.uniform1i(U(PF, 'S'), 0);
        for (i = 0; i < 3; i++) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, FB.d.f); gl.bindTexture(gl.TEXTURE_2D, FB.c.t); gl.uniform2f(U(PF, 'px'), 1 / FB.c.w, 0); plein(PF);
          gl.bindFramebuffer(gl.FRAMEBUFFER, FB.c.f); gl.bindTexture(gl.TEXTURE_2D, FB.d.t); gl.uniform2f(U(PF, 'px'), 0, 1 / FB.c.h); plein(PF); }
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.useProgram(PC); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, FB.c.t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, FB.a.t);
      gl.uniform1i(U(PC, 'S'), 0); gl.uniform1i(U(PC, 'B'), 1); gl.uniform1f(U(PC, 'jour'), jour); gl.uniform1f(U(PC, 'kb'), kb); plein(PC);
      return true;
    }
    return { dessiner: dessiner, titre: titre, perdu: function () { return perdu; }, cadres: CADRE };
  }
  /* ——— le titre, écrit sur une toile : rouge, les capitales ; vert, les petits mots en italique (« Les », « De », « & ») ; bleu, la petite ligne du dessus.
     u = { nom: [[style, texte], …] sur une ligne ; nom2: [ligne, ligne] sur deux (téléphone ; sans nom2, une seule ligne) ; sur: la ligne du dessus ;
           voix: vrai si les deux moitiés du titre sont les deux voix (chacune s'éclaire à son tour) }, style 'c' capitales ou 'i' italique ——— */
  var CD = "'Libre Caslon Display','EB Garamond','Noto Serif SC','Songti SC',serif", IT = "'EB Garamond','Noto Serif SC',serif", SA = "Outfit,'Noto Sans SC',sans-serif";
  function toile(u, deux) {
    var L = deux && u.nom2 ? u.nom2 : [u.nom], nl = L.length, cn = document.createElement('canvas'), W = cn.width = 2048, x = cn.getContext('2d'), px = nl > 1 ? 280 : 236, ls = .045, esp = .30, k = 1, xe = 0, i;
    function pol(s, p) { return s === 'i' ? 'italic 400 ' + p * .86 + 'px ' + IT : '400 ' + p + 'px ' + CD; }
    function txt(s) { return s[0] === 'i' ? s[1] : s[1].toUpperCase(); }
    function mesure(t, f, e) { x.font = f; var w = 0; for (var i = 0; i < t.length; i++) w += x.measureText(t[i]).width + e; return w - e; }
    function ecrit(t, f, e, x0, y, c) { x.font = f; x.fillStyle = c; for (var i = 0; i < t.length; i++) { x.fillText(t[i], x0, y); x0 += x.measureText(t[i]).width + e; } return x0 - e; }
    function largeur(l, p) { var w = 0; l.forEach(function (s, i) { w += mesure(txt(s), pol(s[0], p), s[0] === 'i' ? 0 : p * ls) + (i ? p * esp : 0); }); return w; }
    for (i = 0; i < nl; i++) k = Math.min(k, W * .955 / largeur(L[i], px));
    px *= k; var H = cn.height = Math.round(px * (nl > 1 ? 2.72 : 2)), yb = H - px * .28, y1 = nl > 1 ? yb - px * 1.08 : null;
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.textBaseline = 'alphabetic';
    L.forEach(function (l, n) {
      var x0 = (W - largeur(l, px)) / 2, y = nl > 1 && !n ? y1 : yb;
      l.forEach(function (s, i) { if (i) x0 += px * esp; var d = x0; x0 = ecrit(txt(s), pol(s[0], px), s[0] === 'i' ? 0 : px * ls, x0, y, s[0] === 'i' ? '#0f0' : '#f00'); if (u.voix && s[0] === 'i' && !xe) xe = (d + x0) / 2 / W - .5; });
    });
    if (u.sur) { var t = u.sur.toUpperCase(), pl = px * .2, wl = mesure(t, '400 ' + pl + 'px ' + SA, pl * .34); if (wl > W * .955) { pl *= W * .955 / wl; wl = W * .955; } ecrit(t, '400 ' + pl + 'px ' + SA, pl * .34, (W - wl) / 2, (nl > 1 ? y1 : yb) - px * 1.06, '#00f'); }
    return { cn: cn, b: 1 - yb / H, x: xe, y: nl > 1 ? 1 - (y1 + px * .14) / H : null, uni: !u.voix };
  }
  /* les places des grains dans un mot : le mot est écrit sur une toile carrée, grande comme la plaque, et n points y sont tirés au sort ; rend leurs écarts au centre du mot
     (x vers la droite, y vers le haut des lettres, en largeurs de plaque). l : la largeur du plus long des deux mots de la paire, qui ont ainsi la même taille */
  function cibles(mot, paire, l, n, graine) {
    var S = 640, cn = document.createElement('canvas'), x = cn.getContext('2d', { willReadFrequently: true }), r = alea(graine), ls = .07, t = mot.toUpperCase(), i, j;
    cn.width = cn.height = S;
    function mesure(t, p) { x.font = '400 ' + p + 'px ' + CD; var w = 0; for (var i = 0; i < t.length; i++) w += x.measureText(t[i]).width + p * ls; return w - p * ls; }
    var p = 200 * S * l / Math.max(mesure(paire[0].toUpperCase(), 200), mesure(paire[1].toUpperCase(), 200)), x0 = (S - mesure(t, p)) / 2;
    x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; x.font = '400 ' + p + 'px ' + CD;
    for (i = 0; i < t.length; i++) { x.fillText(t[i], x0, S / 2 + p * .35); x0 += x.measureText(t[i]).width + p * ls; }
    var d = x.getImageData(0, 0, S, S).data, L = []; for (i = 0; i < S * S; i++) if (d[4 * i + 3] > 30) L.push(i);
    if (!L.length) return null;
    var tx = new Float32Array(n), ty = new Float32Array(n);
    for (i = 0; i < n; i++) { do j = L[(r() * L.length) | 0]; while (d[4 * j + 3] < r() * 255); tx[i] = (j % S + r()) / S - .5; ty[i] = .5 - ((j / S | 0) + r()) / S; }
    return { x: tx, y: ty, aire: L.length };
  }
  /* ——— le film : le déroulé complet d'une carte. film(toile, { matiere: 's' le sable ou 'e' l'eau, jour: 0 ou 1, n: grains par plaque, ecrit: le sable écrit deux mots, trace: le sable trace la voix }) rend
       .titre({ nom, nom2, sur, voix (voir toile), sable: [mot de la première plaque, mot de la seconde] })   écrit le titre et les mots de sable (après le chargement des polices)
       .image(t, { a: arrivée de 0 à 1, mx, my: la souris de −1 à 1, ptr: [x, y, force] le curseur dans l'image, tout: finir la préparation d'un coup, muet: avancer sans dessiner })
     Chaque voix parle à son tour, six secondes et demie. Sans ecrit ni trace, sa plaque change de figure à chaque tour (figures de Chladni).
     ecrit : le sable, d'abord épars, se rassemble en deux mots quand la carte arrive ; le mot de celui qui parle tremble avec sa voix.
     trace : la voix de chacun avance sur sa plaque, un fuseau par syllabe ; celui qui écoute n'a qu'un trait. ——— */
  var FIGS = [[[3, 5, .785], [1, 4, .785], [2, 5, -.785], [1, 2, .785], [4, 5, .785]], [[3, 4, .785], [2, 3, -.785], [1, 5, -.785], [2, 3, .785], [3, 6, -.785]]];
  function ss(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function film(cv, o) {
    var S = scene(cv); if (!S) return null;
    var sable = o.matiere !== 'e', N = o.n || 24000, figures = sable && !o.ecrit && !o.trace, P = !sable ? [] : o.trace ? [ruban({ n: N, g: 5 }), ruban({ n: N, g: 9 })] : [creer({ n: N, A: 1, g: 5 }), creer({ n: N, A: 1, g: 9 })];
    var D = 6.5, rang = [0, 0], vu = [null, null], tp = null, qui = 0, pre = 0, pret = !figures, deux = null, texte = null, ecrits = false, leve = false, i;
    function figure(k) { var f = FIGS[k][rang[k] % FIGS[k].length]; P[k].figure(f[0], f[1], f[2]); }
    if (figures) { figure(0); figure(1); }
    function prepare(n) { for (var i = 0; i < n && pre < 90; i++, pre++) { P[0].pas(.04, pre < 70 ? 1 : .5); P[1].pas(.04, pre < 70 ? 1 : .5); } if (pre >= 90) pret = true; return pret; }
    function titre(u) { texte = u; deux = null; }
    /* où chaque mot de sable se pose, selon le cadre : [x, z dans la scène, largeur du plus long des deux mots]. Le mot est une anamorphose : on l'écrit debout, face à la caméra,
       et chaque grain est posé là où son rayon touche la laque ; vu de la caméra au repos il est donc droit, et il penche dès qu'elle glisse.
       Quelques grains restent épars sur la plaque, d'autres autour des lettres. Sur téléphone, la plaque du fond porte le premier mot : on lit de haut en bas */
    var MOT = { l: [[-.76, .46, 1.26], [.76, .46, 1.26]], h: [[0, 1.12, 1.38], [0, -.97, 1.9]] }, T0 = [];
    function mots(K, d2) {
      var r = alea(77), fy = K.v[1] - K.c[1], fz = K.v[2] - K.c[2], fl = Math.sqrt(fy * fy + fz * fz), uy = -fz / fl, uz = fy / fl, C = [], am = 0, k, j, m, pl, c, qy, t, v;
      /* la place que chaque mot tient à l'écran : sa surface, vue à sa distance */
      for (k = 0; k < 2; k++) { m = MOT[d2 ? 'h' : 'l'][k]; C[k] = cibles(texte.sable[d2 ? 1 - k : k], texte.sable, m[2] / (2 * K.p[k][3]), N, 31 + k); if (C[k]) { C[k].aire /= Math.pow(K.c[1] * -fy + (K.c[2] - m[1]) * -fz, 2); am = Math.max(am, C[k].aire); } }
      for (k = 0; k < 2; k++) {
        m = MOT[d2 ? 'h' : 'l'][k]; pl = K.p[k]; c = C[k];
        if (!c) continue;
        /* le mot qui tient le moins de place à l'écran reçoit moins de grains, pour que les deux aient le même éclat : les grains en trop sont retirés (taille nulle) */
        if (!T0[k]) T0[k] = new Float32Array(P[k].T);
        for (j = 0; j < N; j++) P[k].T[j] = r() < c.aire / am ? T0[k][j] : 0;
        P[k].neuf = true;
        for (j = 0; j < N; j++) {
          qy = c.y[j] * 2 * pl[3] * uy; t = K.c[1] / (K.c[1] - qy);
          c.x[j] = .5 + (K.c[0] + (m[0] + c.x[j] * 2 * pl[3] - K.c[0]) * t - pl[0]) / (2 * pl[3]); c.y[j] = .5 + (K.c[2] + (m[1] + c.y[j] * 2 * pl[3] * uz - K.c[2]) * t - pl[1]) / (2 * pl[3]);
          v = r(); if (v < .04) { c.x[j] = r(); c.y[j] = r(); } else if (v < .13) { c.x[j] += (r() + r() + r() - 1.5) * .03; c.y[j] += (r() + r() + r() - 1.5) * .05; }
          c.x[j] = Math.max(.004, Math.min(.996, c.x[j])); c.y[j] = Math.max(.004, Math.min(.996, c.y[j]));
        }
        P[k].ecrit(c.x, c.y); ecrits = true;
      }
    }
    /* le contour d'une voix : ce qu'elle vient de dire, qui avance sur la plaque (la première voix part du bord gauche, la seconde du bord droit) */
    function contour(k, tau) {
      var g = 1.3 + k * 2.1, d = D - .7;
      return function (x) { var s = tau - (k ? 1 - x : x) / .4; if (s < 0 || s > d) return 0; return .3 * Math.min(1, s / .3) * Math.min(1, (d - s) / .4) * Math.pow(Math.abs(Math.sin(s * 4.9 + g)), 1.15) * (.42 + .58 * (.5 + .5 * Math.sin(s * 1.7 + g * 2.3))); };
    }
    function image(t, q) {
      q = q || {}; if (!pret) prepare(q.tout ? 999 : 6);
      var d2 = cv.width / cv.height < 1.15, K = S.cadres[d2 ? 'h' : 'l'], M = MOT[d2 ? 'h' : 'l'];
      if (texte && deux !== d2) {
        deux = d2; var tt = toile(texte, d2); S.titre(tt.cn, { l: K.tl, b: tt.b, x: tt.x, y: tt.y, uni: tt.uni });
        if (o.ecrit && texte.sable) { mots(K, d2); if (ecrits && q.tout) { P[0].pose(); P[1].pose(); } }
      }
      if (ecrits && !leve && (q.tout || q.a == null || q.a > .5)) leve = true;
      var dt = tp == null ? 0 : t - tp; if (dt < 0 || dt > 1) dt = 0; tp = t;
      var T2 = 2 * D, act = [0, 0], E = [0, 0], ta = [0, 0], tr, n, j;
      for (i = 0; i < 2; i++) { ta[i] = ((t - i * D) % T2 + T2) % T2; act[i] = ss(0, .9, ta[i]) * (1 - ss(D - 1.4, D - .5, ta[i])); E[i] = parole(ta[i], D - .7, 1.3 + i * 2.1);
        tr = Math.floor((t - i * D) / T2); if (tr !== vu[i]) { if (vu[i] != null && figures) { rang[i]++; figure(i); } vu[i] = tr; } }
      if (o.trace) for (i = 0; i < 2; i++) P[i].trace(contour(i, ta[i]), d2 ? .5 : .62);
      else if (sable && pret && dt && (figures || leve)) { n = Math.min(3, Math.ceil(dt / .034)); for (j = 0; j < n; j++) for (i = 0; i < 2; i++) P[i].pas(dt / n, E[i], Math.exp(-ta[i] / .22)); }
      qui += (act[1] - act[0] - qui) * (dt ? 1 - Math.exp(-dt / .9) : 1);
      if (q.muet) return true;
      var l0 = figures ? .34 : .5;
      return S.dessiner(P, { t: t, a: q.a == null ? 1 : q.a, mx: (q.mx || 0) * (o.ecrit ? .45 : 1), my: q.my || 0, qui: figures ? qui : qui * .4, L: [l0 + (1 - l0) * act[0], l0 + (1 - l0) * act[1]], E: E, jour: o.jour, eau: !sable, tour: D, ptr: q.ptr, g: o.g, ap: o.ap, pt: o.ecrit ? (M[0][1] + M[1][1]) / 2 + (M[1][1] - M[0][1]) * qui * .24 : null });
    }
    return { image: image, titre: titre, pret: function () { return pret; }, perdu: S.perdu };
  }
  window.TAOAVoix = { creer: creer, ruban: ruban, parole: parole, scene: scene, film: film };
})();
