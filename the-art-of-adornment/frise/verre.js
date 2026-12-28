/* The Art of Adornment · Le Fil des âges : LE VERRE.
   28 décembre 2026, 10 h 27, Laura-Rachel : « le deuxième est le mieux, mais propose encore plus beau. Pour la partie en haut à droite, les deux boutons, propose une amélioration
   de la V1. Il faut l'aspect vitré. » Deux dessins, chacun sur sa petite toile WebGL, partagés avec vitre.js :
   ZVERRE.capsule : la lame de verre clair des deux actions, et la lentille teintée posée sous celle qu'on désigne. Le paysage passe vraiment au travers : il est recopié là où se tient
   le verre (la toile peinte de decors.js, les pièces plantées, les œuvres qui passent), puis courbé au bord, comme dans une lame aux arêtes polies.
   ZVERRE.lettres : le titre et le nom de l'époque vus à travers la vitre du bas : brisés à son arête, un peu agrandis, de plus en plus doux en descendant.
   Sans WebGL, vitre.js garde le verre des feuilles de style. */
(function () {
  'use strict';
  if (!/[?&]vt=6/.test(location.search)) return;
  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}', TETE = 'precision highp float;';
  /* un rectangle aux coins ronds : la distance à son bord (négative dedans) et la direction du bord le plus proche */
  var CADRE = 'vec3 cad(vec2 p,vec2 h,float r){vec2 q=abs(p)-h+r,s=vec2(p.x<0.?-1.:1.,p.y<0.?-1.:1.),m=max(q,0.);float l=length(m);' +
    'return vec3(l+min(max(q.x,q.y),0.)-r,s*(l>.001?m/l:q.x>q.y?vec2(1.,0.):vec2(0.,1.)));}';

  function toile(cv, FS, noms) {
    var gl = null; try { gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'default' }); } catch (e) { }
    if (!gl) return null; var pr = gl.createProgram(), ok = 1, U = {};
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, TETE + FS]].forEach(function (a) { var s = gl.createShader(a[0]); gl.shaderSource(s, a[1]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { ok = 0; if (window.console) console.warn('frise, verre :', gl.getShaderInfoLog(s)); } gl.attachShader(pr, s); });
    if (!ok) return null; gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
    var b = gl.createBuffer(), l = gl.getAttribLocation(pr, 'p'); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    noms.forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); }); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    function image(i, src) {
      var t = image[i]; gl.activeTexture(gl.TEXTURE0 + i); if (!t) { t = image[i] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (w) { gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); }); [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function (w) { gl.texParameteri(gl.TEXTURE_2D, w, gl.LINEAR); }); } else gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    }
    var T = { gl: gl, U: U, image: image, mort: false, tire: function (R) { gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); if (!R) return gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.enable(gl.SCISSOR_TEST); R.forEach(function (r) { gl.scissor(Math.max(0, r[0]), Math.max(0, r[1]), Math.max(0, r[2]), Math.max(0, r[3])); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }); } };
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); T.mort = true; });
    return T;
  }

  /* ───────── les deux actions ───────── */
  /* C : la capsule (centre, demi-taille) ; P : la lentille ; D : pixels par point ; N : la nuit ; T, A : la teinte de la lentille et celle de ses bords ; L : d'où vient la lumière ; B : où passe le reflet */
  var CAP = 'uniform sampler2D S;uniform vec2 R,L;uniform vec4 C,P;uniform float D,N,B,I;uniform vec3 T,A;' + CADRE +
    'vec3 tx(vec2 p){return texture2D(S,clamp(p/R,.001,.999)).rgb;}' +
    /* le paysage au travers : à peine adouci, et ses trois couleurs un rien séparées là où le verre le courbe */
    'vec3 vu(vec2 p,vec2 o,float b,float k){vec3 c=vec3(0.);float w=0.;for(int i=0;i<13;i++){float f=float(i),a=f*2.39996,r=sqrt(f/12.)*b,g=1.-.04*f;vec2 q=p+vec2(cos(a),sin(a))*r;' +
    'c+=g*vec3(tx(q+o*(1.-k)).r,tx(q+o).g,tx(q+o*(1.+k)).b);w+=g;}return c/w;}' +
    'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec3 g=cad(p-C.xy,C.zw,C.w);float d=g.x;vec2 n=g.yz;' +
    ' float t=clamp(-d/(13.*D),0.,1.),m=1.-t,haut=max(dot(n,L),0.),bas=max(dot(n,-L),0.);' +
    /* son ombre, claire en son milieu, plus dense sous son bord : celle d'un verre, pas d'un carton */
    ' vec3 gs=cad(p-C.xy-vec2(0.,7.*D),C.zw-vec2(4.*D,2.*D),C.w-2.*D);float om=(.17*exp(-max(gs.x,0.)/(10.*D))+.15*exp(-pow(max(d,0.)/(1.3*D),1.2)))*smoothstep(-1.,1.,d);' +
    ' vec3 gl=cad(p-P.xy-vec2(0.,16.*D),P.zw-vec2(9.*D,9.*D),P.w-9.*D);float co=.20*exp(-max(gl.x,0.)/(7.*D))*smoothstep(-1.,1.,d)*(1.-N)*(1.-I);' +
    ' vec4 ex=vec4(mix(vec3(.20,.15,.10),vec3(.01,.02,.06),N)*om*mix(1.,1.8,N),om*mix(1.,1.8,N));ex=ex*(1.-co)+vec4(mix(T,A,.42),1.)*co;' +
    ' if(d>1.){gl_FragColor=ex;return;}' +
    /* la lame : plate et claire, elle ne courbe le paysage qu'à son bord */
    ' vec3 c=vu(C.xy+(p-C.xy)/1.015,n*m*m*30.*D,mix(1.6,.5,m)*D,.16);c=mix(c,mix(vec3(1.,.996,.988),vec3(.70,.78,.97),N),mix(.20,.06,m)*mix(1.,.55,N));' +
    /* la nuit, les étoiles pâlissent derrière les mots : elles ne gardent leur éclat qu'au bord du verre */
    ' c=mix(c,c*vec3(.46,.52,.64)+vec3(.03,.045,.09),N*smoothstep(.1,.95,t));' +
    ' c*=1.-.13*exp(min(d,0.)/(3.*D))*(.35+.65*bas);' +
    /* la tranche du verre, au bas : elle verdit un peu, comme celle de la vitre de la frise */
    ' c=mix(c,mix(vec3(.80,.88,.83),vec3(.55,.66,.86),N),.42*smoothstep(-4.4*D,-2.4*D,d)*smoothstep(.35,.95,n.y));' +
    ' float fil=exp(-pow((d+.85*D)/(.55*D),2.));c+=fil*(1.*pow(haut,1.4)+.62*pow(bas,2.2)+.12)*mix(1.,.62,N);' +
    /* un reflet de fenêtre, en biais, qui glisse quand la main ou le paysage bougent */
    ' float w=(p.x-C.x)+(p.y-C.y)*.62-B*D,rl=smoothstep(-58.*D,-40.*D,w)*(1.-smoothstep(-14.*D,-8.*D,w))+.5*smoothstep(-2.*D,1.*D,w)*(1.-smoothstep(5.*D,9.*D,w)),vt=1.-.7*smoothstep(-1.,1.,(p.y-C.y)/C.w);' +
    /* et sur la lentille, le même reflet, plus loin : deux lames, deux reflets */
    ' float w2=(p.x-P.x)+(p.y-P.y)*.62-(B*.35-P.z*.30)*1.,r2=smoothstep(-34.*D,-20.*D,w2)*(1.-smoothstep(10.*D,17.*D,w2))+.45*smoothstep(22.*D,25.*D,w2)*(1.-smoothstep(29.*D,34.*D,w2)),v2=(p.y-P.y)/P.w;' +
    ' c+=.10*rl*vt*mix(1.,.45,N);' +
    /* la lentille : une seconde lame, teintée, posée sur la première. Elle grossit un peu ce qu'elle couvre */
    ' vec3 h=cad(p-P.xy,P.zw,P.w);float d2=h.x,i2=min(d2,0.),t2=clamp(-d2/(11.*D),0.,1.),m2=1.-t2;vec2 n2=h.yz;float ha=max(dot(n2,L),0.),ba=max(dot(n2,-L),0.);' +
    ' c*=1.-.15*exp(-max(d2,0.)/(2.6*D))*smoothstep(-1.,1.,d2);' +
    ' if(d2<1.){vec3 q=vu(P.xy+(p-P.xy)/1.05,n2*m2*m2*26.*D,mix(mix(1.,3.2,N),.4,m2)*D,.16);' +
    ' vec3 qc=mix(q,mix(vec3(1.,.998,.99),vec3(.97,.965,.955),N),mix(mix(.52,.84,N),mix(.30,.55,N),m2));qc+=.05*(1.-smoothstep(-1.,.4,(p.y-P.y)/P.w));qc*=1.-.12*exp(i2/(2.4*D))*(.3+.7*ba);' +
    /* le verre teinté : la lumière entre par le haut, traverse, et s'amasse au pied */
    ' q=mix(q,q*q*1.12,.85)*pow(T,vec3(mix(.78,1.,smoothstep(0.,.6,t2))+.10*(1.-v2)));q+=A*(.26*exp(i2/(2.6*D))*pow(ba,1.3)+.05*exp(i2/(3.*D))+.075*smoothstep(-.1,1.,v2)*smoothstep(-.1,1.,v2));' +
    ' q+=mix(vec3(1.),A,.25)*(.17*r2*(1.-.8*smoothstep(-1.,.9,v2))+.055*(1.-smoothstep(-1.,-.15,v2)));qc+=mix(.13,.05,N)*r2*(1.-.85*smoothstep(-1.,.9,v2));q=mix(q,qc,I);' +
    ' float f2=exp(-pow((d2+.8*D)/(.52*D),2.));q+=f2*(mix(.62,1.,I)*pow(ha,1.5)+mix(.34,.6,I)*pow(ba,2.2)+.06);' +
    ' c=mix(c,q,clamp(.5-d2,0.,1.));}float a=clamp(.5-d,0.,1.);gl_FragColor=vec4(clamp(c,0.,1.)*a,a)+ex*(1.-a);}';

  function capsule(cv) {
    var T = toile(cv, CAP, ['S', 'R', 'L', 'C', 'P', 'D', 'N', 'B', 'I', 'T', 'A']); if (!T) return null;
    var F = document.createElement('canvas'), f = F.getContext('2d'), A = document.createElement('canvas'), a = A.getContext('2d'), Z = document.createElement('canvas'), z = Z.getContext('2d'), der = '', etat = '', pret = false, fait = false, prix = 0, pas = 1, att = 0, vieux = false, dem = false;
    /* le verre, sur l'image qu'il a déjà reçue */
    function peint(e, D, w, h) {
      var gl = T.gl, U = T.U, l = Math.sqrt(e.L[0] * e.L[0] + e.L[1] * e.L[1]); etat = e.k; gl.uniform1i(U.S, 0); gl.uniform2f(U.R, w, h); gl.uniform2f(U.L, e.L[0] / l, e.L[1] / l);
      gl.uniform4f(U.C, e.C[0] * D, e.C[1] * D, e.C[2] * D, e.C[3] * D); gl.uniform4f(U.P, e.P[0] * D, e.P[1] * D, e.P[2] * D, e.P[3] * D); gl.uniform1f(U.D, D); gl.uniform1f(U.N, e.N); gl.uniform1f(U.B, e.B); gl.uniform1f(U.I, e.I); gl.uniform3fv(U.T, e.T); gl.uniform3fv(U.A, e.A); T.tire(); fait = true;
    }
    return {
      mort: function () { return T.mort; }, la: function () { return fait; },
      /* fond : la toile du paysage, quand elle vient d'être peinte (sinon null) ; r : la place du verre et de ses alentours dans la scène ; e : l'état du verre.
         Recopier le paysage ne pèse presque rien sur une carte graphique ; là où cela pèse, le verre ne le recopie plus qu'une image sur deux, sur trois ou sur quatre : le voyage, lui, reste fluide.
         Rend « vrai » quand le paysage s'est arrêté sur une image que le verre n'a pas encore : decors.js la repeint alors une fois. */
      tire: function (fond, L, it, r, W, HT, D, e) {
        var W0 = Math.round(r.w * D), H0 = Math.round(r.h * D), E = Math.min(D, 1.5), w = Math.round(r.w * E), h = Math.round(r.h * E), i, q, k = '', oe = [], t = 0; if (w < 8 || h < 8) return;      // le paysage est toujours vu un peu adouci : une fois et demie suffit pour le recopier
        if (cv.width !== W0 || cv.height !== H0) { cv.width = W0; cv.height = H0; A.width = Z.width = F.width = w; A.height = Z.height = F.height = h; der = etat = ''; pret = false; }
        if (fond && pret && !dem && ++att < pas) { vieux = true; if (etat !== e.k) peint(e, D, W0, H0); return; }
        if (fond) { t = performance.now(); att = 0; vieux = dem = false; var kx = fond.width / W, ky = fond.height / HT; f.drawImage(fond, r.x * kx, r.y * ky, r.w * kx, r.h * ky, 0, 0, w, h); pret = true; }
        if (!pret) return; if (vieux) { if (etat !== e.k) peint(e, D, W0, H0); return dem = true; }
        /* les pièces plantées et les œuvres qui passent là, dans l'ordre où la scène les empile */
        for (i = 0; i < L.length; i++) { q = L[i]; if (q.on && q.el && q.X0 < r.x + r.w && q.X0 + q.Wp > r.x && q.Y0 < r.y + r.h && q.Y0 + q.Hp > r.y) { oe.push([+q.el.style.zIndex || 0, q]); k += [q.X0.toFixed(1), q.Y0.toFixed(1), q.Hp.toFixed(1), q.op, q.hz.toFixed(2), (q.ro || 0).toFixed(1)].join() + ';'; } }
        it.forEach(function (o) { var n = o.n, v = n && n._v ? n.style.opacity === '' ? 1 : +n.style.opacity : 0; if (!(v > .02)) return; var m = n.querySelector('img'), b = m && m.complete && m.naturalWidth && m.getBoundingClientRect(); if (b && b.width && b.left < r.x + r.w && b.right > r.x && b.top < r.y + r.h && b.bottom > r.y) { oe.push([+n.style.zIndex || 0, null, m, b, v]); k += [b.left.toFixed(1), b.top.toFixed(1), b.width.toFixed(1), v].join() + ':'; } });
        if (k === der && !fond) { if (etat !== e.k) peint(e, D, W0, H0); return; } der = k;
        a.globalAlpha = 1; a.setTransform(1, 0, 0, 1, 0, 0); a.drawImage(F, 0, 0);
        oe.sort(function (x, y) { return x[0] - y[0]; }).forEach(function (o) {
          var q = o[1]; if (!q) { a.globalAlpha = Math.min(1, o[4]); a.drawImage(o[2], (o[3].left - r.x) * E, (o[3].top - r.y) * E, o[3].width * E, o[3].height * E); return; }
          var im = q.im || (q.im = q.el.querySelector('img')); if (!im || !im.complete || !im.naturalWidth) return;
          z.setTransform(1, 0, 0, 1, 0, 0); z.globalCompositeOperation = 'source-over'; z.clearRect(0, 0, w, h);
          z.setTransform(E, 0, 0, E, (q.X0 - r.x + q.Wp / 2) * E, (q.Y0 - r.y + q.Hp / 2) * E); if (q.ro && (q.c.vo || q.c.y != null)) z.rotate(q.ro * Math.PI / 180); if (q.c.r) z.scale(-1, 1); z.drawImage(im, -q.Wp / 2, -q.Hp / 2, q.Wp, q.Hp);
          /* l'air du lointain, tel que decors.js le pose sur la pièce */
          if (q.hz > .004) { z.setTransform(1, 0, 0, 1, 0, 0); z.globalCompositeOperation = 'source-atop'; z.fillStyle = q.c.nu ? 'rgba(0,0,0,' + (.62 * q.hz).toFixed(3) + ')' : 'rgba(227,227,227,' + q.hz.toFixed(3) + ')'; z.fillRect(0, 0, w, h); }
          a.globalAlpha = +q.op; a.drawImage(Z, 0, 0);
        });
        T.image(0, A); peint(e, D, W0, H0);
        if (t) { prix += (Math.min(40, performance.now() - t) - prix) * .15; pas = prix < 2.5 ? 1 : prix < 5 ? 2 : prix < 9 ? 3 : 4; }
      }
    };
  }

  /* ───────── les lettres derrière la vitre du bas ───────── */
  /* A, X : le titre et le nom (leur encre) ; M : ce que ces images montrent au-dessus du verre ; O : de combien le nom est descendu ; F : sa présence ; G : la force du flou, au pied des lettres */
  var LET = 'uniform sampler2D A,X;uniform vec2 R;uniform float D,K,M,O,F,G,Y,H,Z;uniform vec3 U,W;' + CADRE +
    'vec2 la(vec2 p,float y){vec2 r=vec2(R.x,R.y+M);return vec2(texture2D(A,(p+vec2(0.,M))/r).a,p.y+M-y<1.?0.:texture2D(X,(p+vec2(0.,M-y))/r).a);}' +
    'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec3 g=cad(p-R*.5,R*.5,K);float m=1.-clamp(-g.x/(8.*D),0.,1.),b=mix(.4,G,smoothstep(0.,Y*D,p.y))*D;' +
    /* à l'arête, le verre dévie les traits vers l'intérieur : ils se brisent là où ils passent derrière lui ; plus bas, il les agrandit à peine */
    ' vec2 o=-g.yz*m*m*2.*D+vec2(H*D,0.),q=vec2(p.x,p.y/1.03);' +
    ' vec2 r=vec2(0.),v=vec2(0.),j=vec2(0.);float w=0.;for(int i=0;i<16;i++){float f=float(i),a=f*2.39996,z=1.-.035*f;vec2 e=q+vec2(cos(a),sin(a))*sqrt(f/15.)*b;r+=z*la(e+vec2(o.x*.82,o.y),O);v+=z*la(e+o,O);j+=z*la(e+vec2(o.x*1.18,o.y),O);w+=z;}' +
    ' vec2 k=vec2(.66,.80*F*(1.-smoothstep(Z*D,Z*D*1.5,p.y)));r*=k/w;v*=k/w;j*=k/w;vec3 P=vec3(.955,.935,.895),t=vec3(r.x,v.x,j.x),n=vec3(r.y,v.y,j.y),a=t+n;float s=max(a.r,max(a.g,a.b));' +
    ' gl_FragColor=vec4(clamp(P*(s-a)+U*t+W*n,0.,1.),s);}';

  function lettres(cv) {
    var T = toile(cv, LET, ['A', 'X', 'R', 'D', 'K', 'M', 'O', 'F', 'G', 'Y', 'H', 'Z', 'U', 'W']); if (!T) return null;
    return {
      mort: function () { return T.mort; }, titre: function (c) { T.image(0, c); }, nom: function (c) { T.image(1, c); },
      tire: function (e) {
        var gl = T.gl, U = T.U; gl.uniform1i(U.A, 0); gl.uniform1i(U.X, 1); gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.D, e.D); gl.uniform1f(U.K, e.K * e.D); gl.uniform1f(U.M, e.M * e.D); gl.uniform1f(U.O, e.O * e.D); gl.uniform1f(U.F, e.F); gl.uniform1f(U.G, e.G); gl.uniform1f(U.Y, e.Y); gl.uniform1f(U.H, e.H); gl.uniform1f(U.Z, e.Z);
        gl.uniform3fv(U.U, e.U); gl.uniform3fv(U.W, e.W); T.tire(e.R.map(function (r) { return [Math.floor(r[0] * e.D), Math.floor(cv.height - r[3] * e.D), Math.ceil((r[2] - r[0]) * e.D), Math.ceil((r[3] - r[1]) * e.D)]; }));
      }
    };
  }
  window.ZVERRE = { capsule: capsule, lettres: lettres };
})();
