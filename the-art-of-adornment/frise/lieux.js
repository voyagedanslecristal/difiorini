/* The Art of Adornment · la frise : les lieux d'époque, en relief.
   Après 1910, le voyage traverse de vrais lieux : la place Vendôme des joailliers, puis d'autres. Ce ne sont pas des images posées au fond :
   chaque façade est un relief (des arcades, des pilastres, des lucarnes) que l'on longe, sous le ciel et la lumière du grand ciel (grand.js).
   Le relief et sa lumière sont fabriqués par outils/ (Blender) : d/l-<nom>.bin (les formes), d/l-<nom>o.webp (l'ombre claire, ciel et reflets du sol),
   d/l-<nom>s.webp (le soleil). La place Vendôme est construite d'après les photographies d'Olympe Aguado (1855, Metropolitan Museum of Art 752084)
   et de Franck (1871, Metropolitan Museum of Art 269671), domaine public.
   New York (1947) est une ville entière : ses volumes et sa lumière sont cuits (l-newyork.bin, l-newyorkv.webp : ciel, soleil, rebond ; l-newyorkg.webp : l'ombre des tours sur le sable) ;
   ses milliers de fenêtres (piliers, allèges, vitres en creux, stores, reflets, lampes du soir) sont calculées à l'affichage, nettes à toute distance.
   À l'essai : ?li=1. */
