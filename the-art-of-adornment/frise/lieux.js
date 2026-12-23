/* The Art of Adornment · la frise : les lieux d'époque, en relief.
   Après 1910, le voyage traverse de vrais lieux : la place Vendôme des joailliers, puis d'autres. Ce ne sont pas des images posées au fond :
   chaque façade est un relief (des arcades, des pilastres, des lucarnes) que l'on longe, sous le ciel et la lumière du grand ciel (grand.js).
   Le relief et sa lumière sont fabriqués par outils/ (Blender) : d/l-<nom>.bin (les formes), d/l-<nom>o.webp (l'ombre claire, ciel et reflets du sol),
   d/l-<nom>s.webp (le soleil). La place Vendôme est construite d'après les photographies d'Olympe Aguado (1855, Metropolitan Museum of Art 752084)
   et de Franck (1871, Metropolitan Museum of Art 269671), domaine public.
   À l'essai : ?li=1. */
(function () {
  'use strict';
  var m = /[?&]li=(\d)/.exec(location.search); if (!window.ZGRAND || !(m && +m[1])) return;
  var PET = Math.min(screen.width, innerWidth) <= 760, K = 1.05;
  /* n : le module ; z0, z1 : où commence et finit le lieu ; M : mètres par unité de voyage ; a : distance des façades de droite et de gauche à l'axe (unités) ;
     H : hauteur qui porte ombre (mètres) ; S : vers le soleil (droite, haut, devant) */
  /* br : le lieu sort de la brume entre ces deux z ; pi : ce qui se dresse sur la place : module, écart à l'axe, z ; la : les candélabres le long des trottoirs, tous les la mètres */
  var LIEUX = [{ n: 'vendome', z0: 150.6, z1: 159.7, br: [146.6, 149.6], M: 12.6, a: PET ? [1.2, 2.1] : [1.5, 2.75], H: 19.5, S: PET ? [-.62, .7, 1] : [-.8, .66, 1], pi: [['colonne', PET ? -.74 : -1.12, 155.6]], la: 23.4 }];
  var VS = 'attribute vec4 aP;attribute vec2 aU;uniform vec3 uB,uT;uniform vec4 uC,uX;uniform vec2 uR,uO,uCo,uN;varying vec2 vU;varying vec4 vL;varying vec3 vV;varying float vM;' +
    'void main(){vec3 l=uB+aP.xyz*uT;vec2 w=uO+l.x*uX.xy+l.y*uX.zw;float D=w.y,Y=l.z*uN.y-uC.z;vU=vec2(aU.x,1.-aU.y);vM=aP.w;vL=vec4(uCo.x*l.x+uCo.y,l.y,l.z,l.x);vV=vec3(w.x,Y,D);' +
    ' gl_Position=vec4((2.*uC.x/uR.x-1.)*D+2.*w.x*uC.w/uR.x,(1.-2.*uC.y/uR.y)*D+2.*Y*uC.w/uR.y,(40.1*D-8.)/39.9,D);}';
  var FS = 'precision highp float;uniform sampler2D uI,uJ;uniform vec3 cA,cS,cB,cH,cM,cZ;uniform vec4 uL;uniform vec2 uN;uniform vec3 uQ;varying vec2 vU;varying vec4 vL;varying vec3 vV;varying float vM;' +
    'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' +
    'vec3 ciel(vec3 r){float e=max(r.y,0.)/max(length(r.xz),.05);vec3 c=mix(mix(cM,cH,exp(-e*9.5)),cZ,pow(1.-exp(-e*5.),1.7));return mix(c,cB,exp(-e*26.));}' +
    'void main(){if(vL.x<-vL.y-.03)discard;float ma=mod(vM+.5,16.);float fe=floor((vM+.5)/16.);' +
    ' vec3 o=pow(texture2D(uI,vU).rgb,vec3(2.2)),s=pow(texture2D(uJ,vU).rgb,vec3(2.2))*1.6;vec3 c=o*cA+s*cS*uL.x;' +
    ' vec3 v=normalize(vV);if(ma>4.&&ma<5.){float g=h1(vec2(fe,uL.y)),f=1.-abs(dot(v,uQ));vec3 r=reflect(v,uQ);r.y+=(g-.5)*.10;r.z=abs(r.z);vec3 q=pow(ciel(r),vec3(2.2));c=mix(c,q*(.55+.45*g),.12+.6*f*f*f);}' +
    ' if(fe>0.&&uN.x>0.){float g=h1(vec2(fe+3.7,uL.y*1.7+2.1));float on=smoothstep(0.,.08,uN.x-g);c+=on*vec3(1.,.62,.27)*(ma<5.?.55:.95)*(.55+.45*h1(vec2(fe,uL.y+9.)));}' +
    ' float f=1.-exp(-pow(vV.z*uL.z,1.35));float e=max(v.y,0.)/max(v.z,.05);vec3 b=mix(cB,cH,clamp(e*5.,0.,1.));b=mix(b,cM,clamp(e*2.2-.25,0.,.7));' +
    ' c=pow(max(c*uL.w,0.),vec3(1./2.2));c=c/(1.+max(c-.82,0.)*.55);gl_FragColor=vec4(mix(c,b,f),1.);}';
  var P = null, U = {}, MOD = {};
  function sh(gl, t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { if (window.console) console.warn('frise, lieux :', gl.getShaderInfoLog(o)); return null; } return o; }
  function init(gl) {
    var v = sh(gl, gl.VERTEX_SHADER, VS), f = sh(gl, gl.FRAGMENT_SHADER, FS); if (!v || !f) return;
    P = gl.createProgram(); gl.attachShader(P, v); gl.attachShader(P, f); gl.bindAttribLocation(P, 1, 'aP'); gl.bindAttribLocation(P, 2, 'aU'); gl.linkProgram(P);
    if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { if (window.console) console.warn(gl.getProgramInfoLog(P)); P = null; return; }
    ['uB', 'uT', 'uC', 'uX', 'uR', 'uO', 'uCo', 'uI', 'uJ', 'cA', 'cS', 'cB', 'cH', 'cM', 'cZ', 'uL', 'uN', 'uQ'].forEach(function (n) { U[n] = gl.getUniformLocation(P, n); });
  }
  function image(gl, src, cb) {
    var t = gl.createTexture(), im = new Image(); im.onload = function () {
      gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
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
  var LONG = { vendome: 7.8 };
  function ici(z) { for (var i = 0; i < LIEUX.length; i++) if (z > LIEUX[i].z0 - 11 && z < LIEUX[i].z1 + .2) return LIEUX[i]; return null; }
  /* pour le sol (grand.js) : les deux blocs, le soleil et la hauteur qui porte ombre */
  function sol(z) { var l = ici(z), q = l && MOD[l.n]; if (!q || q.ok < 3) return null; var c = l.pi && MOD[l.pi[0][0]] && MOD[l.pi[0][0]].ok > 2 ? [l.pi[0][1], l.pi[0][2] - z + K, 43 / l.M, 1 / l.M] : null, L = new Float32Array(16), i = 0;
    if (l.la) lampes(l, z, function (x, d) { if (i < 8 && d < 5.5) { L[i * 2] = x; L[i++ * 2 + 1] = d; } }); return { a: l.a, z0: l.z0 - z + K, z1: l.z1 - z + K, h: l.H / l.M, S: l.S, c: c, l: L, k: 1 / l.M }; }
  function lampes(l, z, f) { var p = l.la / l.M, i, d, n = Math.floor((l.z1 - l.z0) / p); for (i = 0; i <= n; i++) { d = l.z0 + (i + .35) * p - z + K; if (d > .1) { f(l.a[0] - 3.4 / l.M, d); f(-l.a[1] + 3.4 / l.M, d + .3 * p); } } }
  function dessine(gl, o, L) {
    var l = ici(o.z), q; if (!P || !l) return 0; q = charge(gl, l.n); if (q.ok < 3) return 0;
    var D = o.D, k = 1 / l.M, G = LONG[l.n] * k, z0 = l.z0 - o.z + K, z1 = l.z1 - o.z + K, F = K * o.H * D, i, n = Math.ceil((l.z1 - l.z0) / G), nu = L[11] || 0;
    function c3(u, c, g, f) { gl.uniform3f(U[u], g ? Math.pow(c[0] / 255, 2.2) * f : c[0] / 255, g ? Math.pow(c[1] / 255, 2.2) * f : c[1] / 255, g ? Math.pow(c[2] / 255, 2.2) * f : c[2] / 255); }
    gl.useProgram(P); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); if (/[?&]cu=1/.test(location.search)) { gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(gl.CCW); }
    gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2);
    gl.uniform2f(U.uR, o.w, o.h); gl.uniform4f(U.uC, o.W * .5 * D, o.H * o.cm[0] * D, o.cm[1], F); gl.uniform1i(U.uI, 0); gl.uniform1i(U.uJ, 1);
    function prend(m) {                                     // un module : ses formes, ses deux images
      q = m; gl.bindBuffer(gl.ARRAY_BUFFER, q.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, q.ib); gl.vertexAttribPointer(1, 4, gl.SHORT, false, 8, 0); gl.vertexAttribPointer(2, 2, gl.UNSIGNED_SHORT, true, 4, q.ou);
      gl.uniform3f(U.uB, q.b[0], q.b[1], q.b[2]); gl.uniform3f(U.uT, q.t[0], q.t[1], q.t[2]); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, q.o); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, q.s);
    }
    var base = q;
    c3('cA', L[2], 1, 1.5); c3('cS', L[5], 1, 2.3); c3('cB', L[4]); c3('cH', L[3]); c3('cM', L[2]); c3('cZ', L[1]); gl.uniform2f(U.uN, nu, k);
    function mod(ox, oz, dx, dz, ex, ez, cs, co, so, id, nx, nz, loin) {   // loin : de loin, on ne dessine que les grandes faces
      gl.uniform2f(U.uO, ox, oz); gl.uniform4f(U.uX, dx, dz, ex, ez); gl.uniform2f(U.uCo, cs, co); gl.uniform4f(U.uL, so, id, dens, 1.); gl.uniform3f(U.uQ, nx, 0, nz); gl.drawElements(gl.TRIANGLES, loin ? q.n0 : q.ni, gl.UNSIGNED_SHORT, 0);
    }
    var br = l.br ? Math.max(0, Math.min(1, (o.z - l.br[0]) / (l.br[1] - l.br[0]))) : 1, dens = .04 + .13 * (1 - br * br * (3 - 2 * br)); var aR = l.a[0], aL = l.a[1], Gm = LONG[l.n], bord = o.W * .5 * D / F;
    function tout() {
    prend(base);
    for (i = -1; i < n; i++) {                              // les deux façades que l'on longe, de la plus proche à la plus lointaine
      var zo = z0 + i * G; if (zo + G < .06 || zo > 26) continue;
      if ((zo + G) * bord > aR) mod(aR, zo, 0, k, -k, 0, 1, i * Gm, 1, i + 3, -1, 0, zo > 3.4);
      if ((zo + G) * bord > aL) mod(-aL, zo + G, 0, -k, k, 0, -1, (i + 1) * Gm, 0, i + 71, 1, 0, zo > 3.4);
    }
    if (z0 > .06) for (i = -1; i < 16; i++) {                // et leurs retours d'angle, face à nous tant qu'on n'est pas entré
      if (aR + i * G < bord * z0) mod(aR + (i + 1) * G, z0, -k, 0, 0, -k, -1, (i + 1) * Gm, 0, i + 131, 0, -1, z0 > 3.4);
      if (aL + i * G < bord * z0) mod(-aL - i * G, z0, -k, 0, 0, -k, 1, i * Gm, 0, i + 191, 0, -1, z0 > 3.4);
    }
    (l.pi || []).forEach(function (e, j) { var m = charge(gl, e[0]), d = e[2] - o.z + K; if (m.ok < 3 || d < -.3) return; prend(m); mod(e[1], d, 0, k, -k, 0, 0, 99, 1, 401 + j, 0, -1); });
    if (l.la) { var m = charge(gl, 'lampe'); if (m.ok > 2) { prend(m); lampes(l, o.z, function (x, d) { if (d < 12) mod(x, d, 0, k, -k, 0, 0, 99, 1, 501, 0, -1); }); } }
    }
    if (o.a < 1) {                                          // le lieu se lève avec le grand ciel : sa profondeur d'abord, puis sa couleur, d'un seul voile
      gl.colorMask(false, false, false, false); tout(); gl.colorMask(true, true, true, true); gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, o.a); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); tout(); gl.disable(gl.BLEND);
    } else tout();
    gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.disable(gl.CULL_FACE);
    return 1;
  }
  window.ZLIEUX = { init: init, dessine: dessine, sol: sol, prepare: function (gl, z) { var l = ici(z); if (l && P) charge(gl, l.n); } };
})();
