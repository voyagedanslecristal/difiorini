/* La frise · un grand ciel et un vrai sol, après 1910.
   23 décembre : « Il faut pas ajouter des paysages en plus des décors, juste enrichir le sol et le ciel. »
   Aucune toile, aucun paysage : rien que de l'air et de la terre, dans la même perspective que tout le reste (decors.js partage la caméra).
   · le ciel : une lumière qui change avec les années, un voile haut, et des bancs de cumulus en volume, rangés en profondeur.
     Quand on avance dans le temps, chaque banc grandit et passe au-dessus de nous, comme les frises de ciel d'un théâtre ; au repos, le vent les pousse à peine ;
   · le sol : un sable ridé par le vent, ses petits cailloux, ses longues ondulations, et l'ombre des nuages qui passe dessus.
   À l'essai : ?sc=1 (la lumière d'une journée, jusqu'aux étoiles), ?sc=2 (le grand jour, de bout en bout). */
(function () {
  'use strict';
  var m = /[?&]sc=(\d)/.exec(location.search), V = m ? +m[1] : 0; if (!V) return;
  var N = 6, T0 = .02, RR = 1.75, LX = 16, LL = 32, HT = 2, BAS = .52;   // les bancs : combien, la hauteur du plus lointain au-dessus de l'horizon, le rapport d'un banc au suivant ; largeur des bandes, en nuages
  var CALME = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, PET = Math.min(screen.width, innerWidth) <= 760;
  /* La lumière, d'époque en époque : z ; zénith ; milieu du ciel ; horizon ; brume du sol ; soleil sur les nuages ; leur ombre ; sable au loin ; sable devant nous ; soleil [écart, hauteur, éclat], étoiles ; [cumulus, voile, relief, ombres] ; nuit */
  var JOUR = [
    [147.8, [184, 196, 208], [212, 215, 213], [243, 235, 218], [240, 232, 217], [255, 246, 226], [180, 186, 198], [224, 212, 190], [198, 179, 150], [-.62, .13, .5, 0], [1, .5, 1, .3], 0],
    [155, [170, 187, 204], [204, 210, 213], [241, 235, 223], [238, 232, 220], [255, 250, 238], [178, 188, 202], [226, 216, 196], [201, 184, 157], [-.75, .4, .25, 0], [1, .55, .95, .32], 0],
    [159.5, [158, 179, 201], [196, 206, 214], [237, 235, 228], [236, 232, 222], [255, 253, 247], [178, 189, 205], [228, 220, 203], [203, 188, 163], [-.8, .6, .15, 0], [1, .6, .9, .34], 0],
    [163.5, [154, 165, 189], [199, 194, 190], [247, 226, 191], [241, 224, 196], [255, 232, 190], [164, 164, 186], [228, 204, 170], [193, 162, 126], [-.5, .1, .7, 0], [1, .7, 1, .3], 0],
    [166.9, [54, 72, 114], [146, 148, 170], [247, 199, 141], [226, 192, 156], [255, 206, 150], [100, 106, 146], [205, 173, 141], [156, 127, 106], [-.38, .025, .75, .35], [1, .5, 1, .24], .7],
    [169.4, [11, 23, 52], [70, 88, 126], [214, 168, 126], [154, 142, 142], [206, 162, 128], [38, 52, 90], [136, 137, 147], [82, 89, 105], [-.3, -.02, .5, 1], [.9, .12, 1, .1], 1]];
  var CLAIR = [JOUR[0], JOUR[1], JOUR[2],
    [163.5, [168, 180, 198], [204, 205, 203], [244, 232, 208], [240, 229, 208], [255, 243, 219], [170, 176, 192], [228, 210, 180], [203, 178, 140], [-.6, .22, .45, 0], [1, .65, 1, .32], 0],
    [170, [174, 188, 203], [208, 208, 203], [245, 230, 203], [240, 228, 206], [255, 240, 212], [174, 178, 192], [227, 207, 175], [202, 174, 134], [-.5, .12, .6, 0], [.95, .6, 1, .3], 0]];
  var CLE = V === 2 ? CLAIR : JOUR;
  function mel(a, b, t) { return typeof a === 'number' ? a + (b - a) * t : a.map(function (v, i) { return mel(v, b[i], t); }); }
  function lum(z) { var i = 0; if (z <= CLE[0][0]) return CLE[0]; while (i < CLE.length - 1 && z > CLE[i + 1][0]) i++; if (i >= CLE.length - 1) return CLE[i]; var t = (z - CLE[i][0]) / (CLE[i + 1][0] - CLE[i][0]); return mel(CLE[i], CLE[i + 1], t * t * (3 - 2 * t)); }
  function has(n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
  var FS = 'precision highp float;uniform vec2 uR;uniform vec4 uC,uQ,uK,uF[4],uB[6];uniform vec2 uO[6];uniform vec4 uW,uW2,uW3;uniform vec2 uLa[8];uniform float uLk;uniform sampler2D uVm;uniform vec4 uVr;uniform vec4 uVk,uWl;uniform float uZ,uT,uA,uM,uD;uniform sampler2D uG,uS,uV,uN,uL;uniform vec3 cZ,cM,cH,cB,cS,cO,cF,cP;' +
    'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' +
    /* les étoiles : fixes, à l'infini ; peu de brillantes, beaucoup de faibles */
    'float et(vec2 q,float n,float seuil){q*=n;vec2 c=floor(q),f=fract(q);float a=h1(c),b=h1(c+17.3),g=h1(c+41.7);if(g<seuil)return 0.;vec2 d=f-vec2(.2+.6*a,.2+.6*b);float m=pow((g-seuil)/(1.-seuil),5.)*.9+.1;' +
    ' float sc=.8+.2*sin(uT*(1.+2.*a)+b*40.);return m*sc*exp(-dot(d,d)*uC.w*uC.w/(n*n)/(1.1*uD*uD*(1.+m*1.4)));}' +
    /* les lieux en relief (lieux.js) : l'ombre d'un bloc de façades sur le sol ; r : ses bords (x, x, z, z) ; S : hauteur, vers le soleil */
    'float omb(vec2 P,vec4 r,vec4 S){vec2 d=vec2(S.y,S.w),a=(r.xz-P)/d,b=(r.yw-P)/d,mn=min(a,b),mx=max(a,b);float t0=max(max(mn.x,mn.y),0.),t1=min(mx.x,mx.y),T=S.x/S.z;return smoothstep(0.,.14,t1-t0)*smoothstep(-.03-.02*T,.03+.02*T,T-t0);}' +
    'void main(){vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);float F=1.05*uC.w,e=(uC.y-p.y)/F,X=(p.x-uC.x)/F;vec3 c;' +
    ' vec2 ds=vec2(X-uQ.x,e-uQ.y);float d=length(ds*vec2(1.,1.35)),lu=uQ.z*(.62*exp(-d*3.4)+.38*exp(-d*d*22.));' +
    /* ───── le ciel ───── */
    ' float dy=p.y-uC.y,s;if(dy<=2.){float E=max(e,0.);c=mix(mix(cM,cH,exp(-E*9.5)),cZ,pow(1.-exp(-E*5.),1.7));c=mix(c,mix(cH,cS,.7),clamp(lu,0.,.9));' +
    ' if(uQ.w>.01){vec2 r=vec2(X*.86+e*.51,e*.86-X*.51);float bl=exp(-pow((r.y-.16+.05*texture2D(uG,r*.5).r)/.085,2.)),gz=texture2D(uG,r*1.3+.1,1.).r;' +
    '  float n=et(vec2(X,e),30.,.72)*.8+et(vec2(X,e)+3.7,14.,.72)*1.3+et(vec2(X,e)+9.1,58.,.72-.2*bl)*.4;' +
    '  float vv=smoothstep(.03,.24,e)*uQ.w;c+=vec3(1.,.95,.86)*n*vv;c+=vec3(.27,.30,.40)*bl*(.35+.65*smoothstep(.3,.7,gz))*vv*.42;}' +
    ' s=max(e,.01);vec2 v=vec2(X/s,1./s);' +                                           // le voile haut, sur son propre plan : il fuit vers l'horizon et vient avec nous
    ' vec2 vw=v*.052+vec2(uT*.0007,uZ*.011);float vo=texture2D(uV,vw,1.6).r*.6+texture2D(uV,vw*2.3+vec2(.37,.11),1.2).r*.4;' +
    ' vo=smoothstep(.06,.62,vo)*uK.y*smoothstep(.015,.17,e);c=mix(c,mix(cO,cS,.72+.28*smoothstep(.1,.5,vo)),vo*.5);' +
    ' for(int i=0;i<6;i++){vec4 b=uB[i];float y=(e-b.x)/b.y;vec2 uv=vec2(X/b.y+uO[i].x,1.-(y+' + BAS.toFixed(3) + ')/' + (HT + BAS).toFixed(3) + ');' +
    '  vec2 wa=vec2(.05*sin(uv.y*9.+uv.x*1.3+uT*.019)+.02*sin(uv.y*23.+uv.x*3.1-uT*.027),.0035*sin(uv.x*3.7+uT*.017)+.003*sin(uv.x*9.1+uv.y*6.-uT*.023));float dt=texture2D(uV,vec2(uv.x,uv.y*2.52)*.62+vec2(uT*.0011,0.)).g-.5;wa+=dt*vec2(.05,mix(.009,.028,smoothstep(0.,.3,y)));' +   // le nuage se défait et se refait, très lentement
    '  vec2 u2=vec2(uv.x/(i<4?' + LL.toFixed(1) + ':' + LX.toFixed(1) + '),(clamp(uv.y+wa.y,.004,.996)+uO[i].y)*.5);u2.x+=wa.x/(i<4?' + LL.toFixed(1) + ':' + LX.toFixed(1) + ');' +
    '  vec4 n=i<4?texture2D(uL,u2):texture2D(uN,u2);' +
    '  n*=step(.0,uv.y)*step(uv.y,1.)*b.z*uK.x;vec3 q=(cO*(n.a*.45+n.r*.36)+cS*(n.a*.13+n.g*(.39+lu*.2)))*(1.+dt*.42);c=c*(1.-n.a)+mix(q,(cH*.97)*n.a,b.w);}}' +
    /* ───── le sol ───── */
    ' if(dy>0.){s=max(dy/uC.z,.0015);vec2 w=vec2((p.x-uC.x)/(s*uC.w),(1.05/s+uZ)*1.02);' +
    '  float g=texture2D(uG,w*vec2(.1,.21)).r;vec2 w2=vec2(w.x*.966-w.y*.259,w.x*.259+w.y*.966)*.79+vec2(.31,.17);' +          // deux poses de la même dalle, tournées : on ne la voit jamais se répéter
    '  vec3 a=mix(texture2D(uS,w*.6).rgb,texture2D(uS,w2*.6).rgb,smoothstep(.42,.58,texture2D(uG,w*.043+.2).r))*2.09;' +
    '  a*=1.+(texture2D(uG,w*3.1).g-.5)*.34*smoothstep(.2,.95,s);' +                                                              // le grain du sable, tout près de nous
    '  float o1=texture2D(uV,w*vec2(.05,.085),2.5).r,o2=texture2D(uV,w*vec2(.05,.085)+vec2(.022,.012),2.5).r;' +               // de longues ondulations, éclairées de côté
    '  float om=smoothstep(.07,.30,texture2D(uV,w*vec2(.021,.034)+vec2(uT*.0012,-uZ*.004+.4),4.).r);' +                        // l'ombre des nuages, qui passe
    '  vec3 sol=mix(cF,cP,smoothstep(0.,1.15,s));sol*=mix(vec3(1.),a,uK.z*smoothstep(.02,.2,s)*(1.-.72*exp(-w.x*w.x*6.)));sol*=1.+clamp(o1-o2,-.12,.12)*.8+(g-.5)*.16;' +
    '  sol*=mix(vec3(1.),vec3(.70,.735,.80),om*uK.w*2.6);sol+=cS*.05*(1.-om);' +
    '  sol+=cS*uQ.z*.22*exp(-pow((X-uQ.x)/(.16+s*.5),2.))*exp(-s*2.6);' +                                                      // la lumière rasante, sous le soleil
    '  float TE=0.,OM=0.;for(int i=0;i<4;i++){vec4 f=uF[i];if(f.w!=0.){float k=abs(f.w),q=abs(f.z),x=(p.x-f.x)/q,y=(p.y-f.y)/uC.w,l=q/uC.w;if(x*f.z>0.)x*=.5;x=abs(x);float o=.007+.03*l;OM=max(OM,k*exp(-pow(x/1.06,4.))*exp(-y*y/(o*o)));}}' +
    '  if(uW.x>0.){vec2 P=vec2(w.x,1.05/s);float o3=max(omb(P,vec4(-uW.y-4.,-uW.y,uW.zw),uW2),omb(P,vec4(uW.x,uW.x+4.,uW.zw),uW2));vec2 dd=normalize(vec2(-uW2.y,-uW2.w));float ho=length(uW2.yw)/uW2.z;' +
    '   if(uW3.z>0.){vec2 q=P-uW3.xy;float l=dot(q,dd),b=abs(dot(q,vec2(dd.y,-dd.x))),pe=.006+.022*max(l,0.),lb=uW3.w*5.4*ho,wi=uW3.w*mix(2.7,1.8,step(lb,l));o3=max(o3,step(-.1,l)*smoothstep(uW3.z*ho+pe*2.,uW3.z*ho-pe*2.,l)*smoothstep(wi+pe,wi-pe,b));}' +
    '   for(int i=0;i<8;i++){vec2 q=P-uLa[i];if(uLa[i].y>0.){float l=dot(q,dd),b=abs(dot(q,vec2(dd.y,-dd.x))),pe=.0025+.012*max(l,0.),L1=4.7*uLk*ho,wi=uLk*(l>L1*.78?.27:l<L1*.2?.2:.06);o3=max(o3,.85*step(-.01,l)*smoothstep(L1+pe,L1-pe,l)*smoothstep(wi+pe,wi-pe,b)*min(1.,wi/pe*1.4));}}' +
    '   float vi=exp(-pow(P.y*uWl.w,1.35));sol*=mix(vec3(1.),vec3(.62,.65,.73),o3*vi*(1.-step(.0005,uWl.x)));' +
    '   float zz=uW.z-P.y,q=min(length(max(vec2(uW.x-P.x,zz),0.)),length(max(vec2(P.x+uW.y,zz),0.)));if(P.y<uW.w)sol*=1.-vi*(.42*exp(-q*16.)+.12*exp(-q*3.));' +
    '   if(uWl.x>.0005){float ar=.5+.5*cos(6.28318*(P.y-uWl.z)/uWl.y),lu2=.62*exp(-q*2.1)*(.42+.58*ar*ar)*step(uW.z-.6,P.y);for(int i=0;i<8;i++)if(uLa[i].y>0.){vec2 e4=P-uLa[i];lu2+=.34*exp(-dot(e4,e4)*3.2);}sol+=vec3(.96,.64,.345)*a*lu2*uWl.x*vi;}}' +
    /* une ville (lieux.js) : l'ombre de ses tours, le jour qui manque au pied des murs, la lueur de ses lampes */
    '  if(uVk.x>0.){vec2 U=vec2(1.05/s*uVr.x+uVr.y,w.x*uVr.z+uVr.w),b=smoothstep(vec2(0.),vec2(.03),U)*smoothstep(vec2(0.),vec2(.03),1.-U);vec3 g3=texture2D(uVm,U).rgb;g3*=g3;float m=b.x*b.y*uVk.x*exp(-pow(1.05/s*uVk.w,1.35));sol*=mix(vec3(1.),mix(vec3(.62,.65,.73),vec3(1.),mix(1.,g3.g,uVk.y))*mix(.42,1.,smoothstep(0.,.7,g3.r)),m);sol+=vec3(1.,.60,.28)*g3.b*uVk.z*m;}' +
    '  sol*=1.-vec3(.4,.38,.34)*OM;float air=1.-exp(-s*7.);c=mix(mix(cB,mix(cB,cS,.6),clamp(lu*.8,0.,1.)),sol,air);}' +
    ' else{float br=exp(-max(e,0.)*26.);c=mix(c,mix(cB,mix(cB,cS,.6),clamp(lu*.8,0.,1.)),br);}' +                                   // l'air de l'horizon joint le ciel et le sol
    ' c=mix(c,cB*1.02,uM*(1.-.55*smoothstep(0.,.9,dy/uC.w)));c*=1.+(texture2D(uG,gl_FragCoord.xy/(512.*uD)).g-.5)*.05;gl_FragColor=vec4(c,uA);}';
  var P = null, U = {}, TX = {}, ok = 0, t0 = 0;
  function charge(gl, src, rep, pre, cb) {
    var t = gl.createTexture(), im = new Image(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(pre ? [0, 0, 0, 0] : [122, 122, 122, 255]));
    im.onload = function () {
      gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!pre);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      var an = rep && gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      if (cb) cb();
    };
    im.src = 'd/' + src + '.webp?v=5'; return t;
  }
  function init(gl, VS, loc) {
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { if (window.console) console.warn('frise, grand ciel :', gl.getShaderInfoLog(o)); return null; } return o; }
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS); if (!v || !f) return;
    P = gl.createProgram(); gl.attachShader(P, v); gl.attachShader(P, f); gl.bindAttribLocation(P, loc, 'p'); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { if (window.console) console.warn(gl.getProgramInfoLog(P)); P = null; return; }
    ['uR', 'uC', 'uQ', 'uK', 'uW', 'uW2', 'uW3', 'uLa[0]', 'uLk', 'uVm', 'uVr', 'uVk', 'uWl', 'uF[0]', 'uB[0]', 'uO[0]', 'uZ', 'uT', 'uA', 'uM', 'uD', 'uG', 'uS', 'uV', 'uN', 'uL', 'cZ', 'cM', 'cH', 'cB', 'cS', 'cO', 'cF', 'cP'].forEach(function (n) { U[n] = gl.getUniformLocation(P, n); });
  }
  function prepare(gl, z) {                                    // decors.js l'appelle deux époques à l'avance : tout est là quand on arrive
    if (P && window.ZLIEUX && z != null) ZLIEUX.prepare(gl, z); if (!P || TX.s) return; function un() { ok++; }
    var p = PET ? '-p' : '';                               // au téléphone, des images de moitié : un demi-mégaoctet en tout
    TX.s = charge(gl, 'g-sable' + p, 1, 0, un); TX.v = charge(gl, 'g-voile', 1, 0, un); TX.n = charge(gl, 'g-nuages' + p, 0, 1, un); TX.l = charge(gl, 'g-lointains' + p, 0, 1, un);
  }
  function dessine(gl, o) {                                 // o : w, h, W, H, D, cm, z, a (opacité), m (brume), fp (pieds), TG (la matière du lavis)
    if (!P || ok < 4) return false;                         // tant que ses matières ne sont pas là, le paysage d'avant reste en place
    var L = lum(o.z), D = o.D, now = window.__TPS != null ? window.__TPS : (window.performance ? performance.now() / 1000 : 0), t = CALME ? 0 : now, i;
    function c3(n, c) { gl.uniform3f(U[n], c[0] / 255, c[1] / 255, c[2] / 255); }
    var li = window.ZLIEUX ? ZLIEUX.dessine(gl, o, L) : 0, sl = window.ZLIEUX ? ZLIEUX.sol(o.z) : null;   // d'abord les lieux en relief ; le ciel et le sol ne se peignent ensuite que là où on les voit
    if (li) { gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false); gl.depthRange(1, 1); }
    gl.useProgram(P); gl.uniform2f(U.uR, o.w, o.h); var sp = sl && sl.a ? sl : null, sv = sl && sl.g ? sl : null; gl.uniform4f(U.uW, sp ? sp.a[0] : 0, sp ? sp.a[1] : 0, sp ? sp.z0 : 0, sp ? sp.z1 : 0); gl.uniform4f(U.uW2, sp ? sp.h : 1, sp ? sp.S[0] : 1, sp ? sp.S[1] : 1, sp ? sp.S[2] : 1); var sc = sp && sp.c; gl.uniform4f(U.uW3, sc ? sc[0] : 0, sc ? sc[1] : 0, sc ? sc[2] : 0, sc ? sc[3] : 0); gl.uniform2fv(U['uLa[0]'], sl ? sl.l : new Float32Array(16)); gl.uniform1f(U.uLk, sp ? sp.k : 0); if (sv) { gl.uniform4fv(U.uVr, sv.r); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, sv.g); } gl.uniform1i(U.uVm, 5); gl.uniform4f(U.uWl, sp && sp.w ? sp.w[0] : 0, sp && sp.w ? sp.w[1] : 1, sp && sp.w ? sp.w[2] : 0, sp ? sp.br : 99); gl.uniform4f(U.uVk, sv ? sv.f : 0, 1 - .85 * (L[11] || 0), L[11] || 0, sv ? sv.d : 99); gl.uniform4f(U.uC, o.W * .5 * D, o.H * o.cm[0] * D, o.H * o.cm[1] * D, o.H * D);
    gl.uniform1f(U.uZ, o.z); gl.uniform1f(U.uT, t % 86400); gl.uniform1f(U.uA, o.a); gl.uniform1f(U.uM, o.m); gl.uniform1f(U.uD, D);
    c3('cZ', L[1]); c3('cM', L[2]); c3('cH', L[3]); c3('cB', L[4]); c3('cS', L[5]); c3('cO', L[6]); c3('cF', L[7]); c3('cP', L[8]);
    gl.uniform4f(U.uQ, L[9][0] * Math.min(1, o.W / o.H * .9), L[9][1], L[9][2], L[9][3]); gl.uniform4f(U.uK, L[10][0], L[10][1], L[10][2], L[10][3]);
    var q = o.z * .17 + t * .0026, n0 = Math.floor(q), fr = q - n0, B = new Float32Array(24), O = new Float32Array(12);
    for (i = 0; i < N; i++) {                               // chaque banc garde son dessin en avançant : son numéro le suit
      var k = i + fr, tg = T0 * Math.pow(RR, k), id = n0 - i;
      B[i * 4] = tg; B[i * 4 + 1] = tg * .74; B[i * 4 + 2] = Math.min(1, k / .9); B[i * 4 + 3] = Math.min(.92, Math.exp(-tg * 13));
      O[i * 2] = has(id) * 64 + t * (.006 + .004 * has(id + 5)); O[i * 2 + 1] = ((id % 2) + 2) % 2;
    }
    gl.uniform4fv(U['uB[0]'], B); gl.uniform2fv(U['uO[0]'], O); gl.uniform4fv(U['uF[0]'], o.fp);
    [[o.TG, 'uG'], [TX.s, 'uS'], [TX.v, 'uV'], [TX.n, 'uN'], [TX.l, 'uL']].forEach(function (e, j) { gl.activeTexture(gl.TEXTURE0 + j); gl.bindTexture(gl.TEXTURE_2D, e[0]); gl.uniform1i(U[e[1]], j); });
    if (o.a < 1) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); if (o.a < 1) gl.disable(gl.BLEND); if (li) { gl.disable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthRange(0, 1); } if (window.ZLIEUX) ZLIEUX.suite(gl, o, L);
    return true;
  }
  window.ZGRAND = { de: 7, init: init, prepare: prepare, dessine: dessine, lum: lum, pret: function () { return P && ok > 3; } };
})();