(function () {
  'use strict';
  var m = /[?&]li=(\d)/.exec(location.search); if (!window.ZGRAND || !(m && +m[1])) return;
  var PET = Math.min(screen.width, innerWidth) <= 760, K = 1.05;
  /* n : le module ; z0, z1 : où commence et finit le lieu ; M : mètres par unité de voyage ; a : distance des façades de droite et de gauche à l'axe (unités) ;
     H : hauteur qui porte ombre (mètres) ; S : vers le soleil (droite, haut, devant) */
  /* br : le lieu sort de la brume entre ces deux z ; pi : ce qui se dresse sur la place : module, écart à l'axe, z ; la : les candélabres le long des trottoirs, tous les la mètres */
  /* ty 'v' : une ville d'un seul tenant ; de, a_ : entre quels z elle est là ; op : elle se lève (deux z) et s'efface (deux z) ; bm : sa brume, d'abord épaisse, puis légère, puis de nouveau épaisse */
  var LIEUX = [{ n: 'vendome', z0: 150.6, z1: 159.7, br: [146.6, 149.6], M: 12.6, a: PET ? [1.2, 2.1] : [1.5, 2.75], H: 19.5, S: PET ? [-.62, .7, 1] : [-.8, .66, 1], pi: [['colonne', PET ? -.74 : -1.12, 155.6]], la: 23.4 },
    { n: 'newyork', ty: 'v', z0: 160.2, z1: 168.2, av: 4.4, M: 120, S: [-.8, .85, 1], op: [155.4, 156.8, 166.3, 167], bm: [155.8, 159.4, 165.2, 166.8], g: [-220, 1560, -330, 330] },
    { n: 'louvre', z0: 168, z1: 187, op: [164.8, 165.4, 999, 1000], br: [165, 167.4], av: 4.4, M: 12.6, a: PET ? [1.36, 1.36] : [1.8, 1.8], nuit: [165.6, 168.6], la: 29.4, tr: 4.9, fo: ['sully', 187.6, 49] }];
  var VS = 'attribute vec4 aP;attribute vec2 aU;uniform vec3 uB,uT;uniform vec4 uC,uX;uniform vec2 uR,uO,uCo;uniform vec3 uN;varying vec2 vU;varying vec4 vL;varying vec3 vV;varying float vM;' +
    'void main(){vec3 l=uB+aP.xyz*uT;vec2 w=uO+l.x*uX.xy+l.y*uX.zw;float D=w.y,Y=l.z*uN.z-uC.z;vU=vec2(aU.x,1.-aU.y);vM=aP.w;vL=vec4(uCo.x*l.x+uCo.y,l.y,l.z,l.x);vV=vec3(w.x,Y,D);' +
    ' gl_Position=vec4((2.*uC.x/uR.x-1.)*D+2.*w.x*uC.w/uR.x,(1.-2.*uC.y/uR.y)*D+2.*Y*uC.w/uR.y,(40.1*D-8.)/39.9,D);}';
  var FS = 'precision highp float;uniform sampler2D uI,uJ;uniform vec3 cA,cS,cB,cH,cM,cZ,cE;uniform vec4 uL;uniform vec3 uN;uniform vec3 uQ;uniform vec2 uV;varying vec2 vU;varying vec4 vL;varying vec3 vV;varying float vM;' +
    'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' +
    'vec3 ciel(vec3 r){float e=max(r.y,0.)/max(length(r.xz),.05);vec3 c=mix(mix(cM,cH,exp(-e*9.5)),cZ,pow(1.-exp(-e*5.),1.7));return mix(c,cB,exp(-e*26.));}' +
    'void main(){if(vL.x<-vL.y-.03||vL.w>uN.y||(uQ.z<-.5&&uN.y>9.&&vL.x<.8&&vL.y>-.5&&vL.z>8.42&&vL.z<11.6))discard;float ma=mod(vM+.5,16.);float fe=floor((vM+.5)/16.);' +
    ' vec3 o=pow(texture2D(uI,vU).rgb,vec3(2.2)),s=pow(texture2D(uJ,vU).rgb,vec3(2.2))*1.6;vec3 c=o*cA+s*cS*uL.x;' +
    ' vec3 v=normalize(vV);if(ma>4.&&ma<5.){float g=h1(vec2(fe,uL.y)),f=1.-abs(dot(v,uQ));vec3 r=reflect(v,uQ);r.y+=(g-.5)*.10;r.z=abs(r.z);vec3 q=pow(ciel(r),vec3(2.2));c=mix(c,q*(.55+.45*g),.12+.6*f*f*f);}' +
    ' if(fe>0.&&uN.x>0.){float g=h1(vec2(fe+3.7,uL.y*1.7+2.1));float on=smoothstep(0.,.08,uN.x-g);c+=on*vec3(1.,.62,.27)*(ma<5.?.55:.95)*(.55+.45*h1(vec2(fe,uL.y+9.)));}' +
    ' float f=1.-exp(-pow(vV.z*uL.z,1.35));vec3 b=mix(ciel(v),mix(cB,cE,1.-exp(-7.35/vV.z)),exp(-max(vL.z,0.)*.55));' +
    ' c=pow(max(c*uL.w,0.),vec3(1./2.2));c=c/(1.+max(c-.82,0.)*.55);gl_FragColor=vec4(mix(c,b,f),uV.x*(1.-uV.y*smoothstep(.5,.97,f)));}';
  /* la ville : par matière, travée, étage, pilier, grand pilier (mètres) ; creux de l'allège, creux de la vitre, hauteur d'allège, un grand pilier toutes les k travées ; mur ; allège */
  var NS = 12, S1 = [2.9,3.7,9,9,2.9,3.7,1.05,1.9,2.9,3.7,1.55,1.55,2.9,3.6,0.9,1.7,1.45,3.7,0.14,0.34,5.8,5.5,1.5,1.5,1.6,6,0.35,0.35,2.9,3.7,9,9,0.34,9,0.3,0.3,1.45,9,0.22,0.22,0.82,2.6,0.52,0.52,2.9,3.6,1.6,1.6],
    S2 = [0,0,9,1,0.5,0.85,1.45,3,0,0.3,1.7,1,0.16,0.45,1.4,4,0.05,0.12,1.3,4,0.55,1.1,0.9,1,0.2,0.2,6,1,0,0,9,1,0.05,0.05,9,1,0.12,0.12,9,1,0.22,0.22,2.6,1,0,0.3,1.7,1],
    S3 = [0.76,0.67,0.53,0.76,0.67,0.53,0.6,0.435,0.3,0.8,0.75,0.66,0.58,0.61,0.6,0.72,0.63,0.5,0.6,0.63,0.66,0.4,0.36,0.31,0.36,0.25,0.165,0.4,0.58,0.51,0.76,0.67,0.53,0.46,0.275,0.2],
    S4 = [0.7,0.6,0.5,0.4,0.35,0.29,0.6,0.435,0.3,0.62,0.56,0.47,0.115,0.185,0.185,0.13,0.1,0.07,0.46,0.49,0.53,0.4,0.36,0.3,0.1,0.07,0.05,0.31,0.47,0.41,0.62,0.545,0.43,0.46,0.275,0.2];
  var VV = 'attribute vec4 aP;attribute vec2 aU,aF;uniform vec3 uB,uT;uniform vec4 uC;uniform vec2 uR,uO,uN;uniform vec4 uS1[' + NS + '],uS2[' + NS + '];uniform vec3 uS3[' + NS + '],uS4[' + NS + '];varying vec4 vU,vV,pA,pB,cW,cT;' +
    'void main(){vec3 l=uB+aP.xyz*uT;float w=aP.w+.5,id=floor(w/128.);w-=id*128.;float o=floor(w/16.);int s=int(w-o*16.);float X=-l.y*uN.y+uO.x,D=l.x*uN.y+uO.y,Y=l.z*uN.y-uC.z;' +
    ' vU=vec4(aU.x,1.-aU.y,aF*1023.984);vV=vec4(vec3(X,Y,D)*uN.x,o);pA=uS1[s];pB=uS2[s];cW=vec4(uS3[s],id);cT=vec4(uS4[s],float(s));' +
    ' gl_Position=vec4((2.*uC.x/uR.x-1.)*D+2.*X*uC.w/uR.x,(1.-2.*uC.y/uR.y)*D+2.*Y*uC.w/uR.y,(40.1*D-8.)/39.9,D);}';
  /* chaque mur a trois plans : les piliers, les allèges un peu en retrait, les vitres plus en retrait. cr : la part d'un pixel couverte par un motif qui se répète, calculée exactement : jamais de scintillement */
  var FV = 'precision highp float;uniform sampler2D uI,uG;uniform vec3 cB,cH,cM,cZ,cS,cA,cF,cE,uS;uniform vec4 uL,uL2;uniform vec2 uV;varying vec4 vU,vV,pA,pB,cW,cT;' +
    'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' +
    'float I(float x,float w){return floor(x)*w+min(fract(x),w);}float cr(float x,float a,float b,float f){float w=clamp(b-a,0.,1.);x-=a;return clamp((I(x+f*.5,w)-I(x-f*.5,w))/f,0.,1.);}' +
    'float pil(float x,float e,float g,float f){float a=min(0.,min(-e,-e-g)),b=max(0.,max(-e,-e-g)),h=.5*pA.z/pA.x,H=.5*pA.w/(pA.x*pB.w),K=pB.w;return max(cr(x,a-h,b+h,f),cr(x/K,a/K-H,b/K+H,f/K));}' +
    'float alg(float y,float e,float g,float h,float f){return cr(y,min(0.,min(-e,-e-g)),h+max(0.,max(-e,-e-g)),f);}' +
    'vec3 ciel(float e){e=max(e,0.);vec3 c=mix(mix(cM,cH,exp(-e*9.5)),cZ,pow(1.-exp(-e*5.),1.7));return mix(c,cB,exp(-e*26.));}' +
    'void main(){float o=floor(vV.w+.5),st=floor(cT.w+.5),id=cW.w;vec3 V=vV.xyz;float D=max(V.z,.01),px=D/uL.z,nu=uL.y;vec3 li=texture2D(uI,vU.xy).rgb;li*=li;' +
    ' vec3 am=cA*(li.r+li.b*vec3(.72,.60,.46)),so=cS*li.g*uL.w,W=cW.rgb,c;' +
    ' float s1=texture2D(uG,vec2(vU.z*.017+id*.37,vU.w*.0031+id*.11)).r,s2=texture2D(uG,vU.zw*vec2(.031,.027)+id*.21).r;' +
    ' vec3 te=(1.+(s1-.5)*.6+(s2-.5)*.35)*mix(vec3(.94,.98,1.04),vec3(1.06,1.,.92),h1(vec2(id,3.)))*(.86+.24*h1(vec2(id,7.)));W*=te;' +
    ' if(o<3.5){float T=pA.x,E=pA.y,hs=pB.z/E,n,t,Sn,St;vec2 TE=vec2(T,E),q=vU.zw/TE,f;' +
    '  if(o<1.5){float g=o<.5?1.:-1.;n=D;t=V.x*g;f=vec2(px);Sn=-uS.z;St=uS.x*g;}else{n=max(abs(V.x),.5);t=D;f=vec2(px*max(1.,D/n),px*(1.+abs(V.y)/n));Sn=o<2.5?-uS.x:uS.x;St=uS.z;}' +
    '  f=max(f/TE,vec2(.004));vec2 k=vec2(t,V.y)/n,s=Sn>.02?vec2(St,uS.y)/Sn:vec2(0.),ks=k*pB.x/TE,kg=k*pB.y/TE,ss=s*pB.x/TE,sg=s*pB.y/TE,kd=kg-ks,sd=sg-ss;' +
    '  float P0=pil(q.x,0.,0.,f.x),Ps=pil(q.x,ks.x,0.,f.x),Pg=pil(q.x,kg.x,0.,f.x),Vs=cr(q.y,-ks.y,hs-ks.y,f.y),Vx=alg(q.y+ks.y,kd.y,0.,hs,f.y);' +
    '  float Ls=Sn>.02?(1.-pil(q.x,ks.x,ss.x,f.x))/max(1.-Ps,.02):0.,Lg=Sn>.02?(1.-pil(q.x,kg.x,sg.x,f.x))/max(1.-Pg,.02)*(1.-alg(q.y+ks.y,kd.y,sd.y,hs,f.y))/max(1.-Vx,.02):0.;' +
    '  if(st>.5&&st<1.5)W*=1.-.16*cr(vU.w/.92,-.03,.03,f.y*E/.92);vec3 A=cT.rgb*te,cs=W*am*.66,ca=A*(am*(pB.x>.01?.84:1.)+so*min(Ls,1.)),cv=A*(V.y>0.?am*.42:am+so*.6),cg;' +
    '  if(pB.x<.01)ca*=1.+.22*cr(q.y,hs-.055,hs,f.y);' +                                              // un appui de pierre claire sous chaque fenêtre de brique
    '  vec2 ce=floor(q+kg);float lo=smoothstep(.3,1.,max(f.x,f.y)),h=h1(ce+id*vec2(3.1,7.7)),g=mix(h1(ce.yx+id*vec2(5.3,1.9)),.5,lo),w=(fract(q.y+kg.y)-hs)/(1.-hs),fw=max(f.y/(1.-hs),.02);' +
    '  float sr=mix(h<.22?0.:smoothstep(-fw,fw,w-1.+h*.66),.30,lo);bool ve=st>3.5&&st<4.5,bo=st>4.5&&st<5.5;' +
    '  cg=mix(ve?vec3(.022,.052,.056):vec3(.026,.029,.036),bo?vec3(.10,.08,.06):ve?vec3(.27,.29,.27):vec3(.47,.42,.33),ve?sr*.6:sr)*(am*.78+so*min(Lg,1.)*.8);' +
    '  if(!ve){float m=max(cr(q.y+kg.y,hs+(1.-hs)*.5-.014,hs+(1.-hs)*.5+.014,f.y),cr(q.x+kg.x,.487,.513,f.x));cg=mix(cg,vec3(.30,.27,.21)*am,m*.85);}' +
    '  float e=V.y/length(o<1.5?V.xz:V.xz)+(g-.5)*.17,F=.07+.62*pow(1.-n/length(V),3.);vec3 rf=mix(vec3(.40,.34,.27)*cA*.30,pow(ciel(e),vec3(2.2)),smoothstep(.06,.46,e));cg=mix(cg,rf,F*(.7+.6*g)*(ve?1.5:1.));' +
    '  float on=bo?smoothstep(.02,.3,nu)*.9:mix(step(h1(ce*1.7+id+5.),nu*.6),nu*.6,lo);cg+=on*vec3(1.,.60,.26)*(.28+.95*g*g)*(bo?1.1:1.);' +
    '  c=P0*W*(am+so)+(1.-Vx)*((Pg-P0)*cs+(1.-Pg)*cg)+Vs*((Ps-P0)*cs+(1.-Ps)*ca)+(Vx-Vs)*((Ps-P0)*cs+(1.-Ps)*cv);}' +
    ' else{float P=pA.z<pA.x?cr(vU.z/pA.x,-.5*pA.z/pA.x,.5*pA.z/pA.x,max(px*1.5/pA.x,.004)):1.;c=mix(cT.rgb*te,W,P)*(am+so);if(st>5.5&&st<6.5){float e=.35+.3*s1;c=c*.72+pow(ciel(e),vec3(2.2))*.22;}}' +
    ' float zz=max(V.y+uL2.x,0.),sa=(1.-smoothstep(.3,1.,zz/(1.2+5.*max(0.,texture2D(uG,vec2(vU.z*.009+id*.17,.3)).r-.36)*2.2)))*step(o,3.5);c=mix(c,cF*(li.r*.55+li.b*.35+li.g*uL.w*.9)*1.25,sa);' +
    ' float fo=1.-exp(-pow(D*uL.x,1.35)*(1.+uL2.y*exp(-zz/26.)));vec3 b=ciel(max(V.y,0.)/D);b=mix(b,mix(cB,cE,1.-exp(-7.35*uL2.z/D)),exp(-zz/10.));' +
    ' c=pow(max(c,0.),vec3(1./2.2));c=c/(1.+max(c-.82,0.)*.55);gl_FragColor=vec4(mix(c,b,fo),uV.x*(1.-uV.y*smoothstep(.5,.97,fo)));}';
  /* un bâtiment lointain, toujours vu de face (R : lumière du ciel, V : ses lampes, B : ses fenêtres, A : son contour), et le halo d'une lampe */
  var VC = 'attribute vec4 aP;uniform vec4 uC,uO;uniform vec2 uR,uE;varying vec2 q;varying vec3 vV;void main(){vec2 p=aP.xy;q=p;float D=uO.z,X=uO.x+(p.x-.5)*uE.x,Y=uO.y+(p.y-uO.w)*uE.y;vV=vec3(X,Y,D);' +
    ' gl_Position=vec4((2.*uC.x/uR.x-1.)*D+2.*X*uC.w/uR.x,(1.-2.*uC.y/uR.y)*D+2.*Y*uC.w/uR.y,(40.1*D-8.)/39.9,D);}';
  var FC = 'precision highp float;uniform sampler2D uI;uniform vec3 cA,cS,cB,cH,cM,cZ;uniform vec4 uL;varying vec2 q;varying vec3 vV;' +
    'vec3 ciel(float e){e=max(e,0.);vec3 c=mix(mix(cM,cH,exp(-e*9.5)),cZ,pow(1.-exp(-e*5.),1.7));return mix(c,cB,exp(-e*26.));}' +
    'void main(){if(uL.x>.5){vec2 d=(q-.5)*2.;float r=dot(d,d),g=max(0.,exp(-r*5.)-.0067);gl_FragColor=vec4(cS*(g*.55+.9*exp(-r*70.))*uL.w,0.);return;}' +
    ' vec4 t=texture2D(uI,vec2(q.x,1.-q.y));t.rgb/=max(t.a,.02);t.rgb*=t.rgb;vec3 c=t.r*cA+t.g*cS*1.5+t.b*vec3(1.,.62,.27)*uL.y;float f=1.-exp(-pow(vV.z*uL.z,1.35));vec3 b=ciel(max(vV.y,0.)/vV.z);c=pow(max(c,0.),vec3(1./2.2));c=c/(1.+max(c-.82,0.)*.55);gl_FragColor=vec4(mix(c,b,f),1.)*t.a*uL.w*(1.-smoothstep(.5,.97,f));}';
  var P = null, U = {}, P2 = null, U2 = {}, P3 = null, U3 = {}, CAR = null, MOD = {};
  function sh(gl, t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { if (window.console) console.warn('frise, lieux :', gl.getShaderInfoLog(o)); return null; } return o; }
  function prog(gl, vs, fs, at, un, U) {
    var v = sh(gl, gl.VERTEX_SHADER, vs), f = sh(gl, gl.FRAGMENT_SHADER, fs), p; if (!v || !f) return null;
    p = gl.createProgram(); gl.attachShader(p, v); gl.attachShader(p, f); at.forEach(function (n, i) { gl.bindAttribLocation(p, i + 1, n); }); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { if (window.console) console.warn('frise, lieux :', gl.getProgramInfoLog(p)); return null; }
    un.forEach(function (n) { U[n] = gl.getUniformLocation(p, n); }); return p;
  }
  function init(gl) {
    P = prog(gl, VS, FS, ['aP', 'aU'], ['uB', 'uT', 'uC', 'uX', 'uR', 'uO', 'uCo', 'uI', 'uJ', 'cE', 'cA', 'cS', 'cB', 'cH', 'cM', 'cZ', 'uL', 'uN', 'uQ', 'uV'], U);
    P2 = prog(gl, VV, FV, ['aP', 'aU', 'aF'], ['uB', 'uT', 'uC', 'uR', 'uO', 'uN', 'uI', 'uG', 'cA', 'cF', 'cE', 'cS', 'cB', 'cH', 'cM', 'cZ', 'uS', 'uL', 'uL2', 'uV', 'uS1[0]', 'uS2[0]', 'uS3[0]', 'uS4[0]'], U2);
    P3 = prog(gl, VC, FC, ['aP'], ['uC', 'uO', 'uR', 'uE', 'uI', 'cA', 'cS', 'cB', 'cH', 'cM', 'cZ', 'uL'], U3); CAR = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, CAR); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  }
  function image(gl, src, cb, al) {
    var t = gl.createTexture(), im = new Image(); im.onload = function () {
      gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!al); gl.texImage2D(gl.TEXTURE_2D, 0, al ? gl.RGBA : gl.RGB, al ? gl.RGBA : gl.RGB, gl.UNSIGNED_BYTE, im); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); cb();
    }; im.src = src; return t;
  }
  function charge(gl, n) {
    if (MOD[n]) return MOD[n]; var q = MOD[n] = { ok: 0 }, p = PET ? '-p' : '', x = new XMLHttpRequest(); x.open('GET', 'd/l-' + n + '.bin?v=1'); x.responseType = 'arraybuffer';
    x.onload = function () {
      var b = x.response; if (!b || b.byteLength < 40) return; var e = new Uint32Array(b, 0, 4), f = new Float32Array(b, 16, 6), nv = e[1], ni = e[2]; q.n0 = e[3]; q.b = [f[0], f[1], f[2]]; q.t = [(f[3] - f[0]) / 32767, (f[4] - f[1]) / 32767, (f[5] - f[2]) / 32767]; q.ni = ni;
      q.vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q.vb); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(b, 40, nv * 12), gl.STATIC_DRAW); q.ou = nv * 8;
      q.ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, q.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(b, 40 + nv * 12, ni * 2), gl.STATIC_DRAW); q.ok++;
    }; x.send(); q.o = image(gl, 'd/l-' + n + 'o' + p + '.webp?v=1', function () { q.ok++; }); q.s = image(gl, 'd/l-' + n + 's' + p + '.webp?v=1', function () { q.ok++; }); return q;
  }
  function chargeV(gl, l) {
    var n = l.n; if (MOD[n]) return MOD[n]; var q = MOD[n] = { ok: 0 }, p = PET ? '-p' : '', x = new XMLHttpRequest(); x.open('GET', 'd/l-' + n + '.bin?v=1'); x.responseType = 'arraybuffer';
    x.onload = function () {
      var b = x.response; if (!b || b.byteLength < 40) return; var e = new Uint32Array(b, 0, 4), f = new Float32Array(b, 16, 6), nv = e[1]; q.ni = e[2]; q.b = [f[0], f[1], f[2]]; q.t = [(f[3] - f[0]) / 32767, (f[4] - f[1]) / 32767, (f[5] - f[2]) / 32767];
      q.vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q.vb); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(b, 40, nv * 16), gl.STATIC_DRAW); q.ou = nv * 8; q.of = nv * 12;
      q.ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, q.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(b, 40 + nv * 16, q.ni * 2), gl.STATIC_DRAW); q.ok++;
    }; x.send(); q.o = image(gl, 'd/l-' + n + 'v' + p + '.webp?v=1', function () { q.ok++; }); q.g = image(gl, 'd/l-' + n + 'g' + p + '.webp?v=1', function () { q.ok++; }); return q;
  }
  var LONG = { vendome: 7.8, louvre: 9.8 };
  function dou(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function la(l, z) { return l.op ? z > l.op[0] && z < l.op[3] : z > l.z0 - 11 && z < l.z1 + .2; }
  function force(l, z) { return l.op ? dou(l.op[0], l.op[1], z) * (1 - dou(l.op[2], l.op[3], z)) : 1; }
  function c3(gl, u, c, g, f) { gl.uniform3f(u, g ? Math.pow(c[0] / 255, 2.2) * f : c[0] / 255, g ? Math.pow(c[1] / 255, 2.2) * f : c[1] / 255, g ? Math.pow(c[2] / 255, 2.2) * f : c[2] / 255); }
  /* pour le sol (grand.js) : les deux blocs, le soleil et la hauteur qui porte ombre ; pour une ville, l'image de son sol */
  function sol(z) {
    var r = null; LIEUX.forEach(function (l) {
      if (!la(l, z)) return; var q = MOD[l.n]; if (!q || q.ok < 3) return; r = r || { l: new Float32Array(16) };
      if (l.ty) { var g = l.g, d = l.z0 - z + K, M = l.M; r.g = q.g; r.r = [M / (g[1] - g[0]), (-d * M - g[0]) / (g[1] - g[0]), M / (g[3] - g[2]), g[3] / (g[3] - g[2])]; r.f = force(l, z); r.d = brume(l, z)[0]; return; }
      var i = 0; r.a = l.a; r.z0 = l.z0 - z + K; r.z1 = l.z1 - z + K; r.h = l.nuit ? .0001 : l.H / l.M; r.S = l.S || [-.8, .66, 1]; if (l.nuit) r.w = [dou(l.nuit[0], l.nuit[1], z) * force(l, z), l.tr / l.M, l.z0 - z + K + l.tr / l.M / 2]; r.br = brume(l, z)[0] + (1 - force(l, z)) * 3; r.k = 1 / l.M; r.c = l.pi && MOD[l.pi[0][0]] && MOD[l.pi[0][0]].ok > 2 ? [l.pi[0][1], l.pi[0][2] - z + K, 43 / l.M, 1 / l.M] : null;
      if (l.la) lampes(l, z, function (x, d) { if (i < 8 && d < 5.5) { r.l[i * 2] = x; r.l[i++ * 2 + 1] = d; } });
    }); return r;
  }
  function lampes(l, z, f) { var p = l.la / l.M, i, d, n = Math.floor((l.z1 - l.z0) / p); for (i = 0; i <= n; i++) { d = l.z0 + (i + .35) * p - z + K; if (d > .1) { f(l.a[0] - 3.4 / l.M, d); f(-l.a[1] + 3.4 / l.M, d + .3 * p); } } }
  /* une place : des modules répétés le long de deux rangs de façades */
  function place(gl, o, L, l) {
    var q = charge(gl, l.n); if (q.ok < 3) return null;
    var D = o.D, k = 1 / l.M, G = LONG[l.n] * k, z0 = l.z0 - o.z + K, z1 = l.z1 - o.z + K, F = K * o.H * D, i, n = Math.ceil((l.z1 - l.z0) / G), nu = l.nuit ? .6 * dou(l.nuit[0], l.nuit[1], o.z) : L[11] || 0, base = q, ln = l.nuit ? dou(l.nuit[0], l.nuit[1], o.z) : 0;
    function prend(m) {                                     // un module : ses formes, ses deux images
      q = m; gl.bindBuffer(gl.ARRAY_BUFFER, q.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, q.ib); gl.vertexAttribPointer(1, 4, gl.SHORT, false, 8, 0); gl.vertexAttribPointer(2, 2, gl.UNSIGNED_SHORT, true, 4, q.ou);
      gl.uniform3f(U.uB, q.b[0], q.b[1], q.b[2]); gl.uniform3f(U.uT, q.t[0], q.t[1], q.t[2]); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, q.o); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, q.s);
    }
    function mod(ox, oz, dx, dz, ex, ez, cs, co, so, id, nx, nz, loin) {   // loin : de loin, on ne dessine que les grandes faces
      gl.uniform2f(U.uO, ox, oz); gl.uniform4f(U.uX, dx, dz, ex, ez); gl.uniform2f(U.uCo, cs, co); gl.uniform4f(U.uL, so, id, dens, 1.); gl.uniform3f(U.uQ, nx, 0, nz); gl.drawElements(gl.TRIANGLES, loin ? q.n0 : q.ni, gl.UNSIGNED_SHORT, 0);
    }
    var dens = brume(l, o.z)[0], aR = l.a[0], aL = l.a[1], Gm = LONG[l.n], bord = o.W * .5 * D / F;
    return function (al, vo) {
      gl.useProgram(P); gl.uniform2f(U.uV, al, vo); if (/[?&]cu=1/.test(location.search)) { gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(gl.CCW); }
      gl.uniform2f(U.uR, o.w, o.h); gl.uniform4f(U.uC, o.W * .5 * D, o.H * o.cm[0] * D, o.cm[1], F); gl.uniform1i(U.uI, 0); gl.uniform1i(U.uJ, 1);
      c3(gl, U.cA, L[2], 1, l.nuit ? 1.7 : 1.5); if (l.nuit) gl.uniform3f(U.cS, 1.34 * ln, 1.62 * ln, 2.0 * ln); else c3(gl, U.cS, L[5], 1, 2.3); c3(gl, U.cB, L[4]); c3(gl, U.cH, L[3]); c3(gl, U.cM, L[2]); c3(gl, U.cZ, L[1]); gl.uniform3f(U.uN, nu, Gm + .002, k); c3(gl, U.cE, L[7]);
      prend(base);
      for (i = -1; i < n; i++) {                            // les deux façades que l'on longe, de la plus proche à la plus lointaine
        var zo = z0 + i * G; if (zo + G < .06 || zo > 26) continue;
        if ((zo + G) * bord > aR) mod(aR, zo, 0, k, -k, 0, 1, i * Gm, 1, i + 3, -1, 0, zo > 3.4);
        if ((zo + G) * bord > aL) mod(-aL, zo + G, 0, -k, k, 0, -1, (i + 1) * Gm, l.nuit ? 1 : 0, i + 71, 1, 0, zo > 3.4);
      }
      if (z0 > .06) for (i = -1; i < 16; i++) {              // et leurs retours d'angle, face à nous tant qu'on n'est pas entré
        if (aR + i * G < bord * (z0 + .5) + .4) mod(aR + (i + 1) * G, z0, -k, 0, 0, -k, -1, (i + 1) * Gm, l.nuit ? 1 : 0, i + 131, 0, -1, z0 > 3.4);
        if (aL + i * G < bord * (z0 + .5) + .4) mod(-aL - i * G, z0, -k, 0, 0, -k, 1, i * Gm, l.nuit ? 1 : 0, i + 191, 0, -1, z0 > 3.4);
      }
      (l.pi || []).forEach(function (e, j) { var m = charge(gl, e[0]), d = e[2] - o.z + K; if (m.ok < 3 || d < -.3) return; prend(m); mod(e[1], d, 0, k, -k, 0, 0, 99, 1, 401 + j, 0, -1); });
      if (l.la) { var m = charge(gl, 'lampe'); if (m.ok > 2) { prend(m); lampes(l, o.z, function (x, d) { if (d < 12) mod(x, d, 0, k, -k, 0, 0, 99, 1, 501, 0, -1); }); } }
      gl.disable(gl.CULL_FACE);
    };
  }
  /* une ville : un seul maillage, en place */
  function ville(gl, o, L, l) {
    var q = chargeV(gl, l); if (q.ok < 3 || !P2) return null; var D = o.D, F = K * o.H * D, de = brume(l, o.z)[0], S = l.S, n = Math.sqrt(S[0] * S[0] + S[1] * S[1] + S[2] * S[2]), ey = o.cm[1] * l.M;
    return function (al, vo) {
      gl.useProgram(P2); gl.uniform2f(U2.uV, al, vo); gl.enableVertexAttribArray(3); gl.bindBuffer(gl.ARRAY_BUFFER, q.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, q.ib); gl.vertexAttribPointer(1, 4, gl.SHORT, false, 8, 0); gl.vertexAttribPointer(2, 2, gl.UNSIGNED_SHORT, true, 4, q.ou); gl.vertexAttribPointer(3, 2, gl.UNSIGNED_SHORT, true, 4, q.of);
      gl.uniform3f(U2.uB, q.b[0], q.b[1], q.b[2]); gl.uniform3f(U2.uT, q.t[0], q.t[1], q.t[2]); gl.uniform2f(U2.uR, o.w, o.h); gl.uniform4f(U2.uC, o.W * .5 * D, o.H * o.cm[0] * D, o.cm[1], F); gl.uniform2f(U2.uO, 0, l.z0 - o.z + K); gl.uniform2f(U2.uN, l.M, 1 / l.M);
      c3(gl, U2.cA, L[2], 1, 1.32); c3(gl, U2.cS, L[5], 1, 4.3); c3(gl, U2.cF, L[8], 1, 1); c3(gl, U2.cE, L[7]); c3(gl, U2.cB, L[4]); c3(gl, U2.cH, L[3]); c3(gl, U2.cM, L[2]); c3(gl, U2.cZ, L[1]);
      gl.uniform3f(U2.uS, S[0] / n, S[1] / n, S[2] / n); gl.uniform4f(U2.uL, de / l.M, L[11] || 0, F, 1 - .9 * dou(163.4, 166.6, o.z)); gl.uniform4f(U2.uL2, ey, 1.1, l.M, 0);
      gl.uniform4fv(U2['uS1[0]'], S1); gl.uniform4fv(U2['uS2[0]'], S2); gl.uniform3fv(U2['uS3[0]'], S3); gl.uniform3fv(U2['uS4[0]'], S4);
      gl.uniform1i(U2.uI, 0); gl.uniform1i(U2.uG, 1); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, q.o); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, o.TG);
      gl.drawElements(gl.TRIANGLES, q.ni, gl.UNSIGNED_SHORT, 0); gl.disableVertexAttribArray(3);
    };
  }
  function fond(gl, o, L, l, a) {                           // au bout de la cour : une image de face, posée debout sur le sable
    var n = l.fo[0], q = MOD[n]; if (!q) { q = MOD[n] = { ok: 0 }; q.o = image(gl, 'd/l-' + n + '.webp?v=1', function () { q.ok++; }, 1); } if (!q.ok || !P3) return; var D = o.D, e = l.fo[2] / l.M, z = l.fo[1] - o.z + K, ln = dou(l.nuit[0], l.nuit[1], o.z);
    carte(gl, o, L, l, 0, -o.cm[1], z, 0, e, e, ln); gl.uniform4f(U3.uL, 0, ln * .8, brume(l, o.z)[0], a); c3(gl, U3.cA, L[2], 1, 1.7); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, q.o); gl.uniform1i(U3.uI, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  function carte(gl, o, L, l, x, y, z, py, w, h, ln) {
    var D = o.D; gl.useProgram(P3); gl.bindBuffer(gl.ARRAY_BUFFER, CAR); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0); gl.uniform2f(U3.uR, o.w, o.h); gl.uniform4f(U3.uC, o.W * .5 * D, o.H * o.cm[0] * D, o.cm[1], K * o.H * D); gl.uniform4f(U3.uO, x, y, z, py); gl.uniform2f(U3.uE, w, h);
    c3(gl, U3.cB, L[4]); c3(gl, U3.cH, L[3]); c3(gl, U3.cM, L[2]); c3(gl, U3.cZ, L[1]); gl.uniform3f(U3.cS, 1.42 * ln, .99 * ln, .56 * ln);
  }
  function halos(gl, o, L, l, a) {                          // la lueur des candélabres dans l'air du soir
    if (!P3) return; var ln = dou(l.nuit[0], l.nuit[1], o.z); lampes(l, o.z, function (x, d) { if (d < .3 || d > 16) return; carte(gl, o, L, l, x, 4.05 / l.M - o.cm[1], d, .5, .5, .5, ln); gl.uniform4f(U3.uL, 1, 0, 0, a * ln * Math.exp(-d * (.07 + .6 * (1 - dou(l.br[0], l.br[1], o.z))))); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); });
  }
  function debut(gl) { gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2); }
  function fin(gl) { gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); }
  function brume(l, z) {
    var b = l.bm; if (l.ty) return [.058 + .34 * (1 - dou(b[0], b[1], z)) + .8 * Math.pow(dou(b[2], b[3], z), 2), .058];
    var d = 1 - dou(l.br[0], l.br[1], z); return l.nuit ? [.03 + .9 * Math.pow(d, 2.5), .03] : [.04 + .13 * d, .04];
  }
  function voile(gl, f, a, vo) {                            // d'un seul voile : la profondeur d'abord, puis la couleur ; vo : la brume laisse voir le ciel
    if (a > .996 && !vo) return f(1, 0); gl.colorMask(false, false, false, false); f(1, 0); gl.colorMask(true, true, true, true); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); f(a, vo); gl.disable(gl.BLEND);
  }
  var SUITE = [];
  function dessine(gl, o, L) {                              // avant le ciel et le sol : les lieux déjà pleinement là ; après (suite) : ceux qui se lèvent ou s'effacent
    var n = 0; SUITE.length = 0; if (!P) return 0;
    LIEUX.forEach(function (l) { if (!la(l, o.z)) return; var f = l.ty ? ville(gl, o, L, l) : place(gl, o, L, l), a = force(l, o.z); if (!f || a < .004) return; var d = brume(l, o.z), vo = d[0] > d[1] + .012 ? 1 : 0; if (a < .996 || vo) { SUITE.push([f, a * o.a, vo, l]); return; } if (!n++) debut(gl); voile(gl, f, o.a, 0); });
    if (n) fin(gl); return n;
  }
  function suite(gl, o, L) {                                // du lieu le plus lointain au plus proche : celui que l'on quitte passe toujours devant celui où l'on arrive
    var N = LIEUX.filter(function (l) { return l.nuit && la(l, o.z) && MOD[l.n] && MOD[l.n].ok > 2; }), i, e; if (!SUITE.length && !N.length) return; debut(gl);
    function soir(l) {
      var a = force(l, o.z) * o.a; gl.disableVertexAttribArray(2); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); fond(gl, o, L, l, a); halos(gl, o, L, l, a); gl.depthMask(true); gl.disable(gl.BLEND); gl.enableVertexAttribArray(2);
    }
    N.forEach(function (l) { if (!SUITE.some(function (e) { return e[3] === l; })) soir(l); });
    for (i = SUITE.length - 1; i >= 0; i--) { e = SUITE[i]; voile(gl, e[0], e[1], e[2]); if (N.indexOf(e[3]) >= 0) soir(e[3]); if (i) gl.clear(gl.DEPTH_BUFFER_BIT); }
    fin(gl); gl.disable(gl.DEPTH_TEST);
  }
  window.ZLIEUX = { init: init, ici: function (z) { return LIEUX.some(function (l) { return la(l, z) && force(l, z) > .3 && MOD[l.n] && MOD[l.n].ok > 2; }); }, dessine: dessine, suite: suite, sol: sol, prepare: function (gl, z) { if (P) LIEUX.forEach(function (l) { if (l.op ? z > l.op[0] - (l.av || 3) && z < l.op[3] : la(l, z)) (l.ty ? chargeV(gl, l) : charge(gl, l.n)); }); } };
})();
