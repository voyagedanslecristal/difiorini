/* The Art of Adornment · Le Fil des âges : LE VERRE.
   28 décembre 2026, 10 h 27, Laura-Rachel : « le deuxième est le mieux, mais propose encore plus beau. Pour la partie en haut à droite, les deux boutons, propose une amélioration
   de la V1. Il faut l'aspect vitré. » Deux dessins, chacun sur sa petite toile WebGL, partagés avec vitre.js :
   ZVERRE.capsule : les deux plaques de verre clair des actions, aux angles droits. Le paysage passe vraiment au travers : il est recopié là où se tient
   le verre (la toile peinte de decors.js, les pièces plantées, les œuvres qui passent), puis courbé au bord, comme dans une lame aux arêtes polies.
   ZVERRE.lettres : le titre et le nom de l'époque vus à travers la vitre du bas : brisés à son arête, un peu agrandis, de plus en plus doux en descendant.
   Sans WebGL, vitre.js garde le verre des feuilles de style. */
(function () {
  'use strict';
  if (/[?&]vt=0/.test(location.search) || !/[?&]hb=8/.test(location.search)) return;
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
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); T.mort = true; cv.style.visibility = 'hidden'; });
    cv.addEventListener('webglcontextrestored', function () { location.reload(); });
    return T;
  }

  /* ───────── les deux actions ───────── */
  /* 1er janvier 2027, Laura-Rachel : « tous les onglets en verre doivent être identiques, et plus élégants », carrés, sans bords arrondis. Plus de lentille dans la lame : deux plaques égales,
     aux angles droits. A, B : les plaques (centre, demi-taille ; B.z nul : une seule) ; X : où l'on passe de l'une à l'autre ;
     G : la main posée sur l'une, sur l'autre ; D : pixels par point ; N : la nuit ;
     V : la brume qui couvre le paysage quand on regarde une œuvre de près (sa couleur, sa force) */
  var CAP = 'uniform sampler2D S;uniform vec2 R,G;uniform vec4 A,B,V;uniform float D,N,X;' + CADRE +
    'vec3 tx(vec2 p){return texture2D(S,clamp(p/R,.001,.999)).rgb;}' +
    /* 1er janvier 2027, 18 h 33 : « Verre seul et flèche », choisi par Laura-Rachel. Un verre lumineux : les couleurs de ce qui est derrière restent vives et fondues, le coeur s'éclaire sous les mots,
       deux nappes de lumière le traversent en biais, une lueur rase son haut, un éclat court à son pied, et la lumière qu'il laisse passer tombe juste dessous. d : distance au bord ; e : place dans la plaque, de -1 à 1 */
    'vec3 vu(vec2 p,vec2 o,float H){vec3 c=vec3(0.);float w=0.;for(int i=0;i<14;i++){float f=float(i),a=f*2.39996,k=exp(-f/9.);vec2 q=p+vec2(cos(a),sin(a))*sqrt(f/13.)*3.1*D;c+=k*vec3(tx(q+o*.86).r,tx(q+o).g,tx(q+o*1.14).b);w+=k;}return c/w;}' +
    'float clar(vec2 p){float s=0.;for(int i=0;i<12;i++){float f=float(i)+.5,a=f*2.39996;s+=dot(tx(p+vec2(cos(a),sin(a))*sqrt(f/12.)*16.*D),vec3(.3,.59,.11));}return s/12.;}' +
    'vec3 mat(vec3 c,vec2 p,vec4 C,float M,float n){vec3 W=vec3(1.,.988,.955);vec2 h=C.zw/D,q=(p-C.xy)/D;float u=q.x/h.x*.5+.5,t=q.y+h.y,b=h.y-q.y,g=q.x+h.x,r=h.x-q.x,l=dot(c,vec3(.333)),T=max(.8,1./D);' +
    /* le fond garde ses formes et ses couleurs ; il s'éclaire d'autant plus qu'il est sombre, pour que les lettres noires se lisent */
    'float L=clar(p);c=clamp(vec3(l)+(c-l)*1.55,0.,1.);c=mix(c,W,mix(.67,.18,smoothstep(.10,.88,L))+.10*M);' +
    /* deux reflets de fenêtre en biais, nets d'un côté, fondus de l'autre */
    'float x=q.x+q.y*.55+h.x,e1=x-h.x*.52,e2=x-h.x*1.60;float s=smoothstep(0.,1.2,e1)*(1.-smoothstep(0.,h.x*.52,e1))*.27+smoothstep(0.,1.2,e2)*(1.-smoothstep(0.,h.x*.20,e2))*.18;c=mix(c,W,s);' +
    /* la tranche : lumière en haut et à gauche, un peu d'ombre verte en bas et à droite, puis le fil de lumière */
    'c=mix(c,vec3(1.),.42*exp(-t/2.6)+.26*exp(-g/2.6));c*=1.-(.16*exp(-max(b-1.,0.)/2.4)+.10*exp(-max(r-1.,0.)/2.4))*vec3(1.,.82,.90);' +
    'float e=min(min(g,r),min(t,b));return mix(c,vec3(1.),(.72+.26*exp(-pow((u-.22)/.25,2.))*step(t,b)+.2*exp(-pow((u-.72)/.2,2.))*step(b,t))*(1.-smoothstep(T-.5/D,T+.5/D,e)));}' +
    'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);bool dr=p.x>X&&B.z>0.;vec4 C=dr?B:A;float M=dr?G.y:G.x,d=cad(p-C.xy,C.zw,0.).x;if(d>1.){gl_FragColor=vec4(0.);return;}' +
    'vec2 q=(p-C.xy)/D,h=C.zw/D,r=max(1.-(h-abs(q))/8.,0.),o=(sign(q)*r*r*vec2(-15.,-13.)-q*.035)*D;vec3 c=mix(vu(p,o,.6*N),V.rgb,V.a);c=mat(c,p,C,M,N);float a=clamp(.5-d,0.,1.);gl_FragColor=vec4(clamp(c,0.,1.)*a,a);}';

  function capsule(cv) {
    var T = toile(cv, CAP, ['S', 'R', 'G', 'A', 'B', 'V', 'D', 'N', 'X']); if (!T) return null;
    var F = document.createElement('canvas'), f = F.getContext('2d'), A = document.createElement('canvas'), a = A.getContext('2d'), Z = document.createElement('canvas'), z = Z.getContext('2d'), der = '', etat = '', pret = false, fait = false, prix = 0, pas = 1, att = 0, vieux = false, dem = false;
    /* le verre, sur l'image qu'il a déjà reçue */
    function peint(e, D, w, h) {
      var gl = T.gl, U = T.U, q = function (v) { return v ? [v[0] * D, v[1] * D, v[2] * D, v[3] * D] : [0, 0, 0, 0]; }; etat = e.k; gl.uniform1i(U.S, 0); gl.uniform2f(U.R, w, h); gl.uniform2fv(U.G, e.G);
      gl.uniform4fv(U.A, q(e.A)); gl.uniform4fv(U.B, q(e.B)); gl.uniform1f(U.X, e.X * D); gl.uniform1f(U.D, D); gl.uniform1f(U.N, e.N); gl.uniform4fv(U.V, e.V || [0, 0, 0, 0]); T.tire(); fait = true;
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
