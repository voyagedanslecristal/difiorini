/* The Art of Adornment · la carte des entretiens filmés : la voix rendue visible, filmée de très près (entretiens.js charge ce fichier quand la carte approche).
   Le sable : sur une plaque qui vibre, il quitte les endroits qui bougent et se rassemble sur les lignes immobiles. Ce sont les figures de Chladni (1787), le son rendu visible.
   Rien n'est enregistré : les figures sont celles de l'équation d'une plaque carrée, cos(nπx)·cos(mπy) ± cos(mπx)·cos(nπy) ; les nombres m et n disent la hauteur du son.
   L'eau : chaque voix y fait naître des ondes, par bouffées, comme des syllabes.

   window.TAOAVoix.film(toile, { matiere: 's' le sable ou 'e' l'eau, jour: 0 ou 1, n: grains par plaque })   le déroulé complet d'une carte (voir plus bas) ; null sans WebGL2
   window.TAOAVoix.creer({ n: nombre de grains, A: largeur de la plaque en carrés, g: graine })   le sable d'une plaque :
     .figure(m, n, phi)   la figure visée (phi mêle les deux modes jumeaux : 0 ou π/2, un seul ; ±π/4, les figures classiques)
     .pas(dt, E)          fait vivre le sable pendant dt secondes ; E (0 à 1) est la force de la voix : sans voix, le sable ne bouge pas
     .X, .Y, .T, .n       les positions (0 à 1), les tailles et le nombre des grains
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
    function pas(dt, E) {
      if (E <= .001) return; if (dt > .05) dt = .05;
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
    return { figure: figure, pas: pas, n: N, A: A, X: X, Y: Y, T: T };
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
    'void main(){float id=float(gl_VertexID);float r1=h1(id+.5),r2=h1(id*1.37+11.),r3=h1(id*.73+29.),r4=h1(id*2.11+3.);\n' +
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
      var h = g.l * cn.height / cn.width; TI = { w: g.l, h: h, m: h * g.b, x: g.x * g.l, y: g.y == null ? -1 : h * (g.y - g.b) };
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
      if (TI && tex) { gl.uniform4f(U(PP, 'TT'), TI.w, TI.h, TI.m, K.zt); gl.uniform3f(U(PP, 'TG'), .5 + .5 * Li[0], .5 + .5 * Li[1], TI.x); gl.uniform2f(U(PP, 'TS'), TI.y, TI.y < 0 ? 0 : 1); } else gl.uniform4f(U(PP, 'TT'), 0, 1, 0, K.zt);
      plein(PP); PP = PP_;
      /* les grains, plaque par plaque */
      gl.useProgram(PG); commun(PG); gl.uniform1f(U(PG, 'px'), (o.g || .0034) * H * f / 2.4); gl.uniform1f(U(PG, 't'), o.t || 0); gl.uniform1f(U(PG, 'mxp'), Math.min(MX, H * .16)); gl.uniform3f(U(PG, 'Lu'), .35, .62, -.7);
      gl.enable(gl.BLEND); if (jour) gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_COLOR); else gl.blendFunc(gl.ONE, gl.ONE);
      for (k = 0; !eau && k < PS.length && k < 2; k++) {
        var P = PS[k], N = P.n, T = TP[k]; if (!T || T.n !== N) { T = TP[k] = { n: N, t: new Float32Array(N * 2), pos: gl.createBuffer(), tai: gl.createBuffer() }; gl.bindBuffer(gl.ARRAY_BUFFER, T.tai); gl.bufferData(gl.ARRAY_BUFFER, P.T, gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, T.pos); gl.bufferData(gl.ARRAY_BUFFER, T.t, gl.DYNAMIC_DRAW); }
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
  /* ——— le titre, écrit sur une toile : rouge, les deux mots en capitales ; vert, l'esperluette ; bleu, la petite ligne du dessus.
     Sur une ligne (ordinateur) ou sur deux (téléphone : le premier mot, puis « & » et le second). ——— */
  var CD = "'Libre Caslon Display','EB Garamond','Noto Serif SC','Songti SC',serif", IT = "'EB Garamond','Noto Serif SC',serif", SA = "Outfit,'Noto Sans SC',sans-serif";
  function toile(u, deux) {
    var cn = document.createElement('canvas'), W = cn.width = 2048, H = cn.height = deux ? 760 : 400, x = cn.getContext('2d'), a = u.mots[0].toUpperCase(), b = u.mots[1].toUpperCase(), et = u.et || '&', px = deux ? 280 : 200, i;
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.textBaseline = 'alphabetic';
    function f1(p) { return '400 ' + p + 'px ' + CD; } function f2(p) { return 'italic 400 ' + p * .86 + 'px ' + IT; }
    function larg(t, f, ls) { x.font = f; var w = 0; for (var i = 0; i < t.length; i++) w += x.measureText(t[i]).width + ls; return w - ls; }
    function ecrit(t, f, ls, x0, y, c) { x.font = f; x.fillStyle = c; for (var i = 0; i < t.length; i++) { x.fillText(t[i], x0, y); x0 += x.measureText(t[i]).width + ls; } return x0 - ls; }
    var ls = .045, esp = .30, wa = larg(a, f1(px), px * ls), wb = larg(b, f1(px), px * ls), we = larg(et, f2(px), 0), tot = deux ? Math.max(wa, we + px * esp + wb) : wa + wb + we + 2 * px * esp, k = Math.min(1, W * .955 / tot);
    px *= k; wa *= k; wb *= k; we *= k; tot *= k; var yb = H - px * .28, x0, xe, y1 = null;
    if (deux) { y1 = yb - px * 1.08; ecrit(a, f1(px), px * ls, (W - wa) / 2, y1, '#f00'); x0 = (W - (we + px * esp + wb)) / 2; xe = x0 + we / 2; ecrit(et, f2(px), 0, x0, yb, '#0f0'); ecrit(b, f1(px), px * ls, x0 + we + px * esp, yb, '#f00'); }
    else { x0 = (W - tot) / 2; x0 = ecrit(a, f1(px), px * ls, x0, yb, '#f00') + px * esp; xe = x0 + we / 2; ecrit(et, f2(px), 0, x0, yb, '#0f0'); ecrit(b, f1(px), px * ls, x0 + we + px * esp, yb, '#f00'); }
    if (u.sur) { var pl = px * (deux ? .175 : .155), t = u.sur.toUpperCase(), wl = larg(t, '400 ' + pl + 'px ' + SA, pl * .34); ecrit(t, '400 ' + pl + 'px ' + SA, pl * .34, (W - wl) / 2, (deux ? y1 : yb) - px * (deux ? 1.0 : 1.02), '#00f'); }
    return { cn: cn, b: 1 - yb / H, x: xe / W - .5, y: deux ? 1 - (y1 + px * .14) / H : null };
  }
  /* ——— le film : le déroulé complet d'une carte. film(toile, { matiere: 's' le sable ou 'e' l'eau, jour: 0 ou 1, n: grains par plaque }) rend
       .titre({ mots: [a, b], et: '&', sur: 'la ligne du dessus' })   écrit le titre (après le chargement des polices)
       .image(t, { a: arrivée de 0 à 1, mx, my: la souris de −1 à 1, ptr: [x, y, force] le curseur dans l'image, tout: finir la préparation d'un coup, muet: avancer sans dessiner })
     Chaque voix parle à son tour, six secondes et demie ; à chaque tour, sa plaque change de figure. ——— */
  var FIGS = [[[3, 5, .785], [1, 4, .785], [2, 5, -.785], [1, 2, .785], [4, 5, .785]], [[3, 4, .785], [2, 3, -.785], [1, 5, -.785], [2, 3, .785], [3, 6, -.785]]];
  function ss(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function film(cv, o) {
    var S = scene(cv); if (!S) return null;
    var sable = o.matiere !== 'e', P = sable ? [creer({ n: o.n || 24000, A: 1, g: 5 }), creer({ n: o.n || 24000, A: 1, g: 9 })] : [], D = 6.5, rang = [0, 0], vu = [null, null], tp = null, qui = 0, pre = 0, pret = !sable, deux = null, texte = null, i;
    function figure(k) { var f = FIGS[k][rang[k] % FIGS[k].length]; P[k].figure(f[0], f[1], f[2]); }
    if (sable) { figure(0); figure(1); }
    function prepare(n) { for (var i = 0; i < n && pre < 90; i++, pre++) { P[0].pas(.04, pre < 70 ? 1 : .5); P[1].pas(.04, pre < 70 ? 1 : .5); } if (pre >= 90) pret = true; return pret; }
    function titre(u) { texte = u; deux = null; }
    function image(t, q) {
      q = q || {}; if (!pret) prepare(q.tout ? 999 : 6);
      var d2 = cv.width / cv.height < 1.15; if (texte && deux !== d2) { deux = d2; var tt = toile(texte, d2); S.titre(tt.cn, { l: S.cadres[d2 ? 'h' : 'l'].tl, b: tt.b, x: tt.x, y: tt.y }); }
      var dt = tp == null ? 0 : t - tp; if (dt < 0 || dt > 1) dt = 0; tp = t;
      var T2 = 2 * D, act = [0, 0], E = [0, 0], tau, tr, n, j;
      for (i = 0; i < 2; i++) { tau = ((t - i * D) % T2 + T2) % T2; act[i] = ss(0, .9, tau) * (1 - ss(D - 1.4, D - .5, tau)); E[i] = parole(tau, D - .7, 1.3 + i * 2.1);
        tr = Math.floor((t - i * D) / T2); if (tr !== vu[i]) { if (vu[i] != null && sable) { rang[i]++; figure(i); } vu[i] = tr; } }
      if (sable && pret && dt) { n = Math.min(3, Math.ceil(dt / .034)); for (j = 0; j < n; j++) for (i = 0; i < 2; i++) P[i].pas(dt / n, E[i]); }
      qui += (act[1] - act[0] - qui) * (dt ? 1 - Math.exp(-dt / .9) : 1);
      if (q.muet) return true;
      return S.dessiner(P, { t: t, a: q.a == null ? 1 : q.a, mx: q.mx || 0, my: q.my || 0, qui: qui, L: [.34 + .66 * act[0], .34 + .66 * act[1]], E: E, jour: o.jour, eau: !sable, tour: D, ptr: q.ptr, g: o.g, ap: o.ap });
    }
    return { image: image, titre: titre, pret: function () { return pret; }, perdu: S.perdu };
  }
  window.TAOAVoix = { creer: creer, parole: parole, scene: scene, film: film };
})();
